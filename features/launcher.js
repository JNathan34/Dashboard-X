import {createWorkspace} from './workspace.js';
import {gridNeighbour} from './grid.js';
import {createGroups,groupName} from './groups.js';
import {catalog,compactLogos,localIcon,galleryArtwork} from './shared.js';
import { setupDialogs, notify } from './dialogs.js';

const byId = id => document.getElementById(id);
const hero = el => ['widget-time', 'widget-search'].includes(el.dataset.id);
const isApp = el => el.dataset.widgetType === 'app';
const hostOf = url => {
  try { return new URL(url).hostname.replace(/^www\./,''); } catch { return ''; }
};
const services = new Map(catalog.flatMap(item=>[hostOf(item.url),...(item.also || [])].map(host=>[host,item])));
export function matchesCatalog(app) {
  const host=hostOf(app.url), service=services.get(host);
  return service && [host,service.name.toLowerCase()].includes(String(app.name).trim().toLowerCase());
}
const brands = {
  facebook: '<b>facebook</b>',
  plex: '<b>ple<span>x</span></b>',
  amazon: '<b>amazon</b><svg viewBox="0 0 110 18"><path fill="#ffad31" d="M2 0 Q47 19 94 2 Q99 0 97 4 Q57 30 2 3 Q-1 1 2 0 M86 1 Q100 -3 106 1 Q106 10 99 15 L101 4Z"/></svg>',
  ebay: '<b><span>e</span><span>b</span><span>a</span><span>y</span></b>',
};

function renderMark(el, mark, service, glass=false) {
  el.dataset.brand = service.name.toLowerCase();
  el.classList.toggle('dark-logo-tile',!!service.dark);
  mark.classList.toggle('mark-with-label',!!service.label);
  // Only trusted, bundled catalog entries are used for this markup.
  const logo=glass && compactLogos[el.dataset.brand] || service.logo;
  mark.dataset.glass=String(glass);
  mark.innerHTML = logo ? '<img src="./assets/'+logo+'.svg" alt="">'+(service.label ? '<b>'+service.label+'</b>' : '')
    : brands[service.name.toLowerCase()];
}

export function decorateApp(el, app, settings, websiteIcons) {
  const name = String(app.name || '').trim().toLowerCase();
  el.setAttribute('aria-label', settings.labelText || app.name);
  let mark = el.querySelector('.app-mark');
  const host = hostOf(app.url);
  const service = services.get(host);
  // Verify the exact host and preserve custom icons and labels.
  const show = service && (name === service.name.toLowerCase() || name === host)
    && !websiteIcons && settings.iconSource === 'default' && !settings.labelText
    && /^(?:uil-|initials$|favicon$|website$)/.test(app.icon) && settings.transparency === 0.65 && settings.showBorder
    && settings.labelVisibility === 'global' && settings.labelColorMode === 'global';
  if (!show) {
    mark?.remove();
    delete el.dataset.brand;
    el.classList.remove('dark-logo-tile');
    return;
  }
  const glass=document.body.dataset.view==='home' && document.body.dataset.boardStyle==='glass';
  if (mark && el.dataset.brand === service.name.toLowerCase() && mark.dataset.glass===String(glass)) return;
  if (!mark) {
    mark = document.createElement('span');
    mark.className = 'app-mark';
    mark.setAttribute('aria-hidden','true');
    el.append(mark);
  }
  renderMark(el, mark, service,glass);
}

export function createLauncher({editor, settings, getApps, saveLinks, generateApps, openSettings,
  updateSetting, normalizeDashboardUrl, updateTime, refreshCalendar, dismissSuggestions, getLocation,store,saveAll,exportSettings,onlinePhotos}) {
  const body = document.body;
  const loop = byId('apps-loop');
  const undo = byId('undo-delete');
  const filter = byId('app-filter');
  const groups=createGroups(()=>getApps().filter(app=>workspace.owns(app.id)),filterApps);
  const removals=[];
  const editTools=byId('edit-tools');
  const toggleEdit=byId('single-button-edit-btn');
  const currentTab=()=>byId('user-profile-pic').hidden?byId('settings-icon'):byId('user-profile-pic');
  body.dataset.view='home';
  setupDialogs();
  byId('edit-shortcut').onclick=openShortcut;
  byId('shelf-add').onclick=openShortcut;
  let previousPage;
  function filterApps() {
    if (workspace.view.simple) workspace.refresh();
  }
  function matches(tile) {
    if (!workspace.view.simple || editor.isEditMode || !isApp(tile)) return true;
    const query=filter.value.trim().toLowerCase();
    return groups.matches(tile) && (!query || [tile.getAttribute('aria-label'),tile.dataset.group,tile.hostname].join(' ').toLowerCase().includes(query));
  }
  filter.addEventListener('input',filterApps);
  filter.addEventListener('keydown',event=>{
    if (event.isComposing) return;
    if (event.key==='Enter') firstShortcut()?.click();
    if (event.key==='ArrowDown' && !event.altKey) {
      event.preventDefault();
      ((!filter.value && selectedGroup()) || firstShortcut())?.focus({preventScroll:true});
    }
    if (event.key==='Escape') {
      event.preventDefault();
      if (filter.value) filter.value='';
      else if (groups.filtered) groups.reset();
      else return filter.blur();
      filterApps();
    }
  });
  async function settingsPage(id) {
    await openSettings();
    document.querySelector('[data-settings-target="settings-' + id + '-section"]')?.click();
  }
  byId('user-profile-pic').onclick = () => settingsPage('backup');
  byId('reconnect-server').onclick = () => settingsPage('server');
  byId('wallpaper-btn').onclick = () => settingsPage('background');
  const setup=new URL(location.href);
  const panel=setup.searchParams.get('setup');
  if (['server','account','layouts','designs'].includes(panel)) {
    // A setup link is a one-time shortcut. Reloads and copied page addresses
    // should go straight to the board, preserving the page and any hash.
    setup.searchParams.delete('setup');
    try { history.replaceState(history.state,'',setup); } catch { /* Embedded */ }
    requestAnimationFrame(()=>{
      if (panel==='layouts') workspace.open('manager','layouts');
      else if (panel==='designs') workspace.open('newPage');
      else settingsPage(panel==='account'?'backup':'server');
    });
  }
  const install = byId('install-app');
  window.addEventListener('beforeinstallprompt',event=>{
    event.preventDefault();
    install.hidden = false;
    install.onclick = async ()=>{
      install.hidden = true;
      await event.prompt();
    };
  });
  window.addEventListener('appinstalled',()=>{install.hidden=true;});

  const form = byId('shortcut-form');
  const dialog = byId('shortcut-dialog');
  const error = form.querySelector('.form-error');
  const suggestions = byId('app-suggestions');
  const logos=galleryArtwork(suggestions);
  const more = byId('browse-apps');
  const address = form.elements.address;
  const label = form.elements.label;
  const popularFilter = byId('filter-popular');
  const emptyResult = byId('popular-empty');
  const directoryFilters=byId('directory-filters');
  const category=byId('site-category');
  const status=byId('directory-status');
  const selected=new Map();
  const tray=byId('shortcut-selection'),clear=byId('clear-shortcuts');
  const submit=form.querySelector('.primary');
  const canonical=url=>{try {return new URL(url).href;} catch {return '';}};
  let directory,loading,selection,editing,syncCategory;
  const browsing=()=>more.getAttribute('aria-expanded')==='true';
  function loadDirectory() {
    if (directory||loading) return;
    loading=true;
    import('./site-directory.js').then(data=>{
      directory=data;
      for (const group of data.categories) category.add(new Option(group,group));
      syncCategory=data.glassChoice(category,'App category');
    }).catch(()=>{}).finally(()=>{
      loading=false;
      if (dialog.open && browsing()) renderSuggestions();
    });
  }
  function custom(service,entry) {
    editing=entry?.url;
    selection=service;
    address.value=entry?.url||service?.url||'';
    label.value=entry?.name||service?.name||'';
    form.elements.group.value=entry?.group||groups.value;
    form.querySelector('.shortcut-extra').open=!!entry;
    byId('address-label').textContent=service&&!service.url?'Your '+service.name+' address':'Website';
    address.placeholder=service&&!service.url?'https://server.example.com':'example.com';
    clearError();
    more.setAttribute('aria-expanded','false');
    renderSuggestions();
    address.focus();
  }
  function browse() {
    clearError();
    editing=selection=null;
    more.setAttribute('aria-expanded','true');
    loadDirectory();
    renderSuggestions();
    if (dialog.open) popularFilter.focus();
  }
  const capacity=document.createElement('p');
  capacity.className='form-error';
  capacity.setAttribute('role','alert');
  tray.after(capacity);
  function updateSelection() {
    capacity.textContent='';
    const count=selected.size+(browsing()||editing?0:1);
    submit.disabled=!count;
    submit.textContent=count?'Add '+count+' shortcut'+(count===1?'':'s'):'Add shortcuts';
    clear.hidden=!browsing()||!selected.size;
    tray.hidden=clear.hidden;
    tray.replaceChildren();
    for (const entry of selected.values()) {
      const chip=document.createElement('span');
      const edit=document.createElement('button'),remove=document.createElement('button');
      edit.type=remove.type='button';
      edit.textContent=entry.name;
      edit.title='Edit '+entry.name;
      edit.onclick=()=>custom(entry.service,entry);
      remove.setAttribute('aria-label','Remove '+entry.name+' from selection');
      remove.textContent='×';
      remove.onclick=()=>{
        selected.delete(entry.url);
        updateSelection();
        popularFilter.focus();
      };
      chip.append(edit,remove);
      tray.append(chip);
    }
    const customUrls=new Map();
    for (const entry of selected.values()) {
      if (entry.service && !entry.service.url) customUrls.set(entry.service.id,entry.url);
    }
    for (const btn of suggestions.children) {
      if (btn.dataset.customId) btn.dataset.url=customUrls.get(btn.dataset.customId)||'';
      btn.setAttribute('aria-pressed',String(selected.has(btn.dataset.url)));
    }
  }
  clear.onclick=()=>{selected.clear();updateSelection();popularFilter.focus();};
  function serviceButton(service,present) {
    const btn=document.createElement('button');
    btn.type='button';
    btn.setAttribute('aria-label',service.name);
    btn.title=service.name;
    if (present) {
      btn.dataset.added='true';
      btn.setAttribute('aria-disabled','true');
      btn.title=service.name+' · Already on this page';
      btn.setAttribute('aria-description','Already on this page');
    }
    btn.dataset.url=canonical(service.url);
    if (!service.url) btn.dataset.customId=service.id;
    const mark=document.createElement('span');
    mark.className='app-mark';
    mark.setAttribute('aria-hidden','true');
    if (service.id) {
      mark.classList.add('site-logo');
      const paint=()=>mark.insertAdjacentHTML('afterbegin',localIcon('site-'+service.id));
      logos.show(btn,paint);
      const text=document.createElement('b');
      text.textContent=service.name;
      mark.append(text);
    } else if (['Reddit','YouTube','TikTok','Notion','Slack'].includes(service.name)) {
      renderMark(btn,mark,{...service,label:service.name},true);
    } else renderMark(btn,mark,service);
    btn.append(mark);
    btn.onclick=()=>{
      if (present) return;
      if (!btn.dataset.url) return custom(service);
      const url=btn.dataset.url;
      if (!selected.delete(url)) {
        selected.set(url,{url,name:service.name,service,group:groups.value});
      }
      updateSelection();
      if (selected.has(url)) tray.scrollLeft=tray.scrollWidth;
    };
    btn.tabIndex=-1;
    return btn;
  }
  function renderSuggestions() {
    const expanded=browsing();
    address.disabled=expanded;
    more.textContent=expanded?'+ Custom URL':'Browse all';
    form.classList.toggle('browsing',expanded);
    byId('shortcut-title').textContent=expanded?'Add shortcuts':editing?'Edit shortcut':'Custom shortcut';
    directoryFilters.hidden=!expanded;
    category.disabled=!directory;
    syncCategory?.();
    status.hidden=!expanded||!!directory;
    status.textContent=directory?'':loading?'Loading apps…':'Showing built-in apps. Reconnect for the full collection.';
    logos.reset();
    if (!expanded) {
      suggestions.replaceChildren();
      emptyResult.hidden=true;
      updateSelection();
      return;
    }
    const existing=new Set(getApps().filter(app=>workspace.owns(app.id)).map(app=>canonical(app.url)));
    const query=popularFilter.value.trim().toLowerCase();
    const pool=directory?.groups.get(category.value)||directory?.sites||catalog;
    const matches=pool.filter(item=>
      [item.name,item.alias||'',item.url,...(item.also||[])].some(name=>name.toLowerCase().includes(query)));
    emptyResult.hidden=!!matches.length||!!loading;
    const fragment=document.createDocumentFragment();
    for (const service of matches) fragment.append(serviceButton(service,existing.has(canonical(service.url))));
    suggestions.replaceChildren(fragment);
    suggestions.scrollTop=0;
    if (suggestions.firstElementChild) suggestions.firstElementChild.tabIndex=0;
    updateSelection();
  }
  more.onclick=()=>browsing()?custom():browse();
  category.onchange=popularFilter.oninput=()=>renderSuggestions();
  popularFilter.onkeydown=event=>{
    if (event.isComposing || !['ArrowDown','Enter'].includes(event.key)) return;
    event.preventDefault();
    if (event.key==='Enter') suggestions.firstElementChild?.click();
    else suggestions.firstElementChild?.focus();
  };
  suggestions.onkeydown=event=>{
    const items=[...suggestions.children];
    if (event.altKey || event.ctrlKey || event.metaKey || !items.includes(event.target)) return;
    const target=gridNeighbour(items,event.target,event.key)
      || (event.key==='ArrowUp' && browsing() ? popularFilter : null);
    if (!target) return;
    event.preventDefault();
    if (target!==popularFilter) {
      suggestions.querySelector('[tabindex="0"]')?.setAttribute('tabindex','-1');
      target.tabIndex=0;
    }
    target.focus();
  };
  function clearError() {
    error.textContent = '';
    address.removeAttribute('aria-invalid');
  }
  address.oninput = () => {
    clearError();
    // Some websites share a hostname (for example Google and Flights).
    // Keep explicit choices for private services with a user-supplied URL.
    const url=normalizeDashboardUrl(address.value);
    if (selection?.url && (hostOf(selection.url)!==hostOf(url) ||
        (selection.id && directory.lookup(url)!==selection))) {
      if (label.value===selection.name) label.value='';
      selection=null;
    }
  };
  dialog.addEventListener('close',()=>{
    workspace.cancelAdd();
    selected.clear();
    tray.replaceChildren();
    logos.reset();
    suggestions.replaceChildren();
  });
  function openShortcut() {
    form.reset();
    selected.clear();
    editing=selection=null;
    byId('address-label').textContent='Website';
    address.placeholder='example.com';
    form.querySelector('.shortcut-extra').open=false;
    groups.refresh();
    form.elements.group.value=groups.value;
    browse();
    dialog.showModal();
    popularFilter.focus();
  }
  function validateShortcut(raw, exceptId) {
    let url;
    try {
      url = new URL(normalizeDashboardUrl(raw));
      if (!/^https?:$/.test(url.protocol) || !url.hostname || url.username || url.password) throw Error();
    } catch {
      return {error:'Enter a website address without a username or password, such as example.com.'};
    }
    if (getApps().some(app => {
      if (app.id === exceptId || !workspace.owns(app.id)) return false;
      try { return new URL(app.url).href === url.href; } catch { return false; }
    })) return {error:'That website is already in your apps.'};
    return {url};
  }
  function queueCustom() {
    const {url,error:message}=validateShortcut(address.value);
    if (message || (url.href!==editing && selected.has(url.href))) {
      error.textContent=message||'That website is already selected.';
      address.setAttribute('aria-invalid','true');
      address.focus();
      return false;
    }
    const service=selection||directory?.lookup(url.href)||services.get(hostOf(url.href));
    const name=label.value.trim()||service?.name||hostOf(url.href);
    if (editing) selected.delete(editing);
    selected.set(url.href,{url:url.href,name,service,group:groupName(form.elements.group.value)});
    return true;
  }
  byId('queue-shortcut').onclick=()=>{if (queueCustom()) browse();};
  form.onsubmit=event=>{
    event.preventDefault();
    if ((!browsing() && !queueCustom()) || !selected.size) return;
    const templates=Array.from(selected.values(),({name,url,group,service})=>({
      name,url,group,icon:'initials',libraryIcon:service?.id?'site-'+service.id:null
    }));
    const placement=workspace.planAdd('app',templates.length);
    if (!placement) {
      if (!browsing()) browse();
      capacity.textContent=templates.length>1?'Not enough room. Select fewer shortcuts or choose another page.':'No room for this shortcut. Resize a card or choose another page.';
      return;
    }
    filter.value='';
    if (templates.some(item=>item.group.toLowerCase()!==groups.value.toLowerCase())) groups.reset();
    editor.addAppWidgets(templates,placement);
    dialog.close();
    reveal(editor.getWidgetById(getApps().at(-1).id));
  };

  const workspace=createWorkspace({editor,store,settings,getApps,saveAll,generateApps,editControls,
    updateTime,normalizeDashboardUrl,exportSettings,updateSetting,matches,onlinePhotos,getLocation,
    filtering:()=>!!filter.value.trim() || groups.filtered});

  function reveal(el) {
    if (!el) return;
    workspace.jumpToTile(el);
    // Reach the tile as soon as the panel's MutationObserver removes inert.
    // A later animation frame could steal focus back after a new keystroke.
    const show=() => {
      if (!el.isConnected) return;
      if (!el.closest('[inert]')) el.focus({preventScroll:true});
    };
    if (el.closest('[inert]')) queueMicrotask(show);
    else show();
  }

  function editControls(el,enabled) {
    el.dataset.editState=String(enabled);
    if (isApp(el)) {
      // Editing must never open a shortcut via its link or context menu.
      if (enabled && el.hasAttribute('href')) {
        el.dataset.targetUrl = el.getAttribute('href');
        el.removeAttribute('href');
        el.tabIndex = 0;
        el.setAttribute('role','group');
      } else if (!enabled && el.dataset.targetUrl) {
        el.setAttribute('href',el.dataset.targetUrl);
        delete el.dataset.targetUrl;
        el.removeAttribute('tabindex');
        el.removeAttribute('role');
      }
    }
    if (!isApp(el)) el.tabIndex = enabled || el.dataset.widgetType === 'weather' ? 0 : -1;
    if (enabled && (!hero(el) || body.classList.contains('board-layout')) && !el.querySelector('.tile-grip')) {
      const grip = document.createElement('span');
      grip.className = 'tile-grip uil uil-grip';
      grip.setAttribute('aria-hidden','true');
      // A fast drag is not a fling. Otherwise Chrome can swallow the next tap
      // to stop kinetic scrolling. Keep the rest of the card swipeable.
      grip.addEventListener('touchmove',e=>{ if (e.cancelable) e.preventDefault(); },{passive:false});
      el.append(grip);
    }
    // Don't send keyboard focus into disabled form controls behind an edit handle.
    for (const child of el.children) {
      if (child.matches('.card-more,.tile-grip,.single-settings-handle,.single-resize-handle')) continue;
      if (enabled && !child.inert) {
        child.dataset.inertForEditing = '';
        child.inert = true;
      } else if (!enabled && child.hasAttribute('data-inert-for-editing')) {
        child.inert = false;
        delete child.dataset.inertForEditing;
      }
    }
  }

  function setEditing(enabled) {
    editTools.hidden=!enabled;
    // Keep the same focused button and its keyboard shortcuts in both modes.
    const target=enabled?editTools:byId('dock-actions');
    if (toggleEdit.parentElement!==target) target.append(toggleEdit);
    if (enabled) {filter.value='';groups.reset();}
    for (const el of workspace.elements.values()) editControls(el,enabled);
  }

  function sync() {
    const glass=(workspace.view.style||'glass')==='glass';
    for (const mark of loop.querySelectorAll('.app-mark')) {
      if (mark.dataset.glass===String(glass)) continue;
      const el=mark.closest('[data-brand]');
      const service=el && catalog.find(item=>item.name.toLowerCase()===el.dataset.brand);
      if (service) renderMark(el,mark,service,glass);
    }
    if (previousPage!==workspace.page) {
      const changed=previousPage!==undefined;
      previousPage=workspace.page;
      if (changed) refreshCalendar();
      filter.value='';
      groups.reset();
      dismissSuggestions();
    }
    groups.refresh();
    return workspace.sync();
  }

  function beforeDelete(id,type) {
    const index = getApps().findIndex(app => app.id === id);
    workspace.clearHistory();
    removals.push({ id,type,index,placement:workspace.detach(id),app:getApps()[index], layout:editor.layoutById[id],
      position:Object.keys(editor.layoutById).indexOf(id), prefs:editor.widgetSettingsById[id] });
    if (removals.length > 20) removals.shift();
    undo.disabled = false;
    notify('Removed ' + (getApps()[index]?.name || type), 'Undo', restore);
  }
  function restore() {
    const item = removals.at(-1);
    if (!item || editor.getWidgetById(item.id)) return notify('That slot is already in use.');
    removals.pop();
    undo.disabled = !removals.length;
    editor.setDeleteMode(false);
    const entries = Object.entries(editor.layoutById);
    entries.splice(item.position,0,[item.id,item.layout]);
    editor.layoutById = Object.fromEntries(entries);
    workspace.restore(item.id,item.placement);
    if (item.prefs) editor.widgetSettingsById[item.id] = item.prefs;
    else delete editor.widgetSettingsById[item.id];
    editor.saveWidgetSettings();
    editor.saveLayout();
    if (item.app) {
      getApps().splice(item.index,0,item.app);
      saveLinks();
      generateApps();
    } else {
      editor.ensureSavedUtilityWidgets();
      editor.refresh();
      if (item.type === 'weather') getLocation();
    }
    notify('Restored');
  }
  undo.onclick = restore;

  function group(el) {
    return editor.getWidgets().filter(other => !hero(other) && isApp(el) === isApp(other))
      .sort((a,b) => Number(a.style.order) - Number(b.style.order));
  }
  function startInteraction(event,el,type) {return workspace.start(event,el,type);}

  const selectedGroup = () => document.querySelector('#app-groups:not([hidden]) button[aria-pressed="true"]');
  const firstSearch = () => editor.getWidgetsByType('search').find(el=>el.offsetWidth)?.querySelector('.searchbox');
  const firstShortcut = () => [...loop.querySelectorAll('.apps-item')].find(tile=>tile.offsetWidth);
  document.addEventListener('keydown', e => {
    if (e.defaultPrevented || e.isComposing || document.querySelector('dialog[open], #settings-panel.open, #widget-settings-modal.open, #widget-picker-modal.open, .fullscreen, #weather-panel.open')) return;
    const entry = e.target.closest('input,textarea,select,[contenteditable]');
    if ((e.key === '/' && !entry) || (e.key.toLowerCase() === 'k' && (e.ctrlKey || e.metaKey))) {
      e.preventDefault();
      if (editor.isEditMode) editor.setEditMode(false);
      const search=workspace.view.simple?filter:firstSearch();
      if (search) {
        search.focus({preventScroll:true});
        search.select();
      } else firstShortcut()?.focus({preventScroll:true});
      return;
    }
    if (entry) {
      if (!e.altKey && !e.ctrlKey && !e.metaKey && !entry.value && !editor.isEditMode
          && (entry===filter || entry.classList.contains('searchbox'))) {
        const target=e.key==='ArrowUp' ? currentTab()
          : e.key==='ArrowDown' ? firstShortcut() : null;
        if (target) {
          e.preventDefault();
          target.focus();
        }
      }
      return;
    }
    if (!e.altKey && !e.metaKey && !e.ctrlKey && (e.key==='ArrowUp' || e.key==='ArrowDown')) {
      const up=e.key==='ArrowUp';
      if (e.target.closest('#app-groups')) {
        e.preventDefault();
        (up ? filter : firstShortcut())?.focus();
        return;
      }
    }
    if (!editor.isEditMode && !e.ctrlKey && !e.metaKey && !e.altKey) {
      // Focus during keydown so the browser inserts the first character normally.
      if (e.target===document.body && e.key.length===1 && e.key!=='?' && e.key!==' ' &&
          !document.querySelector('.panel-open,.engine-menu-open') && !window.getSelection()?.toString()) {
        const search=workspace.view.simple?filter:firstSearch();
        if (search?.offsetWidth && !search.readOnly && !search.disabled) {
          search.focus({preventScroll:true});
          if (document.activeElement===search) return;
        }
      }
      if (workspace.active && e.key.toLowerCase()==='e') {
        e.preventDefault();
        editor.setEditMode(true);
        return;
      }
    }
    if (e.key === '?' && !editor.isEditMode) {
      e.preventDefault();
      settingsPage('help');
      return;
    }
    if (e.key === 'Escape' && editor.deleteMode) editor.setDeleteMode(false);
    else if (e.key === 'Escape' && editor.isEditMode) editor.setEditMode(false);
    const tile = e.target.closest('.apps-item,.one-button-widget');
    if (!tile) return;
    if (e.target !== tile) return;
    if (editor.isEditMode && e.key === 'Delete') editor.deleteWidget(tile.dataset.id);
    const shortcut=isApp(tile);
    if ((!shortcut && !editor.isEditMode) || hero(tile) || e.ctrlKey || e.metaKey || (e.altKey && !editor.isEditMode)
        || !['ArrowLeft','ArrowRight','ArrowDown','ArrowUp','Home','End'].includes(e.key)) return;
    const items=shortcut ? [...loop.querySelectorAll('.apps-item')].filter(el=>el.offsetWidth)
      : group(tile).filter(el=>el.offsetWidth);
    let next=gridNeighbour(items,tile,e.key);
    if (!next && e.key==='ArrowUp' && shortcut && !editor.isEditMode) {
      next=workspace.view.simple ? selectedGroup() || filter : firstSearch() || currentTab();
    }
    if (!next) return;
    e.preventDefault();
    next.focus({preventScroll:true});
  });
  return {workspace, sync, reveal, setEditing, beforeDelete, startInteraction, openShortcut, validateShortcut};
}
