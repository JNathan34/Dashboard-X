import {round,starter} from './board-layout.js';

// The original editor saved origins in pixels and sizes in 89px steps,
// including a 12px gutter. Its last row and DOM order can both be incomplete.
const span=n=>n*89;
const centre=box=>box.x+(span(box.w)-12)/2;

// Resizing even one tile on the affected release could bake its entire
// first-free result into the desktop. Recognise that specific pattern only:
// the centred search bar is below the apps, and the same interior column
// was sent to the left edge on several rows. Never rewrite a manual map.
export function scattered(view) {
  const {legacy,desktop}=view;
  if (!legacy || !desktop || view.policy==='layer') return false;
  const entries=Object.entries(legacy);
  const search=entries.find(([id])=>/^widget-search(?:-\d+)*$/.test(id));
  if (!search || !desktop[search[0]] || desktop[search[0]].x!==0) return false;
  const bar=search[1], bottom=desktop[search[0]].y;
  const shifted=entries.filter(([id,b])=>!id.startsWith('widget-') && b.y>bar.y &&
    b.x>centre(bar) && desktop[id]?.x===0 && desktop[id].y<bottom);
  return shifted.some(([,a])=>shifted.some(([,b])=>Math.abs(a.x-b.x)<12 && Math.abs(a.y-b.y)>50));
}

function launcher(items,legacy,g,columns) {
  const placed=items.filter(item=>legacy[item.id]);
  const one=type=>placed.filter(item=>item.type===type);
  const apps=one('app'), time=one('time'), search=one('search'), weather=one('weather');
  if (!apps.length || time.length!==1 || search.length!==1 || weather.length>1 ||
      placed.length!==apps.length+2+weather.length) return;
  const clock=legacy[time[0].id], bar=legacy[search[0].id];
  if (clock.y>=bar.y || Math.abs(centre(clock)-centre(bar))>60 ||
      (weather.length && legacy[weather[0].id].x<=centre(bar))) return;
  const rows=[];
  for (const app of apps.sort((a,b)=>legacy[a.id].y-legacy[b.id].y)) {
    const box=legacy[app.id];
    if (box.y<=bar.y) return;
    if (!rows.length || box.y-legacy[rows.at(-1)[0].id].y>8) rows.push([]);
    rows.at(-1).push(app);
  }
  for (const row of rows) row.sort((a,b)=>legacy[a.id].x-legacy[b.id].x);
  const count=rows[0].length;
  if (count<2 || count>10) return;
  const first=legacy[rows[0][0].id],last=legacy[rows[0].at(-1).id];
  const pitch=(last.x-first.x)/(count-1);
  if (Math.abs((centre(first)+centre(last))/2-centre(bar))>60 ||
      Math.abs(pitch-span(first.w))>40 || Math.abs(first.y-bar.y-span(bar.h))>60) return;
  // Only recognise regular rows. Leave deliberate gaps and mixed-size
  // freeform layouts in their original places.
  for (const [r,row] of rows.entries()) {
    if (row.length>count || (r<rows.length-1 && row.length!==count)) return;
    if (r && Math.abs(legacy[row[0].id].y-legacy[rows[r-1][0].id].y-span(first.h))>40) return;
    for (const [c,item] of row.entries()) {
      const b=legacy[item.id];
      if (Math.abs(b.x-first.x-c*pitch)>16 || Math.abs(span(b.w-first.w))>12 ||
          Math.abs(span(b.h-first.h))>12) return;
    }
  }
  const extra=items.filter(item=>!legacy[item.id]);
  return starter([...time,...search,...weather,...rows.flat(),...extra],g,'focus',columns||count);
}

export function fromOriginal(items,g,view) {
  const {legacy}=view;
  if (!legacy || (view[g.slice] && (g.slice!=='desktop' || !scattered(view)))) return view;
  // Once the wide grid is edited its order wins over the historical
  // pixel backup, including when scaling down to a new width.
  if ((g.slice==='phone' && view.tablet) || (g.slice!=='desktop' && view.desktop && !scattered(view))) return view;
  const rows=launcher(items,legacy,g,view.columns);
  if (rows) {
    if (view.desktop && g.slice==='desktop') {
      for (const [id,box] of Object.entries(view.desktop)) {
        if (box.locked || !legacy[id]) rows[id]=box;
      }
    }
    return {...view,[g.slice]:rows};
  }
  if (view.desktop) return view;
  const placed=items.filter(({id})=>legacy[id]);
  const boxes=Object.create(null);
  const width=Math.max(g.width,...placed.map(({id})=>legacy[id].x+span(legacy[id].w)+8));
  const top=Math.min(g.edge,...placed.map(({id})=>legacy[id].y));
  const horizontal=px=>round(px*g.cols/width);
  const vertical=px=>round((px-top)/g.dy);
  for (const {id} of placed) {
    const {x,y,w,h}=legacy[id];
    // Convert both edges in the same coordinate system. The new grid
    // deducts its own gutter at paint time. Adding it here as well pushed
    // neighbouring cards into each other, triggering first-free placement.
    let right=x+span(w), bottom=y+span(h);
    for (const other of placed) {
      const b=legacy[other.id];
      if (b.x>=right-12 && b.x<right && b.y<bottom-12 && b.y+span(b.h)-12>y) right=b.x;
      if (b.y>=bottom-12 && b.y<bottom && b.x<right-12 && b.x+span(b.w)-12>x) bottom=b.y;
    }
    // Leave shared edges intact. The viewport solver applies all of the
    // minimums together once it has seen the neighbouring cards.
    boxes[id]={x:horizontal(x),y:vertical(y),
      w:round(horizontal(right)-horizontal(x)),h:round(vertical(bottom)-vertical(y))};
  }
  return {...view,[g.slice]:boxes};
}
