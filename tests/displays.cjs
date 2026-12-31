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
      const id=e.dataset.id||e.id||e.className;
      if (e.matches('#dock-actions button,#user-profile-pic,#page-arrows button')) {
        const dx=Math.max(0,(26-w)/2),dy=Math.max(0,(26-h)/2);
        return {x:x-dx,y:y-dy,w:w+2*dx,h:h+2*dy,id};
      }
      return {x,y,w,h,id};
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
    if (!document.body.classList.contains('one-button-edit')) {
      for (const link of visible('a.apps-item:not(.other-page)')) {
        const {x,y,w,h}=rect(link);
        const target=document.elementFromPoint(x+w/2,y+h/2);
        if (target?.closest('a')!==link) problems.push(['shortcut covered',rect(link),target && rect(target)]);
      }
    }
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
// Infer a single affine transform from one anchor and check every remaining
// position and dimension against it. The same number of cards is not enough.
function assertScaled(reference,board) {
  assert.equal(board.tiles.length,reference.tiles.length);
  const first=reference.tiles[0], anchor=board.tiles.find(t=>t.id===first.id);
  const scale=anchor.w/first.w;
  assert.ok(scale>0);
  const dx=anchor.x-scale*first.x,dy=anchor.y-scale*first.y;
  for(const item of reference.tiles) {
    const actual=board.tiles.find(t=>t.id===item.id);
    assert.ok(actual,item.id+' missing');
    for(const [name,offset] of [['x',dx],['y',dy],['w',0],['h',0]]) {
      const delta=actual[name]-item[name]*scale-offset;
      assert.ok(Math.abs(delta)<.6,item.id+' '+name+' moved '+delta+'px at '+board.width+'x'+board.height);
    }
  }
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
// Measure the visible controls independently of the invisible click padding.
// Use a real card as the scale reference so a change in canvas fit is covered.
async function corners(p) {
  return p.evaluate(()=>{
    const rect=el=>{
      const {width:w,height:h,x,y}=el.getBoundingClientRect();
      return {w,h,cx:x+w/2,cy:y+h/2};
    };
    const buttons=['user-profile-pic','settings-icon','single-button-edit-btn'].map(id=>{
      const el=document.getElementById(id),box=rect(el);
      const reachable=[[0,0],[0,-11],[0,11],[-11,0],[11,0]].every(([dx,dy])=>
        document.elementFromPoint(box.cx+dx,box.cy+dy)?.closest('button')===el);
      return {id,...box,reachable};
    });
    const artwork=['#user-profile-pic :is(img,i)','#settings-icon i'].map(s=>rect(document.querySelector(s)));
    return {buttons,artwork,card:rect(document.querySelector('#apps a.apps-item:not(.other-page)'))};
  });
}
test('profile photo, Settings and Edit scale with the cards in both corner styles',async t=>{
  const p=await context(t,1.25);
  await p.mouse.move(1,1);
  for (const compact of [false,true]) {
    if (compact) {
      await click(p,'#settings-icon');
      await click(p,'[data-settings-target=settings-interface-section]');
      assert.equal(await p.locator('#grid-size-select').inputValue(),'1');
      assert.equal(await p.locator('#profile-display').inputValue(),'name');
      await p.locator('#profile-display').selectOption('hidden');
      assert.ok(await p.locator('#user-profile-pic').isHidden());
      await p.locator('#profile-display').selectOption('photo');
      await p.locator('#compact-dock').check();
      await p.keyboard.press('Escape');
      await p.locator('#settings-panel').waitFor({state:'hidden'});
      // Use the account loader with a local, non-square image.
      await p.route('https://www.googleapis.com/oauth2/v3/userinfo',r=>r.fulfill({
        json:{name:'Test account',email:'profile@example.test',picture:'./assets/alpine.webp'}
      }));
      await p.evaluate(()=>{
        localStorage.google_access_token='profile-fixture';
        localStorage.google_token_expiry=String(Date.now()+3600000);
      });
      await p.reload();
      await p.locator('body:not(.dashboard-layout-pending) #user-profile-pic img').waitFor();
      await p.evaluate(()=>document.fonts.ready);
      await settled(p);
      assert.equal(await p.locator('#user-profile-pic img').evaluate(i=>getComputedStyle(i).borderRadius),'50%');
    }
    const reference=await corners(p),saved=await state(p);
    assert.deepEqual(reference.buttons.map(b=>Math.round(b.h)),[53,45,45]);
    assert.equal(reference.buttons[2].w<46,compact);
    assert.equal(reference.artwork.length,2);
    if (compact) {
      const photo=reference.artwork[0];
      assert.ok(photo.w>=50 && photo.w<=53 && Math.abs(photo.w-photo.h)<.1,JSON.stringify(photo));
    }
    for (const size of [[960,460],[1366,640],[844,390],[390,844],[320,180],[2560,1440],desktop]) {
      await resize(p,size);
      await inspect(p,'corners');
      const current=await corners(p),scale=current.card.w/reference.card.w;
      for (const group of ['buttons','artwork']) {
        assert.equal(current[group].length,reference[group].length);
        current[group].forEach((box,i)=>{
          for (const dim of ['w','h']) {
            const delta=box[dim]-reference[group][i][dim]*scale;
            assert.ok(Math.abs(delta)<.25,group+' '+i+' '+dim+' off by '+delta+' at '+size);
          }
        });
      }
      const [avatar,gear,pencil]=current.buttons;
      assert.ok(Math.abs(gear.cx+gear.w/2-pencil.cx-pencil.w/2)<.2 && gear.cy<pencil.cy);
      for (const button of current.buttons) assert.ok(button.reachable,button.id+' hit area at '+size);
      if (scale>=.5) {
        assert.ok(Math.abs(avatar.cx-54.5*scale)<.2 && Math.abs(avatar.cy-52.5*scale)<.2);
        assert.ok(Math.abs(size[0]-pencil.cx-pencil.w/2-18*scale)<.2);
        assert.ok(Math.abs(size[1]-pencil.cy-40.5*scale)<.2);
      }
      if (size[0]===960) {
        assert.ok(Math.abs(avatar.h-26.5)<.1);
        assert.ok(Math.abs(pencil.h-22.5)<.1);
      }
      assert.equal(await state(p),saved);
    }
    assert.deepEqual(await corners(p),reference);
  }
});

test('a click just outside each tiny corner icon opens the intended controls',async t=>{
  const p=await context(t);
  await resize(p,[390,844]);
  const [avatar,gear,pencil]=(await corners(p)).buttons;
  const press=button=>p.mouse.click(button.cx+10,button.cy);
  for (const button of [avatar,gear]) {
    await press(button);
    await p.locator('#settings-panel').waitFor();
    if (button===avatar) await p.locator('#cloud-auth-btn').waitFor();
    assert.ok((await p.locator('#settings-panel').boundingBox()).width>300);
    await p.keyboard.press('Escape');
    await p.locator('#settings-panel').waitFor({state:'hidden'});
  }
  await press(pencil);
  await p.locator('#edit-tools').waitFor();
  await p.locator('#edit-tools #single-button-edit-btn').click({trial:true});
  await edit(p);
  await p.locator('#dock-actions').waitFor();
  assert.deepEqual((await corners(p)).buttons,[avatar,gear,pencil]);
});

test('the scaled profile clears the Simple apps filter and groups on saved phone and tablet grids',async t=>{
  const p=await context(t);
  await addPage(p,'simple');
  for (const arrangement of ['phone','tablet']) {
    await p.evaluate(key=>{
      const space=JSON.parse(localStorage.dashboard_workspace_v1);
      const page=space.pages.at(-1).id,view=space.views[page];
      const apps=JSON.parse(localStorage.dashboard_apps_widgets);
      const app=apps.find(a=>space.assigned[a.id]===page);
      app.group='Favourites';
      view[key]={[app.id]:{x:0,y:0,w:5,h:6}};
      view.arrangement=key;
      localStorage.dashboard_apps_widgets=JSON.stringify(apps);
      localStorage.dashboard_workspace_v1=JSON.stringify(space);
    },arrangement);
    await p.reload();
    await p.locator('body:not(.dashboard-layout-pending) #app-groups').waitFor();
    const saved=await state(p);
    for (const size of [[390,844],[598,1290],[800,1400],[1160,1030],[1280,1800],desktop]) {
      await resize(p,size);
      assert.equal(await p.locator('body').getAttribute('data-board-size'),arrangement);
      await inspect(p,arrangement+' Simple apps');
      assert.equal(await state(p),saved);
    }
  }
});

test('the bottom hotbar scales with the cards without dropping labels or moving controls',async t=>{
  const p=await context(t,1.25);
  await edit(p);
  const saved=await state(p);
  const measure=()=>p.evaluate(()=>{
    const bar=document.querySelector('#edit-tools');
    const box=bar.getBoundingClientRect();
    const buttons=[...bar.querySelectorAll('button')].filter(el=>el.offsetWidth);
    return {
      card:document.querySelector('a.apps-item:not(.other-page)').getBoundingClientRect().width,
      labels:bar.innerText,
      dimensions:[box.width,box.height,innerHeight-box.bottom,...buttons.flatMap(el=>{
        const b=el.getBoundingClientRect();
        return [b.x-box.x,b.y-box.y,b.width,b.height];
      })],
      reachable:buttons.every(el=>{
        const b=el.getBoundingClientRect();
        return document.elementFromPoint(b.x+b.width/2,b.y+b.height/2)?.closest('button')===el;
      })
    };
  });
  const base=await measure();
  for (const size of [desktop,[1366,660],[960,460],[800,600],[390,844],[320,180],[2560,1440],desktop]) {
    await resize(p,size);
    await inspect(p,'edit hotbar');
    const current=await measure(),ratio=current.card/base.card;
    assert.equal(current.labels,base.labels);
    assert.ok(current.reachable,'hotbar hit test at '+size);
    assert.equal(current.dimensions.length,base.dimensions.length);
    // WebKit rounds the fixed bottom inset to a device pixel before scaling.
    current.dimensions.forEach((n,i)=>assert.ok(Math.abs(n-base.dimensions[i]*ratio)<(i===2?1:.3),
      'hotbar dimension '+i+' at '+size+' was '+n+' expected '+base.dimensions[i]*ratio));
    assert.equal(await state(p),saved);
  }
  await edit(p);
});

test('both carousel buttons and chevrons follow the grid scale with a usable click area',async t=>{
  const p=await context(t,1.25);
  assert.equal(await p.locator('#page-next').isVisible(),false);
  await addPage(p,'copy');
  // Copy keeps the editor open so the new page can be customised.
  if (await p.locator('#edit-tools').isVisible()) await edit(p);
  await settled(p);
  const saved=await state(p);
  const measure=()=>p.evaluate(()=>{
    const card=document.querySelector('a.apps-item:not(.other-page)').getBoundingClientRect();
    const arrows=['page-previous','page-next'].map(id=>{
      const button=document.getElementById(id);
      const {x,y,width,height}=button.getBoundingClientRect();
      const icon=button.querySelector('i').getBoundingClientRect();
      const cx=x+width/2,cy=y+height/2;
      const reachable=[-11.5,0,11.5].every(dx=>[-11.5,0,11.5].every(dy=>
        document.elementFromPoint(cx+dx,cy+dy)?.closest('button')===button));
      return {width,height,cx,cy,iconWidth:icon.width,iconHeight:icon.height,reachable};
    });
    return {cardWidth:card.width,arrows};
  });
  const start=await measure();
  assert.deepEqual(start.arrows.map(a=>[a.width,a.height]),[[37,58],[37,58]]);
  for (const editing of [false,true]) {
    if (editing) await edit(p);
    await p.mouse.move(1,1);
    for (const size of [[1366,660],[960,460],[801,600],[800,600],[390,844],[320,180],[2560,1440],desktop]) {
      await resize(p,size);
      await inspect(p,'carousel');
      const {cardWidth,arrows}=await measure(),ratio=cardWidth/start.cardWidth;
      assert.ok(Math.abs(arrows[0].cx+arrows[1].cx-size[0])<.2);
      assert.ok(Math.abs(arrows[0].cy-arrows[1].cy)<.2);
      for (const [i,button] of arrows.entries()) {
        assert.ok(button.reachable,'arrow '+i+' hit area at '+size);
        for (const key of ['width','height','iconWidth','iconHeight']) {
          const delta=button[key]-start.arrows[i][key]*ratio;
          assert.ok(Math.abs(delta)<.25,'arrow '+i+' '+key+' off by '+delta+'px at '+size);
        }
      }
      if (!editing && size[0]===960) assert.ok(Math.abs(arrows[0].height-29)<.1);
      assert.equal(await state(p),saved);
    }
    if (editing) await edit(p);
  }
  assert.deepEqual(await measure(),start);
  await resize(p,[390,844]);
  const page=await p.title();
  for (const [i,dx] of [[0,10],[1,-10]]) {
    const {cx,cy,width}=(await measure()).arrows[i];
    assert.ok(width/2<Math.abs(dx));
    await p.mouse.click(cx+dx,cy);
    await settled(p);
    assert.equal(await p.title(),i?page:'Dashboard X');
  }
  assert.equal(await state(p),saved);
});

test('high zoom keeps the arrows clear of the profile, settings and wrapped toolbar',async t=>{
  const p=await context(t,2);
  for (const preset of ['home','simple','plan']) {
    if (preset!=='home') await addPage(p,preset);
    for (const mode of ['view','edit']) {
      if (mode==='edit') await edit(p);
      const saved=await state(p);
      const reference=await inspect(p,preset+' reference');
      for (const size of [[768,320],[600,300],[540,266],[460,218],[384,195],[320,240],[320,180],[273,184],[240,361],[240,480],[640,146],desktop]) {
        await resize(p,size);
        const board=await inspect(p,preset+' '+mode);
        assertScaled(reference,board);
        assert.equal(await p.locator('#page-next').isVisible(),preset!=='home');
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
    assertScaled(first,board);
    assert.ok(box(board,'app-1').x>box(board,'app-2').x);
    assert.equal(await p.locator('#page-next:visible').count(),0);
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
      assertScaled(first,next);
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
test('every design fits on its original page, using one scale for every card',async t=>{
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
      const board=await inspect(p,name);
      assertScaled(start,board);
      assert.equal(board.tiles.length,design.slots.length,name+' split across screens');
      assert.equal(await state(p),saved);
      // The original sizes and positions must return exactly.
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

test('early shortcuts fit unseen window sizes before the main script loads and stay put on handoff',async t=>{
  const p=await context(t);
  await swap(p);
  const established=await state(p);
  const key='dashboard_launch_geometry_v1';
  await p.waitForFunction(key=>{
    const layout=JSON.parse(localStorage.getItem(key)||'{}');
    const left=id=>layout.tiles.find(link=>link[0]===id)?.[1];
    return layout.board && layout.tiles?.length===5 && left('app-1')>left('app-2');
  },key);
  const hint=()=>p.evaluate(key=>localStorage.getItem(key),key);
  const original=await hint();
  const next=await p.context().newPage();
  const sizes=[[912,540],desktop,[960,460],[363,713],[1366,676],[1536,764]];
  await next.setViewportSize({width:sizes[0][0],height:sizes[0][1]});
  let release;
  const gate=new Promise(resolve=>{release=resolve;});
  await next.route('**/script.min.js?*',async route=>{await gate;await route.continue().catch(()=>{});});
  const expected=new Map();
  try {
    await next.goto(origin,{waitUntil:'commit'});
    await next.waitForSelector('.instant-link',{timeout:4000});
    for (const size of sizes) {
      await resize(next,size);
      const links=await next.locator('a.instant-link').evaluateAll(anchors=>anchors.map(a=>{
        const {x,y,width:w,height:h}=a.getBoundingClientRect();
        const id=document.elementFromPoint(x+w/2,y+h/2)?.closest('a')?.dataset.id;
        return {x,y,w,h,id};
      }));
      assert.equal(links.length,5);
      assert.ok(links.every(link=>link.id),'each early link is clickable at '+size);
      expected.set(size,links);
    }
    assert.equal(await state(p),established);
  } finally {release();}
  await next.waitForSelector('body:not(.dashboard-layout-pending) .apps-item');
  for (const size of [...sizes].reverse()) {
    await resize(next,size);
    const {tiles}=await inspect(next);
    assert.deepEqual(tiles.filter(e=>e.id.startsWith('app-')),expected.get(size),'startup position at '+size);
  }
  await next.waitForTimeout(180);
  assert.equal(await hint(),original,'resizing never rewrites the saved design geometry');
  assert.equal(await state(next),established);
  await next.close();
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
  await click(p,'.one-button-notes-widget:visible .preview-open');
  assert.equal(await note.innerText(),'Keep the insertion point');
});

test('editing on a small display updates one grid and Undo works on a larger display',async t=>{
  const p=await context(t);
  await swap(p);
  const original=JSON.parse(await state(p)).views.home;
  await resize(p,[390,844]);
  await edit(p);
  await click(p,'#grid-options');
  await p.locator('#board-options summary').click();
  await p.locator('#board-options [name=columns]').fill('2');
  await click(p,'#board-options .primary');
  await settled(p);
  const changed=JSON.parse(await state(p)).views.home;
  assert.equal(changed.columns,2);
  assert.ok(!changed.phone && !changed.tablet);
  assert.notDeepEqual(original.desktop,changed.desktop);
  const small=await inspect(p,'edited at 390 pixels');
  const apps=small.tiles.filter(el=>el.id.startsWith('app-'));
  assert.equal(apps.filter(el=>el.y===apps[0].y).length,2);
  await resize(p,desktop);
  assertScaled(small,await inspect(p,'shared desktop'));
  await click(p,'#grid-undo');
  assert.deepEqual(JSON.parse(await state(p)).views.home,original);
  await click(p,'#grid-redo');
  assert.deepEqual(JSON.parse(await state(p)).views.home,changed);
});

test('older alternate arrangements stay available without automatically changing the active grid',async t=>{
  const p=await context(t);
  await swap(p);
  const original=JSON.parse(await state(p)).views.home.desktop;
  await p.evaluate(()=>{
    const state=JSON.parse(localStorage.dashboard_workspace_v1);
    state.views.home.phone={'app-1':{x:0,y:0,w:5,h:6},'app-2':{x:6,y:0,w:5,h:6}};
    localStorage.dashboard_workspace_v1=JSON.stringify(state);
  });
  await p.reload();
  await p.waitForSelector('body.board-layout:not(.dashboard-layout-pending) a.apps-item');
  await resize(p,[390,844]);
  const pos=async id=>(await p.locator('a[data-id="app-'+id+'"]').boundingBox()).x;
  assert.ok(await pos(1)>await pos(2));
  await edit(p);
  await click(p,'#grid-options');
  await p.locator('#board-options summary').click();
  await click(p,'#board-options button:has-text("Use phone positions")');
  await settled(p);
  assert.ok(await pos(1)<await pos(2));
  const phone=await inspect(p,'old phone map');
  await resize(p,desktop);
  assertScaled(phone,await inspect(p,'chosen phone positions on large display'));
  await click(p,'#grid-undo');
  assert.deepEqual(JSON.parse(await state(p)).views.home.desktop,original);
  assert.ok(await pos(1)>await pos(2));
});

test('resizing keeps open numeric fields in a single coordinate system without applying drafts',async t=>{
  const p=await context(t);
  await swap(p);
  const before=await state(p);
  await edit(p);
  await click(p,'.apps-item .card-more');
  await click(p,'#card-menu summary');
  await p.locator('#card-menu [name=w]').fill('50');
  await resize(p,[920,710]);
  assert.equal(await p.locator('#card-menu [name=w]').inputValue(),'50');
  await p.keyboard.press('Escape');
  assert.equal(await state(p),before);
  await click(p,'#grid-options');
  await p.locator('#board-options summary').click();
  await p.locator('#board-options [name=columns]').fill('8');
  await resize(p,[390,844]);
  assert.equal(await p.locator('#board-options [name=columns]').inputValue(),'8');
  await p.keyboard.press('Escape');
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

test('a half-size window halves the clock, icons, labels and search field with their cards',async t=>{
  const p=await context(t);
  // Wait for the actual resize animation frames. Clock digits use tabular numerals.
  const content=()=>p.evaluate(()=>{
    const selectors=['#time-widget .one-button-time-value','#time-widget .one-button-time-date',
      '#search .search-engine-btn','#main-search','.apps-item .app-mark','.apps-item .app-mark :is(svg,img)','.apps-item .apps-text'];
    const tiles=[];
    for(const selector of selectors) {
      [...document.querySelectorAll(selector)].forEach((el,i)=>{
        let {x,y,width:w,height:h}=el.getBoundingClientRect();
        // The invisible tap area grows at phone sizes. Compare the text line.
        if(selector==='#main-search') {
          const font=parseFloat(getComputedStyle(el).fontSize)*Number(getComputedStyle(el.closest('[data-id]')).scale);
          y+=(h-font)/2;h=font;
        }
        if(w && h) tiles.push({x,y,w,h,id:selector+' '+i});
      });
    }
    return {width:innerWidth,height:innerHeight,tiles};
  });
  await settled(p);
  const reference=await content();
  assert.ok(reference.tiles.length>=14);
  for(const size of [[960,460],[700,530],[390,844],[1536,720],[2560,1230],desktop]){
    await resize(p,size);
    const board=await content();
    assertScaled(reference,board);
    if(size[0]===960) {
      for (const [i,tile] of board.tiles.entries()) {
        for(const key of ['x','y','w','h']) assert.ok(Math.abs(tile[key]-reference.tiles[i][key]/2)<.6,tile.id+' '+key+' '+tile[key]+' vs '+reference.tiles[i][key]/2);
      }
    }
    assert.equal(await p.locator('#page-next').isVisible(),false);
  }
});

test('tiny search stays put until used and keeps direct launchers, text and Escape',async t=>{
  const p=await context(t);
  await p.evaluate(()=>{
    const pref=JSON.parse(localStorage.dashboard_settings_widgets||'{}');
    localStorage.dashboard_settings_widgets=JSON.stringify({...pref,showCalendarSearchLauncher:true,showAiSearchLauncher:true});
  });
  await p.reload();
  await p.waitForSelector('body.board-layout:not(.dashboard-layout-pending) a.apps-item');
  const home=await inspect(p);
  await resize(p,[390,844]);
  const tiny=await inspect(p);
  assertScaled(home,tiny);
  const tap=async s=>{
    const r=await p.locator(s).first().boundingBox();
    assert.ok(r,s+' missing');
    await p.mouse.click(r.x+r.width/2,r.y+r.height/2);
    await settled(p);
  };
  for (const [selector,opened] of [
    ['.classic-calendar-launcher','.one-button-calendar-widget.fullscreen'],
    ['.classic-ai-launcher','.one-button-ai-widget.fullscreen'],
    ['#search .search-engine-btn','#search .engine-menu-open']
  ]) {
    await tap(selector);
    await p.locator(opened).waitFor();
    await p.keyboard.press('Escape');
    await p.locator(opened).waitFor({state:'hidden'});
    await settled(p);
    assert.deepEqual((await inspect(p,selector)).tiles,tiny.tiles);
  }
  await tap('#main-search');
  await p.keyboard.type('example');
  assert.ok((await p.locator('#search').boundingBox()).height>=44);
  assert.equal(await p.locator('#main-search').inputValue(),'example');
  await p.keyboard.press('Escape');
  await settled(p);
  assertScaled(home,await inspect(p));
  await resize(p,desktop);
  assert.deepEqual((await inspect(p)).tiles,home.tiles);
});

test('moving a live note between screens preserves the caret without opening a dialog',async t=>{
  const p=await context(t);
  await addPage(p,'plan');
  const editor=p.locator('.one-button-notes-editor:visible').first();
  await editor.fill('In progress');
  await editor.press('End');
  const before=await inspect(p);
  await resize(p,[410,812]);
  assertScaled(before,await inspect(p));
  assert.ok(await editor.evaluate(el=>el.contains(document.activeElement)),'lost focus in the note');
  await p.keyboard.type(' still');
  assert.equal(await editor.innerText(),'In progress still');
  await editor.blur();
  const open=p.locator('.one-button-notes-widget:visible .preview-open');
  await open.click();
  assert.equal(await p.locator('.fullscreen .one-button-notes-editor').innerText(),'In progress still');
  await p.keyboard.press('Escape');
  await settled(p);
  assert.ok(await open.evaluate(el=>el===document.activeElement));
  await resize(p,desktop);
  assert.deepEqual((await inspect(p)).tiles,before.tiles);
  assert.equal(await editor.innerText(),'In progress still');
});

test('pointer deltas, unsnapped keyboard steps and double-click placement follow the scaled grid',async t=>{
  const p=await context(t,1.25);
  await resize(p,[960,540]);
  await edit(p);
  await click(p,'#grid-options');
  await p.locator('#board-options summary').click();
  await p.locator('#board-options [name=free]').check();
  await click(p,'#board-options .primary');
  await settled(p);
  const app=p.locator('.apps-item:visible').last();
  const start=await app.boundingBox();
  const x=start.x+start.width/2,y=start.y+start.height/2;
  await p.mouse.move(x,y);
  await p.mouse.down();
  await p.mouse.move(x+54,y+44,{steps:8});
  await p.mouse.up();
  await settled(p);
  const moved=await app.boundingBox();
  assert.ok(Math.abs(moved.x-start.x-54)<1.1 && Math.abs(moved.y-start.y-44)<1.1,'drag must track pointer');
  await app.focus();
  await p.keyboard.press('Alt+ArrowRight');
  await p.keyboard.press('Alt+Shift+ArrowDown');
  await settled(p);
  const key=await app.boundingBox();
  assert.ok(Math.abs(key.x-moved.x-1)<.05 && Math.abs(key.height-moved.height-1)<.05);
  const board=await inspect(p);
  await resize(p,desktop);
  assertScaled(board,await inspect(p));
  await resize(p,[960,540]);
  const {left,top,dx,dy}=await p.evaluate(()=>{
    const get=n=>parseFloat(getComputedStyle(document.body).getPropertyValue('--'+n));
    return {left:get('grid-left'),top:get('board-edge'),dx:get('pitch-x'),dy:get('pitch-y')};
  });
  await p.mouse.dblclick(left+dx*1.4,top+dy*2.4);
  await click(p,'.widget-picker-item[data-widget-type=analog]');
  await p.locator('.one-button-widget[data-widget-type=analog]').waitFor();
  await settled(p);
  const clock=await p.locator('[data-id][data-widget-type=analog]').boundingBox();
  assert.ok(Math.abs(clock.x-(left+dx))<.2 && Math.abs(clock.y-(top+2*dy))<.2,JSON.stringify(clock));
  const after=await inspect(p);
  await resize(p,desktop);
  assertScaled(after,await inspect(p));
});

test('named profile stays the same size across different page grids',async t=>{
  const p=await context(t);
  await addPage(p,'simple');
  await p.route('https://www.googleapis.com/oauth2/v3/userinfo',r=>r.fulfill({
    json:{name:'Test account',email:'profile@example.test',picture:'./assets/alpine.webp'}
  }));
  await p.evaluate(()=>{
    localStorage.google_access_token='profile-fixture';
    localStorage.google_token_expiry=String(Date.now()+3600000);
    const space=JSON.parse(localStorage.dashboard_workspace_v1);
    const view=space.views[space.pages.at(-1).id];
    view.arrangement='desktop';
    view.desktop={};
    for (const [id,page] of Object.entries(space.assigned)) {
      if (page===space.pages.at(-1).id) {view.desktop[id]={x:0,y:44,w:6,h:5};break;}
    }
    localStorage.dashboard_workspace_v1=JSON.stringify(space);
  });
  await p.reload();
  await p.locator('#user-profile-pic img').waitFor();
  await p.evaluate(()=>document.fonts.ready);
  const profile=p.locator('#user-profile-pic');
  assert.equal(await profile.innerText(),'Test account');
  for (const size of [desktop,[960,460]]) {
    await resize(p,size);
    const box=await profile.boundingBox();
    assert.ok(box.width>box.height*2);
    await click(p,'#page-next');
    await settled(p);
    assert.deepEqual(await profile.boundingBox(),box);
  }
});
