// A photo lives once in the saved widget, as the cover or in the additional list.
// Older dashboards sometimes repeated the cover and used comma-separated links.
export function pictureSources(settings) {
  const extra = String(settings.imageUrls || '').split(/\r?\n/).flatMap(line=>
    line.trim().startsWith('data:') ? [line] : line.split(/,(?=\s*https?:)/i));
  return [...new Set([settings.imageUrl,...extra].map(value=>String(value||'').trim()).filter(Boolean))];
}

export const pictureFrame = `
  <div class="one-button-image-frame">
    <img class="one-button-image-preview" alt="" decoding="async" referrerpolicy="no-referrer" hidden>
    <button type="button" class="one-button-image-empty"><i class="uil uil-image"></i><span>Choose an image</span></button>
    <button class="picture-expand expand-widget" type="button" aria-label="Expand photo" title="Expand photo" hidden>
      <i class="uil uil-expand-arrows-alt"></i>
    </button>
    <div class="picture-controls" hidden>
      <button type="button" aria-label="Previous photo" title="Previous photo"><i class="uil uil-angle-left"></i></button>
      <span class="picture-count"></span>
      <button type="button" aria-label="Pause slideshow" title="Pause slideshow"><i class="uil uil-pause"></i></button>
      <button type="button" aria-label="Next photo" title="Next photo"><i class="uil uil-angle-right"></i></button>
    </div>
  </div>`;

const mounted = new WeakMap();
export function stopPictures(widget) {
  clearTimeout(mounted.get(widget)?.timer);
  mounted.delete(widget);
}

export function showPictures(widget,settings) {
  const image = widget.querySelector('.one-button-image-preview');
  const empty = widget.querySelector('.one-button-image-empty');
  const expand = widget.querySelector('.picture-expand');
  const controls = widget.querySelector('.picture-controls');
  const count = controls.querySelector('.picture-count');
  const [previous,toggle,next] = controls.querySelectorAll('button');
  const sources = pictureSources(settings);
  const old = mounted.get(widget);
  const index = sources.indexOf(old?.src);
  stopPictures(widget);
  const state = {index:index<0 ? 0 : index, paused:!!old?.paused};
  mounted.set(widget,state);
  const interval = Math.min(300,Math.max(2,Number(settings.carouselIntervalSec)||12))*1000;
  const rotate = settings.carouselEnabled === true && sources.length>1;
  if (!rotate || (old && old.cover !== sources[0])) state.index = 0;
  state.cover = sources[0];
  controls.hidden = !rotate;
  image.style.objectFit = ['cover','contain','fill'].includes(settings.imageFit) ? settings.imageFit : 'cover';
  function schedule() {
    clearTimeout(state.timer);
    if (!rotate || state.paused) return;
    state.timer=setTimeout(()=>{
      if (!widget.isConnected) return stopPictures(widget);
      if (document.hidden || !widget.offsetWidth || document.body.classList.contains('one-button-edit') ||
          widget.closest('[inert]') || widget.querySelector('[inert]')) return schedule();
      const step = settings.carouselShuffle ? 1+Math.floor(Math.random()*(sources.length-1)) : 1;
      move(step);
    },interval);
  }
  function draw() {
    const url = sources[state.index];
    state.src=url;
    expand.classList.remove('load-error');
    widget.dataset.carouselIndex=String(state.index);
    count.textContent=(state.index+1)+' / '+sources.length;
    image.alt=String(settings.description||'').trim() || 'Photo '+(state.index+1);
    expand.hidden=image.hidden=!url;
    empty.hidden=!!url;
    if (!url) {
      image.onload=image.onerror=null;
      image.removeAttribute('src');
      empty.querySelector('span').textContent='Choose an image';
      return;
    }
    const opacity=Math.max(.2,Math.min(1,Number(settings.imageOpacity)||1));
    image.onload=()=>{
      image.style.opacity=String(opacity);
      empty.hidden=true;
      image.hidden=false;
    };
    image.onerror=()=>{
      image.hidden=true;
      expand.hidden=false;
      empty.hidden=false;
      expand.classList.add('load-error');
      empty.querySelector('span').textContent='Image unavailable. Choose another';
    };
    if (image.getAttribute('src')!==url || (image.complete && !image.naturalWidth)) {
      image.style.opacity='0';
      image.src=url;
    } else if (image.complete) image.onload();
    schedule();
  }
  function move(delta) {
    state.index=(state.index+delta+sources.length)%sources.length;
    draw();
  }
  previous.onclick=()=>move(-1);
  next.onclick=()=>move(1);
  function updateToggle() {
    const label=state.paused?'Resume slideshow':'Pause slideshow';
    toggle.setAttribute('aria-label',label);
    toggle.title=label;
    toggle.firstElementChild.className=state.paused?'uil uil-play':'uil uil-pause';
  }
  toggle.onclick=()=>{
    state.paused=!state.paused;
    updateToggle();
    schedule();
  };
  widget.querySelector('.one-button-image-frame').onkeydown=e=>{
    if (!rotate || !['ArrowLeft','ArrowRight'].includes(e.key)) return;
    e.preventDefault();
    move(e.key==='ArrowRight'?1:-1);
  };
  updateToggle();
  draw();
}
