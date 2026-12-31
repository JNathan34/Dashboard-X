import {arrange, clamp, constrain, displace, gridFor, gridStop, hit, minimum, pixels, round, slices, validLayout, layoutAppearance, confirmAction, editText, notify} from './shared.js';
import {pageDesigns} from './designs.js';
import {arrangement,canvasGrid} from './canvas.js';
import {compactLogos,catalog} from './shared.js';
import {fromOriginal} from './legacy-layout.js';

const $=id=>document.getElementById(id);
const clone=object=>structuredClone(object);

function panel(id,title,html) {
  const dialog=document.createElement('dialog');
  dialog.className='dashboard-dialog studio-dialog';
  dialog.id=id;
  dialog.setAttribute('aria-labelledby',id+'-title');
  dialog.innerHTML=`<div class="dialog-heading"><h2></h2>
    <button data-dismiss aria-label="Close"><i class="uil uil-times"></i></button></div>`+html;
  const heading=dialog.querySelector('h2');
  heading.id=id+'-title';
  heading.textContent=title;
  document.body.append(dialog);
  dialog.onclose=()=>dialog.remove();
  dialog.showModal();
  return dialog;
}
function label(parent,tag,text) {
  const el=document.createElement(tag);
  el.textContent=text;
  parent.append(el);
  return el;
}
function button(text,icon,action,iconOnly=false) {
  const control=document.createElement('button');
  control.type='button';
  if (icon) {
    const mark=document.createElement('i');
    mark.className='uil '+icon;
    mark.setAttribute('aria-hidden','true');
    control.append(mark);
  }
  if (!iconOnly) control.append(text);
  else {
    control.setAttribute('aria-label',text);
    control.title=text;
  }
  control.onclick=action;
  return control;
}

export function createStudio(space) {
  const {editor,selected}=space;
  let stop;
  const activeSlice=()=>space.g?.slice||arrangement(space.view);
  const tiles=()=>space.members().map(el=>({id:el.dataset.id,type:el.dataset.widgetType}));
  const selection=$('selection-options');
  selection.onclick=()=>tileMenu(space.elements.get([...selected][0]));
  const output=$('grid-position');
  function status() {
    // Ordinary resizes preserve the grid and any open position fields.
    const sized=document.querySelector('dialog[open][data-grid-slice]');
    if (sized && (sized.dataset.gridSlice!==activeSlice() ||
        (sized.dataset.gridCard && !space.elements.has(sized.dataset.gridCard)))) {
      sized.close();
      notify('Page changed. Reopen the card menu to edit its position.');
    }
    $('grid-undo').disabled=!space.undoCount;
    $('grid-redo').disabled=!space.redoCount;
    $('grid-caption').textContent=space.active?space.g.cols+' columns':'';
    selection.hidden=!selected.size;
    selection.textContent=selected.size>1?selected.size+' cards':'Card';
    for (const [id,el] of space.elements) el.classList.toggle('board-selected',selected.has(id));
  }
  function controls(tile) {
    const id=tile.dataset.id;
    const type=tile.dataset.widgetType;
    tile.dataset.editLabel=type==='search'?'Search':type==='weather'?'Weather':editor.getWidgetLabel(id,type);
    if (!tile.querySelector('.card-more')) {
      const menu=button('Card actions','uil-ellipsis',event=>{
        event.preventDefault();
        event.stopPropagation();
        tileMenu(tile);
      },true);
      menu.className='card-more';
      tile.append(menu);
    }
    tile.querySelector('.card-more').title=space.map[id]?.locked?'Locked · Card actions':'Card actions';
  }
  const beyondPage=(map,g)=>Object.values(map).some(b=>b.x+b.w>g.cols+.001 || b.y+b.h>g.lastRow+.001);
  const noRoom=()=>notify('Not enough room on this page. Resize a card or choose another page.');
  function saveMap(map) {
    if (!map) return notify('A locked card is in the way.');
    if (beyondPage(map,space.g)) {space.refresh();return noRoom();}
    space.remember();
    space.view.mode='grid';
    // Remember the size before the first resize, separately for each device
    // layout. A fractional width from a centred row may be between snap stops.
    for (const [id,box] of Object.entries(map)) {
      const prev=space.map[id];
      if (!prev || (prev.w===box.w && prev.h===box.h)) continue;
      map[id]={...box,baseW:prev.baseW||prev.w,baseH:prev.baseH||prev.h};
    }
    // Do not discard private placements while the server is locked or offline.
    space.view[activeSlice()]={...space.view[activeSlice()],...map};
    space.complete();
  }
  function restoreSize(id) {
    const current=space.map[id];
    if (!current || current.locked) return;
    const g=space.g, type=space.elements.get(id).dataset.widgetType;
    let w=current.baseW, h=current.baseH;
    if (!w || !h) {
      const list=tiles(), view={...space.view,[g.slice]:undefined};
      const defaults=arrange(list,g,fromOriginal(list,g,view));
      ({w,h}=defaults[id]);
    }
    const box=constrain({...current,w,h},g,type);
    if (box.w===current.w && box.h===current.h) return notify('Already at the original size.');
    saveMap(displace(space.map,{[id]:box},space.view.policy||'swap'));
  }
  // Grid steps are relative to the drag origin. Imported or freely placed
  // cards can land a fraction of a step inside a neighbour and push a row.
  function alignEdges(base,id,a,g,step) {
    const others=Object.keys(base).filter(key=>key!==id).map(key=>base[key]);
    let x=a.x,y=a.y,bestX=step/2,bestY=step/2;
    for (const b of others) {
      if (a.y<b.y+b.h && b.y<a.y+a.h) {
        for (const edge of [b.x+b.w,b.x-a.w]) {
          const d=Math.abs(edge-a.x);
          if (d<=bestX && edge>=0 && edge+a.w<=g.cols) {x=round(edge);bestX=d;}
        }
      }
      if (a.x<b.x+b.w && b.x<a.x+a.w) {
        for (const edge of [b.y+b.h,b.y-a.h]) {
          const d=Math.abs(edge-a.y);
          if (d<=bestY && edge>=g.firstRow && edge+a.h<=g.lastRow) {y=round(edge);bestY=d;}
        }
      }
    }
    if (x===a.x && y===a.y) return;
    const aligned={...a,x,y};
    if (!others.some(b=>hit(aligned,b))) Object.assign(a,aligned);
  }
  function change(base,id,dx,dy,resize,step=editor.snapScale) {
    const g=space.g;
    const first=base[id];
    if (resize) {
      const min=minimum(space.elements.get(id).dataset.widgetType,g);
      const box={...first};
      if (dx) box.w=gridStop(first.w+dx,step,min.w,g.cols-first.x);
      if (dy) box.h=gridStop(first.h+dy,step,min.h,g.lastRow-first.y);
      // A card on a centred or imported row may have a fractional origin.
      // Prefer an exact shared boundary over a tiny overlap when resizing.
      if (step && space.view.policy!=='layer') {
        for (const [key,b] of Object.entries(base)) {
          if (key===id) continue;
          const w=round(b.x-box.x),h=round(b.y-box.y);
          if (dx && w>=min.w && Math.abs(w-box.w)<=step/2 &&
              box.y<b.y+b.h && b.y<box.y+box.h) box.w=w;
          if (dy && h>=min.h && Math.abs(h-box.h)<=step/2 &&
              box.x<b.x+b.w && b.x<box.x+box.w) box.h=h;
        }
      }
      return displace(base,{[id]:box},space.view.policy||'swap');
    }
    const group=[...selected].filter(key=>base[key] && !base[key].locked);
    if (!group.length || first.locked) return null;
    const changes={};
    if (step && dx) dx=gridStop(first.x+dx,step,0,g.cols-first.w)-first.x;
    if (step && dy) dy=gridStop(first.y+dy,step,g.firstRow,g.lastRow-first.h)-first.y;
    for (const key of group) {
      const box=base[key];
      dx=clamp(dx,-box.x,g.cols-box.x-box.w);
      dy=clamp(dy,g.firstRow-box.y,g.lastRow-box.y-box.h);
    }
    for (const key of group) {
      const box=base[key];
      changes[key]={...box,x:round(box.x+dx),y:round(box.y+dy)};
    }
    if (group.length===1 && step && (dx || dy) && space.view.policy!=='layer')
      alignEdges(base,id,changes[id],g,step);
    // Dropping onto another shortcut should reliably exchange the pair,
    // even when the pointer is a few pixels off the exact snap stop.
    if (group.length===1 && (space.view.policy||'swap')==='swap' && step) {
      const a=changes[id];
      const dest=Object.entries(base).find(([other,b])=>other!==id && !b.locked &&
        Math.abs(a.w-b.w)<.002 && Math.abs(a.h-b.h)<.002 &&
        Math.abs(a.x-b.x)<a.w*.38 && Math.abs(a.y-b.y)<a.h*.38);
      if (dest) {a.x=dest[1].x;a.y=dest[1].y;}
    }
    return displace(base,changes,space.view.policy||'swap');
  }
  function cancel() {stop?.();}
  function start(event,tile,type) {
    if (stop || !event.isPrimary) return;
    const id=tile.dataset.id;
    const base=space.map, g=space.g;
    const resize=type==='resize';
    if (!base[id]) return;
    const multi=event.shiftKey||event.ctrlKey||event.metaKey;
    if (!multi && !selected.has(id)) selected.clear();
    if (multi && selected.has(id) && !resize) {selected.delete(id);status();return;}
    selected.add(id);
    status();
    tile.focus({preventScroll:true});
    if (base[id].locked) return;
    const startX=event.clientX,startY=event.clientY+scrollY;
    let x=startX,y=event.clientY,free=event.altKey,dragging=false,frame=0,result;
    const pointer=event.pointerId;
    const signal=new AbortController();
    const opts={signal:signal.signal};
    function preview() {
      frame=0;
      if (g!==space.g || !space.active || !editor.isEditMode) return abort();
      const dy=y+scrollY-startY,dx=x-startX;
      if (!dragging && Math.hypot(dx,dy)<4) return;
      if (!dragging) {
        dragging=true;
        document.body.classList.add('board-dragging');
        for (const key of selected) if (!base[key]?.locked && (!resize || key===id))
          space.elements.get(key)?.classList.add('board-moving');
      }
      const step=free?0:editor.snapScale;
      const delta=(v,pitch)=>Math.abs(v)<3 && step?0:v/(pitch*g.scale);
      result=change(base,id,delta(dx,g.dx),delta(dy,g.dy),resize,step);
      const overflow=result && beyondPage(result,g);
      const map=!result || overflow ? base : result;
      for (const [key,el] of space.elements) space.paint(el,map[key],g);
      const rect=pixels(map[id],g);
      output.textContent=overflow?'No room':!result?'Locked':resize?Math.round(rect.w*g.scale)+' × '+Math.round(rect.h*g.scale)+' px':'X '+map[id].x+'   Y '+map[id].y;
      output.style.left=clamp(x,85,innerWidth-85)+'px';
      output.style.top=clamp(y-48,8,innerHeight-42)+'px';
      output.hidden=false;
    }
    function move(e) {
      if (e.pointerId!==pointer) return;
      x=e.clientX;y=e.clientY;free=e.altKey;
      if (!frame) frame=requestAnimationFrame(preview);
    }
    function clean() {
      signal.abort();
      stop=null;
      if (frame) cancelAnimationFrame(frame);
      document.body.classList.remove('board-dragging');
      output.hidden=true;
      for (const el of space.elements.values()) el.classList.remove('board-moving');
    }
    function abort() {
      clean();
      if (dragging && space.active) space.refresh();
    }
    function end(e) {
      if (e.pointerId!==pointer) return;
      if (frame) cancelAnimationFrame(frame);
      x=e.clientX;y=e.clientY;free=e.altKey;
      preview();
      if (!stop) return;
      clean();
      if (!dragging) return;
      if (!result || JSON.stringify(result)===JSON.stringify(base)) space.refresh();
      else saveMap(result);
    }
    stop=abort;
    window.addEventListener('pointermove',move,opts);
    window.addEventListener('pointerup',end,opts);
    window.addEventListener('pointercancel',abort,opts);
    window.addEventListener('blur',abort,opts);
    window.addEventListener('resize',abort,opts);
  }
  function key(e) {
    const k=e.key.toLowerCase();
    if (k==='escape' && (stop||selected.size)) {
      e.preventDefault(); e.stopImmediatePropagation();
      if (stop) cancel(); else {selected.clear();status();}
      return;
    }
    if (stop) return;
    if (e.ctrlKey || e.metaKey) {
      if (k==='z'||k==='y') {
        e.preventDefault();space.travel(k==='y'||e.shiftKey?1:-1);
      } else if (k==='a') {
        e.preventDefault();for (const id of space.elements.keys()) selected.add(id);status();
      } else if (k==='d' && selected.size) {
        e.preventDefault();duplicate([...selected],space.page);
      }
      return;
    }
    const tile=e.target.closest('[data-id]');
    const id=tile?.dataset.id;
    if (!id || !space.map[id]) return;
    if (k===' '&&tile===e.target) {
      e.preventDefault();
      if (selected.has(id)) selected.delete(id);
      else selected.add(id);
      status();return;
    }
    if (k==='enter'&&tile===e.target) {e.preventDefault();tileMenu(tile);return;}
    if (k==='delete' && !space.map[id].locked) {e.preventDefault();editor.deleteWidget(id,tile.dataset.widgetType);return;}
    if (!e.altKey || !k.startsWith('arrow')) return;
    e.preventDefault();
    if (space.map[id].locked) return notify('Unlock this card to move it.');
    if (!selected.has(id)) {selected.clear();selected.add(id);}
    const resize=e.shiftKey||!!e.target.closest('.single-resize-handle');
    // With snapping off move one displayed CSS pixel, at any canvas size.
    const step=(direction,pitch)=>direction*(editor.snapScale||1/(pitch*space.g.scale));
    const dx=step((k==='arrowright')-(k==='arrowleft'),space.g.dx);
    const dy=step((k==='arrowdown')-(k==='arrowup'),space.g.dy);
    saveMap(change(space.map,id,dx,dy,resize));
  }

  function newSlot(type,app,source,to) {
    const id=type==='app'?editor.buildUniqueAppId(app.name,app.url):editor.buildUtilityWidgetId(type);
    if (!id) return '';
    if (type==='app') space.getApps().push({...app,id,icon:app.icon||'uil-apps'});
    const prefs=source?clone(editor.widgetSettingsById[source]||{}):{};
    delete prefs.removed;
    if (['timer','countdown','alarm','focus'].includes(type)) {
      Object.assign(prefs,{running:false,ringing:false,enabled:false,startedAt:0,endsAt:0,ringStartedAt:0});
    }
    editor.layoutById[id]=clone(editor.layoutById[source]||{x:0,y:0,w:3,h:3});
    editor.widgetSettingsById[id]=prefs;
    space.placeOnPage(id,to);
    return id;
  }
  function remapRows(view,mapping) {
    if (!view.rows) return;
    view.rows=view.rows.map(row=>{
      const indexes=row.cards.map((_,i)=>i).filter(i=>Object.hasOwn(mapping,row.cards[i]));
      return {...row,cards:indexes.map(i=>mapping[row.cards[i]]),weights:row.weights && indexes.map(i=>row.weights[i])};
    }).filter(row=>row.cards.length);
  }
  function duplicate(ids,to) {
    const placement=to===space.page && space.plan(ids.map(id=>({
      type:space.elements.get(id).dataset.widgetType,box:{...space.map[id],locked:false}
    })));
    if (to===space.page && !placement) return noRoom();
    space.clearHistory();
    const source=space.view;
    const view=space.data.views[to];
    const mapping={};
    for (const id of ids) {
      const app=space.getApps().find(item=>item.id===id);
      const type=app?'app':editor.getUtilityWidgetTypeFromId(id);
      const key=newSlot(type,app,id,to);
      if (key) mapping[id]=key;
    }
    if (placement) space.install(placement,ids.map(id=>mapping[id]),view);
    else for (const slice of slices) {
      const origin=source[slice];
      if (!origin) continue;
      const target={};
      for (const [id,next] of Object.entries(mapping)) if (origin[id]) target[next]={...origin[id]};
      view[slice]=target;
    }
    if (to!==space.page) remapRows(view,mapping);
    if (to!==space.page && source.legacy) {
      view.legacy=Object.fromEntries(Object.entries(mapping).filter(([id])=>source.legacy[id])
        .map(([id,next])=>[next,clone(source.legacy[id])]));
    }
    view.mode='grid';
    selected.clear();
    if (to===space.page) for (const id of Object.values(mapping)) selected.add(id);
    space.complete(true);
    if (to!==space.page) space.go(to);
    else {
      const tile=editor.getWidgetById(Object.values(mapping)[0]);
      space.jumpToTile(tile);
      tile?.focus({preventScroll:true});
    }
  }
  function tileMenu(tile) {
    if (!tile || !space.active) return;
    const {id,widgetType:type}=tile.dataset;
    if (!selected.has(id)) {selected.clear();selected.add(id);}
    status();
    const ids=[...selected].filter(k=>space.map[k]);
    const box=space.map[id],single=ids.length===1;
    if (!box) return;
    const locked=ids.some(k=>space.map[k].locked);
    const title=single?editor.getWidgetLabel(id,type):ids.length+' selected cards';
    const dialog=panel('card-menu',title,`
      <div class="studio-options"></div>
      <div class="transfer"></div>
      <details class="position-options"><summary>Position and size</summary>
      <form class="position-form">
        <p>Grid units</p>
        <div class="position-fields"></div>
        <div class="dialog-actions"><button type="button" data-dismiss>Cancel</button><button class="primary">Apply</button></div>
      </form></details>`);
    dialog.dataset.gridSlice=activeSlice();
    dialog.dataset.gridCard=id;
    const group=dialog.querySelector('.studio-options');
    function action(name,icon,run) {
      const btn=button(name,icon,()=>{dialog.close();run();});
      group.append(btn);return btn;
    }
    if (single) action('Settings','uil-cog',()=>editor.openWidgetSettingsPanel(tile));
    if (single && !locked) action('Restore size','uil-undo-2',()=>restoreSize(id));
    action('Duplicate','uil-copy',()=>duplicate(ids,space.page));
    action(locked?'Unlock':'Lock',locked?'uil-lock-open':'uil-lock',()=>{
      const map={...space.map};
      for (const key of ids) map[key]={...map[key],locked:!locked};
      saveMap(map);
    });
    if (!locked) {
      if (space.view.policy==='layer') {
        for (const [direction,name] of [[1,'Bring forward'],[-1,'Send back']]) action(name,'uil-layers',()=>{
          const map={...space.map};
          for (const key of ids) map[key]={...map[key],z:clamp((map[key].z||1)+direction,1,38)};
          saveMap(map);
        });
      }
      if (single) action('Remove','uil-trash-alt',()=>editor.deleteWidget(id,type)).classList.add('remove-card');
      if (ids.length>1) {
        for (const [axis,name] of [['x','Line up vertically'],['y','Line up horizontally']]) action(name,axis==='x'?'uil-align-start-horizontal':'uil-align-start-vertical',()=>{
          const order=ids.slice().sort((a,b)=>space.map[a][axis==='x'?'y':'x']-space.map[b][axis==='x'?'y':'x']);
          const changes={};
          let next=axis==='x'?Math.min(...ids.map(k=>space.map[k].y)):0;
          const x=Math.min(...ids.map(k=>space.map[k].x)),y=Math.min(...ids.map(k=>space.map[k].y));
          for (const key of order) {
            const b=space.map[key];
            if (axis==='y' && next+b.w>space.g.cols) return notify('These cards need more than one row.');
            changes[key]={...b,x:axis==='x'?x:next,y:axis==='x'?next:y};
            next+=axis==='x'?b.h:b.w;
          }
          saveMap(displace(space.map,changes,'push'));
        });
      }
      const transfer=dialog.querySelector('.transfer');
      const select=document.createElement('select');
      select.className='settings-input';
      select.setAttribute('aria-label','Move to page');
      for (const page of space.data.pages) if (page.id!==space.page) select.add(new Option(page.name,page.id));
      select.add(new Option('New page…','new'));
      function send(to) {
        const placement=typeof to==='string' && space.plan(ids.map(key=>({
          type:space.elements.get(key).dataset.widgetType,box:space.map[key]
        })),to);
        if (typeof to==='string' && !placement) return noRoom();
        space.remember();
        if (typeof to==='object') to=space.addPage(to.name);
        for (const key of ids) {
          space.removePosition(key);
          space.placeOnPage(key,to);
        }
        if (placement) space.install(placement,ids,space.data.views[to]);
        space.complete(); space.go(to);
        notify('Moved to '+space.currentName(),'Undo',()=>space.travel(-1));
      }
      transfer.append(select,button('Move to','uil-arrow-right',()=>{
        dialog.close();
        if (select.value==='new') editText('New page','',name=>send({name}));
        else send(select.value);
      }));
    }
    const form=dialog.querySelector('form');
    form.parentElement.hidden=!single||locked;
    if (form.parentElement.hidden) return;
    const min=minimum(type,space.g);
    for (const [field,text] of [['x','Left'],['y','Top'],['w','Width'],['h','Height']]) {
      const wrap=label(form.querySelector('.position-fields'),'label',text);
      const input=document.createElement('input');
      Object.assign(input,{name:field,type:'number',required:true,step:'any',min:min[field]||0,value:box[field],className:'settings-input'});
      wrap.append(input);
    }
    form.onsubmit=e=>{
      e.preventDefault();
      const result={...box};
      for (const name of ['x','y','w','h']) result[name]=Number(form.elements[name].value);
      dialog.close();
      saveMap(displace(space.map,{[id]:constrain(result,space.g,type)},space.view.policy||'swap'));
    };
  }


  function repack(target,preset,columns=target.columns) {
    const slice=activeSlice();
    const g=canvasGrid(target);
    const cards=tiles();
    const next=arrange(cards,g,{preset,columns});
    const saved=space.view[slice];
    const locked=Object.fromEntries(Object.entries(space.map).filter(([,b])=>b.locked));
    const moved=arrange(cards,g,{[slice]:{...next,...locked}});
    target[slice]={...saved,...moved};
  }

  function commitView(target) {
    if (!space.fitsPage(target,tiles())) {noRoom();return false;}
    space.remember();
    space.data.views[space.page]=target;
    return true;
  }

  function options() {
    const dialog=panel('board-options','Grid size',`
      <form>
        <fieldset class="grid-presets" aria-label="Grid size">
          ${[[.1,'Fine',6],[.2,'Small',10],[.5,'Medium',15],[1,'Large',30]].map(([value,name,pitch])=>`
            <label><input type="radio" name="snap" value="${value}">
              <span aria-hidden="true" style="--sample:${pitch}px"></span>${name}</label>`).join('')}
        </fieldset>
        <p>Smaller steps give you finer control when moving and resizing cards.</p>
        <details class="grid-advanced"><summary>Advanced</summary>
        <div class="preference-list">
          <label>Free movement<input type="checkbox" name="free"></label>
          <label>Card spacing <output></output><input name="gap" type="range" min="6" max="28" step="1"></label>
          <label>When cards meet<select class="settings-input" name="policy">
            <option value="swap">Swap or push</option><option value="push">Push down</option><option value="layer">Allow overlap</option>
          </select></label>
          <label>App style<select class="settings-input" name="style"><option value="glass">Glass with icons</option><option value="brand">Full logo tiles</option></select></label>
          <label>Starter columns<input class="settings-input" name="columns" type="number" min="2" max="10" required></label>
        </div>
        <div class="studio-options"><button type="button" data-reset>Repack this page</button><button type="button" data-presets>Saved layouts</button></div>
        </details>
        <div class="dialog-actions"><button type="button" data-dismiss>Cancel</button><button class="primary">Apply</button></div>
      </form>`);
    const form=dialog.querySelector('form');
    const slice=activeSlice();
    dialog.dataset.gridSlice=slice;
    const {snap,free,gap,policy,style,columns}=form.elements;
    const compact=slice!=='desktop';
    const columnKey=compact?slice+'Columns':'columns';
    // Keep alternate positions that were explicitly saved by older versions.
    // Switching is deliberate and reversible, never tied to a breakpoint.
    for (const key of slices) {
      if (key===slice || (key!=='desktop' && !Object.keys(space.view[key]||{}).length)) continue;
      const use=button('Use '+key+' positions','uil-undo-2',()=>{
        space.remember();
        space.view.arrangement=key;
        dialog.close();
        space.complete();
        notify('Using '+key+' positions on all displays','Undo',()=>space.travel(-1));
      });
      dialog.querySelector('.studio-options').prepend(use);
    }
    if (editor.snapScale) snap.value=String(editor.snapScale);
    else {
      free.checked=true;
      dialog.querySelector('.grid-advanced').open=true;
    }
    free.onchange=()=>{
      if (free.checked) for (const option of snap) option.checked=false;
      else snap.value=String(editor.snapScale||.5);
    };
    for (const option of snap) option.onchange=()=>{free.checked=false;};
    gap.max=space.g.slice==='phone'?'16':'28';
    gap.value=String(space.view.gap??space.g.gap);
    gap.oninput=()=>{dialog.querySelector('output').textContent=gap.value+' px';};
    gap.oninput();
    const originalGap=gap.value;
    policy.value=space.view.policy||'swap';
    style.value=space.view.style||'glass';
    columns.disabled=!tiles().some(tile=>tile.type==='app');
    const currentColumns=Math.min(slice==='phone'?3:10,space.view[columnKey]||space.view.columns||5);
    columns.max=slice==='phone'?'3':'10';
    columns.value=String(currentColumns);
    form.onsubmit=e=>{
      e.preventDefault();
      const target={...space.view};
      const changeColumns=!columns.disabled && Number(columns.value)!==currentColumns;
      if (gap.value!==originalGap) target.gap=Number(gap.value);
      Object.assign(target,{policy:policy.value,style:style.value});
      if (changeColumns) {
        // The column choice is shared across all displays for this page.
        const count=Number(columns.value);
        target[columnKey]=count;
        if (!compact) target.preset='focus';
        if (compact || target.desktop || target.legacy || target.rows) repack(target,'focus',count);
      }
      if (!commitView(target)) {dialog.close();return;}
      space.updateSetting('gridSize',free.checked?0:Number(snap.value));
      const settings=$('grid-size-select');
      if (settings) settings.value=free.checked?'0':snap.value;
      dialog.close();
      space.complete();
    };
    dialog.querySelector('[data-reset]').onclick=()=>{
      const target={...space.view};
      repack(target,'pack');
      if (!commitView(target)) {dialog.close();return;}
      dialog.close();space.complete();notify('Packed into the grid','Undo',()=>space.travel(-1));
    };
    dialog.querySelector('[data-presets]').onclick=()=>{dialog.close();manager('layouts');};
  }

  function designPreview(design) {
    const frame=document.createElement('span');
    frame.setAttribute('aria-hidden','true');
    frame.className='design-preview';
    const view=design.view;
    const g=gridFor(1440,view,true);
    const map=arrange(design.slots,g,view);
    const height=Math.max(29,...Object.values(map).map(b=>b.y+b.h));
    const offset=view.simple?5:Math.max(0,(29-Math.max(0,...Object.values(map).map(b=>b.y+b.h)))*.38);
    if (/^(alpine|dunes|aurora|scene-[a-z-]+)$/.test(view.scene||'')) {
      const background=document.createElement('img');
      background.loading='lazy';
      background.alt='';
      background.src='./assets/'+view.scene+'.webp';
      frame.append(background);
    }
    const icons={time:'uil-clock',weather:'uil-cloud',search:'uil-search',analog:'uil-clock',todo:'uil-check',
      notes:'uil-edit',calendar:'uil-calendar-alt',agenda:'uil-calendar-alt',ai:'uil-robot',timer:'uil-clock',
      converter:'uil-sliders-horizontal',calculator:'uil-calculator',world:'uil-globe',focus:'uil-clock',habit:'uil-check',
      date:'uil-calendar-alt',counter:'uil-plus',countdate:'uil-calendar-alt',progress:'uil-chart-line'};
    for (const slot of design.slots) {
      const box=map[slot.id];
      const tile=document.createElement('span');
      tile.className='design-tile';
      tile.dataset.kind=slot.type;
      Object.assign(tile.style,{left:(4+box.x*92/60)+'%',width:(box.w*92/60)+'%',top:(5+(box.y+offset)*90/height)+'%',height:(box.h*90/height)+'%'});
      if (slot.type==='time') tile.textContent='10:24';
      else if (slot.type==='app') {
        const name=slot.app.name;
        const art=compactLogos[name.toLowerCase()]||catalog.find(app=>app.name===name)?.logo;
        if (art) {
          const img=document.createElement('img');
          img.src='./assets/'+art+'.svg';
          img.alt='';
          tile.append(img);
        } else tile.textContent=name==='Amazon'?'a':name.slice(0,1);
      } else {
        const icon=document.createElement('i');
        icon.className='uil '+(icons[slot.type]||'uil-server');
        tile.append(icon);
      }
      frame.append(tile);
    }
    return frame;
  }
  function newPage(start) {
    const dialog=panel('page-create','New page',`
      <form>
        <div class="design-gallery">
          <div class="design-tools"><button type="button" data-design="blank"><i class="uil uil-plus"></i>Blank page</button>
            <button type="button" data-design="copy"><i class="uil uil-layers"></i>Copy this page</button></div>
          <div class="design-grid" aria-label="Page designs"></div>
        </div>
        <div class="design-footer"><label>Page name<input required name="title" class="settings-input" maxlength="60" autocomplete="off"></label>
          <button class="primary" type="submit">Create page</button></div>
      </form>`);
    const form=dialog.querySelector('form');
    const grid=form.querySelector('.design-grid');
    const input=form.elements.title;
    const designs=pageDesigns(!!editor.server?.unlocked);
    const source=space.data.layouts.map(layout=>({...layout,id:'layout:'+layout.id}));
    const choices=[...designs,...source];
    let selected,edited=false;
    function select(key) {
      selected=key;
      const design=choices.find(item=>item.id===key);
      for (const option of form.querySelectorAll('[data-design]')) {
        option.setAttribute('aria-pressed',String(option.dataset.design===key));
      }
      if (!edited || !input.value.trim()) {
        const base=design?.name || (key==='copy'?space.currentName()+' copy':'Page '+(space.data.pages.length+1));
        let n=2,name=base;
        while (space.data.pages.some(p=>p.name===name)) name=base+' '+n++;
        input.value=name.slice(0,60);
        input.setCustomValidity('');
      }
    }
    for (const option of form.querySelectorAll('[data-design]')) option.onclick=()=>select(option.dataset.design);
    for (const design of choices) {
      if (source.length && design===source[0]) label(grid,'h3','Saved layouts');
      const item=button('',null,()=>select(design.id));
      item.dataset.design=design.id;
      const restricted=design.slots.some(slot=>editor.server?.protectedType(slot.type)) && !editor.server?.unlocked;
      item.disabled=restricted;
      if (restricted) item.title='Unlock private widgets to use this layout';
      item.append(designPreview(design));
      label(item,'strong',design.name);
      const labels={app:'shortcut',time:'clock',todo:'tasks',ai:'AI',countdate:'countdown'};
      const names=design.slots.filter(slot=>slot.type!=='app').map(slot=>labels[slot.type]||slot.type);
      const total=design.slots.length-names.length;
      if (total) names.push(total+' app'+(total===1?'':'s'));
      const info=label(item,'small',design.id==='simple'?'Search and group your apps':restricted?'Private · locked':names.join(' · ')||'Empty');
      info.title=info.textContent;
      grid.append(item);
    }
    const requested=Array.from(grid.querySelectorAll('button')).find(item=>item.dataset.design===start && !item.disabled);
    select(requested?start:'blank');
    requested?.scrollIntoView({block:'nearest'});
    input.oninput=()=>{edited=true;input.setCustomValidity(input.value.trim()?'':'Name this page.');};
    input.onfocus=()=>input.select();
    form.onsubmit=e=>{
      e.preventDefault();
      if (!input.value.trim()) return;
      const chosen=choices.find(item=>item.id===selected);
      if (chosen?.slots.some(slot=>editor.server?.protectedType(slot.type))&&!editor.server?.unlocked) {
        return notify('Unlock server widgets in Settings before using this layout.');
      }
      const source=clone(space.view);
      const items=space.members().map(tile=>tile.dataset.id);
      dialog.close();
      space.clearHistory();
      const to=space.addPage(input.value);
      if (selected==='copy') {
        space.data.views[to]={...source,mode:'grid'};
        duplicate(items,to);
      } else if (chosen) applyLayout(chosen,to);
      else {
        space.complete();
        space.go(to);
      }
      editor.setDeleteMode(false);
      if (chosen && editor.isEditMode) editor.setEditMode(false);
    };
  }

  function capture(title) {
    const apps=new Map(space.getApps().map(app=>[app.id,app]));
    const members=space.members().map(el=>({id:el.dataset.id,type:el.dataset.widgetType}));
    const slots=members.map(({id,type})=>{
      const app=apps.get(id);
      const prefs=editor.widgetSettingsById[id]||{};
      // Layouts carry positions, shortcuts and appearance. An exported grid
      // must never acquire note/chat contents, uploaded photos or credentials.
      const appearance=layoutAppearance(prefs);
      if (type==='page-link') appearance.page=prefs.page||'home';
      return {id,type,appearance,...(app?{app:{name:String(app.name||app.url),url:space.normalizeDashboardUrl(app.url),group:String(app.group||'')}}:{})};
    });
    const view=clone(space.view);
    // Use the saved map rather than the transient scaling of this window.
    // A fresh design keeps its flexible rows, even after export and import.
    const included=new Set(slots.map(slot=>slot.id));
    remapRows(view,Object.fromEntries(slots.map(slot=>[slot.id,slot.id])));
    for (const key of [...slices,'legacy']) {
      if (view[key]) view[key]=Object.fromEntries(Object.entries(view[key]).filter(([id])=>included.has(id)));
    }
    view.mode='grid';
    return {id:'layout-'+space.identifier(),name:space.caption(title),slots,view};
  }
  function saveLayout() {
    if (!space.active && space.mode()==='free') {
      space.view.legacy=clone(editor.layoutById);
    }
    editText('Save page layout',space.currentName(),name=>{
      const layout=capture(name);
      if (!validLayout(layout)) return notify('Check the shortcuts on this page. Layouts support HTTP and HTTPS links without sign-in details.');
      space.data.layouts.push(layout);
      if (space.persist()) notify('Layout saved','View layouts',()=>manager('layouts'));
      else space.data.layouts.pop();
    });
  }
  function applyLayout(layout,to=space.page) {
    if (!validLayout(layout)) return notify('This layout could not be opened.');
    if (layout.slots.some(slot=>editor.server?.protectedType(slot.type)) && !editor.server?.unlocked) {
      if (to!==space.page) {space.data.pages=space.data.pages.filter(p=>p.id!==to);delete space.data.views[to];}
      return notify('Unlock server widgets in Settings first.');
    }
    if (layout.slots.some(slot=>slot.type!=='app'&&!editor.buildUtilityWidgetId(slot.type))) {
      if (to!==space.page) {space.data.pages=space.data.pages.filter(p=>p.id!==to);delete space.data.views[to];}
      return notify('This file contains an unsupported widget.');
    }
    const pool=space.members(to);
    const mapping={};
    const view=clone(layout.view);
    view.mode='grid';
    const apps=new Map(space.getApps().map(app=>[app.id,app]));
    for (const slot of layout.slots) {
      const match=el=>el.dataset.widgetType===slot.type && (slot.type!=='app'||apps.get(el.dataset.id)?.url===slot.app?.url);
      const existing=pool.find(el=>el.dataset.id===slot.id && match(el))||pool.find(match);
      if (existing) {
        mapping[slot.id]=existing.dataset.id;
        pool.splice(pool.indexOf(existing),1);
      }
    }
    // Check the extra cards before allocating IDs or changing any settings.
    if (to===space.page && pool.length) {
      const extras=pool.map((el,i)=>({id:'extra-'+i,type:el.dataset.widgetType}));
      if (!space.fitsPage(view,[...layout.slots,...extras])) return noRoom();
    }
    for (const slot of layout.slots) {
      const id=mapping[slot.id]||newSlot(slot.type,slot.app,null,to);
      const prefs=layoutAppearance(slot.appearance);
      editor.widgetSettingsById[id]={...editor.widgetSettingsById[id],...prefs};
      mapping[slot.id]=id;
    }
    for (const key of [...slices,'legacy']) {
      if (!view[key]) continue;
      view[key]=Object.fromEntries(Object.entries(view[key]).filter(([id])=>Object.hasOwn(mapping,id)).map(([id,box])=>[mapping[id],box]));
    }
    remapRows(view,mapping);
    space.data.views[to]=view;
    space.clearHistory();
    space.complete(true);
    space.go(to);
    if (layout.slots.some(slot=>slot.type==='weather')) space.getLocation();
    if (!space.data.layouts.includes(layout)) return;
    notify(pool.length?'Layout applied. Extra cards were kept.':'Layout applied');
  }

  function mini(view,slots) {
    const frame=document.createElement('div');
    frame.className='layout-mini';
    frame.setAttribute('aria-hidden','true');
    const g=canvasGrid(view);
    const boxes=Object.values(arrange(slots,g,view));
    const max=Math.max(24,...boxes.map(b=>b.y+b.h));
    for (const b of boxes.slice(0,80)) {
      const rect=document.createElement('span');
      Object.assign(rect.style,{left:b.x/g.cols*100+'%',top:b.y/max*100+'%',width:b.w/g.cols*100+'%',height:b.h/max*100+'%'});
      frame.append(rect);
    }
    return frame;
  }

  function manager(section='pages') {
    const dialog=panel('page-manager','Pages & layouts',`
      <div class="studio-tabs"><button data-tab="pages">Pages</button><button data-tab="layouts">Layouts</button></div>
      <div class="studio-list"></div><div class="studio-actions"></div>`);
    const list=dialog.querySelector('.studio-list');
    const actions=dialog.querySelector('.studio-actions');
    function close() {
      $('settings-panel').classList.remove('open');
      dialog.close();
    }
    function pageRow(page,index) {
      const row=document.createElement('div');
      row.className='studio-row';
      if (space.page===page.id) row.classList.add('current');
      const count=space.members(page.id).length;
      const link=button('','',()=>{close();space.go(page.id);});
      label(link,'strong',page.name);
      label(link,'small',count+(count===1?' card':' cards')+(space.page===page.id?' · Open':''));
      row.append(link);
      const left=button('Move '+page.name+' left','uil-arrow-left',()=>move(-1),true);
      const right=button('Move '+page.name+' right','uil-arrow-right',()=>move(1),true);
      function move(by) {
        space.remember();
        const pages=space.data.pages;
        pages.splice(index+by,0,...pages.splice(index,1));
        space.complete();render();
      }
      if (index>0) {
        left.disabled=index<2;
        right.disabled=index===space.data.pages.length-1;
        row.append(left,right);
      }
      row.append(button('Rename '+page.name,'uil-edit',()=>editText('Rename page',page.name,name=>{
        space.remember();
        page.name=space.caption(name);space.complete();render();
      }),true));
      if (index) row.append(button('Remove '+page.name,'uil-trash-alt',async()=>{
        if (!await confirmAction('Remove '+page.name+'?', 'This page and its cards will leave the carousel. You can restore them from Removed pages.', 'Remove page',{danger:true})) return;
        space.remember();
        // Keep assignments with the page. Unassigning a removed page's
        // widgets silently copied everything onto Home.
        space.data.pages.splice(index,1);
        (space.data.archived??=[]).push(page);
        if (space.data.start===page.id) space.data.start='home';
        if (space.page===page.id) space.go('home');
        space.complete();render();
      },true));
      list.append(row);
    }
    function layoutRow(layout) {
      const row=document.createElement('div');
      row.className='studio-row saved-layout';
      row.append(mini(layout.view,layout.slots));
      const title=document.createElement('div');
      label(title,'strong',layout.name);
      label(title,'small',layout.slots.length+' cards');
      row.append(title);
      const add=button('New page','uil-plus',()=>{close();newPage('layout:'+layout.id);});
      add.className='layout-add';
      const locked=layout.slots.some(slot=>editor.server?.protectedType(slot.type)) && !editor.server?.unlocked;
      if (locked) {
        add.disabled=true;
        add.title='Unlock private widgets to use this layout';
      }
      row.append(add);
      const apply=button('Apply','',async()=>{
        if (!await confirmAction('Apply '+layout.name+'?', 'This rearranges '+space.currentName()+'. Your current notes, tasks and extra cards stay on the page.','Apply')) return;
        close();applyLayout(layout);
      });
      apply.disabled=locked;
      apply.title=locked?add.title:'Apply to this page';
      row.append(apply);
      row.append(button('Rename layout','uil-edit',()=>editText('Rename layout',layout.name,name=>{
        layout.name=space.caption(name);space.persist();render();
      }),true));
      row.append(button('Export layout with links','uil-download',()=>{
        const file=URL.createObjectURL(new Blob([JSON.stringify({format:'dashboard-layout',version:1,layout},null,2)],{type:'application/json'}));
        const anchor=document.createElement('a');
        anchor.href=file;anchor.download='dashboard-layout.json';anchor.click();
        setTimeout(()=>URL.revokeObjectURL(file),30000);
      },true));
      row.append(button('Delete layout','uil-trash-alt',async()=>{
        if (!await confirmAction('Delete '+layout.name+'?','Removing this saved layout keeps your dashboard as it is.','Delete',{danger:true})) return;
        space.data.layouts=space.data.layouts.filter(l=>l!==layout);space.persist();render();
      },true));
      list.append(row);
    }
    function render() {
      list.replaceChildren();actions.replaceChildren();
      for (const tab of dialog.querySelectorAll('[data-tab]')) {
        tab.setAttribute('aria-pressed',String(tab.dataset.tab===section));
        tab.onclick=()=>{section=tab.dataset.tab;render();};
      }
      if (section==='pages') {
        space.data.pages.forEach(pageRow);
        const removed=space.data.archived||[];
        if (removed.length) {
          const details=label(list,'details','');
          label(details,'summary','Removed pages ('+removed.length+')');
          for (const page of removed) {
            const row=label(details,'div','');
            row.className='studio-row';
            label(label(row,'div',''),'strong',page.name);
            row.append(button('Restore','uil-history',()=>{
              space.remember();
              space.data.archived=removed.filter(item=>item.id!==page.id);
              space.data.pages.push(page);
              space.complete();render();
            }));
          }
        }
        const setting=label(list,'label','When the dashboard opens');
        const select=document.createElement('select');
        select.className='settings-input';
        for (const page of space.data.pages) select.add(new Option(page.name,page.id));
        select.add(new Option('Last page used','last'));
        select.value=space.data.start;
        select.onchange=()=>{
          space.remember();
          space.data.start=select.value;space.persist();space.saveUrl(true);status();
        };
        setting.append(select);
        const add=button('New page','uil-plus',()=>{close();newPage();});
        add.className='primary';
        actions.append(add);
      } else {
        const presets=document.createElement('div');
        presets.className='layout-presets';
        for (const [key,name] of [['focus','Centred'],['everyday','Wide'],['pack','Compact']]) {
          const view={mode:'grid',preset:key,style:'glass',columns:space.view.columns||5};
          const pick=button('',null,()=>{
            const target={...space.view,...view};
            delete target.rows;
            if (space.active && (target[activeSlice()]||target.legacy)) repack(target,key);
            else if (!space.active) delete target[activeSlice()];
            if (!commitView(target)) {close();return;}
            close();space.complete();space.go(space.page);
            notify(name+' layout applied','Undo',()=>space.travel(-1));
          });
          pick.append(mini(view,space.members().map(el=>({id:el.dataset.id,type:el.dataset.widgetType}))));
          label(pick,'strong',name);presets.append(pick);
        }
        list.append(presets);
        label(list,'p','Layouts save links and card positions. Choose New page for a separate copy or Apply to rearrange this page.');
        space.data.layouts.forEach(layoutRow);
        const input=document.createElement('input');
        input.type='file';input.accept='application/json,.json';input.hidden=true;
        input.onchange=async()=>{
          const file=input.files[0];
          if (!file) return;
          try {
            if (file.size>4_000_000) throw Error();
            const payload=JSON.parse(await file.text(),(k,v)=>['__proto__','constructor','prototype'].includes(k)?undefined:v);
            const item=payload.layout;
            if (payload.format!=='dashboard-layout'||payload.version!==1||!validLayout(item)) throw Error();
            for (const slot of item.slots) {
              if (slot.type==='app') {
                const app=slot.app;
                const address=space.normalizeDashboardUrl(app?.url);
                if (!address) throw Error();
                slot.app={name:space.caption(app.name),url:address,group:space.caption(app.group||'')};
              } else if (!editor.buildUtilityWidgetId(slot.type)) throw Error();
            }
            if (!await confirmAction('Import '+item.name+'?',item.slots.length+' cards. This adds a layout to your library. It does not change the open page.','Import')) return;
            item.id='layout-'+space.identifier();
            space.data.layouts.push(item);
            space.persist();render();
            list.querySelector('.saved-layout:last-child .layout-add')?.scrollIntoView({block:'nearest'});
          } catch {label(list,'p','Choose a valid Dashboard X layout file.').setAttribute('role','alert');}
          finally {input.value='';}
        };
        const save=button('Save layout','uil-save',()=>{close();saveLayout();});
        save.className='primary';
        actions.append(input,button('Import layout','uil-upload',()=>input.click()),save);
      }
    }
    render();
  }
  return {manager,newPage,options,tileMenu,restoreSize,start,cancel,key,controls,status,saveLayout};
}
