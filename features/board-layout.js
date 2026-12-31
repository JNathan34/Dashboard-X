// Existing storage supports three grid widths. Each page uses one of
// them as its design size on every display.
export const slices=['phone','tablet','desktop'];
export const clamp=(n,min,max)=>Math.max(min,Math.min(max,n));
export const round=n=>Math.round(n*1000)/1000;
// Quantize destinations, never just the distance from a legacy origin.
export function gridStop(value,step,min=0,max=Infinity) {
  if (!step) return round(clamp(value,min,max));
  const low=Math.ceil(round(min/step)), high=Math.floor(round(max/step));
  if (low>high) return round(clamp(value,min,max));
  return round(clamp(Math.round(round(value/step)),low,high)*step);
}
export const columnCount={phone:12,tablet:30,desktop:60};
export const hit=(a,b)=>a.x+.001<b.x+b.w && b.x+.001<a.x+a.w && a.y+.001<b.y+b.h && b.y+.001<a.y+a.h;

// Some mobile browsers temporarily report the old overflowing canvas as
// innerWidth on rotation. Match CSS breakpoints while retaining desktop gutters.
export function gridWidth() {
  const width=window.innerWidth;
  if (matchMedia('(min-width:'+(width-1)+'px)').matches) return width;
  const client=document.documentElement.clientWidth;
  // Desktop WebKit subtracts its scrollbar from media queries. A gutter
  // appearing in Edit must not move the grid or change its breakpoint.
  return width-client<=32 && window.visualViewport?.scale===1?width:client;
}
export function gridFor(width,view={},multiple=false,gutter=0) {
  const slice=width<600?'phone':width<1060?'tablet':'desktop';
  const cols=columnCount[slice];
  // A 320px phone fits three 94px tap targets plus two 6px gaps.
  const edge=slice==='phone'?(width<340?12:14):Math.round(clamp(width*.017,16,46));
  const gap=clamp(Number.isFinite(view.gap)?view.gap:Math.round(width*.009),6,slice==='phone'?16:28);
  // Navigation occupies side gutters on multi-page dashboards. Keep the
  // same number of columns and vertical origin when opening the editor.
  const left=multiple?Math.max(edge,width<=800?31:50):edge;
  // A classic scrollbar sits outside the fixed right-hand arrow. Keep
  // the same width class, but stop the grid before that reserved space.
  // Hidden frames and minimised windows may briefly report a zero width.
  // Keep all conversions finite until the next real size arrives.
  const dx=Math.max(gap+1,width-left*2+gap-(multiple?clamp(gutter,0,32):0))/cols;
  const dy=clamp(Math.round(dx),24,34);
  return {width,cols,edge,left,gap,dx,dy,slice};
}
export function pixels(box,{dx,dy,gap,edge,left:origin=edge}) {
  // Preserve fractional boundaries until paint. Integer rounding before a
  // scale would make adjacent gaps and one-pixel keyboard moves uneven.
  return {x:origin+box.x*dx,y:edge+box.y*dy,w:box.w*dx-gap,h:box.h*dy-gap};
}
function units(px,pitch,gap) { return Math.ceil((px+gap)/pitch-.001); }
export function minimum(type,{cols,dx,dy,gap}) {
  const [w,h]=({countdown:[228,211],alarm:[228,208],timer:[216,192],calculator:[227,294],
    search:[244,51],time:[194,86],date:[150,72],weather:[145,60],app:[94,82],
    analog:[104,104],text:[104,80],image:[96,88],todo:[225,164],notes:[222,142],
    calendar:[260,294],ai:[270,240],agenda:[198,166],world:[157,102],counter:[132,108],
    habit:[185,140],progress:[166,113],links:[188,126],converter:[218,190],focus:[197,152],
    countdate:[164,122],'page-link':[96,80],'page-previous':[94,76],'page-next':[94,76],
    'calendar-launcher':[94,76],'ai-launcher':[94,76],storage:[196,151],'top-processes':[204,167],
    'plex-recent':[190,170],'plex-streams':[190,170],'overseerr-requests':[190,170],
    'service-uptime':[225,160],'fileflows-queue':[190,170]})[type]||[120,96];
  const width=Math.min(cols,Math.max(1,(w+gap)/dx));
  return {w:Math.ceil(width*100)/100,h:Math.ceil((h+gap)/dy*100)/100};
}
const ideal={
  app:[164,123],search:[690,60],time:[480,118],date:[360,74],analog:[228,228],
  notes:[384,239],todo:[384,239],calendar:[430,372],ai:[454,408],text:[354,134],
  timer:[290,235],countdown:[290,240],calculator:[288,363],image:[361,253],
  weather:[346,216],alarm:[290,249],counter:[230,164],world:[280,147],progress:[315,174],
  'page-previous':[110,80],'page-next':[110,80],'page-link':[200,95],'ai-launcher':[92,88],'calendar-launcher':[92,88],
  'service-uptime':[418,310],'plex-recent':[454,337],'plex-streams':[448,320],'overseerr-requests':[446,378],'fileflows-queue':[427,290],
  'top-processes':[520,350],storage:[436,302],thermals:[404,340],agenda:[372,316],focus:[320,278],countdate:[293,159],
  links:[377,278],habit:[372,236],converter:[346,286]
};
export function sizeFor(type,g) {
  const [w,h]=ideal[type]||[300,186];
  const cols=Math.min(g.cols,units(w,g.dx,g.gap));
  return {w:g.slice==='phone' && w>215?g.cols:cols,h:units(h,g.dy,g.gap)};
}
export function constrain(box,g,type) {
  const min=minimum(type,g);
  const w=round(clamp(Number(box.w)||1,min.w,g.cols));
  const h=round(clamp(Number(box.h)||1,min.h,1000));
  return {...box,x:round(clamp(Number(box.x)||0,0,g.cols-w)),y:round(clamp(Number(box.y)||0,0,1000000)),w,h};
}

// Scan only the edges of occupied rectangles. Placement works on very tall
// pages without walking the empty pixels between widely separated cards.
export function vacant(input,map,cols,fromTop=false) {
  const others=Object.values(map);
  const free=target=>!others.some(o=>hit(target,o));
  if (!fromTop && free(input)) return input;
  const ys=new Set([fromTop?0:input.y]);
  for (const box of others) if (fromTop||box.y+box.h>=input.y) ys.add(round(box.y+box.h));
  for (const y of [...ys].sort((a,b)=>a-b)) {
    const row=others.filter(o=>o.y+.001<y+input.h && o.y+o.h>y+.001).sort((a,b)=>a.x-b.x);
    let x=0;
    for (const other of row) {
      if (x+input.w<=other.x+.001) break;
      x=Math.max(x,other.x+other.w);
    }
    if (x+input.w<=cols+.001) return {...input,x:round(x),y};
  }
  return {...input,x:0,y:Math.max(0,...others.map(o=>o.y+o.h))};
}

// Preserve the user's destination. Swap equally sized cards or move only the
// displaced cards down. Locked tiles have priority, even during group drags.
export function displace(base,changes,policy='push') {
  const fixed=new Set(Object.keys(changes));
  const entries=Object.entries(base);
  if ([...fixed].some(id=>base[id]?.locked)) return null;
  const next={...base,...changes};
  if (policy==='layer') return next;
  if (fixed.size===1 && policy==='swap') {
    const [id]=fixed;
    const target=changes[id], old=base[id];
    const matches=entries.filter(([key,box])=>key!==id && hit(box,target));
    if (matches.length===1 && old) {
      const [key,tile]=matches[0];
      const dest={...tile,x:old.x,y:old.y};
      if (!tile.locked && dest.w<=old.w && dest.h<=old.h &&
          !hit(dest,target) && !entries.some(([k,b])=>k!==id && k!==key && hit(b,dest))) {
        next[key]=dest;
        return next;
      }
    }
  }
  const placed={...changes};
  for (const [id,box] of entries) {
    if (!box.locked) continue;
    if (Object.values(changes).some(item=>hit(item,box))) return null;
    placed[id]=box;
  }
  const ordered=entries.filter(([id,b])=>!fixed.has(id)&&!b.locked).sort((a,b)=>a[1].y-b[1].y||a[1].x-b[1].x);
  for (const [id,original] of ordered) {
    let box=original;
    for (;;) {
      let y=box.y;
      for (const other of Object.values(placed)) if (hit(box,other)) y=Math.max(y,other.y+other.h);
      if (y===box.y) break;
      box={...box,y:round(y)};
    }
    placed[id]=next[id]=box;
  }
  return next;
}

// Shared by the inline, first-visit links and the full editor. It is
// important that a link under the pointer never moves during startup.
export function startInset({height,edge,dy,gap},bottom) {
  const available=height-edge-84;
  const free=available-bottom*dy+gap;
  const offset=Math.round(clamp(free*.34,0,Math.min(195,available*.26,free-41)));
  return Math.ceil(offset/dy*1000)/1000;
}
export function launcherRows(g,columns=5,focus=true) {
  const {cols,dx,dy,gap,slice}=g;
  const phone=slice==='phone';
  const timeHeight=units(!phone && dx>=28?107:100,dy,gap);
  const searchHeight=focus ? Math.ceil((51+gap)/dy*4)/4 : units(51,dy,gap);
  const limit=clamp(columns,2,phone?3:10);
  const count=Math.min(limit,Math.max(1,Math.floor(cols/units(phone?94:98,dx,gap))));
  // Half-column widths keep five shortcuts close to 184×140 on a
  // 1920px start page. Large monitors shouldn't round up a whole row.
  const desired=g.width>1680?184:174;
  const w=phone || !focus?cols/count:Math.min(Math.floor(cols/count),Math.max(1,Math.round((desired+gap)/dx*2)/2));
  const height=clamp((w*dx-gap)*.73,83,143);
  const h=focus&&!phone?Math.ceil((height+gap)/dy*2)/2:units(height,dy,gap);
  const start=focus?(cols-w*count)/2:0;
  return {timeHeight,searchHeight,offset:phone ? .5 : .75,count,start,w,h};
}

// Starter compositions are generated in the page's design grid until a card is
// moved. Every item, including the clock and search, becomes an ordinary tile.
export function starter(items,g,preset='focus',columns=5) {
  const boxes=Object.create(null), remaining=new Map(items.map(item=>[item.id,item]));
  const {cols,dx,dy,gap,slice}=g;
  const phone=slice==='phone',tablet=slice==='tablet';
  const hFor=v=>units(v,dy,gap);
  const wFor=v=>Math.min(cols,units(v,dx,gap));
  const take=type=>items.find(item=>item.type===type && remaining.has(item.id));
  function place(item,x,y,w,h) {
    if (!item) return;
    const box=constrain({x,y,w,h},g,item.type);
    boxes[item.id]=box;
    remaining.delete(item.id);
    return box.y+box.h;
  }
  if (preset==='server' || preset==='plan') {
    let y=0;
    const line=(names,height,widths)=>{
      const entries=names.map(take).filter(Boolean);
      if (!entries.length) return;
      const sizes=widths && entries.length===widths.length ? widths : entries.map(()=>cols/entries.length);
      if (entries.length>1 && entries.some((item,i)=>minimum(item.type,g).w>sizes[i])) {
        // Split a row before minimum-size clamping can push two cards together.
        for (const item of entries) line([item.type],height);
        return;
      }
      const h=hFor(height);
      let x=0;
      for (const [i,item] of entries.entries()) {
        const w=sizes[i];
        place(item,x,y,w,h);x+=w;
      }
      y+=h;
    };
    if (preset==='plan') {
      if (phone) {
        line(['calendar'],378);line(['todo'],245);line(['notes'],245);line(['agenda'],280);
      } else if (tablet) {
        line(['calendar'],370);line(['todo','notes'],255);line(['agenda'],235);
      } else {
        const h=hFor(246);
        place(take('calendar'),0,0,31,h*2);
        place(take('todo'),31,0,29,h);
        place(take('notes'),31,h,29,h);
        y=h*2;
        line(['agenda'],245);
      }
    } else if (phone) {
      line(['cpu','ram'],155);line(['gpu','uptime'],155);line(['network'],172);
      line(['cpu-temp','power'],140);line(['storage'],345);line(['top-processes'],315);
      for (const type of ['plex-recent','plex-streams','overseerr-requests','fileflows-queue']) line([type],320);
    } else if (tablet || g.width<1280) {
      line(['cpu','ram','gpu'],155);
      line(['network','uptime'],164);
      line(['cpu-temp','power'],144);
      line(['storage','top-processes'],332);
      line(['plex-recent','plex-streams'],300);
      line(['overseerr-requests','fileflows-queue'],303);
    } else {
      line(['cpu','ram','gpu','network','uptime'],155,[11,11,11,15,12]);
      const h=hFor(138);
      place(take('storage'),0,y,19,2*h);
      place(take('top-processes'),19,y,29,2*h);
      place(take('cpu-temp'),48,y,12,h);
      place(take('power'),48,y+h,12,h);
      y+=h*2;
      line(['plex-recent','plex-streams','overseerr-requests','fileflows-queue'],258,[16,13,17,14]);
    }
  } else if (preset!=='blank' && preset!=='pack') {
    const focus=preset==='focus';
    const {timeHeight,searchHeight,offset,count,start,w,h}=launcherRows(g,columns,focus);
    const time=take('time'),search=take('search'),weather=take('weather');
    let y=0;
    if (time) {
      const reserve=weather?minimum('weather',g).w:0;
      const w=phone?cols:Math.max(minimum('time',g).w,Math.min(Math.floor(cols*.56),cols-2*reserve,wFor(575)));
      const x=focus?Math.min((cols-w)/2,cols-w-reserve):0;
      y=place(time,x,y,w,timeHeight);
    }
    if (weather && !phone) {
      const w=Math.min(Math.floor(cols*.22),wFor(202));
      y=Math.max(y,place(weather,cols-w,0,w,hFor(60)));
    }
    if (search) {
      const w=phone?cols:focus?Math.round(cols*(tablet ? .86 : .63)):Math.round(cols*.6);
      y=place(search,focus?(cols-w)/2:0,y,w,searchHeight);
    }
    const apps=items.filter(item=>item.type==='app');
    if (apps.length) {
      if (y) y+=offset;
      apps.forEach((item,i)=>{
        const n=Math.min(count,apps.length-Math.floor(i/count)*count);
        const x=focus?(cols-w*n)/2:start;
        place(item,x+(i%count)*w,y+Math.floor(i/count)*h,w,h);
      });
      y=round(y+h*Math.ceil(apps.length/count));
    }
    const ordinary=[phone?weather:null,take('todo'),take('notes')].filter(Boolean);
    if (ordinary.length) {
      if (y) y+=phone ? .5 : 1;
      const across=phone?1:ordinary.length;
      const w=phone?cols:Math.min(cols/across,wFor(focus?432:550));
      const start=focus?(cols-across*w)/2:0;
      ordinary.forEach((item,i)=>{
        const h=hFor(item.type==='weather'?174:215);
        place(item,start+(i%across)*w,y,w,h);
        if (phone) y+=h;
      });
    }
  }
  let bottom=Object.values(boxes).reduce((max,b)=>Math.max(max,b.y+b.h),0);
  for (const item of remaining.values()) {
    const size=sizeFor(item.type,g);
    const target=constrain({x:0,y:bottom,...size},g,item.type);
    boxes[item.id]=vacant(target,boxes,g.cols,preset==='pack'||preset==='blank');
    if (preset!=='pack' && preset!=='blank') bottom=boxes[item.id].y;
  }
  return boxes;
}

// Follow the most common shortcut dimensions on this page. Composed rows
// can differ by a thousandth of a column because their edges are rounded.
export function shortcutSize(items,map,g) {
  const fallback=sizeFor('app',g);
  const groups=new Map(),legacy=new Set();
  for (const {id,type} of items) {
    const box=map[id];
    if (type!=='app' || !box) continue;
    const {w,h}=box;
    if (w===fallback.w && h===fallback.h && !box.locked && !box.baseW && !box.baseH) {
      legacy.add(id);
      continue;
    }
    const key=w.toFixed(2)+'x'+h.toFixed(2);
    if (!groups.has(key)) groups.set(key,{w,h,count:0,original:0});
    const group=groups.get(key);
    group.count++;
    if (!box.baseW && !box.baseH) group.original++;
  }
  const sizes=[...groups.values()].sort((a,b)=>b.count-a.count);
  // Only repair the previous automatic size when a consistent original
  // row exists. Never rewrite locked or explicitly resized shortcuts.
  const original=sizes.filter(s=>s.original>=2);
  const repair=original.length===1 ? original[0] : null;
  const chosen=repair || (sizes[0]?.count>legacy.size ? sizes[0] : fallback);
  return {size:{w:chosen.w,h:chosen.h},repair:repair ? legacy : new Set()};
}

// A design uses its prescribed rows until the user edits a card.
// Split at real widget minimums and share any remaining space by weight.
function compose(items,g,view) {
  const pending=new Map(items.map(item=>[item.id,item]));
  const map=Object.create(null),lines=[];
  for (const row of view.rows) {
    const limit=Math.min(g.cols,(row.w+g.gap)/g.dx);
    let line;
    for (const [i,id] of row.cards.entries()) {
      const item=pending.get(id);
      if (!item) continue;
      pending.delete(id);
      const min=minimum(item.type,g);
      if (!line || min.w+line.used>limit+.001) {
        line={entries:[],used:0,total:0,min:0,goal:(row.h+g.gap)/g.dy,limit};
        lines.push(line);
      }
      const weight=row.weights?.[i]||1;
      line.entries.push({id,weight,min,type:item.type});
      line.total+=weight;
      line.used+=min.w;
      line.min=Math.max(line.min,min.h);
      line.goal=Math.max(line.goal,min.h);
    }
  }
  const minimumRows=lines.reduce((sum,l)=>sum+l.min,0);
  const extra=lines.reduce((sum,l)=>sum+l.goal-l.min,0);
  const ratio=extra && g.room?clamp((g.room-minimumRows-.02)/extra,0,1):1;
  let y=0;
  for (const line of lines) {
    const apps=line.entries.every(e=>e.type==='app');
    const width=Math.max(line.used,apps?Math.min(line.limit,line.entries.length*(196+g.gap)/g.dx):line.limit);
    let x=(g.cols-width)/2;
    const h=round(line.min+(line.goal-line.min)*ratio);
    for (const {id,weight,min} of line.entries) {
      const w=min.w+(width-line.used)*weight/line.total;
      map[id]={x:round(x),y,w:round(x+w)-round(x),h};
      x+=w;
    }
    y=round(y+h);
  }
  const {size}=shortcutSize(items,map,g);
  for (const {id,type} of pending.values()) {
    map[id]=vacant(constrain({x:0,y,...(type==='app'?size:sizeFor(type,g))},g,type),map,g.cols);
  }
  return map;
}

export function arrange(items,g,view) {
  const map=view[g.slice];
  if (!map && view.rows?.length) return compose(items,g,view);
  if (!map) return starter(items,g,view.preset,view.columns||5);
  const output=Object.create(null);
  const {size,repair}=shortcutSize(items,map,g);
  const ordered=[...items].sort((a,b)=>Number(!!map[b.id]?.locked)-Number(!!map[a.id]?.locked));
  for (const {id,type} of ordered) {
    if (!map[id] || repair.has(id)) continue;
    const box=constrain(map[id],g,type);
    output[id]=view.policy==='layer'?box:vacant(box,output,g.cols);
  }
  for (const id of repair) {
    const box=constrain({...map[id],...size},g,'app');
    output[id]=view.policy==='layer'?box:vacant(box,output,g.cols);
  }
  for (const {id,type} of items) {
    if (output[id]) continue;
    output[id]=vacant(constrain({x:0,y:0,...(type==='app'?size:sizeFor(type,g))},g,type),output,g.cols,true);
  }
  return output;
}
