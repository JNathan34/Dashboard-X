// Exercise a disk-backed profile, including a full browser process restart.
// No user profile, extension or external website is involved.
const {test}=require('node:test');
const assert=require('node:assert/strict');
const {mkdtempDisposable}=require('node:fs/promises');
const {createServer}=require('node:http');
const {tmpdir}=require('node:os');
const {join}=require('node:path');
const playwright=require('playwright');
const {readSite,serveSite}=require('../scripts/site.cjs');

const engine=process.env.DASH_BROWSER||'firefox';
const channel=['chrome','msedge'].includes(engine)?engine:undefined;
const browser=channel?playwright.chromium:playwright[engine];

test(engine+' reopens from disk without an origin and keeps the tab preference',async t=>{
  const serve=serveSite(readSite());
  const server=createServer((req,res)=>{
    res.setHeader('Content-Security-Policy',"default-src 'self' blob: data:; style-src 'self' 'unsafe-inline'; script-src 'self' 'unsafe-inline'");
    serve(req,res);
  });
  const profile=await mkdtempDisposable(join(tmpdir(),'dashboard-restart-'));
  const stop=async()=>{
    if (server.listening) await new Promise(resolve=>{
      server.close(resolve);
      server.closeAllConnections();
    });
  };
  t.after(async()=>{await stop();await profile.remove();});
  await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
  const origin='http://127.0.0.1:'+server.address().port+'/';
  const note='Saved before restarting the browser';
  const errors=[];
  async function visit(offline) {
    const context=await browser.launchPersistentContext(profile.path,{
      channel,headless:true,viewport:{width:1440,height:900}
    });
    try {
      const page=context.pages()[0]||await context.newPage();
      page.setDefaultTimeout(15000);
      page.on('pageerror',error=>errors.push(error.message));
      await page.addInitScript(()=>{
        Object.defineProperty(navigator,'geolocation',{configurable:true,value:{
          getCurrentPosition(_success,denied){denied({code:1});}
        }});
      });
      const response=await page.goto(origin,{waitUntil:'domcontentloaded'});
      assert.equal(response.fromServiceWorker(),offline);
      await page.locator('body:not(.dashboard-layout-pending) #settings-icon').waitFor();
      await page.waitForFunction(()=>navigator.serviceWorker.controller);
      const links=page.locator('a.apps-item:visible');
      assert.equal(await links.count(),5);
      const editor=page.locator('.one-button-notes-editor:visible').first();
      if (offline) {
        assert.equal(await editor.innerText(),note);
        assert.equal(await page.locator('a.apps-item:visible[target="_self"]').count(),5);
        for (const link of await links.all()) await link.click({trial:true});
      }
      await page.locator('#settings-icon').click();
      await page.locator('[data-settings-target=settings-apps-section]').click();
      const toggle=page.locator('#open-new-tab');
      if (offline) {
        assert.equal(await toggle.isChecked(),false);
      } else {
        await toggle.uncheck();
        await page.keyboard.press('Escape');
        assert.equal(await editor.count(),0,'Notes start off');
        await page.click('#single-button-edit-btn');
        await page.click('#single-button-add-btn');
        await page.click('.widget-picker-item[data-widget-type=notes]');
        await page.click('#single-button-edit-btn');
        await editor.fill(note);
        await editor.blur();
        await page.waitForFunction(value=>localStorage.dashboard_single_widget_settings?.includes(value) &&
          JSON.parse(localStorage.dashboard_launch_geometry_v1||'{}').tiles?.every(tile=>tile[6]===1),note);
      }
    } finally {
      // Closing a persistent context exits the browser process.
      await context.close();
    }
  }
  await visit(false);
  await stop();
  await visit(true);
  assert.deepEqual(errors,[]);
});
