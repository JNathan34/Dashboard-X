import {createWorkspace} from './workspace.js';
import {gridNeighbour} from './grid.js';
import {createGroups,groupName} from './groups.js';
import {localStorage} from './storage.js';
import {catalog,compactLogos,localIcon,galleryArtwork} from './shared.js';
import { setupDialogs, notify, toggleExpanded } from './dialogs.js';

// The same live widgets power all three views. Only the freeform Home view
// uses pixel coordinates. Opening a shelf never writes new desktop positions.
const byId = id => document.getElementById(id);
const hero = el => ['widget-time', 'widget-search'].includes(el.dataset.id);
const isApp = el => el.dataset.widgetType === 'app';
const units = pixels => Math.max(1, (pixels + 12) / 89);
const geometry = el => ({x: el.offsetLeft, y: el.offsetTop, w: units(el.offsetWidth), h: units(el.offsetHeight)});

const hostOf = url => {
  try { return new URL(url).hostname.replace(/^www\./,''); } catch { return ''; }
};
const services = new Map(catalog.flatMap(item=>[hostOf(item.url),...(item.also || [])].map(host=>[host,item])));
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
  updateSetting, normalizeDashboardUrl, updateTime, dismissSuggestions, getLocation,store,saveAll,exportSettings}) {
  const body = document.body;
  const loop = byId('apps-loop');
  const layoutSelect = byId('layout-mode');
  const undo = byId('undo-delete');
  const filter = byId('app-filter');
  const groups = createGroups(getApps,filterApps);
  const moreApps = byId('shelf-more');
  const quickAdd = byId('shelf-add');
  const removals = [];
  const preset = 'dashboard_classic_responsive_layout';
  let automatic = settings.homeLayout ? settings.homeLayout === 'auto' : localStorage.getItem(preset) === '1';
  let hasDesktopLayout = !automatic || settings.savedFreeform === true;
  const homeTitle=document.title;
  function currentView() {
    const requested=new URLSearchParams(location.search).get('view');
    return ['apps','widgets'].includes(requested) ? requested : 'home';
  }
  let view=currentView();
  function saveView() {
    if (view===currentView()) return;
    // Do not include any entered search terms or private group labels.
    const url=new URL(location.href);
    if (view==='home') url.searchParams.delete('view');
    else url.searchParams.set('view',view);
    try {history.pushState(history.state,'',url);} catch { /* embedded home pages can restrict history */ }
  }
  let drag;
  body.dataset.view = view;
  layoutSelect.value = automatic ? 'auto' : 'free';
  setupDialogs();

  const add = document.createElement('button');
  add.className = 'add-shortcut';
  add.title='Add shortcut';
  add.setAttribute('aria-label','Add shortcut');
  add.innerHTML = '<i class="uil uil-link"></i><span>Add shortcut</span>';
  add.addEventListener('click', openShortcut);
  const tabs = [...document.querySelectorAll('[data-view]')].filter(el => el.matches('button'));
  function selectTab() {
    for (const tab of tabs) {
      if (tab.dataset.view === view) tab.setAttribute('aria-current','page');
      else tab.removeAttribute('aria-current');
    }
    body.dataset.view = view;
    document.title=view==='home' ? homeTitle : (view==='apps'?'Apps':'Widgets')+' · '+homeTitle;
  }
  selectTab();
  function navigate(next) {
    if (editor.isEditMode) editor.setEditMode(false);
    dismissSuggestions();
    view = next;
    saveView();
    selectTab();
    filter.value = '';
    groups.reset();
    filterApps();
    editor.syncWidgetLayouts({persistLayout:false});
    window.scrollTo(0, 0);
  }
  window.addEventListener('popstate',()=>{
    const next=currentView();
    if (view===next) return;
    // Closing an expanded widget restores its DOM slot and the other tiles'
    // keyboard access before switching grids.
    if (document.querySelector('.one-button-widget.fullscreen')) toggleExpanded();
    navigate(next);
  });
  tabs.forEach(tab=>tab.addEventListener('click',()=>navigate(tab.dataset.view)));
  const nav=tabs[0].closest('nav');
  const dock=nav.closest('.launcher-header');
  const toggle=byId('dock-toggle');
  const menu=byId('corner-menu');
  const editTools=byId('edit-tools');
  let editing=false,autoTools=false,fitFrame=0;
  // Opening Edit must never cover the controls on the last few tiles.
  // Always let the user open Tools explicitly. On a full board it can
  // overlay the grid until their next interaction or scroll.
  function fitTools() {
    if (!editing || editTools.hidden || fitFrame) return;
    fitFrame=requestAnimationFrame(()=>{
      fitFrame=0;
      if (!editing || editTools.hidden || !body.classList.contains('board-layout')) return;
      editTools.style.removeProperty('--tools-width');
      const cards=editor.getWidgets().map(el=>el.getBoundingClientRect()).filter(b=>b.width&&b.height);
      const available=()=>{
        const box=editTools.getBoundingClientRect();
        let room=box.width;
        for (const card of cards) {
          if (card.bottom+8>box.top && card.top-8<box.bottom) room=Math.min(room,box.right-card.right-8);
        }
        return Math.floor(room);
      };
      // A narrower panel can wrap to a taller stack beside another row.
      // Try the neighbouring rows, then fold down on dense or short boards.
      for (let tries=0;tries<3;tries++) {
        const width=available();
        if (width>=editTools.offsetWidth) {
          if (editTools.scrollHeight<=editTools.clientHeight+1) return;
          break;
        }
        if (width<150) break;
        editTools.style.setProperty('--tools-width',width+'px');
      }
      if (autoTools && !editTools.contains(document.activeElement)) showTools(false);
      else editTools.style.removeProperty('--tools-width');
    });
  }
  function showTools(open,automatic=false) {
    autoTools=open&&automatic;
    editTools.style.removeProperty('--tools-width');
    editTools.hidden=!open;
    fitTools();
    toggle.setAttribute('aria-controls','edit-tools');
    toggle.setAttribute('aria-expanded',String(open));
    toggle.title=open?'Hide editing tools':'Show editing tools';
    toggle.setAttribute('aria-label',toggle.title);
  }
  const currentTab=()=>{
    openDock(true);
    return nav.querySelector('button[aria-current]')||tabs[0];
  };
  function openDock(open) {
    if (editing) return;
    toggle.setAttribute('aria-controls','corner-menu');
    dock.classList.toggle('dock-open',open);
    menu.hidden=!open;
    if (open) {
      menu.scrollTop=0;
      const selected=nav.querySelector('button[aria-current]');
      if (selected) selected.scrollIntoView({block:'nearest',inline:'nearest',behavior:'instant'});
    }
    toggle.setAttribute('aria-expanded',String(open));
    toggle.title=open?'Hide dashboard controls':'Shortcuts, widgets and pages';
    toggle.setAttribute('aria-label',open?'Hide dashboard controls':'Show dashboard controls');
  }
  toggle.onclick=()=>{
    if (editing) {
      showTools(editTools.hidden);
      if (!editTools.hidden && toggle.matches(':focus-visible')) byId('edit-shortcut').focus({preventScroll:true});
      return;
    }
    openDock(menu.hidden);
    if (!menu.hidden && toggle.matches(':focus-visible')) currentTab().focus({preventScroll:true});
  };
  byId('edit-shortcut').onclick=openShortcut;
  menu.addEventListener('click',event=>{
    const action=event.target.closest('button');
    if (!action) return;
    // Leave the current page reachable by arrow keys until focus leaves the list.
    if (event.detail===0 && action.matches('[data-view],[data-page]')) return;
    const focused=menu.contains(document.activeElement);
    openDock(false);
    if (focused) toggle.focus({preventScroll:true});
  },true);
  dock.addEventListener('click',event=>{
    if (event.target.closest('#single-button-edit-btn,#user-profile-pic,#settings-icon')) openDock(false);
  });
  const closeOutside=event=>{
    // The freeform palette floats over the grid. Automatic and pixel layouts
    // have a toolbar in document flow, so hiding it would move a drag target.
    if (editing && !editTools.hidden && body.classList.contains('board-layout')
        && event.type==='pointerdown' && event.target.closest('#apps')) showTools(false);
    if (dock.classList.contains('dock-open') && !dock.contains(event.target)) openDock(false);
  };
  // A long page can scroll a new row behind a palette that originally fit.
  window.addEventListener('scroll',()=>{
    if (editing && !editTools.hidden && body.classList.contains('board-layout') &&
        !editTools.contains(document.activeElement)) showTools(false);
  },{passive:true});
  document.addEventListener('pointerdown',closeOutside);
  document.addEventListener('focusin',closeOutside);
  dock.addEventListener('keydown',event=>{
    if (event.key!=='Escape' || !dock.classList.contains('dock-open') || !toggle.offsetWidth) return;
    event.preventDefault();
    event.stopPropagation();
    openDock(false);
    toggle.focus({preventScroll:true});
  });
  nav.addEventListener('keydown',event=>{
    if (event.altKey || event.ctrlKey || event.metaKey) return;
    const tab=event.target.closest('button[data-view],button[data-page]');
    if (!tab) return;
    if (event.key==='ArrowDown' && tab.hasAttribute('aria-current') && !editor.isEditMode) {
      const target=view==='apps'?filter:view==='home'?firstSearch()||firstShortcut():byId('add-widget');
      if (target?.offsetWidth) {
        event.preventDefault();
        target.focus();
      }
      return;
    }
    const buttons=[...nav.querySelectorAll('button[data-view],button[data-page]')];
    const index=buttons.indexOf(tab);
    const next={ArrowRight:index+1,ArrowLeft:index-1,Home:0,End:buttons.length-1}[event.key];
    if (!Number.isInteger(next)) return;
    event.preventDefault();
    buttons[(next+buttons.length)%buttons.length].focus();
  });
  moreApps.onclick = () => {
    navigate('apps');
    filter.focus({preventScroll:true});
  };
  quickAdd.onclick = openShortcut;
  function limitRows() {
    const rows = Number(settings.homeAppRows);
    if (view !== 'home' || !Number.isInteger(rows) || rows < 1 || rows > 3) {
      moreApps.hidden = quickAdd.hidden = true;
      if (loop.classList.contains('limited')) {
        loop.classList.remove('limited');
        for (const el of loop.querySelectorAll('.outside-shelf')) el.classList.remove('outside-shelf');
      }
      return;
    }
    // The actual grid may have two, three or six columns depending on the viewport.
    const capacity = rows * getComputedStyle(loop).gridTemplateColumns.split(' ').length;
    const apps = loop.querySelectorAll('.apps-item');
    loop.classList.add('limited');
    apps.forEach((el,index)=>el.classList.toggle('outside-shelf',index>=capacity));
    add.classList.toggle('outside-shelf',apps.length>=capacity);
    moreApps.hidden = apps.length <= capacity;
    quickAdd.hidden = apps.length < capacity;
    const label = 'All apps (' + apps.length + ')';
    if (moreApps.textContent !== label) moreApps.textContent = label;
  }
  function filterApps() {
    const query = filter.value.trim().toLowerCase();
    if (!query && !groups.filtered && !loop.querySelector('.apps-item[hidden]')) {
      loop.classList.remove('no-matches');
      return;
    }
    for (const tile of loop.querySelectorAll('.apps-item')) {
      const hide = !groups.matches(tile) || (!!query && ![tile.getAttribute('aria-label'),tile.dataset.group,tile.hostname].join(' ').toLowerCase().includes(query));
      if (tile.hidden !== hide) tile.hidden = hide;
    }
    loop.classList.toggle('no-matches', !!query && !loop.querySelector('.apps-item:not([hidden])'));
  }
  filter.addEventListener('input', filterApps);
  filter.addEventListener('keydown', event => {
    if (event.isComposing) return;
    const match = loop.querySelector('.apps-item:not([hidden])');
    if (event.key === 'Enter') match?.click();
    if (event.key === 'ArrowDown' && !event.altKey) {
      event.preventDefault();
      ((!filter.value && selectedGroup()) || match || firstShortcut())?.focus();
    }
    if (event.key === 'Escape') {
      event.preventDefault();
      if (filter.value) {
        filter.value = '';
        filterApps();
      } else if (groups.filtered) {
        groups.reset();
        filterApps();
      } else {
        navigate('home');
        (moreApps.hidden ? tabs[0] : moreApps).focus();
      }
    }
  });
  byId('add-widget').onclick = () => editor.openAddWidgetPanel();
  async function settingsPage(id) {
    await openSettings();
    document.querySelector('[data-settings-target="settings-' + id + '-section"]')?.click();
  }
  byId('user-profile-pic').onclick = () => settingsPage('backup');
  byId('wallpaper-btn').onclick = () => settingsPage('background');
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
  let directory,loading,selection;
  const browsing=()=>more.getAttribute('aria-expanded')==='true';
  function loadDirectory() {
    if (directory||loading) return;
    loading=true;
    import('./site-directory.js').then(data=>{
      directory=data;
      for (const group of data.categories) category.add(new Option(group,group));
    }).catch(()=>{}).finally(()=>{
      loading=false;
      if (dialog.open && browsing()) renderSuggestions();
    });
  }
  function selectService(service) {
    selection=service;
    address.value=service.url;
    label.value=service.name;
    byId('address-label').textContent=service.url?'Website':'Your '+service.name+' address';
    address.placeholder=service.url?'example.com':'https://server.example.com';
    clearError();
    more.setAttribute('aria-expanded','false');
    renderSuggestions();
    (service.url?form.querySelector('.primary'):address).focus();
  }
  function serviceButton(service,expanded,present) {
    const btn=document.createElement('button');
    btn.type='button';
    btn.setAttribute('aria-label',service.name);
    btn.title=service.name;
    if (present) {
      btn.dataset.added='true';
      btn.setAttribute('aria-description','Already on this page');
    }
    btn.setAttribute('aria-pressed',String(selection===service));
    const mark=document.createElement('span');
    mark.className='app-mark';
    mark.setAttribute('aria-hidden','true');
    if (service.id) {
      mark.classList.add('site-logo');
      const paint=()=>mark.insertAdjacentHTML('afterbegin',localIcon('site-'+service.id));
      if (expanded) logos.show(btn,paint); else paint();
      const text=document.createElement('b');
      text.textContent=service.name;
      mark.append(text);
    } else if (['Reddit','YouTube','TikTok','Notion','Slack'].includes(service.name)) {
      renderMark(btn,mark,{...service,label:service.name},true);
    } else renderMark(btn,mark,service);
    btn.append(mark);
    btn.onclick=()=>selectService(service);
    if (expanded) btn.tabIndex=-1;
    return btn;
  }
  function renderSuggestions() {
    const existing=new Set(getApps().filter(app=>workspace.owns(app.id)).map(app=>app.url));
    const hosts=new Set([...existing].map(hostOf));
    const available=catalog.filter(item=>![hostOf(item.url),...(item.also||[])].some(host=>hosts.has(host)));
    const expanded=browsing();
    more.textContent=expanded?'Back':'Browse all';
    form.classList.toggle('browsing',expanded);
    byId('shortcut-title').textContent=expanded?'Choose an app':'Add shortcut';
    directoryFilters.hidden=!expanded;
    category.disabled=!directory;
    status.hidden=!expanded||!!directory;
    status.textContent=directory?'':loading?'Loading the full collection…':'Showing the built-in apps. Reconnect to see the full collection.';
    const query=popularFilter.value.trim().toLowerCase();
    const pool=directory?.groups.get(category.value)||directory?.sites||catalog;
    const quick=selection?[selection,...available.filter(item=>item!==selection)]:available;
    const matches=expanded?pool.filter(item=>
      [item.name,item.alias||'',item.url,...(item.also||[])].some(name=>name.toLowerCase().includes(query))
    ):quick.slice(0,6);
    emptyResult.hidden=!expanded||!!matches.length||loading;
    const fragment=document.createDocumentFragment();
    logos.reset();
    for (const service of matches) fragment.append(serviceButton(service,expanded,existing.has(service.url)));
    suggestions.replaceChildren(fragment);
    suggestions.scrollTop=0;
    if (expanded && suggestions.firstElementChild) suggestions.firstElementChild.tabIndex=0;
  }
  more.onclick=()=>{
    const opening=!browsing();
    more.setAttribute('aria-expanded',String(opening));
    popularFilter.value=category.value='';
    if (opening) loadDirectory();
    renderSuggestions();
    (opening?popularFilter:address).focus();
  };
  dialog.addEventListener('cancel',event=>{
    if (browsing()) {event.preventDefault(); more.click();}
  });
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
    if (browsing() && target!==popularFilter) {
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
    if (!selection) for (const item of suggestions.children) item.removeAttribute('aria-pressed');
  };
  dialog.addEventListener('close',()=>{
    workspace.cancelAdd();
    logos.reset();
    suggestions.replaceChildren();
  });
  function openShortcut() {
    form.reset();
    loadDirectory();
    selection=null;
    byId('address-label').textContent='Website';
    address.placeholder='example.com';
    form.querySelector('.shortcut-extra').open=false;
    groups.refresh();
    form.elements.group.value=groups.value;
    more.setAttribute('aria-expanded','false');
    renderSuggestions();
    clearError();
    dialog.showModal();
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
  form.onsubmit = event => {
    event.preventDefault();
    if (browsing()) return;
    const {url,error:message} = validateShortcut(address.value);
    if (message) {
      error.textContent = message;
      address.setAttribute('aria-invalid','true');
      address.focus();
      return;
    }
    const service = selection || directory?.lookup(url.href) || services.get(hostOf(url.href));
    const name = label.value.trim() || service?.name || hostOf(url.href);
    filter.value = '';
    const group=groupName(form.elements.group.value);
    if (group.toLowerCase()!==groups.value.toLowerCase()) groups.reset();
    editor.addAppWidgetFromTemplate({name,url:url.href,icon:'initials',group,
      libraryIcon:service?.id?'site-'+service.id:null});
    dialog.close();
    reveal(editor.getWidgetById(getApps().at(-1).id));
  };

  const workspace=createWorkspace({editor,store,settings,getApps,saveAll,generateApps,editControls,
    updateTime,selectHome:()=>navigate('home'),getView:()=>view,setMode:setOriginalMode,normalizeDashboardUrl,exportSettings,updateSetting});
  layoutSelect.onchange = () => {
    if (view === 'home') workspace.setPageLayout(layoutSelect.value);
  };
  function setOriginalMode(next) {
    automatic = next === 'auto';
    if (!automatic && !hasDesktopLayout) {
      // Capture the actual responsive positions once, on explicit conversion.
      // Returning to automatic later leaves the custom coordinates untouched.
      for (const el of editor.getWidgets()) {
        const box = geometry(el);
        // Include the content inset when leaving the automatic layout.
        box.x += byId('apps').offsetLeft;
        if (isApp(el)) {
          box.x += loop.offsetLeft;
          box.y += loop.offsetTop;
        }
        editor.layoutById[el.dataset.id] = box;
      }
      editor.saveLayout();
      hasDesktopLayout = true;
      localStorage.removeItem(preset);
    }
    settings.savedFreeform = hasDesktopLayout;
    updateSetting('homeLayout', next);
    editor.syncWidgetLayouts();
  };

  function reveal(el) {
    if (!el) return;
    workspace.jumpToTile(el);
    if ((hero(el) && view !== 'home') || (isApp(el) && view === 'widgets')) navigate('home');
    // Reach the tile as soon as the panel's MutationObserver removes inert.
    // A later animation frame could steal focus back after a new keystroke.
    const show=() => {
      if (!el.isConnected) return;
      if (isApp(el) && !el.offsetWidth && !editor.isEditMode && view === 'home') navigate('apps');
      el.scrollIntoView({block:'nearest',behavior:'instant'});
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
    if (enabled!==editing) {
      if (enabled) openDock(false);
      editing=enabled;
      if (enabled) showTools(true,true);
      else {
        autoTools=false;
        editTools.hidden=true;
        openDock(false);
      }
    }
    if (enabled && view !== 'home') {
      view = 'home';
      saveView();
      selectTab();
      filter.value = '';
      groups.reset();
      filterApps();
      editor.syncWidgetLayouts({persistLayout:false});
      window.scrollTo(0,0);
    }
    if (!enabled) drag?.cancel();
    for (const el of editor.getWidgets()) editControls(el,enabled);
  }

  function sync() {
    const glass=view==='home' && workspace.mode()==='grid' && (workspace.view.style||'glass')==='glass';
    for (const mark of loop.querySelectorAll('.app-mark')) {
      if (mark.dataset.glass===String(glass)) continue;
      const el=mark.closest('[data-brand]');
      const service=el && catalog.find(item=>item.name.toLowerCase()===el.dataset.brand);
      if (service) renderMark(el,mark,service,glass);
    }
    groups.refresh();
    if (workspace.sync(add)) {
      fitTools();
      return true;
    }
    const compact = !automatic && editor.shouldUseCompactResponsiveLayout(editor.getContainerRect());
    const flow = automatic || view !== 'home' || compact;
    body.classList.toggle('compact-layout',compact);
    body.classList.toggle('flow-layout', flow);
    if (add.parentElement !== loop) loop.append(add);
    if (!flow) {
      for (const el of editor.getWidgets()) {
        if (el.dataset.widgetBound !== 'true') editControls(el,editor.isEditMode);
        const control = el.querySelector('.single-resize-handle');
        if (control && control.title !== 'Drag corner to resize') {
          control.title = 'Drag corner to resize';
          control.setAttribute('aria-label','Resize with Alt + Shift + arrows');
          control.textContent = '+';
        }
      }
      loop.style.removeProperty('--tile-size');
      return false;
    }
    const widgets = editor.getWidgets();
    const positions = new Map(Object.keys(editor.layoutById).map((id,i)=>[id,i]));
    const appIds = new Set(getApps().map(app=>app.id));
    let changed = false;
    for (const el of widgets) {
      const {id,widgetType} = el.dataset;
      const fresh = el.dataset.widgetBound !== 'true';
      if (fresh) el.dataset.canDelete = String(isApp(el) ? appIds.has(id) : editor.canDeleteWidget(id,widgetType));
      if (fresh) editControls(el,editor.isEditMode);
      if (!editor.layoutById[id]) {
        // A card added from the compact view needs a non-overlapping slot
        // when the saved desktop arrangement becomes visible again.
        if (hasDesktopLayout) {
          const boxes = Object.values(editor.layoutById);
          const width = boxes.reduce((edge,box)=>Math.max(edge,box.x+editor.unitsToPixels(box.w)),390);
          const height = boxes.reduce((edge,box)=>Math.max(edge,box.y+editor.unitsToPixels(box.h)),600);
          editor.layoutById[id] = editor.getDefaultLayout(el,id,{width,height});
        } else {
          editor.layoutById[id] = {x:20,y:440,w:isApp(el) ? 2 : 4,h:isApp(el) ? 1.5 : 3};
        }
        positions.set(id,positions.size);
        changed = true;
      }
      if (!isApp(el) && !hero(el)) el.style.order = 10 + positions.get(id);
      const large = !!editor.widgetSettingsById[id]?.wide;
      el.classList.toggle('wide-widget',large);
      if (!isApp(el) && !hero(el)) {
        const control = el.querySelector('.single-resize-handle');
        if (control) {
          const label = large ? 'Use standard size' : 'Make larger';
          if (control.title !== label) {
            control.title = label;
            control.setAttribute('aria-label',label);
            control.textContent = large ? '−' : '+';
          }
        }
      }
      if (fresh) {
        editor.bindWidgetEvents(el);
        editor.applyWidgetSettings(el);
      }
    }
    if (changed) editor.saveLayout();
    filterApps();
    limitRows();
    // Read all geometry before changing styles, even for very large libraries.
    const visible = widgets.filter(el=>!isApp(el) && !el.classList.contains('fullscreen') && el.offsetWidth);
    const boxes = visible.map(geometry);
    const sample = add.offsetWidth ? add : loop.querySelector('.apps-item');
    if (sample?.offsetWidth) {
      const tile = geometry(sample);
      loop.style.setProperty('--tile-size', sample.offsetWidth+'px');
      loop.style.setProperty('--shelf-icon', editor.getIconSizeRem(tile.w,tile.h).toFixed(2)+'rem');
    }
    visible.forEach((el,i)=>editor.applySpecialWidgetScale(el,boxes[i]));
    editor.syncToggleLabel();
    updateTime();
    return true;
  }

  function beforeDelete(id,type) {
    if (workspace.mode()==='auto' && !settings.homeLayout) updateSetting('homeLayout','auto');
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
  function reorder(el,target) {
    if (!target || el === target) return;
    const items = isApp(el) ? getApps() : Object.entries(editor.layoutById);
    const index = node => items.findIndex(item => (item.id || item[0]) === node.dataset.id);
    const from = index(el), to = index(target);
    if (from < 0 || to < 0) return;
    items.splice(to, 0, ...items.splice(from, 1));
    if (isApp(el)) {
      saveLinks();
      // Keep the original controls and the user's focus when a shortcut moves.
      loop.insertBefore(el,from < to ? target.nextSibling : target);
      sync();
    } else {
      editor.layoutById = Object.fromEntries(items);
      editor.saveLayout();
      sync();
    }
    editor.getWidgetById(el.dataset.id)?.focus();
  }

  function startInteraction(event, el, type) {
    if (workspace.start(event,el,type)) return true;
    if (!automatic && !body.classList.contains('compact-layout')) return false;
    if (type === 'resize' || hero(el) || drag) return true;
    if (event.pointerType === 'touch' && matchMedia('(any-pointer:coarse)').matches &&
        !event.target.closest('.tile-grip')) return true;
    event.preventDefault();
    const candidates = group(el);
    const initialScroll = window.scrollY;
    const topEdge = 54;
    let target, scrollFrame, pointer;
    function autoScroll() {
      scrollFrame = 0;
      const speed = pointer.clientY < topEdge ? -12 : pointer.clientY > innerHeight-54 ? 12 : 0;
      if (!speed) return;
      const y = window.scrollY;
      window.scrollBy(0,speed);
      if (window.scrollY !== y) move(pointer);
    }
    function move(e) {
      if (e.pointerId !== event.pointerId) return;
      const dx = e.clientX-event.clientX, dy = e.clientY-event.clientY + window.scrollY - initialScroll;
      if (Math.hypot(dx,dy)<5) return;
      pointer = e;
      if (!scrollFrame) scrollFrame = requestAnimationFrame(autoScroll);
      el.classList.add('moving-tile');
      el.style.translate = dx+'px '+dy+'px';
      target?.classList.remove('drop-here');
      target = candidates.find(tile => {
        if (el === tile) return false;
        const r = tile.getBoundingClientRect();
        return e.clientX>=r.left && e.clientX<r.right && e.clientY>=r.top && e.clientY<r.bottom;
      });
      target?.classList.add('drop-here');
    }
    function cancel() {
      cancelAnimationFrame(scrollFrame);
      window.removeEventListener('blur',cancel);
      window.removeEventListener('pointermove',move);
      window.removeEventListener('pointerup',finish);
      window.removeEventListener('pointercancel',finish);
      el.classList.remove('moving-tile');
      target?.classList.remove('drop-here');
      el.style.translate = '';
      drag = null;
    }
    function finish(e) {
      if (e.pointerId !== event.pointerId) return;
      cancel();
      if (e.type !== 'pointerup' || !target) return;
      // Let the original target receive its touchend before changing DOM order.
      if (e.pointerType === 'touch') requestAnimationFrame(()=>reorder(el,target));
      else reorder(el,target);
    }
    drag = {cancel};
    window.addEventListener('blur',cancel);
    window.addEventListener('pointermove',move);
    window.addEventListener('pointerup',finish);
    window.addEventListener('pointercancel',finish);
    return true;
  }

  document.addEventListener('click', e => {
    if (!body.classList.contains('flow-layout') || !editor.isEditMode || editor.deleteMode) return;
    const tile = e.target.closest('.single-resize-handle')?.closest('.one-button-widget');
    if (tile && !hero(tile)) {
      editor.setWidgetSettings(tile.dataset.id,{wide:!tile.classList.contains('wide-widget')});
      sync();
    }
  }, true);

  const selectedGroup = () => document.querySelector('#app-groups:not([hidden]) button[aria-pressed="true"]');
  const firstSearch = () => editor.getWidgetsByType('search').find(el=>el.offsetWidth)?.querySelector('.searchbox');
  const firstShortcut = () => [...loop.querySelectorAll('.apps-item,.add-shortcut')].find(tile=>tile.offsetWidth);
  document.addEventListener('keydown', e => {
    if (e.defaultPrevented || e.isComposing || document.querySelector('dialog[open], #settings-panel.open, #widget-settings-modal.open, #widget-picker-modal.open, .fullscreen, #weather-panel.open')) return;
    const entry = e.target.closest('input,textarea,select,[contenteditable]');
    if ((e.key === '/' && !entry) || (e.key.toLowerCase() === 'k' && (e.ctrlKey || e.metaKey))) {
      e.preventDefault();
      if (editor.isEditMode) editor.setEditMode(false);
      const search = editor.getWidgetsByType('search').find(el=>workspace.owns(el.dataset.id))?.querySelector('.searchbox');
      if (view === 'apps' || !search) {
        if (view !== 'apps') navigate('apps');
        filter.focus();
        filter.select();
      } else {
        if (view !== 'home') navigate('home');
        search.focus();
        search.select();
      }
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
      if (up && e.target.id==='add-widget' && view==='widgets') {
        e.preventDefault();
        currentTab()?.focus();
        return;
      }
    }
    if (e.key === '?' && !editor.isEditMode) {
      e.preventDefault();
      settingsPage('help');
      return;
    }
    if (e.key === 'Escape' && drag) drag.cancel();
    else if (e.key === 'Escape' && editor.deleteMode) editor.setDeleteMode(false);
    else if (e.key === 'Escape' && editor.isEditMode) editor.setEditMode(false);
    else if (e.key === 'Escape' && view !== 'home') navigate('home');
    const tile = e.target.closest('.apps-item,.one-button-widget,.add-shortcut');
    if (!tile) return;
    const resize = e.target.closest('.single-resize-handle');
    if (e.target !== tile && !resize) return;
    if (editor.isEditMode && !workspace.active && !body.classList.contains('flow-layout') && e.key.startsWith('Arrow') && (e.altKey || resize)) {
      e.preventDefault();
      const id = tile.dataset.id;
      const start = editor.layoutById[id];
      if (!start) return;
      const rect = editor.getContainerRect();
      const dx = Number(e.key === 'ArrowRight')-Number(e.key === 'ArrowLeft');
      const dy = Number(e.key === 'ArrowDown')-Number(e.key === 'ArrowUp');
      const step = editor.moveStepPx || 5;
      const scale = editor.snapScale || 5/editor.snapStridePx;
      const target = e.shiftKey || resize
        ? {...start,w:start.w+dx*scale,h:start.h+dy*scale}
        : {...start,x:start.x+dx*step,y:start.y+dy*step};
      const next = editor.enforceWidgetMinimumSize(tile,editor.sanitizeLayout(target,rect),rect);
      if (editor.hasCollision(id,next)) return notify('Another tile is in the way.');
      editor.layoutById[id] = next;
      editor.saveLayout();
      editor.syncWidgetLayouts({persistLayout:false});
      tile.scrollIntoView({block:'nearest'});
      return;
    }
    if (e.target !== tile) return;
    if (editor.isEditMode && e.key === 'Delete') editor.deleteWidget(tile.dataset.id);
    const shortcut=isApp(tile) || tile===add;
    if ((!shortcut && !editor.isEditMode) || hero(tile) || e.ctrlKey || e.metaKey || (e.altKey && !editor.isEditMode)
        || !['ArrowLeft','ArrowRight','ArrowDown','ArrowUp','Home','End'].includes(e.key)) return;
    const items=shortcut ? [...loop.querySelectorAll('.apps-item,.add-shortcut')].filter(el=>el.offsetWidth && (el!==add || !editor.isEditMode))
      : group(tile).filter(el=>el.offsetWidth);
    let next=gridNeighbour(items,tile,e.key);
    if (!next && e.key==='ArrowUp' && shortcut && !editor.isEditMode) {
      next=view==='apps' ? selectedGroup() || filter : firstSearch() || currentTab();
    }
    if (!next) return;
    e.preventDefault();
    if (e.altKey && editor.isEditMode && body.classList.contains('flow-layout')) reorder(tile,next);
    else next.focus();
  });
  return {workspace, sync, reveal, showHome:()=>navigate('home'), showApps:()=>navigate('apps'), setEditing, beforeDelete, startInteraction, openShortcut, validateShortcut};
}
