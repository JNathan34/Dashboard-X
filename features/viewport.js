import {arrange,clamp,constrain,hit,minimum,pixels,round,shortcutSize,sizeFor,startInset,vacant} from './board-layout.js';
import {canvasGrid,fitCanvas} from './canvas.js';
import {fromOriginal} from './legacy-layout.js';

// A grid line is shared by every tile which touches it. Moving each tile's
// edges independently to enforce a minimum used to make its neighbour collide
// by a fraction of a column, sending the neighbour to the first open space.
// Solve the common edges in thousandths of a cell (the editor's precision).
function fitLines(entries,axis,size,room) {
  const precision=n=>Math.round(n*1000);
  const lines=new Map();
  const line=n=>{
    const key=precision(n);
    if (!lines.has(key)) lines.set(key,{at:key,after:[],before:[],latest:precision(room)});
    return lines.get(key);
  };
  for (const {box,min} of entries) {
    const a=line(box[axis]),b=line(box[axis]+box[size]),span=precision(min[size]);
    if (a===b) return false;
    a.after.push([b,span]);
    b.before.push([a,span]);
  }
  const ordered=[...lines.values()].sort((a,b)=>a.at-b.at);
  const end=ordered.at(-1)?.at;
  if (!end) return true;
  const scale=Math.min(1,precision(room)/end);
  // Work backwards to leave room for minimums on the right or below.
  let limit=precision(room);
  for (let i=ordered.length-1;i>=0;i--) {
    const edge=ordered[i];
    for (const [next,span] of edge.after) limit=Math.min(limit,next.latest-span);
    if (limit<0) return false;
    edge.latest=limit;
  }
  let start=0;
  for (const edge of ordered) {
    for (const [prev,span] of edge.before) start=Math.max(start,prev.result+span);
    start=edge.result=clamp(Math.round(edge.at*scale),start,edge.latest);
  }
  for (const {box} of entries) {
    const a=line(box[axis]).result,b=line(box[axis]+box[size]).result;
    box[axis]=a/1000;
    box[size]=(b-a)/1000;
  }
  return true;
}

// Migrate existing saves only in the reference grid. Preserve shared edges
// if an old card was smaller than the editor now permits. A window resize
// must never cause a second pass at a different column count.
function layout(items,view,g) {
  const source=fromOriginal(items,g,view);
  if (!source[g.slice]) return arrange(items,g,source);
  const map=Object.create(null),entries=[];
  for (const {id,type} of items) {
    const saved=source[g.slice][id];
    if (!saved) continue;
    const box=map[id]={...saved};
    entries.push({box,min:minimum(type,g)});
  }
  if (view.policy!=='layer') {
    fitLines(entries,'x','w',g.cols);
    fitLines(entries,'y','h',1e8);
  }
  return arrange(items,g,{...source,[g.slice]:map});
}

export function measureBoard(items,view,viewport) {
  const g=canvasGrid(view,viewport.groups);
  const map=layout(items,view,g);
  let bottom=0;
  for (const box of Object.values(map)) bottom=Math.max(bottom,box.y+box.h);
  const pristine=!view.rows && !view[g.slice] && !view.legacy && !view.simple &&
    (!view.preset || view.preset==='focus') && items.length<=9;
  if (pristine) {
    const inset=startInset(g,bottom);
    for (const box of Object.values(map)) box.y=round(box.y+inset);
    bottom+=inset;
  }
  // Preserve access to oversized saves from older releases. New placements
  // are bounded by g.room, never by the height of this compatibility frame.
  g.firstRow=0;
  g.lastRow=Math.max(g.room,round(bottom));
  g.height=Math.max(g.height,g.edge+bottom*g.dy-g.gap+84);
  const rects=Object.values(map).map(box=>pixels(box,g));
  Object.assign(g,fitCanvas(g,rects,view,viewport));
  return {g,map};
}

// A maximal gap starts at the top of the grid or below an occupied card.
// Sweep each possible bottom edge and measure the free horizontal spans.
// Include fractional edges so resized cards can share an exact boundary.
function compactSlot(base,min,occupied,g,start) {
  const byX=occupied.slice().sort((a,b)=>a.x-b.x);
  const tops=new Set([0,...occupied.map(b=>round(b.y+b.h))]);
  if (start) tops.add(start.y);
  let best;
  for (const y of tops) {
    const height=round(Math.min(base.h,g.room-y));
    if (y<0 || height<min.h) continue;
    const heights=new Set([height]);
    for (const b of occupied) {
      const h=round(b.y-y);
      if (h>=min.h && h<height) heights.add(h);
    }
    for (const h of heights) {
      let x=0;
      const gap=end=>{
        const w=round(Math.min(base.w,end-x));
        if (w<min.w) return;
        if (start && start.y===y && start.x>=x && end-start.x>=min.w) {
          best={x:start.x,y,w:round(Math.min(base.w,end-start.x)),h};
          return true;
        }
        if (!best || w*h>best.w*best.h) best={x,y,w,h};
      };
      for (const b of byX) {
        if (b.y+.001>=y+h || b.y+b.h<=y+.001) continue;
        if (gap(b.x)) return best;
        x=Math.max(x,round(b.x+b.w));
      }
      if (gap(g.cols)) return best;
    }
  }
  return best;
}

// Plan the whole operation before creating widgets, allocating app IDs or
// touching a save. The reference grid is independent of zoom and filtering.
export function planCards(items,view,requests,{groups=false,multiple=false,start}={}) {
  const {g,map}=measureBoard(items,view,{width:1920,height:920,groups,multiple});
  const saved={...view[g.slice],...map};
  const occupied=Object.values(saved);
  const slots=[];
  // Leave the profile, corner controls and page arrows clear. Otherwise
  // fitCanvas would need to shrink the page to uncover a button.
  const reserve=(x,y,w,h)=>{
    const left=Math.max(0,Math.floor((x+g.gap-g.left)/g.dx));
    const top=Math.max(0,Math.floor((y+g.gap-g.edge)/g.dy));
    const right=Math.ceil((x+w-g.left)/g.dx);
    const bottom=Math.ceil((y+h-g.edge)/g.dy);
    if (right>left && bottom>top) occupied.push({x:left,y:top,w:right-left,h:bottom-top});
  };
  reserve(0,0,86,86);
  reserve(g.width-126,g.height-125,126,125);
  if (multiple) {
    reserve(0,g.height/2-34,48,68);
    reserve(g.width-48,g.height/2-34,48,68);
  }
  const apps=items.filter(item=>item.type==='app').map(item=>map[item.id]);
  const size=shortcutSize(items,map,g).size;
  const initial=occupied.length;
  const defaults=requests.map(({type,box})=>
    constrain({x:0,y:0,...(box||(type==='app'?size:sizeFor(type,g)))},g,type));
  for (const [index,{type}] of requests.entries()) {
    const base=defaults[index];
    const fits=b=>b.x>=0 && b.y>=0 && b.x+b.w<=g.cols+.001 &&
      b.y+b.h<=g.room+.001 && !occupied.some(other=>hit(other,b));
    let slot;
    if (!slots.length && start) {
      const target=constrain({...base,x:start.x,y:start.y},g,type);
      if (fits(target)) slot=target;
    }
    if (!slot && type==='app') {
      for (const b of apps) {
        const right={...base,x:round(b.x+b.w),y:b.y};
        if (fits(right)) {slot=right;break;}
      }
    }
    if (!slot) slot=vacant({...base,x:0,y:0},occupied,g.cols,true);
    if (!fits(slot)) {
      // Only new widgets can shrink. Keep shortcuts uniform and preserve
      // explicit sizes when duplicating or moving cards between pages.
      if (requests.some(r=>r.type==='app' || r.box)) return null;
      const fixed=occupied.slice(0,initial);
      const limits=requests.map(r=>minimum(r.type,g));
      const compact=[];
      // Reserve every minimum first, so an early selection cannot take
      // the space needed by the rest of a batch.
      for (const limit of limits) {
        const small=vacant({x:0,y:0,...limit},[...fixed,...compact],g.cols,true);
        if (small.y+small.h>g.room+.001) return null;
        compact.push(small);
      }
      for (const [i,base] of defaults.entries()) {
        const blockers=fixed.concat(compact.filter((_,j)=>i!==j));
        compact[i]=compactSlot(base,limits[i],blockers,g,i===0?start:null) || compact[i];
      }
      return {slice:g.slice,saved,slots:compact};
    }
    slots.push(slot);
    occupied.push(slot);
    if (type==='app') apps.push(slot);
  }
  return {slice:g.slice,saved,slots};
}
