// Optional private server. A static build never contains this file or the verifier.
import {createHash,randomBytes,scrypt,timingSafeEqual} from 'node:crypto';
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
// Sessions are intentionally local to this server process and disappear on restart.
export function createGate(config) {
  const publicUrl=new URL(config.origin);
  if (publicUrl.protocol!=='https:' || publicUrl.origin!==config.origin) throw Error('Use a bare HTTPS origin for the dashboard server.');
  if (!/^[a-f0-9]{64}$/.test(config.verifier?.digest)) throw Error('A server access verifier is required.');
  const sessions=new Map();
  const limits=new Map();
  let attempts=[],verifying=0;
  const tokenFor=req=>String(req.headers.cookie||'').split(/;\s*/).find(v=>v.startsWith(cookie+'='))?.slice(cookie.length+1);
  const cookieFor=(value,age)=>cookie+'='+value+'; Secure; HttpOnly; Path=/; SameSite=Strict'+(age==null?'':'; Max-Age='+age);
  const secure=req=>req.headers.host===publicUrl.host && (req.socket.encrypted || (config.trustProxy && req.headers['x-forwarded-proto']?.split(',')[0].trim()==='https'));
  function valid(req) {
    const token=tokenFor(req);
    return !!token && sessions.get(token)>Date.now();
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
      sessions.delete(tokenFor(req));
      reply(res,200,{unlocked:false},{'Set-Cookie':cookieFor('',0)});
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
      sessions.delete(tokenFor(req));
      if (sessions.size>=128) sessions.delete(sessions.keys().next().value);
      const token=randomBytes(32).toString('hex');
      const ttl=data.remember===true ? lifetimes.remember : lifetimes.tab;
      sessions.set(token,now+ttl*1000);
      reply(res,200,{unlocked:true},{'Set-Cookie':cookieFor(token,data.remember===true ? ttl : null)});
      return false;
    }
    if (!valid(req)) return reject(401,'Unlock server widgets to continue.');
    return true;
  }
  return {authorize,secure};
}
