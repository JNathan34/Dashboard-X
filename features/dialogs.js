let timer;
export function notify(message, action, callback) {
  const bar = document.getElementById('dashboard-notice');
  clearTimeout(timer);
  bar.textContent = message;
  bar.hidden = false;
  if (action) {
    const button = document.createElement('button');
    button.textContent = action;
    button.onclick = callback;
    bar.append(button);
  }
  timer = setTimeout(() => { bar.hidden = true; },action ? 7500 : 3500);
}

// Weather opens from the selected card. Keep the dialog modal until its
// closing animation finishes, including Escape and outside-click dismissal.
const motion=new WeakMap();
export function revealForecast(dialog,source) {
  if (dialog.open) return;
  dialog.showModal();
  if (!dialog.animate || document.body.classList.contains('reduce-motion') ||
      matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const from=source?.getBoundingClientRect?.();
  const x=from?Math.round((from.left+from.width/2-innerWidth/2)*.2):0;
  const y=from?Math.round((from.top+from.height/2-innerHeight/2)*.2):20;
  const frames=[{translate:x+'px '+y+'px',scale:'.88',opacity:0},{translate:'0 0',scale:'1',opacity:1}];
  const opening=dialog.animate(frames,{duration:300,easing:'cubic-bezier(.16,.85,.25,1)'});
  const cancel=e=>{e.preventDefault();dismissDialog(dialog);};
  dialog.classList.add('forecast-motion');
  dialog.addEventListener('cancel',cancel);
  dialog.addEventListener('close',()=>{
    motion.delete(dialog);
    dialog.classList.remove('forecast-motion','forecast-leave');
    dialog.removeEventListener('cancel',cancel);
  },{once:true});
  motion.set(dialog,{frames,opening});
}
export function dismissDialog(dialog,after) {
  const transition=motion.get(dialog);
  if (!transition) {dialog.close();after?.();return;}
  if (transition.closing) return;
  const start=getComputedStyle(dialog);
  const first={opacity:start.opacity,translate:start.translate,scale:start.scale};
  transition.opening.cancel();
  dialog.classList.add('forecast-leave');
  const closing=transition.closing=dialog.animate([first,transition.frames[0]],{
    duration:185,easing:'cubic-bezier(.42,0,.9,.48)'
  });
  closing.finished.then(()=>{
    if (!dialog.open) return;
    dialog.close();
    after?.();
  },()=>{if(dialog.open)dialog.close();});
}

export function setupDialogs() {
  document.addEventListener('click', event => {
    const dialog = event.target.closest('dialog');
    if (!dialog) return;
    if (event.target.closest('[data-dismiss]')) dismissDialog(dialog);
    if (event.target === dialog) {
      const r = dialog.getBoundingClientRect();
      if (event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom) dismissDialog(dialog);
    }
  });
  document.addEventListener('click', event=>{
    if (!expanded || expanded.element.contains(event.target)
      || event.target.closest('dialog,#dashboard-notice,#time-alerts,#save-status,.one-button-ai-lightbox')) return;
    event.preventDefault();
    event.stopPropagation();
    toggleExpanded();
  },true);
  document.addEventListener('click', event=>{
    const button = event.target.closest('.expand-widget,.mini-widget-open,.preview-open');
    if (button) toggleExpanded(button.closest('.one-button-widget'),button);
  });
  const panels = [...document.querySelectorAll('#settings-panel,#widget-picker-modal,#widget-settings-modal')];
  let active, previous, opener, blocked = [];
  // Safari doesn't focus a button on click. Remember the initiating control
  // as well as keyboard focus, even if opening a panel needs a deferred chunk.
  function rememberOpener(event) {
    if (active || panels.some(panel=>panel.contains(event.target))) return;
    const target = event.target.closest(controls);
    if (target) opener = target;
  }
  // A delayed startup focus or a browser focus restoration is not an opener.
  // Use the control that actually triggered the action, even for lazy panels.
  document.addEventListener('keydown',rememberOpener,true);
  document.addEventListener('click',rememberOpener,true);
  const controls = 'button:not(:disabled):not([tabindex="-1"]), input:not(:disabled), textarea:not(:disabled),select:not(:disabled),[contenteditable="true"],a[href], [tabindex="0"]';
  const update = () => {
    const next = panels.find(p => p.classList.contains('open'));
    if (active === next) return;
    if (!active) {
      previous = opener || document.activeElement;
      // A previous page action should not float on top of a new settings form.
      document.getElementById('dashboard-notice').hidden=true;
      blocked = [...document.querySelectorAll('.launcher-header,#container,#info-section')].filter(el=>!el.inert);
    }
    active = next;
    document.body.classList.toggle('panel-open', !!active);
    for (const el of blocked) el.inert = !!active;
    if (active) {
      const search = !matchMedia('(pointer:coarse)').matches &&
        active.querySelector('#settings-search-input,#widget-picker-search');
      const target = search || active.querySelector('[aria-label^="Close"]') || active.querySelector(controls);
      target?.focus({preventScroll:true});
      if (search) search.select();
    } else if (!document.querySelector('dialog[open]')) {
      const id = previous?.closest('[data-id]')?.dataset.id;
      const replacement = id && document.querySelector('[data-id="'+CSS.escape(id)+'"]');
      const fallback = document.getElementById('single-button-edit-btn');
      const target = [previous,replacement?.querySelector?.('.single-settings-handle'),
        replacement?.querySelector?.('.card-more'),fallback].find(el=>el?.isConnected && el.offsetWidth);
      target?.focus({preventScroll:true});
      opener=null;
    }
  };
  const observer = new MutationObserver(update);
  panels.forEach(panel => observer.observe(panel,{attributes:true,attributeFilter:['class']}));
  document.addEventListener('keydown', event => {
    const panel = active || expanded?.element;
    if (!panel || document.querySelector('dialog[open],.one-button-ai-lightbox')) return;
    if (!active && expanded?.element.dataset.widgetType === 'image' && ['ArrowLeft','ArrowRight'].includes(event.key)) {
      const controls = panel.querySelector('.picture-controls:not([hidden])');
      if (controls) {
        event.preventDefault();
        event.stopImmediatePropagation();
        controls.querySelector(event.key==='ArrowLeft'?'button:first-child':'button:last-child').click();
      }
      return;
    }
    if (!active && event.key === 'Escape') {
      event.stopImmediatePropagation();
      toggleExpanded();
      return;
    }
    if (event.key !== 'Tab') return;
    const items = [...panel.querySelectorAll(controls)].filter(el => el.offsetWidth && getComputedStyle(el).visibility !== 'hidden');
    const edge = event.shiftKey ? items[0] : items.at(-1);
    if (document.activeElement === edge || !panel.contains(document.activeElement)) {
      event.preventDefault();
      (event.shiftKey ? items.at(-1) : items[0])?.focus();
    }
  },true);
}

// Expanding keeps the original DOM, caret, scroll positions and unsent drafts.
let expanded;
const expandedLabel=new WeakMap();
const expandButton = '.calendar-fullscreen-btn,.one-button-ai-fullscreen-btn,.expand-widget';
export function toggleExpanded(widget, opener) {
  if (widget?.hasAttribute('data-inline-only')) return;
  if (expanded) {
    const {element,button,hidden} = expanded;
    expanded = null;
    element.classList.remove('fullscreen');
    element.dispatchEvent(new Event('dashboard-expansion'));
    if (element.dataset.launcherOverlay) element.classList.add('launcher-collapsed');
    element.removeAttribute('aria-modal');
    element.removeAttribute('role');
    if (expandedLabel.has(element)) {
      const label=expandedLabel.get(element);
      if (label===null) element.removeAttribute('aria-label'); else element.setAttribute('aria-label',label);
      expandedLabel.delete(element);
    }
    for (const sibling of hidden) sibling.inert = false;
    const control = element.querySelector(expandButton);
    control?.setAttribute('aria-label','Expand');
    control?.setAttribute('title','Expand');
    control?.querySelector('i')?.classList.replace('uil-compress-arrows','uil-expand-arrows-alt');
    document.body.classList.remove('ai-chat-fullscreen');
    button?.removeAttribute('aria-expanded');
    if (button?.hasAttribute('aria-pressed')) button.setAttribute('aria-pressed','false');
    if (!widget || widget === element) {
      const visible=el=>el?.offsetWidth;
      const restore=[button,element.querySelector('.mini-widget-open'),control].find(visible);
      restore?.focus({preventScroll:true});
      return;
    }
  }
  if (!widget || document.body.classList.contains('one-button-edit')) return;
  const hidden = [...document.querySelectorAll('.launcher-header,#apps > *,#info-section')].filter(el=>el!==widget&&!el.inert);
  expanded = {element:widget,button:opener,hidden};
  widget.classList.remove('launcher-collapsed');
  widget.classList.add('fullscreen');
  widget.dispatchEvent(new Event('dashboard-expansion'));
  expandedLabel.set(widget,widget.getAttribute('aria-label'));
  widget.setAttribute('role','dialog');
  widget.setAttribute('aria-modal','true');
  widget.setAttribute('aria-label',({ai:'AI chat',calendar:'Calendar',notes:'Notes',todo:'To-do',image:'Photo album'})[widget.dataset.widgetType] || 'Widget');
  const control = widget.querySelector(expandButton);
  control?.setAttribute('aria-label','Close expanded view');
  control?.setAttribute('title','Close expanded view (Esc)');
  control?.querySelector('i')?.classList.replace('uil-expand-arrows-alt','uil-compress-arrows');
  opener?.setAttribute('aria-expanded','true');
  if (opener?.hasAttribute('aria-pressed')) opener.setAttribute('aria-pressed','true');
  document.body.classList.add('ai-chat-fullscreen');
  for (const sibling of hidden) sibling.inert = true;
  const focus = widget.querySelector('.one-button-ai-input:not(:disabled),.one-button-notes-editor,.one-button-todo-input');
  (focus || control)?.focus({preventScroll:true});
}

export function editText(title,value,submit) {
  const dialog = document.createElement('dialog');
  dialog.className='dashboard-dialog';
  dialog.setAttribute('aria-label',title);
  dialog.innerHTML = `<form>
    <div class="dialog-heading"><h2></h2><button data-dismiss type="button" aria-label="Close"><i class="uil uil-times"></i></button></div>
    <input class="settings-input" autofocus required>
    <div class="dialog-actions"><button data-dismiss type="button">Cancel</button><button class="primary">Save</button></div>
  </form>`;
  document.body.append(dialog);
  dialog.querySelector('h2').textContent = title;
  const input = dialog.querySelector('input');
  input.value = value;
  input.setAttribute('aria-label',title);
  input.oninput = ()=>input.setCustomValidity(input.value.trim()?'':'Enter some text.');
  dialog.querySelector('form').onsubmit = event=>{
    event.preventDefault();
    dialog.close();
    submit(input.value.trim());
  };
  dialog.onclose=()=>dialog.remove();
  dialog.showModal();
  input.select();
}

let confirmationId=0;
export function confirmAction(title,detail,action,{danger=false,download}={}) {
  return new Promise(resolve=>{
    const dialog=document.createElement('dialog');
    dialog.className='dashboard-dialog confirm-action';
    const id='confirmation-'+(++confirmationId);
    dialog.setAttribute('aria-labelledby',id);
    dialog.setAttribute('aria-describedby',id+'-details');
    dialog.innerHTML=`<form method="dialog">
      <div class="dialog-heading">
        <h2></h2>
        <button data-dismiss type="button" aria-label="Close"><i class="uil uil-times"></i></button>
      </div>
      <p></p>
      <div class="dialog-actions">
        <button data-dismiss type="button" autofocus>Cancel</button>
        <button class="primary" value="accepted"></button>
      </div></form>`;
    const heading=dialog.querySelector('h2');
    heading.id=id;
    heading.textContent=title;
    const text=dialog.querySelector('p');
    text.id=id+'-details';
    text.textContent=detail;
    const button=dialog.querySelector('.primary');
    button.textContent=action;
    if (danger) button.classList.add('danger');
    if (download) {
      const link=document.createElement('button');
      link.type='button';
      link.className='keep-copy';
      link.innerHTML='<i class="uil uil-download"></i> Download current copy';
      link.onclick=download;
      text.after(link);
    }
    dialog.onclose=()=>{
      dialog.remove();
      resolve(dialog.returnValue==='accepted');
    };
    document.body.append(dialog);
    dialog.showModal();
  });
}
