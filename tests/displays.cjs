// Exercise the actual rendered dashboard while the same tab changes size.
// Use a temporary origin, disposable storage and no access to real accounts.
const {test,before,after}=require('node:test');
const assert=require('node:assert/strict');
const http=require('node:http');
const playwright=require('playwright');
const {readSite,serveSite}=require('../scripts/site.cjs');
const engine=process.env.DASH_BROWSER || 'chrome';
const chromium=['chrome','chromium','msedge'].includes(engine);
let server,origin,browser;
const desktop=[1920,920];
const screens=[desktop,[1536,728],[1366,648],[1280,610],[1060,585],[1059,720],[780,790],
  [620,625],[600,675],[599,750],[390,844],[320,568],[844,390],[568,320],[2560,1440],desktop];
before(async()=>{
  server=http.createServer(serveSite(readSite()));
  await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
  origin='http://127.0.0.1:'+server.address().port+'/';
  browser=await (chromium?playwright.chromium:playwright[engine]).launch(
    ['chrome','msedge'].includes(engine)?{channel:engine}:{});
});
after(async()=>{await browser?.close();server?.close();});
async function context(t,dpr=1) {
  const ctx=await browser.newContext({viewport:{width:desktop[0],height:desktop[1]},deviceScaleFactor:dpr,
    reducedMotion:'reduce',serviceWorkers:'block'});
  const errors=[];
  t.after(async()=>{await ctx.close();assert.deepEqual(errors,[]);});
  await ctx.route(url=>!url.href.startsWith(origin),route=>route.abort());
  await ctx.addInitScript(()=>Object.defineProperty(navigator,'geolocation',{configurable:true,value:{
    getCurrentPosition(ok,denied){queueMicrotask(()=>denied({code:1}));}
  }}));
  const p=await ctx.newPage();
  p.on('pageerror',error=>errors.push(error.message));
  p.setDefaultTimeout(4500);
  await p.goto(origin);
  await p.waitForSelector('body.board-layout:not(.dashboard-layout-pending) a.apps-item');
  await p.evaluate(()=>document.fonts.ready);
  return p;
}
const settled=p=>p.evaluate(()=>new Promise(done=>requestAnimationFrame(()=>requestAnimationFrame(()=>requestAnimationFrame(()=>done())))));
const resize=async(p,[width,height])=>{await p.setViewportSize({width,height});await settled(p);};
const click=(p,s)=>p.locator(s).first().click();
const edit=p=>click(p,'#single-button-edit-btn');
const state=p=>p.evaluate(()=>localStorage.getItem('dashboard_workspace_v1'));
async function inspect(p,label='') {
  const board=await p.evaluate(()=>{
    const rect=e=>{
      const {x,y,width:w,height:h}=e.getBoundingClientRect();
      return {x,y,w,h,id:e.dataset.id||e.id||e.className};
    };
    const visible=s=>[...document.querySelectorAll(s)].filter(el=>el.offsetWidth && el.offsetHeight);
    const hit=(a,b)=>a.x+.8<b.x+b.w&&b.x+.8<a.x+a.w&&a.y+.8<b.y+b.h&&b.y+.8<a.y+a.h;
    const problems=[];
    const tiles=visible('#apps [data-id]:not(.other-page)').map(rect);
    const controls=visible('#edit-tools,#dock-actions button,#user-profile-pic,#page-arrows button,.apps-heading,#app-filter,#app-groups').map(rect);
    for (const item of [...tiles,...controls]) {
      const {x,y,w,h}=item;
      if (x<-.5||y<-.5||x+w>innerWidth+.5||y+h>innerHeight+.5) problems.push(['outside',item]);
    }
    for (const [i,t] of tiles.entries()) {
      for (const other of tiles.slice(i+1).concat(controls)) if (hit(t,other)) problems.push(['overlap',t,other]);
    }
    const actions=visible('#edit-tools,#dock-actions button,#user-profile-pic,#page-arrows button,#app-filter,#shelf-actions button,#app-groups').map(rect);
    for (const [i,action] of actions.entries()) {
      for (const other of actions.slice(i+1)) if (hit(action,other)) problems.push(['controls overlap',action,other]);
    }
    const viewport=document.scrollingElement;
    if (viewport.scrollHeight>innerHeight+1||viewport.scrollWidth>innerWidth+1||scrollX||scrollY) problems.push(['scroll',viewport.scrollWidth,viewport.scrollHeight,scrollX,scrollY]);
    const hot=visible('#edit-tools')[0];
    if (hot) {
      const {x,w}=rect(hot);
      if (Math.abs(x+w/2-innerWidth/2)>1) problems.push(['edit bar not centred',x,w]);
    }
    return {tiles,problems,width:innerWidth,height:innerHeight,dpr:devicePixelRatio};
  });
  assert.deepEqual(board.problems,[],engine+' '+label+' '+board.width+'x'+board.height+' @'+board.dpr+': '+JSON.stringify(board.problems.slice(0,3)));
  return board;
}
async function addPage(p,key){
  await edit(p);
  await click(p,'#page-new');
  await click(p,'#page-create [data-design="'+key+'"]');
  await click(p,'#page-create .primary');
  await p.locator('#page-create').waitFor({state:'detached'});
  await p.mouse.move(1,1);
  await settled(p);
}
async function swap(p){
  await edit(p);
  await p.waitForSelector('.apps-item .card-more');
  const a=await p.locator('.apps-item:visible').nth(0).boundingBox();
  const b=await p.locator('.apps-item:visible').nth(1).boundingBox();
  await p.mouse.move(a.x+a.width/2,a.y+a.height/2);
  await p.mouse.down();
  await p.mouse.move(b.x+b.width*.56,b.y+b.height*.53,{steps:7});
  await p.mouse.up();
  await edit(p);
  await p.mouse.move(1,1);
  await settled(p);
}
test('high zoom keeps the arrows clear of the profile, settings and wrapped toolbar',async t=>{
  const p=await context(t,2);
  for (const preset of ['home','simple','plan']) {
    if (preset!=='home') await addPage(p,preset);
    for (const mode of ['view','edit']) {
      if (mode==='edit') await edit(p);
      const saved=await state(p);
      for (const size of [[768,320],[600,300],[540,266],[460,218],[384,195],[320,240],[320,180],[273,184],[640,146],desktop]) {
        await resize(p,size);
        const board=await inspect(p,preset+' '+mode);
        assert.ok(board.tiles.length);
        assert.equal(await state(p),saved);
      }
      if (mode==='edit') await edit(p);
    }
  }
});

test('the same tab preserves an edited grid across monitor, zoom and orientation changes',async t=>{
  const p=await context(t,1.25);
  const home=await inspect(p);
  assert.equal(home.tiles.length,7);
  await swap(p);
  const first=await inspect(p,'swapped');
  const box=(board,id)=>board.tiles.find(tile=>tile.id===id);
  assert.deepEqual(box(first,'app-1'),{...box(home,'app-2'),id:'app-1'});
  assert.deepEqual(box(first,'app-2'),{...box(home,'app-1'),id:'app-2'});
  for (const card of home.tiles.filter(card=>!['app-1','app-2'].includes(card.id))) assert.deepEqual(box(first,card.id),card);
  const saved=await state(p);
  assert.ok(saved);
  for (const size of screens) {
    await resize(p,size);
    const board=await inspect(p,'swapped');
    if (size[0]>900) {
      assert.equal(board.tiles.length,7);
      assert.ok(box(board,'app-1').x>box(board,'app-2').x);
    }
    assert.equal(await state(p),saved);
  }
  assert.deepEqual((await inspect(p)).tiles,first.tiles);
  if (chromium) {
    const cdp=await p.context().newCDPSession(p);
    for (const deviceScaleFactor of [1,1.25,1.5,1.75,2,2.5,1]) {
      await cdp.send('Emulation.setDeviceMetricsOverride',{width:Math.floor(1920/deviceScaleFactor),
        height:Math.floor(920/deviceScaleFactor),mobile:false,deviceScaleFactor});
      await settled(p);
      const next=await inspect(p,'DPI switch');
      assert.equal(next.dpr,deviceScaleFactor);
      assert.equal(await state(p),saved);
    }
    await cdp.send('Emulation.clearDeviceMetricsOverride');
    await cdp.detach();
    await resize(p,desktop);
  }
  await p.reload();
  await p.waitForSelector('body.board-layout:not(.dashboard-layout-pending)');
  assert.deepEqual((await inspect(p,'reloaded')).tiles,first.tiles);
});
test('every design keeps all of its cards reachable without page scrolling',async t=>{
  const p=await context(t);
  const {pageDesigns}=await import('../features/designs.js');
  const designs=pageDesigns();
  for (const design of designs) {
    await resize(p,desktop);
    await addPage(p,design.id);
    const name=design.name;
    const saved=await state(p);
    const start=await inspect(p,name);
    assert.equal(start.tiles.length,design.slots.length,name);
    for (const size of [[1366,650],[820,675],[390,844],[320,568],[844,390]]) {
      await resize(p,size);
      const seen=new Set();
      const url=p.url();
      for (;;) {
        const {tiles}=await inspect(p,name);
        assert.ok(tiles.length,name+' empty display');
        for (const {id} of tiles) {
          assert.ok(!seen.has(id),name+' repeats '+id);
          seen.add(id);
        }
        if (seen.size>=design.slots.length) break;
        await click(p,'#page-next');
        await settled(p);
        assert.equal(p.url(),url,name+' skipped a widget');
      }
      assert.equal(seen.size,design.slots.length,name);
      assert.equal(await state(p),saved);
      // Returning to the monitor must select the single, complete display.
      await resize(p,desktop);
      assert.deepEqual((await inspect(p,name)).tiles,start.tiles);
    }
  }
});
test('the edit bar and corner buttons stay clear of the cards during a rapid resize',async t=>{
  const p=await context(t,1.5);
  await addPage(p,'plan');
  await edit(p);
  const saved=await state(p);
  for (const size of screens) {
    await resize(p,size);
    await inspect(p,'edit mode');
  }
  for (const [width,height] of screens) await p.setViewportSize({width,height});
  await settled(p);
  await inspect(p,'maximised');
  await edit(p);
  await inspect(p,'after edit');
  assert.equal(await state(p),saved);
});

test('moving a window in the middle of a drag cancels its preview without saving a partial change',async t=>{
  const p=await context(t);
  await edit(p);
  const before=await state(p);
  const first=await inspect(p,'about to drag');
  const source=p.locator('.apps-item[data-id="app-1"]');
  for (const part of [source,source.locator('.single-resize-handle')]) {
    const box=await part.boundingBox();
    const x=box.x+box.width/2,y=box.y+box.height/2;
    await p.mouse.move(x,y);
    await p.mouse.down();
    await p.mouse.move(x+130,y+60,{steps:6});
    await p.waitForSelector('body.board-dragging');
    await resize(p,[1096,581]);
    await p.mouse.up();
    await p.waitForSelector('body:not(.board-dragging)');
    await inspect(p,'interrupted edit');
    await resize(p,desktop);
    assert.deepEqual((await inspect(p,'restored after drag')).tiles,first.tiles);
    assert.equal(await state(p),before);
  }
});

test('quick launch retains the matching shortcut positions when opening tabs on different monitors',async t=>{
  const p=await context(t);
  await swap(p);
  const established=await state(p);
  const expected=new Map();
  const key='dashboard_launch_geometry_v1';
  for (const size of [desktop,[1366,676],[1536,764]]) {
    await resize(p,size);
    await p.waitForFunction(key=>{
      const layout=JSON.parse(localStorage.getItem(key)||'{}');
      return layout.width===innerWidth && layout.height===innerHeight && layout.tiles?.length===5;
    },key);
    const {tiles}=await inspect(p);
    expected.set(size[0],{size,tiles:tiles.filter(e=>e.id.startsWith('app-'))});
  }
  for (const {size:[width,height],tiles} of expected.values()) {
    const next=await p.context().newPage();
    await next.setViewportSize({width,height});
    let release;
    const gate=new Promise(resolve=>{release=resolve;});
    await next.route('**/script.min.js?*',async route=>{await gate;await route.continue().catch(()=>{});});
    try {
      await next.goto(origin,{waitUntil:'commit'});
      await next.waitForSelector('.instant-link',{timeout:4000});
      const links=await next.locator('a.instant-link').evaluateAll(anchors=>anchors.map(a=>{
        const {x,y,width:w,height:h}=a.getBoundingClientRect();
        const id=document.elementFromPoint(x+w/2,y+h/2)?.closest('a')?.dataset.id;
        return {x,y,w,h,id};
      }));
      assert.deepEqual(links,tiles);
      assert.equal(await state(p),established);
    } finally { release(); }
    await next.waitForSelector('body:not(.dashboard-layout-pending) .apps-item');
    await next.close();
  }
});

test('expanded notes stay editable through rotation, then return to a visible card',async t=>{
  const p=await context(t);
  await addPage(p,'plan');
  if (await p.locator('#edit-tools').isVisible()) await edit(p);
  await click(p,'.one-button-notes-widget:visible .expand-widget');
  const note=p.locator('.one-button-notes-widget.fullscreen .one-button-notes-editor');
  await note.fill('Keep the insertion point');
  const saved=await state(p);
  for(const size of [[390,770],[844,390],[320,568],[1200,620],[390,770]]) {
    await resize(p,size);
    await note.waitFor({state:'visible'});
    assert.equal(await note.innerText(),'Keep the insertion point');
    assert.equal(await state(p),saved);
    assert.ok(await note.evaluate(input=>input.contains(document.activeElement)));
  }
  await p.keyboard.press('Escape');
  await settled(p);
  await inspect(p,'after rotation');
  await p.locator('.one-button-notes-widget:visible .expand-widget').click({trial:true});
});

test('a small window can follow the desktop layout again, with confirmation and Undo',async t=>{
  const p=await context(t);
  await swap(p);
  const desktopLayout=JSON.parse(await state(p)).views.home.desktop;
  await resize(p,[390,844]);
  await edit(p);
  const grid=()=>click(p,'#grid-options');
  await grid();
  assert.equal(await p.locator('[data-follow]').count(),0);
  await p.locator('#board-options [name=columns]').fill('2');
  await click(p,'#board-options .primary');
  await settled(p);
  const local=JSON.parse(await state(p)).views.home;
  assert.equal(local.phoneColumns,2);
  const apps=(await inspect(p,'edited phone columns')).tiles.filter(el=>el.id.startsWith('app-'));
  assert.equal(apps.filter(el=>el.y===apps[0].y).length,2);
  assert.deepEqual(local.desktop,desktopLayout);
  await grid();
  assert.equal(await p.locator('#board-options [name=columns]').inputValue(),'2');
  await click(p,'[data-follow=desktop]');
  await p.keyboard.press('Escape');
  await p.locator('.confirm-action[open]').waitFor({state:'hidden'});
  assert.deepEqual(JSON.parse(await state(p)).views.home,local);
  await click(p,'[data-follow=desktop]');
  await click(p,'.confirm-action .primary');
  await p.locator('#board-options').waitFor({state:'hidden'});
  const restored=JSON.parse(await state(p)).views.home;
  assert.deepEqual(restored.desktop,desktopLayout);
  assert.ok(!restored.phone && !restored.phoneColumns);
  const links=(await inspect(p,'following desktop')).tiles.filter(el=>el.id.startsWith('app-'));
  assert.ok(links.find(el=>el.id==='app-1').x>links.find(el=>el.id==='app-2').x);
  await click(p,'#grid-undo');
  assert.deepEqual(JSON.parse(await state(p)).views.home,local);
  await click(p,'#grid-redo');
  assert.deepEqual(JSON.parse(await state(p)).views.home,restored);
  await edit(p);
  await resize(p,desktop);
  await inspect(p,'desktop after phone reset');
  assert.deepEqual(JSON.parse(await state(p)).views.home.desktop,desktopLayout);
});

test('resizing across a grid boundary retires stale numeric fields without changing cards',async t=>{
  const p=await context(t);
  await swap(p);
  const before=await state(p);
  await edit(p);
  await click(p,'.apps-item .card-more');
  await click(p,'#card-menu summary');
  await p.locator('#card-menu [name=w]').fill('50');
  await resize(p,[920,710]);
  await p.locator('#card-menu').waitFor({state:'hidden'});
  assert.equal(await state(p),before);
  await click(p,'#grid-options');
  await p.locator('#board-options [name=columns]').fill('8');
  await resize(p,[390,844]);
  await p.locator('#board-options').waitFor({state:'hidden'});
  assert.equal(await state(p),before);
  await edit(p);
  await resize(p,desktop);
  await inspect(p,'original desktop after editing dialogs');
  assert.equal(await state(p),before);
});

test('Restore size returns a resized shortcut to its original bounds after visiting other monitors',async t=>{
  const p=await context(t);
  const tile=p.locator('a[data-id=app-1]');
  const bounds=async()=>{await settled(p);return tile.boundingBox();};
  const original=await bounds();
  await edit(p);
  const handle=tile.locator('.single-resize-handle');
  await handle.waitFor();
  const grip=await handle.boundingBox();
  await p.mouse.move(grip.x+grip.width/2,grip.y+grip.height/2);
  await p.mouse.down();
  await p.mouse.move(grip.x-70,grip.y-50,{steps:10});
  await p.mouse.up();
  await edit(p);
  await p.mouse.move(1,1);
  const smaller=await bounds();
  assert.ok(smaller.width<original.width-20 && smaller.height<original.height-10);
  const edited=await state(p);
  for(const size of [[1152,640],[812,575],[393,851],[2560,1440],desktop]){
    await resize(p,size);
    await inspect(p,'restorable resize');
    assert.equal(await state(p),edited);
  }
  await p.reload();
  await p.locator('body.board-layout:not(.dashboard-layout-pending) a[data-id=app-1]').waitFor();
  assert.deepEqual(await bounds(),smaller);
  await edit(p);
  await tile.locator('.card-more').click();
  await click(p,'#card-menu button:has-text("Restore size")');
  await edit(p);
  await p.mouse.move(1,1);
  assert.deepEqual(await bounds(),original);
  await resize(p,[900,690]);
  await resize(p,desktop);
  assert.deepEqual(await bounds(),original);
});
