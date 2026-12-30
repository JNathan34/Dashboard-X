const {test}=require('node:test');
const assert=require('node:assert/strict');
const modules=Promise.all([import('../features/board-layout.js'),import('../features/viewport.js'),
  import('../features/designs.js'),import('../features/workspace-data.js')]);
const shortcuts=[{type:'time',id:'clock'},{type:'weather',id:'weather'},{type:'search',id:'search'},
  ...Array.from({length:15},(_,i)=>({type:'app',id:'link-'+i}))];
const sizes=[[1920,920],[3840,2160],[2560,1080],[1680,830],[1536,720],[1366,640],[1280,600],[1060,585],
  [1059,800],[900,720],[800,580],[700,500],[620,540],[609,440],[600,900],[599,730],[480,720],[393,851],
  [375,680],[320,548],[300,600],[1024,408],[844,390],[667,375],[568,320],[480,320],[340,320],
  [768,320],[540,266],[460,218],[384,195],[320,240],[320,180],[273,184]];

function check(cards,board,{width,height,multiple,editing},[{pixels,hit},{screenGrid}]) {
  const seen=new Set();
  const context=width+' × '+height+' '+(editing?'edit':'view');
  const short=height<=440;
  const reserve=short?53:width<620?60:83;
  for (const [index,screen] of board.screens.entries()) {
    const g=screenGrid(board,index);
    const boxes=[];
    for (const id of screen.ids) {
      assert.ok(!seen.has(id),context+' twice '+id);
      seen.add(id);
      const rect=pixels(board.map[id],g);
      const {x,y,w,h}=rect;
      const label=context+' '+id+' '+JSON.stringify(rect);
      assert.ok(x>=0 && w>0 && x+w<=width && y>=0 && h>0 && y+h<=height,label);
      if (board.screens.length>1||multiple) {
        const margin=width<=800?29:43;
        assert.ok(x>=margin && x+w<=width-margin,label+' under arrow');
      }
      if (!editing) {
        assert.ok(x>=reserve || y>=reserve,label+' under avatar');
        const foot=short?height-(width<=800?93:99):height-(width<620?99:117);
        const right=short?width-(width<=800?49:55):width-(width<620?96:118);
        assert.ok(x+w<=right || y+h<=foot,label+' under corner actions');
      } else {
        assert.ok(y+h<=height-(width<620?105:78),label+' under edit tools');
      }
      for (const b of boxes) assert.ok(!hit(b,rect),label+' hits '+JSON.stringify(b));
      boxes.push(rect);
    }
  }
  assert.equal(seen.size,cards.length,context+' unreachable cards');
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
    for (const [width,height] of sizes) for (const editing of [false,true]) for (const multiple of [true,false]) {
      const options={width,height,editing,multiple};
      const board=measureBoard(d.slots,d.view,options);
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
    if (width>=900 && height>=585) {
      assert.equal(board.screens.length,1,width+' placed a row off-screen');
      assert.ok(board.map['link-0'].x>board.map['link-1'].x);
      assert.equal(board.map['link-3'].locked,true);
      for (let row=0;row<3;row++) {
        const rowBoxes=Array.from({length:5},(_,i)=>board.map['link-'+(row*5+i)]);
        assert.equal(new Set(rowBoxes.map(b=>b.y)).size,1,'row split while switching screens');
      }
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

test('phone and tablet projections follow edits from the nearest wider screen and keep independent positions',async()=>{
  const lib=await modules;
  const [,{measureBoard}]=lib;
  const apps=shortcuts.slice(3);
  const ids=apps.map(item=>item.id);
  const view={mode:'grid',rows:[{cards:[...ids],h:120,w:1300}]};
  const device=(width)=>({width,height:850,multiple:true});
  const order=width=>{
    const board=measureBoard(apps,view,device(width));
    check(apps,board,device(width),lib);
    return board.screens.flatMap(screen=>[...screen.ids]);
  };
  const custom=(width,slice,a,b)=>{
    const map=measureBoard(apps,view,device(width)).map;
    [map[a],map[b]]=[map[b],map[a]];
    view[slice]={...map};
  };
  custom(1920,'desktop','link-0','link-1');
  const desktop=order(1920);
  assert.equal(desktop[0],'link-1');
  for (const width of [1440,1060,1059,930,700,600,599,412,320]) assert.deepEqual(order(width),desktop,'width '+width);
  custom(920,'tablet','link-1','link-2');
  const tablet=order(920);
  assert.equal(tablet[0],'link-2');
  assert.deepEqual(order(390),tablet);
  custom(390,'phone','link-2','link-3');
  const phone=order(390);
  const snapshot=structuredClone(view);
  assert.equal(phone[0],'link-3');
  for (const width of [599,600,1060,1059,320,1920,1024,960,393,1366]) {
    assert.deepEqual(order(width),width<600?phone:width<1060?tablet:desktop);
    assert.deepEqual(view,snapshot);
  }
});

test('narrow windows reflow adjoining rows of links in order, preserving deliberate gaps',async()=>{
  const lib=await modules;
  const [,{measureBoard}]=lib;
  const links=shortcuts.slice(3);
  const phone=Object.fromEntries(links.map(({id},i)=>[id,{x:i%3*4,y:Math.floor(i/3)*3.4,w:4,h:3.4}]));
  const options={width:320,height:700,multiple:true};
  function read() {
    const board=measureBoard(links,{phone},options);
    check(links,board,options,lib);
    const rows=new Map();
    for (const id of board.screens.flatMap(s=>[...s.ids])) {
      const y=board.map[id].y;
      rows.set(y,(rows.get(y)||0)+1);
    }
    return [...rows.values()];
  }
  assert.deepEqual(read(),[2,2,2,2,2,2,2,1]);
  for(const item of links.slice(3)) phone[item.id].y+=2;
  assert.deepEqual(read(),[2,1,2,2,2,2,2,2]);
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
