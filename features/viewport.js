import {arrange,clamp,minimum,pixels,round,startInset} from './board-layout.js';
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
  // A tall page is a single taller canvas. Every card remains reachable
  // without an extra screen, even when the window is very short.
  g.firstRow=0;
  g.lastRow=Math.max(g.room,round(bottom));
  g.height=Math.max(g.height,g.edge+bottom*g.dy-g.gap+84);
  const rects=Object.values(map).map(box=>pixels(box,g));
  Object.assign(g,fitCanvas(g,rects,view,viewport));
  return {g,map};
}
