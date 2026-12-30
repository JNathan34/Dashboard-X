const test=require('node:test');
const assert=require('node:assert/strict');
const {Readable}=require('node:stream');

async function fixture() {
  const {googleSessions}=await import('../server/google.mjs');
  const {forwardAPI}=await import('../server/pages.mjs');
  const pages='https://pages.example.org',origin='https://server.example.org';
  const client=site=>({id:new URL(site).hostname.split('.')[0]+'.apps.googleusercontent.com',secret:'server-only-'+site});
  const config={googleSessions:{key:'11'.repeat(32),clients:{[pages]:client(pages),[origin]:client(origin)}}};
  const results=[];
  let clock=Date.now(),failure='';
  const send=async (url,options)=>{
    assert.equal(url,'https://oauth2.googleapis.com/token');
    const body=Object.fromEntries(options.body);
    results.push(body);
    if (failure==='outage') throw Error('Network down');
    if (failure==='expired') return Response.json({error:'invalid_grant'},{status:400});
    return Response.json({
      access_token:'temporary-'+results.length,expires_in:3600,scope:'profile',
      ...(body.code && body.code!=='short-only'?{refresh_token:'long-lived-on-server'}:{})
    });
  };
  const server=()=>googleSessions(config,()=>true,{send,now:()=>clock});
  let action=server();
  async function channel(url,options) {
    const req=Readable.from([Buffer.from(await new Response(options.body).text())]);
    req.headers=Object.fromEntries(new Headers(options.headers));
    req.method=options.method;
    let fields,status,data;
    const res={writeHead(n,h){fields=h;status=n;},end(body){data=body;}};
    await action(req,res,new URL(url).pathname);
    if (data.includes('long-lived-on-server') || data.includes('server-only-')) throw Error('Exposed private credential');
    return new Response(data,{status,headers:fields});
  }
  async function api(op,{site=pages,body={},cookie='',headers={}}={}) {
    const options={method:'POST',body:JSON.stringify(body),headers:{
      'content-type':'application/json',origin:site,'x-requested-with':'XmlHttpRequest',
      'x-dashboard-action':'1',cookie,'sec-fetch-site':'same-origin',...headers
    }};
    const url=site+'/api/google/'+op;
    const result=site===pages?await forwardAPI(new Request(url,options),{DASHBOARD_SITE:pages,DASHBOARD_UPSTREAM:origin},channel):await channel(url,options);
    assert.match(result.headers.get('cache-control'),/no-store/);
    return {status:result.status,data:await result.json(),cookie:result.headers.get('set-cookie')};
  }
  return {api,results,origin,pages,advance:n=>{clock+=n*1000;},restart:()=>{action=server();},fail:f=>{failure=f;}};
}

test('30-day Google sessions use separate origins and can renew after a restart',async()=>{
  const {api,results,pages,origin,advance,restart,fail}=await fixture();
  for (const site of [pages,origin]) {
    const config=await api('config',{site});
    assert.equal(config.data.clientId,site.slice(8).split('.')[0]+'.apps.googleusercontent.com');
    const exchange=await api('exchange',{site,body:{code:'new-test-code'}});
    assert.equal(exchange.status,200);
    assert.equal(results.at(-1).redirect_uri,site);
    assert.equal(results.at(-1).client_id,config.data.clientId);
    assert.match(exchange.cookie,/^__Host-dx-google=[\w-]+; Secure; HttpOnly; Path=\/; SameSite=Strict; Max-Age=2592000$/);
    const cookie=exchange.cookie.split(';')[0];
    const body={session:exchange.data.session};
    const call=()=>api('renew',{site,cookie,body});
    assert.equal((await call()).data.access_token,exchange.data.access_token);
    assert.equal((await api('renew',{site:site===pages?origin:pages,cookie,body})).status,401);
    assert.equal((await api('renew',{site,cookie,body:{session:'old'}})).status,409);
    advance(3580);
    restart();
    fail('outage');
    assert.equal((await call()).status,503);
    fail('');
    const renewed=await call();
    assert.equal(renewed.status,200);
    assert.equal(renewed.data.rememberUntil,exchange.data.rememberUntil);
    assert.notEqual(renewed.data.access_token,exchange.data.access_token);
    assert.equal(results.at(-1).refresh_token,'long-lived-on-server');
    advance(30*86400);
    const expired=await call();
    assert.equal(expired.status,401);
    assert.match(expired.cookie,/Max-Age=0/);
  }
});

test('Google code flow validates origins, action headers, cookie integrity, sign-out and revoked grants',async()=>{
  const {api,results,origin,pages,fail,restart}=await fixture();
  const body={code:'new-test-code'};
  for (const site of [origin,pages]) {
    for(const headers of [{'sec-fetch-site':'cross-site'},{'x-requested-with':''},{'x-dashboard-action':''},{'content-type':'text/plain'}]) {
      assert.equal((await api('exchange',{site,body,headers})).status,403);
    }
  }
  assert.equal((await api('exchange',{body,headers:{origin:'https://other.example.org'}})).status,403);
  assert.equal((await api('exchange',{site:'https://unsupported.example.org',body})).status,404);
  assert.equal((await api('exchange',{body:{}})).status,400);
  assert.equal(results.length,0);
  const short=await api('exchange',{body:{code:'short-only'}});
  assert.equal(short.data.session,undefined);
  const exchange=await api('exchange',{body});
  const cookie=exchange.cookie.split(';')[0];
  assert.equal((await api('renew',{cookie:cookie.slice(0,-6),body:{session:exchange.data.session}})).status,401);
  restart();
  fail('expired');
  assert.equal((await api('renew',{cookie,body:{session:exchange.data.session}})).status,401);
  assert.match((await api('logout',{cookie})).cookie,/Max-Age=0/);
});
