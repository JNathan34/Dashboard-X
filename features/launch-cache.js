// A compact hint for a returning tab. No URLs, custom artwork, generated HTML,
// credentials or widget contents. Only the main application writes this hint.
const key='dashboard_launch_geometry_v1';
let pending;
export function cacheLaunch(editor,storage) {
  if (pending || storage.temporary) return;
  pending=setTimeout(()=>{
    pending=0;
    try {
      const space=editor.launcher?.workspace;
      if (!space?.active || editor.isEditMode || !document.getElementById('save-status').hidden ||
          space.g.width!==innerWidth || space.view.style==='brand' || space.view.policy==='layer' ||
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
        width:innerWidth,scene:space.view.scene,tiles
      };
      // Visiting a second page must not evict the chosen startup page.
      // A save, resize or new release invalidates both at once.
      const raw=storage.getItem(key);
      let previous;
      try { if (raw && raw.length<=24000) previous=JSON.parse(raw); } catch { /* Replace invalid hints. */ }
      if (previous && previous.build===hint.build && previous.width===hint.width && previous.stamp===hint.stamp) {
        const other=[previous,previous.other].find(p=>p && p.page!==hint.page && p.page===hint.start && p.tiles?.length);
        if (other) hint.other={page:other.page,scene:other.scene,tiles:other.tiles};
      }
      let value=JSON.stringify(hint);
      if (value.length>24000 && hint.other) {delete hint.other;value=JSON.stringify(hint);}
      if ((!tiles.length && !hint.other) || value.length>24000) storage.removeItem(key);
      else if (raw!==value) storage.setItem(key,value);
    } catch { /* Launch still works if storage is unavailable or full. */ }
  },0);
}
