import { toggleExpanded } from './dialogs.js';

// Search the names of the user's tools. Their notes, chats and task text aren't
// read for suggestions, and launching an action requires an explicit selection.
const aliases={
  todo:['task','tasks','to do','todo'], notes:['note','notes'], analog:['clock'],
  timer:['stopwatch'], countdown:['timer','countdown'], image:['photo','album'],
  calendar:['schedule','events'], weather:['forecast'], ai:['chat','gemini'],
};
const match=(text,query)=>text.toLowerCase().startsWith(query);

export function findTools(editor,query,input) {
  if (query.length<2) return [];
  const tools=[];
  const present=new Set();
  const workspace=editor.launcher?.workspace;
  for (const page of workspace?.data?.pages||[]) {
    if (page.id!==workspace.page && match(page.name,query))
      tools.push({name:page.name,detail:'Page',icon:'uil-layers',run:()=>workspace.go(page.id)});
  }
  for (const widget of document.querySelectorAll('#apps .one-button-widget[data-id]')) {
    const {id,widgetType:type,launcherOverlay}=widget.dataset;
    if ((workspace && !workspace.owns(id)) || type==='search' || launcherOverlay || widget.classList.contains('server-locked')) continue;
    present.add(type);
    const name=editor.getWidgetLabel(id,type);
    if (!match(name,query) && !(aliases[type]||[]).some(word=>match(word,query))) continue;
    const detail=type==='weather'?({hourly:'Hourly forecast',forecast:'Week ahead'}[editor.widgetSettingsById[id]?.view]||'Widget'):'Widget';
    tools.push({name,detail,icon:'uil-panels-top-left',run:()=>{
      if (['notes','todo','calendar','ai'].includes(type) ||
          type==='image' && widget.querySelector('.picture-expand:not([hidden])')) {
        toggleExpanded(widget,input);
      } else if (type==='weather') {workspace?.jumpToTile(widget);widget.click();}
      else editor.launcher.reveal(widget);
    }});
  }

  const add=(name,terms,selector,icon)=>{
    if (match(name,query) || terms.some(word=>match(word,query))) {
      const control=input?.closest('.one-button-search-widget')?.querySelector(selector)||document.querySelector(selector);
      if (control) tools.push({name,detail:'Dashboard',icon,run:()=>control.click()});
    }
  };
  if (!present.has('calendar')) add('Calendar',aliases.calendar,'.classic-calendar-launcher','uil-calendar-alt');
  if (!present.has('ai')) add('AI chat',aliases.ai,'.classic-ai-launcher','uil-robot');
  add('Settings',['preferences'],'#settings-icon','uil-cog');
  add('Wallpaper',['background','wallpapers'],'#wallpaper-btn','uil-image');
  add('Account and backup',['drive','backup','restore'],'#user-profile-pic','uil-user');
  add('Add shortcut',['new shortcut','add app'],'#edit-shortcut','uil-plus');
  add('Add widget',['new widget'],'#single-button-add-btn','uil-plus');
  add('Pages',['designs','layouts'],'#manage-pages','uil-layers');
  return tools;
}

// The provider serves JSONP. Run it in an opaque, scripts-only frame with
// no access to the dashboard's origin, storage or DOM. Accept plain text from
// this frame alone and remove it as soon as the search changes or is dismissed.
// Avoid submitting addresses, paths, email addresses or numeric fragments.
export function suggestible(query) {
  return !!query && query.length<=160 && !/[@\\/:?#]|(?:^|\s)[^\s.]+\.[^\s]*|^(?:localhost\b|\[|[\d.]+$)/i.test(query);
}
export function lookupWebSuggestions(query,signal) {
  if (signal.aborted || !suggestible(query)) return Promise.resolve([]);
  return new Promise(resolve=>{
    const frame=document.createElement('iframe');
    frame.hidden=true;
    frame.title='Web suggestions';
    frame.setAttribute('sandbox','allow-scripts');
    frame.referrerPolicy='no-referrer';
    const finish=items=>{
      clearTimeout(timer);
      signal.removeEventListener('abort',abort);
      window.removeEventListener('message',receive);
      frame.remove();
      resolve(Array.isArray(items) ? items.filter(item=>typeof item==='string' && item.trim()).slice(0,5) : []);
    };
    const receive=event=>{
      if (event.source===frame.contentWindow && event.origin==='null' && event.data?.type==='suggestions') finish(event.data.items);
    };
    const abort=()=>finish([]);
    const timer=setTimeout(abort,5000);
    signal.addEventListener('abort',abort,{once:true});
    window.addEventListener('message',receive);
    const term=new URLSearchParams({q:query}).toString();
    frame.srcdoc=`<!doctype html><meta charset="utf-8"><meta name="referrer" content="no-referrer">
      <script>function suggest(data){parent.postMessage({type:'suggestions',items:data&&data[1]},'*')}</script>
      <script src="https://suggestqueries.google.com/complete/search?client=firefox&amp;${term}&amp;callback=suggest" onerror="suggest(null)"></script>`;
    document.body.append(frame);
  });
}
