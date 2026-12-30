// Real browser + dashboard client + session handler. Only Google and the
// network are simulated. No account, browser profile or secrets are needed.
const {test}=require('node:test');
const assert=require('node:assert/strict');
const {Readable}=require('node:stream');
const playwright=require('playwright');
const {readSite}=require('../scripts/site.cjs');
const engine=process.env.DASH_BROWSER||'chrome';
const site='https://start.example.test';
const scope='https://www.googleapis.com/auth/drive.appdata';
const mockClient='dashboard-test.apps.googleusercontent.com';
const day=86400000;
const types={js:'application/javascript',html:'text/html',svg:'image/svg+xml',css:'text/css',webp:'image/webp',
  png:'image/png',woff2:'font/woff2',webmanifest:'application/manifest+json'};
async function dashboard(t){
  const browser=await (['chrome','msedge','chromium'].includes(engine)?playwright.chromium:playwright[engine])
    .launch(['chrome','msedge'].includes(engine)?{channel:engine}:{});
  const errors=[];
  t.after(async()=>{await browser.close();assert.deepEqual(errors,[]);});
  const ctx=await browser.newContext({serviceWorkers:'block'});
  ctx.on('page',p=>{p.setDefaultTimeout(4500);p.on('pageerror',e=>errors.push(e.message));});
  const files=readSite();
  files['index.html']=Buffer.from(String(files['index.html']).replace('<head>','<head><meta name="google-client" content="'+mockClient+'">'));
  const session={now:Date.now(),requests:[],grants:[],mode:'long'};
  const {googleSessions}=await import('../server/google.mjs');
  const google=googleSessions({googleSessions:{key:'45'.repeat(32),clients:{[site]:{id:mockClient,secret:'fixture-only'}}}},
    ()=>true,{now:()=>session.now,send:async(_url,{body})=>{
      session.grants.push(body.get('grant_type'));
      if (session.mode==='offline') throw Error('offline');
      if (session.mode==='revoked') return Response.json({error:'invalid_grant'},{status:400});
      return Response.json({access_token:'access-value-'+session.grants.length,scope,expires_in:3600,
        ...(body.has('code') && session.mode!=='short'?{refresh_token:'private-fixture'}:{})});
    }});
  await ctx.route('**/*',async route=>{
    const r=route.request(),u=new URL(r.url());
    if (u.href.startsWith('https://accounts.google.com/gsi/client')) return route.fulfill({contentType:'application/javascript',body:`
      window.google={accounts:{oauth2:{
        initTokenClient:options=>({requestAccessToken:extra=>{
          window.lastGrant='temporary';
          options.callback({access_token:'access-legacy',expires_in:3600,scope:extra.scope});
        }}),
        initCodeClient:options=>({requestCode:()=>{
          window.lastGrant='remembered';window.grantScope=options.scope;
          options.callback({code:'consent-for-fixture-only'});
        }})
      }}};
    `});
    if (u.hostname==='www.googleapis.com') return route.fulfill({
      headers:{'Access-Control-Allow-Origin':'*','Access-Control-Allow-Headers':'Authorization'},
      json:{name:'Test User',email:'person@example.test'}
    });
    if (u.origin!==site) return route.abort();
    if (u.pathname.startsWith('/api/google/')) {
      const req=Readable.from([Buffer.from(r.postData()||'')]);
      req.headers=await r.allHeaders();
      req.method=r.method();
      session.requests.push(u.pathname.split('/').pop());
      if (u.pathname==='/api/google/config' && session.oldResponses>0) {
        session.oldResponses--;
        return route.fulfill({status:404,json:{available:false}});
      }
      let status,headers,body;
      const res={writeHead(n,h){status=n;headers=h;},end(data){body=data;}};
      await google(req,res,u.pathname);
      assert.doesNotMatch(body,/fixture-only|private-fixture/);
      return route.fulfill({status,headers,body});
    }
    const file=u.pathname.slice(1)||'index.html';
    if (!Object.hasOwn(files,file)) return route.fulfill({status:404,body:'Missing'});
    return route.fulfill({body:files[file],contentType:types[file.split('.').pop()]||'application/octet-stream'});
  });
  const open=async(p)=>{
    p??=await ctx.newPage();
    await p.goto(site);
    await p.locator('body.board-layout:not(.dashboard-layout-pending)').waitFor();
    await p.click('#settings-icon');
    await p.click('[data-settings-target=settings-backup-section]');
    await p.waitForSelector('#cloud-auth-btn');
    return p;
  };
  const signIn=async(p,remember=true)=>{
    await p.waitForSelector('#cloud-session-choice');
    assert.equal(await p.isChecked('#cloud-remember'),true);
    assert.equal(await p.isChecked('#cloud-calendar-enabled'),false);
    if (!remember) await p.uncheck('#cloud-remember');
    await p.click('#cloud-auth-btn');
    await p.waitForSelector('#cloud-user-card:has-text("Test User")');
  };
  return {session,open,signIn,ctx};
}
const marker=p=>p.evaluate(()=>localStorage.getItem('google_session_id'));
const connected=p=>p.waitForSelector('#cloud-permissions [data-access=drive][data-ready=true]');
test('opening Account during a rolling update retries discovery without reusing a Google code',async t=>{
  const {session,open,signIn}=await dashboard(t);
  session.oldResponses=1;
  const p=await open();
  await signIn(p);
  await connected(p);
  assert.deepEqual(session.requests,['config','config','exchange']);
  assert.deepEqual(session.grants,['authorization_code']);
  assert.ok(await marker(p));
});

test('a temporary outage does not hide the 30 day choice for the rest of the tab',async t=>{
  const {session,open,signIn}=await dashboard(t);
  session.oldResponses=2;
  const p=await open();
  await p.waitForResponse(r=>r.url()===site+'/api/google/config' && session.oldResponses===0);
  assert.ok(await p.isHidden('#cloud-session-choice'));
  await p.click('[data-settings-target=settings-apps-section]');
  await p.click('[data-settings-target=settings-backup-section]');
  await signIn(p);
  await connected(p);
  assert.deepEqual(session.requests,['config','config','config','exchange']);
});

test('remembered Google access renews after a browser reload, survives a network failure and signs out across tabs',async t=>{
  const {session,open,signIn,ctx}=await dashboard(t);
  const p=await open();
  await signIn(p);
  await connected(p);
  assert.equal(await p.evaluate(()=>window.lastGrant),'remembered');
  assert.match(await p.innerText('#cloud-status-text'),/Signed in until/);
  assert.doesNotMatch(await p.evaluate(()=>window.grantScope),/calendar/);
  const id=await marker(p);
  assert.match(id,/^[0-9a-f]{36}$/);
  assert.doesNotMatch(await p.evaluate(()=>JSON.stringify(localStorage)+document.cookie),/access-value|private-fixture|__Host-dx-google/);
  const cookie=(await ctx.cookies()).find(c=>c.name==='__Host-dx-google');
  assert.ok(cookie?.httpOnly && cookie.secure && cookie.sameSite==='Strict');
  assert.ok(Math.abs(cookie.expires*1000-Date.now()-30*day)<120000);
  session.now+=3*day;
  const second=await open();
  await connected(second);
  assert.deepEqual(session.grants,['authorization_code','refresh_token']);
  session.mode='offline';session.now+=day;
  await open(p);
  await p.waitForFunction(()=>document.querySelector('#cloud-status-text').innerText.includes('Retrying')||
    document.querySelector('#cloud-status-text').innerText.includes('Restoring'));
  assert.equal(await marker(p),id);
  session.mode='long';
  await p.evaluate(()=>window.dispatchEvent(new Event('online')));
  await connected(p);
  assert.equal(await marker(p),id);
  await p.click('#cloud-auth-btn');
  await second.waitForSelector('#cloud-session-choice');
  assert.equal(await marker(second),null);
  await p.waitForTimeout(150);
  assert.ok(session.requests.includes('logout'));
  assert.equal((await ctx.cookies()).some(c=>c.name==='__Host-dx-google'),false);
});
test('short Google access is kept separate, can be extended and expires after 30 days',async t=>{
  const {session,open,signIn}=await dashboard(t);
  const p=await open();
  await signIn(p,false);
  assert.equal(await p.evaluate(()=>window.lastGrant),'temporary');
  assert.equal(await marker(p),null);
  assert.deepEqual(session.grants,[]);
  await p.click('#cloud-extend-btn');
  await p.waitForFunction(()=>!!localStorage.google_session_id);
  await p.waitForSelector('#cloud-user-card:has-text("Test User")');
  assert.equal(await p.evaluate(()=>localStorage.getItem('google_access_token')),null);
  session.now+=31*day;
  await open(p);
  await p.waitForSelector('#cloud-auth-btn:has-text("Reconnect")');
  assert.equal(await marker(p),null);
  assert.equal(await p.isVisible('#cloud-upload-btn'),false);
});
test('a denied refresh ends the session and a missing refresh token never claims 30 days',async t=>{
  const {session,open,signIn}=await dashboard(t);
  const p=await open();
  session.mode='short';
  await signIn(p);
  assert.equal(await marker(p),null);
  await p.waitForSelector('#cloud-extend-btn');
  await p.waitForSelector('#cloud-status-text:has-text("temporary access")');
  session.mode='long';
  await p.click('#cloud-extend-btn');
  await p.waitForFunction(()=>!!localStorage.google_session_id);
  await p.waitForSelector('#cloud-user-card:has-text("Test User")');
  session.now+=day;
  session.mode='revoked';
  await open(p);
  await p.waitForSelector('#cloud-auth-btn:has-text("Reconnect")');
  assert.equal(await marker(p),null);
});
