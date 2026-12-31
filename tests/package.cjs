// Exercise exactly what a static host receives. No access to the working tree via HTTP.
const assert=require('node:assert/strict');
const test=require('node:test');
const {readFileSync}=require('node:fs');
const {createHash}=require('node:crypto');
const path=require('node:path');
const http=require('node:http');
const {unzipSync}=require('fflate');
const {chromium}=require('playwright');
const {root,serveSite,readSite}=require('../scripts/site.cjs');

async function addCard(page,type) {
  await page.click('#single-button-edit-btn');
  await page.click('#single-button-add-btn');
  await page.click('.widget-picker-item[data-widget-type="'+type+'"]');
  await page.click('#single-button-edit-btn');
}

test('ZIP installs in two folders and the previous tab can still open its tools while offline', {timeout:60000}, async t=>{
  const current=readSite();
  const files=unzipSync(readFileSync(path.join(root,'dist','Dashboard-X.zip')));
  assert.deepEqual(Object.keys(files),Object.keys(current));
  for (const [name,bytes] of Object.entries(files)) {
    assert.ok(current[name].equals(bytes),'Packaged copy must be current for '+name);
    files[name]=Buffer.from(bytes);
  }
  const preload=[...String(files['index.html']).matchAll(/type="module" src="(chunks\/[^"]+)"/g)].map(match=>match[1]);
  const required=new Set();
  function checkImports(file) {
    for (const [,relative] of String(files[file]).matchAll(/(?:from|import)"(\.\/[^"]+\.js)"/g)) {
      const name=path.posix.join(path.posix.dirname(file),relative);
      assert.ok(files[name],'Required static import is in the ZIP '+name);
      if (required.has(name)) continue;
      required.add(name);
      checkImports(name);
    }
  }
  checkImports('script.min.js');
  assert.deepEqual(preload,[...required].sort(),'Preload only the modules on the critical path');
  assert.ok(!preload.some(name=>/\/(?:cloud|settings|ai|widget-settings)-/.test(name)));
  const installs=['/tools/dashboard/','/second/'];
  const sites=installs.map(dir=>serveSite(files,dir));
  const missing=[],scenery=[];
  const server=http.createServer((req,res)=>{
    if (req.url.includes('/assets/scene-')) scenery.push(req.url);
    const i=installs.findIndex(dir=>req.url.startsWith(dir));
    res.on('finish',()=>{if (res.statusCode!==200) missing.push(req.url);});
    if (i===-1) return res.writeHead(404).end();
    sites[i](req,res);
  });
  await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
  t.after(()=>{server.close();server.closeAllConnections();});
  const origin='http://127.0.0.1:'+server.address().port;
  const browser=await chromium.launch({channel:'chrome'});
  t.after(()=>browser.close());
  const context=await browser.newContext();
  context.setDefaultTimeout(9000);
  const errors=[];
  await context.route(url=>url.origin!==origin,route=>route.abort());
  const open=async folder=>{
    const page=await context.newPage();
    page.on('pageerror',error=>errors.push(error.message));
    await page.goto(origin+folder);
    await page.locator('#main-search').waitFor();
    await page.waitForFunction(()=>!!navigator.serviceWorker.controller);
    const urls=await page.evaluate(async()=>{
      const registration=await navigator.serviceWorker.ready;
      const manifest=await fetch(document.querySelector('link[rel=manifest]').href).then(r=>r.json());
      await document.fonts.ready;
      return {
        scope:registration.scope, start:new URL(manifest.start_url,location.href).href,
        loaded:document.fonts.check('16px "DM Sans"'), icons:[...document.querySelectorAll('.app-mark')].map(mark=>mark.querySelector('img')?.naturalWidth ?? mark.textContent.trim().length)
      };
    });
    assert.equal(urls.scope,origin+folder);
    assert.equal(urls.start,urls.scope);
    assert.ok(urls.loaded && urls.icons.length===5 && urls.icons.every(size=>size>0));
    return page;
  };
  const first=await open(installs[0]);
  const second=await open(installs[1]);
  assert.deepEqual(scenery,[],'A fresh install never preloads the extra gallery images');
  const chosen='assets/scene-ripples.webp';
  await first.locator('#settings-icon').click();
  await first.locator('[data-settings-target=settings-background-section]').click();
  await first.click('#background-options [data-bg="./assets/scene-ripples.webp"]');
  await first.waitForFunction(async path=>!!await caches.match(new URL(path,location.href)),chosen);
  assert.ok(scenery.includes(installs[0]+chosen));
  await first.click('[data-settings-target=settings-search-section]');
  await first.check('#search-ai-launcher-toggle');
  await first.keyboard.press('Escape');
  await addCard(first,'todo');
  const requested=scenery.length;
  assert.equal(await first.evaluate(async()=>(await caches.keys()).filter(k=>k.endsWith('-shell')).length),2);
  await first.locator('.one-button-todo-input').fill('An unfinished entry');
  // Reclaiming a page with the very same worker should never interrupt input
  // or falsely suggest a new version. Confirm the reply from the active worker.
  const same=await first.evaluate(()=>new Promise(resolve=>{
    const service=navigator.serviceWorker;
    service.addEventListener('message',event=>resolve({
      version:event.data?.version,
      expected:document.querySelector('meta[name="dashboard-version"]').content,
      offered:!document.getElementById('update-ready').hidden
    }),{once:true});
    service.dispatchEvent(new Event('controllerchange'));
  }));
  assert.ok(same.version && same.version===same.expected);
  assert.equal(same.offered,false);
  const oldName=Object.keys(files).find(name=>name.startsWith('chunks/settings-'));
  const newName='chunks/settings-99999999.js';
  const upgrade={...files};
  for (const name of Object.keys(files).filter(n=>n.endsWith('.js'))) {
    upgrade[name]=Buffer.from(files[name].toString().replaceAll(path.basename(oldName),path.basename(newName)));
  }
  upgrade[newName]=upgrade[oldName];
  delete upgrade[oldName];
  const digest=createHash('sha256').update(upgrade['script.min.js']).digest('hex').slice(0,12);
  for (const file of ['sw.js','index.html']) {
    upgrade[file]=Buffer.from(upgrade[file].toString()
      .replace(/dashboard-x-v\d+-[a-f0-9]+/,'dashboard-x-v99-0123456789ab')
      .replace(/script\.min\.js\?v=\d+-[a-f0-9]+/g,'script.min.js?v=99-'+digest));
  }
  sites[0]=serveSite(upgrade,installs[0]);
  await first.evaluate(async()=>await (await navigator.serviceWorker.ready).update());
  await first.locator('#update-ready button').waitFor();
  assert.equal(await first.locator('.one-button-todo-input').inputValue(),'An unfinished entry');
  assert.equal(await first.evaluate(async()=>(await caches.keys()).filter(k=>k.endsWith('-shell')).length),3);
  assert.equal(scenery.length,requested,'A code update keeps the existing gallery cache');
  await context.setOffline(true);
  assert.ok(await first.evaluate(async path=>{
    const img=new Image();
    img.src=path;
    await img.decode();
    return img.naturalWidth>=1280;
  },chosen),'A chosen local wallpaper stays available after an offline upgrade');
  await first.locator('#settings-icon').click();
  await first.locator('#settings-panel.open').waitFor();
  await first.keyboard.press('Escape');
  await first.locator('.one-button-todo-input').press('Enter');
  await first.locator('#update-ready button').click();
  await first.waitForFunction(()=>document.querySelector('#update-ready')?.hidden);
  await first.locator('.one-button-todo-text').waitFor();
  assert.equal(await first.locator('.one-button-todo-text').innerText(),'An unfinished entry');
  await first.locator('#settings-icon').click();
  await first.locator('#settings-panel.open').waitFor();
  assert.ok(await first.evaluate(name=>performance.getEntriesByType('resource').some(r=>r.name.endsWith(name)),newName));
  await first.keyboard.press('Escape');
  await first.locator('.classic-ai-launcher').click();
  await first.locator('.one-button-ai-widget.fullscreen').waitFor();
  await first.keyboard.press('Escape');
  // Both installation paths share origin storage. Pick up the first tab's
  // new cards before changing the workspace from the second tab.
  await second.locator('#save-status [data-reload]').waitFor();
  await second.locator('#single-button-edit-btn').click({trial:true});
  await second.reload();
  await second.click('#single-button-edit-btn');
  await second.click('#page-new');
  await second.click('#page-create [data-design=simple]');
  await second.click('#page-create .primary');
  await second.locator('#page-create').waitFor({state:'detached'});
  await second.click('#single-button-edit-btn');
  assert.match(second.url(),/page=page-/);
  await second.reload();
  await second.locator('#app-filter').waitFor();
  await second.goto(origin+installs[1]+'privacy/');
  assert.match(await second.locator('h1').innerText(),/privacy/i);
  await second.getByText('Back to dashboard').click();
  await second.locator('#main-search').waitFor();
  assert.deepEqual(errors,[]);
  assert.deepEqual(missing,[]);
});

test('the new dashboard can start over cached entry files from the previous version', async t=>{
  const serve=serveSite(readSite());
  const legacy={
    '/previous':['text/html','<link rel="stylesheet" href="/style.min.css?v=58"><script type="module" src="/script.min.js?v=58"></script>'],
    '/style.min.css?v=58':['text/css',':root{--old-style:1}'],
    '/script.min.js?v=58':['text/javascript','document.documentElement.dataset.previous="yes"']
  };
  const server=http.createServer((req,res)=>{
    const item=legacy[req.url];
    if (item) return res.writeHead(200,{'Content-Type':item[0],'Cache-Control':'public,max-age=86400,immutable'}).end(item[1]);
    serve(req,res);
  });
  await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
  t.after(()=>{server.close(); server.closeAllConnections()});
  const base='http://127.0.0.1:'+server.address().port;
  const browser=await chromium.launch({channel:'chrome'});
  t.after(()=>browser.close());
  // Request interception would disable the HTTP cache.
  const page=await browser.newPage({serviceWorkers:'block'});
  await page.goto(base+'/previous');
  assert.ok(await page.evaluate(()=>document.documentElement.dataset.previous==='yes' && !!getComputedStyle(document.documentElement).getPropertyValue('--old-style')));
  delete legacy['/style.min.css?v=58'];
  delete legacy['/script.min.js?v=58'];
  await page.goto(base+'/');
  assert.ok(await page.evaluate(()=>!document.documentElement.dataset.previous && !getComputedStyle(document.documentElement).getPropertyValue('--old-style')));
  await page.locator('body:not(.dashboard-layout-pending) #main-search').waitFor({timeout:4000});
  assert.equal(await page.locator('.app-mark').count(),5);
});

test('server archive contains precisely the runtime and the static site, with no local configuration',()=>{
  const files=unzipSync(readFileSync(path.join(root,'dist','Dashboard-X-Server.zip')));
  const names=['server.mjs','metrics.mjs','session.mjs','google.mjs','media.mjs','queue.mjs','uptime.mjs'];
  const site=readSite();
  assert.deepEqual(Object.keys(files).sort(),[...names,...Object.keys(site).map(name=>'public/'+name)].sort());
  for(const file of names) assert.ok(readFileSync(path.join(root,'server',file)).equals(files[file]));
  for(const [name,content] of Object.entries(site)) assert.ok(content.equals(files['public/'+name]));
});

test('a controlled HTTPS page caches its tools but never private server responses or artwork',{timeout:55000},async t=>{
  const env=await require('./server-fixture.cjs').fixture({pages:true,tls:true});
  t.after(()=>env.close());
  const browser=await chromium.launch({channel:'chrome',args:['--ignore-certificate-errors-spki-list='+env.fixturePin]});
  t.after(()=>browser.close());
  const context=await browser.newContext({viewport:{width:1550,height:1024}});
  const page=await context.newPage();
  page.setDefaultTimeout(11500);
  const privateResults=[];
  page.on('response',response=>{
    if (new URL(response.url()).pathname.startsWith('/api/'))
      privateResults.push({path:new URL(response.url()).pathname,cache:response.headers()['cache-control'],worker:response.fromServiceWorker()});
  });
  await page.goto(env.origin);
  await page.waitForFunction(()=>!!navigator.serviceWorker.controller);
  const click=selector=>page.locator(selector).first().click();
  await click('#settings-icon');
  await click('[data-settings-target=settings-server-section]');
  await page.fill('#server-code',env.code);
  await click('#server-login [type=submit]');
  await click('#server-page');
  await click('#page-create .primary');
  await page.waitForFunction(()=>document.querySelectorAll('.live-ready').length===13);
  await page.waitForFunction(()=>[...document.querySelectorAll('.live-widget img')].some(i=>i.complete && i.naturalWidth>0));
  const privateCacheEntries=()=>page.evaluate(async()=>{
    const requests=(await Promise.all((await caches.keys()).map(async name=>(await caches.open(name)).keys()))).flat();
    return requests.filter(request=>new URL(request.url).pathname.startsWith('/api/')).length;
  });
  assert.ok(privateResults.some(r=>r.path==='/api/dashboard'));
  assert.ok(privateResults.some(r=>r.path==='/api/plex-art'));
  assert.ok(privateResults.every(r=>!r.worker && r.cache?.includes('no-store')));
  assert.equal(await privateCacheEntries(),0);
  await context.setOffline(true);
  const offline=await page.reload();
  assert.ok(offline.fromServiceWorker());
  await page.locator('body:not(.dashboard-layout-pending) .launcher-header').waitFor();
  assert.equal(await page.locator('.live-widget:visible').count(),0);
  assert.doesNotMatch(await page.locator('body').innerText(),/Test film|Sample GPU|Service 1|Test viewer/);
  assert.equal(await privateCacheEntries(),0);
  await context.setOffline(false);
  await page.waitForFunction(()=>document.querySelectorAll('.live-ready').length===13);
  await click('#settings-icon');
  await click('[data-settings-target=settings-server-section]');
  await click('#server-lock');
  await page.locator('#server-login:visible').waitFor();
  assert.equal(await page.locator('.live-widget:visible').count(),0);
  assert.equal(await privateCacheEntries(),0);
});

function deploymentBrowser() {
  const engine=process.env.DASH_BROWSER||'chrome';
  if (['firefox','webkit'].includes(engine)) return require('playwright')[engine].launch();
  return chromium.launch(engine==='chromium'?{}:{channel:engine});
}

test('a rolling deployment cannot mix old HTML, icons, stale entry files or a fallback page into a new offline cache',{timeout:40000},async t=>{
  const files=readSite();
  const version=String(files['sw.js']).match(/const APP_CACHE_VERSION = '([^']+)'/)[1];
  const next='dashboard-x-v99-9adecade0123';
  const later={...files};
  for (const file of ['sw.js','index.html']) later[file]=Buffer.from(String(files[file]).replace(version,next));
  const icon='assets/twitch.svg';
  const before=createHash('sha256').update(files[icon]).digest('hex').slice(0,12);
  later[icon]=Buffer.from(String(files[icon])+'\n<!-- updated logo -->');
  const after=createHash('sha256').update(later[icon]).digest('hex').slice(0,12);
  later['sw.js']=Buffer.from(String(later['sw.js']).replace(before,after)
    .replace(/art-[0-9a-f]{12}/,'art-9adecade0123'));
  const settings='/'+Object.keys(files).find(path=>path.startsWith('chunks/settings-'));
  const previous=serveSite(files),current=serveSite(later);
  const hits=new Map([['/',0],['/script.min.js',0],['/style.min.css',0],[settings,0],['/'+icon,0]]);
  const redownloaded=[];
  let upgrading=false;
  const server=http.createServer((req,res)=>{
    if (!upgrading) return previous(req,res);
    const path=new URL(req.url,'http://localhost').pathname;
    if (path.startsWith('/assets/') && path.endsWith('.svg') && path!=='/'+icon) redownloaded.push(path);
    if (hits.has(path)) {
      hits.set(path,hits.get(path)+1);
      if (hits.get(path)===1) {
        if(path==='/' || path==='/'+icon) return previous(req,res);
        if(path===settings) return res.writeHead(200,{'Content-Type':'text/html'}).end(files['index.html']);
        const type=path.endsWith('.js')?'application/javascript':'text/css';
        return res.writeHead(200,{'Content-Type':type}).end('/* stale */');
      }
    }
    current(req,res);
  });
  await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
  t.after(()=>{server.close();server.closeAllConnections();});
  const origin='http://127.0.0.1:'+server.address().port+'/';
  const browser=await deploymentBrowser();
  t.after(()=>browser.close());
  const context=await browser.newContext();
  await context.route(/^https:/,r=>r.abort());
  const page=await context.newPage();
  page.setDefaultTimeout(13500);
  await page.goto(origin);
  await page.waitForFunction(()=>navigator.serviceWorker.controller);
  await page.locator('#main-search').fill('unfinished');
  upgrading=true;
  await page.evaluate(async()=>{await (await navigator.serviceWorker.ready).update();});
  await page.locator('#update-ready button').waitFor();
  for (const [path,count] of hits) assert.ok(count>=2,'Bad file was not retried: '+path);
  assert.deepEqual(redownloaded,[],'An artwork update can reuse verified icons from the previous install');
  assert.equal(await page.locator('#main-search').inputValue(),'unfinished');
  // Firefox's offline emulation can block navigation before the worker
  // receives it. Stop the actual origin for the same check in every engine.
  await new Promise(resolve=>{server.close(resolve);server.closeAllConnections();});
  await page.locator('#update-ready button').click();
  await page.waitForFunction(v=>document.querySelector('meta[name=dashboard-version]')?.content===v,next);
  assert.equal(await page.evaluate(async name=>(await fetch(name)).text(),icon),String(later[icon]));
  await page.locator('body:not(.dashboard-layout-pending) #settings-icon').click();
  await page.locator('#settings-panel.open').waitFor();
  assert.equal(await page.locator('#startup-error[open]').count(),0);
});

test('a deployment that never finishes leaves the last working release available offline',{timeout:40000},async t=>{
  const files=readSite();
  const current=serveSite(files);
  const version=String(files['sw.js']).match(/const APP_CACHE_VERSION = '([^']+)'/)[1];
  const broken='dashboard-x-v99-afafafafafaf';
  const incomplete=serveSite({...files,'sw.js':Buffer.from(String(files['sw.js']).replace(version,broken))});
  let publish=false,attempts=0;
  const server=http.createServer((req,res)=>{
    if(publish&&req.url.split('?')[0]==='/') attempts++;
    (publish?incomplete:current)(req,res);
  });
  await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
  t.after(()=>{server.close();server.closeAllConnections();});
  const origin='http://127.0.0.1:'+server.address().port+'/';
  const browser=await deploymentBrowser();
  t.after(()=>browser.close());
  const page=await browser.newPage();
  await page.route(/^https:/,r=>r.abort());
  page.setDefaultTimeout(14000);
  await page.goto(origin);
  await page.waitForFunction(()=>navigator.serviceWorker.controller);
  await addCard(page,'notes');
  const notes=page.locator('.one-button-notes-editor').first();
  await notes.fill('Keep this note');
  await notes.blur();
  await page.waitForFunction(()=>localStorage.dashboard_single_widget_settings?.includes('Keep this note'));
  publish=true;
  const state=await page.evaluate(async()=>{
    const service=navigator.serviceWorker;
    const current=service.controller;
    const reg=await service.ready;
    const outcome=new Promise(resolve=>reg.addEventListener('updatefound',()=>{
      const candidate=reg.installing;
      candidate.addEventListener('statechange',()=>{
        if (['activated','redundant'].includes(candidate.state)) resolve(candidate.state);
      });
    },{once:true}));
    await reg.update();
    return {result:await outcome,unchanged:service.controller===current,caches:await caches.keys()};
  });
  assert.ok(attempts>1);
  assert.equal(state.result,'redundant');
  assert.ok(state.unchanged);
  assert.ok(!state.caches.includes(broken+'-shell'));
  await new Promise(resolve=>{server.close(resolve);server.closeAllConnections();});
  const nav=await page.reload();
  assert.ok(nav.fromServiceWorker());
  assert.equal(await page.locator('meta[name="dashboard-version"]').getAttribute('content'),version);
  assert.equal(await notes.innerText(),'Keep this note');
  await page.locator('#settings-icon').click();
  await page.locator('#settings-panel.open').waitFor();
});

test('an open dashboard recovers after reconnecting mid-deployment and missing the first update message',{timeout:55000},async t=>{
  const files=readSite();
  const version=String(files['sw.js']).match(/const APP_CACHE_VERSION = '([^']+)'/)[1];
  const next='dashboard-x-v99-22deee12abcd';
  const later={...files};
  for (const file of ['sw.js','index.html']) later[file]=Buffer.from(String(files[file]).replace(version,next));
  const old=serveSite(files),current=serveSite(later);
  let publish=false,ready=false,attempts=0;
  const server=http.createServer((req,res)=>{
    if (!publish) return old(req,res);
    const path=new URL(req.url,'http://localhost').pathname;
    if (path==='/sw.js') attempts++;
    if (path==='/' && !ready) return old(req,res);
    current(req,res);
  });
  await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
  t.after(()=>{server.close();server.closeAllConnections();});
  const browser=await deploymentBrowser();
  t.after(()=>browser.close());
  const page=await browser.newPage();
  await page.route(/^https:/,r=>r.abort());
  page.setDefaultTimeout(12000);
  await page.addInitScript(target=>{
    // Reproduce a suspended tab that misses its controller's first reply.
    navigator.serviceWorker.addEventListener('message',e=>{
      if (e.data?.version===target && !window.resumed) {
        window.missedVersion=true;
        e.stopImmediatePropagation();
      }
    });
  },next);
  await page.goto('http://127.0.0.1:'+server.address().port+'/');
  await page.waitForFunction(()=>navigator.serviceWorker.controller?.state==='activated');
  await addCard(page,'todo');
  const draft=page.locator('.one-button-todo-input').first();
  await draft.fill('Keep this draft open');
  await page.evaluate(async()=>{
    const registration=await navigator.serviceWorker.ready;
    registration.addEventListener('updatefound',()=>{
      const worker=registration.installing;
      worker.addEventListener('statechange',()=>{
        if(worker.state==='redundant') window.failedInstall=true;
      });
    },{once:true});
  });
  publish=true;
  await page.evaluate(()=>window.dispatchEvent(new Event('online')));
  await page.waitForFunction(()=>window.failedInstall);
  assert.equal(await page.locator('meta[name="dashboard-version"]').getAttribute('content'),version);
  assert.equal(await draft.inputValue(),'Keep this draft open');
  ready=true;
  await page.waitForFunction(()=>window.missedVersion,null,{timeout:26500});
  assert.ok(attempts>=2,'The page should retry the failed update once');
  assert.ok(await page.locator('#update-ready').isHidden());
  await page.evaluate(()=>{
    window.resumed=true;
    document.dispatchEvent(new Event('visibilitychange'));
  });
  await page.locator('#update-ready button').waitFor();
  assert.equal(await draft.inputValue(),'Keep this draft open');
  await draft.press('Enter');
  await page.locator('#update-ready button').click();
  await page.waitForFunction(v=>document.querySelector('meta[name="dashboard-version"]')?.content===v,next);
  await page.getByText('Keep this draft open',{exact:true}).first().waitFor();
});
