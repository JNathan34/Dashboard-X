// A compact hint for a returning tab. No URLs, custom artwork, generated HTML,
// credentials or widget contents. Only the main application writes this hint.
const key='dashboard_launch_geometry_v1';
const limit=24000;
let pending,lastWidth,lastHeight;
export function cacheLaunch(editor,storage) {
  if (storage.temporary) return;
  // A window drag can fire dozens of resizes. Save the settled display,
  // not a scrolling history of all the intermediate widths.
  const resized=lastWidth!=null && (lastWidth!==innerWidth || lastHeight!==innerHeight);
  if (pending) {
    if (!resized) return;
    clearTimeout(pending);
  }
  pending=setTimeout(()=>{
    pending=0;
    try {
      const space=editor.launcher?.workspace;
      if (!space?.active || !space.canCache || editor.isEditMode || !document.getElementById('save-status').hidden ||
          space.g.width!==innerWidth || space.g.height!==innerHeight || space.view.style==='brand' || space.view.policy==='layer' ||
          document.querySelector('#apps .fullscreen')) return;
      const tiles=[];
      const scale=Number(document.documentElement.style.getPropertyValue('--brand-scale'))||1;
      for (const [id,tile] of space.elements) {
        if (tile.dataset.widgetType!=='app'||tile.hidden) continue;
        const {left,top,width,height}=tile.style;
        const rect=[left,top,width,height].map(v=>parseFloat(v));
        if (!rect.every(Number.isFinite) || rect[1]>=innerHeight) continue;
        const src=tile.querySelector('.app-mark img')?.getAttribute('src');
        const icon=tile.querySelector('[data-artwork]')?.dataset.artwork||src?.match(/^\.\/assets\/([a-z0-9-]+)\.svg$/)?.[1]||tile.dataset.brand||'';
        const hidden=tile.classList.contains('icon-label-visibility-hidden')||
          (document.body.classList.contains('icon-label-visibility-hidden')&&!tile.matches('.icon-label-visibility-always,.icon-label-visibility-hover'));
        tiles.push([id,...rect,icon,tile.target==='_self'?1:0,hidden?1:0,
          scale*(Number(tile.style.getPropertyValue('--widget-icon-scale'))||1)]);
      }
      const hint={
        build:document.querySelector('meta[name="dashboard-version"]').content,
        stamp:storage.getItem('dashboard_local_last_modified'),page:space.page,start:space.data.start,
        width:innerWidth,height:innerHeight,scene:space.view.scene,tiles
      };
      lastWidth=innerWidth;
      lastHeight=innerHeight;
      // Keep at most three window sizes, with the chosen start page and
      // current page for each. A release or content edit invalidates them.
      const raw=storage.getItem(key);
      let previous;
      try { if (raw && raw.length<=limit) previous=JSON.parse(raw); } catch { /* Replace invalid hints. */ }
      if (previous && previous.build===hint.build && previous.stamp===hint.stamp && previous.start===hint.start) {
        const sameSize=p=>p.width===hint.width && p.height===hint.height;
        const displays=[previous,...(previous.displays||[])];
        const found=displays.find(sameSize);
        const other=[found,found?.other].find(p=>p && p.page!==hint.page && p.page===hint.start && p.tiles?.length);
        if (other) hint.other={page:other.page,scene:other.scene,tiles:other.tiles};
        const rest=displays.filter(p=>!sameSize(p)).slice(0,2)
          .map(({width,height,page,scene,tiles,other})=>({width,height,page,scene,tiles,other}));
        if (rest.length) hint.displays=rest;
      }
      let value=JSON.stringify(hint);
      while (value.length>limit && hint.displays?.length) {
        hint.displays.pop();
        if (!hint.displays.length) delete hint.displays;
        value=JSON.stringify(hint);
      }
      if (value.length>limit && hint.other) {delete hint.other;value=JSON.stringify(hint);}
      if ((!tiles.length && !hint.other && !hint.displays) || value.length>limit) storage.removeItem(key);
      else if (raw!==value) storage.setItem(key,value);
    } catch { /* Launch still works if storage is unavailable or full. */ }
  },resized?120:0);
}
