import {measureBoard,screenGrid} from './viewport.js';
import {cacheLaunch} from './launch-cache.js';
import {arrange,clamp,constrain,gridWidth,pixels,slices,vacant} from './board-layout.js';
import {emptyWorkspace,pagesKey} from './workspace-data.js';
import {notify,toggleExpanded} from './dialogs.js';
import {localStorage} from './storage.js';

const byId=id=>document.getElementById(id);
const lastKey='dashboard_last_page';
const pageItem=tile=>({id:tile.dataset.id,type:tile.dataset.widgetType});
const caption=text=>String(text).replace(/\s+/g,' ').trim().slice(0,60);
const identifier=()=>Date.now().toString(36)+'-'+Math.random().toString(36).slice(2,9);

export function createWorkspace({editor,store,settings,getApps,saveAll,generateApps,editControls,
  updateTime,normalizeDashboardUrl,exportSettings,updateSetting,matches,filtering,onlinePhotos,getLocation}) {
  const body=document.body;
  const header=document.querySelector('.launcher-header');
  const arrows=byId('page-arrows'), previous=byId('page-previous'), next=byId('page-next');
  const announcement=byId('page-announcement');
  const container=byId('container');
  const messages=byId('dashboard-messages');
  const tools=byId('edit-tools');
  let messageHeight=0,editingHeight=0;
  const resizeControls=new ResizeObserver(()=>{
    if (!enabled) return;
    const h=messages.offsetHeight;
    const reserved=editor.isEditMode?tools.offsetHeight:0;
    if (h!==messageHeight || reserved!==editingHeight) refresh();
  });
  resizeControls.observe(messages);
  resizeControls.observe(tools);
  function setScene(value) {
    if (value===(view().scene||'')) return;
    remember();
    view().scene=value;
    complete();
  }
  const pageButton=byId('manage-pages');
  const empty=byId('empty-board');
  let data=JSON.parse(localStorage.getItem(pagesKey)||'null')||emptyWorkspace();
  // Keep saved pixel layouts as a read-only migration source. Every page,
  // including a single-page install, uses the same responsive editor.
  const home=data.views.home;
  const legacy=home.mode||settings.homeLayout||(localStorage.getItem('dashboard_classic_responsive_layout')==='1'?'grid':'free');
  if (legacy==='free' && !home.legacy && !home.desktop) home.legacy=structuredClone(editor.layoutById||{});
  home.mode='grid';
  let screen=0,screens=[],revealId='';
  function initialPage() {
    const id=new URLSearchParams(location.search).get('page') ||
      (data.start==='last'?localStorage.getItem(lastKey):data.start);
    return data.pages.some(page=>page.id===id)?id:'home';
  }
  let page=initialPage(),geometry,positions={},elements=new Map(),enabled=false,studio,loading;
  const selected=new Set(),back=[],forward=[];
  let drop,gridAdd;
  const view=()=>data.views[page];
  const mode=()=>'grid';
  const idFor=id=>data.assigned[id]||'home';
  const members=(id=page)=>editor.getWidgets().filter(el=>idFor(el.dataset.id)===id && !el.classList.contains('server-locked'));
  const owns=id=>idFor(id)===page;
  function persist() { return store.commit({[pagesKey]:data}); }
  function refresh() {editor.syncWidgetLayouts({persistLayout:false});}
  function renderTabs() {
    arrows.hidden=data.pages.length<2 && screens.length<2;
    const index=data.pages.findIndex(p=>p.id===page);
    previous.title='Previous · '+(screen>0?currentName()+' '+screen:data.pages.at(index-1).name);
    next.title='Next · '+(screen+1<screens.length?currentName()+' '+(screen+2):data.pages[(index+1)%data.pages.length].name);
    document.title=page==='home'?'Dashboard X':currentName()+' · Dashboard X';
    header.classList.toggle('has-pages',!arrows.hidden);
    for (const item of document.querySelectorAll('[data-page-name]')) {
      if (item.textContent!==currentName()) item.textContent=currentName();
    }
    byId('scene-page').title=currentName();
  }
  const currentName=()=>data.pages.find(p=>p.id===page)?.name||'Home';

  function saveUrl(replace=false) {
    const url=new URL(location.href);
    if (page==='home' && data.start==='home') url.searchParams.delete('page');
    else url.searchParams.set('page',page);
    url.searchParams.delete('view');
    if (url.href!==location.href) {
      try {history[replace?'replaceState':'pushState'](history.state,'',url);} catch { /* Embedded */ }
    }
    if (data.start==='last') try {localStorage.setItem(lastKey,page);} catch { /* Optional */ }
  }

  let finishSlide;
  function slide(leaving,direction) {
    const animations=[];
    const duration=310;
    const move=(el,from,to)=>{
      const frame=(x,opacity)=>({translate:x+'vw 0',opacity});
      animations.push(el.animate([frame(from,from ? .4 : 1),frame(to,to ? .4 : 1)],
        {duration,easing:'cubic-bezier(.25,.8,.24,1)'}));
    };
    const outgoing=leaving.filter(el=>el.isConnected && el.classList.contains('other-page'));
    for (const tile of outgoing) {
      tile.classList.add('page-leaving');
      tile.inert=true;
      move(tile,0,-100*direction);
    }
    for (const tile of elements.values()) move(tile,100*direction,0);
    if (!empty.hidden) move(empty,100*direction,0);
    body.classList.add('changing-page');
    const finish=()=>{
      if (finishSlide!==finish) return;
      finishSlide=null;
      body.classList.remove('changing-page');
      for (const a of animations) a.cancel();
      for (const tile of outgoing) {
        tile.classList.remove('page-leaving');
        tile.inert=false;
      }
    };
    finishSlide=finish;
    Promise.allSettled(animations.map(a=>a.finished)).then(finish);
  }
  function go(id,{history=true,direction=0,pane=0}={}) {
    if (!data.pages.some(entry=>entry.id===id)) return;
    finishSlide?.();
    const animate=direction && enabled && (id!==page || pane!==screen) && !editor.isEditMode &&
      Element.prototype.animate && !settings.reduceMotion && !matchMedia('(prefers-reduced-motion: reduce)').matches;
    const leaving=animate?[...elements.values()]:null;
    if (document.querySelector('.one-button-widget.fullscreen')) toggleExpanded();
    studio?.cancel();
    gridAdd=drop=null;
    store.flush();
    selected.clear();
    screen=pane;
    if (direction) revealId='';
    if (history) savePage(id);
    else page=id;
    refresh();
    if (leaving) slide(leaving,direction);
    if (direction) announcement.textContent=currentName()+' · '+(screens.length>1?
      'screen '+(screen+1)+' of '+screens.length:(data.pages.findIndex(p=>p.id===id)+1)+' of '+data.pages.length);
  }
  function savePage(id) {
    page=id;
    saveUrl();
  }
  function onHistory() {
    const requested=initialPage();
    if (requested!==page) go(requested,{history:false});
  }
  function adjacent(dir) {
    const target=screen+dir;
    if (target>=0 && target<screens.length) return go(page,{direction:dir,pane:target,history:false});
    if (data.pages.length<2 && screens.length<2) return;
    const i=data.pages.findIndex(p=>p.id===page);
    go(data.pages[(i+dir+data.pages.length)%data.pages.length].id,{direction:dir,pane:dir<0?Infinity:0});
  }
  previous.onclick=()=>adjacent(-1);
  next.onclick=()=>adjacent(1);
  let swipe;
  container.addEventListener('touchstart',event=>{
    swipe=null;
    if (!enabled || editor.isEditMode || arrows.hidden || event.touches.length!==1 ||
      event.target.closest('input,button,textarea,[contenteditable],.one-button-widget,.fullscreen')) return;
    const {clientX:x,clientY:y}=event.touches[0];
    if (x>24 && x<innerWidth-24) swipe={x,y,at:performance.now()};
  },{passive:true});
  container.addEventListener('touchend',event=>{
    if (!swipe || !event.changedTouches.length) return;
    const {x,y,at}=swipe;
    swipe=null;
    const {clientX,clientY}=event.changedTouches[0];
    if (performance.now()-at<650 && Math.abs(clientX-x)>Math.max(65,2*Math.abs(clientY-y))) adjacent(clientX<x?1:-1);
  },{passive:true});
  container.addEventListener('touchcancel',()=>{swipe=null;});
  window.addEventListener('popstate',onHistory);
  function addPage(name,options={}) {
    const id='page-'+identifier();
    for (const entry of data.pages) data.views[entry.id].mode='grid';
    data.pages.push({id,name:caption(name)||'Page '+(data.pages.length+1)});
    data.views[id]={mode:'grid',preset:'blank',...options};
    return id;
  }
  function placeOnPage(id,to) {
    if (to==='home') delete data.assigned[id];
    else data.assigned[id]=to;
  }
  function removePosition(id) {
    const old=idFor(id);
    const saved={page:old,positions:{}};
    for (const key of [...slices,'legacy']) {
      const map=data.views[old]?.[key];
      if (map?.[id]) {
        saved.positions[key]=map[id];
        delete map[id];
      }
    }
    selected.delete(id);
    delete data.assigned[id];
    return saved;
  }
  function detach(id) {
    const first=!view().mode;
    view().mode=mode();
    const saved=removePosition(id);
    if (first || enabled || saved.page!=='home' || Object.keys(saved.positions).length) persist();
    return saved;
  }
  function restore(id,saved) {
    if (!saved || !data.views[saved.page]) return;
    placeOnPage(id,saved.page);
    for (const [key,box] of Object.entries(saved.positions)) (data.views[saved.page][key]||={})[id]=box;
    if (enabled || saved.page!=='home') persist();
  }
  function register(id,type) {
    if (!id) return;
    clearHistory();
    placeOnPage(id,page);
    revealId=id;
    if (enabled && geometry) {
      const g=geometry;
      const start=drop;
      drop=null;
      const list=[...members().map(pageItem).filter(i=>i.id!==id),{id,type}];
      const preset=view().preset||'focus';
      // Apps join the starter grid until it is edited. Other additions keep
      // every current card in place, even if a newly added card appears first
      // in the document.
      if (start || view()[g.slice] || type!=='app' || preset==='blank') {
        const map={...view()[g.slice],...positions};
        delete map[id];
        const candidate=arrange(list,g,{...view(),[g.slice]:map})[id];
        if (candidate) {
          const target=start?constrain({...candidate,...start},g,type):candidate;
          map[id]=vacant(target,map,g.cols);
          view()[g.slice]=map;
        }
      }
      view().mode='grid';
      persist();
    } else if (page!=='home') persist();
  }

  function paint(tile,box,g) {
    const px=pixels(box,g);
    const logical={x:px.x,y:px.y,w:(px.w+12)/89,h:(px.h+12)/89};
    editor.applyLayoutToWidget(tile,logical);
    // The older pixel layout used a one-unit minimum. Tiny launcher cards
    // and fine settings can be smaller than that on the responsive grid.
    if (px.w<77) tile.style.width=px.w+'px';
    if (px.h<77) tile.style.height=px.h+'px';
    tile.style.setProperty('--layer',String(clamp(Number(box.z)||1,1,38)));
    tile.style.setProperty('--tile-size',px.w+'px');
    tile.classList.toggle('board-locked',!!box.locked);
    tile.classList.toggle('board-selected',selected.has(tile.dataset.id));
    tile.classList.toggle('board-short',px.h<100);
    tile.classList.toggle('board-small',px.w<156 || px.h<87);
    tile.classList.toggle('board-narrow',px.w<145);
    tile.classList.toggle('board-tiny',px.w<83);
    const control=tile.querySelector('.single-resize-handle');
    if (control && !control.dataset.freeform) {
      control.dataset.freeform='true';
      control.title='Drag to resize';
      control.setAttribute('aria-label','Resize with Alt + Shift + arrows');
      control.innerHTML='<i class="uil uil-move-diagonal-2"></i>';
    }
  }
  // An expanded card keeps its normal inline size while the full-screen
  // UI owns its bounds. The underlying grid can change in the meantime.
  container.addEventListener('dashboard-expansion',event=>{
    const tile=event.target,id=tile.dataset.id;
    if (geometry && elements.get(id)===tile && !tile.classList.contains('fullscreen')) paint(tile,positions[id],geometry);
  },true);
  function sync() {
    enabled=true;
    const all=editor.getWidgets();
    const simple=!!view().simple;
    const searching=simple && !editor.isEditMode && filtering();
    body.classList.add('board-layout');
    body.classList.toggle('simple-page',simple);
    body.classList.toggle('workspace-editing',editor.isEditMode);
    const wallpaper=view().scene||'';
    if (body.dataset.boardScene!==wallpaper) body.dataset.boardScene=wallpaper;
    const online=/^online-(\d+)$/.exec(wallpaper);
    const photo=online && onlinePhotos[Number(online[1])];
    if (photo) body.style.setProperty('--page-photo','url("'+photo+'")');
    else body.style.removeProperty('--page-photo');
    byId('page-appearance').hidden=data.pages.length<2 && !wallpaper;
    byId('scene-clear').hidden=!wallpaper;
    byId('page-pictures-hint').hidden=!wallpaper;
    byId('shelf-add').hidden=!simple;
    const list=[];
    elements=new Map();
    body.dataset.boardStyle=view().style||'glass';
    for (const tile of all) {
      const {id,widgetType:type}=tile.dataset;
      const active=owns(id)&&matches(tile);
      tile.classList.toggle('other-page',!active);
      if (!active || tile.classList.contains('server-locked')) continue;
      list.push({id,type});
      elements.set(id,tile);
    }
    empty.hidden=!!list.length || searching;
    byId('simple-empty').hidden=!searching||!!list.length;
    const width=gridWidth();
    const height=innerHeight;
    if (geometry && (geometry.width!==width || geometry.height!==height)) {
      const focused=container.querySelector('[data-id].fullscreen') || document.activeElement?.closest('#apps [data-id]');
      if (focused && owns(focused.dataset.id)) revealId=focused.dataset.id;
      finishSlide?.();
    }
    messageHeight=messages.offsetHeight;
    editingHeight=editor.isEditMode?tools.offsetHeight:0;
    const banner=messageHeight?messageHeight+18:0;
    body.style.setProperty('--message-offset',banner+'px');
    const board=measureBoard(list,searching?{preset:'focus',simple:true,columns:view().columns}:view(),{
      width,height,gutter:width-document.body.clientWidth,
      banner,editingHeight,multiple:data.pages.length>1,groups:!byId('app-groups').hidden,editing:editor.isEditMode
    });
    positions=board.map;
    screens=board.screens;
    screen=clamp(screen,0,screens.length-1);
    if (revealId) {
      const target=screens.findIndex(pane=>pane.ids.has(revealId));
      if (target>=0) {screen=target;revealId='';}
    }
    renderTabs();
    const ids=screens[screen].ids;
    const g=geometry=screenGrid(board,screen);
    body.dataset.boardSize=g.slice;
    body.style.setProperty('--pitch-x',g.dx+'px');
    body.style.setProperty('--pitch-y',g.dy+'px');
    body.style.setProperty('--board-edge',g.edge+'px');
    body.style.setProperty('--board-left',g.left+'px');
    body.style.setProperty('--board-gap',g.gap+'px');
    body.style.setProperty('--board-height',innerHeight+'px');
    body.style.setProperty('--board-middle',Math.round(board.top+board.available/2)+'px');
    let changed=false;
    for (const {id,type} of list) {
      const tile=elements.get(id);
      if (!ids.has(id)) {
        tile.classList.add('other-page');
        elements.delete(id);
        selected.delete(id);
        continue;
      }
      const first=tile.dataset.widgetBound!=='true';
      if (!editor.layoutById[id]) {
        const px=pixels(positions[id],g);
        editor.layoutById[id]={x:px.x,y:px.y,w:(px.w+12)/89,h:(px.h+12)/89};
        changed=true;
      }
      if (first) tile.dataset.canDelete=String(type==='app'||editor.canDeleteWidget(id,type));
      if (!tile.classList.contains('fullscreen')) paint(tile,positions[id],g);
      if (first) editor.bindWidgetEvents(tile);
      if (first || tile.dataset.editState!==String(editor.isEditMode)) editControls(tile,editor.isEditMode);
      if (editor.isEditMode) studio?.controls(tile);
    }
    if (changed) editor.saveLayout();
    editor.syncToggleLabel();
    updateTime();
    if (editor.isEditMode) studio?.status();
    else cacheLaunch(editor,localStorage);
    return true;
  }

  async function ensureStudio() {
    if (studio) return studio;
    if (!loading) loading=import('./workspace-studio.js').then(mod=>studio=mod.createStudio(api))
      .catch(()=>{loading=null;notify('The page editor could not load. Try again.');});
    return loading;
  }
  function open(name,...args) {
    return ensureStudio().then(tool=>tool?.[name](...args));
  }
  function edit(enabledNow) {
    finishSlide?.();
    if (!enabledNow) {
      studio?.cancel();
      selected.clear();
      studio?.status();
    }
    if (enabledNow) {
      ensureStudio().then(tool=>{
        if (tool && editor.isEditMode && enabled) {
          for (const tile of elements.values()) tool.controls(tile);
          tool.status();
        }
      });
    }
    if (enabled) refresh();
  }
  function start(event,tile,type) {
    if (!enabled) return false;
    if (studio) studio.start(event,tile,type);
    return true;
  }
  function complete(full=false) {
    if (full) {
      saveAll(data);
      editor.ensureSavedUtilityWidgets();
      generateApps();
    } else persist();
    refresh();
    renderTabs();
  }
  function remember(before) {
    const previous=before||structuredClone(data);
    if (back.length>=40) back.shift();
    back.push(previous);
    forward.length=0;
  }
  function travel(direction) {
    const source=direction<0?back:forward,target=direction<0?forward:back;
    if (!source.length) return;
    target.push(structuredClone(data));
    // Position history must not undo a separately saved or deleted layout.
    const library=data.layouts;
    data=source.pop();
    data.layouts=library;
    selected.clear();
    if (!data.pages.some(item=>item.id===page)) page='home';
    saveUrl(true);
    complete();
  }
  function clearHistory() {back.length=forward.length=0;}
  function jumpToTile(tile) {
    if (!enabled || !tile) return;
    const id=tile.dataset.id;
    if (!owns(id)) {revealId=id;go(idFor(id));}
    else if (!elements.has(id)) {revealId=id;refresh();}
  }
  pageButton.onclick=()=>open('manager');
  byId('page-new').onclick=()=>open('newPage');
  byId('open-pages-settings').onclick=()=>open('manager');
  byId('open-layouts-settings').onclick=()=>open('manager','layouts');
  byId('grid-options').onclick=()=>open('options');
  byId('layout-save').onclick=()=>open('saveLayout');
  byId('grid-undo').onclick=()=>travel(-1);
  byId('grid-redo').onclick=()=>travel(1);
  byId('empty-add').onclick=()=>editor.openAddWidgetPanel();
  byId('empty-layouts').onclick=()=>open('manager','layouts');
  container.addEventListener('dblclick',e=>{
    if (!enabled || !editor.isEditMode || e.target.closest('[data-id],button,input,a,dialog')) return;
    gridAdd={x:Math.floor((e.clientX-geometry.left)/geometry.dx),y:Math.floor((e.clientY+scrollY-geometry.edge)/geometry.dy)};
    editor.openAddWidgetPanel();
  });
  document.addEventListener('keydown',e=>{
    if (e.defaultPrevented || e.isComposing || document.querySelector('dialog[open],.fullscreen,.panel-open,#weather-panel.open') ||
        e.target.closest('input:not(.searchbox),select,textarea,[contenteditable=true]')) return;
    if (e.altKey && !e.ctrlKey && !e.metaKey && ['PageDown','PageUp'].includes(e.key)) {
      e.preventDefault();adjacent(e.key==='PageDown'?1:-1);return;
    }
    if (e.target.closest('.searchbox')) return;
    if (enabled && !editor.isEditMode && e.key.toLowerCase()==='e' && !e.metaKey && !e.ctrlKey && !e.altKey) {
      e.preventDefault();editor.setEditMode(true);return;
    }
    if (enabled && editor.isEditMode) studio?.key(e);
  },true);
  const api={
    get data(){return data;},get page(){return page;},get g(){return geometry;},get map(){return positions;},
    get elements(){return elements;},get active(){return enabled;},get view(){return view();},
    get canCache(){return screen===0 && !(view().simple && filtering());},
    get undoCount(){return back.length;},get redoCount(){return forward.length;},
    header,editor,store,settings,updateSetting,exportSettings,getApps,getLocation,normalizeDashboardUrl,selected,
    travel,remember,clearHistory,paint,go,adjacent,saveUrl,renderTabs,complete,refresh,persist,addPage,idFor,
    currentName,members,placeOnPage,removePosition,caption,identifier,open,sync,edit,start,restore,detach,register,
    setScene,jumpToTile,owns,mode,
    prepareAdd(){drop=gridAdd;gridAdd=null;},
    cancelAdd(){gridAdd=drop=null;}
  };
  body.dataset.boardStyle=view().style||'glass';
  renderTabs();
  return api;
}
