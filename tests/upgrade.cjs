// Optional integration check. Read the sanitised previous release directly
// from Git so no old bundles or embedded API keys are copied into the tree.
const {test}=require('node:test');
const assert=require('node:assert/strict');
const {execFileSync}=require('node:child_process');
const {readFile}=require('node:fs/promises');
const http=require('node:http');
const {chromium}=require('playwright');
const {root,readSite,serveSite}=require('../scripts/site.cjs');

const previousCommit='7bdf2491b8c3dc77a5cb846671f71b0ec881cb6d';
const note='Plan a day trip · 旅行';
const task='Check the timetable';
const edit='#single-button-edit-btn';
const notes='.one-button-notes-editor';
const ready='body:not(.dashboard-layout-pending) .launcher-header';
const current=readSite();
const expected=String(current['sw.js']).match(/const APP_CACHE_VERSION = '(.+?)'/)[1];

function readPreviousBuild() {
  const git=(...args)=>execFileSync('git',args,{cwd:root,windowsHide:true});
  const files=git('ls-tree','-r','--name-only',previousCommit).toString().split('\n')
    .filter(file=>/^(?:chunks\/[\w-]+\.js|index\.html|sw\.js|style\.min\.css|script\.min\.js|fav\.png|(?:privacy|terms)\/index\.html)$/.test(file));
  return Object.fromEntries(files.map(file=>[file,git('show',previousCommit+':'+file)]));
}

async function enterOldContent(page) {
  await page.locator('body:not(.dashboard-layout-pending) '+edit).waitFor();
  assert.equal(await page.locator('.launcher-header').count(),0);
  for (const type of ['notes','todo']) {
    await page.locator(edit).click();
    await page.locator('#single-button-add-btn').click();
    await page.locator(`.widget-picker-item[data-widget-type="${type}"]`).click();
    await page.keyboard.press('Escape');
    if (await page.locator('body.one-button-edit').count()) await page.locator(edit).click();
  }
  const editor=page.locator(notes).first();
  await editor.fill(note);
  await editor.blur();
  const entry=page.locator('.one-button-todo-input').first();
  await entry.fill(task);
  await entry.press('Enter');
  await page.waitForFunction(([note,task])=>{
    const saved=localStorage.dashboard_single_widget_settings;
    return saved?.includes(note) && saved.includes(task);
  },[note,task]);
}

async function verifyContent(page) {
  await page.locator(ready).waitFor();
  assert.equal(await page.locator(notes).first().innerText(),note);
  assert.equal(await page.locator('.one-button-todo-text').first().innerText(),task);
  assert.equal(await page.locator('.app-mark').count(),5);
  assert.equal(await page.locator('#save-status').isVisible(),false);
  assert.equal(await page.locator('meta[name=dashboard-version]').getAttribute('content'),expected);
}

test('the previous dashboard can upgrade in place and transfer its JSON to a fresh profile', {timeout:120000}, async t=>{
  const previous=readPreviousBuild();
  const browser=await chromium.launch({channel:'chrome'});
  t.after(()=>browser.close());
  for (const folder of ['/','/start/']) {
    await t.test('upgrade at '+folder,async t=>{
      const errors=[];
      let serve=serveSite(previous,folder);
      const server=http.createServer((req,res)=>{
        res.on('finish',()=>{if (res.statusCode!==200) errors.push(req.url);});
        serve(req,res);
      });
      await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
      t.after(()=>{server.close();server.closeAllConnections();});
      const origin='http://127.0.0.1:'+server.address().port;
      const url=origin+folder;
      async function open() {
        const context=await browser.newContext({viewport:{width:1366,height:768}});
        t.after(()=>context.close());
        context.setDefaultTimeout(15000);
        await context.route(url=>url.origin!==origin,route=>route.abort());
        context.on('weberror',error=>errors.push(error.error().message));
        const page=await context.newPage();
        await page.goto(url);
        await page.waitForFunction(()=>!!navigator.serviceWorker.controller);
        return page;
      }
      const page=await open();
      await page.reload();
      await enterOldContent(page);
      let backup;
      if (folder==='/') {
        await page.locator('#settings-icon').click();
        await page.locator('[data-settings-target=settings-backup-section]').click();
        const pending=page.waitForEvent('download');
        await page.locator('#export-settings-btn').click();
        backup=await readFile(await (await pending).path());
        assert.ok(backup.includes(note) && backup.includes(task));
        await page.locator('#settings-close-btn-top').click();
      }

      serve=serveSite(current,folder);
      await page.evaluate(async()=>await (await navigator.serviceWorker.ready).update());
      await verifyContent(page);
      await page.reload();
      await verifyContent(page);
      await page.context().setOffline(true);
      const second=await page.context().newPage();
      await second.goto(url);
      await verifyContent(second);
      await second.close();
      await page.reload();
      await verifyContent(page);
      await page.locator('#settings-icon').click();
      await page.locator('#settings-panel.open').waitFor();

      if (backup) {
        const clean=await open();
        await clean.locator(ready).waitFor();
        assert.equal(await clean.locator(notes).count(),0);
        await clean.locator('#settings-icon').click();
        await clean.locator('[data-settings-target=settings-backup-section]').click();
        await clean.locator('#import-settings-input').setInputFiles({
          name:'dashboard_settings.json',mimeType:'application/json',buffer:backup
        });
        await clean.locator('#restore-backup[open]').waitFor();
        assert.equal(await clean.evaluate(text=>localStorage.dashboard_single_widget_settings?.includes(text)??false,note),false);
        await Promise.all([clean.waitForEvent('domcontentloaded'),clean.locator('#restore-backup .primary').click()]);
        await verifyContent(clean);
      }
      assert.deepEqual(errors,[]);
    });
  }
});

// Exercise earlier public grid releases as well as the original
// launcher above. The older service worker should update an already open page
// without dropping per-page data, saved placements or the local layout library.
const previousGrid='afbabb456511a6d2afaac525a65e7818264aef88';
function readPreviousGrid(commit=previousGrid) {
  const {unzipSync}=require('fflate');
  const snapshot=execFileSync('git',['archive','--format=zip',commit,
    'index.html','script.min.js','style.min.css','sw.js','manifest.webmanifest','fav.png','chunks','privacy','terms','assets','*.svg'],
    {cwd:root,windowsHide:true,maxBuffer:24*1024*1024});
  return Object.fromEntries(Object.entries(unzipSync(snapshot))
    .filter(([name])=>!name.endsWith('/')).map(([name,bytes])=>[name,Buffer.from(bytes)]));
}
test('the deployed grid upgrades an open tab with a custom page, edits and saved layout intact',{timeout:120000},async t=>{
  let serve=serveSite(readPreviousGrid());
  const server=http.createServer((req,res)=>serve(req,res));
  await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
  t.after(()=>{server.close();server.closeAllConnections();});
  const origin='http://127.0.0.1:'+server.address().port;
  const browser=await chromium.launch({channel:'chrome'});
  t.after(()=>browser.close());
  const ctx=await browser.newContext({viewport:{width:1700,height:1000},reducedMotion:'reduce'});
  await ctx.route(url=>url.origin!==origin,route=>route.abort());
  const errors=[];
  ctx.on('weberror',error=>errors.push(error.error().message));
  const p=await ctx.newPage();
  p.setDefaultTimeout(12500);
  const click=sel=>p.locator(sel).first().click();
  const saved=()=>p.evaluate(()=>JSON.parse(localStorage.dashboard_workspace_v1));
  await p.goto(origin+'/');
  await p.waitForFunction(()=>!!navigator.serviceWorker.controller);
  await p.locator(ready).waitFor();
  assert.match(await p.locator('meta[name=dashboard-version]').getAttribute('content'),/dashboard-x-v59-/);
  await p.locator(notes).fill(note);
  await p.locator(notes).blur();
  await p.locator('.one-button-todo-input').fill(task);
  await p.keyboard.press('Enter');
  await click(edit);
  await p.locator('.card-more').first().waitFor();
  await p.locator('.apps-item').first().focus();
  await p.keyboard.press('Alt+ArrowLeft');
  await click('#layout-save');
  await p.locator('dialog[aria-label="Save page layout"] input').fill('Saved before update');
  await click('dialog[aria-label="Save page layout"] .primary');
  await click(edit);
  if (await p.locator('#page-new').isHidden()) await click('#dock-toggle');
  await click('#page-new');
  await p.locator('#page-create input').fill('Personal');
  await p.locator('#page-create select').selectOption('copy');
  await click('#page-create .primary');
  await p.waitForFunction(()=>document.querySelector('#page-tabs [aria-current]')?.textContent==='Personal');
  const before=await saved();
  assert.equal(before.pages.length,2);
  assert.ok(Object.keys(before.views.home.desktop).length>=7);
  assert.equal(before.layouts[0].name,'Saved before update');
  const checkHome=async()=>{
    await p.locator(ready).waitFor();
    await p.waitForFunction(()=>document.title==='Dashboard X'&&!document.body.classList.contains('changing-page'));
    assert.equal(await p.locator(notes+':visible').innerText(),note);
    assert.equal(await p.locator('.one-button-todo-text:visible').innerText(),task);
    assert.equal(await p.locator('a.apps-item:visible').count(),5);
    assert.equal(await p.locator('#save-status').isVisible(),false);
    const now=await saved();
    assert.deepEqual(now.pages,before.pages);
    assert.deepEqual(now.assigned,before.assigned);
    assert.deepEqual(now.layouts,before.layouts);
    assert.deepEqual(now.views.home.desktop,before.views.home.desktop);
  };
  serve=serveSite(current);
  await p.evaluate(async()=>await (await navigator.serviceWorker.ready).update());
  await p.locator('meta[name=dashboard-version][content="'+expected+'"]').waitFor({state:'attached',timeout:30000});
  await p.locator(ready).waitFor();
  assert.equal(await p.title(),'Personal · Dashboard X');
  assert.equal(await p.locator('#dock-toggle,#corner-menu,#page-tabs').count(),0);
  assert.equal(await p.locator('a.apps-item:visible').count(),5);
  await click('#page-previous');
  await checkHome();
  for (const [width,height] of [[1100,610],[740,710],[390,844],[1700,1000]]) {
    await p.setViewportSize({width,height});
    await p.evaluate(()=>new Promise(done=>requestAnimationFrame(()=>requestAnimationFrame(()=>done()))));
    assert.equal(await p.evaluate(()=>document.scrollingElement.scrollHeight>innerHeight),false);
    assert.deepEqual((await saved()).views.home.desktop,before.views.home.desktop);
  }
  await checkHome();
  await ctx.setOffline(true);
  await p.reload();
  await checkHome();
  await click(edit);
  await click('#manage-pages');
  await click('#page-manager [data-tab=layouts]');
  assert.equal(await p.locator('.saved-layout strong').innerText(),'Saved before update');
  assert.deepEqual(errors,[]);
  await ctx.close();
});

test('an open v61 overflow screen upgrades to its one saved page, including offline',{timeout:100000},async t=>{
  let serve=serveSite(readPreviousGrid('0b15fc5f4e5440b81217f18e4e3d8a7228255423'));
  const server=http.createServer((req,res)=>serve(req,res));
  await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
  t.after(()=>{server.close();server.closeAllConnections();});
  const origin='http://127.0.0.1:'+server.address().port;
  const browser=await chromium.launch({channel:'chrome'});
  t.after(()=>browser.close());
  const ctx=await browser.newContext({viewport:{width:1920,height:920},reducedMotion:'reduce'});
  await ctx.route(url=>url.origin!==origin,route=>route.abort());
  const page=await ctx.newPage();
  page.setDefaultTimeout(12000);
  const errors=[];
  page.on('pageerror',e=>errors.push(e.message));
  await page.goto(origin);
  await page.waitForFunction(()=>!!navigator.serviceWorker.controller);
  await page.locator(ready).waitFor();
  assert.match(await page.locator('meta[name=dashboard-version]').getAttribute('content'),/dashboard-x-v61-/);
  // Use the old editor itself to persist a custom position, then shrink the
  // same live tab until v61 would require navigating to another screen.
  await page.evaluate(()=>{
    const apps=JSON.parse(localStorage.dashboard_apps_widgets);
    for(let i=5;i<15;i++) apps.push({id:'extra-'+i,name:'Example '+i,url:'https://site'+i+'.invalid/',icon:'uil-globe'});
    localStorage.dashboard_apps_widgets=JSON.stringify(apps);
  });
  await page.reload();
  await page.locator(ready).waitFor();
  assert.equal(await page.locator('a.apps-item:visible').count(),15);
  await page.locator(edit).click();
  await page.locator('.card-more').first().waitFor();
  await page.locator('.apps-item').first().focus();
  await page.keyboard.press('Alt+ArrowLeft');
  await page.locator(edit).click();
  const saved=()=>page.evaluate(()=>JSON.parse(localStorage.dashboard_workspace_v1));
  const old=await saved();
  assert.equal(old.pages.length,1);
  assert.ok(Object.keys(old.views.home.desktop).length>=17);
  await page.setViewportSize({width:390,height:320});
  await page.locator('#page-next').waitFor();
  assert.ok(await page.locator('a.apps-item:visible').count()<15);
  await page.locator('#page-next').click();
  await page.locator('.changing-page').waitFor({state:'detached'});
  assert.deepEqual(await saved(),old);
  serve=serveSite(current);
  await page.evaluate(async()=>await (await navigator.serviceWorker.ready).update());
  await page.locator('meta[name=dashboard-version][content="'+expected+'"]').waitFor({state:'attached',timeout:30000});
  const check=async()=>{
    await page.locator(ready).waitFor();
    await page.locator('a.apps-item:visible').first().waitFor();
    assert.equal(await page.locator('#page-next').isVisible(),false);
    assert.deepEqual(await saved(),old);
    const rows=await page.locator('a.apps-item:visible').evaluateAll(links=>{
      const ys=links.map(a=>a.getBoundingClientRect().top);
      return [...new Set(ys)].map(y=>ys.filter(top=>top===y).length);
    });
    assert.deepEqual(rows,[5,5,5]);
    assert.equal(await page.evaluate(()=>document.scrollingElement.scrollHeight>innerHeight),false);
  };
  await check();
  await ctx.setOffline(true);
  await page.reload();
  await check();
  await page.setViewportSize({width:1920,height:920});
  await page.waitForFunction(()=>document.querySelector('.apps-item').getBoundingClientRect().width>140);
  await check();
  assert.deepEqual(errors,[]);
});
