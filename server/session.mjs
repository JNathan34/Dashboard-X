// Optional private server. A static build never contains this file or the verifier.
import {createHash,randomBytes,scrypt,timingSafeEqual} from 'node:crypto';
import {readFileSync,renameSync,writeFileSync} from 'node:fs';
import {join} from 'node:path';
import {promisify} from 'node:util';

const derive=promisify(scrypt);
const options={N:32768,r:8,p:3,maxmem:64*1024*1024};
const cookie='__Host-dashboard';
const lifetimes={tab:12*3600,remember:30*86400};

export async function createVerifier(code) {
  if (typeof code!=='string'||code.trim().length<10) throw Error('Use a passphrase of at least 10 characters.');
  const salt=randomBytes(24);
  return {algorithm:'scrypt',salt:salt.toString('hex'),digest:(await derive(code.trim(),salt,32,options)).toString('hex')};
}
async function verify(value,record) {
  if (typeof value!=='string' || !value.trim() || value.length>512) return false;
  let actual;
  if (record.algorithm==='scrypt' && /^[a-f0-9]{48}$/.test(record.salt)) {
    actual=await derive(value.trim(),Buffer.from(record.salt,'hex'),32,options);
  } else if (record.algorithm==='legacy-dashboard') {
    // Only for an existing installation. Its old browser receipt is never accepted.
    actual=createHash('sha256').update(value.trim(),'utf8').digest();
  } else return false;
  return timingSafeEqual(actual,Buffer.from(record.digest,'hex'));
}

export function reply(res,status,data,headers={}) {
  res.writeHead(status,{'Content-Type':'application/json; charset=utf-8','Cache-Control':'private, no-store',...headers});
  res.end(JSON.stringify(data));
}
export async function readBody(req) {
  let data='';
  req.setEncoding('utf8');
  for await (const chunk of req) {
    data+=chunk;
    if (data.length>4096) throw new Error('Body too large');
  }
  return JSON.parse(data);
}

// All writes, including opening and closing a session, must originate on this site.
// Single server process. Persist only token fingerprints and absolute deadlines
// in a dedicated private directory. Never store a usable cookie or admin code.
export function createGate(config,directory) {
  const publicUrl=new URL(config.origin);
  if (publicUrl.protocol!=='https:' || publicUrl.origin!==config.origin) throw Error('Use a bare HTTPS origin for the dashboard server.');
  if (!/^[a-f0-9]{64}$/.test(config.verifier?.digest)) throw Error('A server access verifier is required.');
  const file=directory && join(directory,'widget-sessions.json');
  const fingerprint=token=>createHash('sha256').update([config.origin,config.verifier.digest,token].join(':')).digest('hex');
  let sessions=new Map(),linked=new Set(),grant=null;
  if (file) {
    try {
      const now=Date.now();
      const saved=JSON.parse(readFileSync(file,'utf8'));
      // The original file was just an array of session fingerprints.
      if (!Array.isArray(saved)) {
        grant=saved.grant||null;
        linked=new Set(saved.linked||[]);
      }
      for (const [id,until] of saved.sessions||saved) {
        if (/^[a-f0-9]{64}$/.test(id) && Number.isSafeInteger(until) && until>now && until<=now+lifetimes.remember*1000)
          sessions.set(id,until);
      }
    } catch (error) {
      if (error.code!=='ENOENT') throw Error('Cannot load private widget sessions.');
    }
  }
  function commit(previous,token,until,fromDrive=false,nextGrant=grant) {
    const next=new Map(sessions);
    if (grant!==nextGrant) for (const id of linked) next.delete(id);
    if (previous) next.delete(fingerprint(previous));
    if (token) {
      if (next.size>=128) next.delete(next.keys().next().value);
      next.set(fingerprint(token),until);
    }
    const ids=new Set([...linked].filter(id=>next.has(id)));
    if (fromDrive) ids.add(fingerprint(token));
    if (file) {
      writeFileSync(file+'.tmp',JSON.stringify({sessions:[...next],linked:[...ids],grant:nextGrant}),{mode:0o600,flush:true});
      renameSync(file+'.tmp',file);
    }
    sessions=next;linked=ids;grant=nextGrant;
  }
  const limits=new Map();
  let attempts=[],verifying=0;
  const tokenFor=req=>String(req.headers.cookie||'').split(/;\s*/).find(v=>v.startsWith(cookie+'='))?.slice(cookie.length+1);
  const cookieFor=(value,age)=>cookie+'='+value+'; Secure; HttpOnly; Path=/; SameSite=Strict'+(age==null?'':'; Max-Age='+age);
  const secure=req=>req.headers.host===publicUrl.host && (req.socket.encrypted || (config.trustProxy && req.headers['x-forwarded-proto']?.split(',')[0].trim()==='https'));
  function valid(req) {
    const token=tokenFor(req);
    return !!token && sessions.get(fingerprint(token))>Date.now();
  }
  function prune(now) {
    for (const [id,until] of sessions) if (until<=now) sessions.delete(id);
    for (const [key,value] of limits) if (value.until<=now) limits.delete(key);
    attempts=attempts.filter(time=>time>now-60000);
  }
  async function authorize(req,res,path) {
    const reject=(status,message,headers)=>{reply(res,status,{error:message},headers);return false;};
    const now=Date.now();
    prune(now);
    if (!secure(req)) return reject(403,'Open the HTTPS dashboard to access server widgets.');
    if (req.headers['sec-fetch-site'] && !['none','same-origin'].includes(req.headers['sec-fetch-site'])) return reject(403,'Use this dashboard to connect.');
    if (req.method!=='GET') {
      if (req.method!=='POST' || req.headers.origin!==publicUrl.origin || req.headers['x-dashboard-action']!=='1' ||
          req.headers['content-type']?.split(';')[0]!=='application/json') return reject(403,'Request rejected.');
    }
    if (path==='/api/session' && req.method==='GET') {
      reply(res,200,{service:'dashboard',unlocked:valid(req)});
      return false;
    }
    if (path==='/api/session/logout' && req.method==='POST') {
      commit(tokenFor(req));
      reply(res,200,{unlocked:false},{'Set-Cookie':cookieFor('',0)});
      return false;
    }
    if (path==='/api/session/drive' && req.method==='POST') {
      let data;
      try {data=await readBody(req);} catch {return reject(400,'Invalid request.');}
      const previous=tokenFor(req);
      const current=valid(req);
      const restored=current && linked.has(fingerprint(previous));
      const matches=grant && /^[a-f0-9]{64}$/.test(data?.key) && fingerprint('drive:'+data.key)===grant;
      if (data?.action==='restore') {
        if (!matches) return reject(401,'Server access is no longer linked.');
        if (current) {reply(res,200,{unlocked:true});return false;}
        const token=randomBytes(32).toString('hex');
        commit(previous,token,now+lifetimes.tab*1000,true);
        reply(res,200,{unlocked:true},{'Set-Cookie':cookieFor(token,null)});
        return false;
      }
      if (!current) return reject(401,'Unlock the server first.');
      if (data?.action==='unlink' && (matches || !restored)) {
        commit(null,null,null,false,null);
        reply(res,200,{unlocked:!restored},restored?{'Set-Cookie':cookieFor('',0)}:{});
        return false;
      }
      if (data?.action!=='link'||restored) return reject(403,'Unlock with the admin code first.');
      const key=randomBytes(32).toString('hex');
      commit(null,null,null,false,fingerprint('drive:'+key));
      reply(res,200,{key});
      return false;
    }
    if (path==='/api/session' && req.method==='POST') {
      const ip=req.socket.remoteAddress || 'unknown';
      const recent=limits.get(ip)||{tries:0,until:now+60_000};
      if (recent.tries>=6 || attempts.length>=24 || verifying>=3) {
        return reject(429,'Too many tries. Wait a minute before trying again.',{'Retry-After':'60'});
      }
      attempts.push(now);
      limits.set(ip,recent);
      recent.tries++;
      verifying++;
      let accepted=false,data;
      try {
        data=await readBody(req);
        accepted=await verify(data?.code,config.verifier);
      } catch {return reject(400,'Enter an admin code.');}
      finally {verifying--;}
      if (!accepted) return reject(401,'Check the admin code and try again.');
      limits.delete(ip);
      const token=randomBytes(32).toString('hex');
      const ttl=data.remember===true ? lifetimes.remember : lifetimes.tab;
      commit(tokenFor(req),token,now+ttl*1000);
      reply(res,200,{unlocked:true},{'Set-Cookie':cookieFor(token,data.remember===true ? ttl : null)});
      return false;
    }
    if (!valid(req)) return reject(401,'Unlock server widgets to continue.');
    return true;
  }
  return {authorize,secure};
}
