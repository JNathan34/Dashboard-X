import {pagesKey} from './workspace-data.js';
import {notify} from './shared.js';

function webAddress(value) {
  try {
    const url=new URL(value);
    if (/^https?:$/.test(url.protocol) && url.hostname && !url.username && !url.password) return url;
  } catch {}
}

// Parse the browser's bookmark export in an inert template. Never mount imported
// markup or copy any icon, script, event attribute or private browser metadata.
function readBookmarks(html,apps,groupName) {
  const doc=document.createElement('template');
  doc.innerHTML=html;
  const seen=new Set(apps.map(app=>webAddress(app.url)?.href));
  const links=[];
  let invalid=0,duplicates=0;
  for (const element of doc.content.querySelectorAll('a[href]')) {
    const url=webAddress(element.getAttribute('href'));
    if (!url) { invalid++; continue; }
    if (seen.has(url.href)) { duplicates++; continue; }
    seen.add(url.href);
    const folder=element.closest('dl')?.previousElementSibling;
    const group=folder?.matches('h3')?groupName(folder.textContent):'';
    const name=element.textContent.trim().replace(/\s+/g,' ') || url.hostname.replace(/^www\./,'');
    links.push({name,url:url.href,group,selected:true});
  }
  return {links,invalid,duplicates};
}

function exportBookmarks(apps,groupName) {
  const escape=value=>String(value).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
  const folders=new Map();
  for (const app of apps) {
    const url=webAddress(app.url);
    if (!url) continue;
    const group=groupName(app.group);
    if (!folders.has(group)) folders.set(group,[]);
    folders.get(group).push('    <DT><A HREF="'+escape(url.href)+'">'+escape(app.name)+'</A>');
  }
  if (!folders.size) return notify('There are no web shortcuts to export.');
  const lines=['<!DOCTYPE NETSCAPE-Bookmark-file-1>',
    '<META HTTP-EQUIV="Content-Type" CONTENT="text/html; charset=UTF-8">',
    '<TITLE>Dashboard X bookmarks</TITLE>','<H1>Dashboard X bookmarks</H1>','<DL><p>'];
  for (const [group,entries] of folders) {
    if (group) lines.push('<DT><H3>'+escape(group)+'</H3>','<DL><p>');
    lines.push(...entries);
    if (group) lines.push('</DL><p>');
  }
  lines.push('</DL><p>');
  const link=document.createElement('a');
  link.href=URL.createObjectURL(new Blob([lines.join('\n')],{type:'text/html;charset=UTF-8'}));
  link.download='Dashboard-X-bookmarks.html';
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(()=>URL.revokeObjectURL(link.href),30000);
}

// Commit the shortcuts and their slots together only when the entire selection fits.
function appendLinks(runtime,links) {
  const editor=runtime.OneButtonEditor;
  const layout={...editor.layoutById};
  const apps=[...runtime.APPS];
  const space=editor.launcher.workspace;
  const assigned={...space.data.assigned};
  const seen=new Set(apps.filter(app=>space.owns(app.id)).map(app=>webAddress(app.url)?.href));
  const used=new Set([...apps.map(app=>app.id),...Object.keys(layout),...Object.keys(editor.widgetSettingsById)]);
  const boxes=Object.values(layout);
  const y=editor.placeBelow(2,1.25,layout).y;
  const width=boxes.reduce((right,box)=>Math.max(right,box.x+editor.unitsToPixels(box.w)),0);
  const stride=editor.snapStridePx;
  const columns=Math.max(1,Math.floor((width+editor.snapGapPx)/(stride*2)));
  const batch=Date.now().toString(36);
  let count=0;
  for (const {name,url,group,selected} of links) {
    if (!selected || seen.has(url)) continue;
    seen.add(url);
    let id='app-bookmark-'+batch+'-'+count;
    while (used.has(id)) id+='-1';
    used.add(id);
    if (space.page!=='home') assigned[id]=space.page;
    apps.push({id,name,url,icon:'initials',...(group?{group}:{})});
    layout[id]={x:(count%columns)*stride*2,y:y+Math.floor(count/columns)*stride*1.25,w:2,h:1.25};
    count++;
  }
  if (!count) return 0;
  const placement=space.planAdd('app',count);
  if (!placement) return -1;
  const view={...space.view};
  space.install(placement,apps.slice(-count).map(app=>app.id),view);
  const ok=runtime.dashboardStore.commit({
    [runtime.STORAGE_KEYS.MODE_APPS.widgets]:apps,
    [pagesKey]:{...space.data,assigned,views:{...space.data.views,[space.page]:view}},
    [runtime.ONE_BUTTON_LAYOUT_KEY]:layout
  },{tentative:true});
  if (!ok) return 0;
  space.data.assigned=assigned;
  space.data.views[space.page]=view;
  space.clearHistory();
  runtime.APPS.splice(0,runtime.APPS.length,...apps);
  editor.layoutById=layout;
  runtime.generateApps();
  return count;
}

function reviewBookmarks(runtime,fileName,{links,invalid,duplicates},close) {
  const dialog=document.createElement('dialog');
  dialog.id='bookmark-review';
  dialog.className='dashboard-dialog';
  dialog.setAttribute('aria-labelledby','bookmark-title');
  dialog.innerHTML=`<form>
    <div class="dialog-heading"><h2 id="bookmark-title">Import bookmarks</h2>
      <button type="button" data-dismiss aria-label="Close"><i class="uil uil-times"></i></button></div>
    <div class="bookmark-source"><strong></strong><small></small></div>
    <input type="search" class="settings-input" aria-label="Find bookmarks" placeholder="Filter by name, site or folder" autocomplete="off">
    <label class="bookmark-all"><input type="checkbox"><span>Select all matches</span><small role="status"></small></label>
    <div class="bookmark-list"></div>
    <small>Selected websites will be added to Apps. Each folder becomes a group. Your existing shortcuts stay in place.</small>
    <p class="form-error" role="alert"></p>
    <div class="dialog-actions"><button type="button" data-dismiss autofocus>Cancel</button>
      <button type="submit" class="primary">Import</button></div>
  </form>`;
  const form=dialog.querySelector('form');
  const list=form.querySelector('.bookmark-list');
  const filter=form.querySelector('input[type=search]');
  const selectAll=form.querySelector('.bookmark-all input');
  const submit=form.querySelector('.primary');
  const amount=form.querySelector('[role=status]');
  const message=form.querySelector('.form-error');
  form.querySelector('.bookmark-source strong').textContent=fileName;
  form.querySelector('.bookmark-source small').textContent=[links.length+' available',
    duplicates?duplicates+' already listed':'',invalid?invalid+' unsupported':''].filter(Boolean).join(' · ');
  let matches=links;
  let limit=80;
  function status() {
    const total=links.filter(link=>link.selected).length;
    const checked=matches.filter(link=>link.selected).length;
    selectAll.disabled=!matches.length;
    selectAll.indeterminate=checked>0 && checked<matches.length;
    selectAll.checked=!!checked && checked===matches.length;
    amount.textContent=total+' selected';
    submit.disabled=!total;
    message.textContent='';
  }
  function render() {
    list.replaceChildren();
    for (const link of matches.slice(0,limit)) {
      const item=document.createElement('label');
      item.innerHTML='<input type="checkbox"><span><strong></strong><small></small></span>';
      item.querySelector('strong').textContent=link.name;
      item.querySelector('small').textContent=(link.group?link.group+' · ':'')+link.url;
      item.title=link.url;
      const check=item.querySelector('input');
      check.checked=link.selected;
      check.onchange=()=>{link.selected=check.checked;status();};
      list.append(item);
    }
    if (matches.length>limit) {
      const more=document.createElement('button');
      more.type='button';
      more.textContent='Show more';
      more.onclick=()=>{
        const position=limit;
        limit+=80;
        render();
        list.children[position]?.querySelector('input')?.focus();
      };
      list.append(more);
    }
    if (!matches.length) list.textContent=links.length?'No matching bookmarks.':'No new websites found. Choose a browser bookmarks HTML file.';
    status();
  }
  filter.oninput=()=>{
    const query=filter.value.toLowerCase().trim();
    matches=links.filter(link=>[link.name,link.group,link.url].join(' ').toLowerCase().includes(query));
    limit=80;
    list.scrollTop=0;
    render();
  };
  filter.onkeydown=event=>{if (event.key==='Enter') event.preventDefault();};
  selectAll.onchange=()=>{
    for (const link of matches) link.selected=selectAll.checked;
    render();
  };
  form.onsubmit=event=>{
    event.preventDefault();
    const count=appendLinks(runtime,links);
    if (count<0) {
      message.textContent='Not enough room on this page. Select fewer bookmarks.';
      return;
    }
    if (!count) {
      message.textContent='Could not add bookmarks. Check available storage and changes in other tabs.';
      return;
    }
    dialog.close();
    close();
    runtime.OneButtonEditor.launcher.workspace.refresh();
    notify('Added '+count+(count===1?' shortcut':' shortcuts'));
  };
  dialog.onclose=()=>dialog.remove();
  render();
  document.body.append(dialog);
  dialog.showModal();
}

export function setupBookmarks(runtime,close) {
  const input=document.getElementById('bookmark-input');
  const choose=document.getElementById('import-bookmarks');
  document.getElementById('export-bookmarks').onclick=()=>exportBookmarks(runtime.APPS.filter(app=>runtime.OneButtonEditor.launcher.workspace.owns(app.id)),runtime.groupName);
  choose.onclick=()=>input.click();
  input.onchange=async()=>{
    const file=input.files[0];
    input.value='';
    if (!file) return;
    choose.disabled=true;
    try {
      const parsed=readBookmarks(await file.text(),runtime.APPS.filter(app=>runtime.OneButtonEditor.launcher.workspace.owns(app.id)),runtime.groupName);
      if (runtime.settingsPanel.classList.contains('open')) reviewBookmarks(runtime,file.name,parsed,close);
    } catch {notify('Could not open this file. Choose your browser’s bookmarks HTML export.');}
    finally {choose.disabled=false;}
  };
}
