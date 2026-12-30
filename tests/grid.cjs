const {test}=require('node:test');
const assert=require('node:assert/strict');
const grid=import('../features/board-layout.js');
const persistence=import('../features/workspace-data.js');

const tools='time weather search todo notes agenda focus countdate calculator habit ai world text date timer countdown alarm calendar analog counter image progress links converter'.split(' ');
const server='cpu ram gpu network uptime storage cpu-temp power top-processes plex-recent plex-streams overseerr-requests fileflows-queue'.split(' ');
const entries=types=>types.map((type,i)=>({id:type+'-'+i,type}));

test('starter layouts fit a phone, half-screen window, laptop and wide monitor without overlapping',async()=>{
  const {arrange,gridFor,hit,pixels}=await grid;
  for (const width of [300,320,360,390,428,599,600,640,800,959,1059,1060,1180,1280,1366,1440,1536,1920,2560,3440,5120]) {
    for (const multiple of [false,true]) for (const gap of [6,undefined,28]) {
      for (const preset of ['focus','everyday','blank','server','plan','pack']) {
        const g=gridFor(width,{gap},multiple);
        const cards=preset==='server'?entries(server):entries([...tools,...Array(15).fill('app')]);
        const map=arrange(cards,g,{preset});
        for (const [index,{id}] of cards.entries()) {
          const {x,y,w,h}=pixels(map[id],g);
          const context=[width,multiple?'carousel':'single',gap,preset,id].join(' ');
          assert.ok(w>0&&h>0&&x>=0&&y>=0&&x+w<=width,context);
          if (multiple) {
            const rail=width<=800?29:43;
            assert.ok(x>rail && x+w<width-rail,context+' touches a navigation control');
          }
          for (const after of cards.slice(index+1)) {
            assert.ok(!hit(map[id],map[after.id]),context+' hits '+after.id);
          }
        }
      }
    }
  }
});

test('swap, push, layering and locks respect the requested destination without mutating the source',async()=>{
  const {displace,vacant}=await grid;
  const box={x:1,y:2,w:4,h:3};
  const source={a:box,b:{...box,x:5},c:{...box,x:5,y:5}};
  const copy=structuredClone(source);
  const move={a:{...box,x:5}};
  assert.deepEqual(displace(source,move,'swap').b,box);
  assert.equal(displace(source,move,'push').c.y,8);
  assert.deepEqual(displace(source,move,'layer').b,move.a);
  assert.deepEqual(source,copy);
  source.b.locked=true;
  assert.equal(displace(source,move,'push'),null);
  assert.equal(displace(source,{b:box},'layer'),null);
  assert.deepEqual(vacant({x:0,y:0,w:10,h:2},{b:{x:0,y:0,w:10,h:50000}},10),{x:0,y:50000,w:10,h:2});
});
test('device maps stay independent as window widths change',async()=>{
  const {gridFor,arrange}=await grid;
  const items=[{type:'app',id:'a'},{type:'notes',id:'b'}];
  const view={phone:{a:{x:1,y:1,w:4,h:4}},desktop:{b:{x:25,y:10,w:20,h:15,locked:true}}};
  const before=structuredClone(view);
  for (const width of [1920,810,391,1350,360,1060,1920]) {
    const g=gridFor(width,view);
    const positions=arrange(items,g,view);
    if (g.slice==='phone') assert.deepEqual(positions.a,view.phone.a);
    if (g.slice==='desktop') assert.deepEqual(positions.b,view.desktop.b);
  }
  assert.deepEqual(view,before);
});

test('invalid layout files cannot inject card contents, duplicate IDs or invalid coordinates',async()=>{
  const {validLayout,validWorkspace,emptyWorkspace,layoutAppearance}=await persistence;
  const item={id:'layout-1',name:'Laptop',view:{mode:'grid'},slots:[
    {id:'app-123',type:'app',app:{url:'https://example.test',name:'Test'}},
    {id:'widget-notes',type:'notes',appearance:{fontScale:1.25}}]};
  const data=emptyWorkspace();
  data.layouts.push(item);
  assert.ok(validWorkspace(data));
  assert.deepEqual(layoutAppearance({html:'draft',geminiApiKey:'private',fontScale:1.1}),{fontScale:1.1});
  for (const edit of [
    l=>l.slots.push(l.slots[0]),
    l=>delete l.slots[0].app,
    l=>l.slots[1].appearance.text='old content',
    l=>l.slots[1].id='constructor',
    l=>l.view.columns=-1,
    l=>l.view.desktop={b:{x:1,y:1,w:2,h:Infinity}},
    l=>l.view.phone={a:{x:0,y:1,w:7,h:0}},
    l=>l.slots[0].app.url='data:text/plain,hello',
  ]) {
    const testItem=structuredClone(item);
    edit(testItem);
    assert.equal(validLayout(testItem),false);
    assert.equal(validWorkspace({...data,layouts:[testItem]}),false);
  }
});
test('former server pages with repeated IDs preserve unsaved active-page edits and duplicate sites',async()=>{
  const {convertPages,migratePages,validWorkspace}=await persistence;
  const box={x:40,y:20,w:2,h:2.5};
  const first={apps:[{id:'demo',url:'https://demo.example',name:'Demo'}],widgetSettings:{'widget-notes':{text:'Home note'}},
    widgetLayout:{demo:box,'widget-notes':box}};
  const previous={activePageId:'b',pages:[{id:'a',name:'Home',state:first},{id:'b',name:'Work',state:structuredClone(first)}]};
  const normalize=items=>items.map(i=>({...i}));
  const converted=convertPages(previous,normalize);
  assert.equal(converted.apps.length,2);
  assert.notEqual(converted.apps[0].id,converted.apps[1].id);
  assert.ok(validWorkspace(converted.workspace));
  const values=new Map([['dashboard_pages_v1',JSON.stringify(previous)],['dashboard_server_widget_access_v1','old'],
    ['dashboard_single_widget_settings',JSON.stringify({'widget-notes':{text:'Edited in another tab'}})]]);
  const storage={getItem:k=>values.get(k)??null,removeItem:k=>values.delete(k),setItem:(k,v)=>values.set(k,v)};
  const issues=[];
  migratePages(storage,normalize,issues);
  assert.deepEqual(issues,[]);
  const notes=JSON.parse(storage.getItem('dashboard_single_widget_settings'));
  assert.equal(notes['widget-notes'].text,'Home note');
  assert.equal(notes['widget-notes-2'].text,'Edited in another tab');
  assert.equal(storage.getItem('dashboard_server_widget_access_v1'),null);
  assert.equal(storage.getItem('dashboard_pages_v1'),null);
  const snapshot=structuredClone(values);
  migratePages(storage,normalize,issues);
  assert.deepEqual(values,snapshot);
});
