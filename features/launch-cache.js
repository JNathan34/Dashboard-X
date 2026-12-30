import {pixels} from './board-layout.js';

// A compact hint for a returning tab. No URLs, custom artwork, generated HTML,
// credentials or widget contents. Only the main application writes this hint.
const key='dashboard_launch_geometry_v1';
const limit=24000;
let pending,lastWidth,lastHeight;
export function cacheLaunch(editor,storage) {
  if (storage.temporary) return;
  // Wait for a burst of resize events to settle before checking the hint.
  // Identical layouts across screens need no write at all.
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
          space.g.windowWidth!==innerWidth || space.g.windowHeight!==innerHeight || space.view.style==='brand' || space.view.policy==='layer' ||
          document.querySelector('#apps .fullscreen')) return;
      // Store design coordinates only. A second tab can be any size and
      // the browser may change its size before the main script loads.
      const {width,height,edge}=space.g;
      const board={width,height,edge,simple:!!space.view.simple,
        multiple:space.data.pages.length>1,groups:!document.getElementById('app-groups').hidden,widgets:[]};
      const tiles=[];
      const scale=Number(document.documentElement.style.getPropertyValue('--brand-scale'))||1;
      for (const [id,tile] of space.elements) {
        if (tile.hidden) continue;
        const box=pixels(space.map[id],space.g);
        if (tile.dataset.widgetType!=='app') {
          // Corner clearance can depend on other cards. Keep anonymous
          // rectangles, never widget contents or identifiers.
          board.widgets.push(box);
          continue;
        }
        const src=tile.querySelector('.app-mark img')?.getAttribute('src');
        const icon=tile.querySelector('[data-artwork]')?.dataset.artwork||src?.match(/^\.\/assets\/([a-z0-9-]+)\.svg$/)?.[1]||tile.dataset.brand||'';
        const hidden=tile.classList.contains('icon-label-visibility-hidden')||
          (document.body.classList.contains('icon-label-visibility-hidden')&&!tile.matches('.icon-label-visibility-always,.icon-label-visibility-hover'));
        tiles.push([id,box.x,box.y,box.w,box.h,icon,tile.target==='_self'?1:0,hidden?1:0,
          scale*(Number(tile.style.getPropertyValue('--widget-icon-scale'))||1)]);
      }
      const hint={
        build:document.querySelector('meta[name="dashboard-version"]').content,
        stamp:storage.getItem('dashboard_local_last_modified'),page:space.page,start:space.data.start,
        scene:space.view.scene,board,tiles
      };
      lastWidth=innerWidth;
      lastHeight=innerHeight;
      // Keep the chosen start page when looking at another page. A release
      // or content edit invalidates both.
      const raw=storage.getItem(key);
      let previous;
      try { if (raw && raw.length<=limit) previous=JSON.parse(raw); } catch { /* Replace invalid hints. */ }
      if (previous && previous.build===hint.build && previous.stamp===hint.stamp && previous.start===hint.start) {
        const other=[previous,previous.other].find(p=>p && p.page!==hint.page && p.page===hint.start && p.tiles?.length);
        if (other) hint.other={page:other.page,scene:other.scene,board:other.board,tiles:other.tiles};
      }
      let value=JSON.stringify(hint);
      if (value.length>limit && hint.other) {delete hint.other;value=JSON.stringify(hint);}
      if ((!tiles.length && !hint.other) || value.length>limit) storage.removeItem(key);
      else if (raw!==value) storage.setItem(key,value);
    } catch { /* Launch still works if storage is unavailable or full. */ }
  },resized?120:0);
}
