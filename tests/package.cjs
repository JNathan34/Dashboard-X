// Exercise exactly what a static host receives. No access to the working tree via HTTP.
const assert=require('node:assert/strict');
const test=require('node:test');
const {readFileSync}=require('node:fs');
const path=require('node:path');
const http=require('node:http');
const {unzipSync}=require('fflate');
const {chromium}=require('playwright');
const {root,serveSite,readSite}=require('../scripts/site.cjs');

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
  await first.locator('#page-scene').selectOption('scene-ripples');
  await first.waitForFunction(async path=>!!await caches.match(new URL(path,location.href)),chosen);
  assert.ok(scenery.includes(installs[0]+chosen));
  await first.keyboard.press('Escape');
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
  for (const file of ['sw.js','index.html']) {
    upgrade[file]=Buffer.from(upgrade[file].toString().replace(/dashboard-x-v\d+-[a-f0-9]+/,'dashboard-x-v99-0123456789ab'));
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
  await second.goto(origin+installs[1]+'?view=apps');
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
  const names=['server.mjs','metrics.mjs','session.mjs','media.mjs','queue.mjs'];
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
