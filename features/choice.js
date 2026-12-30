// Keep the native select as the data source and as a fallback on browsers
// without popovers. The list belongs to the same panel as its trigger.
export function glassChoice(select,title) {
  if (!HTMLElement.prototype.showPopover) return ()=>{};
  const label=select.parentElement;
  const trigger=document.createElement('button');
  trigger.type='button';
  trigger.className='glass-choice';
  trigger.id=select.id+'-choice';
  trigger.setAttribute('aria-haspopup','listbox');
  trigger.setAttribute('aria-expanded','false');
  trigger.setAttribute('aria-controls',select.id+'-list');
  const caption=document.createElement('span');
  const arrow=document.createElement('i');
  arrow.className='uil uil-angle-down';
  arrow.setAttribute('aria-hidden','true');
  trigger.append(caption,arrow);
  const list=document.createElement('div');
  list.id=select.id+'-list';
  list.className='glass-options';
  list.popover='auto';
  list.tabIndex=-1;
  list.setAttribute('role','listbox');
  list.setAttribute('aria-label',title);
  select.hidden=true;
  select.after(trigger,list);
  if (label.tagName==='LABEL') label.htmlFor=trigger.id;
  const sync=()=>{
    trigger.disabled=select.disabled;
    caption.textContent=select.selectedOptions[0]?.textContent||'Choose';
    trigger.setAttribute('aria-label',title+', '+caption.textContent);
    trigger.title=caption.textContent;
  };
  let current=-1,query='',lastKey=0;
  function move(index) {
    if (!list.children.length) return;
    const old=list.children[current];
    if (old) old.classList.remove('focused');
    current=Math.max(0,Math.min(index,list.children.length-1));
    const item=list.children[current];
    list.setAttribute('aria-activedescendant',item.id);
    item.classList.add('focused');
    item.scrollIntoView({block:'nearest'});
  }
  function commit(index) {
    if (!select.options[index] || select.options[index].disabled) return;
    list.hidePopover();
    trigger.focus({preventScroll:true});
    select.selectedIndex=index;
    select.dispatchEvent(new Event('change',{bubbles:true}));
    sync();
  }
  function open() {
    if (list.matches(':popover-open')) return list.hidePopover();
    const options=document.createDocumentFragment();
    Array.from(select.options,(option,i)=>{
      const row=document.createElement('div');
      row.id=list.id+'-'+i;
      row.textContent=option.textContent;
      row.setAttribute('role','option');
      row.setAttribute('aria-selected',String(option.selected));
      row.onclick=()=>commit(i);
      options.append(row);
    });
    list.replaceChildren(options);
    const rect=trigger.getBoundingClientRect();
    const below=innerHeight-rect.bottom,above=rect.top;
    const up=below<245 && above>below;
    const width=Math.min(innerWidth-24,Math.max(212,rect.width));
    Object.assign(list.style,{width:width+'px',maxHeight:Math.min(325,Math.max(92,(up?above:below)-20))+'px',
      top:up?'auto':rect.bottom+6+'px',bottom:up?innerHeight-rect.top+6+'px':'auto',
      left:Math.min(rect.x,innerWidth-width-12)+'px'});
    list.showPopover();
    trigger.setAttribute('aria-expanded','true');
    list.focus({preventScroll:true});
    move(select.selectedIndex);
  }
  list.addEventListener('toggle',event=>trigger.setAttribute('aria-expanded',String(event.newState==='open')));
  const close=()=>{if (list.matches(':popover-open')) list.hidePopover();};
  window.addEventListener('resize',close);
  select.closest('.settings-sections')?.addEventListener('scroll',close,{passive:true});
  trigger.onclick=open;
  trigger.onkeydown=event=>{
    if (event.key==='ArrowDown'||event.key==='ArrowUp') {event.preventDefault();open();}
  };
  list.onclick=e=>e.preventDefault();
  list.onkeydown=e=>{
    const key=e.key;
    if (key==='Tab') {close();trigger.focus({preventScroll:true});return;}
    if (e.ctrlKey||e.altKey||e.metaKey) return;
    e.stopPropagation();
    e.preventDefault();
    if (key==='Escape') {close();trigger.focus({preventScroll:true});}
    else if (key===' '||key==='Enter') commit(current);
    else if (key==='Home') move(0);
    else if (key==='End') move(list.children.length-1);
    else if (key==='ArrowUp'||key==='ArrowDown') move(current+(key==='ArrowDown'?1:-1));
    else if (key.length===1) {
      const now=performance.now();
      query=(now-lastKey>700?'':query)+key.toLowerCase();
      lastKey=now;
      const index=Array.from(select.options).findIndex(option=>option.text.toLowerCase().startsWith(query));
      if (index>=0) move(index);
    }
  };
  sync();
  return sync;
}
