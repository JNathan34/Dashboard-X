// Run after npm ci and npm run build; uses installed Google Chrome.
// Uses an isolated browser and a server with 150 ms latency per request.
const { chromium } = require('playwright');
const http = require('node:http');
const fs = require('node:fs/promises');
const path = require('node:path');
const assert = require('node:assert/strict');
const root = path.resolve(__dirname, '..');
const mime = { '.webmanifest':'application/manifest+json', '.txt':'text/plain', '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.png': 'image/png', '.svg': 'image/svg+xml', '.woff2': 'font/woff2', '.webp': 'image/webp' };

(async () => {
  let requests = [];
  const release=Number((await fs.readFile(path.join(root,'sw.js'),'utf8')).match(/dashboard-x-v(\d+)-/)[1]);
  let upgrade=release;
  const server = http.createServer(async (req, res) => {
    requests.push(req.url);
    await new Promise(resolve => setTimeout(resolve, 150));
    const pathname = new URL(req.url, 'http://localhost').pathname;
    const file = path.join(root, pathname.endsWith('/') ? `${pathname}index.html` : pathname);
    try {
      if (!file.startsWith(root + path.sep)) throw Error('Invalid path');
      let body = await fs.readFile(file);
      // Simulate the next complete deployment without modifying the checkout.
      if (upgrade !== release && ['index.html', 'sw.js'].includes(path.basename(file))) {
        body = Buffer.from(body.toString().replaceAll('dashboard-x-v'+release, `dashboard-x-v${upgrade}`).replaceAll('v='+release, `v=${upgrade}`));
      }
      res.writeHead(200, { 'Content-Type': mime[path.extname(file)] || 'application/octet-stream', 'Cache-Control': 'no-store' });
      res.end(body);
    } catch {
      res.writeHead(404).end();
    }
  });
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  const origin = `http://127.0.0.1:${server.address().port}`;
  const browser = await chromium.launch({ channel: 'chrome', headless: true });
  try {
    const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
    // External services are excluded so results measure the dashboard itself.
    await context.route(url => url.origin !== origin, route => route.abort());
    const page = await context.newPage();
    page.setDefaultTimeout(10000);
    const cpuSlowdown = Number(process.env.DASHBOARD_TEST_CPU || (process.argv.includes('--slow') ? 4 : 1));
    if (cpuSlowdown > 1) {
      const cdp = await context.newCDPSession(page);
      await cdp.send('Emulation.setCPUThrottlingRate', { rate: cpuSlowdown });
    }
    const errors = [];
    let navigations = 0;
    page.on('framenavigated', frame => { if (frame === page.mainFrame()) navigations++; });
    page.on('pageerror', error => errors.push(error.message));
    await page.addInitScript(() => {
      const sample = () => {
        if (document.querySelector('.one-button-widget .searchbox') && !document.body.classList.contains('dashboard-layout-pending')) {
          window.dashboardReady = performance.now();
        } else requestAnimationFrame(sample);
      };
      requestAnimationFrame(sample);
    });
    const measure = async label => {
      await page.waitForFunction(() => window.dashboardReady > 0);
      await page.waitForFunction(() => performance.getEntriesByName('first-contentful-paint').length > 0,
        null, {timeout:2500}).catch(() => {});
      const result = await page.evaluate(() => ({
        readyMs: Math.round(window.dashboardReady),
        interactiveMs: Math.round(performance.getEntriesByName('dashboard-interactive')[0]?.startTime || 0),
        firstPaintMs: Math.round(performance.getEntriesByName('first-contentful-paint')[0]?.startTime) || null,
        widgets: document.querySelectorAll('.one-button-widget').length,
      }));
      console.log(JSON.stringify({ label, cpuSlowdown, ...result, shellNetworkRequests: requests.filter(url => /^(\/|\/index.html|\/script[^/]*\.js.*|\/style[^/]*\.css.*)$/.test(url)) }));
    };
    await page.goto(origin, { waitUntil: 'domcontentloaded' });
    await measure('cold');
    // A stalled first install must fail the run instead of hanging CI.
    await page.waitForFunction(() => !!navigator.serviceWorker.controller, null, {timeout:20000});
    await page.waitForTimeout(1200);
    assert.equal(navigations, 1, 'First installation must not reload the dashboard');
    requests = [];
    await page.reload({ waitUntil: 'domcontentloaded' });
    await measure('cached');
    assert.equal(await page.evaluate(() => performance.getEntriesByType('resource').some(entry => /\/(settings-|widget-settings-|ai-)/.test(entry.name))), false,
      'Optional Settings, widget editor and AI modules do not load during startup');
    assert.deepEqual(requests.filter(url => url === '/' || /\/(script|style)\./.test(url)), [], 'Cached shell does not wait for the server');
    assert.equal(await page.locator('.background-preview[src]').count(), 0, 'Wallpaper previews stay unloaded until Settings opens');
    assert.deepEqual(await page.locator('#settings-panel,#widget-settings-modal,#widget-picker-modal')
      .evaluateAll(elements => elements.map(el => getComputedStyle(el).display)), ['none','none','none'],
      'Closed panels stay out of layout');
    await page.locator('#settings-icon').click();
    await assert.doesNotReject(() => page.locator('#settings-panel.open').waitFor());
    await page.waitForFunction(() => document.querySelector('.background-preview[src]'));
    assert.equal(await page.locator('.background-preview').first().getAttribute('src'), './assets/alpine.webp');
    assert.equal(await page.locator('.background-preview[src^="https"]').count(),0);
    await page.click('#bg-expand-btn');
    assert.match(await page.locator('.background-preview[src^="https"]').first().getAttribute('src'), /w=360/);
    await page.click('[data-settings-target=settings-interface-section]');
    await page.click('[data-settings-target=settings-designs-section]');
    await page.locator('#design-name-input').fill('Performance layout');
    await page.locator('#design-save-btn').click();
    await page.waitForFunction(() => document.querySelector('#designs-list')?.textContent.includes('Performance layout'));
    await page.locator('#settings-search-input').fill('backup');
    assert.equal(await page.locator('#settings-backup-section').isVisible(), true);
    await page.keyboard.press('Escape');
    await page.screenshot({ path: path.join(process.env.TEMP || root, 'dashboard-performance.png') });
    assert.deepEqual(errors, [], 'No runtime errors');
    await page.evaluate(() => {
      localStorage.setItem('dashboard_single_widget_settings', JSON.stringify({ 'widget-notes': { text: 'Performance check notes' } }));
      const layout=JSON.parse(localStorage.dashboard_single_button_layout||'{}');
      layout['widget-weather']={x:1210,y:20,w:2,h:1};
      layout['widget-notes']={x:20,y:450,w:3.5,h:2.5};
      localStorage.setItem('dashboard_single_button_layout',JSON.stringify(layout));
    });
    await page.reload({ waitUntil: 'domcontentloaded' });
    await page.waitForFunction(() => window.dashboardReady > 0);
    assert.ok((await page.locator('[data-id="widget-notes"]').innerText()).includes('Performance check notes')
      || (await page.locator('[data-id="widget-notes"] textarea').inputValue()) === 'Performance check notes');
    await page.locator('[data-id="widget-notes"] .one-button-notes-editor').fill('Notes edited in the browser');
    await page.locator('#single-button-edit-btn').click();
    await page.locator('[data-id="widget-notes"] .single-settings-handle').click();
    await page.locator('#widget-settings-modal.open').waitFor();
    await page.locator('#widget-settings-body input[data-setting="title"]').fill('Saved notes');
    await page.locator('#widget-settings-body input[data-setting="title"]').dispatchEvent('change');
    await page.locator('#widget-settings-close-btn').click();
    assert.ok(await page.locator('#single-button-add-btn').isVisible());
    await page.locator('#single-button-add-btn').click();
    await page.locator('.widget-picker-item[data-widget-type="ai"]').click();
    await page.locator('#single-button-edit-btn').click();
    await page.locator('.one-button-ai-input').fill('Performance test');
    await page.locator('.one-button-ai-form').evaluate(form => form.requestSubmit());
    await page.waitForFunction(() => document.querySelector('.one-button-ai-messages')?.textContent.includes('Gemini API key'));
    const openMobileSettings=async()=>{
      assert.ok(await page.locator('#settings-icon').isVisible(),'Settings stays directly accessible on phones');
      await page.locator('#settings-icon').click();
      await page.locator('#settings-panel.open').waitFor();
    };
    await page.setViewportSize({ width: 390, height: 844 });
    await page.waitForTimeout(150);
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth), false, 'Mobile has no horizontal overflow');
    await openMobileSettings();
    assert.ok(await page.locator('.settings-sections').evaluate(el => el.getBoundingClientRect().width > 250), 'Mobile Settings keeps a usable content column');
    await page.click('[data-settings-target=settings-interface-section]');
    await page.click('[data-settings-target=settings-designs-section]');
    assert.ok(await page.locator('.design-item-text').first().evaluate(el => el.getBoundingClientRect().right <= innerWidth), 'Saved design text stays inside the phone viewport');
    await context.setOffline(true);
    await page.reload({ waitUntil: 'domcontentloaded' });
    await measure('offline');
    // A narrow offline start still renders the complete saved page.
    const noteEditor=page.locator('[data-id="widget-notes"] .one-button-notes-editor');
    await noteEditor.waitFor();
    assert.equal(await page.locator('#page-next').isVisible(),false);
    assert.equal(await noteEditor.innerText(), 'Notes edited in the browser');
    await page.locator('[data-id="widget-notes"] .preview-open').click();
    assert.equal(await page.locator('.fullscreen .one-button-notes-editor').innerText(),'Notes edited in the browser');
    await page.keyboard.press('Escape');
    assert.ok((await page.evaluate(() => localStorage.getItem('dashboard_single_widget_settings'))).includes('Saved notes'));
    await openMobileSettings();
    await page.keyboard.press('Escape');
    const offlinePage = await context.newPage();
    offlinePage.setDefaultTimeout(8000);
    for (const route of ['privacy/','terms/']) {
      await offlinePage.goto(origin+'/'+route);
      assert.ok(await offlinePage.locator('main h1').isVisible());
      assert.equal(await offlinePage.evaluate(()=>getComputedStyle(document.body).fontFamily.includes('DM Sans')),true);
    }
    await offlinePage.goto(origin+'/');
    await offlinePage.locator('.one-button-notes-editor').waitFor();
    await offlinePage.click('#single-button-edit-btn');
    await offlinePage.click('#page-new');
    await offlinePage.click('[data-design=simple]');
    await offlinePage.click('#page-create .primary');
    await offlinePage.locator('#page-create').waitFor({state:'detached'});
    await offlinePage.click('#single-button-edit-btn');
    const appsUrl=offlinePage.url();
    assert.match(appsUrl,/page=page-/);
    await offlinePage.goto(appsUrl);
    await offlinePage.locator('#app-filter').waitFor();
    assert.equal(await offlinePage.locator('#main-search').isVisible(),false);
    await offlinePage.click('#page-previous');
    await offlinePage.locator('.one-button-notes-editor').waitFor();
    const installable = await offlinePage.evaluate(async()=>{
      const manifest = await (await fetch(document.querySelector('link[rel=manifest]').href)).json();
      const icons = await Promise.all(manifest.icons.map(async icon=>{
        const img = new Image();
        img.src=icon.src;
        await img.decode();
        return img.width+'x'+img.height === icon.sizes;
      }));
      return icons.every(Boolean);
    });
    assert.ok(installable,'Manifest and install icons load offline');
    await offlinePage.close();
    // With permission to confirm the same location, a stale forecast must
    // survive an offline reload. Denying location intentionally forgets it.
    await page.setViewportSize({width:1440,height:900});
    await context.setGeolocation({latitude:51.5,longitude:-0.1});
    await context.grantPermissions(['geolocation'],{origin});
    await page.evaluate(async () => {
      const db = await new Promise((resolve, reject) => {
        const request = indexedDB.open('dashboard-cache', 1);
        request.onupgradeneeded = () => request.result.createObjectStore('responses');
        request.onsuccess = () => resolve(request.result);
        request.onerror = () => reject(request.error);
      });
      await new Promise((resolve, reject) => {
        const tx = db.transaction('responses', 'readwrite');
        tx.objectStore('responses').put({ savedAt: Date.now()-20*60000, source:{device:true,latitude:51.5,longitude:-0.1}, data: {
          latitude: 51.5, longitude: -0.1, current_weather: { temperature: 19, weathercode: 0, is_day: 1, windspeed: 4 }
        } }, 'weather');
        tx.oncomplete = resolve;
        tx.onerror = reject;
      });
      db.close();
    });
    await page.reload({ waitUntil: 'domcontentloaded' });
    await page.waitForFunction(() => [...document.querySelectorAll('[aria-busy=false] .weather-temp')].some(el => el.textContent.includes('19')));
    await page.click('[data-id="widget-weather"] .weather-temp');
    await page.waitForFunction(()=>document.querySelector('#weather-panel[open] .weather-updated')?.textContent.includes('Saved weather'));
    await page.keyboard.press('Escape');
    await page.locator('#weather-panel').waitFor({state:'hidden'});
    assert.equal(await page.locator('#fatal-error-overlay').count(), 0);
    // A failed send is intentionally a draft. Check recovery after two offline
    // reloads, then finish it before testing an idle, automatic update.
    const draft = page.locator('.one-button-ai-input');
    await page.waitForFunction(() => document.querySelector('.one-button-ai-input')?.value === 'Performance test');
    assert.equal(await draft.inputValue(),'Performance test');
    await draft.fill('');
    await draft.blur();
    await page.waitForLoadState('load');
    await page.waitForTimeout(1000);
    await context.setOffline(false);
    upgrade++;
    await page.evaluate(async () => (await navigator.serviceWorker.getRegistration()).update());
    await page.waitForFunction(v=>document.querySelector('script[src*="v='+v+'-"]') && window.dashboardReady>0,upgrade);
    await page.waitForLoadState('load');
    await page.waitForTimeout(1000);
    assert.ok((await page.evaluate(() => caches.keys())).some(key => key.startsWith('dashboard-x-v'+upgrade+'-') && key.endsWith('-shell')), 'New release installed');
    const updatedNavigations = navigations;
    await page.waitForTimeout(500);
    assert.equal(navigations, updatedNavigations, 'Update reload settles');
    await page.locator('#main-search').fill('unfinished search');
    upgrade++;
    await page.evaluate(async () => (await navigator.serviceWorker.getRegistration()).update());
    await page.locator('#update-ready button').waitFor();
    assert.equal(await page.locator('#main-search').inputValue(),'unfinished search');
    assert.equal(navigations,updatedNavigations,'A live draft prevents an update reload');
    await page.locator('#update-ready button').click();
    await page.waitForFunction(v=>document.querySelector('script[src*="v='+v+'-"]') && window.dashboardReady>0,upgrade);
    assert.equal(await page.locator('[data-id="widget-notes"] .one-button-notes-editor').innerText(), 'Notes edited in the browser');
    await openMobileSettings();
    await page.locator('#import-settings-input').setInputFiles(path.join(__dirname, 'fixtures/custom-dashboard.json'));
    await page.locator('#restore-backup .primary').click();
    await page.locator('[data-id="widget-text-audit"]').waitFor();
    assert.equal(await page.locator('.one-button-widget .searchbox').count(), 0, 'Imported removed search stays removed');
    assert.ok((await page.locator('[data-id="widget-text-audit"]').innerText()).includes('Restored dashboard'));
    assert.deepEqual(errors, [], 'No runtime errors after upgrades and saved layout restoration');
    const failureContext = await browser.newContext({ serviceWorkers: 'block' });
    let failSettings = true;
    await failureContext.route('**/*', route => {
      const url = new URL(route.request().url());
      if (url.origin !== origin || (failSettings && /\/chunks\/settings-/.test(url.pathname))) return route.abort();
      return route.continue();
    });
    const failurePage = await failureContext.newPage();
    failurePage.setDefaultTimeout(10000);
    await failurePage.goto(origin, { waitUntil: 'domcontentloaded' });
    await failurePage.locator('#settings-icon').click();
    await failurePage.locator('#feature-load-status button').waitFor();
    assert.equal(await failurePage.locator('#fatal-error-overlay').count(), 0, 'Missing optional chunk cannot break the dashboard');
    await failurePage.locator('.one-button-widget .searchbox').fill('Search still works');
    failSettings = false;
    await failurePage.locator('#feature-load-status button').click();
    await failurePage.waitForLoadState('domcontentloaded');
    await failurePage.locator('#settings-icon').click();
    await failurePage.locator('#settings-panel.open').waitFor();
    await failureContext.close();
    console.log('Deferred modules, Settings/editor/AI, saved notes, cached weather, offline/mobile, repeated updates and chunk failure recovery passed.');
  } finally {
    await browser.close();
    server.close();
    server.closeAllConnections();
  }
})().catch(error => { console.error(error); process.exitCode = 1; });
