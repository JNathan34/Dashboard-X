import {arrange,clamp,columnCount,gridFor,minimum,pixels,round,startInset} from './board-layout.js';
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

// If a desktop row genuinely can't fit, fold in visual order. This is a
// transient projection. No resize writes a phone, tablet or desktop map.
function wrapRows(entries,g) {
  const rows=[];
  for (const {id,box,type,min} of entries.sort((a,b)=>a.box.y-b.box.y||a.box.x-b.box.x)) {
    let row=rows.at(-1);
    if (!row || box.y>row.y+.01) {
      row={y:box.y,cards:[],weights:[],h:0,w:Infinity,apps:true,used:0};
      rows.push(row);
    }
    row.apps&&=type==='app';
    row.end=Math.max(row.end||0,box.y+box.h);
    row.used+=min.w;
    row.cards.push(id);
    row.weights.push(box.w);
    row.h=Math.max(row.h,Math.min((g.room-.01)*g.dy,box.h*g.dy)-g.gap);
  }
  // Fold a contiguous block of shortcuts as one list. Otherwise three rows
  // of five desktop links on a two-column phone become 2,2,1 / 2,2,1 / 2,2,1.
  // Leave deliberate gaps and rows that already fit alone.
  const folded=[];
  for (const row of rows) {
    const prev=folded.at(-1);
    if (prev?.apps && row.apps && prev.used>g.cols && Math.abs(row.y-prev.end)<.01 &&
        Math.abs(row.h-prev.h)<1 && Math.abs(row.weights[0]-prev.weights[0])<.01) {
      prev.cards.push(...row.cards);
      prev.weights.push(...row.weights);
      prev.end=row.end;
    } else {
      folded.push(row);
    }
  }
  return folded;
}

function project(items,view,g) {
  const original=fromOriginal(items,g,view);
  // An explicitly saved arrangement wins. Otherwise scale the nearest
  // wider layout. Narrow edits must never take over a larger display.
  const source=original[g.slice]?g.slice:g.slice==='phone' && original.tablet?'tablet':'desktop';
  if (!original[source]) return arrange(items,g,original);
  const map=Object.create(null);
  const entries=[];
  const factor=g.cols/columnCount[source];
  for (const {id,type} of items) {
    const box=original[source][id];
    if (!box) continue;
    const current={...box,x:box.x*factor,w:box.w*factor};
    if (box.baseW) current.baseW=round(box.baseW*factor);
    map[id]=current;
    entries.push({id,type,box:current,min:minimum(type,g)});
  }
  if (!fitLines(entries,'x','w',g.cols) && view.policy!=='layer') {
    const folded=arrange(items,g,{rows:wrapRows(entries,g)});
    for (const {id,box} of entries) folded[id]={...box,...folded[id]};
    return folded;
  }
  // If multiple screens are needed, preserve the shared horizontal lines
  // even when individual cards need to grow for larger display scaling.
  if (!fitLines(entries,'y','h',g.room)) fitLines(entries,'y','h',1e8);
  return arrange(items,g,{...view,[g.slice]:map});
}

function fitScreens(items,map,g) {
  const entries=items.map(({id,type})=>({id,box:map[id],min:minimum(type,g)}));
  // Prefer to take spare space out of the gaps and oversized tiles before
  // adding another carousel screen. Respect each card's usable dimensions.
  fitLines(entries,'y','h',g.room);
  entries.sort((a,b)=>a.box.y-b.box.y||a.box.x-b.box.x);
  const screens=[];
  let screen;
  for (const {id,box} of entries) {
    box.h=Math.min(box.h,g.room);
    const bottom=box.y+box.h;
    if (!screen || bottom>screen.end+.001) {
      const start=!screen && bottom<=g.room+.001?0:box.y;
      screen={start,end:round(start+g.room),bottom,ids:new Set()};
      screens.push(screen);
    }
    screen.bottom=Math.max(screen.bottom,bottom);
    screen.ids.add(id);
  }
  return screens.length?screens:[{start:0,end:g.room,bottom:0,ids:new Set()}];
}

export function measureBoard(items,view,{width,height,multiple,groups,editing,gutter=0,banner=0,editingHeight=0}) {
  const narrow=width<620;
  const short=height<=360;
  const landscape=short || (height<=440 && width>=540);
  function measure(arrows) {
    const g=gridFor(width,view,arrows,gutter);
    g.height=height;
    // A maximised video, browser zoom or split-screen can leave a very short
    // window. Keep both corner buttons to the sides instead of losing a row.
    if (landscape) {
      const side=short?(editing?32:56):64;
      g.left=Math.max(side,g.left);
      g.dx=Math.max(g.gap+1,width-2*g.left+g.gap)/g.cols;
    }
    const profile=narrow?66:88;
    const controls=narrow?106:125;
    let top=view.simple?banner+(narrow?114:106)+(groups?48:0):Math.max(g.edge,banner);
    let footer=editing?Math.max(narrow?120:86,editingHeight+25):height<480?16:narrow?70:84;
    // Reserve the measured toolbar, even if selection or Undo adds a row.
    // The one-line app filter is only used outside the editor at high zoom.
    if (short) {
      top=view.simple && !editing?banner+50+(groups?42:0):Math.max(8,banner);
      footer=editing?(editingHeight || (narrow?96:72))+13:8;
    }
    let available,map,screens;
    // Check actual painted positions, including the first row of *each*
    // overflow screen. A centred layout can use the spaces between controls.
    for (let pass=0;pass<3;pass++) {
      available=Math.max(55,Math.floor(height-top-footer));
      g.room=Math.floor((available+g.gap)/g.dy*1000)/1000;
      map=project(items,view,g);
      screens=fitScreens(items,map,g);
      if (landscape || pass===2) break;
      let reserveTop=false,reserveBottom=false;
      for (const screen of screens) {
        const origin={...g,edge:top-Math.round(screen.start*g.dy)};
        for (const id of screen.ids) {
          const {x,y,w,h}=pixels(map[id],origin);
          if (x<profile && y<profile) reserveTop=true;
          if (x+w>width-(narrow?105:126) && y+h>height-controls) reserveBottom=true;
        }
      }
      if (!reserveTop && !reserveBottom) break;
      if (reserveTop) top=Math.max(top,profile);
      if (reserveBottom) footer=Math.max(footer,controls);
    }
    const pristine=!view.rows && !view[g.slice] && !view.legacy && !view.simple &&
      !view.desktop && !view.tablet && (!view.preset || view.preset==='focus') && items.length<=9;
    // Include the offset in the first editable coordinates. Moving one card
    // must not cause every untouched card to jump to the top of the page.
    if (pristine && screens.length===1) {
      const room=available-screens[0].bottom*g.dy+g.gap;
      const clear=landscape?0:Math.max(0,controls-footer);
      const inset=Math.ceil(startInset(room,available,clear)/g.dy*1000)/1000;
      for (const box of Object.values(map)) box.y=round(box.y+inset);
      screens[0].bottom+=inset;
    }
    return {g,map,screens,top,available};
  }
  const board=measure(multiple);
  return !multiple && board.screens.length>1?measure(true):board;
}

export function screenGrid(board,index) {
  const {g,top,screens}=board;
  const {start,end}=screens[index];
  return {...g,edge:top-Math.round(start*g.dy),firstRow:start,lastRow:end};
}
