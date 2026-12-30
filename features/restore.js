import {pictureSources} from './pictures.js';

// The same inventory is used for local files and Drive. A newly opened
// Notes or AI card contains a blank record, which is not user content.
export function describeBackup(data,list,bytes) {
  const modes=data.modes;
  const source=(data.globalSettings?.dashboardMode==='classic' && modes?.classic)
    || modes?.widgets || modes?.classic || data;
  const sources=(!data.workspace && data.pages?.pages?.length)
    ? data.pages.pages.map(page=>page.state).filter(Boolean) : [source];
  const entries=sources.flatMap(section=>Object.entries(section.widgetSettings || {}));
  list.replaceChildren();
  function row(label,value) {
    const term=document.createElement('dt');
    const amount=document.createElement('dd');
    term.textContent=label;
    amount.textContent=String(value);
    list.append(term,amount);
  }
  if (data.workspace?.pages || data.pages?.pages) row('Pages',data.workspace?.pages.length || data.pages.pages.length);
  if (data.workspace?.layouts?.length) row('Saved layouts',data.workspace.layouts.length);
  if (sources.some(item=>item.apps||item.sites)) row('Shortcuts',sources.reduce((n,item)=>n+(item.apps?.length||0)+(item.sites?.length||0),0));
  if (sources.some(item=>item.widgetLayout)) row('Widgets',sources.reduce((n,item)=>n+Object.keys(item.widgetLayout||{}).filter(id=>id.startsWith('widget-')).length,0));
  let notes=0,tasks=0,photos=0,chats=data.chatHistory?.length || 0;
  for (const [id,prefs] of entries) {
    if (id.startsWith('widget-notes')) {
      const saved=prefs.notes?.length ? prefs.notes : [prefs];
      notes+=saved.filter(n=>n.titleMode==='custom' || String(n.text||'').trim() || String(n.html||'').replace(/<[^>]*>/g,'').trim()).length;
    }
    if (id.startsWith('widget-todo')) tasks+=prefs.items?.length || 0;
    if (id.startsWith('widget-image')) photos+=pictureSources(prefs).length;
    if (id.startsWith('widget-ai')) chats+=prefs.conversations?.length
      ? prefs.conversations.filter(item=>item.messages?.length || item.titleMode==='custom').length
      : prefs.chatHistory?.length ? 1 : 0;
  }
  if (sources.some(item=>item.widgetSettings)) {
    row('Notes',notes);
    row('Tasks',tasks);
  }
  if (photos) row('Photos',photos);
  if (source.settings?.calendarEvents) row('Local events',source.settings.calendarEvents.length);
  if (data.designs) row('Saved designs',data.designs.length);
  if (chats) row('Saved chats',chats);
  if (!list.children.length) row('Settings','Included');
  if (bytes) row('File size',bytes>=1e6 ? (bytes/1e6).toFixed(2)+' MB' : Math.ceil(bytes/1000)+' KB');
}

// A local restore is an explicit replacement. Show the scope before writing,
// and leave the existing dashboard available to download until the last click.
export function reviewBackup(data,fileName,{download,restore}) {
  const dialog=document.createElement('dialog');
  dialog.id='restore-backup';
  dialog.className='dashboard-dialog';
  dialog.setAttribute('aria-labelledby','restore-title');
  dialog.innerHTML=`<form>
    <div class="dialog-heading"><h2 id="restore-title">Restore dashboard?</h2>
      <button type="button" data-dismiss aria-label="Close"><i class="uil uil-times"></i></button></div>
    <div class="restore-source"><strong></strong><small></small></div>
    <dl></dl>
    <p>Restoring replaces the items included in this file. Only open a backup you trust. Your sign-in and API key stay on this device.</p>
    <button class="keep-copy" type="button"><i class="uil uil-download"></i> Download current copy</button>
    <p class="form-error" role="alert"></p>
    <div class="dialog-actions">
      <button type="button" data-dismiss autofocus>Cancel</button>
      <button class="primary">Restore</button>
    </div></form>`;
  dialog.querySelector('.restore-source strong').textContent=fileName;
  const date=new Date(Number(data.timestamp));
  const when=Number.isFinite(date.getTime())&&date.getTime()>0?date.toLocaleString():'Date unavailable';
  dialog.querySelector('.restore-source small').textContent=when;
  describeBackup(data,dialog.querySelector('dl'));
  dialog.querySelector('.keep-copy').onclick=download;
  let accepted=false;
  dialog.querySelector('form').onsubmit=event=>{
    event.preventDefault();
    const button=dialog.querySelector('.primary');
    button.disabled=true;
    try {
      restore(data);
      accepted=true;
      dialog.close();
    } catch (error) {
      button.disabled=false;
      dialog.querySelector('.form-error').textContent=error?.name==='QuotaExceededError'?
        'This backup does not fit in browser storage. Your existing dashboard is unchanged.':
        'Restore failed. Your existing dashboard is unchanged.';
    }
  };
  document.body.append(dialog);
  return new Promise(resolve=>{
    dialog.onclose=()=>{
      dialog.remove();
      resolve(accepted);
    };
    dialog.showModal();
  });
}
