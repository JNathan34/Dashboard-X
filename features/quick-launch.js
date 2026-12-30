import {localIcon} from './local-icon.js';
import {defaultApps} from './first-apps.js';
import {gridFor,launcherRows,pixels,startInset} from './board-layout.js';

// Compiled inline at the app list. Expose native shortcuts before waiting
// for an external stylesheet, script, image or web font, even on day one.
function launch() {
  const params=new URLSearchParams(location.search);
  if ((params.get('view')||'home')!=='home') return;
  const read=key=>localStorage.getItem('dashboard_'+key);
  let tiles,items;
  if (!localStorage.length && !params.get('page')) {
    if (innerHeight<=440 || (innerWidth>=600 && innerWidth<620)) return;
    const grid=gridFor(innerWidth);
    const {timeHeight,searchHeight,offset,count,start,w,h}=launcherRows(grid);
    const phone=grid.slice==='phone';
    const top=phone?66:grid.edge;
    const available=innerHeight-top-(innerHeight<480?16:phone?70:84);
    const bottom=timeHeight+searchHeight+offset+Math.ceil(defaultApps.length/count)*h;
    const free=available-bottom*grid.dy+grid.gap;
    const clear=(phone?106:125)-(innerHeight<480?16:phone?70:84);
    if (free<clear) return;
    grid.edge=top+startInset(free,available,clear);
    const logos=['youtube-icon','facebook','amazon','ebay','google-gmail'];
    tiles=defaultApps.map(({id},i)=>{
      const y=timeHeight+searchHeight+offset+Math.floor(i/count)*h;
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
    const screen=[hint,...(hint.displays||[])].find(item=>item.width===innerWidth && item.height===innerHeight);
    if (!screen) return;
    const selected=screen.page===page?screen:screen.other?.page===page?screen.other:null;
    if (selected?.scene) document.body.dataset.boardScene=selected.scene;
    tiles=selected?.tiles;
    if (!tiles?.length) return;
    items=JSON.parse(read('apps_widgets'));
  }
  const apps=new Map(items.map(app=>[app.id,app]));
  const loop=document.getElementById('apps-loop');
  const fragment=document.createDocumentFragment();
  for (const [id,x,y,w,h,icon,same,hidden,scale] of tiles) {
    const app=apps.get(id);
    if (!app || ![x,y,w,h].every(n=>Number.isFinite(n)&&n>=0) || x+w>innerWidth+1 || y+h>innerHeight+1) return;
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
    el.style.cssText='left:'+x+'px;top:'+y+'px;width:'+w+'px;height:'+h+'px';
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
  if (!fragment.childElementCount) return;
  loop.replaceChildren(fragment);
  performance.mark('dashboard-shortcuts');
}
try { launch(); } catch { /* The application validates and recovers stored data. */ }
