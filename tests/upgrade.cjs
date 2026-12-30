// Optional integration check. Read the unmodified previous release directly
// from Git so no old bundles or embedded API keys are copied into the tree.
const {test}=require('node:test');
const assert=require('node:assert/strict');
const {execFileSync}=require('node:child_process');
const {readFile}=require('node:fs/promises');
const http=require('node:http');
const {chromium}=require('playwright');
const {root,readSite,serveSite}=require('../scripts/site.cjs');

const previousCommit='49843fb5accf3c723509fe65f7312dd4312aa223';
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
        assert.equal(await clean.locator(notes).first().innerText(),'');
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
