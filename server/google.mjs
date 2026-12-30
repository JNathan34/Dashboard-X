// Server-only OAuth code exchange. Each site has its own Google Drive app
// namespace. The browser receives a short-lived access token and an opaque,
// origin-bound HttpOnly cookie. A rebuild/restart doesn't end a valid sign-in.
import {createCipheriv,createDecipheriv,randomBytes} from 'node:crypto';
import {readBody,reply} from './session.mjs';

const cookie='__Host-dx-google';
const lifespan=30*86400;
const cookieFor=(value,age)=>cookie+'='+value+'; Secure; HttpOnly; Path=/; SameSite=Strict; Max-Age='+age;
const clear={'Set-Cookie':cookieFor('',0)};
const endpoint='https://oauth2.googleapis.com/token';

function seal(key,aad,data) {
  const iv=randomBytes(12);
  const cipher=createCipheriv('aes-256-gcm',key,iv);
  cipher.setAAD(aad);
  const body=Buffer.concat([cipher.update(JSON.stringify(data),'utf8'),cipher.final()]);
  return Buffer.concat([iv,cipher.getAuthTag(),body]).toString('base64url');
}
function unseal(key,aad,header) {
  try {
    const encoded=String(header||'').match(/(?:^|;\s*)__Host-dx-google=([a-zA-Z0-9_-]{55,3600})(?:;|$)/)?.[1];
    if (!encoded) return null;
    const body=Buffer.from(encoded,'base64url');
    const cipher=createDecipheriv('aes-256-gcm',key,body.subarray(0,12));
    cipher.setAAD(aad);
    cipher.setAuthTag(body.subarray(12,28));
    return JSON.parse(Buffer.concat([cipher.update(body.subarray(28)),cipher.final()]).toString('utf8'));
  } catch {return null;}
}

export function googleSessions(config,secure,{send=fetch,now=Date.now}={}) {
  const settings=config.googleSessions;
  const key=/^[a-f0-9]{64}$/.test(settings?.key)?Buffer.from(settings.key,'hex'):null;
  const cache=new Map(),refreshing=new Map();
  let active=0,attempts=[];
  async function token(client,grant) {
    const response=await send(endpoint,{
      method:'POST',redirect:'error',signal:AbortSignal.timeout(9500),
      body:new URLSearchParams({client_id:client.id,client_secret:client.secret,...grant})
    });
    const result=await response.json();
    if (result?.error==='invalid_grant') return null;
    if (!response.ok || typeof result?.access_token!=='string' || !result.access_token ||
        !Number.isFinite(result.expires_in) || result.expires_in<60) throw Error('Cannot connect');
    return {
      token:result.access_token,
      scope:typeof result.scope==='string'?result.scope:'',
      refresh:typeof result.refresh_token==='string'?result.refresh_token:null,
      until:now()+Math.min(3600,result.expires_in)*1000
    };
  }
  function deliver(res,result,session,headers={}) {
    const until=Math.min(result.until,session?.expires??Infinity);
    if (session) {
      if (cache.size>=256) cache.delete(cache.keys().next().value);
      cache.set(session.id,{token:result.token,scope:result.scope,until});
    }
    return reply(res,200,{access_token:result.token,scope:result.scope,
      expires_in:Math.floor((until-now())/1000),session:session?.id,rememberUntil:session?.expires},headers);
  }
  return async function handle(req,res,path) {
    const site=req.headers.origin;
    if (req.method!=='POST'||!secure(req)||req.headers['x-dashboard-action']!=='1'||
        req.headers['x-requested-with']!=='XmlHttpRequest'||req.headers['content-type']?.split(';')[0]!=='application/json'||
        (req.headers['sec-fetch-site'] && req.headers['sec-fetch-site']!=='same-origin')) {
      return reply(res,403,{error:'Use the secure dashboard.'});
    }
    const client=key && Object.hasOwn(settings.clients||{},site) && settings.clients[site];
    if (!client || !/^https:\/\/[a-zA-Z0-9.-]+(?::\d+)?$/.test(site) ||
        !/^[\w-]+\.apps\.googleusercontent\.com$/.test(client.id) || !client.secret) {
      return reply(res,404,{available:false});
    }
    if (path==='/api/google/config') return reply(res,200,{available:true,clientId:client.id});
    const aad=Buffer.from('google-v1|'+site+'|'+client.id);
    const session=unseal(key,aad,req.headers.cookie);
    if (path==='/api/google/logout') {
      if (session) cache.delete(session.id);
      return reply(res,200,{signedOut:true},clear);
    }
    if (!['/api/google/renew','/api/google/exchange'].includes(path)) return reply(res,404,{error:'Unknown operation.'});
    let data;
    try {data=await readBody(req);} catch {return reply(res,400,{error:'Invalid request.'});}
    const exchange=path==='/api/google/exchange';
    if (exchange) {
      if (typeof data?.code!=='string'|| !/^\S{8,2048}$/.test(data.code)) return reply(res,400,{error:'Missing code.'});
    } else {
      if (!session || !session.refresh || session.expires<=now()+30000) return reply(res,401,{error:'Sign in again.'},clear);
      if (data?.session!==session.id) return reply(res,409,{error:'Account changed.'});
      const last=cache.get(session.id);
      if (last && last.until>now()+90000 && data.force!==true) return deliver(res,last,session);
    }
    attempts=attempts.filter(t=>t>now()-60000);
    if (active>=12 || attempts.length>=100) return reply(res,429,{error:'Please retry in a minute.'},{'Retry-After':'60'});
    attempts.push(now());
    active++;
    try {
      if (exchange) {
        const result=await token(client,{grant_type:'authorization_code',code:data.code,redirect_uri:site});
        if (!result) return reply(res,401,{error:'Sign in again.'});
        if (session) cache.delete(session.id);
        if (!result.refresh) return deliver(res,result,null,clear);
        const signed={id:randomBytes(18).toString('hex'),refresh:result.refresh,expires:now()+lifespan*1000};
        const value=seal(key,aad,signed);
        if (value.length>3600) return deliver(res,result,null,clear);
        return deliver(res,result,signed,{'Set-Cookie':cookieFor(value,lifespan)});
      }
      if (!refreshing.has(session.id)) {
        refreshing.set(session.id,token(client,{grant_type:'refresh_token',refresh_token:session.refresh})
          .finally(()=>refreshing.delete(session.id)));
      }
      const result=await refreshing.get(session.id);
      if (!result) {
        cache.delete(session.id);
        return reply(res,401,{error:'Sign in again.'},clear);
      }
      const headers={};
      if (result.refresh && result.refresh!==session.refresh) {
        session.refresh=result.refresh;
        headers['Set-Cookie']=cookieFor(seal(key,aad,session),Math.floor((session.expires-now())/1000));
      }
      return deliver(res,result,session,headers);
    } catch {
      return reply(res,503,{error:'Google is temporarily unavailable.'});
    } finally {active--;}
  };
}
