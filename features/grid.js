// The launcher, shortcut catalogue and picker reflow at different widths.
// Follow rendered column positions rather than a fixed number of columns.
export function gridNeighbour(items,tile,key) {
  const index=items.indexOf(tile);
  if (index<0) return;
  if (key==='Home') return items[0];
  if (key==='End') return items.at(-1);
  if (key==='ArrowLeft') return items[index-1];
  if (key==='ArrowRight') return items[index+1];
  if (key!=='ArrowUp' && key!=='ArrowDown') return;
  const direction=key==='ArrowUp' ? -1 : 1;
  const center=item=>item.offsetLeft+item.offsetWidth*(Number(item.style?.getPropertyValue('--tile-scale'))||1)/2;
  const y=tile.offsetTop, x=center(tile);
  let closest, depth=Infinity, distance=Infinity;
  for (const other of items) {
    const dy=direction*(other.offsetTop-y);
    if (dy<=0 || dy>depth) continue;
    const dx=Math.abs(center(other)-x);
    if (dy<depth || dx<distance) {
      closest=other;
      depth=dy;
      distance=dx;
    }
  }
  return closest;
}
