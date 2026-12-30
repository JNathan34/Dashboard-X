import {notify} from './dialogs.js';

// A native dialog gives the same history space to a small card and an expanded
// editor. Only render a history list while it is being browsed.
export function historyPanel(type) {
  const note=type==='notes';
  const label=note?'Notes':'Chats';
  const prefix='one-button-'+type;
  return `<dialog class="dashboard-dialog history-browser ${prefix}-history-panel" aria-label="${label} history">
    <div class="dialog-heading">
      <h2>${label}</h2>
      <button type="button" class="${prefix}-history-close" aria-label="Close history"><i class="uil uil-times"></i></button>
    </div>
    <input type="search" class="settings-input history-search" placeholder="Search ${label.toLowerCase()}" aria-label="Search ${label.toLowerCase()}" autocomplete="off">
    <div class="history-results ${prefix}-history-list"></div>
    <div class="history-footer">
      <small role="status"></small>
      <button type="button" class="${prefix}-clear-history-btn history-clear"><i class="uil uil-trash-alt"></i> Clear all ${label.toLowerCase()}</button>
    </div>
  </dialog>`;
}

function updateList(dialog,state) {
  const list=dialog.querySelector('.history-results');
  const notes=!!state.notes;
  const prefix=notes?'one-button-notes-history-':'one-button-ai-history-';
  const active=notes?state.activeNoteId:state.activeConversationId;
  const items=notes?state.notes:state.conversations;
  const query=dialog.querySelector('.history-search').value.toLowerCase().trim();
  const current=list.contains(document.activeElement) ? document.activeElement : null;
  const selected=current?.closest('.history-row')?.dataset.id;
  const match=text=>String(text || '').toLowerCase().includes(query);
  const visible=items.filter(item=>!query || match(item.title) ||
    (notes?match(item.text):item.messages.some(message=>match(message.content))));
  visible.sort((a,b)=>Date.parse(b.updatedAt)-Date.parse(a.updatedAt));
  const fmt=new Intl.DateTimeFormat(undefined,{year:'numeric',month:'short',day:'numeric',hour:'2-digit',minute:'2-digit'});
  const frag=document.createDocumentFragment();
  let next;
  for (const item of visible) {
    const row=document.createElement('div');
    row.className='history-row '+prefix+'item'+(item.id===active?' is-active':'');
    row.dataset.id=item.id;
    row.innerHTML=`<button type="button" class="history-select ${prefix}select">
      <strong class="${prefix}title"></strong><span></span><small class="${prefix}meta"></small>
      </button><button type="button" class="history-rename ${prefix}rename"><i class="uil uil-pen"></i></button>
      <button type="button" class="history-delete ${prefix}delete"><i class="uil uil-trash-alt"></i></button>`;
    const [pick,rename,remove]=row.children;
    const base=notes?'note':'conversation';
    pick.dataset[base+'Id']=rename.dataset[base+'RenameId']=remove.dataset[base+'DeleteId']=item.id;
    if (item.id===active) pick.setAttribute('aria-current','true');
    const title=item.title || (notes?'Untitled note':'New chat');
    pick.querySelector('strong').textContent=title;
    const body=notes?item.text:item.messages.find(message=>query && match(message.content))?.content || item.messages.at(-1)?.content;
    const preview=pick.querySelector('span');
    const content=String(body || '').trim().replace(/\s+/g,' ');
    const found=content.toLowerCase().indexOf(query);
    preview.textContent=found>35 ? '…'+content.slice(found-22,found+140) : content.slice(0,150);
    if (!content || content===title) preview.remove();
    const stamp=new Date(item.updatedAt);
    pick.querySelector('small').textContent=Number.isFinite(+stamp)?fmt.format(stamp):'';
    rename.setAttribute('aria-label','Rename '+title);
    remove.setAttribute('aria-label','Delete '+title);
    rename.title='Rename';
    remove.title='Delete';
    if (item.id===selected) next=[...row.children].find(btn=>btn.className===current.className);
    frag.append(row);
  }
  if (!visible.length) {
    const empty=document.createElement('p');
    empty.textContent=notes?'No matching notes.':'No matching chats.';
    frag.append(empty);
  }
  list.replaceChildren(frag);
  dialog.querySelector('.history-footer small').textContent=query?visible.length+' of '+items.length:items.length+(notes?(items.length===1?' note':' notes'):(items.length===1?' chat':' chats'));
  if (current) (next||dialog.querySelector('.history-search')).focus({preventScroll:true});
}

export function historyView(widget,type,open,getState) {
  const dialog=widget?.querySelector('.history-browser');
  if (!dialog) return;
  const key=type+'HistoryOpen';
  const toggle=widget.querySelector('.one-button-'+type+'-history-btn');
  const search=dialog.querySelector('.history-search');
  const clear=()=>{
    search.oninput=search.onkeydown=null;
    search.value='';
    dialog.onclose=null;
    widget.dataset[key]='false';
    toggle?.setAttribute('aria-expanded','false');
    dialog.querySelector('.history-results').replaceChildren();
    dialog.querySelector('.history-undo')?.remove();
  };
  if (!open) {
    if (dialog.open) {dialog.close();clear();}
    return;
  }
  if (!dialog.open) {
    widget.dataset[key]='true';
    toggle?.setAttribute('aria-expanded','true');
    search.value='';
    dialog.onclose=()=>{if (!dialog.open) clear();};
    dialog.showModal();
    const focus=matchMedia('(pointer:coarse)').matches?dialog.querySelector('.dialog-heading button'):search;
    focus.focus({preventScroll:true});
    dialog.querySelector('.history-results').scrollTop=0;
  }
  const state=getState();
  search.oninput=()=>{updateList(dialog,state);dialog.querySelector('.history-results').scrollTop=0;};
  search.onkeydown=event=>{
    if (event.isComposing) return;
    if (event.key==='Enter') {
      // Closing the picker can return focus to the editor before keyup.
      // Consume Enter so the browser does not insert a new paragraph there.
      event.preventDefault();
      dialog.querySelector('.history-select')?.click();
    }
    if (event.key==='ArrowDown') {event.preventDefault();dialog.querySelector('.history-select')?.focus();}
  };
  updateList(dialog,state);
}

export function offerUndo(widget,message,restore) {
  const dialog=widget?.querySelector('.history-browser[open]');
  if (!dialog) return notify(message,'Undo',restore);
  dialog.querySelector('.history-undo')?.remove();
  const row=document.createElement('div');
  row.className='history-undo';
  row.setAttribute('role','status');
  row.textContent=message;
  const undo=document.createElement('button');
  undo.type='button';
  undo.textContent='Undo';
  undo.onclick=()=>{row.remove();restore();};
  row.append(undo);
  dialog.querySelector('.history-footer').before(row);
  setTimeout(()=>row.remove(),8000);
}
