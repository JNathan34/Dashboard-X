import {localIcon} from './local-icon.js';
import {defaultApps} from './first-apps.js';
import {launcherRows,pixels,round,startInset} from './board-layout.js';
import {canvasGrid,fitCanvas,projectRect} from './canvas.js';

// Compiled inline at the app list. Expose native shortcuts before waiting
// for an external stylesheet, script, image or web font, even on day one.
function launch() {
  const params=new URLSearchParams(location.search);
  if ((params.get('view')||'home')!=='home') return;
  const read=key=>localStorage.getItem('dashboard_'+key);
  let tiles,items,board;
  if (!localStorage.length && !params.get('page')) {
    const grid=canvasGrid();
    board=grid;
    const {timeHeight,searchHeight,offset,count,start,w,h}=launcherRows(grid);
    const inset=startInset(grid,timeHeight+searchHeight+offset+Math.ceil(defaultApps.length/count)*h);
    const logos=['youtube-icon','facebook','amazon','ebay','google-gmail'];
    tiles=defaultApps.map(({id},i)=>{
      const y=round(timeHeight+searchHeight+offset+Math.floor(i/count)*h+inset);
      const n=Math.min(count,defaultApps.length-Math.floor(i/count)*count);
      const box=pixels({x:start+(count-n)*w/2+(i%count)*w,y,w,h},grid);
      return [id,box.x,box.y,box.w,box.h,logos[i]];
    });
    items=defaultApps;
  } else {
    const raw=read('launch_geometry_v1');
    if (!raw || raw.length>24000) return;
    const hint=JSON.parse(raw);
    const page=params.get('page') || (hint.start==='last'?read('last_page')||'home':hint.start);
    if (hint.stamp!==read('local_last_modified') ||
        hint.build!==document.querySelector('meta[name="dashboard-version"]').content) return;
    const selected=[hint,hint.other].find(entry=>entry && entry.page===page);
    if (selected?.scene) document.body.dataset.boardScene=selected.scene;
    tiles=selected?.tiles;
    board=selected?.board;
    if (!tiles?.length) return;
    items=JSON.parse(read('apps_widgets'));
  }
  if (!board || ![board.width,board.height,board.edge].every(n=>Number.isFinite(n) && n>=0) ||
      !board.width || !board.height) return;
  const links=[],rects=[...(board.widgets||[])];
  const apps=new Map(items.map(app=>[app.id,app]));
  const loop=document.getElementById('apps-loop');
  const fragment=document.createDocumentFragment();
  for (const [id,x,y,w,h,icon,same,hidden,scale] of tiles) {
    const app=apps.get(id);
    if (!app || ![x,y,w,h].every(n=>Number.isFinite(n)&&n>=0) || !w || !h || x+w>board.width+1 || y+h>board.height+1) return;
    // Never trust a URL or markup from a placement hint.
    if (!/^https?:\/\//i.test(app.url)) continue;
    const url=new URL(app.url);
    if (url.username || url.password) continue;
    const el=document.createElement('a');
    el.dataset.id=id;
    el.className=hidden?'instant-link no-caption':'instant-link';
    el.setAttribute('aria-label',app.name);
    el.href=url.href;
    el.rel='noopener';
    el.draggable=false;
    el.target=same?'_self':'_blank';
    el.title=url.href;
    el.style.width=w+'px';
    el.style.height=h+'px';
    el.style.transformOrigin='0 0';
    const box={x,y,w,h};
    links.push({el,box});
    rects.push(box);
    const label=document.createElement('span');
    label.textContent=app.name;
    const mark=document.createElement('b');
    mark.setAttribute('aria-hidden','true');
    if (Number.isFinite(scale)) mark.style.setProperty('--scale',Math.min(1.4,Math.max(.5,scale)));
    if (/^[a-z0-9-]+$/.test(icon)) {
      mark.dataset.logo=icon;
      if (icon.startsWith('art-')||icon.startsWith('mark-')||icon.startsWith('site-')) mark.innerHTML=localIcon(icon);
      else if (icon==='amazon') mark.innerHTML='<svg viewBox="0 0 110 18"><path fill="#fff" stroke="#fff" stroke-width="2" d="M2 0 Q47 19 94 2 Q99 0 97 4 Q57 30 2 3 Q-1 1 2 0 M86 1 Q100 -3 106 1 Q106 10 99 15 L101 4Z"/></svg>';
      else if (icon==='plex') mark.textContent='plex';
      else if (icon!=='ebay') {
        const img=document.createElement('img');
        img.src='./assets/'+icon+'.svg';
        img.alt='';
        mark.append(img);
      }
    } else mark.textContent=String(app.name).slice(0,2).toUpperCase();
    el.append(mark,label);
    fragment.append(el);
  }
  if (!links.length) return;
  // The main script may still be in flight when a window moves. Update
  // the original anchors in place, including a shortcut held under a pointer.
  function fit() {
    const {multiple,groups}=board;
    const lens=fitCanvas(board,rects,board,{width:innerWidth,height:innerHeight,multiple,groups});
    if (!(lens.scale>0 && lens.scale<=32)) return false;
    for (const {el,box} of links) {
      const {x,y}=projectRect(box,lens);
      el.style.left=x+'px';
      el.style.top=y+'px';
      el.style.scale=String(lens.scale);
    }
    return true;
  }
  if (!fit()) return;
  loop.replaceChildren(fragment);
  window.addEventListener('resize',fit);
  window.addEventListener('dashboard-ready',()=>window.removeEventListener('resize',fit),{once:true});
  performance.mark('dashboard-shortcuts');
}
try { launch(); } catch { /* The application validates and recovers stored data. */ }
