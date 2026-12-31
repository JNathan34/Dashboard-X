// Keep the actual widget as the preview, including current values and drafts.
// Once its controls would be only a few pixels apart, use the whole surface
// to open the same widget at reading size. Links and single actions stay direct.
const multi=new Set(['notes','todo','calendar','ai','calculator','timer','alarm','countdown',
  'focus','converter','progress','habit','counter','links','agenda','world','countdate']);
const writing=new WeakSet();
const editorControls='.card-more,.tile-grip,.single-settings-handle,.single-resize-handle';

function block(child,enabled) {
  if (enabled && !child.inert) {
    child.dataset.inertForPreview='';
    child.inert=true;
  } else if (!enabled && child.hasAttribute('data-inert-for-preview')) {
    delete child.dataset.inertForPreview;
    child.inert=false;
  }
}

const searchControls='.classic-search-launchers,.search-engine-btn';
function reading(tile,on) {
  const small=tile.classList.contains('compact-search');
  tile.classList.toggle('reading-search',small && on);
  for (const child of tile.querySelectorAll(searchControls)) block(child,small && !on);
}
function search(tile,small) {
  if (!small && !tile.dataset.zoomBound) return;
  if (!tile.dataset.zoomBound) {
    tile.dataset.zoomBound='true';
    // Initial keyboard focus lets someone type immediately. It isn't a
    // request to enlarge the search box when a window opens or moves.
    const read=()=>reading(tile,true);
    tile.addEventListener('input',read);
    tile.addEventListener('keydown',event=>{
      if (event.key==='Escape') reading(tile,false);
      else if (event.key==='Tab') read();
    });
    tile.addEventListener('focusout',event=>{
      if (!tile.contains(event.relatedTarget)) reading(tile,false);
    });
    tile.addEventListener('click',event=>{
      if (!tile.classList.contains('compact-search') || tile.classList.contains('reading-search') ||
          document.body.classList.contains('one-button-edit')) return;
      // The controls remain visible in the preview. A direct tap on one
      // still activates it on the first tap, before the field moves.
      const action=[...tile.querySelectorAll('.classic-search-launchers button,.search-engine-btn')].find(button=>{
        const r=button.getBoundingClientRect();
        return r.width && event.clientX>=r.left && event.clientX<=r.right &&
          event.clientY>=r.top && event.clientY<=r.bottom;
      });
      read();
      (action||tile.querySelector('.searchbox')).focus({preventScroll:true});
      action?.click();
    });
  }
  tile.classList.toggle('compact-search',small);
  reading(tile,tile.classList.contains('reading-search') && tile.contains(document.activeElement));
}

export function syncPreview(tile,scale,label) {
  const type=tile.dataset.widgetType;
  if (type==='search') return search(tile,scale<.55);
  if (tile.hasAttribute('data-inline-only')) return;
  if (!multi.has(type) && !tile.classList.contains('live-widget')) return;
  const small=scale<.45 && !tile.classList.contains('fullscreen');
  // If the user drags a window while typing, keep the live field and its
  // selection. The next visit can open the preview normally after blur.
  const active=document.activeElement;
  if (small && !tile.hasAttribute('aria-modal') && tile.contains(active) &&
      (active.isContentEditable || active.matches('input,textarea,select'))) {
    if (!writing.has(tile)) {
      writing.add(tile);
      tile.addEventListener('focusout',()=>queueMicrotask(()=>{
        writing.delete(tile);
        if (tile.isConnected && !document.body.classList.contains('one-button-edit'))
          syncPreview(tile,Number(tile.style.getPropertyValue('--tile-scale')),label);
      }),{once:true});
    }
    return;
  }
  let button=tile.querySelector('.preview-open');
  if (!small && !button) return;
  if (!button) {
    button=document.createElement('button');
    button.type='button';
    button.className='preview-open';
    tile.append(button);
    if (!tile.querySelector('.expand-widget,.calendar-fullscreen-btn,.one-button-ai-fullscreen-btn')) {
      const close=document.createElement('button');
      close.type='button';
      close.className='expand-widget preview-close';
      close.innerHTML='<i class="uil uil-times" aria-hidden="true"></i>';
      tile.append(close);
    }
  }
  button.hidden=!small;
  if (small) button.title='Open '+label+' at full size';
  button.setAttribute('aria-label',button.title);
  for (const child of tile.children) {
    if (child!==button && !child.matches(editorControls)) block(child,small);
  }
}
