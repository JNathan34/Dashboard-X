const {test}=require('node:test');
const assert=require('node:assert/strict');
const modules=Promise.all([import('../features/board-layout.js'),import('../features/viewport.js'),
  import('../features/designs.js'),import('../features/workspace-data.js'),import('../features/canvas.js')]);
const shortcuts=[{type:'time',id:'clock'},{type:'weather',id:'weather'},{type:'search',id:'search'},
  ...Array.from({length:15},(_,i)=>({type:'app',id:'link-'+i}))];
const sizes=[[1920,920],[3840,2160],[7680,4320],[2560,1080],[1680,830],[1536,720],[1366,640],[1280,600],[1060,585],
  [1059,800],[900,720],[800,580],[700,500],[620,540],[609,440],[600,900],[599,730],[480,720],[393,851],
  [375,680],[320,548],[300,600],[1024,408],[844,390],[667,375],[568,320],[480,320],[340,320],
  [768,320],[540,266],[460,218],[384,195],[320,240],[320,180],[273,184]];

function check(cards,board,{width,height,multiple,editing},[{pixels,hit},,,,{projectRect,gridPoint}]) {
  const {g,map}=board;
  const context=width+' × '+height+' '+(editing?'edit':'view');
  // Check the actual visual extents plus a 13px click radius even at high zoom.
  const s=g.scale;
  const profile=Math.max(54.5*s,15)+Math.max(26.5*s,13);
  const inset=Math.max(18*s,15-22.5*s);
  const dockWidth=inset+Math.max(96*s,48*s+13);
  const dockHeight=inset+22.5*s+Math.max(54*s,27)+Math.max(22.5*s,13);
  assert.deepEqual(Object.keys(map).sort(),cards.map(c=>c.id).sort(),context+' missing cards');
  assert.ok(Number.isFinite(g.scale) && g.scale>0);
  const boxes=[];
  for (const {id} of cards) {
    const box=map[id];
    const rect=projectRect(pixels(box,g),g);
    const {x,y,w,h}=rect;
    const label=context+' '+id+' '+JSON.stringify(rect);
    assert.ok(x>=-.001 && w>0 && x+w<=width+.001 && y>=-.001 && h>0 && y+h<=height+.001,label);
    const point=gridPoint(x,y,g);
    assert.ok(Math.abs(point.x-box.x)<.001 && Math.abs(point.y-box.y)<.001,label+' cannot be edited');
    if (multiple) {
      // Include the 4% hover enlargement of both the arrow and its click padding.
      const margin=Math.max(15,24.5*s)+Math.max(13,18.5*s)*1.04;
      const half=Math.max(13,29*s)*1.04;
      const top=g.arrowY-half;
      assert.ok(top>=0 && top+2*half<=height,label+' arrow outside screen');
      if (y<top+half*2 && y+h>top) assert.ok(x>=margin && x+w<=width-margin,label+' under arrow');
    }
    if (!editing) {
      assert.ok(x>=profile || y>=profile,label+' under avatar');
      assert.ok(x+w<=width-dockWidth || y+h<=height-dockHeight,label+' under corner actions');
    } else {
      const tools=(g.slice==='phone'?120:84)*g.scale;
      assert.ok(y+h<=height-tools+.001,label+' under edit tools');
    }
    for (const b of boxes) assert.ok(!hit(b,rect),label+' hits '+JSON.stringify(b));
    boxes.push(rect);
  }
}

test('every design, server page and original launcher fits every screen with reachable controls',async()=>{
  const lib=await modules;
  const [,{measureBoard},{pageDesigns},{validLayout}]=lib;
  const designs=pageDesigns(true);
  assert.ok(pageDesigns().length>=10);
  assert.equal(designs.length,pageDesigns().length+1);
  const views=[...designs,{name:'Classic',slots:shortcuts,view:{mode:'grid',columns:5}}];
  for (const d of views) {
    if (d.id) assert.ok(validLayout(d),d.name);
    const saved=structuredClone(d.view);
    const reference=measureBoard(d.slots,d.view,{width:1920,height:920});
    for (const [width,height] of sizes) for (const editing of [false,true]) for (const multiple of [true,false]) {
      const options={width,height,editing,multiple};
      const board=measureBoard(d.slots,d.view,options);
      assert.deepEqual(board.map,reference.map,d.name+' changed its design at '+width+' × '+height);
      try {check(d.slots,board,options,lib);}
      catch(e) {throw Error(d.name+' '+e.message,{cause:e});}
    }
    assert.deepEqual(d.view,saved);
  }
});

test('a saved 15-shortcut grid stays aligned after edits, zoom and monitor changes',async()=>{
  const lib=await modules;
  const [,{measureBoard}]=lib;
  const original={width:1920,height:920,multiple:true};
  const map=measureBoard(shortcuts,{preset:'focus'},original).map;
  [map['link-0'],map['link-1']]=[map['link-1'],map['link-0']];
  map['link-3'].locked=true;
  const view={mode:'grid',desktop:{...map}};
  const saved=structuredClone(view);
  const first=measureBoard(shortcuts,view,original);
  for (const [width,height] of sizes) for (const editing of [false,true]) {
    const options={width,height,multiple:true,editing};
    const board=measureBoard(shortcuts,view,options);
    check(shortcuts,board,options,lib);
    assert.deepEqual(view,saved,'resizing must stay read-only');
    assert.deepEqual(board.map,first.map);
    assert.ok(board.map['link-0'].x>board.map['link-1'].x);
    assert.equal(board.map['link-3'].locked,true);
    for (let row=0;row<3;row++) {
      const rowBoxes=Array.from({length:5},(_,i)=>board.map['link-'+(row*5+i)]);
      assert.equal(new Set(rowBoxes.map(b=>b.y)).size,1,'row split while switching screens');
    }
  }
  assert.deepEqual(measureBoard(shortcuts,view,original),first);
});

test('screen size does not change the saved position of a custom, sparse or asymmetric card',async()=>{
  const lib=await modules;
  const [{arrange,gridFor},{measureBoard}]=lib;
  const items=['time','weather','search','calendar','ai','calculator','notes','todo','counter','progress','analog',
    'app','app','app','app','app','app','app','app','app','app'].map((type,i)=>({id:type+'-'+i,type}));
  for (const w of [1920,1024,390]) {
    const g=gridFor(w,{},true);
    const map=arrange(items,g,{preset:'pack'});
    map['app-20'].y=220;
    const view={mode:'grid',[g.slice]:{...map}};
    const saved=structuredClone(view);
    for (const [width,height] of sizes) {
      const options={width,height,editing:false,multiple:true};
      const board=measureBoard(items,view,options);
      check(items,board,options,lib);
      assert.deepEqual(view,saved);
    }
  }
});

test('removed pages can hold cards and be restored but cannot be the start page',async()=>{
  const [,,,{validWorkspace,emptyWorkspace}]=await modules;
  const state=emptyWorkspace();
  state.archived=[{id:'old',name:'Study'}];
  state.views.old={};
  state.assigned['app-1']='old';
  assert.equal(validWorkspace(state),true);
  state.start='old';
  assert.equal(validWorkspace(state),false);
  state.pages.push(state.archived.pop());
  assert.equal(validWorkspace(state),true);
  state.archived.push(state.pages[1]);
  assert.equal(validWorkspace(state),false);
});

test('halving a display halves every card, gap and offset without reflowing even the corner weather',async()=>{
  const [{pixels},{measureBoard},,,{projectRect}]=await modules;
  for (const multiple of [false,true]) {
    const large=measureBoard(shortcuts,{}, {width:1920,height:920,multiple});
    const small=measureBoard(shortcuts,{}, {width:960,height:460,multiple});
    assert.equal(small.g.scale,large.g.scale/2);
    for (const {id} of shortcuts) {
      const reference=projectRect(pixels(large.map[id],large.g),large.g);
      const actual=projectRect(pixels(small.map[id],small.g),small.g);
      for (const prop of ['x','y','w','h']) assert.ok(Math.abs(actual[prop]-reference[prop]/2)<.001,id+' '+prop);
    }
  }
});

test('saved alternate positions are chosen deliberately and desktop designs take priority over a phone override',async()=>{
  const lib=await modules;
  const [,{measureBoard}]=lib;
  const links=shortcuts.slice(3);
  const phone=Object.fromEntries(links.map(({id},i)=>[id,{x:i%3*4,y:Math.floor(i/3)*3.8,w:4,h:3.8}]));
  const saved=structuredClone(phone);
  const view={mode:'grid',preset:'focus',columns:5,phone};
  for(const size of [390,599,600,1059,1060,1440,1920,320]){
    const options={width:size,height:850,multiple:true};
    const fit=measureBoard(links,view,options);
    assert.equal(fit.g.slice,'desktop');
    assert.equal(new Set(Object.values(fit.map).map(b=>b.y)).size,3);
    const alternate=measureBoard(links,{...view,arrangement:'phone'},options);
    assert.equal(alternate.g.slice,'phone');
    assert.equal(new Set(Object.values(alternate.map).map(b=>b.y)).size,5);
    assert.deepEqual(phone,saved);
    check(links,fit,options,lib);
    check(links,alternate,options,lib);
  }
});

test('a tall layout with intentional empty rows stays together and preserves the gaps at all widths',async()=>{
  const lib=await modules;
  const [,{measureBoard}]=lib;
  const links=shortcuts.slice(3);
  const phone=Object.fromEntries(links.map(({id},i)=>[id,{x:i%3*4,y:Math.floor(i/3)*6+(i<3?0:13),w:4,h:5}]));
  for (const [width,height] of sizes) {
    const options={width,height,multiple:true};
    const board=measureBoard(links,{phone},options);
    check(links,board,options,lib);
    assert.deepEqual({...board.map},phone);
    assert.equal(board.g.slice,'phone');
    assert.ok(board.g.height>844);
  }
});

test('hovering over either arrow clears the edge of a nearby card at 4× scale',async()=>{
  const [,,,,{canvasGrid,fitCanvas,projectRect}]=await modules;
  const g=canvasGrid();
  // At 8K the hover animation extends the arrow by more than the 3px gutter.
  const edge=[g.left,g.width-g.left-120].map(x=>({x,y:350,w:120,h:80}));
  const frame=fitCanvas(g,edge,{},{width:7680,height:4320,multiple:true});
  const s=frame.scale,margin=(6+18.5+18.5*1.04)*s;
  const top=frame.arrowY-29*1.04*s;
  for (const card of edge) {
    const {x,y,w,h}=projectRect(card,frame);
    assert.ok(y+h<=top || (x>=margin && x+w<=7680-margin));
  }
});

test('temporary zero dimensions while moving a window do not create infinite positions or change a saved map',async()=>{
  const [,{measureBoard}]=await modules;
  const desktop={width:1920,height:900,multiple:true};
  const view={desktop:{...measureBoard(shortcuts,{},desktop).map}};
  const saved=structuredClone(view);
  const first=measureBoard(shortcuts,view,desktop);
  for (const width of [0,1,56,60,80]) {
    const board=measureBoard(shortcuts,view,{width,height:0,multiple:true});
    for (const b of Object.values(board.map)) {
      assert.ok([b.x,b.y,b.w,b.h].every(Number.isFinite));
    }
  }
  assert.deepEqual(view,saved);
  assert.deepEqual(measureBoard(shortcuts,view,desktop),first);
});

test('placement stays inside one canvas and uses holes before rejecting a whole batch',async()=>{
  const [{hit},{planCards,measureBoard}]=await modules;
  const items=[{id:'cover',type:'notes'},{id:'bottom',type:'notes'}];
  const view={desktop:{cover:{x:0,y:0,w:60,h:10},bottom:{x:0,y:16,w:60,h:10}}};
  const request={type:'app'};
  const plan=planCards(items,view,[request]);
  assert.deepEqual(plan.saved,view.desktop);
  assert.equal(plan.slots[0].y,10);
  assert.ok(!Object.values(view.desktop).some(box=>hit(box,plan.slots[0])));
  assert.equal(planCards(items,view,Array(11).fill(request)),null);
  assert.equal(planCards(items,view,[{type:'calendar'}]),null);
  assert.equal(planCards(items,view,[request],{start:{x:0,y:25}}).slots[0].y,10);
  for (const [width,height] of sizes) {
    const before=measureBoard(items,view,{width,height});
    const after=measureBoard([...items,{id:'new',type:'app'}],{desktop:{...plan.saved,new:plan.slots[0]}},{width,height});
    assert.equal(after.g.scale,before.g.scale);
    assert.equal(after.g.height,before.g.height);
  }
});

test('new widgets shrink to fractional gaps without resizing existing cards',async()=>{
  const [{hit,minimum,sizeFor},{planCards,measureBoard}]=await modules;
  const desktop={top:{x:0,y:0,w:60,h:9},bottom:{x:0,y:15.5,w:60,h:10},
    left:{x:0,y:9,w:22.5,h:6.5},right:{x:33,y:9,w:27,h:6.5}};
  const items=Object.keys(desktop).map(id=>({id,type:'notes'}));
  const view={desktop},request={type:'thermals'};
  const plan=planCards(items,view,[request]);
  assert.deepEqual(plan.slots,[{x:22.5,y:9,w:10.5,h:6.5}]);
  assert.deepEqual(plan.saved,desktop);
  const {g}=measureBoard(items,view,{width:1920,height:920});
  assert.equal(planCards(items,view,[{...request,box:sizeFor('thermals',g)}]),null);
  const pair=planCards(items,view,[request,request]);
  assert.ok(pair && !hit(...pair.slots));
  const min=minimum('thermals',g);
  for (const b of pair.slots) {
    assert.ok(b.w>=min.w && b.h>=min.h);
    assert.ok(!Object.values(desktop).some(r=>hit(r,b)));
  }
  assert.equal(planCards(items,view,[request,request,request]),null);
  const updated={desktop:{...desktop,new:plan.slots[0]}};
  for (const [width,height] of sizes) {
    const after=measureBoard([...items,{id:'new',type:'thermals'}],updated,{width,height});
    assert.deepEqual({...after.map},updated.desktop);
    assert.equal(after.g.scale,measureBoard(items,view,{width,height}).g.scale);
  }
});
