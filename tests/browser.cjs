// Run against a throwaway origin and clean browser profiles. No user data or real API access.
const playwright = require('playwright');
const engine = process.env.DASH_BROWSER || 'chrome';
const useChromium = ['chrome','msedge','chromium'].includes(engine);
const { AxeBuilder } = require('@axe-core/playwright');
const { test, before, after } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs/promises');
const http = require('node:http');
const path = require('node:path');
const {root,readSite,serveSite}=require('../scripts/site.cjs');
let browser, server, origin, installHtml;
const suggestionQueries=[];
// Explicit saved dashboards for tests of optional cards and integrations.
const {defaultApps}=require('../features/first-apps.js');
function withTools(types,apps=[]) {
  return {
    dashboard_apps_widgets:apps, dashboard_unified_migration_v9:1, dashboard_classic_responsive_layout:1,
    dashboard_single_button_layout:Object.fromEntries(types.split(' ').map((t,i)=>['widget-'+t,{x:0,y:i*200,w:4,h:3}])),
    dashboard_settings_widgets:{homeLayout:'grid'}
  };
}
const taskCards=withTools('search todo notes');
const withWeather=withTools('time search weather',defaultApps);
const withAi={dashboard_settings_widgets:{showAiSearchLauncher:true}};
const withCalendar={...taskCards,dashboard_settings_widgets:{showCalendarSearchLauncher:true}};
const populated={...withTools('time search weather todo notes',defaultApps),
  dashboard_settings_widgets:{showCalendarSearchLauncher:true,showAiSearchLauncher:true}};
const automatic={dashboard_settings_widgets:{homeLayout:'auto'}};
function serveSuggestions(req,res) {
  const query=new URL(req.url,origin).searchParams.get('q');
  suggestionQueries.push(query);
  if (query==='wait here') return; // stays pending until cancellation
  res.writeHead(200,{'Content-Type':'application/javascript; charset=utf-8'});
  res.end("suggest(['query',[self===top?'top':'frame','sunset <b>headlands</b>',null]])");
}
before(async () => {
  browser = await (useChromium ? playwright.chromium : playwright[engine]).launch(
    ['chrome','msedge'].includes(engine) ? {channel:engine} : {}
  );
  const files=readSite();
  const serve=serveSite(files);
  installHtml=String(files['index.html']);
  server = http.createServer((req,res)=>req.url.startsWith('/suggestions?') ? serveSuggestions(req,res) : serve(req,res));
  await new Promise(resolve => server.listen(0,'127.0.0.1',resolve));
  origin = 'http://127.0.0.1:'+server.address().port+'/';
  // Chrome can start an opaque iframe's script before Playwright attaches
  // request interception. Point the provider at this origin in memory only.
  const endpoint='https://suggestqueries.google.com/complete/search';
  assert.ok(files['script.min.js'].includes(endpoint));
  files['script.min.js']=Buffer.from(String(files['script.min.js']).replaceAll(endpoint,origin+'suggestions'));
});
after(async () => {
  await browser?.close();
  server?.close();
  server?.closeAllConnections();
});
async function choose(page,id,value) {
  const index=await page.locator('#'+id).evaluate((el,value)=>[...el.options].findIndex(option=>option.value===value),value);
  assert.ok(index>=0,'Missing choice '+value);
  await page.click('#'+id+'-choice');
  await page.click('#'+id+'-list-'+index);
  assert.equal(await page.inputValue('#'+id),value);
}
function clippedParts({selector,xLimit=2,yLimit=2}) {
  return [...document.querySelectorAll(selector)].filter(el=>el.offsetWidth).map(el=>{
    let extra=0;
    // The glass search field grows a transparent tap area around its
    // baseline. It must never clip the text or create a scroll container.
    if (el.matches('.glass-search.compact-search')) {
      const field=el.querySelector('.searchbox');
      const style=getComputedStyle(field);
      const scale=Number(getComputedStyle(el).scale);
      if (getComputedStyle(el).overflowY==='visible' && style.backgroundColor==='rgba(0, 0, 0, 0)' &&
          field.offsetHeight<=Math.ceil(Math.max(54,24.5/scale))) {
        extra=Math.max(0,(field.offsetHeight-el.clientHeight)/2);
      }
    }
    return [el.dataset.id||el.className,el.scrollWidth-el.clientWidth,el.scrollHeight-el.clientHeight-extra];
  }).filter(([,x,y])=>x>xLimit||y>yLimit);
}
async function openPreview(page,type) {
  await page.locator('#apps [data-widget-type="'+type+'"]:visible > .preview-open').first().click();
  await page.locator('#apps [data-widget-type="'+type+'"].fullscreen').first().waitFor();
}
async function revealCard(page,tile) {
  const limit=await page.locator('#apps [data-id]').count();
  for (let n=0;n<limit;n++) {
    if (await tile.isVisible()) return;
    await page.locator('#page-next').click();
    await page.locator('body.changing-page').waitFor({state:'detached'});
  }
  throw Error('Could not reach '+await tile.getAttribute('data-id'));
}
async function cardSettings(tile,page) {
  const gear=tile.locator('.single-settings-handle');
  if (await gear.isVisible()) return gear.click();
  await tile.locator('.card-more').click();
  await page.locator('#card-menu').getByRole('button',{name:'Settings',exact:true}).click();
}
async function dashboard(t, width=1440, height=900, seed={}, options={}) {
  const {beforeOpen,...browserOptions}=options;
  const context = await browser.newContext({...browserOptions,viewport:{width,height},serviceWorkers:'block',storageState:{
    cookies:[],origins:[{origin:new URL(origin).origin, localStorage:Object.entries(seed).map(([name,value])=>({name,value:JSON.stringify(value)}))}]
  }});
  // An undecided browser location prompt can stay open indefinitely in a
  // headless profile. Use deterministic denial except in location tests.
  if (!options.geolocation) await context.addInitScript(()=>{
    Object.defineProperty(navigator,'geolocation',{configurable:true,value:{
      getCurrentPosition(_success,denied){queueMicrotask(()=>denied({code:1}));}
    }});
  });
  const external = [], errors = [];
  t.after(async () => {await context.close(); assert.deepEqual(errors,[]);});
  await context.route(url=>/^https?:$/.test(url.protocol) && !url.href.startsWith(origin),route=>{external.push(route.request().url());return route.abort()});
  const page = await context.newPage();
  page.setDefaultTimeout(4200);
  page.on('pageerror',e=>errors.push(e.message));
  const $ = selector=>page.locator(selector).first();
  // Enter hidden panes through their actual controls, just as a user does.
  const click=async selector=>{
    const target=$(selector);
    if (/^\.(classic-(calendar|ai)-launcher|search-engine-btn)$/.test(selector) &&
      await target.locator('xpath=ancestor-or-self::*[@data-inert-for-preview]').count()) {
      await page.locator('.one-button-search-widget:visible .searchbox').first().click();
    }
    if (await target.isHidden() && await target.count()) {
      if (selector.endsWith(' .single-settings-handle')) return cardSettings($(selector.slice(0,-' .single-settings-handle'.length)),page);
      const parent=await target.evaluate(el=>el.closest('#edit-tools,#dock-actions')?.id||el.dataset.settingsTarget);
      if (['edit-tools','dock-actions'].includes(parent)) await $('#single-button-edit-btn').click();
      if (['settings-pages-section','settings-designs-section'].includes(parent)) {
        await $('[data-settings-target=settings-interface-section]').click();
      }
      if (['settings-accent-section','settings-background-playlist-section'].includes(parent)) {
        await $('[data-settings-target=settings-background-section]').click();
      }
      const summary=target.locator('xpath=ancestor::details[not(@open)][1]/summary');
      if (!selector.endsWith(' summary') && await summary.isVisible()) await summary.click();
    }
    await target.click();
  };
  const key = k=>page.keyboard.press(k);
  const saved = name=>page.evaluate(name=>JSON.parse(localStorage.getItem('dashboard_'+name)),name);
  const ready = async () => {
    await $('body:not(.dashboard-layout-pending) .launcher-header').waitFor();
    await page.evaluate(()=>document.fonts.ready);
    await page.waitForTimeout(90);
  };
  const resize = async (width,height) => {
    await page.setViewportSize({width,height});
    await page.waitForTimeout(210);
  };
  const add = async type => {
    const editing=await $('#edit-tools').isVisible();
    await click('#single-button-add-btn');
    await click('.widget-picker-item[data-widget-type="'+type+'"]');
    await page.waitForTimeout(70);
    if (!editing && !await $('#widget-settings-modal.open').count() && await $('#edit-tools').isVisible()) await click('#single-button-edit-btn');
  };
  const reload = async () => {await page.reload();await ready()};
  if (beforeOpen) await beforeOpen(page);
  await page.goto(origin);
  await ready();
  return {page,$,click,key,saved,external,resize,add,reload};
}

test('failed startup files offer a retry without changing saved content', async t=>{
  const {page,$}=await dashboard(t,390,844,taskCards);
  const editor='.one-button-notes-editor';
  await openPreview(page,'notes');
  await $(editor).fill('Saved before going offline');
  await $(editor).blur();
  const data=p=>p.evaluate(()=>localStorage.getItem('dashboard_single_widget_settings'));
  const original=await data(page);
  assert.match(original,/Saved before going offline/);
  const storageState=await page.context().storageState();
  const chunks=await page.locator('script[src^="chunks/"]').evaluateAll(scripts=>scripts.map(s=>new URL(s.src).pathname));
  assert.ok(chunks.length);
  for (const file of ['/style.min.css','/script.min.js',...chunks]) {
    // Exercise a cold failure and a warm retry with a copy of a real save.
    const context=await browser.newContext({storageState,viewport:{width:390,height:844},serviceWorkers:'block'});
    try {
      await context.route(/^https:/,route=>route.abort());
      const attempt=await context.newPage();
      attempt.setDefaultTimeout(5000);
      const target=url=>url.pathname===file;
      let failed=false;
      await attempt.route(target,route=>{failed=true; return route.abort()});
      await attempt.goto(origin);
      assert.ok(failed,'Blocked '+file);
      await attempt.locator('#startup-error[open]').waitFor();
      assert.equal(await data(attempt),original);
      await attempt.unroute(target);
      await attempt.locator('#startup-error button').click();
      await attempt.locator('body:not(.dashboard-layout-pending) .one-button-notes-editor').waitFor();
      assert.equal(await attempt.locator(editor).innerText(),'Saved before going offline');
      assert.equal(await attempt.locator('#startup-error').isVisible(),false);
    } finally { await context.close(); }
  }
});

test('a delayed startup clears the retry dialog and restores usable shortcuts', async t=>{
  const context=await browser.newContext({serviceWorkers:'block'});
  let resume;
  const held=new Promise(resolve=>{resume=resolve;});
  t.after(async()=>{resume();await context.close();});
  await context.route(/^https:/,route=>route.abort());
  const page=await context.newPage();
  page.setDefaultTimeout(6000);
  // Hold the real module until after the fallback has appeared.
  await page.route(url=>url.pathname==='/script.min.js',async route=>{
    if (new URL(route.request().url()).searchParams.has('late')) {
      await held;
      return route.continue();
    }
    return route.fulfill({contentType:'application/javascript',body:'import("./script.min.js?late");'});
  });
  await page.goto(origin,{waitUntil:'domcontentloaded'});
  await page.locator('#startup-error[open]').waitFor();
  resume();
  await page.locator('body:not(.dashboard-layout-pending) a.apps-item[href]').first().click({trial:true});
  assert.equal(await page.locator('#startup-error').isVisible(),false);
});

test('responsive home, app filter, keyboard navigation and local suggestions work privately',async t=>{
  const {page,$,click,key,resize,external,reload}=await dashboard(t,1440,900,automatic);
  assert.equal(await page.locator('.app-mark').count(),5);
  await $('#main-search').fill('you');
  await key('ArrowDown');
  assert.equal(await $('#main-search').inputValue(),'YouTube');
  await key('Escape');
  assert.equal(await $('#main-search').inputValue(),'you');
  await click('.search-engine-btn');
  await click('[data-engine-option="duckduckgo"]');
  assert.match(await $('#main-search').getAttribute('placeholder'),/DuckDuckGo/);
  await reload();
  assert.match(await $('#main-search').getAttribute('placeholder'),/DuckDuckGo/);
  await createPage({page,$,click},'Simple apps','simple');
  await $('#app-filter').fill('gm');
  assert.equal(await page.locator('.apps-item:visible').count(),1);
  await click('#page-previous');
  await page.locator('body.changing-page').waitFor({state:'detached'});
  await $('.apps-item').focus();
  await key('ArrowRight');
  assert.equal(await page.evaluate(()=>document.activeElement.dataset.id),'app-2');
  for (const [w,h] of [[320,640],[390,844],[667,375],[768,1024],[1024,768],[1101,740],[1366,768],[1920,1080],[2560,1080]]) {
    await resize(w,h);
    const issues=await page.evaluate(()=>{
      const issues=[];
      const nodes=[...document.querySelectorAll('#apps [data-id]:not(.other-page)')].filter(el=>el.offsetWidth);
      const rects=nodes.map(el=>({name:el.dataset.id || el.className,r:el.getBoundingClientRect()}));
      for (const [i,{name,r}] of rects.entries()) {
        if(!r.width || r.x < -.5 || r.right>innerWidth+.5) issues.push(name+' outside viewport');
        for (const {name:b,r:s} of rects.slice(i+1)) if (r.x<s.right-1 && r.right>s.x+1 && r.y<s.bottom-1 && r.bottom>s.y+1) issues.push(name+' overlaps '+b);
      }
      if(document.documentElement.scrollWidth>innerWidth)issues.push('horizontal scroll');
      const date=document.querySelector('.one-button-time-date');
      if (!date.clientWidth || date.clientWidth+1<date.scrollWidth) issues.push('date clipped');
      return issues;
    });
    assert.deepEqual(issues,[],w+'px');
  }
  assert.deepEqual(external,[]);
});

test('grid arrows follow the visible columns through partial rows, groups and filters',async t=>{
  const {page,$,click,key,resize}=await dashboard(t);
  const focused=selector=>page.waitForFunction(s=>document.activeElement.matches(s),selector);
  const go=async (k,selector)=>{
    await key(k);
    try {await focused(selector);}
    catch (error) {
      const actual=await page.evaluate(()=>{
        const el=document.activeElement;
        return [el.tagName,el.id,el.className,el.getAttribute('aria-label'),el.dataset.view];
      });
      throw Error('After '+k+', expected focus on '+selector+' and found '+JSON.stringify(actual),{cause:error});
    }
  };
  await $('#main-search').focus();
  await go('ArrowDown','[aria-label="YouTube"]');
  await go('ArrowUp','#main-search');
  await go('ArrowUp','#user-profile-pic');
  await createPage({page,$,click},'Apps','simple');
  await $('#app-filter').focus();
  await go('ArrowDown','[aria-label="YouTube"]');
  await go('ArrowDown','[aria-label="Netflix"]');
  await go('ArrowUp','[aria-label="YouTube"]');
  await go('ArrowRight','[aria-label="Facebook"]');
  await go('ArrowDown','[aria-label="Spotify"]');
  await go('ArrowUp','[aria-label="Facebook"]');
  await go('Home','[aria-label="YouTube"]');
  await go('End','[aria-label="Reddit"]');
  await resize(390,844);
  await $('#app-filter').fill('gmail');
  await go('ArrowDown','[aria-label="Gmail"]');
  await go('ArrowUp','#app-filter');
  await key('Escape');
  await click('#shelf-add');
  await click('#browse-apps');
  await $('[name=address]').fill('https://example.test/');
  if (!await $('#shortcut-form .shortcut-extra').evaluate(el=>el.open)) await click('#shortcut-form .shortcut-extra summary');
  await $('[name=group]').fill('Testing');
  await click('#shortcut-form .primary');
  await $('#app-filter').focus();
  await go('ArrowDown','#app-groups button[aria-pressed="true"]');
  await go('ArrowRight','#app-groups button[data-key="testing"]');
  await key('Enter');
  await go('ArrowDown','.apps-item[data-group="Testing"]');
  await go('ArrowUp','#app-groups button[data-key="testing"]');
  await go('ArrowUp','#app-filter');
  await go('ArrowUp','#user-profile-pic');
});

test('a new shortcut does not reclaim focus from a filter on the next frame',async t=>{
  const {page,$,click}=await dashboard(t);
  await createPage({page,$,click},'Apps','simple');
  await click('#shelf-add');
  await click('#browse-apps');
  await $('[name=address]').fill('https://example.test/frame');
  const focused=await page.evaluate(async()=>{
    document.getElementById('shortcut-form').requestSubmit();
    const filter=document.getElementById('app-filter');
    filter.focus();
    await new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)));
    return document.activeElement===filter;
  });
  assert.ok(focused);
  assert.ok(await $('a[href="https://example.test/frame"]').isVisible());
});

test('shortcut creation is cancellable, validates addresses, persists and supports undo',async t=>{
  const {page,$,click,key,saved,reload}=await dashboard(t,1440,900,automatic);
  await click('#edit-shortcut');
  await key('Escape');
  assert.equal((await saved('apps_widgets')).length,5);
  await click('#edit-shortcut');
  await click('#browse-apps');
  await $('[name=address]').fill('bad address');
  await click('#shortcut-form .primary');
  assert.match(await $('.form-error').innerText(),/website/);
  await $('[name=address]').fill('localhost:8000/dashboard');
  if (!await $('#shortcut-form .shortcut-extra').evaluate(el=>el.open)) await click('#shortcut-form .shortcut-extra summary');
  await $('[name=label]').fill('Local app');
  await click('#shortcut-form .primary');
  await $('.apps-item[aria-label="Local app"]').waitFor();
  assert.equal((await saved('apps_widgets')).at(-1).url,'http://localhost:8000/dashboard');
  assert.equal(await $('.apps-item[aria-label="Local app"] .apps-text-icon').innerText(),'LO');
  await $('.apps-item[aria-label="Local app"]').focus();
  await key('Alt+ArrowLeft');
  assert.ok((await saved('workspace_v1')).views.home.desktop[(await saved('apps_widgets')).at(-1).id]);
  await click('#single-button-delete-btn');
  await click('.apps-item[aria-label="Local app"]');
  await click('#undo-delete');
  await click('#single-button-edit-btn');
  await reload();
  assert.equal(await page.locator('.apps-item').count(),6);
  assert.ok(await $('body.board-layout').count());
});

test('full page rejects widgets, shortcuts, duplicate and overflow pushes without shrinking',async t=>{
  const apps=Array.from({length:30},(_,i)=>({id:'app-'+i,name:'Site '+i,url:'https://example.org/'+i,icon:'initials'}));
  const desktop=Object.fromEntries(apps.map(({id},i)=>[id,{x:i%10*6,y:Math.floor(i/10)*5+10,w:6,h:5}]));
  desktop['widget-time']={x:0,y:0,w:60,h:5};
  desktop['widget-search']={x:0,y:5,w:60,h:5};
  const workspace={version:1,pages:[{id:'home',name:'Home'}],start:'home',assigned:{},views:{home:{mode:'grid',desktop}},layouts:[]};
  const {page,click,$,key,saved,reload}=await dashboard(t,1440,900,{
    ...withTools('time search',apps),dashboard_workspace_v1:workspace
  });
  await click('#single-button-edit-btn');
  await $('.card-more').waitFor();
  const bounds=()=>page.locator('.apps-item').evaluateAll(items=>items.map(el=>el.getBoundingClientRect().toJSON()));
  const before=await bounds();
  const original=await saved('workspace_v1');
  await click('#single-button-add-btn');
  await click('#picker-multiple');
  await click('.widget-picker-item[data-widget-type=notes]');
  await click('.widget-picker-item[data-widget-type=todo]');
  await click('#picker-add');
  await $('#picker-error:has-text("fit")').waitFor();
  assert.equal(await page.locator('#picker-picks button').count(),2);
  assert.deepEqual(await saved('workspace_v1'),original);
  await click('#picker-multiple');
  await click('.widget-picker-item[data-widget-type=notes]');
  await $('#dashboard-notice:has-text("No room")').waitFor();
  assert.equal(await page.locator('.one-button-notes-editor').count(),0);
  await click('#edit-shortcut');
  await $('#site-category-choice:enabled').waitFor();
  await click('#app-suggestions [aria-label="Spotify"]');
  await click('#shortcut-form .primary');
  await $('#shortcut-form .form-error:has-text("No room")').waitFor();
  await key('Escape');
  await click('.apps-item .card-more');
  await click('#card-menu button:has-text("Duplicate")');
  await $('.apps-item').focus();
  await key('Alt+Shift+ArrowRight');
  assert.deepEqual(await saved('workspace_v1'),original);
  assert.deepEqual(await bounds(),before);
  await reload();
  assert.equal(await page.locator('.apps-item').count(),30);
  assert.equal(await page.locator('.one-button-notes-editor').count(),0);
});

test('grid presets persist without rearranging the board',async t=>{
  const {page,click,reload}=await dashboard(t,1440,900);
  const bounds=()=>page.locator('.apps-item').evaluateAll(items=>items.map(el=>el.getBoundingClientRect().toJSON()));
  await click('#single-button-edit-btn');
  const before=await bounds();
  for (const step of ['0.1','0.2','0.5','1']) {
    await click('#grid-options');
    assert.equal(await page.locator('.grid-presets label').count(),4);
    assert.equal(await page.locator('#board-options select:visible').count(),0);
    await click('.grid-presets label:has([value="'+step+'"])');
    await click('#board-options .primary');
    assert.deepEqual(await bounds(),before);
    assert.equal(await page.evaluate(()=>document.documentElement.style.getPropertyValue('--board-step')),step);
  }
  await reload();
  await click('#single-button-edit-btn');
  await click('#grid-options');
  assert.equal(await page.locator('.grid-presets :checked').inputValue(),'1');
});

test('dragging a fractional shortcut flush with a row keeps its neighbours in place',async t=>{
  const apps=['GitHub','ChatGPT','Reddit','Facebook','Immich'].map((name,i)=>({name,url:'https://'+name.toLowerCase()+'.com/',id:'app-'+(i+1),icon:'uil-globe'}));
  const desktop=Object.fromEntries(apps.map(({id},i)=>[id,{x:i%3*6,y:i<3?0:i===3?5:5.49,w:6,h:5}]));
  const workspace={version:1,pages:[{id:'home',name:'Home'}],start:'home',assigned:{},views:{home:{mode:'grid',desktop}},layouts:[]};
  const {page,click,$,saved,reload}=await dashboard(t,1920,920,{
    ...withTools('time search',apps),dashboard_workspace_v1:workspace
  });
  await click('#single-button-edit-btn');
  await $('.card-more').waitFor();
  const tile=id=>$('.apps-item[data-id="app-'+id+'"]');
  const {x,y}=await tile(5).boundingBox();
  await page.mouse.move(x+80,y+60);
  await page.mouse.down();
  await page.mouse.move(x+80,y+45,{steps:6});
  await page.mouse.up();
  const map=(await saved('workspace_v1')).views.home.desktop;
  for (const [id,box] of Object.entries(desktop))
    assert.deepEqual(map[id],id==='app-5'?{...box,y:5}:box);
  await reload();
  assert.equal((await tile(5).boundingBox()).y,(await tile(4).boundingBox()).y);
});

test('drag ordering and freeform movement keep the same design on narrow displays',async t=>{
  const {page,$,click,saved,reload,resize}=await dashboard(t,1440,900,automatic);
  const drag = async (node,dx,dy) => {
    const r=await node.boundingBox();
    await page.mouse.move(r.x+r.width/2,r.y+r.height/2);
    await page.mouse.down();
    await page.mouse.move(r.x+r.width/2+dx,r.y+r.height/2+dy,{steps:12});
    await page.mouse.up();
    await page.waitForTimeout(280);
  };
  await click('#single-button-edit-btn');
  await drag($('.apps-item'),215,0);
  const swapped=(await saved('workspace_v1')).views.home.desktop;
  assert.ok(swapped['app-1'].x>swapped['app-2'].x);
  await drag($('[data-id="widget-time"]'),430,0);
  const next=(await saved('workspace_v1')).views.home.desktop;
  assert.ok(next['widget-time'].x>swapped['widget-time'].x+9);
  await click('#single-button-edit-btn');
  await resize(390,844);
  assert.ok(await $('body[data-board-size="desktop"]').count());
  assert.deepEqual((await saved('workspace_v1')).views.home.desktop,next);
  assert.equal(await $('#page-arrows').isVisible(),false);
  await resize(1440,900);
  await reload();
  assert.deepEqual(next,(await saved('workspace_v1')).views.home.desktop);
});

test('notes, to-do and calendar entries survive editing, navigation and reload',async t=>{
  const {page,$,click,saved,reload,key}=await dashboard(t,1440,900,withCalendar);
  await $('.one-button-notes-editor').fill('Trip notes');
  await reload();
  assert.equal(await $('.one-button-notes-editor').innerText(),'Trip notes');
  await $('.one-button-todo-input').fill('Buy tickets');
  await key('Enter');
  await click('.classic-calendar-launcher');
  await click('.calendar-day.today');
  await click('.calendar-content [data-local-event]');
  await $('[name=summary]').fill('Train to York');
  await $('[name=start]').fill('23:00');
  await $('[name=end]').fill('01:00');
  await click('.dashboard-dialog[open] .primary');
  await $('.calendar-event-title').waitFor();
  await key('Escape');
  assert.equal(await $('.fullscreen').count(),0);
  await reload();
  assert.match(await $('.one-button-todo-list').innerText(),/Buy tickets/);
  assert.ok(!Object.hasOwn(await saved('single_button_layout'),'widget-calendar'));
  await click('.classic-calendar-launcher');
  await click('.calendar-search-toggle');
  await $('.calendar-search-input').fill('york');
  await $('.calendar-event-title').waitFor();
  await click('.event-edit');
  await click('.remove-event');
  assert.equal((await saved('settings_widgets')).calendarEvents.length,0);
  await click('#dashboard-notice button');
  assert.equal((await saved('settings_widgets')).calendarEvents.length,1);
  await key('Escape');
  await addCalendar();
  async function addCalendar(){
    await click('#single-button-add-btn');
    await click('[data-widget-type=calendar].widget-picker-item');
    await $('.one-button-calendar-widget:not(.launcher-collapsed)').waitFor();
    await reload();
    assert.equal(await page.locator('.one-button-calendar-widget:visible').count(),1);
    await click('.classic-calendar-launcher');
    await key('Escape');
    assert.equal(await page.locator('.one-button-calendar-widget:visible').count(),1);
  }
});

test('the widget picker keeps search visible, follows its grid and ranks matching tools',async t=>{
  const {page,$,click,key,resize}=await dashboard(t);
  await click('#single-button-add-btn');
  const search=$('#widget-picker-search');
  const selector='#widget-picker-grid';
  const grid=$(selector);
  assert.equal(await page.locator(selector+' button').count(),32);
  const category=$('#widget-category');
  assert.ok(!(await category.innerText()).includes('Server & media'));
  for (const [width,height] of [[1440,900],[1366,768],[1280,720],[720,380],[390,780],[320,640]]) {
    await resize(width,height);
    const result=await grid.evaluate(grid=>({
      clipped:[...grid.querySelectorAll('button')].filter(el=>{
        const description=el.querySelector('span');
        return el.scrollHeight>el.clientHeight+1 || el.scrollWidth>el.clientWidth+1 ||
          description.getBoundingClientRect().bottom>el.getBoundingClientRect().bottom-3;
      }).map(b=>b.dataset.widgetType),
      excess:grid.scrollHeight-grid.clientHeight,
      overflow:grid.scrollWidth-grid.clientWidth
    }));
    assert.deepEqual(result.clipped,[],width+'px');
    assert.ok(result.overflow<=1);
    assert.ok(result.excess>0,'The catalogue scrolls below the fixed search row');
    assert.ok(await category.evaluate(el=>el.getBoundingClientRect().right<=innerWidth && el.clientWidth>=70));
    if (width>=1280) {
      await category.selectOption('Planning & habits');
      assert.equal(await grid.locator('button').count(),8);
      assert.ok(await grid.evaluate(el=>el.scrollHeight-el.clientHeight<=2),'A whole category fits on a laptop');
      await category.selectOption('');
    }
  }
  await search.focus();
  const top=(await search.boundingBox()).y;
  await key('ArrowDown');
  await key('ArrowRight');
  assert.ok(await $(selector+' [data-widget-type=todo]:focus').count());
  await key('ArrowDown');
  assert.ok(await $(selector+' [data-widget-type=ai]:focus').count());
  await key('End');
  assert.ok(await $(selector+' [data-widget-type=page-next]:focus').count());
  assert.ok(await grid.evaluate(el=>el.scrollTop>0));
  assert.ok(Math.abs(top-(await search.boundingBox()).y)<1);
  await key('Home');
  await key('ArrowUp');
  assert.ok(await $('#widget-picker-search:focus').count());
  await category.selectOption('Navigation');
  assert.equal(await grid.locator('button').count(),6);
  for (const [word,type] of [['reminder','todo'],['image','image'],['tasks','todo'],['google','calendar'],['timer','countdown']]) {
    await search.fill(word);
    assert.equal(await $(selector+' button').getAttribute('data-widget-type'),type);
  }
  await search.fill('no matching item here');
  await key('Enter');
  assert.ok(await $('.widget-picker-empty').isVisible());
  await search.fill('timer');
  await key('Enter');
  await $('.one-button-countdown-widget').waitFor();
  await click('#single-button-edit-btn');
  await $('.one-button-countdown-start-btn').waitFor();
  await click('#single-button-add-btn');
  assert.equal(await search.inputValue(),'');
  assert.equal(await grid.evaluate(el=>el.scrollTop),0);
});

test('all widget types fit, have settings and reload on phone and desktop',async t=>{
  const ui=await dashboard(t);
  const {page,$,click,add,resize,reload,key}=ui;
  await click('#single-button-add-btn');
  const types=await page.locator('.widget-picker-item').evaluateAll(nodes=>nodes.map(n=>n.dataset.widgetType).filter(type=>type!=='shortcut'));
  await key('Escape');
  // Explicitly use several fixed pages so every tool is exercised at full size.
  for (let i=0;i<types.length;i+=5) {
    await resize(1440,900);
    await createPage(ui,'Tools '+i);
    const group=types.slice(i,i+5);
    for (const type of group) {
      await add(type);
      if (await $('#widget-settings-modal.open').count()) await key('Escape');
    }
    await reload();
    assert.equal(await page.locator('.one-button-widget:visible').count(),group.length,group.join(', '));
    for (const width of [1440,390,320,1024]) {
      await resize(width,800);
      const clipped=await page.evaluate(clippedParts,{selector:'.one-button-widget',xLimit:3,yLimit:4});
      assert.deepEqual(clipped,[],width+'px');
    }
    await click('#single-button-edit-btn');
    for (const tile of await page.locator('.one-button-widget:visible').all()) {
      await revealCard(page,tile);
      await cardSettings(tile,page);
      await $('#widget-settings-modal.open').waitFor();
      assert.ok((await $('#widget-settings-title').innerText()).trim().length>0);
      await key('Escape');
    }
  }
});

test('settings panes and keyboard dialogue navigation fit phones, tablets and desktop',async t=>{
  const {page,$,click,resize,key}=await dashboard(t);
  await click('#settings-icon');
  await $('#settings-panel.open').waitFor();
  for(const width of [1440,900,768,390,320]){
    await resize(width,740);
    for(const button of await page.locator('.settings-nav-item').all()){
      await button.click();
      assert.equal(await page.locator('.settings-section:visible').count(),1);
      const overflow=await $('.settings-sections').evaluate(el=>el.scrollWidth-el.clientWidth);
      assert.ok(overflow<=2,width+'px '+await button.innerText()+' overflow '+overflow);
    }
  }
  await $('#settings-search-input').fill('grid step');
  assert.ok(await $('#grid-size-select').isVisible());
  await key('Escape');
  assert.equal(await $('.launcher-header').getAttribute('inert'),null);
});

test('backup downloads exclude credentials and restore user data with the device key intact',async t=>{
  const {page,$,saved,click}=await dashboard(t,1440,900,taskCards);
  await click('#settings-icon');
  await click('[data-settings-target=settings-ai-section]');
  await $('#ai-remember').check();
  await $('#openai-api-key').fill('fixture-only-key');
  await click('[data-settings-target=settings-backup-section]');
  const download=page.waitForEvent('download');
  await click('#export-settings-btn');
  const json=await fs.readFile(await (await download).path(),'utf8');
  assert.ok(!json.includes('fixture-only-key'));
  const data=JSON.parse(json);
  data.globalSettings.geminiApiKey='ignored';
  data.modes.widgets.widgetSettings['widget-notes']={text:'Restored'};
  await $('#import-settings-input').setInputFiles({name:'backup.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify(data))});
  await $('#restore-backup[open]').waitFor();
  assert.match(await $('#restore-backup').innerText(),/backup.json/);
  assert.ok(!JSON.stringify(await saved('single_widget_settings')).includes('Restored'));
  await click('#restore-backup .primary');
  await page.waitForFunction(()=>document.querySelector('.one-button-notes-editor')?.innerText==='Restored');
  assert.equal((await saved('ai_profiles_v1')).profiles.gemini.key,'fixture-only-key');
});

test('accessibility checks for navigation, editors, dialogs and mobile views',async t=>{
  const {page,$,click,key,add,resize}=await dashboard(t,1440,900,populated);
  const issues=[];
  const scan=async view=>{
    await page.waitForTimeout(280);
    const report=await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa']).analyze();
    for (const v of report.violations) issues.push([view,v.id,v.nodes.length,v.nodes[0].target.join(' ')]);
  };
  await scan('home');
  await click('#single-button-edit-btn');
  await scan('edit');
  for (const target of ['.apps-item','#time-widget','#search','.one-button-todo-widget','.one-button-weather-widget','.one-button-notes-widget']) {
    await click(target+' .single-settings-handle');
    await scan(target);
    await key('Escape');
  }
  await click('#single-button-edit-btn');
  await click('#settings-icon');
  for (const target of await page.locator('[data-settings-target]').evaluateAll(els=>els.map(el=>el.dataset.settingsTarget))) {
    await click('[data-settings-target="'+target+'"]');
    await scan(target);
  }
  await key('Escape');
  for (const [selector,name] of [['#single-button-add-btn','picker'],['#edit-shortcut','shortcut'],['.classic-calendar-launcher','calendar'],['.classic-ai-launcher','AI']]) {
    if (name==='calendar' && await $('#edit-tools').isVisible()) await click('#single-button-edit-btn');
    await click(selector);
    await scan(name);
    if (name==='shortcut') {
      await click('#browse-apps');
      await scan('custom shortcut');
      await click('#browse-apps');
      await page.locator('#browse-apps[aria-expanded=true]').waitFor();
    }
    await key('Escape');
  }
  await resize(360,740);
  await page.fill('#main-search','no');
  await key('ArrowDown');
  await scan('search');
  await key('Escape');
  await page.fill('#main-search','');
  await revealCard(page,$('.one-button-notes-widget'));
  await openPreview(page,'notes');
  await page.fill('.one-button-notes-editor','Travel ideas');
  await click('.one-button-notes-history-btn');
  await scan('notes');
  await click('.history-rename');
  await scan('rename');
  for (let i=0;i<3;i++) await key('Escape');
  await revealCard(page,$('.one-button-todo-widget'));
  await openPreview(page,'todo');
  await click('.task-date');
  await scan('task editor');
  await key('Escape');
  await key('Escape');
  await revealCard(page,$('.one-button-search-widget'));
  await click('.classic-calendar-launcher');
  await click('.calendar-mode-toggle');
  await scan('agenda');
  await click('.fullscreen [data-local-event]');
  await scan('event editor');
  await key('Escape');
  await key('Escape');
  await revealCard(page,$('.one-button-weather-widget'));
  await click('.weather-setup');
  await scan('weather form');
  await key('Escape');
  await createPage({page,click,$},'My apps','simple');
  await scan('apps');
  await click('#page-previous');
  await scan('widgets');
  for (const type of ['calculator','timer','countdown','alarm','calendar','ai']) await add(type);
  await scan('mobile tools');
  await revealCard(page,$('.apps-item'));
  await click('#single-button-edit-btn');
  await click('#apps-loop .apps-item .single-settings-handle');
  await click('.shortcut-appearance summary');
  await page.selectOption('[data-setting=iconSource]','text');
  await page.fill('[data-setting=iconText]','TV');
  await scan('standard tile');
  assert.deepEqual(issues,[]);
});

test('AI setup, model discovery, Markdown rendering and cancellation use a simulated Gemini endpoint',async t=>{
  const {page,$,click,key,reload,saved}=await dashboard(t,1440,900,withAi);
  const requests=[];
  let answer='ok';
  await page.route('https://generativelanguage.googleapis.com/**',async route=>{
    const req=route.request();
    requests.push({url:req.url(),key:await req.headerValue('x-goog-api-key'),body:req.postData()});
    if (req.method()==='GET') return route.fulfill({json:{models:[
      {name:'models/gemini-fixture',displayName:'Gemini Fixture',supportedGenerationMethods:['generateContent']},
      {name:'models/gemini-image',supportedGenerationMethods:['generateContent']},
      {name:'models/gemini-unsupported',supportedGenerationMethods:['countTokens']}
    ]}});
    if (answer==='wait') return;
    if (answer==='quota') return route.fulfill({status:429,json:{error:{message:'Test failure'}}});
    return route.fulfill({json:{candidates:[{content:{parts:[
      {text:'Internal text',thought:true},{text:'**Hello** from the fixture.'}
    ]}}]}});
  });
  await click('.classic-ai-launcher');
  const prompt=$('.one-button-ai-input');
  await prompt.fill('test question');
  await key('Enter');
  await click('.ai-feedback button');
  await $('#openai-api-key').fill('fixture-only');
  await click('#refresh-ai-models');
  await page.waitForFunction(()=>document.querySelector('#default-ai-model [value=gemini-fixture]'));
  assert.equal(await page.locator('#default-ai-model option').count(),2);
  await choose(page,'default-ai-model','gemini-fixture');
  await key('Escape');
  await click('.classic-ai-launcher');
  assert.equal(await prompt.inputValue(),'test question');
  await click('.one-button-ai-send');
  await $('.one-button-ai-msg.is-assistant:not(.is-typing) strong').waitFor();
  assert.doesNotMatch(await $('.one-button-ai-messages').innerText(),/Internal text/);
  assert.equal(requests.length,2);
  assert.ok(requests.every(r=>r.key==='fixture-only'&&!r.url.includes(r.key)));
  assert.match(requests[1].url,/gemini-fixture:streamGenerateContent\?alt=sse$/);
  answer='quota';
  await prompt.fill('retry question');
  await key('Enter');
  await $('.ai-feedback').waitFor();
  assert.match(await $('.ai-feedback').innerText(),/usage limit/);
  assert.equal(await prompt.inputValue(),'retry question');
  answer='wait';
  await click('.one-button-ai-send');
  await click('.one-button-ai-send[aria-label="Stop response"]');
  await $('.ai-feedback').waitFor();
  assert.match(await $('.ai-feedback').innerText(),/stopped/);
  assert.equal(await prompt.inputValue(),'retry question');
  assert.ok(!JSON.stringify(await saved('single_widget_settings')).includes('retry question'));
  await reload();
  await click('.classic-ai-launcher');
  await $('.one-button-ai-msg.is-assistant strong').waitFor();
  assert.match(await $('.one-button-ai-model-select option:checked').innerText(),/Default · gemini-fixture/);
});

test('expired Google sessions reconnect, upload without credentials, download and sign out with stubbed APIs',async t=>{
  const user={name:'Test user',email:'fixture@example.com',picture:'./assets/google-icon.svg'};
  const {page,$,click,saved}=await dashboard(t,1440,900,{...populated,google_user_info:user,google_token_expiry:1,google_access_token:'expired'});
  let upload,contentType,uploadMethod;
  await page.route('https://accounts.google.com/gsi/client',route=>route.fulfill({contentType:'text/javascript',body:`
    window.google={accounts:{oauth2:{initTokenClient:({callback})=>({requestAccessToken(){callback({access_token:'fixture-token',expires_in:3600})}}),revoke(){}}}};
  `}));
  let driveData;
  await page.route('https://www.googleapis.com/oauth2/v3/userinfo',route=>route.fulfill({json:user}));
  await page.route('https://www.googleapis.com/drive/v3/files?*',route=>route.fulfill({json:{files:upload?[{id:'fake'}]:[]}}));
  await page.route('https://www.googleapis.com/drive/v3/files/fake?*',route=>route.fulfill({json:driveData}));
  await page.route('https://www.googleapis.com/upload/**',async route=>{
    upload=route.request().postDataBuffer().toString();
    contentType=route.request().headers()['content-type'];
    uploadMethod=route.request().method();
    await route.fulfill({json:{id:'fake'}});
  });
  page.on('dialog',dialog=>dialog.accept());
  await click('#user-profile-pic');
  await $('#cloud-auth-btn').waitFor();
  assert.match(await $('#cloud-auth-btn').innerText(),/Reconnect/);
  assert.ok(!await $('#cloud-upload-btn').isVisible());
  assert.ok(await $('#cloud-forget-btn').isVisible());
  assert.ok(await page.evaluate(()=>!window.google));
  await click('#cloud-auth-btn');
  await page.waitForFunction(()=>window.google);
  await page.waitForFunction(()=>localStorage.getItem('google_access_token')==='fixture-token');
  await click('[data-settings-target=settings-ai-section]');
  await $('#ai-remember').check();
  await $('#openai-api-key').fill('device-only-key');
  await click('[data-settings-target=settings-backup-section]');
  await click('#cloud-upload-btn');
  await click('.confirm-action .primary');
  await $('#cloud-upload-progress[data-state=success]').waitFor();
  assert.ok(!upload.includes('device-only-key')&&!upload.includes('fixture-token'));
  assert.equal(uploadMethod,'POST');
  assert.match(contentType,/^multipart\/related; boundary=/);
  const parts=upload.split('--'+contentType.split('boundary=')[1]);
  assert.equal(parts.length,4);
  const readPart = part => JSON.parse(part.split('\r\n\r\n')[1]);
  assert.deepEqual(readPart(parts[1]).parents,['appDataFolder']);
  const save=readPart(parts[2]);
  await click('#cloud-upload-btn');
  await click('.confirm-action .primary');
  await $('#cloud-upload-progress[data-state=success]').waitFor();
  assert.equal(uploadMethod,'PATCH');
  assert.equal(readPart(upload.split('--'+contentType.split('boundary=')[1])[1]).parents,undefined);
  save.modes.widgets.widgetSettings['widget-notes']={text:'From simulated Drive'};
  driveData=save;
  await click('#cloud-sync-btn');
  await $('#restore-backup[open]').waitFor();
  assert.match(await $('#restore-backup').innerText(),/Google Drive/);
  await click('#restore-backup [data-dismiss][autofocus]');
  assert.ok(!JSON.stringify(await saved('single_widget_settings')).includes('From simulated Drive'));
  await click('#cloud-sync-btn');
  await click('#restore-backup .primary');
  await page.waitForFunction(()=>document.querySelector('.one-button-notes-editor')?.innerText==='From simulated Drive');
  assert.equal((await saved('ai_profiles_v1')).profiles.gemini.key,'device-only-key');
  if(!await $('#cloud-auth-btn').isVisible())await click('#user-profile-pic');
  await click('#cloud-auth-btn');
  await page.waitForFunction(()=>!localStorage.getItem('google_access_token')&&!localStorage.getItem('google_user_info'));
  assert.ok(!await $('#cloud-sync-btn').isVisible());
  assert.ok(!await $('#cloud-upload-btn').isVisible());
});

test('a full storage warning keeps a downloadable draft and retry saves it',async t=>{
  const {page,$,saved,click,reload}=await dashboard(t,1440,900,taskCards);
  await $('.one-button-notes-editor').fill('Original');
  await page.evaluate(()=>{
    const original=Storage.prototype.setItem;
    window.restore=()=>Storage.prototype.setItem=original;
    Storage.prototype.setItem=function(key,value){
      if(key==='dashboard_local_last_modified') throw new DOMException('Full','QuotaExceededError');
      return original.call(this,key,value);
    };
  });
  await $('.one-button-notes-editor').fill('Draft');
  await $('#save-status.unsaved').waitFor();
  assert.ok(JSON.stringify(await saved('single_widget_settings')).includes('Original'));
  const download=page.waitForEvent('download');
  await click('[data-backup]');
  const data=JSON.parse(await fs.readFile(await (await download).path(),'utf8'));
  assert.ok(JSON.stringify(data.modes.widgets.widgetSettings).includes('Draft'));
  await page.evaluate(()=>window.restore());
  await click('[data-save]');
  assert.ok(!await $('#save-status').isVisible());
  await reload();
  assert.equal(await $('.one-button-notes-editor').innerText(),'Draft');
});

test('Legacy shortcut presets use current artwork and hover after a reload',async t=>{
  const apps=[...defaultApps,{id:'app-chat',name:'ChatGPT',url:'https://chat.openai.com/',icon:'uil-robot'}];
  const preset={classicStyle:true,iconScale:.82,labelBubble:'off',labelSizeMode:'custom',labelSize:1.05,showBorder:true,transparency:.65,iconSource:'website'};
  const {page}=await dashboard(t,1600,900,{...withTools('time search',apps),
    dashboard_settings_widgets:{useWebsiteIcons:true},
    dashboard_single_widget_settings:Object.fromEntries(apps.map(app=>[app.id,{...preset,...(app.name==='eBay'?
      {iconSource:'custom',customIcon:'https://cdn.worldvectorlogo.com/ebay.svg'}:{})}]))});
  for (const width of [1600,390]) {
    await page.setViewportSize({width,height:850});
    await page.locator('#apps [data-brand="chatgpt"]').waitFor();
    for (const app of apps) {
      const tile=page.locator('#apps [data-id="'+app.id+'"]');
      assert.equal(await tile.getAttribute('data-brand'),app.name.toLowerCase());
      assert.equal(await tile.evaluate(el=>el.classList.contains('classic-dashboard-style')),false);
      await tile.hover();
      await tile.focus();
      assert.ok(await tile.evaluate(el=>el===document.activeElement && el.getBoundingClientRect().right<=innerWidth+1));
    }
    await page.reload();
  }
});

test('glass shortcuts share one icon size and surface across catalogue and restored artwork',async t=>{
  const apps=[...defaultApps,
    {id:'chat',name:'ChatGPT',url:'https://chatgpt.com/',icon:'uil-robot'},
    {id:'media',name:'Plex',url:'https://media.example.org/',icon:'uil-play-circle'},
    {id:'photos',name:'Immich',url:'https://photos.example.org/',icon:'uil-search'},
    {id:'server',name:'ZimaOS',url:'https://server.example.org/',icon:'uil-search'},
    {id:'code',name:'GitHub',url:'https://github.com/',icon:'initials'}];
  const preset={classicStyle:true,iconScale:.82,showBorder:true,transparency:.65,iconSource:'website'};
  const {page,reload}=await dashboard(t,1902,902,{...withTools('time search',apps),
    dashboard_settings_widgets:{iconSize:'3.8',useWebsiteIcons:true,iconLabelBubble:false},
    dashboard_single_widget_settings:Object.fromEntries(apps.map(app=>[app.id,preset]))});
  for (const width of [1902,810,390]) {
    await page.setViewportSize({width,height:902});
    await page.locator('#apps-loop [data-artwork=mark-plex]').waitFor();
    await page.locator('#apps-loop [data-brand=chatgpt]').waitFor();
    const tiles=await page.locator('#apps-loop .apps-item:visible').evaluateAll(els=>els.map(el=>{
      const style=getComputedStyle(el),box=el.getBoundingClientRect();
      const mark=el.querySelector('.app-mark img')||el.querySelector('.app-mark,.apps-favicon');
      const icon=mark.getBoundingClientRect();
      return {name:el.getAttribute('aria-label'),width:icon.width,height:icon.height,limit:box.height*.43,
        surface:[style.backgroundColor,style.backgroundImage,style.border,style.backdropFilter]};
    }));
    assert.equal(tiles.length,apps.length);
    for (const tile of tiles) {
      assert.deepEqual(tile.surface,tiles[0].surface,tile.name);
      assert.ok(tile.width>0 && Math.abs(tile.width-tiles[0].width)<1 && Math.abs(tile.height-tile.width)<1 &&
        tile.height<=tile.limit+1,JSON.stringify(tile));
    }
    if (width===1902) await reload();
  }
});

test('Drive AI sync restores remembered connections separately from dashboard exports',async t=>{
  let copy;
  const name='dashboard-private-ai-v1.json';
  const saved={active:'openai',profiles:{openai:{key:'fixture-key',remember:true,model:'test-model'},
    custom:{base:'https://example.com/v1',api:'chat',tag:'123',remember:true,key:'fixture-custom'},
    gemini:{remember:false,key:'never-upload'}}};
  const open=seed=>dashboard(t,1440,900,{google_token_expiry:Date.now()+3600000,...seed},{beforeOpen:async page=>{
    await page.context().addInitScript(()=>{
      localStorage.google_access_token='fixture';
      localStorage.google_access_scopes='https://www.googleapis.com/auth/drive.appdata';
    });
    await page.context().route('https://www.googleapis.com/**',async route=>{
      const req=route.request(),url=new URL(req.url());
      if (url.pathname.endsWith('/userinfo')) return route.fulfill({json:{sub:'account-one',name:'Fixture'}});
      if (url.pathname.startsWith('/upload/')) {
        const body=req.postDataBuffer().toString();
        assert.ok(!body.includes('never-upload'));
        if (body.includes(name)||url.pathname.endsWith('/ai')) {
          const parts=body.split('--'+req.headers()['content-type'].split('boundary=')[1]);
          copy=JSON.parse(parts[2].split('\r\n\r\n')[1]);
        } else assert.ok(!body.includes('fixture-key')&&!body.includes('fixture-custom'));
        return route.fulfill({json:{id:'fixture'}});
      }
      if (url.pathname.endsWith('/ai')) return route.fulfill({json:copy});
      return route.fulfill({json:{files:copy && url.searchParams.get('q')?.includes(name)?[{name,id:'ai'}]:[]}});
    });
  }});
  const a=await open({dashboard_ai_profiles_v1:saved});
  await a.page.waitForFunction(()=>localStorage.google_ai_sync_v1);
  assert.equal(copy.profiles.openai.key,'fixture-key');
  const b=await open({});
  await b.page.waitForFunction(()=>localStorage.google_ai_sync_v1);
  const restored=await b.page.evaluate(()=>JSON.parse(localStorage.dashboard_ai_profiles_v1));
  assert.deepEqual(restored,{active:'openai',profiles:{openai:saved.profiles.openai,custom:saved.profiles.custom}});
  await b.click('#settings-icon');
  await b.click('[data-settings-target=settings-ai-section]');
  assert.equal(await b.$('#openai-api-key').inputValue(),'fixture-key');
  const deleteRequest=b.page.waitForResponse(r=>r.request().method()==='PATCH' && r.url().includes('/files/ai?'));
  await b.click('#ai-forget');
  await deleteRequest;
  assert.equal(copy.profiles.openai.key,undefined);
  assert.equal(copy.profiles.custom.key,'fixture-custom');
});

for (const paused of [false,true]) test('Google sign-in replaces newer local edits after a failed download, paused='+paused,async t=>{
  const {page,click,$}=await dashboard(t,1440,900,{...taskCards,
    dashboard_local_last_modified:Date.now(),dashboard_single_widget_settings:{'widget-notes':{text:'Laptop draft'}},
    google_dashboard_sync_v1:{owner:'owner',id:'newest',revision:'same',stamp:'1'}});
  const note='.one-button-notes-editor';
  assert.equal(await $(note).innerText(),'Laptop draft');
  if (paused) await page.evaluate(()=>localStorage.google_auto_sync='off');
  let uploads=0,reads=0;
  const backup={version:2,timestamp:123456789,syncRevision:'same',globalSettings:{dashboardMode:'widgets'},
    modes:{widgets:{settings:{},apps:[],sites:[],widgetLayout:taskCards.dashboard_single_button_layout,
      widgetSettings:{'widget-notes':{text:'Desktop dashboard'}}}}};
  await page.route('https://accounts.google.com/gsi/client',route=>route.fulfill({contentType:'text/javascript',body:`
    window.google={accounts:{oauth2:{initTokenClient:({callback})=>({requestAccessToken(){callback({access_token:'fixture-token',expires_in:3600})}}),revoke(){}}}};`}));
  await page.route('https://www.googleapis.com/**',route=>{
    const url=new URL(route.request().url());
    if (url.pathname.endsWith('/userinfo')) return route.fulfill({json:{sub:'owner',name:'Fixture'}});
    if (url.pathname.startsWith('/upload/')) {uploads++;return route.abort();}
    if (url.searchParams.get('alt')==='media') {
      assert.ok(url.pathname.endsWith('/newest'));
      return ++reads===1?route.abort():route.fulfill({json:backup});
    }
    if (!url.searchParams.get('q')?.includes('dashboard_save.json')) return route.fulfill({json:{files:[]}});
    return route.fulfill({json:url.searchParams.has('pageToken')?{files:[
      {id:'older',modifiedTime:'2025-01-01T00:00:00Z'},
      {id:'newest',modifiedTime:'2026-01-01T00:00:00Z',appProperties:{dashboardRevision:'same'}}
    ]}:{files:[],nextPageToken:'next'}});
  });
  await click('#user-profile-pic');
  await click('#cloud-auth-btn');
  await page.waitForFunction(()=>document.querySelector('#cloud-auto-state')?.textContent.includes('retrying'),null,{timeout:10000});
  assert.ok(await page.evaluate(()=>localStorage.dashboard_single_widget_settings.includes('Laptop draft')));
  await page.evaluate(()=>window.dispatchEvent(new Event('online')));
  await page.waitForFunction(()=>document.querySelector('.one-button-notes-editor')?.innerText==='Desktop dashboard',null,{timeout:10000});
  assert.equal(uploads,0);
  assert.equal(reads,2);
  assert.equal(await page.evaluate(()=>JSON.parse(localStorage.google_dashboard_sync_v1).pending),undefined);
});

test('Drive autosaves edits, restores a fresh browser and protects competing changes',async t=>{
  let copy,uploads=0,owner='account-one',fail=false;
  const beforeOpen=async page=>{
    await page.context().route('https://www.googleapis.com/**',async route=>{
      const request=route.request(),url=new URL(request.url());
      if (url.pathname.endsWith('/userinfo')) return route.fulfill({json:{sub:owner,name:'Autosave fixture'}});
      if (fail) return route.abort();
      if (url.pathname.startsWith('/upload/')) {
        const boundary=request.headers()['content-type'].split('boundary=')[1];
        const parts=request.postDataBuffer().toString().split('--'+boundary);
        const data=JSON.parse(parts[2].split('\r\n\r\n')[1]);
        assert.equal(JSON.parse(parts[1].split('\r\n\r\n')[1]).appProperties.dashboardRevision,data.syncRevision);
        assert.ok(!JSON.stringify(data).includes('private-fixture-token'));
        copy=data;
        uploads++;
        return route.fulfill({json:{id:'fixture'}});
      }
      if (url.searchParams.get('alt')==='media') return route.fulfill({json:copy});
      return route.fulfill({json:{files:copy?[{id:'fixture',appProperties:{dashboardRevision:copy.syncRevision}}]:[]}});
    });
  };
  const seed={google_token_expiry:Date.now()+3600000};
  const open=async cards=>{
    const ui=await dashboard(t,1440,900,{...cards,...seed},{beforeOpen:async page=>{
      await beforeOpen(page);
      await page.context().addInitScript(()=>{
        localStorage.google_access_token='private-fixture-token';
        localStorage.google_access_scopes='https://www.googleapis.com/auth/drive.appdata';
      });
    }});
    return ui;
  };
  const a=await open(taskCards);
  const note='.one-button-notes-editor';
  await a.$(note).fill('Saved across devices');
  await a.page.waitForFunction(()=>JSON.parse(localStorage.google_dashboard_sync_v1||'{}').revision);
  assert.equal(uploads,1);
  const b=await open({dashboard_local_last_modified:Date.now()+100000});
  await b.page.waitForSelector(note,{timeout:10000});
  assert.equal(await b.$(note).innerText(),'Saved across devices');
  await b.click('#user-profile-pic');
  await b.$('#cloud-auto').uncheck();
  await b.page.waitForFunction(()=>localStorage.google_auto_sync==='off');
  await b.key('Escape');
  await b.$(note).fill('Local only while paused');
  await b.page.waitForTimeout(1500);
  assert.equal(uploads,1);
  await b.click('#user-profile-pic');
  await b.$('#cloud-auto').check();
  await b.page.waitForFunction(()=>localStorage.google_auto_sync==='on');
  await b.key('Escape');
  fail=true;
  await b.$(note).fill('Recover from offline');
  await b.page.waitForTimeout(1500);
  assert.equal(uploads,1);
  fail=false;
  await b.page.evaluate(()=>window.dispatchEvent(new Event('online')));
  await b.page.waitForFunction(()=>JSON.parse(localStorage.google_dashboard_sync_v1).stamp===localStorage.dashboard_local_last_modified);
  assert.equal(uploads,2);
  assert.match(JSON.stringify(copy),/Recover from offline/);
  await a.$(note).fill('Separate change');
  await a.page.waitForTimeout(1700);
  assert.equal(uploads,2);
  assert.equal(await a.$(note).innerText(),'Separate change');
  owner='account-two';
  await a.reload();
  await a.$(note).fill('Never copy to a different account');
  await a.page.waitForTimeout(1600);
  assert.equal(uploads,2);
});

test('idle tabs automatically follow saved dashboard edits without a Google account',async t=>{
  const {page,$}=await dashboard(t,1440,900,taskCards);
  const second=await page.context().newPage();
  await second.goto(origin);
  const note='.one-button-notes-editor';
  await second.locator(note).waitFor();
  await $(note).fill('Updated from the first tab');
  await second.bringToFront();
  await second.getByText('Updated from the first tab',{exact:true}).first().waitFor({timeout:6500});
  const third=await page.context().newPage();
  await third.goto(origin);
  await third.locator(note).waitFor();
  assert.equal(await third.locator(note).innerText(),'Updated from the first tab');
});

test('two tabs merge unrelated widget edits and ask before overwriting the same note',async t=>{
  const {page,$,saved,reload}=await dashboard(t,1440,900,taskCards);
  await $('.one-button-notes-editor').fill('Original');
  const second=await page.context().newPage();
  await second.goto(origin);
  await second.locator('.one-button-notes-editor').waitFor();
  await $('.one-button-notes-editor').fill('Latest');
  await second.locator('.one-button-todo-input').fill('From second tab');
  await second.keyboard.press('Enter');
  let current=JSON.stringify(await saved('single_widget_settings'));
  assert.ok(current.includes('Latest')&&current.includes('From second tab'));
  await second.locator('.one-button-notes-editor').fill('Both editing');
  await second.locator('#save-status.unsaved').waitFor({timeout:2500});
  assert.ok(JSON.stringify(await saved('single_widget_settings')).includes('Latest'));
  await second.locator('[data-save]').click();
  await reload();
  assert.equal(await $('.one-button-notes-editor').innerText(),'Both editing');
  assert.match(await $('.one-button-todo-list').innerText(),/From second tab/);
});


test('expanded notes, formatted text, rename, task undo and reset preserve personal content',async t=>{
  const {page,$,click,key,reload,resize}=await dashboard(t,390,800,taskCards);
  const editor=$('.one-button-notes-editor');
  await openPreview(page,'notes');
  assert.ok(await $('.one-button-notes-widget.fullscreen').isVisible());
  assert.equal(await $('.launcher-header').getAttribute('inert'),'');
  await editor.fill('Travel plans');
  await key('Control+a');
  await key('Control+b');
  await key('Tab');
  assert.equal(await editor.evaluate(el=>el===document.activeElement),false);
  await click('.one-button-notes-history-btn');
  await click('[data-note-rename-id]');
  await $('dialog[aria-label="Rename note"] input').fill('Itinerary');
  await key('Enter');
  await click('.one-button-notes-history-close');
  assert.equal(await $('.one-button-notes-title').textContent(),'Itinerary');
  await click('.one-button-notes-clear-btn');
  await click('#dashboard-notice button');
  assert.equal(await editor.innerText(),'Travel plans');
  await key('Escape');
  assert.equal(await page.evaluate(()=>document.activeElement.className),'preview-open');
  await openPreview(page,'todo');
  await $('.one-button-todo-input').fill('Task 1');
  await key('Enter');
  await click('[data-todo-edit-id]');
  await $('dialog[open] input').fill('Edited task');
  await key('Enter');
  await click('.one-button-todo-checkbox');
  await click('.one-button-todo-clear-done-btn');
  await $('.one-button-todo-input').fill('Task 2');
  await key('Enter');
  await click('#dashboard-notice button');
  assert.equal(await page.locator('.one-button-todo-item').count(),2);
  await resize(1440,900);
  await key('Escape');
  await click('#single-button-edit-btn');
  for (const kind of ['todo','notes']){
    await click('.one-button-'+kind+'-widget .single-settings-handle');
    await click('#widget-settings-reset-btn');
    await key('Escape');
  }
  await reload();
  assert.equal(await editor.innerText(),'Travel plans');
  assert.equal(await editor.locator('b,strong').count(),1);
  assert.equal(await $('.one-button-notes-title').textContent(),'Itinerary');
  assert.match(await $('.one-button-todo-list').innerText(),/Edited task/);
  assert.equal(await page.locator('.one-button-todo-item').count(),2);
});

test('pinned weather handles errors, caches results and stays out of exports',async t=>{
  const {page,$,click,key,reload,saved}=await dashboard(t,390,800,withWeather);
  let unavailable = true;
  let forecasts = 0;
  await page.route('https://geocoding-api.open-meteo.com/**',route=>route.fulfill(unavailable
    ? {status:500,body:'test'} : {json:{results:[{name:'Fixture Town',country:'England',latitude:52.2,longitude:1.5}]}}));
  await page.route('https://api.open-meteo.com/**',route=>{
    forecasts++;
    return route.fulfill({json:{latitude:52.2,longitude:1.5,current_weather:{is_day:1,temperature:21,weathercode:0,windspeed:14}}});
  });
  await click('.weather-setup');
  await $('.dashboard-dialog[open] input').fill('Fixture');
  await key('Enter');
  await page.getByText('City search is unavailable.',{exact:false}).waitFor();
  unavailable=false;
  await click('dialog[open] .primary');
  await click('.city-results button');
  await $('.weather-temp').waitFor();
  assert.match(await $('.weather-temp').innerText(),/21/);
  assert.equal((await saved('weather_city')).name,'Fixture Town');
  await click('.weather-temp');
  assert.equal(await $('#weather-panel h2').innerText(),'Fixture Town');
  await key('Escape');
  await reload();
  await $('.weather-temp').waitFor();
  assert.equal(forecasts,1);
  await click('#user-profile-pic');
  const download=page.waitForEvent('download');
  await click('#export-settings-btn');
  const data=await fs.readFile(await (await download).path(),'utf8');
  assert.ok(!data.includes('Fixture Town'));
});

test('built-in themes and designs preserve current tasks and notes, including shareable exports',async t=>{
  const {page,$,click,key,saved,reload,resize}=await dashboard(t,1440,900,populated);
  page.on('dialog',dialog=>dialog.accept());
  await $('.one-button-notes-editor').fill('Do not share this note');
  await $('.one-button-todo-input').fill('Private task');
  await key('Enter');
  await click('#settings-icon');
  await click('[data-settings-target=settings-accent-section]');
  await click('.built-in-theme[data-bg="./assets/aurora.webp"]');
  assert.equal((await saved('settings_global')).background,'./assets/aurora.webp');
  await click('#settings-icon');
  await click('[data-settings-target=settings-designs-section]');
  await $('#design-name-input').fill('Working day');
  await key('Enter');
  await $('.design-item').waitFor();
  const design=JSON.stringify(await saved('designs_v1'));
  assert.ok(!design.includes('Do not share')&&!design.includes('Private task'));
  await click('#export-designs-btn');
  await $('#design-export-modal[open]').waitFor();
  await click('#design-export-select-none');
  assert.ok(await $('#design-export-go').isDisabled());
  await click('#design-export-select-all');
  const download=page.waitForEvent('download');
  await click('#design-export-go');
  const exported=await fs.readFile(await (await download).path(),'utf8');
  assert.ok(exported.includes('Working day')&&!exported.includes('Do not share')&&!exported.includes('Private task'));
  await click('[data-settings-target=settings-accent-section]');
  await click('.built-in-theme[data-bg="./assets/dunes.webp"]');
  await $('.one-button-notes-editor').fill('Updated since saving design');
  await resize(390,800);
  await click('#settings-icon');
  await click('[data-settings-target=settings-designs-section]');
  await click('.design-item-actions .settings-btn');
  await click('.confirm-action .primary');
  await page.waitForFunction(()=>document.body.dataset.wallpaper==='aurora');
  await reload();
  await revealCard(page,$('.one-button-notes-widget'));
  assert.equal(await $('.one-button-notes-editor').innerText(),'Updated since saving design');
  await revealCard(page,$('.one-button-todo-widget'));
  assert.match(await $('.one-button-todo-list').innerText(),/Private task/);
  assert.equal(await page.locator('.app-mark').count(),5);
});

test('wallpaper playlist works before a weather request and stops after a preset is chosen',async t=>{
  const {page,$,click,key,saved,reload}=await dashboard(t,390,844);
  await click('#settings-icon');
  await click('[data-settings-target=settings-background-playlist-section]');
  await $('#bg-file-input').setInputFiles(['assets/aurora.webp','assets/dunes.webp']);
  await page.waitForFunction(()=>document.querySelectorAll('.use-picture').length===2);
  await click('[data-bg-mode=cycle]');
  await $('#bg-interval-select').selectOption('60000');
  assert.equal((await saved('settings_global')).bgMode,'cycle');
  await key('Escape');
  await reload();
  assert.ok(await page.evaluate(()=>document.body.style.backgroundImage.includes('data:image/')));
  await click('#settings-icon');
  await click('[data-settings-target=settings-background-playlist-section]');
  assert.equal(await $('#bg-interval-select').inputValue(),'60000');
  await click('.custom-bg-delete');
  assert.equal((await saved('settings_global')).customBackgrounds.length,1);
  await click('#dashboard-notice button');
  assert.equal((await saved('settings_global')).customBackgrounds.length,2);
  await click('[data-settings-target=settings-background-section]');
  await click('.background-option[data-bg="./assets/alpine.webp"]');
  assert.equal((await saved('settings_global')).bgMode,'static');
  assert.equal(await page.evaluate(()=>document.body.dataset.wallpaper),'alpine');
  await key('Escape');
  await reload();
  assert.equal(await page.evaluate(()=>document.body.dataset.wallpaper),'alpine');
});

test('large app shelves avoid per-icon layout work and reuse controls while resizing',{skip:!useChromium && 'Requires Chromium performance metrics'},async t=>{
  const {page,$,reload,resize}=await dashboard(t);
  await page.evaluate(()=>{
    localStorage.dashboard_workspace_v1=JSON.stringify({version:1,pages:[{id:'home',name:'Apps'}],start:'home',
      assigned:{},views:{home:{mode:'grid',simple:true}},layouts:[]});
    const items=Array.from({length:160},(_,i)=>({id:'app-'+i,name:'Demo '+i,url:'https://fixture'+i+'.invalid',icon:'uil-globe'}));
    localStorage.setItem('dashboard_apps_widgets',JSON.stringify(items));
  });
  await reload();
  const session=await page.context().newCDPSession(page);
  await session.send('Performance.enable');
  const layouts=async()=>(await session.send('Performance.getMetrics')).metrics.find(m=>m.name==='LayoutCount').value;
  const before=await layouts();
  await resize(1080,760);
  const count=await layouts()-before;
  assert.ok(count<25,'Expected batched layout work. Recorded '+count+' layouts.');
  assert.equal(await page.locator('.apps-item').count(),160);
  const initial=await page.locator('.apps-item:visible').count();
  assert.equal(initial,160);
  assert.equal(await $('#page-arrows').isVisible(),false);
  assert.ok(await page.locator('.apps-item').evaluateAll(links=>links.every(a=>{
    const r=a.getBoundingClientRect();
    return r.top>=0 && r.bottom<=innerHeight && r.left>=0 && r.right<=innerWidth &&
      document.elementFromPoint(r.left+r.width/2,r.top+r.height/2)?.closest('a')===a;
  })));
  await $('#app-filter').fill('Demo 154');
  assert.equal(await page.locator('.apps-item:visible').count(),1);
  await $('#app-filter').fill('');
  assert.equal(await page.locator('.apps-item:visible').count(),initial);
});

test('removing and restoring primary search reuses live suggestions and launcher buttons',async t=>{
  const {page,click,$,add,reload,key}=await dashboard(t,1440,900,populated);
  await click('#single-button-edit-btn');
  await click('#single-button-delete-btn');
  await click('#search');
  await click('#single-button-edit-btn');
  await reload();
  assert.equal(await page.locator('#main-search').count(),0);
  await key('Control+k');
  assert.ok(await $('.apps-item:focus').count());
  await key('Escape');
  await add('search');
  await $('#main-search').fill('you');
  await key('ArrowDown');
  assert.equal(await $('#main-search').inputValue(),'YouTube');
  await key('Escape');
  await click('.classic-calendar-launcher');
  await $('.one-button-calendar-widget.fullscreen').waitFor();
  await key('Escape');
  await reload();
  assert.equal(await page.locator('#main-search').count(),1);
});

test('batch shortcuts persist across filters and stay on the selected page',async t=>{
  const ui=await dashboard(t,1440,900);
  const {page,$,click,key,reload}=ui;
  await createPage(ui,'Batch','blank');
  await click('#edit-shortcut');
  await $('#site-category-choice:enabled').waitFor();
  assert.ok(await $('#filter-popular:focus').count());
  await click('#app-suggestions [aria-label="Spotify"]');
  await click('#site-category-choice');
  await click('#site-category-list [role=option]:has-text("Development")');
  await click('#app-suggestions [aria-label="GitHub"]');
  await $('#filter-popular').fill('GitHub');
  assert.equal(await $('#app-suggestions [aria-label="GitHub"]').getAttribute('aria-pressed'),'true');
  await click('#browse-apps');
  await $('[name=address]').fill('example.test');
  await click('#queue-shortcut');
  assert.equal(await $('#shortcut-form .primary').innerText(),'Add 3 shortcuts');
  await click('#shortcut-selection [aria-label="Remove Spotify from selection"]');
  await click('#shortcut-form .primary');
  await click('#single-button-edit-btn');
  await reload();
  const apps=page.locator('.apps-item:visible');
  assert.equal(await apps.count(),2);
  const [a,b]=await apps.evaluateAll(els=>els.map(el=>el.getBoundingClientRect().toJSON()));
  assert.ok(a.right<=b.left || a.bottom<=b.top || b.right<=a.left || b.bottom<=a.top);
  await click('#edit-shortcut');
  assert.ok(await $('#app-suggestions [aria-label="GitHub"]').isDisabled());
  assert.ok(await $('#shortcut-form .primary').isDisabled());
  await click('#app-suggestions [aria-label="Netflix"]');
  await key('Escape');
  await click('#single-button-edit-btn');
  await click('#page-previous');
  await $('body.changing-page').waitFor({state:'detached'});
  assert.equal(await apps.count(),5);
});

test('popular shortcuts, custom names, private addresses and local icon options',async t=>{
  const {page,click,$,saved,reload,key,resize,external}=await dashboard(t);
  await click('#edit-shortcut');
  await $('#site-category-choice:enabled').waitFor();
  assert.equal(await page.locator('#app-suggestions button').count(),
    require('../features/catalog.json').length+Object.values(require('../features/sites.json')).flat().length);
  await $('#filter-popular').fill('whats');
  assert.equal(await page.locator('#app-suggestions button').count(),1);
  await click('#app-suggestions [aria-label="WhatsApp"]');
  await click('#shortcut-selection span button:first-child');
  assert.equal(await $('[name=address]').inputValue(),'https://web.whatsapp.com/');
  await click('#shortcut-form .primary');
  await $('.apps-item.dark-logo-tile[aria-label="WhatsApp"]').waitFor();
  await click('#edit-shortcut');
  await click('#browse-apps');
  for (const address of ['javascript:alert(1)','https://name:secret@domain.com','https://web.whatsapp.com']) {
    await $('[name=address]').fill(address);
    await click('#shortcut-form .primary');
    assert.equal(await $('[name=address]').getAttribute('aria-invalid'),'true');
    assert.ok(await $('.form-error').innerText());
  }
  await key('Escape');
  await click('.apps-item[aria-label="WhatsApp"] .single-settings-handle');
  await $('[data-app-setting=name]').fill('My local link');
  await key('Tab');
  for (const address of ['data:text/plain,1','https://user@domain.com','https://web.whatsapp.com/new']) {
    await $('[data-app-setting=url]').fill(address);
    await key('Tab');
    const error=await $('#target-error').textContent();
    assert.equal(!!error,!address.endsWith('/new'));
    if(error) assert.equal((await saved('apps_widgets')).at(-1).url,'https://web.whatsapp.com/');
  }
  await $('[data-app-setting=url]').fill('192.168.0.44:1234');
  await key('Tab');
  await key('Escape');
  await click('#single-button-edit-btn');
  await reload();
  const edited=$('.apps-item[aria-label="My local link"]');
  assert.equal(await edited.getAttribute('href'),'http://192.168.0.44:1234/');
  assert.equal(await edited.locator('.apps-text-icon').innerText(),'MY');
  const hint=await $('#main-search').getAttribute('placeholder');
  await resize(320,640);
  assert.equal(await $('#main-search').getAttribute('placeholder'),hint);
  await resize(1024,768);
  assert.match(await $('#main-search').getAttribute('placeholder'),/Google/);
  await click('#settings-icon');
  await click('[data-settings-target=settings-apps-section]');
  await click('#brand-tiles');
  await key('Escape');
  assert.equal(await page.locator('#apps-loop .app-mark').count(),0);
  assert.deepEqual(external,[]);
});

// Never play a real alarm while testing. Observe scheduling and cancellation.
async function fakeAudio(page) {
  function install() {
    window.sounds={played:0,stopped:0,peak:0};
    window.AudioContext=class Audio {
      state='running';
      currentTime=1;
      createGain() {return {
        gain:{setValueAtTime(){},linearRampToValueAtTime(value){window.sounds.peak=Math.max(value,window.sounds.peak)}},
        connect(){},disconnect(){},
      }}
      createOscillator(){return {
        frequency:{setValueAtTime(){}},connect(){},disconnect(){},
        start(){window.sounds.played++},stop(at){if(at===undefined)window.sounds.stopped++},
      }}
    };
  }
  await page.addInitScript(install);
  await page.evaluate(install);
}

test('independent stopwatch and timer keep time, pause, alert across views, reset and reload',async t=>{
  const {page,click,$,saved,add,reload}=await dashboard(t);
  await fakeAudio(page);
  await page.clock.install({time:new Date('2026-11-09T10:15:12Z')});
  await add('timer');
  await add('countdown');
  const tool=async id=>(await saved('single_widget_settings'))['widget-'+id];
  await click('.one-button-timer-start-btn');
  await click('[data-minutes="25"]');
  assert.equal((await tool('countdown')).durationMs,1500000);
  const minute=$('.one-button-countdown-picker [aria-label=Minutes]');
  const second=$('.one-button-countdown-picker [aria-label=Seconds]');
  await minute.fill('0');
  assert.ok(await $('.one-button-countdown-start-btn').isDisabled());
  await second.fill('20');
  await click('.one-button-countdown-start-btn');
  await page.clock.fastForward(3200);
  await click('.one-button-timer-start-btn');
  const elapsed=(await tool('timer')).elapsedMs;
  assert.ok(elapsed>=3000 && elapsed<15000);
  await click('.one-button-countdown-start-btn');
  const left=(await tool('countdown')).remainingMs;
  assert.ok(left>0 && left<=17000);
  await page.clock.fastForward(30000);
  assert.equal((await tool('countdown')).remainingMs,left);
  await click('.one-button-countdown-reset-btn');
  assert.equal(await second.inputValue(),'20');
  await click('.one-button-countdown-start-btn');
  await reload();
  assert.equal((await tool('timer')).elapsedMs,elapsed);
  assert.equal(await $('.one-button-countdown-start-btn').getAttribute('aria-label'),'Pause timer');
  await createPage({page,$,click},'Apps','simple');
  await page.clock.fastForward(22000);
  await $('#time-alerts button').waitFor();
  assert.equal((await tool('countdown')).ringing,true);
  await page.clock.fastForward(3100);
  const samples=await page.evaluate(()=>window.sounds);
  assert.ok(samples.peak>0 && samples.peak<.2 && samples.played>=2);
  await click('#time-alerts button');
  assert.equal((await tool('countdown')).ringing,false);
  assert.equal((await tool('countdown')).remainingMs,20000);
  assert.equal(await page.evaluate(()=>window.sounds.stopped),samples.stopped+1);
  await page.clock.fastForward(6000);
  assert.equal(await page.evaluate(()=>window.sounds.played),samples.played);
  await click('#page-previous');
  await click('.one-button-timer-reset-btn');
  assert.equal(await $('.one-button-timer-display').textContent(),'00:00:00.00');
});

test('open tabs share running timers and one alarm sound, including pause and stop from another tab',async t=>{
  const {page,$,click,add,saved}=await dashboard(t,1440,900,taskCards);
  await fakeAudio(page);
  await page.clock.install({time:new Date(2026,9,20,7,20,10)});
  await add('countdown');
  await add('timer');
  await add('alarm');
  const second=await page.context().newPage();
  second.setDefaultTimeout(5500);
  await fakeAudio(second);
  await second.goto(origin);
  const countdown='.one-button-countdown-start-btn';
  const stopwatch='.one-button-timer-start-btn';
  const alert='#time-alerts button';
  const action=(p,selector,text)=>p.locator(selector+'[aria-label="'+text+'"]').waitFor();
  await second.locator(countdown).waitFor();
  await click('[data-minutes="1"]');
  await click(countdown);
  await action(second,countdown,'Pause timer');
  await page.clock.fastForward(3100);
  await second.locator(countdown).click();
  await action(page,countdown,'Resume timer');
  await click(stopwatch);
  await action(second,stopwatch,'Pause stopwatch');
  await second.locator(stopwatch).click();
  await action(page,stopwatch,'Resume stopwatch');
  assert.equal(await $('#save-status').isVisible(),false);
  assert.equal(await second.locator('#save-status').isVisible(),false);
  await $('.one-button-notes-editor').fill('Keep this note from the first tab');
  await second.locator(countdown).click();
  await action(page,countdown,'Pause timer');
  await page.clock.fastForward(61000);
  await $(alert).waitFor();
  await second.locator(alert).waitFor();
  await page.waitForTimeout(100);
  const samples=async()=>Promise.all([page,second].map(p=>p.evaluate(()=>window.sounds.played)));
  const owners=async()=>(await samples()).filter(count=>count>0).length;
  assert.equal(await owners(),1);
  await second.locator(alert).click();
  await $(alert).waitFor({state:'detached'});
  assert.equal((await saved('single_widget_settings'))['widget-countdown'].ringing,false);
  const before=await samples();
  await page.clock.fastForward(4800);
  assert.deepEqual(await samples(),before);
  await $('.one-button-alarm-time-input').fill('07:25');
  await click('.one-button-alarm-enable-input');
  await second.locator('.one-button-alarm-enable-input:checked').waitFor();
  assert.equal(await second.locator('.one-button-alarm-time-input').inputValue(),'07:25');
  await page.clock.fastForward(3.75*60000);
  await $(alert).waitFor();
  await second.locator(alert).waitFor();
  await click(alert);
  await second.locator(alert).waitFor({state:'detached'});
  assert.equal(await second.locator('#save-status.unsaved').count(),0);
  assert.ok(JSON.stringify(await saved('single_widget_settings')).includes('Keep this note from the first tab'));
  assert.equal(await $('.one-button-notes-editor').innerText(),'Keep this note from the first tab');
});

test('a timer can be stopped without cancelling an open form or losing its draft',async t=>{
  const {page,$,click,add,key}=await dashboard(t,390,780);
  await fakeAudio(page);
  await page.clock.install({time:new Date('2026-11-09T10:15:12Z')});
  await add('countdown');
  const target='#shortcut-dialog[open] #time-alerts button';
  const input=$('[name=address]');
  for (const method of ['click','escape']) {
    await openPreview(page,'countdown');
    await click('[data-minutes="1"]');
    await click('.one-button-countdown-start-btn');
    await click('.fullscreen .preview-close');
    if (method==='escape') await page.clock.fastForward(62000);
    await click('#edit-shortcut');
    await click('#browse-apps');
    await input.fill('https://draft.test/');
    if (method==='click') await page.clock.fastForward(62000);
    await $(target).waitFor();
    assert.ok(await $(target).evaluate(button=>{
      const box=button.getBoundingClientRect();
      return button.contains(document.elementFromPoint(box.x+box.width/2,box.y+box.height/2));
    }));
    if (method==='click') await click(target);
    else await key('Escape');
    await $('#time-alerts button').waitFor({state:'detached'});
    assert.ok(await $('#shortcut-dialog').isVisible());
    assert.equal(await input.inputValue(),'https://draft.test/');
    assert.equal(await $('#time-alerts').evaluate(bar=>bar.parentElement===document.body),true);
    await key('Escape');
    await $('#shortcut-dialog').waitFor({state:'hidden'});
    await click('#single-button-edit-btn');
  }
});

test('daily alarm fires once, stops immediately and can be turned off',async t=>{
  const {page,click,$,saved,add,reload}=await dashboard(t);
  await fakeAudio(page);
  await page.clock.install({time:new Date(2026,9,20,7,28,15)});
  await add('alarm');
  await $('.one-button-alarm-time-input').fill('07:30');
  await click('.one-button-alarm-test-btn');
  assert.equal(await page.evaluate(()=>window.sounds.played),1);
  await click('.one-button-alarm-enable-input');
  await page.clock.fastForward(110000);
  await $('#time-alerts button').waitFor();
  const alarm=async()=>(await saved('single_widget_settings'))['widget-alarm'];
  assert.equal((await alarm()).lastFiredKey,'2026-10-20 07:30');
  await click('.one-button-alarm-stop-btn');
  assert.equal((await alarm()).ringing,false);
  assert.ok((await alarm()).enabled);
  await reload();
  await page.clock.fastForward(9000);
  assert.ok(!await $('#time-alerts').isVisible());
  await click('.one-button-alarm-enable-input');
  assert.ok(!(await alarm()).enabled);
  await page.clock.fastForward(86400000);
  assert.ok(!await $('#time-alerts').isVisible());
});

test('calculator keyboard, keypad, corrections, negatives and errors keep the display in sync',async t=>{
  const {page,click,$,key,add,reload,saved}=await dashboard(t,360,800);
  await add('calculator');
  await openPreview(page,'calculator');
  const input=$('.one-button-calculator-input');
  const result=$('.one-button-calculator-result');
  for (const [expression,value] of [['2+3*4','14'],['2*-(3 + 4)','-14'],['0.1+0.2','0.3'],['8 ÷ −(2 × 2)','-2'],['1e-5 * 5','0.00005']]) {
    await input.fill(expression);
    await key('Enter');
    assert.equal(await input.inputValue(),value);
    assert.equal((await saved('single_widget_settings'))['widget-calculator'].expression,value);
  }
  await key('5');
  assert.equal(await input.inputValue(),'5');
  await input.fill('23 / 0');
  await key('Enter');
  assert.match(await result.textContent(),/zero/);
  assert.equal(await input.inputValue(),'23 / 0');
  await input.fill('1 invalid 2');
  await key('Enter');
  assert.match(await result.textContent(),/Check/);
  const press=key=>click('[data-calc-key="'+key+'"]');
  for(const digit of ['C','4','*','8','=','+','2','=']) await press(digit);
  assert.equal(await input.inputValue(),'34');
  await press('2');
  await press('7');
  await press('⌫');
  await press('3');
  assert.equal(await input.inputValue(),'23');
  await input.focus();
  await input.evaluate(el=>el.setSelectionRange(0,1));
  await press('7');
  assert.equal(await input.inputValue(),'73');
  await reload();
  assert.equal(await input.inputValue(),'73');
  assert.ok(await page.locator('.one-button-calculator-key').count()===20);
});

test('weather uses the selected town’s hour, supports Fahrenheit, refresh and forgetting the location',async t=>{
  const {page,$,click,key,add,reload,saved}=await dashboard(t,1280,800,withWeather);
  let forecasts=0, fail=true;
  await page.route('https://geocoding-api.open-meteo.com/**',route=>route.fulfill({json:{results:[
    {name:'City abroad',country:'Test',latitude:35,longitude:140}
  ]}}));
  const times=Array.from({length:36},(_,i)=>'2026-03-'+(i<24?'28':'29')+'T'+String(i%24).padStart(2,'0')+':00');
  const weekly=Array.from({length:7},(_,i)=>new Date(Date.UTC(2026,2,28+i)).toISOString().slice(0,10));
  await page.route('https://api.open-meteo.com/**',route=>{
    forecasts++;
    return route.fulfill(fail?{status:502,body:'unavailable'}:{json:{
      latitude:35.15,longitude:140.2,timezone:'Asia/Tokyo',
      current:{time:'2026-03-28T09:45',temperature_2m:20,weather_code:1,wind_speed_10m:10,is_day:1},
      hourly:{time:times,temperature_2m:times.map((_,i)=>i),weather_code:times.map(()=>1),precipitation_probability:times.map(()=>null)},
      daily:{time:weekly,weather_code:weekly.map(()=>1),temperature_2m_min:weekly.map(()=>8),temperature_2m_max:weekly.map(()=>22)}
    }});
  });
  await click('.weather-setup');
  await $('dialog[open] input').fill('City abroad');
  await key('Enter');
  await click('.city-results button');
  await $('.retry-forecast').waitFor();
  fail=false;
  await click('.retry-forecast');
  await $('.weather-temp').waitFor();
  await add('weather-hourly');
  await add('weather-forecast');
  assert.equal(await $('.weather-view-hourly .hour-card span').textContent(),'9:00 am');
  assert.equal(await $('.weather-view-hourly .hour-card b').textContent(),'9°C');
  assert.equal(await page.locator('.weather-view-forecast .forecast-day').count(),7);
  await click('.weather-view-hourly [aria-label="Later hours"]');
  await page.waitForFunction(()=>document.querySelector('.hour-strip').scrollLeft>5);
  await click('#single-button-edit-btn');
  await click('.weather-view-summary .single-settings-handle');
  await $('[data-setting=temperatureUnit]').selectOption('f');
  await key('Escape');
  await click('#single-button-edit-btn');
  await reload();
  await $('.weather-view-summary .weather-temp').waitFor();
  assert.equal(await $('.weather-view-summary .weather-temp').textContent(),'68°F');
  assert.equal(forecasts,2);
  await click('.weather-view-summary .weather-temp');
  assert.equal(await $('#weather-panel .weather-temp').textContent(),'68°F');
  assert.equal(await $('#weather-panel .hour-card small').textContent(),'–');
  fail=true;
  await click('#refresh-weather');
  await page.waitForFunction(()=>document.querySelector('.weather-updated')?.textContent.includes('unavailable'));
  await click('#change-location');
  await click('.forget-weather');
  await $('.weather-setup').waitFor();
  assert.equal(await saved('weather_city'),null);
  await reload();
  await $('.weather-setup').waitFor();
  assert.equal(await page.locator('.weather-temp').count(),0);
  assert.equal(forecasts,3);
});

test('blocked storage keeps the dashboard usable and exports temporary edits without credentials',async t=>{
  const {page,$,click,reload,add}=await dashboard(t);
  await page.addInitScript(()=>Object.defineProperty(window,'localStorage',{get(){
    throw new DOMException('Simulated access denied','SecurityError');
  }}));
  await reload();
  assert.match(await $('#save-status').innerText(),/Temporary dashboard/);
  await add('notes');
  await $('.one-button-notes-editor').fill('Temporary text');
  await click('#edit-shortcut');
  await click('#browse-apps');
  await $('[name=address]').fill('test.invalid');
  await click('#shortcut-form .primary');
  await $('.apps-item[aria-label="test.invalid"]').waitFor();
  const request=page.waitForEvent('download');
  await click('[data-backup]');
  const snapshot=JSON.parse(await fs.readFile(await (await request).path(),'utf8'));
  assert.match(JSON.stringify(snapshot.modes.widgets.widgetSettings),/Temporary text/);
  assert.equal(snapshot.modes.widgets.apps.at(-1).name,'test.invalid');
  assert.ok(!await $('#fatal-error-overlay').isVisible());
});

test('legacy classic links and side sites migrate once and survive reload',async t=>{
  const {page,$,saved,reload}=await dashboard(t,1440,900,{
    dashboard_settings_global:{dashboardMode:'classic',searchEngine:'bing'},
    dashboard_apps_classic:[{id:'work',name:'My work',url:'https://example.com/me',icon:'uil-suitcase'}],
    dashboard_sites_classic:[{url:'http://192.168.1.5',name:'Printer'}],
    unrelated_key:'kept',
  });
  assert.equal(await page.locator('.apps-item').count(),2);
  assert.equal(await $('.apps-item[aria-label="Printer"]').getAttribute('href'),'http://192.168.1.5');
  assert.match(await $('#main-search').getAttribute('placeholder'),/Bing/);
  const migrated=await saved('apps_widgets');
  assert.equal(migrated[0].id,'work');
  await reload();
  assert.deepEqual(await saved('apps_widgets'),migrated);
  assert.equal(await page.evaluate(()=>localStorage.getItem('unrelated_key')),'"kept"');
});

test('old freeform saves keep personal widget slots when classic shortcuts also exist',async t=>{
  const app={id:'work',name:'Work',url:'https://example.com/',icon:'uil-link'};
  const place={x:40,y:500,w:4,h:3};
  const {page,$,saved,reload}=await dashboard(t,1440,900,{
    dashboard_settings_global:{dashboardMode:'widgets'},
    dashboard_apps_classic:[app],dashboard_apps_widgets:[app],
    dashboard_unified_migration_v7:123,
    dashboard_single_button_layout:{'widget-notes-2':place,work:{x:40,y:200,w:2,h:2}},
    dashboard_single_widget_settings:{'widget-notes-2':{text:'Previous project notes'},'widget-search':{removed:true}},
  });
  assert.deepEqual((await saved('single_button_layout'))['widget-notes-2'],place);
  assert.equal(await page.locator('#main-search').count(),0);
  await reload();
  assert.equal(await $('.one-button-notes-editor').innerText(),'Previous project notes');
  assert.deepEqual((await saved('single_button_layout'))['widget-notes-2'],place);
});

test('a quota error during migration leaves every original key intact',async t=>{
  const {page,$,reload}=await dashboard(t);
  const snapshot=await page.evaluate(()=>{
    for (const key of Object.keys(localStorage)) if (key.startsWith('dashboard_')) localStorage.removeItem(key);
    localStorage.setItem('dashboard_apps',JSON.stringify([{name:'Legacy',url:'https://example.com/',icon:'uil-link'}]));
    localStorage.setItem('unrelated','keep this');
    return {...localStorage};
  });
  await page.addInitScript(()=>{
    const store=Storage.prototype.setItem;
    Storage.prototype.setItem=function(key,value) {
      if (key==='dashboard_unified_migration_v9') throw new DOMException('Full','QuotaExceededError');
      store.call(this,key,value);
    };
  });
  await reload();
  assert.deepEqual(await page.evaluate(()=>({...localStorage})),snapshot);
  assert.match(await $('#save-status').innerText(),/Temporary dashboard/);
  assert.ok(await $('.apps-item[aria-label="Legacy"]').isVisible());
});

test('Simple apps is independent from Home, including additions, group filters and undo',async t=>{
  const ui=await dashboard(t);
  const {page,$,click,key,saved,reload,resize}=ui;
  const visible=()=>page.locator('.apps-item:visible').evaluateAll(items=>items.map(el=>el.getAttribute('aria-label')));
  const original=await visible();
  await createPage(ui,'Library','simple');
  for (const name of ['TikTok','Discord']) {
    await click('#shelf-add');
    await $('#filter-popular').fill(name);
    await click('#app-suggestions [aria-label="'+name+'"]');
    await click('#shortcut-form .primary');
    assert.ok((await visible()).includes(name));
  }
  const check=async()=>{
    await click('#page-previous');
    await $('body.changing-page').waitFor({state:'detached'});
    assert.deepEqual(await visible(),original);
    await $('#main-search').fill('Discord');
    assert.equal(await page.locator('.search-suggestions [data-id*="discord"]').count(),0);
    await key('Escape');
    await click('#page-next');
    await $('body.changing-page').waitFor({state:'detached'});
    assert.equal((await visible()).length,12);
  };
  await check();
  await reload();
  await check();
  const {assigned}=await saved('workspace_v1');
  assert.equal(Object.keys(assigned).length,12);
  await click('#single-button-edit-btn');
  await click('#single-button-delete-btn');
  await click('.apps-item[aria-label="YouTube"]:visible');
  assert.equal((await visible()).length,11);
  await click('#undo-delete');
  await click('#single-button-edit-btn');
  await check();
  await resize(390,740);
  await $('#app-filter').fill('Discord');
  assert.deepEqual(await visible(),['Discord']);
  await resize(1366,720);
  assert.deepEqual(await visible(),['Discord']);
  await key('Escape');
  assert.equal((await visible()).length,12);
});

test('touch editing keeps the board stationary while grip dragging and tapping settings',{skip:!useChromium && 'Uses the Chrome touch input protocol'},async t=>{
  const {page,$,saved,key}=await dashboard(t,390,844,automatic,{hasTouch:true,isMobile:true});
  const cdp=await page.context().newCDPSession(page);
  const swipe=async(x,y,toX,toY)=>{
    const send=async(type,x,y)=>cdp.send('Input.dispatchTouchEvent',{type,touchPoints:type==='touchEnd'?[]:[{x,y,id:1}]});
    await send('touchStart',x,y);
    for(let i=1;i<=12;i++) await send('touchMove',x+(toX-x)*i/12,y+(toY-y)*i/12);
    await send('touchEnd');
    await page.waitForTimeout(360);
  };
  await $('#single-button-edit-btn').tap();
  const grip=await $('.apps-item .tile-grip').boundingBox();
  const target=await page.locator('.apps-item').nth(1).boundingBox();
  await swipe(grip.x+grip.width/2,grip.y+grip.height/2,grip.x+grip.width/2+target.x-(await $('.apps-item').boundingBox()).x,grip.y+grip.height/2);
  const map=(await saved('workspace_v1')).views.home.desktop;
  assert.ok(map['app-1'].x>map['app-2'].x);
  await $('.apps-item .card-more').tap();
  await page.locator('#card-menu').getByRole('button',{name:'Settings',exact:true}).tap();
  await $('#widget-settings-modal.open').waitFor();
  await key('Escape');
  const app=await $('.apps-item').boundingBox();
  await swipe(app.x+app.width/2,app.y+app.height/2,app.x+app.width/2,app.y-208);
  assert.equal(await page.evaluate(()=>scrollY),0);
  const widget=$('.one-button-time-widget .tile-grip');
  const gripped=await widget.evaluate(el=>{
    const r=el.getBoundingClientRect();
    return document.elementFromPoint(r.x+r.width/2,r.y+r.height/2)?.closest('.tile-grip')===el;
  });
  assert.ok(gripped);
  await $('#single-button-add-btn').tap();
  await $('.widget-picker-item[data-widget-type=calculator]').tap();
  await $('.one-button-calculator-widget').waitFor();
});


test('restoring an old side rail retains personal cards and respects a removed search',async t=>{
  const {page,$,click,saved}=await dashboard(t);
  const layout = {'widget-notes-old':{x:9,y:255,w:3.5,h:2.25}};
  const backup = {version:2,modes:{widgets:{
    settings:{centerApps:false},apps:[{id:'work',name:'Work',url:'https://work.invalid/'}],
    sites:[{name:'Music',url:'https://music.invalid/'}],widgetLayout:layout,
    widgetSettings:{'widget-search':{removed:true},'widget-notes-old':{text:'Never lose this'},
      'widget-todo-2':{items:[{id:'a',text:'Important',done:false}]}}
  }}};
  await click('#settings-icon');
  await click('[data-settings-target=settings-backup-section]');
  await $('#import-settings-input').setInputFiles({name:'legacy.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify(backup))});
  await click('#restore-backup .primary');
  await page.waitForFunction(()=>document.querySelector('.one-button-notes-editor')?.innerText==='Never lose this');
  assert.equal(await page.locator('.apps-item').count(),2);
  assert.equal(await page.locator('#search').count(),0);
  assert.match(await $('.one-button-todo-widget').innerText(),/Important/);
  assert.deepEqual((await saved('single_button_layout'))['widget-notes-old'],layout['widget-notes-old']);
});

test('freeform keyboard controls, compact editing and conversion preserve existing placements',async t=>{
  const {page,$,click,key,resize,reload,add,saved}=await dashboard(t);
  await click('#single-button-edit-btn');
  const snapshot=async()=>(await saved('workspace_v1')).views.home.desktop;
  const original=await $('#time-widget').boundingBox();
  await $('#time-widget').focus();
  await key('Alt+ArrowRight');
  await key('Alt+Shift+ArrowRight');
  const after=await snapshot();
  const rect=await $('#time-widget').boundingBox();
  assert.ok(rect.x>original.x && rect.width>original.width);
  await click('#single-button-edit-btn');
  await resize(390,800);
  await click('#single-button-edit-btn');
  await $('body[data-board-size=desktop] #edit-tools').waitFor();
  await add('calculator');
  await click('#single-button-edit-btn');
  await resize(1440,900);
  await reload();
  const changed=await snapshot();
  for(const id of Object.keys(after)) assert.deepEqual(changed[id],after[id],id);
  assert.ok(await $('.one-button-calculator-widget').isVisible());
  const overlaps=await page.evaluate(()=>{
    const rects=[...document.querySelectorAll('.apps-item,.one-button-widget')].map(el=>el.getBoundingClientRect());
    return rects.some((a,i)=>rects.slice(i+1).some(b=>a.left<b.right-3&&a.right>b.left+3&&a.top<b.bottom-3&&a.bottom>b.top+3));
  });
  assert.equal(overlaps,false);
});

test('panel focus follows the keyboard and returns to each opener',async t=>{
  const {page,$,key,click}=await dashboard(t);
  for (const [opener,inside] of [['#settings-icon','#settings-search-input'],['#single-button-add-btn','#widget-picker-search'],
    ['.apps-item .single-settings-handle','#widget-settings-close-btn']]){
    if (opener==='#single-button-add-btn') {
      await $('#single-button-edit-btn').focus();
      await key('Enter');
      await $('#edit-tools #single-button-edit-btn:focus').waitFor();
    }
    await $(opener).focus();
    await key('Enter');
    await $(inside+':focus').waitFor();
    await key('Shift+Tab');
    assert.ok(await page.locator('.open [role=dialog] :focus,[role=dialog].open :focus').count());
    await key('Escape');
    await $(opener+':focus').waitFor();
  }
});


test('photo albums accept local files, select covers, undo removal and stay out of designs',async t=>{
  const {page,$,click,key,saved,add,reload,resize,external}=await dashboard(t,390,844);
  const files=['alpine','dunes'].map(name=>path.join(root,'assets',name+'.webp'));
  await add('image');
  await $('#widget-settings-image-file').setInputFiles(files);
  await $('.picture-thumb:nth-child(2)').waitFor();
  assert.ok(await $('[data-setting=carouselEnabled]').isChecked());
  await $('[data-setting=description]').fill('Holiday album');
  const prefs = async ()=>(await saved('single_widget_settings'))['widget-image'];
  const original=await prefs();
  assert.equal(original.imageUrls.split('\n').length,1);
  assert.ok(!original.imageUrls.includes(original.imageUrl));
  await click('.picture-thumb:nth-child(2) button');
  assert.equal((await prefs()).imageUrl,original.imageUrls);
  await click('.picture-remove');
  assert.equal(await page.locator('.picture-thumb').count(),1);
  await click('.picture-feedback button');
  assert.equal(await page.locator('.picture-thumb').count(),2);
  assert.equal((await prefs()).imageUrl,original.imageUrls);
  await $('#picture-link').fill('bad link');
  await key('Enter');
  assert.match(await $('.picture-feedback').innerText(),/full http/);
  await $('#widget-settings-image-file').setInputFiles(files[0]);
  await page.waitForFunction(()=>document.querySelector('.picture-feedback').textContent.includes('Already in'));
  assert.equal(await page.locator('.picture-thumb').count(),2);
  await key('Escape');
  await reload();
  const image=$('.one-button-image-preview');
  await page.waitForFunction(()=>document.querySelector('.one-button-image-preview').naturalWidth>0);
  assert.equal(await image.getAttribute('alt'),'Holiday album');
  assert.ok(await image.evaluate(el=>el.naturalWidth<=1920));
  await click('.picture-expand');
  await $('.one-button-image-widget.fullscreen').waitFor();
  await click('.picture-controls [aria-label="Pause slideshow"]');
  const first=await image.getAttribute('src');
  await key('ArrowRight');
  assert.ok(await image.getAttribute('src')!==first,'next photo should be visible');
  await key('ArrowLeft');
  assert.ok(await image.getAttribute('src')===first,'first photo should be visible');
  await key('Escape');
  await resize(1440,900);
  await add('text');
  await $('[data-setting=text]').fill('Private quote');
  await key('Escape');
  await click('#settings-icon');
  await click('[data-settings-target=settings-designs-section]');
  await $('#design-name-input').fill('Photo layout');
  await key('Enter');
  await $('.design-item').waitFor();
  const library=JSON.stringify(await saved('designs_v1'));
  assert.ok(!library.includes('Private quote')&&!library.includes('Holiday album')&&!library.includes(original.imageUrl));
  await click('[data-settings-target=settings-backup-section]');
  const backup=page.waitForEvent('download');
  await click('#export-settings-btn');
  const json=await fs.readFile(await (await backup).path(),'utf8');
  assert.ok(json.includes('Holiday album') && json.includes('Private quote') && json.includes(original.imageUrl));
  assert.deepEqual(external,[]);
});

test('a resized custom icon replaces the brand, survives a reload and has a removable preview',async t=>{
  const {page,$,click,key,reload,saved}=await dashboard(t);
  await click('#single-button-edit-btn');
  await click('.apps-item .single-settings-handle');
  await click('.shortcut-appearance summary');
  await $('[data-setting=iconSource]').selectOption('custom');
  await $('#widget-settings-icon-file').setInputFiles(path.join(root,'assets','alpine.webp'));
  await $('.icon-preview img').waitFor();
  await page.waitForFunction(()=>document.querySelector('.icon-preview img').naturalWidth>0);
  assert.ok(await $('.icon-preview img').evaluate(el=>el.naturalWidth<=320));
  assert.equal(await $('[data-setting=customIcon]').isVisible(),false);
  await key('Escape');
  await click('#single-button-edit-btn');
  await reload();
  assert.ok((await saved('single_widget_settings'))['app-1'].customIcon.startsWith('data:image/'));
  assert.equal(await $('.apps-item').getAttribute('data-brand'),null);
  await click('#single-button-edit-btn');
  await click('.apps-item .single-settings-handle');
  await click('.shortcut-appearance summary');
  await click('.icon-preview button');
  assert.equal((await saved('single_widget_settings'))['app-1'].customIcon,'');
  assert.ok(await $('[data-setting=customIcon]').isVisible());
});


test('due dates stay in sync between tasks, agenda, calendar search and the saved list',async t=>{
  const {page,$,click,key,saved,reload}=await dashboard(t,1366,768,withCalendar, {timezoneId:'America/Los_Angeles'});
  await page.clock.install({time:new Date('2027-01-31T22:20:00Z')});
  await reload();
  const addTask=async (name,date)=>{
    await $('.one-button-todo-input').fill(name);
    await click('.task-date');
    assert.equal(await $('dialog[open] [name=task]').inputValue(),name);
    if (date) await $('dialog[open] [name=due]').fill(date);
    await click('dialog[open] .primary');
  };
  await addTask('Update map');
  await addTask('Book hotel','2027-01-29');
  await addTask('Send itinerary','2027-02-01');
  await $('.one-button-todo-input').fill('Another task');
  await key('Enter');
  await click('.one-button-todo-widget .expand-widget');
  const filter=$('[aria-label="Show tasks"]');
  const order=$('[aria-label="Sort tasks"]');
  const visibleNames=()=>page.locator('.one-button-todo-text').allInnerTexts();
  await order.selectOption('date');
  assert.deepEqual(await visibleNames(),['Book hotel','Update map','Send itinerary','Another task']);
  await filter.selectOption('late');
  assert.deepEqual(await visibleNames(),['Book hotel']);
  await filter.selectOption('today');
  assert.deepEqual(await visibleNames(),['Update map']);
  await filter.selectOption('all');
  await order.selectOption('az');
  assert.equal((await visibleNames())[0],'Another task');
  await $('[aria-label="Find a task"]').fill('iti');
  assert.deepEqual(await visibleNames(),['Send itinerary']);
  await key('Escape');
  assert.equal((await visibleNames()).length,4);
  await click('.classic-calendar-launcher');
  await click('.calendar-mode-toggle');
  assert.equal(await page.locator('.calendar-task').count(),2);
  await click('.cal-next-btn');
  assert.equal(await page.locator('.calendar-task').count(),1);
  await click('.calendar-task input');
  assert.ok(await $('.calendar-task input').isChecked());
  assert.match(await $('.calendar-task .calendar-event-time').innerText(),/completed/i);
  await click('.calendar-search-toggle');
  await $('.calendar-search-input').fill('map');
  await click('[data-edit-task]');
  await $('dialog[open] [name=task]').fill('Update train map');
  await click('.task-presets button:nth-child(2)');
  await click('dialog[open] .primary');
  assert.match(await $('.calendar-task').innerText(),/Update train map/);
  await key('Escape');
  await reload();
  assert.equal((await saved('settings_widgets')).calendarEvents?.length||0,0);
  assert.equal(await page.locator('.one-button-todo-item.is-done').count(),1);
  await click('.one-button-todo-widget .expand-widget');
  await filter.selectOption('done');
  assert.deepEqual(await visibleNames(),['Send itinerary']);
  await key('Escape');
  await click('.classic-calendar-launcher');
  await click('.cal-next-btn');
  await click('[data-day="2027-02-01"]');
  assert.equal(await page.locator('.calendar-task').count(),2);
  await click('[data-edit-task]');
  await click('.task-presets button:last-child');
  await click('dialog[open] .primary');
  assert.equal(await page.locator('.calendar-task').count(),1);
  await key('Escape');
  assert.equal((await visibleNames()).length,4);
});

test('calendar supports keyboard month boundaries, multi-day events and local search',async t=>{
  const {page,$,click,key,saved,reload}=await dashboard(t,390,844,withCalendar, {timezoneId:'America/New_York'});
  await page.clock.install({time:new Date('2027-01-31T20:20:00Z')});
  await reload();
  await click('.classic-calendar-launcher');
  await $('.calendar-day.today').focus();
  const focusedDay=()=>page.evaluate(()=>document.activeElement.dataset.day);
  await key('PageDown');
  assert.equal(await focusedDay(),'2027-02-28');
  await key('Home');
  assert.equal(await focusedDay(),'2027-02-22');
  await key('End');
  await key('ArrowRight');
  assert.equal(await focusedDay(),'2027-03-01');
  await key('ArrowLeft');
  assert.equal(await focusedDay(),'2027-02-28');
  await key('Enter');
  await click('.calendar-content [data-local-event]');
  await $('[name=summary]').fill('Long weekend');
  assert.equal(await $('[name=date]').inputValue(),'2027-02-28');
  await $('[name=until]').fill('2027-03-02');
  await click('.event-more summary');
  await $('[name=location]').fill('Munich');
  await $('textarea[name=description]').fill('Return the bikes by 3pm.');
  await click('dialog[open] .primary');
  assert.match(await $('.calendar-event-item').innerText(),/Munich/);
  const [entry]=(await saved('settings_widgets')).calendarEvents;
  assert.deepEqual(entry.end,{date:'2027-03-03'});
  await click('.cal-month-btn');
  await click('.cal-next-btn');
  assert.equal(await page.locator('[data-day].has-events').count(),2);
  await click('[data-day="2027-03-02"]');
  await click('.event-edit');
  assert.equal(await $('[name=until]').inputValue(),'2027-03-02');
  await key('Escape');
  await click('.calendar-search-toggle');
  await $('.calendar-search-input').fill('bikes');
  assert.equal(await $('.calendar-event-title').innerText(),'Long weekend');
  await click('.cal-month-btn');
  await click('.cal-next-btn');
  await click('.widget-actions [data-local-event]');
  assert.equal(await $('[name=date]').inputValue(),'2027-04-01');
});

test('a new day updates task labels, overdue state and the calendar across the year boundary',async t=>{
  const {page,$,click,reload}=await dashboard(t,1440,900,withCalendar, {timezoneId:'Europe/London'});
  await page.clock.install({time:new Date('2026-12-31T23:59:45Z')});
  await reload();
  await $('.one-button-todo-input').fill('Decide on resolutions');
  await click('.task-date');
  await click('dialog[open] .primary');
  assert.equal(await $('.task-copy time').innerText(),'Today');
  await click('.classic-calendar-launcher');
  assert.equal(await $('.calendar-day.today').getAttribute('data-day'),'2026-12-31');
  await page.clock.fastForward(24000);
  await $('.task-copy .due-late').waitFor();
  assert.equal(await $('.calendar-day.today').getAttribute('data-day'),'2027-01-01');
  assert.match(await $('.task-copy time').innerText(),/31 Dec 2026/);
});

test('starter controls and populated widgets fit short screens, small phones and six-week months',async t=>{
  const {page,$,click,add,resize,reload}=await dashboard(t,1440,900,populated);
  await page.clock.install({time:new Date('2027-01-31T18:20:00Z')});
  await reload();
  for (const [width,height] of [[1920,768],[1920,900],[1920,1080],[1536,864],[1440,900],[1440,820],[1366,768],[1366,660],[1280,720],[1024,768],[970,740],[2560,1080],[1280,960],[1280,1024]]) {
    await resize(width,height);
    const controls=await page.evaluate(()=>[...document.querySelectorAll('.one-button-todo-form,.one-button-notes-editor,.weather-setup,.one-button-todo-widget,.one-button-notes-widget,.one-button-weather-widget')].filter(el=>el.offsetWidth && el.getBoundingClientRect().bottom>innerHeight+1).map(el=>el.className));
    assert.deepEqual(controls,[],width+'x'+height+' starter is clipped');
  }
  await $('.one-button-todo-input').fill('This is a very long task that wraps onto more than one line when shown on a narrow screen');
  await click('.task-date');
  await click('dialog[open] .primary');
  for (const type of ['calendar','ai','timer','countdown','alarm','calculator','analog','weather-hourly','weather-forecast']) await add(type);
  await revealCard(page,$('.one-button-calendar-widget'));
  if (await $('.one-button-calendar-widget .mini-widget-open').isVisible()) await click('.one-button-calendar-widget .mini-widget-open');
  for (let i=0;i<4;i++) await click('.cal-next-btn:visible');
  assert.equal(await $('.calendar-grid').evaluate(el=>el.style.getPropertyValue('--weeks')),'6');
  if (await $('.one-button-calendar-widget.fullscreen').isVisible()) await page.keyboard.press('Escape');
  for (const [w,h] of [[1366,660],[1024,768],[970,740],[390,844],[320,640],[1440,900]]) {
    await resize(w,h);
    const problems=await page.evaluate(clippedParts,{selector:'.one-button-widget,.calendar-grid,.calendar-container,.time-actions,.time-presets,.time-readout,.one-button-countdown-picker,.one-button-calculator-keys,.widget-header,.one-button-todo-form'});
    assert.deepEqual(problems,[],w+'x'+h+' '+JSON.stringify(problems));
  }
});


test('Simple apps keeps groups, links and search separate from other pages',async t=>{
  const ui=await dashboard(t,390,844);
  const {page,click,$,key,saved,reload}=ui;
  await createPage(ui,'My apps','simple');
  await click('#shelf-add');
  await click('#browse-apps');
  await $('[name=address]').fill('github.com/settings');
  if (!await $('#shortcut-form .shortcut-extra').evaluate(el=>el.open)) await click('#shortcut-form .shortcut-extra summary');
  await $('[name=group]').fill('  My   work  ');
  await click('#shortcut-form .primary');
  await click('#app-groups button:nth-child(2)');
  assert.equal(await page.locator('.apps-item:visible').count(),1);
  assert.equal(await $('.apps-item:visible').getAttribute('aria-label'),'GitHub');
  await click('#shelf-add');
  await click('#browse-apps');
  assert.equal(await $('[name=group]').inputValue(),'My work');
  await $('[name=address]').fill('https://example.net/plans');
  if (!await $('#shortcut-form .shortcut-extra').evaluate(el=>el.open)) await click('#shortcut-form .shortcut-extra summary');
  await $('[name=label]').fill('Plans');
  await click('#shortcut-form .primary');
  assert.equal(await page.locator('.apps-item:visible').count(),2);
  assert.equal((await saved('apps_widgets')).at(-1).group,'My work');
  await $('#app-filter').fill('Gmail');
  assert.equal(await page.locator('.apps-item:visible').count(),0);
  await key('Escape');
  assert.equal(await page.locator('.apps-item:visible').count(),2);
  await key('Escape');
  assert.ok(await page.locator('.apps-item:visible').count()>2);
  await click('#single-button-edit-btn');
  const plans=$('.apps-item[aria-label="Plans"]');
  await revealCard(page,plans);
  await cardSettings(plans,page);
  await click('.shortcut-options summary');
  await $('[data-app-setting=group]').fill('Holiday');
  await key('Tab');
  await key('Escape');
  await click('#single-button-edit-btn');
  assert.equal(await plans.getAttribute('target'),'_blank');
  await click('#settings-icon');
  await click('[data-settings-target=settings-apps-section]');
  await click('#open-new-tab');
  await key('Escape');
  await reload();
  assert.equal(await plans.getAttribute('target'),'_self');
  await click('#app-groups [data-key=holiday]');
  assert.equal(await $('.apps-item:visible').getAttribute('aria-label'),'Plans');
  assert.equal(await page.locator('.apps-item:visible').count(),1);
  await click('#page-previous');
  await $('#main-search').fill('Plans');
  assert.equal(await page.locator('.autocomplete-item.local-result').count(),0);
  await key('Escape');
  await click('#page-next');
  await $('#app-filter').fill('Plans');
  await page.route('https://example.net/plans',r=>r.fulfill({contentType:'text/html',body:'<h1>Travel plans</h1>'}));
  await plans.click();
  await page.waitForURL('https://example.net/plans');
  assert.equal(await $('h1').textContent(),'Travel plans');
});

test('reviewing bookmarks is inert, skips duplicates, supports filtering and round-trips browser folders',async t=>{
  const {page,$,saved,click,key,reload,external,resize}=await dashboard(t,1366,768);
  const html=`<!DOCTYPE NETSCAPE-Bookmark-file-1><TITLE>Bookmarks</TITLE><DL><p>
    <DT><H3>Film &amp; TV</H3><DL><p>
      <DT><A HREF="https://www.netflix.com/">Netflix</A>
      <DT><A HREF="https://www.netflix.com">Duplicate</A>
      <DT><A HREF="https://www.youtube.com/">Already present</A>
      <DT><A HREF="https://example.net/one?p=1&amp;q=4">Clips &amp; trailers</A>
      <DT><A HREF="https://user:pass@example.net/">Credentials</A>
      <DT><A HREF="file:///test.html">File</A>
    </DL><p><DT><H3>Work</H3><DL><p>
      <DT><A HREF="https://github.com/">GitHub</A>
    </DL><p>
    <DT><A HREF="https://example.org/">Unsorted</A>
    <script>window.importRan=true</script><img src="https://example.invalid/ignored.png">
  </DL>`;
  const choose=async text=>{
    await $('#bookmark-input').setInputFiles({name:'Saved Links.html',mimeType:'text/html',buffer:Buffer.from(text)});
    await $('#bookmark-review[open]').waitFor();
  };
  await click('#settings-icon');
  await click('[data-settings-target=settings-apps-section]');
  await choose(html);
  assert.match(await $('.bookmark-source').innerText(),/4 available · 2 already listed · 2 unsupported/);
  assert.ok(!await page.evaluate(()=>window.importRan));
  assert.ok(!external.some(url=>url.includes('example.invalid')));
  await key('Escape');
  assert.equal((await saved('apps_widgets')).length,5);
  await resize(320,640);
  await choose(html);
  assert.equal(await $('#bookmark-review').evaluate(el=>el.scrollWidth-el.clientWidth),0);
  await $('#bookmark-review input[type=search]').fill('unsorted');
  await click('.bookmark-all input');
  assert.match(await $('.bookmark-all').innerText(),/3 selected/);
  await click('#bookmark-review .primary');
  await $('#bookmark-review').waitFor({state:'hidden'});
  await reload();
  const current=await saved('apps_widgets');
  assert.equal(current.length,8);
  assert.equal(current.at(-1).group,'Work');
  assert.equal(current.at(-2).url,'https://example.net/one?p=1&q=4');
  assert.equal(current.at(-2).group,'Film & TV');
  await click('#settings-icon');
  await click('[data-settings-target=settings-apps-section]');
  const request=page.waitForEvent('download');
  await click('#export-bookmarks');
  const exported=await fs.readFile(await (await request).path(),'utf8');
  assert.match(exported,/Film &amp; TV/);
  assert.match(exported,/Clips &amp; trailers/);
  assert.doesNotMatch(exported,/Unsorted|Credentials|ignored\.png|importRan/);
  await choose(exported);
  assert.equal(await $('#bookmark-review .primary').isDisabled(),true);
  assert.match(await $('.bookmark-source').innerText(),/0 available · 8 already listed/);
});

test('an upgraded starter can opt into missing cards without changing other preferences or duplicating slots',async t=>{
  const {page,$,saved,click,reload}=await dashboard(t);
  await page.evaluate(()=>{
    const layout=JSON.parse(localStorage.getItem('dashboard_single_button_layout'));
    delete layout['widget-todo'];
    delete layout['widget-notes'];
    const prefs=JSON.parse(localStorage.getItem('dashboard_single_widget_settings'));
    prefs['widget-time'].showSeconds=true;
    localStorage.setItem('dashboard_single_button_layout',JSON.stringify(layout));
    localStorage.setItem('dashboard_single_widget_settings',JSON.stringify(prefs));
    localStorage.setItem('dashboard_settings_global',JSON.stringify({dashboardMode:'widgets',timeFormat:'24'}));
  });
  await reload();
  const before=await saved('single_button_layout');
  const links=await saved('apps_widgets');
  await click('#settings-icon');
  await click('[data-settings-target=settings-designs-section]');
  assert.equal(await page.locator('#add-starter button').count(),4);
  await click('#add-starter button:last-child');
  await reload();
  const after=await saved('single_button_layout');
  for (const [id,box] of Object.entries(before)) assert.deepEqual(after[id],box);
  assert.equal(Object.keys(after).length,Object.keys(before).length+3);
  assert.ok(after['widget-weather']);
  assert.deepEqual(await saved('apps_widgets'),links);
  assert.equal(await page.locator('.one-button-todo-widget').count(),1);
  assert.equal(await page.locator('.one-button-notes-widget').count(),1);
  assert.equal((await saved('single_widget_settings'))['widget-time'].showSeconds,true);
  assert.equal((await saved('settings_global')).timeFormat,'24');
  await click('#settings-icon');
  assert.equal(await $('#add-starter').isVisible(),false);
});


test('large note histories only render on demand, search the body and undo deletes',async t=>{
  const {page,$,click,key,saved,reload}=await dashboard(t,360,780,taskCards);
  await page.evaluate(()=>{
    const data=JSON.parse(localStorage.dashboard_single_widget_settings);
    data['widget-notes']={activeNoteId:'n0',notes:Array.from({length:350},(_,i)=>({
      id:'n'+i,title:'Day trip '+i,text:i===48?'Weekend in Copenhagen':'Check train times',
      updatedAt:new Date(2026,11,28-i).toISOString()
    }))};
    localStorage.dashboard_single_widget_settings=JSON.stringify(data);
  });
  await reload();
  await openPreview(page,'notes');
  await $('.one-button-notes-editor').pressSequentially('Museum day');
  assert.equal(await page.locator('.history-row').count(),0);
  await click('.one-button-notes-history-btn');
  const query=$('.history-browser[open] input');
  assert.equal(await page.locator('.history-row').count(),350);
  await query.fill('copenhagen');
  assert.equal(await page.locator('.history-row').count(),1);
  await click('.history-delete');
  assert.equal((await saved('single_widget_settings'))['widget-notes'].notes.length,349);
  await click('.history-undo button');
  assert.equal((await saved('single_widget_settings'))['widget-notes'].notes.length,350);
  await query.press('Enter');
  assert.equal(await $('.one-button-notes-editor').innerText(),'Weekend in Copenhagen');
  assert.equal(await page.locator('.history-row').count(),0);
  await reload();
  assert.equal(await $('.one-button-notes-editor').innerText(),'Weekend in Copenhagen');
  await openPreview(page,'notes');
  await click('.one-button-notes-history-btn');
  await key('Escape');
  await $('.history-row').waitFor({state:'detached'});
});

test('chat history, rename, undo and image preview keep the expanded conversation open',async t=>{
  const {page,$,click,key,saved,reload}=await dashboard(t,360,780,withAi);
  await page.evaluate(()=>{
    const data=JSON.parse(localStorage.dashboard_single_widget_settings);
    data['widget-ai']={activeConversationId:'x',conversations:[
      {id:'x',title:'Weekend plans',messages:[{role:'user',content:'Things to do'},{role:'assistant',content:'A walk along the waterfront\n\n![Landscape](./assets/alpine.webp)'}]},
      {id:'y',title:'New project',messages:[{role:'user',content:'Planning a trip'}]}
    ]};
    localStorage.dashboard_single_widget_settings=JSON.stringify(data);
  });
  await reload();
  const chats=async ()=>(await saved('single_widget_settings'))['widget-ai'].conversations;
  await click('.classic-ai-launcher');
  await click('.one-button-ai-history-btn');
  await $('.history-browser[open] input').fill('waterfront');
  assert.equal(await page.locator('.history-row').count(),1);
  await click('.history-rename');
  await $('dialog[aria-label="Rename chat"] input').fill('Walks');
  await key('Enter');
  await $('.history-row strong:text("Walks")').waitFor();
  await click('.history-delete');
  assert.equal((await chats()).length,1);
  await click('.history-undo button');
  assert.equal((await chats()).length,2);
  await key('Escape');
  await $('.history-browser[open]').waitFor({state:'detached'});
  await click('.one-button-ai-image-fullscreen');
  await click('.one-button-ai-lightbox-zoom-in');
  assert.equal(await $('.one-button-ai-lightbox-zoom-reset').innerText(),'150%');
  await key('Escape');
  await $('.one-button-ai-image-lightbox').waitFor({state:'detached'});
  assert.equal(await $('.fullscreen').isVisible(),true);
  await click('.one-button-ai-clear-btn');
  assert.equal((await chats()).find(chat=>chat.id==='x').messages.length,0);
  await click('#dashboard-notice button');
  const restored=(await chats()).find(chat=>chat.id==='x');
  assert.equal(restored.title,'Walks');
  assert.equal(restored.messages.length,2);
  await key('Escape');
  await $('.fullscreen').waitFor({state:'detached'});
  await reload();
  assert.equal((await chats()).find(chat=>chat.id==='x').title,'Walks');
});

test('tiny freeform cards expand to the full tools without moving other tiles',async t=>{
  const {page,$,click,key,reload,saved}=await dashboard(t,1366,768);
  await page.evaluate(()=>{
    localStorage.dashboard_settings_widgets=JSON.stringify({homeLayout:'free'});
    delete localStorage.dashboard_classic_responsive_layout;
  });
  await page.evaluate(()=>{
    const layout={};
    for (const [k,type] of ['time','date','search','weather','notes','todo','calendar','ai','analog','image','text'].entries()) {
      layout['widget-'+type]={x:k*101,y:22,w:1,h:1};
    }
    localStorage.dashboard_single_button_layout=JSON.stringify(layout);
    localStorage.dashboard_apps_widgets='[]';
  });
  await reload();
  const before=await saved('single_button_layout');
  for (const type of ['todo','notes','calendar','ai']) {
    const card='[data-id=widget-'+type+']';
    await revealCard(page,$(card));
    const size=await $(card).boundingBox();
    const scale=await $(card).evaluate(el=>Number(getComputedStyle(el).scale));
    assert.ok(scale>0 && scale<=1);
    assert.ok(size.width/scale>=190-.1 && size.height/scale>=140-.1);
    await click(card+' :is(.mini-widget-open,.expand-widget,.calendar-fullscreen-btn,.one-button-ai-fullscreen-btn):visible');
    assert.ok((await $(card+'.fullscreen').boundingBox()).width>400);
    await key('Escape');
    await $('.fullscreen').waitFor({state:'detached'});
  }
  assert.deepEqual(await saved('single_button_layout'),before);
});

test('recovery salvages partial lists without touching the original until confirmed',async t=>{
  const {page,$,key,click,saved,reload}=await dashboard(t,360,780,taskCards);
  const damaged=await page.evaluate(()=>{
    const prefs=JSON.parse(localStorage.dashboard_single_widget_settings);
    prefs['widget-notes']={notes:[null,{id:'ok',text:'A readable note'}]};
    prefs['widget-todo']={items:[null,'A plain task',{id:'a',text:'Pack boots'},{id:'a',text:'Pick up keys'}]};
    localStorage.dashboard_single_widget_settings=JSON.stringify(prefs);
    localStorage.dashboard_settings_widgets='{"missing end":';
    localStorage.other_app='untouched';
    return {...localStorage};
  });
  await reload();
  assert.match(await $('#save-status').innerText(),/Recovery preview/);
  assert.ok(!await $('#fatal-error-overlay').isVisible());
  assert.equal(await $('.one-button-notes-editor').innerText(),'A readable note');
  assert.equal(await page.locator('.one-button-todo-item').count(),3);
  await openPreview(page,'todo');
  await $('.one-button-todo-input').fill('A new task');
  await key('Enter');
  await key('Escape');
  const request=page.waitForEvent('download');
  await click('[data-backup]');
  const snapshot=JSON.parse(await fs.readFile(await (await request).path(),'utf8'));
  const data=snapshot.modes.widgets.widgetSettings;
  assert.equal(data['widget-notes'].notes.length,1);
  assert.equal(data['widget-todo'].items.length,4);
  await click('[data-save]');
  await key('Escape');
  assert.deepEqual(await page.evaluate(()=>({...localStorage})),damaged);
  await click('[data-save]');
  await Promise.all([page.waitForEvent('domcontentloaded'),click('.confirm-action .primary')]);
  await $('.one-button-todo-item').waitFor();
  assert.ok(!await $('#save-status').isVisible());
  assert.equal(await page.evaluate(()=>localStorage.other_app),'untouched');
  const tasks=(await saved('single_widget_settings'))['widget-todo'].items;
  assert.equal(new Set(tasks.map(item=>item.id)).size,4);
  assert.equal(tasks[3].text,'A new task');
  assert.equal(await $('.one-button-notes-editor').innerText(),'A readable note');
});

test('recovery rolls back a failed save and checks for changes from a second tab',async t=>{
  const {page,$,click,reload}=await dashboard(t);
  const original=await page.evaluate(()=>{
    localStorage.dashboard_settings_widgets='damaged';
    localStorage.dashboard_single_button_layout='bad layout';
    return {...localStorage};
  });
  await reload();
  await page.evaluate(()=>{
    const write=Storage.prototype.setItem;
    Storage.prototype.setItem=function(key,value){
      if (key==='dashboard_single_button_layout') {
        Storage.prototype.setItem=write;
        throw new DOMException('Full','QuotaExceededError');
      }
      return write.call(this,key,value);
    };
  });
  await click('[data-save]');
  await click('.confirm-action .primary');
  await $('#save-status span:text("Could not save")').waitFor();
  assert.deepEqual(await page.evaluate(()=>({...localStorage})),original);
  const second=await page.context().newPage();
  await second.goto(origin);
  const newer=await second.evaluate(()=>{
    localStorage.dashboard_settings_widgets='{"homeLayout":"auto"}';
    return {...localStorage};
  });
  await click('[data-save]');
  await click('.confirm-action .primary');
  await $('#save-status span:text("Another tab")').waitFor();
  assert.deepEqual(await page.evaluate(()=>({...localStorage})),newer);
  assert.ok(await $('[data-backup]').isVisible());
});

test('carousel pages support direct links, reload and browser Back without exposing filters',async t=>{
  const ui=await dashboard(t,1440,900,taskCards);
  const {page,$,click,reload}=ui;
  await page.goto(origin+'?mode=fixture&view=apps#hello');
  await createPage(ui,'Library','simple');
  const library=page.url();
  assert.match(library,/mode=fixture&page=page-[^#]+#hello/);
  await $('#app-filter').fill('private filter');
  await click('#page-previous');
  assert.equal(page.url(),origin+'?mode=fixture#hello');
  await reload();
  assert.ok(await $('.one-button-notes-editor').isVisible());
  await click('.one-button-notes-actions .expand-widget');
  await $('.one-button-notes-editor').fill('Remember me');
  await page.goBack();
  await $('#app-filter').waitFor();
  assert.equal(page.url(),library);
  assert.equal(await $('#app-filter').inputValue(),'');
  await page.goForward();
  await $('.one-button-notes-editor').waitFor();
  assert.equal(await $('.one-button-notes-editor').innerText(),'Remember me');
  await click('#page-next');
  assert.equal(page.url(),library);
  await reload();
  assert.ok(await $('#app-filter').isVisible());
  assert.equal(await $('#app-filter').inputValue(),'');
});

test('Google Calendar paginates, searches, signs out across tabs and handles expired access',async t=>{
  const {page,$,click,key,reload,external}=await dashboard(t,1440,900,withCalendar);
  const account={name:'Test account',email:'fixture@example.com',picture:'./assets/google-icon.svg'};
  const calls=[];
  let expired=false;
  await page.context().route('https://www.googleapis.com/oauth2/v3/userinfo',route=>route.fulfill({json:account}));
  await page.context().route('https://www.googleapis.com/calendar/v3/calendars/primary/events?*',route=>{
    const request=route.request();
    const params=new URL(request.url()).searchParams;
    calls.push({query:Object.fromEntries(params),authorization:request.headers().authorization});
    if (expired) return route.fulfill({status:401,json:{error:{code:401}}});
    const start=new Date(params.get('timeMin'));
    start.setHours(start.getHours()+12);
    const event={id:'remote',summary:params.get('q')?'Result for '+params.get('q'):'Read-only appointment',
      start:{dateTime:start.toISOString()},end:{dateTime:new Date(Number(start)+1800000).toISOString()}};
    return route.fulfill({json:params.get('pageToken')?{items:[event]}:{items:[],nextPageToken:'page 2'}});
  });
  const connect=()=>page.evaluate(()=>{
    localStorage.google_access_token='calendar-test';
    localStorage.google_token_expiry=String(Date.now()+3600000);
  });
  await connect();
  await reload();
  await page.waitForFunction(()=>document.querySelector('#user-profile-pic').title==='Test account');
  await click('.classic-calendar-launcher');
  await click('.calendar-mode-toggle');
  await $('.calendar-event-title:text("Read-only appointment")').waitFor();
  assert.ok(await $('.external-event').isVisible());
  assert.ok(!await $('.calendar-event-item .event-edit').isVisible());
  await click('.calendar-search-toggle');
  await $('.calendar-search-input').fill('A & B');
  await $('.calendar-event-title:text("Result for A & B")').waitFor();
  assert.equal(calls.at(-1).query.pageToken,'page 2');
  assert.equal(calls.at(-1).query.q,'A & B');
  assert.ok(calls.every(call=>call.authorization==='Bearer calendar-test' && !call.query.key));
  const second=await page.context().newPage();
  await second.goto(origin);
  await second.locator('#user-profile-pic').click();
  await second.locator('#cloud-auth-btn:text("Sign Out")').click();
  await page.waitForFunction(()=>document.querySelector('#user-profile-pic').title==='Account and backup');
  assert.ok(!await $('.calendar-event-item').isVisible());
  assert.ok(!await $('.calendar-search-input').isVisible());
  await key('Escape');
  expired=true;
  await connect();
  await reload();
  await click('.classic-calendar-launcher');
  await page.waitForFunction(()=>!localStorage.google_access_token);
  await key('Escape');
  await click('#user-profile-pic');
  assert.ok(calls.length>=5,'A Google request actually reached the expired-session path');
  await $('#cloud-auth-btn:text("Reconnect")').waitFor();
  assert.ok(!await $('#cloud-sync-btn').isVisible());
  assert.ok(!external.some(url=>url.includes('apis.google.com/js/')||url.includes('/gsi/')));
});

test('Google sign-in supports a temporary session when the token cannot be saved',async t=>{
  const {page,$,click}=await dashboard(t);
  await page.route('https://accounts.google.com/gsi/client',route=>route.fulfill({contentType:'text/javascript',body:`
    window.google={accounts:{oauth2:{initTokenClient:({callback})=>({requestAccessToken(){callback({access_token:'session-only',expires_in:3600})}}),revoke(){}}}};
  `}));
  await page.route('https://www.googleapis.com/oauth2/v3/userinfo',route=>route.fulfill({json:{name:'Test account'}}));
  await page.evaluate(()=>{
    const original=Storage.prototype.setItem;
    Storage.prototype.setItem=function(key,value) {
      if (key==='google_token_expiry') throw new DOMException('Full','QuotaExceededError');
      return original.call(this,key,value);
    };
  });
  await click('#user-profile-pic');
  await click('#cloud-auth-btn');
  await $('#cloud-status-text:text("this tab only")').waitFor();
  assert.match(await $('#cloud-auth-btn').innerText(),/Sign Out/);
  assert.ok(await page.evaluate(()=>!localStorage.google_access_token && !localStorage.google_user_info));
  await click('#cloud-auth-btn');
  assert.ok(!await $('#cloud-upload-btn').isVisible());
});

test('shortcut preview follows individual artwork choices and keeps large labels inside narrow tiles',async t=>{
  const {page,$,click,key,saved,resize,reload}=await dashboard(t,1440,900,{}, {hasTouch:true});
  await click('#single-button-edit-btn');
  await click('#apps-loop .apps-item .single-settings-handle');
  await $('#shortcut-preview [data-brand=youtube]').waitFor();
  await click('.shortcut-appearance summary');
  const source=$('[data-setting=iconSource]');
  assert.ok(!await $('[data-setting=labelText]').isVisible());
  await source.selectOption('standard');
  await $('[data-setting=labelText]').fill('This is deliberately a long title');
  await $('[data-setting=labelBubble]').selectOption('on');
  await $('[data-setting=labelVisibility]').selectOption('hover');
  await source.selectOption('text');
  await $('[data-setting=iconText]').fill('TV');
  for (const field of ['labelSize','iconScale']) {
    await $('[data-setting='+field+']').evaluate(input=>{
      input.value=input.max;
      input.dispatchEvent(new Event('input',{bubbles:true}));
    });
  }
  await resize(320,630);
  await $('[data-setting=transparency]').scrollIntoViewIfNeeded();
  assert.ok(await $('#shortcut-preview').evaluate(el=>el.getBoundingClientRect().top>0));
  assert.equal(await $('#shortcut-preview .apps-text-icon').textContent(),'TV');
  assert.equal(await $('#shortcut-preview .apps-text span').innerText(),'This is deliberately a long title');
  await key('Escape');
  await click('#single-button-edit-btn');
  await reload();
  assert.equal((await saved('single_widget_settings'))['app-1'].iconSource,'text');
  assert.equal(await page.locator('#apps-loop [data-brand]').count(),4);
  assert.equal(await $('#apps-loop .apps-text-icon').innerText(),'TV');
  for (const [width,height] of [[320,680],[360,720],[770,680],[1101,760],[1440,900]]) {
    await resize(width,height);
    const result=await $('#apps-loop [data-id=app-1]').evaluate(el=>{
      const frame=el.getBoundingClientRect(),icon=el.querySelector('.apps-text-icon').getBoundingClientRect();
      const label=el.querySelector('.apps-text'),text=label.getBoundingClientRect();
      return {top:icon.top-frame.top,bottom:frame.bottom-text.bottom,gap:text.top-icon.bottom,
        opacity:getComputedStyle(label).opacity,hover:matchMedia('(hover:none)').matches};
    });
    if (result.hover) assert.equal(result.opacity,'1');
    assert.ok(result.top>=2 && result.bottom>=2 && result.gap>=2,width+': '+JSON.stringify(result));
  }
});

test('delayed startup and a slow Settings load preserve the initiating control',async t=>{
  const {page,$,key,reload}=await dashboard(t);
  await page.addInitScript(()=>{
    // Simulate opening a page in an inactive window before the first frame.
    const raf=window.requestAnimationFrame;
    const queued=[];
    window.requestAnimationFrame=fn=>queued.push(fn);
    window.resumeFrames=()=>{
      window.requestAnimationFrame=raf;
      for (const fn of queued) raf(fn);
    };
  });
  await page.route('**/chunks/settings-*.js',async route=>{
    await new Promise(resolve=>setTimeout(resolve,180));
    await route.continue();
  });
  await reload();
  await $('#settings-icon').focus();
  await key('Enter');
  await page.evaluate(()=>window.resumeFrames());
  await $('#settings-search-input:focus').waitFor();
  await key('Escape');
  await $('#settings-icon:focus').waitFor();
});

test('Home search disambiguates names, opens local tools and requires intentional selection',async t=>{
  const {page,$,key,external,reload}=await dashboard(t,360,740,taskCards);
  await page.evaluate(()=>{
    const apps=JSON.parse(localStorage.dashboard_apps_widgets);
    for(const id of ['home','work']) apps.push({id,name:'Notebook',url:'https://example.com/'+id+'?private=1',icon:'initials'});
    localStorage.dashboard_apps_widgets=JSON.stringify(apps);
  });
  await reload();
  const query=$('#main-search');
  await query.fill('no');
  const list=$('#autocomplete-results');
  const bar=await $('#search').boundingBox();
  assert.ok(Math.abs((await list.boundingBox()).width-bar.width)<4);
  assert.deepEqual(await page.locator('.local-result').evaluateAll(els=>els.map(el=>el.dataset.detail)),['example.com/home','example.com/work']);
  await key('ArrowUp');
  assert.equal(await query.inputValue(),'Notes');
  await key('Enter');
  await $('.one-button-notes-widget.fullscreen').waitFor();
  await $('.one-button-notes-editor').fill('Distinctive private phrase');
  await key('Escape');
  assert.ok(await $('#main-search:focus').count());
  await query.fill('Distinctive private');
  assert.ok(!await list.isVisible());
  for (const [text,selector] of [['calendar','.fullscreen .calendar-content'],['add sh','#shortcut-dialog'],['settings','#settings-panel.open']]) {
    await query.fill(text);
    await key('ArrowDown');
    await key('Enter');
    await $(selector).waitFor();
    await key('Escape');
  }
  await query.fill('notebook');
  await $('.local-result').hover();
  assert.deepEqual(external,[]);
  const navigation=page.context().waitForEvent('request',{predicate:r=>r.isNavigationRequest(),timeout:3000});
  await key('Enter');
  const destination=new URL((await navigation).url());
  assert.equal(destination.searchParams.get('q'),'notebook');
  assert.notEqual(destination.hostname,'example.com');
});

test('dark accents stay legible and upgraded starter labels follow global settings without changing custom tiles', async t=>{
  const {page,$,click,key,saved,reload}=await dashboard(t);
  await page.evaluate(()=>{
    const prefs=JSON.parse(localStorage.dashboard_single_widget_settings);
    const starter={classicStyle:true,iconScale:.82,labelBubble:'off',labelSizeMode:'custom',labelSize:1.05,showBorder:true,transparency:.65};
    prefs['app-1']=starter;
    prefs['app-2']={...starter,iconSource:'default',labelText:'Community'};
    localStorage.dashboard_single_widget_settings=JSON.stringify(prefs);
  });
  await reload();
  const prefs=await saved('single_widget_settings');
  assert.equal(prefs['app-1'].labelSizeMode,undefined);
  assert.equal(prefs['app-2'].labelSizeMode,'custom');
  const settings=part=>click('[data-settings-target="settings-'+part+'-section"]');
  await click('#settings-icon');
  await settings('accent');
  await $('#color-options input').fill('#030110');
  await settings('designs');
  const button=await $('#design-save-btn').evaluate(el=>[getComputedStyle(el).color,getComputedStyle(el).backgroundColor]);
  assert.deepEqual(button,['rgb(255, 255, 255)','rgb(3, 1, 16)']);
  await settings('apps');
  await $('#brand-tiles').uncheck();
  await $('#icon-label-bubble-toggle').check();
  await $('#icon-label-size-slider').press('Home');
  await key('Escape');
  await reload();
  const labels=await page.locator('.apps-item .apps-text').evaluateAll(els=>els.slice(0,2).map(el=>({
    size:parseFloat(getComputedStyle(el).fontSize),background:getComputedStyle(el).backgroundColor
  })));
  assert.ok(labels[0].size<10 && labels[1].size>16,JSON.stringify(labels));
  assert.notEqual(labels[0].background,labels[1].background);
  assert.equal((await saved('settings_global')).brandColor,'#030110');
  await click('#settings-icon');
  await settings('accent');
  assert.equal(await $('#color-options input').inputValue(),'#030110');
  await click('[data-color="#ffcfaf"]');
  assert.equal(await $('#color-options input').inputValue(),'#ffcfaf');
  assert.equal(await $('[data-color="#ffcfaf"]').getAttribute('aria-pressed'),'true');
});


test('photo-heavy dashboards batch typing and flush the last note on blur or immediate reload',async t=>{
  const {page,$,reload}=await dashboard(t,1440,900,taskCards);
  await page.evaluate(()=>{
    const data=JSON.parse(localStorage.dashboard_single_widget_settings);
    data['widget-image']={imageUrl:'data:image/png;base64,'+'a'.repeat(400000),removed:true};
    localStorage.dashboard_single_widget_settings=JSON.stringify(data);
  });
  await reload();
  const editor=$('.one-button-notes-editor');
  await editor.click();
  await page.evaluate(()=>{
    window.writes=0;
    const save=Storage.prototype.setItem;
    Storage.prototype.setItem=function(key,value) {
      if (key==='dashboard_single_widget_settings') window.writes++;
      return save.call(this,key,value);
    };
  });
  const line='These words belong to a single note.';
  await page.keyboard.type(line);
  await editor.blur();
  const persisted=()=>page.evaluate(()=>{
    const data=JSON.parse(localStorage.dashboard_single_widget_settings);
    return [data['widget-notes'].notes[0].text,data['widget-image'].imageUrl.length,window.writes];
  });
  const [note,size,writes]=await persisted();
  assert.ok(writes>0 && writes<line.length/3,'Unexpected writes during typing '+writes);
  assert.equal(note,line);
  assert.equal(size,400022);
  await editor.fill('Keep this last word');
  await reload();
  assert.equal(await editor.innerText(),'Keep this last word');
  await editor.fill('Also save while typing');
  await page.waitForFunction(()=>JSON.parse(localStorage.dashboard_single_widget_settings)['widget-notes'].notes[0].text==='Also save while typing');
  assert.equal((await persisted())[1],size);
});


test('removing a location clears another tab’s forecast and stops its in-flight refresh',async t=>{
  const {page,click,reload}=await dashboard(t,1440,900,withWeather);
  const city={latitude:52.2,longitude:1.5,name:'Fixture Town'};
  const forecast={json:{...city,current_weather:{is_day:1,temperature:21,weathercode:0,windspeed:14}}};
  const endpoint='https://api.open-meteo.com/**';
  await page.route(endpoint,r=>r.fulfill(forecast));
  await page.evaluate(c=>localStorage.setItem('dashboard_weather_city',JSON.stringify(c)),city);
  await reload();
  await click('.weather-temp');
  const other=await page.context().newPage();
  other.setDefaultTimeout(3700);
  await other.route(endpoint,r=>r.fulfill(forecast));
  await other.goto(origin);
  await other.locator('.weather-temp').first().click();
  let pending;
  await other.route(endpoint,r=>{pending=r;});
  await Promise.all([other.waitForRequest(endpoint),other.locator('#refresh-weather').click()]);
  await page.bringToFront();
  await click('#change-location');
  await click('.forget-weather');
  await page.locator('.weather-setup').first().waitFor();
  await other.bringToFront();
  await other.locator('#weather-panel').waitFor({state:'hidden'});
  if (pending) await pending.fulfill(forecast).catch(()=>{});
  await other.locator('.weather-setup').first().waitFor();
  await other.waitForTimeout(150);
  assert.ok(!await other.locator('.weather-temp').count());
  assert.ok(!await other.locator('body').textContent().then(text=>text.includes('Fixture Town')));
  await other.reload();
  await other.locator('.weather-setup').first().waitFor();
});

test('confirmed reset clears previous dashboard formats while preserving unrelated storage and the signed-in account',async t=>{
  const {page,click,key,$,reload}=await dashboard(t,1440,900,taskCards);
  await page.evaluate(()=>{
    localStorage.dashboard_settings_classic=JSON.stringify({customBackgrounds:['older-wallpaper']});
    localStorage.dashboard_sites_classic=JSON.stringify([{id:'arc',name:'Archive',url:'https://archive.example'}]);
    localStorage.dashboard_apps_classic=JSON.stringify([{id:'old',name:'Older app',url:'https://older.example'}]);
    localStorage.dashboard_settings=JSON.stringify({geminiApiKey:'old-local-key'});
    localStorage.dashboard_apps=localStorage.dashboard_apps_classic;
    localStorage.dashboard_sites=localStorage.dashboard_sites_classic;
    localStorage.unrelated_test_key='kept';
    localStorage.google_user_info=JSON.stringify({name:'Remember Me',email:'example@example.org'});
  });
  await reload();
  await $('.one-button-notes-editor').fill('Private note before reset');
  await click('#settings-icon');
  await click('[data-settings-target="settings-backup-section"]');
  await click('#reset-dashboard-btn');
  await key('Escape');
  assert.ok(await page.evaluate(()=>!!localStorage.dashboard_settings));
  await click('#reset-dashboard-btn');
  const download=page.waitForEvent('download');
  await click('.confirm-action .keep-copy');
  const previous=await fs.readFile(await (await download).path(),'utf8');
  assert.match(previous,/Private note before reset/);
  assert.match(previous,/archive\.example/);
  assert.doesNotMatch(previous,/old-local-key/);
  await Promise.all([page.waitForEvent('load'),click('.confirm-action .primary')]);
  await $('body.board-layout a.apps-item').waitFor();
  assert.equal(await $('.one-button-notes-editor').count(),0);
  const remaining=await page.evaluate(()=>({
    other:localStorage.unrelated_test_key,account:JSON.parse(localStorage.google_user_info).name,
    personal:Object.entries(localStorage).filter(([,v])=>/old-local-key|older\.example|archive\.example|older-wallpaper|Private note before reset/.test(v)).map(([k])=>k)
  }));
  assert.deepEqual(remaining,{other:'kept',account:'Remember Me',personal:[]});
  assert.equal(await page.locator('.app-mark').count(),5);
});


test('Gemini displays streamed words early, handles split Unicode, and discards interrupted or blocked replies',async t=>{
  const {page,click,key,$,saved,external}=await dashboard(t,1440,900,withAi);
  await click('#settings-icon');
  await click('[data-settings-target="settings-ai-section"]');
  await $('#openai-api-key').fill('test-only');
  await key('Escape');
  await page.evaluate(()=>{
    const previous=window.fetch;
    window.fetch=(url,options)=>{
      if (!String(url).startsWith('https://generativelanguage.googleapis.com/')) return previous(url,options);
      const body=new ReadableStream({start(controller){
        const encode=text=>new TextEncoder().encode(text);
        options.signal.addEventListener('abort',()=>controller.error(new DOMException('Stopped','AbortError')));
        window.chunk=(text,finishReason,close)=>{
          const part={candidates:[{content:{parts:[{text:'Skip thought',thought:true},{text}]},finishReason}]};
          const bytes=encode(': ping\r\n\r\ndata: '+JSON.stringify(part)+'\r\n\r\n');
          // Deliberately split a multibyte character and both delimiters.
          const split=Math.max(11,bytes.indexOf(0xf0)+1);
          for (const b of [bytes.slice(0,5),bytes.slice(5,split),bytes.slice(split,-1),bytes.slice(-1)]) controller.enqueue(b);
          if (close) controller.close();
        };
      }});
      return Promise.resolve(new Response(body,{headers:{'Content-Type':'text/event-stream; charset=utf-8'}}));
    };
  });
  await click('.classic-ai-launcher');
  const input=$('.one-button-ai-input');
  async function send(text) {
    await page.evaluate(()=>{delete window.chunk;});
    await input.fill(text);
    await key('Enter');
    await page.waitForFunction(()=>!!window.chunk);
  }
  await send('Stream a reply');
  await page.evaluate(()=>window.chunk('**Hello 🌍**'));
  await $('.is-typing strong').waitFor();
  assert.equal(await $('.is-typing strong').textContent(),'Hello 🌍');
  assert.ok(!JSON.stringify(await saved('single_widget_settings')).includes('Hello 🌍'));
  await page.evaluate(()=>window.chunk(' in two pieces.','STOP',true));
  await $('.is-assistant:not(.is-typing) strong').waitFor();
  assert.match(await $('.is-assistant').innerText(),/Hello 🌍 in two pieces/);
  for (const [action,expected] of [['disconnect',/ended early/],['stop',/stopped/],['blocked',/could not complete/]]) {
    await send(action);
    await page.evaluate(()=>window.chunk('Partial draft'));
    await $('.is-typing').getByText('Partial draft').waitFor();
    if (action==='stop') await click('.one-button-ai-send');
    else await page.evaluate(reason=>window.chunk('',reason,true),action==='blocked'?'SAFETY':undefined);
    await $('.ai-feedback').waitFor();
    assert.match(await $('.ai-feedback').innerText(),expected);
    assert.equal(await input.inputValue(),action);
  }
  const stored=JSON.stringify(await saved('single_widget_settings'));
  assert.match(stored,/Hello 🌍/);
  assert.doesNotMatch(stored,/Partial draft|Skip thought|test-only/);
  assert.deepEqual(external,[]);
});


test('Google completions keep the search glass, follow resizing and respect the selected engine',async t=>{
  const {page,$,click,key,resize,reload}=await dashboard(t,1920,920);
  const input=$('#main-search');
  const tint=()=>$('#search').evaluate(el=>getComputedStyle(el).backgroundColor);
  const before=await tint();
  await input.click();
  await input.fill('sunset waves');
  await $('.web-result').waitFor();
  assert.equal(await tint(),before);
  for(const [w,h] of [[960,460],[390,844],[1440,900]]) {
    await resize(w,h);
    const bar=await $('#search').boundingBox(), list=await $('#autocomplete-results').boundingBox();
    assert.ok(list.y>=bar.y+bar.height-1 && list.y+list.height<=h,'search list at '+w);
  }
  await key('ArrowDown');
  assert.equal(await input.inputValue(),'frame');
  await key('Escape');
  assert.equal(await input.inputValue(),'sunset waves');
  await click('.search-engine-btn');
  await click('[data-engine-option="duckduckgo"]');
  await input.fill('private query');
  await page.waitForTimeout(380);
  assert.ok(!suggestionQueries.includes('private query'));
  await click('.search-engine-btn');
  await click('[data-engine-option="google"]');
  await click('#settings-icon');
  await click('[data-settings-target="settings-search-section"]');
  await $('#web-suggestions').uncheck();
  await key('Escape');
  await reload();
  await input.fill('offline query');
  await page.waitForTimeout(440);
  assert.ok(!suggestionQueries.includes('offline query'));
  assert.ok(!await $('#autocomplete-results').isVisible());
});

test('typing from a fresh dashboard sends the first letter to search even for E',async t=>{
  const {page,$,reload}=await dashboard(t);
  for (const query of ['example search','Ebay 42']) {
    await page.keyboard.type(query);
    assert.equal(await $('#main-search').inputValue(),query);
    assert.equal(await page.evaluate(()=>document.activeElement.id),'main-search');
    await reload();
  }
  await $('#single-button-edit-btn').focus();
  await page.keyboard.press('a');
  assert.equal(await $('#main-search').inputValue(),'');
});

test('an existing dashboard with the old default gets Google suggestions without a click',async t=>{
  const {page,$,reload}=await dashboard(t,1440,900,{dashboard_settings_widgets:{webSuggestions:false}});
  const input=$('#main-search');
  await input.fill('ocean breeze');
  await $('.web-result').waitFor();
  assert.equal(await page.locator('.tool-result').count(),0);
  assert.equal(await input.inputValue(),'ocean breeze');
  await reload();
  await input.fill('ocean breeze');
  await $('.web-result').waitFor();
  assert.equal(await page.locator('.tool-result').count(),0);
});

test('optional web suggestions run in an isolated frame, cancel promptly, and skip private addresses',async t=>{
  const {page,click,$,key}=await dashboard(t,1440,900,{dashboard_settings_widgets:{webSuggestions:false,webSuggestionsChosen:true}});
  const sent=suggestionQueries;
  sent.length=0;
  const input=$('#main-search');
  await input.fill('personal');
  await page.waitForTimeout(350);
  assert.equal(sent.length,0);
  await click('#settings-icon');
  await click('[data-settings-target="settings-search-section"]');
  await $('#web-suggestions').check();
  await key('Escape');
  await input.fill('sunset & waves');
  await $('.autocomplete-item').waitFor();
  assert.equal(await $('.autocomplete-item').innerText(),'frame');
  assert.equal(await page.locator('#autocomplete-results b').count(),0);
  assert.ok(sent.includes('sunset & waves'));
  const frame=$('iframe[title="Web suggestions"]');
  await frame.waitFor({state:'detached'});
  const started=new Promise(resolve=>{
    const record=req=>{
      if (req.url.includes('q=wait+here')) {
        server.off('request',record);
        resolve();
      }
    };
    server.on('request',record);
    t.after(()=>server.off('request',record));
  });
  await input.fill('wait here');
  await frame.waitFor({state:'attached'});
  assert.equal(await frame.getAttribute('sandbox'),'allow-scripts');
  await Promise.race([started,page.waitForTimeout(1000)]);
  assert.ok(sent.includes('wait here'));
  await key('Escape');
  await frame.waitFor({state:'detached'});
  const before=sent.length;
  for (const address of ['https://example.com/','10.1.2.3','homeserver.local:8000','person@example.org']) {
    await input.fill(address);
    await page.waitForTimeout(310);
  }
  assert.equal(sent.length,before);
});


test('app catalogue search, keyboard focus and local artwork work on compact screens',async t=>{
  const {page,$,click,key,external,reload}=await dashboard(t,360,700);
  await click('#edit-shortcut');
  const search=$('#filter-popular');
  assert.ok(await search.evaluate(el=>el===document.activeElement));
  await page.waitForFunction(()=>[...document.querySelectorAll('#app-suggestions img')].every(img=>img.naturalWidth>0));
  const clipped=await page.locator('#app-suggestions button').evaluateAll(buttons=>buttons.filter(btn=>{
    const b=btn.getBoundingClientRect();
    return [...btn.querySelectorAll('img,b')].some(el=>{
      const r=el.getBoundingClientRect();
      return r.left<b.left || r.right>b.right || r.top<b.top || r.bottom>b.bottom;
    });
  }).map(btn=>btn.title));
  assert.deepEqual(clipped,[]);
  await key('ArrowDown');
  await key('ArrowRight');
  assert.equal(await page.evaluate(()=>document.activeElement.title),'Spotify');
  await key('ArrowUp');
  assert.ok(await search.evaluate(el=>el===document.activeElement));
  const y=(await search.boundingBox()).y;
  await search.fill('no such service');
  await key('Enter');
  assert.ok(await $('#popular-empty').isVisible());
  assert.ok(Math.abs(y-(await search.boundingBox()).y)<8);
  await search.fill('plex.tv');
  await key('Enter');
  await click('#shortcut-selection span button:first-child');
  assert.equal(await $('[name=address]').inputValue(),'https://app.plex.tv/desktop/');
  await $('[name=group]').fill('Watch');
  assert.equal(await $('[name=group]').inputValue(),'Watch');
  await click('#shortcut-form .primary');
  await $('.apps-item[data-brand=plex]').waitFor();
  assert.equal(await $('.apps-item[data-brand=plex] .app-mark img').getAttribute('src'),'./assets/plex.svg');
  await reload();
  await click('#edit-shortcut');
  assert.equal(await page.locator('#app-suggestions [aria-label=Plex][data-added=true]').count(),1);
  await click('#browse-apps');
  assert.ok(await $('[name=address]').isVisible());
  assert.deepEqual(external,[]);
});


test('compact tasks align to whole rows and the note title does not repeat its first line',async t=>{
  const {page,$,click,key,resize}=await dashboard(t,1440,900,taskCards);
  await $('.one-button-notes-editor').fill('Today at the lake');
  await $('.one-button-notes-editor').blur();
  assert.equal(await $('.one-button-notes-title').innerText(),'Notes');
  for (const name of ['Book tickets','Pack the camera','Meet at the train station for the scenic railway','Pick up sandwiches']) {
    await $('.one-button-todo-input').fill(name);
    await click('.task-date');
    await click('.task-presets button:first-child');
    await click('dialog[open] .primary');
  }
  const list=$('.one-button-todo-list');
  for (const [width,height] of [[1440,900],[1280,720],[1112,710],[390,844],[320,660]]) {
    await resize(width,height);
    await list.evaluate(el=>{el.scrollTop=el.scrollHeight});
    const measured=await list.evaluate(el=>{
      const clip=el.getBoundingClientRect();
      const rows=[...el.children].map(row=>row.getBoundingClientRect()).filter(b=>b.top<clip.bottom-1 && b.bottom>clip.top+1);
      return [rows.length,rows.every(r=>r.top>=clip.top-1 && r.bottom<=clip.bottom+1)];
    });
    assert.ok(measured[0]>=2 && measured[1],width+'px '+JSON.stringify(measured));
  }
  await $('.one-button-todo-input').blur();
  await openPreview(page,'todo');
  const full=page.getByText('Meet at the train station for the scenic railway',{exact:true});
  assert.ok(await full.evaluate(el=>el.scrollWidth<=el.clientWidth+1));
  await key('Escape');
});


test('backup inventory matches exported size and restore review, including nested chats and pictures',async t=>{
  const {page,$,click,reload}=await dashboard(t,390,844,taskCards);
  await page.evaluate(()=>{
    const prefs=JSON.parse(localStorage.dashboard_single_widget_settings);
    prefs['widget-notes'].notes=[{id:'a',text:'Personal text'},{id:'b',html:'<br>'}];
    prefs['widget-todo']={items:[{id:'t',text:'Task'}]};
    prefs['widget-ai']={conversations:[
      {id:'first',messages:[{role:'user',content:'Personal message'}]},
      {id:'second',messages:[]}
    ]};
    prefs['widget-image']={imageUrl:'https://example.test/a.jpg',imageUrls:'https://example.test/a.jpg\nhttps://example.test/b.jpg'};
    localStorage.dashboard_single_widget_settings=JSON.stringify(prefs);
  });
  await reload();
  await click('#user-profile-pic');
  await click('#backup-inventory summary');
  await $('#backup-inventory dd').waitFor();
  const read=async list=>$(list).evaluate(el=>Object.fromEntries([...el.querySelectorAll('dt')].map(dt=>[dt.textContent,dt.nextElementSibling.textContent])));
  const inventory=await read('#backup-inventory dl');
  assert.equal(inventory['Saved chats'],'1');
  assert.equal(inventory.Notes,'1');
  assert.equal(inventory.Tasks,'1');
  assert.equal(inventory.Photos,'2');
  const file=page.waitForEvent('download');
  await click('#export-settings-btn');
  const bytes=await fs.readFile(await (await file).path());
  assert.equal(inventory['File size'],Math.ceil(bytes.length/1000)+' KB');
  delete inventory['File size'];
  await $('#import-settings-input').setInputFiles({name:'personal.json',mimeType:'application/json',buffer:bytes});
  await $('#restore-backup[open]').waitFor();
  assert.deepEqual(await read('#restore-backup dl'),inventory);
  assert.doesNotMatch(await $('#restore-backup').innerText(),/Personal message|Personal text/);
});

test('reduced motion follows the device and saved preference, and high contrast exposes native switches',async t=>{
  const {page,$,click,key,reload}=await dashboard(t);
  const duration=()=>$('#page-next').evaluate(el=>Math.max(...getComputedStyle(el).transitionDuration.split(',').map(parseFloat)));
  await page.emulateMedia({reducedMotion:'reduce'});
  assert.ok(await duration()<=.001);
  await page.emulateMedia({reducedMotion:'no-preference'});
  assert.ok(await duration()>.01);
  await click('#settings-icon');
  await click('[data-settings-target=settings-interface-section]');
  await $('#reduce-motion').check();
  await key('Escape');
  await reload();
  assert.ok(await duration()<=.001);
  await click('#settings-icon');
  await click('[data-settings-target=settings-background-section]');
  await click('#bg-expand-btn');
  assert.ok(await page.evaluate(()=>[...document.querySelectorAll('.background-option')].every(el=>el.getAnimations().every(a=>a.effect.getTiming().duration<=1))));
  if (!useChromium) return;
  await page.emulateMedia({forcedColors:'active'});
  await click('[data-settings-target=settings-interface-section]');
  assert.equal(await $('#reduce-motion').evaluate(el=>getComputedStyle(el).appearance),'auto');
  await key('Escape');
  assert.equal(await page.evaluate(()=>getComputedStyle(document.body).backgroundImage),'none');
  const [panel,icon]=await page.evaluate(()=>[getComputedStyle(document.body).backgroundColor,getComputedStyle(document.querySelector('#settings-icon i'),'::before').backgroundColor]);
  assert.notEqual(icon,panel);
});

test('an audio-disabled browser still shows a visual alert that can be stopped',async t=>{
  const {page,click,add,$}=await dashboard(t);
  await page.evaluate(()=>{
    for (const name of ['AudioContext','webkitAudioContext']) {
      Object.defineProperty(window,name,{configurable:true,value:undefined});
    }
  });
  await page.clock.install({time:new Date('2026-11-09T10:15:12Z')});
  await add('alarm');
  await click('.one-button-alarm-test-btn');
  assert.match(await $('#dashboard-notice').textContent(),/sound.*unavailable/i);
  await add('countdown');
  await click('[data-minutes="1"]');
  await click('.one-button-countdown-start-btn');
  await page.clock.fastForward(61500);
  await $('#time-alerts button').waitFor();
  await click('#time-alerts button');
  await $('#time-alerts button').waitFor({state:'detached'});
  assert.equal(await $('.one-button-countdown-start-btn').getAttribute('aria-label'),'Start timer');
});

test('the alarm test button renders three distinct pulses through native Web Audio',async t=>{
  const {page,click,add}=await dashboard(t);
  if (!await page.evaluate(()=>typeof window.OfflineAudioContext==='function')) {
    return t.skip('This engine has no offline Web Audio renderer. Visual alerts are checked separately.');
  }
  // Use each engine's oscillator, gain and audio routing. Only replace the
  // hardware output and clock so the suite never plays through the speakers.
  await page.evaluate(()=>{
    window.AudioContext=class {
      constructor(){
        const context=window.alarmRender=new OfflineAudioContext(1,44100,44100);
        this.state='running';
        this.currentTime=0;
        this.destination=context.destination;
        this.createGain=()=>context.createGain();
        this.createOscillator=()=>context.createOscillator();
      }
    };
  });
  await add('alarm');
  await click('.one-button-alarm-test-btn');
  const peaks=await page.evaluate(async()=>{
    const samples=(await window.alarmRender.startRendering()).getChannelData(0);
    const peak=(from,to)=>samples.slice(Math.round(from*44100),Math.round(to*44100))
      .reduce((maximum,value)=>Math.max(maximum,Math.abs(value)),0);
    return [peak(0,.13),peak(.17,.23),peak(.24,.37),peak(.41,.47),peak(.48,.61),peak(.67,1)];
  });
  for (const [index,peak] of peaks.entries()) {
    assert.ok(index%2===0 ? peak>.09 && peak<.14 : peak<.001,JSON.stringify(peaks));
  }
});

test('AI drafts, reply choices, edits and downloads keep the original thread intact',async t=>{
  const {page,click,key,$,saved,reload,external}=await dashboard(t,390,844,{...withAi,dashboard_settings_global:{geminiApiKey:'chat-fixture'}});
  const requests=[];
  await page.route('https://generativelanguage.googleapis.com/**',async route=>{
    const req=route.request();
    requests.push(req.postDataJSON());
    assert.equal(await req.headerValue('x-goog-api-key'),'chat-fixture');
    const text=requests.length===1?'First **answer**':'Reply '+requests.length;
    return route.fulfill({json:{candidates:[{content:{parts:[{text}]}}]}});
  });
  const field=$('.one-button-ai-input');
  const conversations=async()=>(await saved('single_widget_settings'))['widget-ai'].conversations;
  const response=$('.is-assistant:not(.is-typing) .one-button-ai-msg-bubble');
  const draft='Please check my original draft';
  await click('.classic-ai-launcher');
  await click('.chat-starters button');
  assert.match(await field.inputValue(),/plan/);
  await field.fill(draft);
  await reload();
  await click('.classic-ai-launcher');
  await $('.chat-starters').waitFor();
  assert.equal(await field.inputValue(),draft);
  await click('.one-button-ai-new-btn');
  assert.equal(await field.inputValue(),'');
  await field.fill('Second draft');
  await click('.one-button-ai-history-btn');
  await click('.history-row:not(.is-active) .history-select');
  assert.equal(await field.inputValue(),draft);
  await click('.one-button-ai-send');
  await response.locator('strong').waitFor();
  assert.equal(await response.innerText(),'First answer');
  await field.fill('A later question');
  await click('button[aria-label="Try another reply"]');
  await $('button[aria-label="Previous reply"]').waitFor();
  assert.equal(requests.length,2);
  assert.deepEqual(requests[0],requests[1]);
  assert.equal(await field.inputValue(),'A later question');
  assert.equal(await response.innerText(),'Reply 2');
  await click('button[aria-label="Previous reply"]');
  assert.equal(await response.innerText(),'First answer');
  const download=page.waitForEvent('download');
  await click('.chat-download');
  const file=await download;
  assert.match(file.suggestedFilename(),/\.md$/);
  const text=await fs.readFile(await file.path(),'utf8');
  assert.match(text,/First \*\*answer\*\*/);
  assert.doesNotMatch(text,/chat-fixture|Second draft|A later question|Reply 2/);
  await click('button[aria-label="Edit in a new chat"]');
  assert.equal(await field.inputValue(),draft);
  await field.fill('Revised question');
  await key('Enter');
  await response.waitFor();
  assert.equal(await response.innerText(),'Reply 3');
  const chats=await conversations();
  assert.equal(chats.length,3);
  assert.equal(chats[0].messages[1].content,'First **answer**');
  assert.equal(chats[2].messages[0].content,'Revised question');
  assert.doesNotMatch(JSON.stringify(chats),/Second draft|A later question/);
  assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);
  assert.deepEqual(external,[]);
});

test('photo attachments are sent once and stay out of local and exported chat history',async t=>{
  const {page,click,key,$,saved,external}=await dashboard(t,1280,720,{...withAi,dashboard_settings_global:{geminiApiKey:'image-fixture'}});
  const requests=[];
  await page.route('https://generativelanguage.googleapis.com/**',async route=>{
    requests.push(route.request().postDataJSON());
    await route.fulfill({json:{candidates:[{content:{parts:[{text:'A **picture**.\n\n![View](https://test.invalid/picture.png)'}]}}]}});
  });
  await click('.classic-ai-launcher');
  await $('.chat-starters').waitFor();
  await $('.chat-file').setInputFiles(path.join(root,'assets/app-180.png'));
  await $('.chat-preview img').waitFor();
  assert.equal(requests.length,0);
  await click('.chat-preview button');
  await $('.chat-preview img').waitFor({state:'detached'});
  await $('.chat-file').setInputFiles(path.join(root,'assets/app-180.png'));
  await $('.chat-preview img').waitFor();
  await $('.one-button-ai-input').fill('What is this?');
  await key('Enter');
  await $('.is-assistant:not(.is-typing) strong').waitFor();
  const image=requests[0].contents[0].parts[1].inlineData;
  assert.equal(image.mimeType,'image/jpeg');
  assert.ok(image.data.length>100);
  await $('.chat-preview img').waitFor({state:'detached'});
  assert.equal(await page.locator('.one-button-ai-messages img').count(),0);
  await $('.one-button-ai-input').fill('Follow-up');
  await key('Enter');
  await page.waitForFunction(()=>document.querySelectorAll('.is-assistant:not(.is-typing)').length===2);
  assert.doesNotMatch(JSON.stringify(requests[1]),/inlineData/);
  assert.doesNotMatch(JSON.stringify(await saved('single_widget_settings')),/inlineData|data:image|image-fixture/);
  const download=page.waitForEvent('download');
  await click('.chat-download');
  assert.doesNotMatch(await fs.readFile(await (await download).path(),'utf8'),/inlineData|data:image|image-fixture/);
  assert.deepEqual(external,[]);
});

for (const pages of [false,true]) test((pages?'Pages':'Server')+' login, private page, reload, confirmation and cross-tab lock use real session checks',async t=>{
  const env=await require('./server-fixture.cjs').fixture({pages,tls:true});
  const context=await browser.newContext({viewport:{width:1440,height:980},serviceWorkers:'block',ignoreHTTPSErrors:true});
  const errors=[];
  t.after(async()=>{await context.close();env.close();assert.deepEqual(errors,[]);});
  await context.route(url=>/^https?:$/.test(url.protocol)&&url.origin!==env.origin,route=>route.abort());
  context.setDefaultTimeout(9000);
  context.on('page',p=>p.on('pageerror',e=>errors.push(e.message)));
  const p=await context.newPage();
  const click=async selector=>{
    const target=p.locator(selector).first();
    if (await target.isHidden() && await target.count() && await target.evaluate(el=>!!el.closest('#edit-tools,#dock-actions'))) await p.locator('#single-button-edit-btn').click();
    await target.click();
  };
  async function serverSettings(){
    await click('#settings-icon');
    await click('[data-settings-target=settings-server-section]');
  }
  await p.goto(env.origin);
  await p.locator('#main-search').waitFor();
  assert.equal(env.counters['/api/session'],undefined);
  await click('#single-button-add-btn');
  assert.equal(await p.locator('[data-widget-type="cpu"]').count(),0);
  await p.keyboard.press('Escape');
  await serverSettings();
  const loginResponse=p.waitForResponse(r=>r.url()===env.origin+'/api/session' && r.request().method()==='POST');
  await p.fill('#server-code',env.code);
  await click('#server-login button[type=submit]');
  await click('#server-page');
  await click('#page-create .primary');
  await p.waitForFunction(()=>document.querySelectorAll('.live-ready').length===13);
  const viewers=p.locator('.stream-viewer bdi');
  assert.deepEqual((await viewers.allTextContents()).slice(0,3),
    ['CinemaFan','Second viewer with a very long username','Unknown viewer']);
  assert.equal(await p.locator('.live-ready .tool-heading>i').evaluateAll(icons=>
    icons.length===13 && icons.every(i=>getComputedStyle(i,'::after').content==='none')),true);
  assert.ok(await p.locator('.stream-heading').evaluateAll(rows=>rows.every(row=>
    row.scrollWidth<=row.clientWidth+1 && row.querySelector('strong').clientWidth>0)));
  assert.equal(env.counters['/api/dashboard'],1);
  // A long episode title must yield to the viewer and leave space at the edge.
  const stream=p.locator('.stream-heading').first();
  assert.ok(await stream.evaluate(el=>{
    const title=el.querySelector('strong');
    title.textContent='You Say You Want a Revolution';
    const viewer=el.querySelector('.stream-viewer').getBoundingClientRect();
    return el.closest('.media-link').getBoundingClientRect().right-viewer.right>=6 &&
      title.getBoundingClientRect().right<viewer.left;
  }));
  for (const selector of ['.disk-readings','.media-rows','.server-processes tbody']) {
    assert.ok(await p.locator(selector).evaluateAll(els=>els.length && els.every(el=>{
      const scroll=el.matches('tbody')?el:el.closest('.tool-content');
      return parseFloat(getComputedStyle(scroll).paddingInlineEnd)>=12 && scroll.scrollWidth<=scroll.clientWidth+1;
    })));
  }
  const table=p.locator('.server-processes');
  assert.ok(await table.evaluate(el=>{
    const body=el.tBodies[0],head=el.tHead;
    body.scrollTop=60;
    return body.scrollTop>0 && body.getBoundingClientRect().top>=head.getBoundingClientRect().bottom-1 &&
      [...head.querySelectorAll('button')].every(b=>b.scrollWidth<=b.clientWidth+1) &&
      [...head.rows[0].cells].every((cell,i)=>Math.abs(cell.getBoundingClientRect().right-body.rows[0].cells[i].getBoundingClientRect().right)<1);
  }));
  await click('.process-sort[data-key=ramMb]');
  await p.locator('th[aria-sort=descending] [data-key=ramMb]').waitFor();
  assert.ok(await table.locator('tbody').evaluate(el=>el.scrollTop>0));
  const cookies=await context.cookies();
  const setCookie=await (await loginResponse).headerValue('set-cookie');
  assert.ok(setCookie?.includes('Secure; HttpOnly; Path=/; SameSite=Strict'));
  assert.ok(cookies.some(c=>c.name==='__Host-dashboard'&&c.httpOnly&&c.secure),
    JSON.stringify(cookies.map(({name,httpOnly,secure,sameSite})=>({name,httpOnly,secure,sameSite}))));
  assert.equal(await p.evaluate(()=>document.cookie.includes('__Host-dashboard')),false);
  const local=await p.evaluate(()=>JSON.stringify({...localStorage,...sessionStorage}));
  assert.ok(!local.includes(env.code));
  assert.doesNotMatch(local,/Test film 1|CinemaFan|Test viewer|Sample GPU|Service 1|__Host-dashboard/);
  await click('.request-actions button[data-key=approve1]');
  assert.equal(env.requests.length,0);
  await click('.confirm-action [data-dismiss]');
  await p.locator('.confirm-action').waitFor({state:'detached'});
  assert.equal(env.requests.length,0);
  await click('.request-actions button[data-key=approve1]');
  await click('.confirm-action .primary');
  await p.locator('#dashboard-notice').filter({hasText:'Request updated'}).waitFor();
  assert.deepEqual(env.requests,[['1','approve']]);
  // A temporary outage and a missing local hint must not strand a saved page.
  await p.evaluate(()=>localStorage.removeItem('dashboard_private_enabled'));
  await p.route('**/api/session',route=>route.fulfill({status:503,body:'unavailable'}),{times:1});
  await p.reload();
  await p.locator('#server-recovery .offline').waitFor();
  await p.waitForFunction(()=>document.querySelectorAll('.live-ready').length===13);
  assert.equal(await viewers.first().textContent(),'CinemaFan');
  const inline=['cpu','ram','gpu','network','uptime','power','cpu-temp','fileflows-queue'];
  const inlineTiles=p.locator(inline.map(type=>'.live-widget[data-widget-type="'+type+'"]').join(','));
  assert.equal(await inlineTiles.count(),8);
  assert.equal(await inlineTiles.locator('.expand-widget,.preview-open').count(),0);
  assert.equal(await p.locator('.live-widget .expand-widget').count(),5);
  await p.setViewportSize({width:720,height:480});
  await p.locator('[data-widget-type=storage] .preview-open').waitFor();
  assert.equal(await inlineTiles.locator('.expand-widget,.preview-open,.tool-surface[inert]').count(),0);
  await p.setViewportSize({width:1440,height:980});
  await p.locator('[data-widget-type=storage] .preview-open').waitFor({state:'hidden'});
  await click('[data-widget-type=storage] .expand-widget');
  await p.locator('.live-widget.fullscreen').waitFor();
  await p.keyboard.press('Escape');
  await createPage({page:p,click,$:selector=>p.locator(selector).first()},'UPS');
  for(const [key,reading] of [['charge','On mains'],['runtime','43m'],['load','360 W'],['voltage','245']]) {
    await click('#single-button-add-btn');
    await click('.widget-picker-item[data-widget-type="ups-'+key+'"]');
    await p.locator('.live-ready[data-widget-type="ups-'+key+'"]').filter({hasText:reading}).waitFor();
  }
  await p.reload();
  await p.waitForFunction(()=>document.querySelectorAll('.live-ready:not(.other-page)').length===4);
  await createPage({page:p,click,$:selector=>p.locator(selector).first()},'Sensors');
  const extras=['thermals','control-temp','acpi-temp','auxiliary-temp','gpu-clock','gpu-fan','cpu-power','gpu-power','swap','load'];
  for (const type of extras) {
    await click('#single-button-add-btn');
    await click('.widget-picker-item[data-widget-type="'+type+'"]');
    await p.locator('.live-ready[data-widget-type="'+type+'"]').waitFor();
  }
  await p.reload();
  // Offscreen pages suspend live polling. Check every sensor on its own
  // page and revisit the original 13 widgets after the reload.
  await p.waitForFunction(()=>document.querySelectorAll('.live-ready:not(.other-page)').length===10);
  assert.equal(await p.locator('.live-widget').count(),27);
  assert.equal(await p.locator('.thermal-list strong').count(),7);
  assert.equal(await p.locator('.thermal-spark svg').count(),7);
  for (const type of extras.slice(1)) {
    const tile=p.locator('.live-ready[data-widget-type="'+type+'"]');
    assert.equal(await tile.locator('.metric-pair b').count(),1);
    assert.equal(await tile.locator('.live-trend').count(),1);
    assert.equal(await tile.locator('.expand-widget').count(),0);
  }
  assert.equal(await p.locator('.live-ready[data-widget-type=acpi-temp] b').first().textContent(),'19');
  assert.equal(await p.locator('.live-ready[data-widget-type=gpu-fan] b').first().textContent(),'30');
  await click('#page-previous');
  await p.waitForFunction(()=>document.querySelectorAll('.live-ready:not(.other-page)').length===4);
  await click('#page-previous');
  await p.waitForFunction(()=>document.querySelectorAll('.live-ready:not(.other-page)').length===13);
  await click('#page-next');
  await p.waitForFunction(()=>document.querySelectorAll('.live-ready:not(.other-page)').length===4);
  const second=await context.newPage();
  // Leave a single short opening between four existing private cards.
  const gap=await p.evaluate(()=>{
    const state=JSON.parse(localStorage.dashboard_workspace_v1);
    const ids=[...document.querySelectorAll('.live-ready:not(.other-page)')].map(el=>el.dataset.id);
    const view=state.views[state.assigned[ids[0]]];
    const boxes=[[0,0,60,9],[0,15,60,10],[0,9,24,6],[32,9,28,6]];
    view.desktop=Object.fromEntries(ids.map((id,i)=>{
      const [x,y,w,h]=boxes[i];
      return [id,{x,y,w,h}];
    }));
    localStorage.dashboard_workspace_v1=JSON.stringify(state);
    return view.desktop;
  });
  await p.reload();
  await p.waitForFunction(()=>document.querySelectorAll('.live-ready:not(.other-page)').length===4);
  await click('#single-button-add-btn');
  await click('.widget-picker-item[data-widget-type=thermals]');
  await click('#single-button-edit-btn');
  await p.reload();
  const compact=p.locator('.live-ready[data-widget-type=thermals]:not(.other-page)');
  await compact.locator('.thermal-list').waitFor();
  const saved=await compact.evaluate(el=>{
    const state=JSON.parse(localStorage.dashboard_workspace_v1);
    const id=el.dataset.id;
    return {id,boxes:state.views[state.assigned[id]].desktop};
  });
  assert.deepEqual(saved.boxes,{...gap,[saved.id]:{x:24,y:9,w:8,h:6}});
  await second.goto(p.url());
  await second.locator('.live-ready').first().waitFor();
  await createPage({page:p,click,$:selector=>p.locator(selector).first()},'Monitors');
  await click('#single-button-add-btn');
  await click('.widget-picker-item[data-widget-type="service-uptime"]');
  const monitors=p.locator('.live-ready[data-widget-type="service-uptime"]');
  await monitors.locator('.uptime-row').first().waitFor();
  assert.equal(await monitors.locator('.tool-extra').innerText(),'1 down');
  assert.match(await monitors.locator('.uptime-row').first().textContent(),/Test player.*Down since/);
  assert.match(await monitors.locator('.uptime-row').last().textContent(),/42 ms/);
  await serverSettings();
  await click('#server-lock');
  await p.locator('#server-settings [role=status]').filter({hasText:'Locked on this browser'}).waitFor();
  await second.waitForFunction(()=>!document.querySelector('.live-widget:not(.server-locked)'));
  for (const page of [p,second]) {
    assert.equal(await page.locator('.live-widget:visible').count(),0);
    assert.equal(await page.locator('.live-widget img').count(),0);
    assert.equal(await page.locator('.live-widget .tool-content').evaluateAll(cards=>cards.some(c=>c.textContent.length>0)),false);
  }
  assert.equal((await context.cookies()).filter(c=>c.name==='__Host-dashboard').length,0);
  await p.reload();
  await p.locator('#server-recovery .locked').waitFor();
  assert.equal(await p.locator('#empty-add').isVisible(),false);
  await click('#reconnect-server');
  await p.locator('#server-code').waitFor();
  assert.equal(await p.locator('#server-code').inputValue(),'');
});

// Pixel positions in an older saved desktop. The fourth column is only
// 11px from its neighbour, and the clock is 10px above the search row.
function previousPage() {
  const box=(x,y,w,h)=>({x,y,w:(w+12)/89,h:(h+12)/89});
  const widgetLayout={
    'widget-time':box(620,20,620,110),'widget-search':box(332,140,1240,77),
    'widget-weather':box(1718,19,183,77)
  };
  const apps=Array.from({length:15},(_,i)=>{
    const id='shortcut-'+i;
    widgetLayout[id]=box([463,668,873,1068,1273][i%5],[240,401,561][Math.floor(i/5)],184,139);
    return {id,name:'Bookmark '+i,url:'https://example.test/'+i};
  });
  const widgetSettings={'widget-ai':{activeConversationId:'a',conversations:[
    {id:'a',title:'Saved conversation',messages:[{role:'user',content:'Private question'}]}
  ]}};
  return {apps:apps.reverse(),widgetLayout,widgetSettings};
}

for (const upgraded of [false,true,'resized']) test('imported shortcuts retain visual order and chat stays private '+
  (upgraded==='resized'?'after resizing a displaced grid':upgraded?'after an earlier upgrade':'on first upgrade'),async t=>{
  const state=previousPage();
  const seed={dashboard_apps_widgets:state.apps,dashboard_single_widget_settings:state.widgetSettings,
    dashboard_single_button_layout:state.widgetLayout,dashboard_unified_migration_v9:1};
  if (upgraded) {
    seed.dashboard_workspace_v1={version:1,pages:[{id:'home',name:'Page 1'}],start:'home',assigned:{},
      views:{home:{mode:'grid',style:'glass',legacy:state.widgetLayout}},layouts:[]};
    seed.dashboard_single_button_layout={...state.widgetLayout,'widget-ai':{x:0,y:0,w:3,h:3}};
    if (upgraded==='resized') {
      // Desktop positions recorded by the previous release after a resize.
      const desktop={
        'widget-time':{x:18.334,y:0,w:19.896,h:4.097},
        'widget-search':{x:0,y:22.064,w:39.261,h:3.032},
        'widget-weather':{x:52.629,y:0,w:6.247,h:3.032},
        'widget-ai':{x:39.261,y:22.064,w:16,h:14}
      };
      for (let i=0;i<15;i++) desktop['shortcut-'+i]={
        x:[13.431,19.833,26.236,0,38.73][i%5],y:[6.677,11.871,17.032][Math.floor(i/5)],
        w:i?6.278:5.278,h:i?5.032:4.532
      };
      seed.dashboard_workspace_v1.views.home.desktop=desktop;
    }
  } else seed.dashboard_pages_v1={activePageId:'first',pages:[{id:'first',name:'Page 1',state}]};
  Object.assign(seed,withAi);
  const ui=await dashboard(t,1915,920,seed);
  const {page,$,saved,reload,resize,key,click,add}=ui;
  const checkGrid=async()=>{
    await page.mouse.move(1,1);
    const boxes=await page.evaluate(()=>Object.fromEntries([...document.querySelectorAll('#apps [data-id]')]
      .map(el=>[el.dataset.id,{x:el.offsetLeft,y:el.offsetTop,w:el.offsetWidth,h:el.offsetHeight}])));
    const clock=boxes['widget-time'],search=boxes['widget-search'],weather=boxes['widget-weather'];
    assert.ok(clock.y+clock.h<=search.y && weather.x>clock.x+clock.w);
    for (const box of [clock,search,boxes['shortcut-2']]) assert.ok(Math.abs(box.x+box.w/2-1915/2)<2);
    for (let i=0;i<15;i++) {
      const b=boxes['shortcut-'+i];
      assert.equal(b.x,boxes['shortcut-'+i%5].x);
      assert.equal(b.y,boxes['shortcut-'+(i-i%5)].y);
      const above=i<5?search:boxes['shortcut-'+(i-5)];
      assert.ok(b.y>=above.y+above.h && b.y+b.h<820);
      if (i%5) {
        const prev=boxes['shortcut-'+(i-1)];
        assert.ok(b.x>prev.x+prev.w);
      }
      assert.equal(await $('[data-id="shortcut-'+i+'"]').getAttribute('href'),'https://example.test/'+i);
    }
    assert.equal(await page.locator('.one-button-ai-widget').count(),0);
    assert.ok(!(await saved('single_button_layout'))['widget-ai']);
  };
  await checkGrid();
  if (upgraded==='resized') {
    const tile=$('[data-id=shortcut-0]');
    const size=()=>tile.evaluate(el=>[el.offsetWidth,el.offsetHeight]);
    const normal=await size();
    await click('#single-button-edit-btn');
    const {x,y}=await tile.locator('.single-resize-handle').boundingBox();
    await page.mouse.move(x+16,y+16);
    await page.mouse.down();
    await page.mouse.move(x-125,y-91,{steps:10});
    await page.mouse.up();
    await page.waitForTimeout(260);
    await reload();
    const small=await size();
    assert.ok(small[0]>=93 && small[0]<normal[0] && small[1]>=81 && small[1]<normal[1]);
    await click('#single-button-edit-btn');
    await tile.locator('.card-more').click();
    await click('#card-menu button:has-text("Restore size")');
    await click('#single-button-edit-btn');
    await reload();
    assert.deepEqual(await size(),normal);
    await checkGrid();
  }
  await click('.classic-ai-launcher');
  await page.getByText('Private question',{exact:true}).waitFor();
  await key('Escape');
  await $('.one-button-ai-widget:visible').waitFor({state:'hidden'});
  await resize(390,844);
  const all=new Set();
  do {
    const ids=await page.locator('.apps-item:visible').evaluateAll(els=>els.map(el=>el.dataset.id));
    assert.ok(ids.length);
    for (const id of ids) {
      assert.ok(!all.has(id));
      all.add(id);
    }
    assert.equal(await page.evaluate(()=>document.scrollingElement.scrollHeight-innerHeight),0);
    if (all.size===15) break;
    await click('#page-next');
    await $('body.changing-page').waitFor({state:'detached'});
  } while (all.size<15);
  assert.equal(all.size,15);
  assert.equal(await page.locator('.one-button-ai-widget:visible').count(),0);
  await resize(1915,920);
  await reload();
  await checkGrid();
  await add('ai');
  await $('.one-button-ai-widget:visible').waitFor();
  await reload();
  assert.equal(await page.locator('.one-button-ai-widget:visible').count(),1);
  assert.equal((await saved('single_widget_settings'))['widget-ai'].conversations[0].messages[0].content,'Private question');
});

test('imported launcher chats with duplicate IDs stay on their own pages',async t=>{
  const home=previousPage(), work=previousPage();
  work.widgetSettings['widget-ai'].conversations[0].messages[0].content='Work question';
  const {page,click,key,reload}=await dashboard(t,1366,800,{
    ...withAi,dashboard_pages_v1:{activePageId:'a',pages:[{id:'a',name:'Home',state:home},{id:'b',name:'Work',state:work}]},
    dashboard_apps_widgets:home.apps,dashboard_single_widget_settings:home.widgetSettings,dashboard_single_button_layout:home.widgetLayout,
    dashboard_unified_migration_v9:1
  });
  async function check(text) {
    assert.equal(await page.locator('.one-button-ai-widget:visible').count(),0);
    await page.locator('body.changing-page').waitFor({state:'detached'});
    await click('.one-button-search-widget:not(.other-page) .classic-ai-launcher');
    await page.locator('.one-button-ai-widget.fullscreen').getByText(text,{exact:true}).waitFor();
    await key('Escape');
  }
  await check('Private question');
  await click('#page-next');
  await check('Work question');
  await reload();
  await check('Work question');
  await click('#page-previous');
  await check('Private question');
});

async function createPage(ui,name,template='blank'){
  const {click,$,page}=ui;
  await click('#page-new');
  await $('#page-create input').fill(name);
  await click('#page-create [data-design="'+template+'"]');
  await click('#page-create .primary');
  await page.waitForFunction(name=>document.title.startsWith(name+' · ') || (name==='Home'&&document.title==='Dashboard X'),name);
  if (await $('#edit-tools').isVisible()) await click('#single-button-edit-btn');
}
async function nameLayout(ui,name){
  const {page,click,$}=ui;
  await click('#layout-save');
  await $('dialog[aria-label="Save page layout"] input').fill(name);
  await click('dialog[aria-label="Save page layout"] .primary');
  await page.waitForFunction(name=>JSON.parse(localStorage.dashboard_workspace_v1).layouts.some(l=>l.name===name),name);
}

test('compact corner controls, wallpapers and saved layouts work together',async t=>{
  const ui=await dashboard(t);
  const {page,$,click,key,saved,resize,reload}=ui;
  const checkCorner=async()=>{
    assert.equal(await page.locator('#dock-toggle,#corner-menu,#page-tabs').count(),0);
    assert.ok(await $('#edit-tools').isHidden());
    const gear=await $('#settings-icon').boundingBox(), edit=await $('#single-button-edit-btn').boundingBox();
    assert.ok(gear.y+gear.height<=edit.y && Math.abs(gear.x+gear.width-edit.x-edit.width)<1);
    assert.ok(edit.width<=46);
  };
  await click('#settings-icon');
  await click('[data-settings-target=settings-interface-section]');
  await $('#compact-dock').check();
  await click('[data-settings-target=settings-background-section]');
  assert.equal(await $('#page-scene').count(),0);
  await click('#background-options [data-bg="./assets/aurora.webp"]');
  await key('Escape');
  await reload();
  await checkCorner();
  assert.match(await page.evaluate(()=>getComputedStyle(document.body).backgroundImage),/aurora\.webp/);
  for (const w of [320,390,776,820,1440]) {
    await resize(w,740);
    await checkCorner();
    await click('#single-button-edit-btn');
    for (const sel of ['#single-button-edit-btn','#manage-pages','#single-button-add-btn','#edit-shortcut','#page-new','#grid-options']) {
      assert.ok(await $(sel).evaluate(el=>{
        const box=el.getBoundingClientRect();
        const scale=Number(getComputedStyle(document.body).getPropertyValue('--control-scale'));
        return box.width>=39*scale && Math.abs(box.height-42*scale)<.2 &&
          document.elementFromPoint(box.x+box.width/2,box.y+box.height/2)?.closest('button')===el;
      }),'Accessible '+sel+' at '+w);
    }
    await key('Escape');
    await checkCorner();
  }
  await createPage(ui,'Night','launcher');
  assert.match(await page.evaluate(()=>getComputedStyle(document.body).backgroundImage),/alpine\.webp/);
  await click('#settings-icon');
  await click('[data-settings-target=settings-background-section]');
  await click('#scene-page');
  await click('#background-options [data-bg="./assets/scene-ripples.webp"]');
  await key('Escape');
  await nameLayout(ui,'Dark desk');
  const state=await saved('workspace_v1');
  assert.equal(state.layouts[0].view.scene,'scene-ripples');
  await key('Escape');
  await key('Alt+PageUp');
  assert.match(await page.evaluate(()=>getComputedStyle(document.body).backgroundImage),/aurora\.webp/);
  await key('Alt+PageDown');
  await reload();
  await checkCorner();
  assert.match(await page.evaluate(()=>getComputedStyle(document.body).backgroundImage),/scene-ripples\.webp/);
});

test('grid drag, resize, lock, undo, duplicate and edits made at phone width survive reload',async t=>{
  const ui=await dashboard(t);
  const {page,$,click,key,saved,resize,reload}=ui;
  const tile=$('.apps-item');
  const id=await tile.getAttribute('data-id');
  const view=async()=>(await saved('workspace_v1')).views.home;
  const place=async()=>(await view()).desktop[id];
  const start=await tile.boundingBox();
  await click('#single-button-edit-btn');
  await $('.card-more').waitFor();
  assert.equal(await tile.getAttribute('href'),null);
  const drag=async(el,x,y)=>{
    const box=await el.boundingBox();
    const cx=box.x+box.width/2,cy=box.y+box.height/2;
    await page.mouse.move(cx,cy);
    await page.mouse.down();
    await page.mouse.move(cx+x,cy+y,{steps:6});
    await page.mouse.up();
    await page.waitForTimeout(90);
  };
  await drag(tile,-150,0);
  const moved=await tile.boundingBox();
  assert.ok(moved.x<start.x-120);
  await click('#grid-undo');
  assert.equal((await tile.boundingBox()).x,start.x);
  await click('#grid-redo');
  const prior=await place();
  await drag(tile.locator('.single-resize-handle'),48,26);
  assert.ok((await place()).w>prior.w);
  assert.ok((await place()).h>prior.h);
  await tile.locator('.card-more').click();
  await click('#card-menu button:has-text("Lock")');
  const locked=await place();
  assert.equal(locked.locked,true);
  await drag(tile,80,20);
  assert.deepEqual(await place(),locked);
  await tile.focus();
  await key('Delete');
  assert.equal(await page.locator('.apps-item').count(),5);
  await nameLayout(ui,'Study');
  await click('#grid-undo');
  assert.ok(!(await place()).locked);
  assert.equal((await saved('workspace_v1')).layouts[0].name,'Study');
  await tile.focus();
  const y=(await place()).y;
  await key('Alt+ArrowDown');
  assert.ok((await place()).y>y);
  await tile.locator('.card-more').click();
  await click('#card-menu button:has-text("Duplicate")');
  assert.equal(await page.locator('.apps-item').count(),6);
  const desktop=(await view()).desktop;
  await click('#single-button-edit-btn');
  await reload();
  assert.equal(await page.locator('.apps-item[href]').count(),6);
  await resize(390,844);
  await click('#single-button-edit-btn');
  await $('.card-more').waitFor();
  await tile.focus();
  await key('Alt+ArrowDown');
  const changed=(await view()).desktop;
  assert.ok(changed[id].y>desktop[id].y);
  assert.ok(!(await view()).phone);
  await resize(1440,900);
  assert.deepEqual((await view()).desktop,changed);
  await reload();
  assert.deepEqual((await view()).desktop,changed);
});

test('freeform pages support empty and copied pages, moving a card, search and last page startup',async t=>{
  const ui=await dashboard(t,1440,900,populated);
  const {page,$,click,key,saved,add,reload}=ui;
  await $('.one-button-notes-editor').fill('Home reference');
  await $('.one-button-notes-editor').blur();
  await createPage(ui,'Work','launcher');
  const work=(await saved('workspace_v1')).pages[1].id;
  const field=$('.one-button-search-widget:visible .searchbox');
  await field.fill('you');
  await key('ArrowDown');
  assert.equal(await field.inputValue(),'YouTube');
  await key('Escape');
  await field.fill('');
  await click('.one-button-search-widget:visible .classic-ai-launcher');
  await $('.one-button-ai-widget.fullscreen .chat-starters').waitFor();
  await key('Escape');
  await click('.one-button-search-widget:visible .classic-calendar-launcher');
  await $('.one-button-calendar-widget.fullscreen').waitFor();
  await key('Escape');
  await click('#edit-shortcut');
  await click('#browse-apps');
  await $('#shortcut-dialog [name=address]').fill('https://work.example.test/');
  await $('#shortcut-dialog [name=address]').press('Enter');
  await $('.apps-item:visible').waitFor();
  assert.equal(await page.locator('.apps-item:visible').count(),6);
  await click('#single-button-edit-btn');
  await add('counter');
  await createPage(ui,'Empty');
  await $('#empty-board').waitFor();
  await click('#page-next');
  await $('body.changing-page').waitFor({state:'detached'});
  await click('#single-button-edit-btn');
  await click('[data-id="widget-notes"] .card-more');
  await $('#card-menu .transfer select').selectOption(work);
  await click('#card-menu .transfer button');
  assert.equal(await $('.one-button-notes-editor:visible').innerText(),'Home reference');
  await click('#single-button-edit-btn');
  await createPage(ui,'Work copy','copy');
  await $('.one-button-notes-editor:visible').fill('Independent');
  await $('.one-button-notes-editor:visible').blur();
  await click('#page-previous');
  await click('#page-previous');
  await $('body.changing-page').waitFor({state:'detached'});
  assert.equal(await $('.one-button-notes-editor:visible').innerText(),'Home reference');
  await click('#manage-pages');
  await $('#page-manager select').selectOption('last');
  await key('Escape');
  await click('#page-next');
  await click('#page-next');
  await page.goto(origin);
  await $('body.board-layout').waitFor();
  await $('#page-previous').waitFor();
  assert.equal(await page.title(),'Work copy · Dashboard X');
  assert.equal(await $('.one-button-notes-editor:visible').innerText(),'Independent');
  await reload();
  assert.equal(await $('.one-button-notes-editor:visible').innerText(),'Independent');
  assert.equal(await page.evaluate(()=>new Set([...document.querySelectorAll('[id]')].map(el=>el.id)).size===document.querySelectorAll('[id]').length),true);
});

test('new-tab preference and individual shortcut override affect actual navigation',async t=>{
  const {page,$,click,key,reload}=await dashboard(t,1440,900,{dashboard_apps_widgets:[
    {id:'test-link',url:'https://launch.invalid/',name:'Test link',icon:'uil-globe'}
  ]});
  const target='https://launch.invalid/';
  await page.context().route(target,route=>route.fulfill({contentType:'text/html',body:'<h1>Arrived</h1>'}));
  const launch=async()=>{
    const newTab=page.context().waitForEvent('page');
    await click('[data-id="test-link"]');
    const next=await newTab;
    await next.locator('h1').waitFor();
    assert.equal(next.url(),target);
    assert.equal(await next.evaluate(()=>opener),null);
    assert.equal(page.url(),origin);
    await next.close();
  };
  await launch();
  await click('#settings-icon');
  await click('[data-settings-target=settings-apps-section]');
  await $('#open-new-tab').uncheck();
  await key('Escape');
  await reload();
  await Promise.all([page.waitForURL(target),click('[data-id="test-link"]')]);
  assert.equal(await $('h1').innerText(),'Arrived');
  await page.goto(origin);
  await click('#single-button-edit-btn');
  await click('[data-id="test-link"] .single-settings-handle');
  await click('.shortcut-options summary');
  await $('[data-setting=openTarget]').selectOption('new');
  await click('#widget-settings-close-btn');
  await click('#single-button-edit-btn');
  await reload();
  await launch();
  await $('#main-search').fill(target);
  await Promise.all([page.waitForURL(target),key('Enter')]);
  assert.equal(page.context().pages().length,1);
});

test('saved layouts export only placement and links, can be imported and reused and survive applying a design',async t=>{
  const ui=await dashboard(t,1440,900,{...populated,dashboard_settings_global:{geminiApiKey:'private-fixture'}});
  const {page,click,$,key,saved,reload}=ui;
  await $('.one-button-notes-editor').fill('This note should stay in Home');
  await $('.one-button-todo-input').fill('Task stays in Home');
  await key('Enter');
  await click('#single-button-edit-btn');
  await $('.card-more').waitFor();
  await $('.apps-item').focus();
  await key('Alt+ArrowLeft');
  await nameLayout(ui,'Travel');
  await click('#single-button-edit-btn');
  await click('#manage-pages');
  await click('#page-manager [data-tab=layouts]');
  const download=page.waitForEvent('download');
  await click('[aria-label="Export layout with links"]');
  const file=await (await download).path();
  const text=await fs.readFile(file,'utf8');
  assert.doesNotMatch(text,/stay in Home|Task stays in Home|private-fixture/);
  const payload=JSON.parse(text);
  assert.equal(payload.layout.slots.length,10);
  assert.equal(payload.layout.slots.filter(item=>item.app).length,5);
  await $('#page-manager input[type=file]').setInputFiles({name:'layout.json',mimeType:'application/json',buffer:Buffer.from(text)});
  await click('.confirm-action .primary');
  await page.waitForFunction(()=>document.querySelectorAll('.saved-layout').length===2);
  await key('Escape');
  const layouts=(await saved('workspace_v1')).layouts;
  assert.notEqual(layouts[0].id,layouts[1].id);
  await createPage(ui,'Fresh','layout:'+layouts[1].id);
  assert.equal(await page.locator('.apps-item:visible').count(),5);
  assert.equal(await $('.one-button-notes-editor:visible').innerText(),'');
  await $('.one-button-notes-editor:visible').fill('My fresh note');
  await $('.one-button-notes-editor:visible').blur();
  await click('#settings-icon');
  await click('[data-settings-target=settings-designs-section]');
  await $('#design-include-links').uncheck();
  await $('#design-name-input').fill('Keep my pages');
  await key('Enter');
  await $('.design-item').waitFor();
  const design=(await saved('designs_v1'))[0];
  assert.equal(design.data.workspace.pages.length,2);
  assert.equal(design.data.workspace.layouts.length,0);
  assert.doesNotMatch(JSON.stringify(design),/youtube\.com|stay in Home|My fresh note|private-fixture/);
  await key('Escape');
  await $('.one-button-notes-editor:visible').fill('Edited since saving');
  await $('.one-button-notes-editor:visible').blur();
  await click('#settings-icon');
  await click('[data-settings-target=settings-designs-section]');
  await click('.design-item-actions .settings-btn');
  await Promise.all([page.waitForEvent('domcontentloaded'),click('.confirm-action .primary')]);
  await reload();
  assert.equal(await $('.one-button-notes-editor:visible').innerText(),'Edited since saving');
  assert.equal(await page.locator('.apps-item:visible').count(),5);
  assert.equal((await saved('workspace_v1')).layouts.length,2);
  await click('#page-next');
  await $('body.changing-page').waitFor({state:'detached'});
  assert.equal(await $('.one-button-notes-editor:visible').innerText(),'This note should stay in Home');
  assert.match(await $('.one-button-todo-list:visible').innerText(),/Task stays in Home/);
});

test('Google handles a blocked popup, partial consent, switching accounts and rejected Drive permissions',async t=>{
  const {page,$,click,key,reload}=await dashboard(t,1440,900,withCalendar);
  const drive='https://www.googleapis.com/auth/drive.appdata';
  const calendar='https://www.googleapis.com/auth/calendar.events.readonly';
  const calendarCalls=[],driveCalls=[];
  await page.route('https://accounts.google.com/gsi/client',route=>route.fulfill({contentType:'text/javascript',body:`
    window.prompts=[];
    window.google={accounts:{oauth2:{initTokenClient:config=>({requestAccessToken(options){
      window.prompts.push(options);
      if(window.prompts.length===1) {config.error_callback({type:'popup_failed_to_open'});return;}
      const grant=window.prompts.length===3;
      config.callback({access_token:grant?'all':window.prompts.length===2?'read':'different',expires_in:3600,
        scope:grant?'${drive} ${calendar}':window.prompts.length===2?'${calendar}':'${drive}'});
    }})}}};
  `}));
  await page.route('https://www.googleapis.com/oauth2/v3/userinfo',route=>{
    const name=route.request().headers().authorization==='Bearer different'?'Second':'First';
    return route.fulfill({json:{name,email:name+'@example.com'}});
  });
  await page.route('https://www.googleapis.com/calendar/v3/calendars/primary/events?*',route=>{
    calendarCalls.push(route.request().headers().authorization);
    return route.fulfill({json:{items:[]}});
  });
  await page.route('https://www.googleapis.com/drive/v3/files?*',route=>{
    driveCalls.push(route.request().headers().authorization);
    return route.fulfill({status:403,json:{error:{errors:[{reason:'insufficientPermissions'}]}}});
  });
  await click('#user-profile-pic');
  await $('#cloud-calendar-enabled').check();
  await click('#cloud-auth-btn');
  await $('#cloud-status-text:text("Allow pop-ups")').waitFor();
  await click('#cloud-auth-btn');
  await $('#cloud-user-card:has-text("First")').waitFor();
  assert.equal(await $('[data-access=calendar]').textContent(),'Read only');
  assert.equal(await $('#cloud-upload-btn').isVisible(),false);
  assert.ok(await $('#cloud-grant-btn').isVisible());
  await click('#cloud-grant-btn');
  await $('#cloud-sync-btn').waitFor();
  assert.equal(await $('#cloud-grant-btn').isVisible(),false);
  const grant=await page.evaluate(()=>window.prompts[2]);
  assert.equal(grant.prompt,'consent');
  assert.equal(grant.login_hint,'First@example.com');
  await click('#cloud-sync-btn');
  await $('#cloud-grant-btn').waitFor();
  assert.deepEqual(driveCalls,['Bearer all']);
  assert.equal(await $('[data-access=drive]').textContent(),'Permission needed');
  assert.equal(await $('[data-access=calendar]').textContent(),'Read only');
  await click('#cloud-switch-btn');
  await $('#cloud-user-card:has-text("Second")').waitFor();
  const switched=await page.evaluate(()=>window.prompts[3]);
  assert.equal(switched.prompt,'select_account');
  assert.ok(!switched.login_hint && switched.scope.includes(calendar) && switched.scope.includes(drive));
  assert.equal(await $('[data-access=calendar]').textContent(),'Permission needed');
  assert.ok(await $('#cloud-upload-btn').isVisible());
  await reload();
  await click('#user-profile-pic');
  await $('#cloud-user-card:has-text("Second")').waitFor();
  assert.equal(await $('[data-access=calendar]').textContent(),'Permission needed');
  await key('Escape');
  await click('.classic-calendar-launcher');
  await click('.calendar-search-toggle');
  await $('.calendar-search-input').fill('private query');
  await page.waitForTimeout(410);
  assert.ok(!calendarCalls.includes('Bearer different'));
  assert.deepEqual(driveCalls,['Bearer all']);
});

test('a slow deferred script added by the host cannot delay search, editing or layout startup',async()=>{
  const context=await browser.newContext({serviceWorkers:'block'});
  const page=await context.newPage();
  const html=installHtml.replace('</body>','<script defer src="host-metrics.js"></script></body>');
  let release;
  const blocked=new Promise(resolve=>{release=resolve;});
  try {
    page.setDefaultTimeout(5000);
    await page.route(origin,route=>route.fulfill({contentType:'text/html',body:html}));
    await page.route(origin+'host-metrics.js',async route=>{
      await blocked;
      await route.fulfill({contentType:'application/javascript',body:'window.metricsLoaded = true;'}).catch(()=>{});
    });
    const requested=page.waitForRequest(origin+'host-metrics.js');
    await page.goto(origin,{waitUntil:'commit'});
    await requested;
    await page.locator('body:not(.dashboard-layout-pending) a.apps-item').first().waitFor();
    const status=()=>page.evaluate(()=>({
      ready:document.readyState,
      starts:performance.getEntriesByName('dashboard-interactive').length,
      host:!!window.metricsLoaded
    }));
    assert.deepEqual(await status(),{ready:'interactive',starts:1,host:false});
    await page.locator('#main-search').fill('you');
    await page.keyboard.press('ArrowDown');
    assert.equal(await page.locator('#main-search').inputValue(),'YouTube');
    await page.keyboard.press('Escape');
    await page.locator('#single-button-edit-btn').click();
    await page.locator('body.one-button-edit .card-more').first().waitFor();
    await page.evaluate(()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(()=>resolve()))));
    if (await page.locator('#edit-tools').isHidden()) await page.locator('#single-button-edit-btn').click();
    await page.locator('body.one-button-edit #layout-save').waitFor();
    release();
    await page.waitForLoadState('load');
    assert.deepEqual(await status(),{ready:'complete',starts:1,host:true});
    assert.ok(await page.locator('body.one-button-edit #layout-save').isVisible());
  } finally {
    release();
    await context.close();
  }
});

test('a first visit can launch shortcuts before the app or stylesheet arrives, without a layout shift',async()=>{
  for (const [width,height] of [[1920,920],[1366,768],[768,1024],[390,844],[320,568]]) {
    const context=await browser.newContext({viewport:{width,height},serviceWorkers:'block'});
    const target='https://www.youtube.com/';
    let unblock;
    const gate=new Promise(resolve=>{unblock=resolve;});
    try {
      await context.route(/^https:/,r=>r.request().url()===target ?
        r.fulfill({contentType:'text/html',body:'<h1>Destination</h1>'}) : r.abort());
      const page=await context.newPage();
      page.setDefaultTimeout(5000);
      await page.route(/\/(?:style\.min\.css|script\.min\.js)\?/,async r=>{
        await gate;
        await r.continue().catch(()=>{});
      });
      await page.goto(origin,{waitUntil:'commit'});
      await page.locator('.instant-link').first().waitFor().catch(e=>{throw Error('No instant link at '+width+' × '+height,{cause:e});});
      const geometry=()=>page.locator('#apps-loop a[data-id]').evaluateAll(els=>els.map(el=>{
        const {x,y,width,height}=el.getBoundingClientRect();
        return [el.dataset.id,el.href,el.target,x,y,width,height];
      }));
      const early=await geometry();
      assert.equal(early.length,5);
      assert.equal(await page.evaluate(()=>localStorage.length),0,'No work to persist before launch');
      assert.equal(await page.evaluate(()=>!!performance.getEntriesByName('dashboard-interactive').length),false);
      if (width===1920) {
        await page.setViewportSize({width:960,height:460});
        await page.waitForFunction(()=>document.querySelector('.instant-link').getBoundingClientRect().width<110);
        const compact=await geometry();
        assert.equal(compact.length,early.length);
        for (const [i,anchor] of compact.entries()) {
          for (let j=3;j<7;j++) assert.ok(Math.abs(anchor[j]-early[i][j]/2)<.03);
        }
        await page.setViewportSize({width,height});
        await page.waitForFunction(()=>document.querySelector('.instant-link').getBoundingClientRect().width>110);
        assert.deepEqual(await geometry(),early);
      }
      if (width===1920 || width===390) {
        const opened=context.waitForEvent('page',{timeout:5000});
        await page.locator('a[data-id="app-1"]').click();
        const next=await opened;
        await next.locator('h1').waitFor();
        assert.equal(next.url(),target);
        await next.close();
        await page.bringToFront();
        await page.mouse.move(2,2); // compare resting positions, outside the hover animation
        await page.locator('a[data-id="app-1"]').blur();
      }
      unblock();
      await page.locator('body:not(.dashboard-layout-pending) .apps-item').first().waitFor();
      assert.deepEqual(await geometry(),early,'Same links and positions at '+width+'px');
    } finally {
      unblock();
      await context.close();
    }
  }
});

test('cached shortcuts launch before app code and keep a click pressed across startup',async t=>{
  const {page,$,click,key,saved}=await dashboard(t);
  const context=page.context();
  const target='https://www.youtube.com/';
  await context.route(target,r=>r.fulfill({contentType:'text/html',body:'<h1>Destination</h1>'}));
  const first='a[data-id="app-1"]';
  const original=await $(first).boundingBox();
  const hint=await saved('launch_geometry_v1');
  assert.equal(hint.tiles.length,5);
  assert.ok(!JSON.stringify(hint).includes('https://'));
  let finish;
  let gate;
  const release=()=>finish?.();
  t.after(release);
  await page.route('**/script.min.js?*',async route=>{
    await gate;
    await route.continue().catch(()=>{});
  });
  async function hold() {
    gate=new Promise(resolve=>{finish=resolve;});
    await page.reload({waitUntil:'commit'});
    await $('body.dashboard-layout-pending .instant-link').waitFor();
    assert.ok(!await page.locator('.apps-item').count());
    assert.deepEqual(await $(first).boundingBox(),original);
  }
  await hold();
  assert.equal(await $(first).getAttribute('target'),'_blank');
  const popup=context.waitForEvent('page',{timeout:5500});
  await click(first);
  const next=await popup;
  assert.equal(next.url(),target);
  assert.equal(await next.evaluate(()=>opener),null);
  await next.close();
  await page.bringToFront();
  await $(first).evaluate(el=>{window.pressedShortcut=el;});
  await page.mouse.move(original.x+original.width/2,original.y+original.height/2);
  await page.mouse.down();
  release();
  await $('body:not(.dashboard-layout-pending) .apps-item').waitFor();
  assert.ok(await $(first).evaluate(el=>el===window.pressedShortcut));
  const crossing=context.waitForEvent('page',{timeout:5500});
  await page.mouse.up();
  const opened=await crossing;
  await opened.locator('h1').waitFor();
  assert.equal(opened.url(),target);
  await opened.close();
  await page.bringToFront();
  await click('#settings-icon');
  await click('[data-settings-target=settings-apps-section]');
  await $('#open-new-tab').uncheck();
  await key('Escape');
  await page.waitForFunction(()=>JSON.parse(localStorage.dashboard_launch_geometry_v1).tiles.every(t=>t[6]===1));
  await hold();
  assert.equal(await $(first).getAttribute('target'),'_self');
  await Promise.all([page.waitForURL(target),click(first)]);
  release();
  assert.equal(await $('h1').innerText(),'Destination');
  assert.equal(context.pages().length,1);
});

test('agendas update immediately and calendar task results stay on their own page',async t=>{
  const ui=await dashboard(t,1440,900,taskCards);
  const {page,click,$,add,key,reload}=ui;
  await add('agenda');
  await $('.tool-widget .tool-empty').waitFor();
  assert.equal(await page.locator('.one-button-calendar-widget').count(),0);
  const task=async name=>{
    await $('.one-button-todo-input:visible').fill(name);
    await click('.task-date:visible');
    await click('dialog[open] .primary');
  };
  await task('Check train times');
  await $('.agenda-item:has-text("Check train times")').waitFor();
  await click('.agenda-row input[type=checkbox]');
  await $('.tool-empty').waitFor();
  assert.ok(await $('.one-button-todo-list input[type=checkbox]').isChecked());
  await task('Water plants');
  await add('calendar');
  await createPage(ui,'Plan','plan');
  assert.equal(await $('.agenda-item:visible:has-text("Water plants")').count(),0);
  await task('Water flowers');
  const search='.one-button-calendar-widget:visible .calendar-search-input';
  await click('.one-button-calendar-widget:visible .calendar-search-toggle');
  await $(search).fill('Water');
  await $('.one-button-calendar-widget:visible .calendar-event-title:has-text("Water flowers")').waitFor();
  await click('.one-button-calendar-widget:visible .calendar-search-toggle');
  await click('.tool-widget:visible .agenda-item:has-text("Water flowers")');
  await $('.one-button-calendar-widget.fullscreen .calendar-event-title:has-text("Water flowers")').waitFor();
  await key('Escape');
  await reload();
  await click('.agenda-row:visible input[type=checkbox]');
  await click('#page-next');
  await $('body.changing-page').waitFor({state:'detached'});
  await $('.agenda-item:visible:has-text("Water plants")').waitFor();
  await click('.agenda-row:visible input[type=checkbox]');
  assert.equal(await page.locator('.one-button-todo-list:visible input[type=checkbox]:checked').count(),2);
  assert.equal(await page.locator('.agenda-row:visible').count(),0);
});

test('counter, goal, habits, focus, world time, date target and units survive an actual reload',async t=>{
  const ui=await dashboard(t,1440,900,withTools('search'), {timezoneId:'Europe/London'});
  const {page,add,click,$,key,saved,reload}=ui;
  const tool=type=>'#apps .tool-widget[data-widget-type="'+type+'"]';
  const action=async(type,name)=>{
    if (await $('#edit-tools').isVisible()) await click('#single-button-edit-btn');
    await revealCard(page,$(tool(type)));
    await click(tool(type)+' [data-action="'+name+'"]');
  };
  for (const type of ['counter','progress','habit','focus','world','countdate','converter']) {
    await add(type);
    if (type==='world'||type==='countdate') {
      await $('#widget-settings-modal.open').waitFor();
      await key('Escape');
    }
  }
  await action('counter','Add 1');
  await action('counter','Add 1');
  await action('counter','Subtract 1');
  assert.equal(await $(tool('counter')+' output').innerText(),'1');
  await action('progress','Set value');
  await $('dialog[open] input[type=number]').fill('100');
  await click('dialog[open] .primary');
  assert.ok(await $(tool('progress')+'.goal-reached').count());
  await action('habit','Check in today');
  const days=page.locator(tool('habit')+' .habit-day');
  await days.nth(5).click();
  assert.equal(await $('.habit-streak strong').innerText(),'2');
  await action('focus','Start');
  await action('focus','Pause');
  await action('focus','Take a break');
  assert.equal(await $('.focus-ring .tool-clock').innerText(),'05:00');
  await action('focus','Back to focus');
  await action('focus','Start');
  await revealCard(page,$(tool('converter')));
  await $('[aria-label=Measurement]').selectOption('Temperature');
  await $('input[aria-label=Amount]').fill('100');
  assert.equal(await $('.unit-result').innerText(),'212');
  await action('converter','Swap units');
  await $('input[aria-label=Amount]').fill('32');
  assert.equal(await $('.unit-result').innerText(),'0');
  await action('countdate','Choose a date');
  await $('[data-setting=date]').fill('2098-01-01T23:59');
  await key('Tab');
  await click('#widget-settings-close-btn');
  assert.ok((await $(tool('countdate')+' .tool-clock').innerText()).includes('d '));
  await click('#single-button-edit-btn');
  await revealCard(page,$(tool('world')));
  await click(tool('world')+' .single-settings-handle');
  await $('[data-setting=zone]').selectOption('Asia/Tokyo');
  await $('[data-setting=hourFormat]').selectOption('24');
  await click('#widget-settings-close-btn');
  await click('#single-button-edit-btn');
  await reload();
  await revealCard(page,$(tool('world')));
  await $(tool('world')+' small:has-text("Tokyo")').waitFor();
  assert.ok(/^\d{2}:\d{2}$/.test(await $(tool('world')+' .tool-clock').innerText()));
  assert.equal(await $(tool('counter')+' output').innerText(),'1');
  assert.equal(await $(tool('progress')+' progress').getAttribute('value'),'100');
  assert.equal(await $('.habit-streak strong').innerText(),'2');
  assert.equal(await $('.unit-result').innerText(),'0');
  assert.equal((await saved('single_widget_settings'))['widget-focus'].running,true);
  await action('focus','Reset');
  await action('habit','Undo today');
  assert.equal(await $('.habit-streak strong').innerText(),'1');
});

test('rotating between mobile and landscape uses the new width and keeps the editor in reach',{skip:engine==='firefox'&&'Firefox does not emulate mobile viewports'},async t=>{
  const {page,resize,click,$}=await dashboard(t,390,844,{}, {isMobile:true,hasTouch:true});
  await click('#single-button-edit-btn');
  await $('.card-more').waitFor();
  for (const [width,height] of [[1440,900],[390,750],[670,345],[320,640],[844,390],[412,918]]) {
    await resize(width,height);
    await page.waitForFunction(w=>Math.abs(document.documentElement.clientWidth-w)<2,width);
    const result=await page.evaluate(()=>{
      const dock=document.querySelector('.launcher-header').getBoundingClientRect();
      const toolbar=document.querySelector('.edit-dock').getBoundingClientRect();
      return {width:document.documentElement.scrollWidth,scale:visualViewport.scale,
        slice:document.body.dataset.boardSize,top:toolbar.top,bottom:dock.bottom,edge:Math.min(dock.left,toolbar.left)};
    });
    assert.equal(result.width,width);
    assert.ok(Math.abs(result.scale-1)<.02);
    assert.equal(result.slice,'desktop');
    assert.ok(result.top>=0 && result.top<result.bottom && result.bottom<=height && result.edge>=0,JSON.stringify(result));
    assert.ok(await $('#single-button-edit-btn').evaluate(el=>{const rect=el.getBoundingClientRect();return document.elementFromPoint(rect.left+rect.width/2,rect.top+rect.height/2)?.closest('button')===el;}));
  }
});

test('selecting a group, lining up, locking and repacking preserve the selected cards',async t=>{
  const {page,click,key,saved,$,reload}=await dashboard(t);
  const apps=page.locator('#apps-loop .apps-item');
  const [a,b]=await apps.evaluateAll(els=>els.slice(0,2).map(el=>el.dataset.id));
  const map=async()=>(await saved('workspace_v1')).views.home.desktop;
  await $('#single-button-edit-btn').focus();
  await key('e');
  await $('.card-more').waitFor();
  await apps.nth(0).click();
  await apps.nth(1).click({modifiers:['Shift']});
  assert.equal(await $('#selection-options').innerText(),'2 cards');
  await click('#selection-options');
  await click('#card-menu button:has-text("Line up vertically")');
  const byColumn=await map();
  assert.equal(byColumn[a].x,byColumn[b].x);
  assert.equal(byColumn[a].y+byColumn[a].h,byColumn[b].y);
  await apps.nth(0).focus();
  await key('Alt+ArrowLeft');
  const moved=await map();
  assert.ok(moved[a].x<byColumn[a].x);
  assert.equal(moved[a].x,moved[b].x);
  await apps.nth(1).locator('.card-more').click();
  await click('#card-menu button:text-is("Lock")');
  const locked=await map();
  assert.ok(locked[a].locked&&locked[b].locked);
  await click('#grid-options');
  await page.locator('#board-options summary').click();
  await click('#board-options [data-reset]');
  const packed=await map();
  assert.deepEqual(packed[a],locked[a]);
  assert.deepEqual(packed[b],locked[b]);
  await key('Control+z');
  assert.deepEqual(await map(),locked);
  await key('Control+Shift+z');
  assert.deepEqual(await map(),packed);
  await reload();
  assert.deepEqual(await map(),packed);
});

test('precise movement, overlapping layers, keyboard copies and free pixel movement work together',async t=>{
  const {page,click,key,saved,$,reload}=await dashboard(t);
  const apps=page.locator('#apps-loop .apps-item');
  const [a,b]=await apps.evaluateAll(els=>els.slice(0,2).map(el=>el.dataset.id));
  const map=async()=>(await saved('workspace_v1')).views.home.desktop;
  await click('#single-button-edit-btn');
  await click('#grid-options');
  await page.locator('#board-options summary').click();
  await $('#board-options [name=free]').check();
  await $('#board-options select[name=policy]').selectOption('layer');
  await click('#board-options .primary');
  const before=await apps.nth(0).boundingBox();
  await apps.nth(0).focus();
  await key('Alt+ArrowRight');
  assert.ok(Math.abs((await apps.nth(0).boundingBox()).x-before.x-1)<.05,'move by one screen pixel');
  const other=(await map())[b];
  await apps.nth(0).locator('.card-more').click();
  await click('#card-menu .position-options summary');
  await $('#card-menu input[name=x]').fill(String(other.x));
  await click('#card-menu .primary');
  assert.equal((await map())[a].x,other.x);
  await apps.nth(0).focus();
  await key('Enter');
  await click('#card-menu button:has-text("Bring forward")');
  assert.equal((await map())[a].z,2);
  await key('Control+d');
  assert.equal(await apps.count(),6);
  await reload();
  assert.equal(await apps.count(),6);
  assert.equal((await map())[a].z,2);
  const [first,second]=await Promise.all([apps.nth(0).boundingBox(),apps.nth(1).boundingBox()]);
  assert.deepEqual(first,second);
});

test('page links follow renames and ordering, and removed pages keep their contents until restored',async t=>{
  const ui=await dashboard(t);
  const {page,click,key,add,saved,$,reload}=ui;
  await createPage(ui,'Work');
  await add('notes');
  await $('.one-button-notes-editor:visible').fill('Carry me home');
  await $('.one-button-notes-editor:visible').blur();
  await createPage(ui,'Media');
  const work=(await saved('workspace_v1')).pages[1].id;
  await key('Alt+PageDown');
  await add('page-link');
  await $('[data-setting=page]').selectOption(work);
  await click('#widget-settings-close-btn');
  if (await $('#edit-tools').isVisible()) await click('#single-button-edit-btn');
  const link=$('[data-widget-type=page-link] .tool-launch');
  await link.waitFor();
  assert.equal(await link.innerText(),'Work');
  await click('#single-button-edit-btn');
  await nameLayout(ui,'Navigation');
  assert.equal((await saved('workspace_v1')).layouts[0].slots.find(s=>s.type==='page-link').appearance.page,work);
  await click('#single-button-edit-btn');
  await click('#manage-pages');
  await click('button[aria-label="Move Work right"]');
  await click('button[aria-label="Rename Work"]');
  await $('dialog[aria-label="Rename page"] input').fill('Studio');
  await click('dialog[aria-label="Rename page"] .primary');
  await key('Escape');
  if (await $('#edit-tools').isVisible()) await click('#single-button-edit-btn');
  assert.equal(await link.innerText(),'Studio');
  await link.click();
  assert.match(await page.title(),/^Studio/);
  await add('page-next');
  await click('[data-widget-type=page-next] .tool-launch');
  await add('page-previous');
  await click('[data-widget-type=page-previous] .tool-launch');
  assert.match(await page.title(),/^Studio/);
  await click('#manage-pages');
  await click('button[aria-label="Remove Studio"]');
  await click('dialog[open] button:text-is("Remove page")');
  await key('Escape');
  await reload();
  assert.deepEqual((await saved('workspace_v1')).pages.map(p=>p.name),['Home','Media']);
  assert.equal(await page.locator('.one-button-notes-editor:visible').count(),0);
  assert.equal((await saved('workspace_v1')).archived[0].id,work);
  assert.equal(await link.innerText(),'Choose page');
  await link.click();
  await $('[data-setting=page]').waitFor();
  await key('Escape');
  await click('#manage-pages');
  await click('#page-manager details summary');
  await click('#page-manager details button:has-text("Restore")');
  await key('Escape');
  await click('#single-button-edit-btn');
  assert.equal(await link.innerText(),'Studio');
  await link.click();
  await $('body.changing-page').waitFor({state:'detached'});
  assert.equal(await $('.one-button-notes-editor:visible').innerText(),'Carry me home');
});

test('link collections edit, validate, follow the tab preference and persist removal',async t=>{
  const {click,$,key,add,reload,page}=await dashboard(t);
  await add('links');
  const dialog='dialog[aria-label="Edit collection"]';
  const link=$('.tool-link-row a');
  await click('[data-action="Add link"]');
  await $(dialog+' [name=label]').fill('Study');
  await $(dialog+' [name=url]').fill('javascript:void(0)');
  await click(dialog+' .primary');
  assert.equal(await $(dialog+' form').evaluate(form=>form.checkValidity()),false);
  await $(dialog+' [name=url]').fill('example.test/books');
  await click(dialog+' .primary');
  assert.equal(await link.getAttribute('href'),'https://example.test/books');
  assert.equal(await link.getAttribute('target'),'_blank');
  await click('[data-action="Edit Study"]');
  await $(dialog+' [name=label]').fill('Reading list');
  await click(dialog+' .primary');
  await click('#settings-icon');
  await click('[data-settings-target]:has-text("Shortcuts")');
  await $('#open-new-tab').uncheck();
  await key('Escape');
  assert.equal(await link.getAttribute('target'),'_self');
  await reload();
  assert.equal(await link.innerText(),'Reading list');
  assert.equal(await link.getAttribute('target'),'_self');
  await click('[data-action="Remove Reading list"]');
  await click('dialog[open] button:text-is("Remove")');
  await reload();
  await $('[data-action="Add link"]').waitFor();
  assert.equal(await page.locator('.tool-link-row').count(),0);
});

test('keyboard carousel navigation works with long page names on phones',async t=>{
  const ui=await dashboard(t);
  const {page,resize,$,key,click}=ui;
  for (const title of ['Office work','In the kitchen','Sunday evening','Travel']) await createPage(ui,title,'launcher');
  await key('Alt+PageDown');
  assert.equal(await page.title(),'Dashboard X');
  await key('Alt+PageUp');
  assert.match(await page.title(),/^Travel/);
  await key('Alt+PageUp');
  assert.match(await page.title(),/^Sunday evening/);
  for (const [w,h] of [[1064,640],[811,700],[640,360],[390,844],[320,640]]) {
    await resize(w,h);
    await key('Alt+PageDown');
    await click('#single-button-edit-btn');
    for (const control of ['#page-new','#manage-pages','#page-next','#page-previous','#edit-shortcut','#grid-options']) {
      const fits=await $(control).evaluate(el=>{
        const box=el.getBoundingClientRect();
        const cx=box.left+box.width/2,cy=box.top+box.height/2;
        if (!el.closest('#page-arrows') && box.width<24) return false;
        return [-11.5,0,11.5].every(dx=>document.elementFromPoint(cx+dx,cy)?.closest('button')===el);
      });
      assert.ok(fits,w+' '+control);
    }
    await click('#single-button-edit-btn');
  }
});

test('accessibility checks for the page editor, layouts and planning tools',async t=>{
  const ui=await dashboard(t);
  const {page,resize,$,key,click,add}=ui;
  const issues=[];
  const scan=async view=>{
    await page.waitForTimeout(160);
    const report=await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa']).analyze();
    for (const v of report.violations) issues.push([view,v.id,v.nodes.length,v.nodes[0].target.join(' ')]);
  };
  await click('#single-button-edit-btn');
  await click('#grid-options');
  await page.locator('#board-options summary').click();
  await scan('advanced grid options');
  await page.locator('#board-options summary').click();
  await scan('grid options');
  await key('Escape');
  await click('.apps-item .card-more');
  await scan('card menu');
  await key('Escape');
  await nameLayout(ui,'Library');
  await click('#single-button-edit-btn');
  await click('#page-new');
  await scan('new page');
  await key('Escape');
  await createPage(ui,'Planning','plan');
  await scan('planner');
  await click('#manage-pages');
  await scan('pages');
  await click('#page-manager [data-tab=layouts]');
  await scan('layouts');
  await key('Escape');
  await createPage(ui,'Planning tools');
  for (const type of ['links','converter','progress','habit','focus','counter','page-next','world']) await add(type);
  await key('Escape');
  await resize(390,844);
  if (await $('#edit-tools').isVisible()) await click('#single-button-edit-btn');
  await revealCard(page,$('[data-widget-type=habit]'));
  await scan('new cards');
  await openPreview(page,'habit');
  await click('[data-action="Check in today"]');
  await scan('full-size habit');
  await key('Escape');
  await click('#single-button-edit-btn');
  await revealCard(page,$('[data-widget-type=world]'));
  await click('[data-widget-type=world] .single-settings-handle');
  await $('[data-setting=zone]').waitFor();
  await scan('clock settings');
  assert.deepEqual(issues,[]);
});

test('the built-in icon library works for private shortcuts offline and survives copying a layout',async t=>{
  const ui=await dashboard(t,1440,900);
  const {page,click,$,key,resize,external,saved,reload}=ui;
  const first=$('#apps-loop .apps-item');
  const before=await first.getAttribute('href');
  await click('#single-button-edit-btn');
  await click('#apps-loop .apps-item .single-settings-handle');
  await $('[data-app-setting=name]').fill('Home library');
  await $('[data-app-setting=url]').fill('http://library.local:8090/');
  await $('[data-app-setting=url]').blur();
  await click('.shortcut-appearance summary');
  await $('[data-setting=iconSource]').selectOption('library');
  const controls=page.locator('.local-art-grid button');
  assert.ok(await controls.count()>=100);
  await page.waitForFunction(()=>[...document.querySelectorAll('.local-art-grid img')].every(el=>el.naturalWidth>0));
  await page.waitForFunction(()=>[...document.querySelectorAll('.local-art-grid svg')].every(el=>el.getBBox().width>0));
  const search=$('#art-search');
  await search.fill('missing icon');
  assert.equal(await controls.count(),0);
  await search.fill('immich');
  await key('Enter');
  assert.ok(await $('#shortcut-preview [data-artwork=art-immich]').count());
  await search.fill('github');
  await key('ArrowDown');
  await key('Enter');
  assert.ok(await $('#shortcut-preview [data-artwork=mark-github-icon]').count());
  await resize(320,640);
  assert.ok(await $('.local-art-grid').evaluate(el=>el.scrollWidth<=el.clientWidth+1));
  await search.fill('immich');
  await key('Enter');
  await click('#widget-settings-close-btn');
  await nameLayout(ui,'Icon layout');
  const slot=(await saved('workspace_v1')).layouts[0].slots.find(item=>item.app?.name==='Home library');
  assert.equal(slot.appearance.libraryIcon,'art-immich');
  await click('#single-button-edit-btn');
  await reload();
  assert.notEqual(await first.getAttribute('href'),before);
  assert.equal(await first.getAttribute('href'),'http://library.local:8090/');
  await createPage(ui,'Links with icons','layout:'+(await saved('workspace_v1')).layouts[0].id);
  await page.waitForFunction(()=>[...document.querySelectorAll('#apps-loop svg[data-artwork=art-immich]')].some(el=>el.getBoundingClientRect().width>0&&el.getBBox().width>0));
  assert.deepEqual(external,[]);
});

test('glass shortcuts respect hidden labels before and after reloading',async t=>{
  const {page,click,key,$,reload}=await dashboard(t);
  await click('#settings-icon');
  await click('[data-settings-target=settings-apps-section]');
  await $('#icon-label-visibility-select').selectOption('hidden');
  await key('Escape');
  const labels=page.locator('#apps-loop [data-brand] .apps-text:visible');
  assert.equal(await labels.count(),0);
  await reload();
  assert.equal(await labels.count(),0);
  const geometry=await $('.apps-item').evaluate(el=>{
    const card=el.getBoundingClientRect(),mark=el.querySelector('.app-mark').getBoundingClientRect();
    return Math.abs(mark.y+mark.height/2-card.y-card.height/2);
  });
  assert.ok(geometry<2);
  await page.waitForFunction(()=>JSON.parse(localStorage.dashboard_launch_geometry_v1)?.tiles.every(tile=>tile[7]===1));
});

test('AI providers stay separate across chats, tabs, changed endpoints and portable backups',async t=>{
  const {page,$,click,key,reload,saved}=await dashboard(t,1440,900,withAi);
  const seen=[];
  const endpoints=[
    ['openai','api.openai.com','/v1/responses','responses','azure-fixture'],
    ['anthropic','api.anthropic.com','/v1/messages','messages','sonnet-fixture'],
    ['custom','private-llm.test','/v1/chat/completions','chat','custom-fixture']
  ];
  for (const [id,host,path,format,model] of endpoints) {
    await page.route('https://'+host+'/**',async route=>{
      const r=route.request();
      const url=new URL(r.url());
      const header=await r.headerValue(format==='messages'?'x-api-key':'authorization');
      seen.push({id,url:url.href,path:url.pathname,header,body:r.postData()||'',referer:await r.headerValue('referer')});
      if (r.method()==='GET') return route.fulfill({json:{data:[{id:model},{id:'embedding-sample'}]}});
      const text='**Reply from '+id+'**';
      const packets=format==='responses'?[{type:'response.output_text.delta',delta:text},{type:'response.completed'}]:
        format==='messages'?[{type:'content_block_delta',delta:{type:'text_delta',text}},{type:'message_stop'}]:
        [{choices:[{delta:{content:text},finish_reason:'stop'}]}];
      return route.fulfill({contentType:'text/event-stream',body:packets.map(x=>'data: '+JSON.stringify(x)+'\n\n').join('')});
    });
    await click('#settings-icon');
    await click('[data-settings-target=settings-ai-section]');
    const choices=page.locator('#ai-services [data-provider]');
    assert.deepEqual(await choices.evaluateAll(list=>list.map(item=>item.dataset.provider)),['gemini','openai','anthropic','custom']);
    await click('#ai-services [data-provider="'+id+'"]');
    if (id==='custom') {
      assert.ok(await $('#openai-api-key').isDisabled());
      const base=$('#ai-base');
      await base.fill('http://remote.example/v1');
      await base.blur();
      assert.equal(await base.getAttribute('aria-invalid'),'true');
      await base.fill('https://'+host+'/v1/chat/completions');
      await base.blur();
      assert.equal(await base.inputValue(),'https://'+host+'/v1');
    }
    assert.equal(await $('#openai-api-key').inputValue(),'');
    assert.equal(await $('#ai-remember').isChecked(),false);
    if (id==='anthropic') await $('#ai-remember').check();
    await $('#openai-api-key').fill('fixture-for-'+id);
    await click('#refresh-ai-models');
    await page.waitForFunction(id=>document.getElementById('default-ai-model').value===id,model);
    await key('Escape');
    await reload();
    await click('.classic-ai-launcher');
    await $('.one-button-ai-input').fill('question about '+id);
    await key('Enter');
    await page.getByText('Reply from '+id,{exact:true}).waitFor();
    await key('Escape');
    const calls=seen.filter(call=>call.id===id);
    assert.equal(calls.length,2);
    assert.equal(calls[1].path,path);
    assert.ok(calls.every(c=>!c.referer&&c.header===(format==='messages'?'':'Bearer ')+'fixture-for-'+id));
    assert.ok(calls.every(c=>!c.url.includes('fixture-for-')&&!c.body.includes('fixture-for-')));
    assert.deepEqual([...calls[1].body.matchAll(/question about (\w+)/g)].map(m=>m[1]),[id]);
    assert.equal(JSON.parse(calls[1].body).model,model);
  }
  const data=JSON.stringify(await saved('ai_profiles_v1'));
  assert.ok(data.includes('fixture-for-anthropic'));
  assert.doesNotMatch(data,/fixture-for-(?:openai|custom|openrouter)/);
  await click('#settings-icon');
  await click('[data-settings-target=settings-ai-section]');
  await choose(page,'ai-protocol','responses');
  assert.equal(await $('#openai-api-key').inputValue(),'');
  await $('#openai-api-key').fill('private-server-key');
  await $('#openai-api-key').blur();
  await $('#ai-model-id').fill('fixture-manual');
  await click('#ai-model-apply');
  assert.equal(await $('#default-ai-model').inputValue(),'fixture-manual');
  await $('#ai-base').fill('https://alternate.private-llm.test/v1');
  await $('#ai-base').blur();
  assert.equal(await $('#openai-api-key').inputValue(),'');
  assert.ok(!await page.evaluate(()=>sessionStorage.dashboard_ai_tab_v1.includes('private-server-key')));
  await click('[data-settings-target=settings-backup-section]');
  const download=page.waitForEvent('download');
  await click('#export-settings-btn');
  const file=await fs.readFile(await (await download).path(),'utf8');
  assert.doesNotMatch(file,/fixture-for-|private-server-key|private-llm\.test|ai_profiles_v1/);
  assert.match(file,/Reply from anthropic/);
  const second=await page.context().newPage();
  await second.goto(origin);
  await second.click('#settings-icon');
  await second.click('[data-settings-target=settings-ai-section]');
  await second.click('#ai-services [data-provider=openai]');
  assert.equal(await second.locator('#openai-api-key').inputValue(),'');
  await second.click('#ai-services [data-provider=anthropic]');
  assert.equal(await second.locator('#openai-api-key').inputValue(),'fixture-for-anthropic');
  await second.click('#ai-forget');
  await second.close();
  await click('[data-settings-target=settings-ai-section]');
  await click('#ai-services [data-provider=openai]');
  assert.equal(await $('#openai-api-key').inputValue(),'fixture-for-openai');
  await click('#ai-services [data-provider=anthropic]');
  assert.equal(await $('#openai-api-key').inputValue(),'');
  assert.doesNotMatch(JSON.stringify(await saved('ai_profiles_v1')),/fixture-for-/);
});

test('weather follows current location on first visit and after moving, respects forget and never sends exact GPS',async t=>{
  const locations=[];
  const ui=await dashboard(t,1915,920,withWeather,{
    geolocation:{latitude:52.23648,longitude:-1.68741},
    permissions:['geolocation'],
    beforeOpen:page=>page.route('https://api.open-meteo.com/**',route=>{
      const query=new URL(route.request().url()).searchParams;
      const latitude=Number(query.get('latitude')),longitude=Number(query.get('longitude'));
      locations.push([latitude,longitude]);
      return route.fulfill({json:{latitude,longitude,current_weather:{
        is_day:1,temperature:latitude>52?8:16,weathercode:3,windspeed:15
      }}});
    })
  });
  const {page,$,click,reload,external}=ui;
  const widget=$('.one-button-weather-widget');
  await $('.weather-temp').waitFor();
  assert.equal(await widget.getAttribute('data-place'),'Current location');
  assert.deepEqual(locations,[[52.24,-1.69]]);
  assert.equal(await $('.weather-temp').innerText(),'8°C');
  for (const [sel,min] of [['.weather-temp',26],['.weather-desc',13],['.one-button-time-value',80],['.one-button-time-date',17]]) {
    assert.ok(await $(sel).evaluate(el=>parseFloat(getComputedStyle(el).fontSize))>=min,sel);
  }
  await reload();
  await $('.one-button-weather-widget[aria-busy=false] .weather-temp').waitFor();
  assert.equal(locations.length,1);
  await page.context().setGeolocation({latitude:48.86558,longitude:2.33284});
  await reload();
  await page.waitForFunction(()=>document.querySelector('.weather-temp')?.textContent==='16°C');
  assert.deepEqual(locations,[[52.24,-1.69],[48.87,2.33]]);
  await page.evaluate(()=>{
    window.weatherTransitions=[];
    const animate=Element.prototype.animate;
    Element.prototype.animate=function(frames,...args){
      if (this.id==='weather-panel') window.weatherTransitions.push(Number(frames.at(-1).opacity));
      return animate.call(this,frames,...args);
    };
  });
  await click('.weather-temp');
  await $('#weather-panel[open]').waitFor();
  await page.keyboard.press('Escape');
  await $('#weather-panel').waitFor({state:'hidden'});
  assert.deepEqual(await page.evaluate(()=>window.weatherTransitions),[1,0]);
  await page.emulateMedia({reducedMotion:'reduce'});
  await click('.weather-temp');
  await click('#change-location');
  assert.deepEqual(await page.evaluate(()=>window.weatherTransitions),[1,0]);
  await click('.forget-weather');
  await $('.weather-setup').waitFor();
  await reload();
  await $('.weather-setup').waitFor();
  assert.equal(await page.evaluate(()=>localStorage.dashboard_weather_mode),'off');
  assert.equal(locations.length,2);
  assert.deepEqual(external,[]);
});

test('declining location leaves a city picker and does not look up a place by IP',async t=>{
  const {page,$,external,click}=await dashboard(t,390,800,withWeather);
  await page.getByText('Choose a city',{exact:false}).first().waitFor();
  assert.ok(await $('.retry-forecast').isHidden());
  await click('.weather-setup');
  await $('dialog[open] .device-location').waitFor();
  assert.equal(await $('dialog[open] input').inputValue(),'');
  assert.deepEqual(external,[]);
});

test('wallpaper gallery keeps the page scope, indicates the active photo and confirms a shared change',async t=>{
  const ui=await dashboard(t,1440,900,{dashboard_settings_global:{background:'./assets/dunes.webp'}});
  const {page,click,$,key,saved,reload,external}=ui;
  const gallery=async()=>{
    await click('#settings-icon');
    await click('[data-settings-target=settings-background-section]');
  };
  const active=()=>$('#background-options [aria-pressed=true]').getAttribute('data-bg');
  await createPage(ui,'Two','launcher');
  await click('#page-next');
  await page.locator('body.changing-page').waitFor({state:'detached'});
  await gallery();
  assert.equal(await page.locator('#background-options .background-option:not(.shuffle-card)').count(),11);
  await click('#scene-page');
  await click('#background-options [data-bg="./assets/aurora.webp"]');
  assert.equal(await active(),'./assets/aurora.webp');
  await click('#background-options [data-bg="./assets/scene-ripples.webp"]');
  assert.equal(await active(),'./assets/scene-ripples.webp');
  assert.equal((await saved('workspace_v1')).views.home.scene,'scene-ripples');
  assert.equal((await saved('settings_global')).background,'./assets/dunes.webp');
  await key('Escape');
  await reload();
  assert.match(await page.evaluate(()=>getComputedStyle(document.body).backgroundImage),/scene-ripples\.webp/);
  await gallery();
  await click('.shuffle-card');
  await click('dialog.confirm-action[open] .dialog-actions [data-dismiss]');
  assert.equal(await active(),'./assets/scene-ripples.webp');
  await click('[data-settings-target=settings-background-playlist-section]');
  assert.ok(await $('#share-wallpaper').isVisible());
  await click('#share-wallpaper');
  assert.equal((await saved('workspace_v1')).views.home.scene,'');
  assert.match(await page.evaluate(()=>getComputedStyle(document.body).backgroundImage),/dunes\.webp/);
  assert.deepEqual(external,[]);
});

test('website icons stay local and show the correct square of artwork across viewport sizes',async t=>{
  const {page,$,click,reload,resize,external}=await dashboard(t,1390,830);
  const strip=require('../features/website-icons.json');
  await click('#edit-shortcut');
  await $('#site-category-choice:enabled').waitFor();
  const icon='[data-artwork="site-currys"]';
  const inspect=async selector=>{
    const el=$(selector+' '+icon);
    await el.waitFor();
    const box=await el.evaluate(async img=>{
      await img.decode();
      const style=getComputedStyle(img);
      return {slots:img.naturalWidth/img.naturalHeight,fit:style.objectFit,
        x:parseFloat(style.objectPosition),square:style.width===style.height};
    });
    assert.equal(box.fit,'cover');
    assert.ok(box.square);
    assert.equal(box.slots,strip.length);
    assert.equal(Math.round(box.x*(strip.length-1)/100),strip.indexOf('currys'));
  };
  await $('#filter-popular').fill('mydcg');
  await page.waitForFunction(()=>document.querySelector('#app-suggestions svg[data-artwork="site-mydcg"]')?.getBBox().width>0);
  await $('#filter-popular').fill('currys');
  await inspect('#app-suggestions');
  await click('#app-suggestions [aria-label="Currys"]');
  await click('#shortcut-form .primary');
  await click('#single-button-edit-btn');
  await inspect('#apps-loop');
  await resize(390,844);
  await inspect('#apps-loop');
  await reload();
  await inspect('#apps-loop');
  assert.deepEqual(external,[]);
});

test('home server shortcuts use private addresses, local artwork and exact path matching',async t=>{
  const {page,$,click,reload,resize,external}=await dashboard(t,360,740);
  const browse=async()=>{
    await click('#edit-shortcut');
  await $('#site-category-choice:enabled').waitFor();
  };
  await browse();
  // Keep the pointer outside the grid so scrolling cannot trigger a hover fade.
  await page.mouse.move(2,2);
  await click('#site-category-choice');
  await click('#site-category-list [role=option]:has-text("Home server")');
  for (const name of ['Overseerr','Immich','PlexPoint','ZimaOS','Seerr','Tautulli','FileFlows','Home Assistant']) {
    const button=$('#app-suggestions [aria-label="'+name+'"]');
    await button.scrollIntoViewIfNeeded();
    await button.locator('.local-art').waitFor();
    assert.equal(await button.evaluate(el=>getComputedStyle(el).backgroundColor),'rgba(0, 0, 0, 0)',name);
  }
  await $('#filter-popular').fill('Image');
  await click('#app-suggestions [aria-label="Immich"]');
  assert.equal(await $('[name=address]').inputValue(),'');
  assert.equal(await $('[name=label]').inputValue(),'Immich');
  await $('[name=address]').fill('http://photos.test:2283');
  await click('#queue-shortcut');
  const immich='#app-suggestions [aria-label="Immich"]';
  assert.equal(await $(immich).getAttribute('aria-pressed'),'true');
  await $('#filter-popular').fill('Immich');
  assert.equal(await $(immich).getAttribute('aria-pressed'),'true');
  await click(immich);
  assert.equal(await $(immich).getAttribute('aria-pressed'),'false');
  await click(immich);
  await $('[name=address]').fill('http://photos.test:2283');
  await click('#queue-shortcut');
  await click('#shortcut-form .primary');
  await click('#single-button-edit-btn');
  const art=$('.apps-item[aria-label="Immich"] [data-artwork="site-immich"]');
  await art.waitFor();
  await reload();
  await art.waitFor();
  await page.waitForFunction(()=>document.querySelector('.apps-item [data-artwork="site-immich"]')?.getBBox().width>0);
  await resize(1440,900);
  await browse();
  await $('#filter-popular').fill('Flights');
  await click('#app-suggestions [aria-label="Google Flights"]');
  await click('#shortcut-selection span button:first-child');
  await $('[name=address]').fill('https://www.google.com/');
  assert.equal(await $('[name=label]').inputValue(),'');
  await click('#shortcut-form .primary');
  await click('#single-button-edit-btn');
  await $('.apps-item[aria-label=Google] [data-artwork="site-google"]').waitFor();
  assert.deepEqual(external,[]);
});

test('carousel arrows wrap, animate, accept swipes and remain clear of the grid and edit mode',async t=>{
  const ui=await dashboard(t,1440,900);
  const {page,$,key,click,resize}=ui;
  assert.ok(await $('#page-next').isHidden());
  await createPage(ui,'Work','launcher');
  const title=()=>page.title();
  assert.match(await title(),/^Work/);
  const arrows=async()=>{
    for (const selector of ['#page-previous','#page-next']) {
      await $(selector).waitFor();
      assert.ok(await $(selector).evaluate(el=>{
        const {left,right,top,bottom}=el.getBoundingClientRect();
        const middle=document.elementFromPoint((left+right)/2,(top+bottom)/2);
        return middle?.closest('button')===el && [...document.querySelectorAll('#apps [data-id]:not(.other-page)')].every(item=>{
          const b=item.getBoundingClientRect();
          return left>=b.right || right<=b.left || top>=b.bottom || bottom<=b.top;
        });
      }),selector);
    }
  };
  const settled=()=>page.waitForFunction(()=>!document.body.classList.contains('changing-page'));
  await arrows();
  await page.evaluate(()=>{
    window.slides=[];
    const original=Element.prototype.animate;
    Element.prototype.animate=function(frames,...args) {
      if (frames[0]?.translate) window.slides.push([frames[0].translate,frames[1].translate]);
      return original.call(this,frames,...args);
    };
  });
  await click('#page-next');
  assert.equal(await title(),'Dashboard X');
  assert.ok(await page.evaluate(()=>window.slides.some(([from])=>from==='100vw 0')));
  // Reverse direction while an outgoing animation may still be playing.
  await click('#page-previous');
  await settled();
  assert.match(await title(),/^Work/);
  assert.equal(await page.locator('.page-leaving').count(),0);
  assert.equal(await page.locator('#apps [data-id]:not(.other-page)[inert]').count(),0);
  await key('Alt+PageUp');
  await settled();
  assert.equal(await title(),'Dashboard X');
  await click('#single-button-edit-btn');
  await arrows();
  await click('#single-button-edit-btn');
  await page.emulateMedia({reducedMotion:'reduce'});
  await page.evaluate(()=>{window.slides=[]});
  await resize(320,740);
  await arrows();
  assert.ok((await $('#dock-actions').boundingBox()).width<=96);
  for (const button of ['#settings-icon','#user-profile-pic','#single-button-edit-btn']) assert.ok(await $(button).isVisible());
  await click('#settings-icon');
  await $('#settings-panel.open').waitFor();
  await key('Escape');
  await $('#settings-icon:focus').waitFor();
  const swipe=async(target,from,to)=>$(target).evaluate((el,[from,to])=>{
    const touch=x=>({clientX:x,clientY:200});
    for (const type of ['touchstart','touchend']) el.dispatchEvent(Object.assign(new Event(type,{bubbles:true}),
      {touches:[touch(from)],changedTouches:[touch(to)]}));
  },[from,to]);
  await swipe('#main-search',275,75);
  assert.equal(await title(),'Dashboard X');
  await swipe('#container',315,75);
  assert.equal(await title(),'Dashboard X','Leave edge swipes to the browser');
  await swipe('#container',275,75);
  assert.match(await title(),/^Work/);
  await swipe('#container',75,275);
  assert.equal(await title(),'Dashboard X');
  assert.deepEqual(await page.evaluate(()=>window.slides),[]);
});

for (const touch of [false,true]) test('smallest shortcuts, search, clock and weather have separate centred controls '+(touch?'on touch':'with a mouse'),async t=>{
  const ui=await dashboard(t,1440,900,withWeather, {hasTouch:touch});
  const {page,$,click,resize,reload,key}=ui;
  await page.evaluate(()=>{
    const small=Object.fromEntries([...document.querySelectorAll('#apps [data-id]')].filter(el=>el.offsetWidth>0)
      .map((el,i)=>[el.dataset.id,{x:0,y:i*5,w:.1,h:.1}]));
    localStorage.dashboard_workspace_v1=JSON.stringify({version:1,pages:[{id:'home',name:'Home'}],assigned:{},
      start:'home',views:{home:{mode:'grid',desktop:small,phone:small,tablet:small}},layouts:[]});
  });
  await reload();
  await click('#single-button-edit-btn');
  for (const width of [1440,320,820]) {
    await resize(width,800);
    const issues=await page.evaluate(()=>{
      const failures=[];
      for (const card of document.querySelectorAll('#apps [data-id]')) {
        if (!card.offsetWidth) continue;
        const type=card.dataset.widgetType;
        const [w,h]=({app:[94,82],time:[194,86],weather:[145,60],search:[244,51]})[type]||[92,64];
        const bounds=card.getBoundingClientRect();
        const scale=Number(getComputedStyle(card).scale);
        if (!(scale>0) || bounds.width/scale<w-1 || bounds.height/scale<h-1) failures.push([type,'size',bounds.width,bounds.height]);
        const buttons=[...card.querySelectorAll(':scope > :is(.card-more,.single-resize-handle,.single-settings-handle,.tile-grip)')].filter(b=>b.offsetWidth);
        if(!buttons.some(b=>b.matches('.card-more'))||!buttons.some(b=>b.matches('.single-resize-handle'))) failures.push([type,'missing']);
        const previous=[];
        for (const btn of buttons) {
          const r=btn.getBoundingClientRect(), x=r.x+r.width/2, y=r.y+r.height/2;
          if(r.width/scale<23.9 || r.height/scale<23.9 || r.left<bounds.left-1 || r.top<bounds.top-1 || r.right>bounds.right+1 || r.bottom>bounds.bottom+1) failures.push([type,btn.className,'outside']);
          if (previous.some(b=>b.left<r.right&&b.right>r.left&&b.top<r.bottom&&b.bottom>r.top)) failures.push([type,btn.className,'overlap']);
          previous.push(r);
          if (y>1 && y<innerHeight-72 && !btn.contains(document.elementFromPoint(x,y))) failures.push([type,btn.className,'covered']);
          const glyph=btn.querySelector('i')?.getBoundingClientRect();
          if (glyph && (Math.abs(x-glyph.x-glyph.width/2)>1.1 || Math.abs(y-glyph.y-glyph.height/2)>1.1)) failures.push([type,btn.className,'off centre']);
        }
      }
      return failures;
    });
    assert.deepEqual(issues,[],width+'px '+JSON.stringify(issues));
    await revealCard(page,$('.one-button-search-widget'));
    await cardSettings($('.one-button-search-widget'),page);
    await $('#widget-settings-modal.open').waitFor();
    await key('Escape');
  }
});

test('Drive can sign in alone and Calendar opt-in is independent, read-only and synchronised across tabs',async t=>{
  const {page,$,click,reload}=await dashboard(t,1440,900,withCalendar);
  const calendar='https://www.googleapis.com/auth/calendar.events.readonly';
  const drive='https://www.googleapis.com/auth/drive.appdata';
  const calls=[];
  await page.context().route('https://accounts.google.com/gsi/client',route=>route.fulfill({contentType:'text/javascript',body:`
    window.requests=[];
    window.google={accounts:{oauth2:{initTokenClient:config=>({requestAccessToken(options){
      window.requests.push({...options,initialScope:config.scope});
      config.callback({access_token:'test-'+window.requests.length,expires_in:3600,scope:options.scope});
    }})}}};
  `}));
  await page.context().route('https://www.googleapis.com/oauth2/v3/userinfo',route=>route.fulfill({json:{name:'Drive test',email:'drive@example.test'}}));
  await page.context().route('https://www.googleapis.com/calendar/**',route=>{
    calls.push(route.request().method());
    return route.fulfill({json:{items:[]}});
  });
  await click('#user-profile-pic');
  await $('#cloud-auth-btn').waitFor();
  const toggle=$('#cloud-calendar-enabled');
  assert.ok(!await toggle.isChecked());
  await click('#cloud-auth-btn');
  await $('#cloud-user-card:has-text("Drive test")').waitFor();
  const first=await page.evaluate(()=>window.requests[0]);
  assert.ok(first.scope.includes(drive) && !first.scope.includes('calendar') && !first.initialScope.includes('calendar'));
  assert.equal(first.include_granted_scopes,false);
  assert.ok(await $('#cloud-upload-btn').isVisible());
  assert.ok(await $('#cloud-grant-btn').isHidden());
  assert.equal(await $('[data-access=calendar]').textContent(),'Off');
  const other=await page.context().newPage();
  await other.goto(origin);
  await other.locator('body:not(.dashboard-layout-pending) #user-profile-pic[title="Drive test"]').waitFor();
  await other.locator('#user-profile-pic').click();
  await other.locator('#cloud-auth-btn').waitFor();
  assert.deepEqual(calls,[]);
  await toggle.check();
  const grant=await page.evaluate(()=>window.requests[1]);
  assert.ok(grant.scope.includes(calendar) && grant.scope.includes(drive));
  assert.equal(grant.prompt,'consent');
  await other.locator('[data-access=calendar]:text("Read only")').waitFor();
  await other.waitForFunction(()=>document.querySelector('#cloud-calendar-enabled').checked);
  await other.keyboard.press('Escape');
  await other.locator('.classic-calendar-launcher').click();
  await other.locator('.calendar-mode-toggle').first().waitFor();
  await other.waitForFunction(()=>performance.getEntriesByType('resource').some(r=>r.name.includes('googleapis.com/calendar/')));
  assert.ok(calls.length && calls.every(v=>v==='GET'));
  await toggle.uncheck();
  await other.keyboard.press('Escape');
  await other.locator('#user-profile-pic').click();
  await other.locator('[data-access=calendar]:text("Off")').waitFor();
  assert.ok(await other.locator('#cloud-upload-btn').isVisible());
  await other.close();
  const count=calls.length;
  await reload();
  await click('#user-profile-pic');
  await $('#cloud-auth-btn').waitFor();
  assert.ok(!await toggle.isChecked());
  assert.equal(calls.length,count);
  assert.ok(await $('#cloud-upload-btn').isVisible());
});

test('a custom AI service changed in a different tab requires review and retires the old tab key',async t=>{
  const {page,$,click}=await dashboard(t);
  const requested=[];
  await page.context().route('https://*.example.test/**',async route=>{
    requested.push([route.request().url(),await route.request().headerValue('authorization')]);
    await route.fulfill({json:{data:[{id:'new-service-model'}]}});
  });
  const settings='[data-settings-target=settings-ai-section]';
  await click('#settings-icon');
  await click(settings);
  await click('#ai-services [data-provider=custom]');
  await $('#ai-base').fill('https://first.example.test/v1');
  await $('#ai-base').blur();
  await $('#openai-api-key').fill('first-fixture');
  await $('#openai-api-key').blur();
  const other=await page.context().newPage();
  await other.goto(origin);
  await other.click('#settings-icon');
  await other.click(settings);
  const endpoint=other.locator('#ai-base');
  await endpoint.waitFor();
  assert.equal(await endpoint.inputValue(),'https://first.example.test/v1');
  assert.equal(await other.locator('#openai-api-key').inputValue(),'');
  // A path change on the same host can switch to another recipient.
  await endpoint.fill('https://first.example.test/alternate/v1');
  await endpoint.blur();
  const review=$('#ai-confirm-server');
  await review.waitFor();
  assert.equal(await $('#ai-base').inputValue(),'https://first.example.test/alternate/v1');
  assert.ok(await $('#openai-api-key').isDisabled());
  assert.equal(await $('#openai-api-key').inputValue(),'');
  assert.doesNotMatch(await page.evaluate(()=>sessionStorage.dashboard_ai_tab_v1),/first-fixture/);
  await click('#refresh-ai-models');
  assert.ok(await review.evaluate(el=>el===document.activeElement));
  assert.deepEqual(requested,[]);
  await review.click();
  assert.ok(await $('#openai-api-key').isEnabled());
  await $('#openai-api-key').fill('second-fixture');
  await click('#refresh-ai-models');
  await page.waitForFunction(()=>document.querySelector('#default-ai-model').value==='new-service-model');
  assert.deepEqual(requested,[['https://first.example.test/alternate/v1/models','Bearer second-fixture']]);
  await other.close();
});

test('opening Edit fits tools around a full grid and keeps compact shortcut labels above their handles',async t=>{
  const state=previousPage();
  const {page,$,click,resize}=await dashboard(t,1915,920,{
    dashboard_apps_widgets:state.apps,dashboard_single_widget_settings:state.widgetSettings,
    dashboard_single_button_layout:state.widgetLayout,dashboard_unified_migration_v9:1,
    dashboard_pages_v1:{activePageId:'first',pages:[{id:'first',name:'Page 1',state}]}
  });
  for (const [width,height] of [[1915,920],[1600,900],[1440,900],[1366,768],[1280,720],[390,844],[320,640]]) {
    await resize(width,height);
    await click('#single-button-edit-btn');
    await page.waitForFunction(()=>document.querySelector('body.one-button-edit .card-more')?.offsetWidth>0);
    await page.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(()=>r()))));
    const shape=await page.evaluate(()=>{
      const tools=document.querySelector('#edit-tools');
      const panel=tools.getBoundingClientRect();
      const issues=[];
      for (const item of document.querySelectorAll('#apps [data-id]')) {
        const box=item.getBoundingClientRect();
        if (!box.width) continue;
        if (panel.width && panel.top<box.bottom && panel.bottom>box.top && panel.right>box.left && panel.left<box.right)
          issues.push([item.dataset.id,'covered']);
        if (item.matches('.apps-item.board-small')) {
          const label=getComputedStyle(item,'::after');
          if (label.content==='none'||!item.dataset.editLabel) issues.push([item.dataset.id,'no label']);
          for (const button of item.querySelectorAll(':scope > :is(.tile-grip,.single-resize-handle,.card-more)')) {
            if (button.offsetWidth && button.getBoundingClientRect().top+2<box.bottom-parseFloat(label.bottom)) issues.push([item.dataset.id,'control on label']);
          }
        }
      }
      if (tools.scrollWidth>tools.clientWidth+1) issues.push('horizontal overflow');
      const pair=['grid-undo','grid-redo'].map(id=>document.getElementById(id).getBoundingClientRect().top);
      if (pair[0]!==pair[1]) issues.push('split history');
      return {hidden:tools.hidden,issues};
    });
    assert.deepEqual(shape.issues,[],width+'px '+JSON.stringify(shape));
    assert.ok(!shape.hidden,width+'px should have the edit bar');
    assert.ok(await $('#edit-shortcut').isVisible());
    await click('#single-button-edit-btn');
  }
});

test('a narrow clock replaces its long date with a single compact date in both viewing and editing',async t=>{
  const {page,click,$}=await dashboard(t);
  const date=$('#time-widget .one-button-time-date');
  const style=await page.addStyleTag({content:'body #apps #time-widget {width:204px!important;height:108px!important}'});
  const check=async()=>{
    const state=await date.evaluate(el=>({
      full:parseFloat(getComputedStyle(el).fontSize),
      small:parseFloat(getComputedStyle(el,'::after').fontSize),
      label:el.dataset.short,
      compact:getComputedStyle(el,'::after').content,
      clipped:el.scrollWidth>el.clientWidth+1
    }));
    assert.equal(state.full,0);
    assert.ok(state.small>=12&&state.label&&state.compact!=='none'&&!state.clipped,JSON.stringify(state));
  };
  await check();
  await click('#single-button-edit-btn');
  await $('.card-more').waitFor();
  await check();
  await click('#single-button-edit-btn');
  await style.evaluate(el=>el.remove());
  assert.ok(await date.evaluate(el=>parseFloat(getComputedStyle(el).fontSize)>14 && getComputedStyle(el,'::after').content==='none'));
});

test('a failed forecast after travelling cannot label the last city as current',async t=>{
  let failed=false;
  const calls=[];
  const {page,$,click,reload}=await dashboard(t,1366,768,withWeather,{
    geolocation:{latitude:52.235,longitude:-1.685},permissions:['geolocation'],
    beforeOpen:page=>page.route('https://api.open-meteo.com/**',route=>{
      const url=new URL(route.request().url());
      const latitude=Number(url.searchParams.get('latitude')),longitude=Number(url.searchParams.get('longitude'));
      calls.push(latitude);
      if(failed) return route.abort();
      return route.fulfill({json:{latitude,longitude,current_weather:{is_day:1,temperature:latitude>50?9:26,weathercode:2,windspeed:10}}});
    })
  });
  const value=$('.one-button-weather-widget[aria-busy=false] .weather-temp');
  await value.waitFor();
  assert.equal(await value.textContent(),'9°C');
  await reload();
  await value.waitFor();
  assert.equal(calls.length,1);
  failed=true;
  await page.context().setGeolocation({latitude:41.15,longitude:-8.62});
  const failure=page.waitForEvent('requestfailed',r=>r.url().startsWith('https://api.open-meteo.com/'));
  await reload();
  await failure;
  await $('.one-button-weather-widget[aria-busy=false]').waitFor();
  assert.ok(await value.isHidden(),'A new location must never show the old reading');
  assert.equal(calls.at(-1),41.15);
  assert.ok(await $('.weather-setup').isVisible());
  failed=false;
  await page.evaluate(()=>window.dispatchEvent(new Event('online')));
  await value.waitFor();
  assert.equal(await value.textContent(),'26°C');
  await click('.weather-temp');
  await $('#weather-panel[open]').waitFor();
  assert.equal(await $('#weather-panel h2').textContent(),'Current location');
});

test('a pending or denied location prompt never exposes the previous device forecast',async t=>{
  let calls=0;
  const {page,$,reload}=await dashboard(t,1440,900,withWeather,{
    geolocation:{latitude:53.38,longitude:-1.47},permissions:['geolocation'],
    beforeOpen:page=>page.route('https://api.open-meteo.com/**',route=>{
      calls++;
      return route.fulfill({json:{latitude:53.38,longitude:-1.47,current_weather:{temperature:17,weathercode:3,is_day:1}}});
    })
  });
  const weather=$('.weather-temp');
  await weather.waitFor();
  await reload();
  await weather.waitFor();
  assert.equal(calls,1,'the device reading is now cached');
  await page.addInitScript(()=>Object.defineProperty(navigator,'geolocation',{configurable:true,value:{
    getCurrentPosition(_ok,deny) {window.refuseLocation=()=>deny({code:1});}
  }}));
  await reload();
  await page.waitForFunction(()=>window.refuseLocation!=null);
  assert.ok(await weather.isHidden());
  await page.evaluate(()=>window.refuseLocation());
  await $('.weather-setup:has-text("Choose a city")').waitFor();
  assert.ok(await weather.isHidden());
  await page.waitForFunction(()=>new Promise(resolve=>{
    const request=indexedDB.open('dashboard-cache',1);
    request.onsuccess=()=>{
      const db=request.result;
      const read=db.transaction('responses').objectStore('responses').get('weather');
      read.onsuccess=()=>{db.close();resolve(!read.result);};
    };
  }));
  assert.equal(calls,1);
});

test('the forecast transaction completes before the first reading, but a failed write still shows weather',async t=>{
  const {page,$,reload}=await dashboard(t,1440,900,withWeather,{
    geolocation:{latitude:51.37,longitude:-0.11},permissions:['geolocation'],
    beforeOpen:async page=>{
      await page.addInitScript(()=>{
        const put=IDBObjectStore.prototype.put;
        IDBObjectStore.prototype.put=function(value,key) {
          if (this.name==='responses' && key==='weather') {
            if (sessionStorage.blockForecast) throw new DOMException('Storage full','QuotaExceededError');
            this.transaction.addEventListener('complete',()=>{
              window.committedBeforeReading=!document.querySelector('.weather-temp');
            });
          }
          return put.apply(this,arguments);
        };
      });
      await page.route('https://api.open-meteo.com/**',route=>{
        const coords=new URL(route.request().url()).searchParams;
        const latitude=Number(coords.get('latitude')),longitude=Number(coords.get('longitude'));
        return route.fulfill({json:{latitude,longitude,current_weather:{temperature:latitude>50?12:24,weathercode:1,is_day:1}}});
      });
    }
  });
  const value=$('.one-button-weather-widget[aria-busy=false] .weather-temp');
  await value.waitFor();
  assert.equal(await value.textContent(),'12°C');
  await page.waitForFunction(()=>window.committedBeforeReading!==undefined);
  assert.equal(await page.evaluate(()=>window.committedBeforeReading),true);
  await page.evaluate(()=>{sessionStorage.blockForecast='1';});
  await page.context().setGeolocation({latitude:40.8,longitude:0.74});
  await reload();
  await value.waitFor();
  assert.equal(await value.textContent(),'24°C');
  assert.equal(await page.evaluate(()=>window.committedBeforeReading),undefined);
});

test('setup links open the requested panel once and keep the browser address clean',async t=>{
  const {page,$,key,reload}=await dashboard(t,1440,900);
  for (const [panel,selector] of [
    ['server','#settings-server-section'],['account','#settings-backup-section'],
    ['designs','#page-create [data-design="simple"]'],['layouts','#page-manager [data-tab=layouts][aria-pressed=true]']
  ]) {
    await page.goto(origin+'?mode=fixture&setup='+panel+'#preserve');
    await $(selector).waitFor();
    assert.equal(page.url(),origin+'?mode=fixture#preserve');
    await key('Escape');
    await reload();
    assert.equal(await $('dialog[open],#settings-panel.open').count(),0);
    assert.equal(await page.locator('.apps-item:visible').count(),5);
  }
});

test('an imported layout can start a new page directly without modifying Home',async t=>{
  const {page,$,click,resize,saved}=await dashboard(t,390,844);
  await page.goto(origin+'?setup=layouts');
  const layout={id:'test',name:'Mountain links',slots:[
    {id:'app1',type:'app',app:{name:'First link',url:'https://example.org/'}}
  ],view:{mode:'grid',columns:5,style:'glass'}};
  await $('#page-manager input[type=file]').setInputFiles({
    name:'saved.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify({format:'dashboard-layout',version:1,layout}))
  });
  await click('.confirm-action .primary');
  await $('.saved-layout .layout-add').waitFor();
  for (const width of [320,430,610,650,1366]) {
    await resize(width,740);
    assert.ok(await $('.saved-layout').evaluate(el=>el.scrollWidth<=el.clientWidth+1 && [...el.querySelectorAll('button')].every(btn=>btn.scrollWidth<=btn.clientWidth+1)),String(width));
  }
  await click('.saved-layout .layout-add');
  assert.equal(await $('#page-create input[name=title]').inputValue(),'Mountain links');
  assert.ok(await $('#page-create [data-design^="layout:"][aria-pressed=true]').count());
  await click('#page-create .primary');
  await $('a.apps-item[href^="https://example.org/"]:visible').waitFor();
  assert.equal((await saved('workspace_v1')).pages.length,2);
  assert.equal(await page.locator('a.apps-item:visible').count(),1);
  await click('#page-previous');
  await page.waitForFunction(()=>!document.body.classList.contains('changing-page') && document.querySelectorAll('a.apps-item:not(.other-page)').length===5);
  assert.equal(await $('a.apps-item[href^="https://example.org/"]').isVisible(),false);
});

test('widget batches survive filtering and add together with distinct slots',async t=>{
  const {page,$,click,reload,resize}=await dashboard(t);
  await click('#single-button-add-btn');
  await click('#picker-multiple');
  const pick=type=>click('.widget-picker-item[data-widget-type="'+type+'"]');
  await pick('notes');
  await $('#widget-category').selectOption('Clocks & timers');
  await pick('analog');
  await $('#widget-picker-search').fill('notes');
  assert.equal(await $('.widget-picker-item[data-widget-type=notes]').getAttribute('aria-pressed'),'true');
  await click('#picker-picks button');
  assert.equal(await $('#picker-add').innerText(),'Add 1 widget');
  await pick('notes');
  await resize(320,640);
  assert.ok(await $('.widget-picker-panel').evaluate(el=>el.scrollWidth<=el.clientWidth+1));
  assert.equal(await $('#picker-add').innerText(),'Add 2 widgets');
  await click('#picker-add');
  for (const check of [0,1]) {
    if (check) await reload();
    const [a,b]=await Promise.all(['notes','analog'].map(type=>$('.one-button-widget[data-widget-type="'+type+'"]').boundingBox()));
    assert.ok(a && b && (a.x+a.width<=b.x||b.x+b.width<=a.x||a.y+a.height<=b.y||b.y+b.height<=a.y));
  }
});

for (const pages of [false,true]) test('Drive restores private access without copying the admin code '+(pages?'Pages':'Server'),async t=>{
  const env=await require('./server-fixture.cjs').fixture({pages,tls:true});
  t.after(()=>env.close());
  let saved;
  async function device() {
    const c=await browser.newContext({ignoreHTTPSErrors:true,serviceWorkers:'block'});
    t.after(()=>c.close());
    c.setDefaultTimeout(7000);
    await c.route(url=>url.origin!==env.origin,async route=>{
      const r=route.request(),url=new URL(r.url());
      if (url.host!=='www.googleapis.com') return route.abort();
      if (url.pathname.endsWith('/userinfo')) return route.fulfill({json:{sub:'account1',email:'owner@example.test',name:'Owner'}});
      if (url.pathname.startsWith('/upload/')) {
        const parts=r.postData().split('--'+r.headers()['content-type'].split('boundary=')[1]);
        assert.ok(!r.postData().includes(env.code));
        saved=JSON.parse(parts[2].split('\r\n\r\n')[1]);
        return route.fulfill({json:{id:'link'}});
      }
      if (url.pathname.endsWith('/link')) return route.fulfill({json:saved});
      return route.fulfill({json:{files:saved && url.searchParams.get('q')?.includes('private-access')?[{id:'link',name:'dashboard-private-access-v1.json'}]:[]}});
    });
    await c.addInitScript(()=>{
      if (localStorage.started) return;
      localStorage.started='1';
      localStorage.google_access_token='test-only';
      localStorage.google_token_expiry=String(Date.now()+3600000);
      localStorage.google_access_scopes='https://www.googleapis.com/auth/drive.appdata';
    });
    const p=await c.newPage();
    await p.goto(env.origin);
    await p.locator('#user-profile-pic[title=Owner]').waitFor();
    return p;
  }
  const settings=async p=>{
    await p.click('#settings-icon');
    await p.click('[data-settings-target=settings-server-section]');
  };
  const a=await device();
  await settings(a);
  await a.locator('#server-save-choice').waitFor();
  await a.fill('#server-code',env.code);
  await a.click('#server-login button[type=submit]');
  await a.locator('#server-drive:has-text("Unlink")').waitFor();
  assert.match(saved.key,/^[a-f0-9]{64}$/);
  const b=await device();
  await b.waitForFunction(()=>localStorage.dashboard_private_enabled==='yes');
  assert.ok(!await b.evaluate(key=>JSON.stringify(localStorage).includes(key),saved.key));
  await settings(b);
  await b.click('#server-lock');
  await b.waitForFunction(()=>localStorage.dashboard_private_enabled==='no');
  await b.reload();
  await settings(b);
  await b.locator('#server-restore').waitFor();
  await b.click('#server-restore');
  await b.locator('#server-drive:has-text("Unlink")').waitFor();
  await b.click('[data-settings-target=settings-backup-section]');
  await b.click('#cloud-auth-btn');
  await b.waitForFunction(()=>localStorage.dashboard_private_enabled==='no');
  await a.click('#server-drive');
  await a.locator('#server-drive:has-text("Save access")').waitFor();
  assert.equal(saved.key,null);
});
