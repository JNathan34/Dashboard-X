import {localStorage, toggleExpanded} from './shared.js';
import {createLive} from './live.js';

const enabledKey='dashboard_private_enabled';
const hostKey='dashboard_server_link';
const updateFlag=value=>{
  try {localStorage.setItem(enabledKey,value);} catch { /* Works for this visit. */ }
};
function secureOrigin(input) {
  try {
    const url=new URL(String(input).trim());
    if (url.protocol==='https:' && !url.username && !url.password && url.pathname==='/' && !url.hash && !url.search) return url.origin;
  } catch { /* Show guidance below the field. */ }
  return '';
}
function setupLink(root,server) {
  const heading=document.getElementById('settings-server-section').querySelector('.settings-subtitle');
  heading.textContent=server?'Use the secure address to unlock private widgets.':'Open a self-hosted Dashboard X server for live charts and media. Your code is only entered on that server.';
  root.innerHTML=`<form class="server-form">
    <label for="server-url">HTTPS dashboard address</label>
    <input class="settings-input" id="server-url" type="url" placeholder="https://dashboard.example.com" required>
    <div class="button-group"><button class="settings-btn" type="submit"><i class="uil uil-external-link"></i> Open server dashboard</button>
      <button class="settings-btn" type="button" id="forget-server">Forget address</button></div>
    <p class="form-error" role="status"></p>
    <p class="settings-subtitle">Bookmark the server address to open it as your start page. Each address has its own saved pages. A dashboard backup can move them between addresses.</p>
  </form>`;
  const field=root.querySelector('input'),forget=root.querySelector('#forget-server');
  field.value=server||secureOrigin(localStorage.getItem(hostKey));
  field.readOnly=!!server;
  forget.hidden=!!server||!field.value;
  forget.onclick=()=>{
    field.value='';
    try {localStorage.removeItem(hostKey);} catch {}
    forget.hidden=true;
  };
  root.querySelector('form').onsubmit=event=>{
    event.preventDefault();
    const url=secureOrigin(field.value);
    if (!url || url===location.origin) {
      root.querySelector('[role=status]').textContent='Enter the root HTTPS address of a server with private widgets.';
      return;
    }
    if (!server) {
      try {localStorage.setItem(hostKey,url);} catch {}
      forget.hidden=false;
    }
    window.open(url,'_blank','noopener,noreferrer');
  };
}

export function createAccess(editor,origin,tools) {
  const root=document.getElementById('server-settings');
  const url=secureOrigin(origin);
  const supported=url?url===location.origin:location.protocol==='https:' && /^\/(index\.html)?$/.test(location.pathname);
  let detected=!!url;
  const settings=document.getElementById('settings-panel');
  let unlocked=false,ready=false,revision=0,checking,busy=false,verifiedAt=0,logoutPending=false;
  const live=createLive({request,linkTarget:tools.linkTarget,
    save:(tile,patch)=>editor.setWidgetSettings(tile.dataset.id,patch,tile.dataset.widgetType),expired:()=>lock('Session expired. Unlock again to continue.')});
  async function request(path,data) {
    if (!supported) throw Error('Use the HTTPS dashboard.');
    const controller=new AbortController();
    const timeout=setTimeout(()=>controller.abort(),15000);
    try {
      const response=await fetch('/api/'+path,{
        cache:'no-store',credentials:'same-origin',mode:'same-origin',referrerPolicy:'same-origin',redirect:'error',signal:controller.signal,
        ...(data?{method:'POST',headers:{'Content-Type':'application/json','X-Dashboard-Action':'1'},body:JSON.stringify(data)}:{})
      });
      const body=await response.json().catch(()=>null);
      if (!response.ok || !body) {
        const issue=Error(response.status===429?'Too many tries. Try again in one minute.':
          response.status===401?'Check the admin code and try again.':
          response.status===403?'Open the secure dashboard directly to connect.':'Server unavailable. Try again shortly.');
        issue.status=response.status;
        throw issue;
      }
      return body;
    } catch (error) {
      if (error.status) throw error;
      throw Error('Could not reach the server. Check your connection and retry.');
    } finally {clearTimeout(timeout);}
  }
  function status(message,error=false) {
    if (!ready||!supported||!root.querySelector('#server-login')) return;
    const status=root.querySelector('[role=status]');
    status.textContent=message;
    status.classList.toggle('server-error',error);
    root.querySelector('#server-login').hidden=unlocked||logoutPending;
    root.querySelector('#server-online').hidden=!unlocked;
    root.querySelector('#server-retry').hidden=!logoutPending;
    root.querySelector('.access-indicator').dataset.open=String(unlocked);
    root.querySelector('.access-indicator strong').textContent=unlocked?'Unlocked':'Locked';
    for (const btn of root.querySelectorAll('button')) btn.disabled=busy;
  }
  function activate(value) {
    const changed=value!==unlocked;
    unlocked=value;
    if (!changed) {if (value) live.refresh();return;}
    const tiles=[...document.querySelectorAll('.live-widget')];
    if (!value) {
      if (tiles.some(tile=>tile.classList.contains('fullscreen'))) toggleExpanded();
      if (tiles.some(tile=>tile.dataset.id===editor.activeSettingsWidgetId)) editor.closeWidgetSettingsPanel();
      live.clear();
    }
    for (const tile of tiles) {
      tile.classList.toggle('server-locked',!value);
      if (value) editor.applyWidgetSettings(tile);
      else {
        tile.querySelector('.tool-content').replaceChildren();
        tile.classList.remove('live-ready');
        const extra=tile.querySelector('.tool-extra');
        extra.replaceChildren();
        extra.removeAttribute('title');
        editor.launcher.workspace.selected.delete(tile.dataset.id);
      }
    }
    if (document.getElementById('widget-picker-modal').classList.contains('open')) editor.picker.render();
    editor.refresh({persistLayout:false});
  }
  function lock(message,revoke=true) {
    revision++;
    checking=null;
    verifiedAt=0;
    if (revoke) updateFlag('no');
    activate(false);
    status(message);
  }
  function check() {
    if (!supported || busy || logoutPending) return;
    if (checking) return checking;
    const stamp=++revision;
    status('Checking access…');
    return checking=request('session').then(data=>{
      if (revision!==stamp) return;
      if (data.service!=='dashboard' || typeof data.unlocked!=='boolean') throw Error('Dashboard service unavailable.');
      detected=true;
      verifiedAt=Date.now();
      const valid=data.unlocked;
      activate(valid);
      updateFlag(valid?'yes':'no');
      status(valid?'Server widgets are available in Add widget.':'Enter your admin code to unlock server widgets.');
    }).catch(error=>{
      if (revision!==stamp) return;
      activate(false);status(error.message,true);
    }).finally(()=>{if (stamp===revision) checking=null;});
  }
  async function logout() {
    if (busy) return;
    busy=true;
    logoutPending=true;
    lock('Locking…');
    updateFlag('pending');
    try {
      await request('session/logout',{});
      logoutPending=false;
      updateFlag('no');
      busy=false;
      status('Locked on this browser. Your page positions are saved.');
    } catch {
      busy=false;
      status('Widgets hidden. Reconnect to end your server session.',true);
    }
  }
  async function login(event) {
    event.preventDefault();
    if (busy || !supported) return;
    const form=event.target;
    const code=form.elements.code.value;
    if (!code.trim()) return;
    form.elements.code.value='';
    busy=true;
    checking=null;
    const stamp=++revision;
    status('Unlocking…');
    try {
      await request('session',{code,remember:form.elements.remember.checked});
      const result=await request('session');
      if (stamp!==revision) return;
      if (!result.unlocked) throw Error('Allow first-party cookies for this dashboard, then try again.');
      verifiedAt=Date.now();
      updateFlag('yes');
      activate(true);
      busy=false;
      status('Private widgets are ready.');
      root.querySelector('#server-add').focus();
    } catch (error) {
      if (revision!==stamp) return;
      busy=false;
      status(error.message,true);
      form.elements.code.focus();
    } finally {busy=false;}
  }
  async function show() {
    // A Pages site can use a same-origin API without embedding a server
    // address in its published files. Never ask for a code before discovering it.
    if (supported && !detected && !busy && !logoutPending && !ready) {
      const heading=document.getElementById('settings-server-section').querySelector('.settings-subtitle');
      heading.textContent='Connect to a dashboard server to unlock live system and media widgets.';
      root.textContent='Checking for a private server…';
      await check();
      if (!detected) {
        setupLink(root,url);
        const retry=document.createElement('button');
        retry.className='settings-btn';retry.type='button';retry.textContent='Check this site again';
        retry.onclick=show;
        root.append(retry);
        return;
      }
    }
    if (!ready) {
      ready=true;
      if (!supported) return setupLink(root,url);
      root.innerHTML=`<div class="access-indicator"><i class="uil uil-shield-check"></i><strong></strong><span></span></div>
        <p role="status" aria-live="polite"></p>
        <form id="server-login" class="server-form" autocomplete="off">
          <label for="server-code">Admin code</label>
          <input id="server-code" name="code" class="settings-input" type="password" maxlength="512" autocomplete="off" required>
          <label class="settings-inline-toggle"><input type="checkbox" name="remember"> Keep me connected for 30 days</label>
          <button class="settings-btn" type="submit"><i class="uil uil-lock-open"></i> Unlock widgets</button>
          <p class="settings-subtitle">Only use this option on your own device. A server restart ends active sessions.</p>
        </form>
        <div id="server-online" class="button-group" hidden>
          <button id="server-add" class="settings-btn"><i class="uil uil-plus"></i> Add server widget</button>
          <button id="server-page" class="settings-btn"><i class="uil uil-layers"></i> New server page</button>
          <button id="server-lock" class="settings-btn"><i class="uil uil-lock"></i> Lock</button>
        </div>
        <button class="settings-btn" id="server-retry" hidden>Retry locking</button>`;
      root.querySelector('.access-indicator span').textContent=location.host;
      root.querySelector('#server-login').onsubmit=login;
      root.querySelector('#server-lock').onclick=logout;
      root.querySelector('#server-retry').onclick=logout;
      root.querySelector('#server-add').onclick=()=>{
        if (!unlocked) return;
        editor.openAddWidgetPanel();
        editor.picker.showPrivate();
      };
      root.querySelector('#server-page').onclick=async()=>{
        if (!unlocked) return;
        settings.classList.remove('open');
        await editor.launcher.workspace.open('newPage','server');
      };
      new MutationObserver(()=>{
        if (!settings.classList.contains('open')) root.querySelector('#server-code').value='';
      }).observe(settings,{attributes:true,attributeFilter:['class']});
    }
    if (!supported || busy) return;
    if (logoutPending) return status('Widgets hidden. Reconnect to end your server session.',true);
    if (!verifiedAt || Date.now()-verifiedAt>30000) check();
    else status(unlocked?'Private widgets are ready.':'Enter your admin code to unlock server widgets.');
  }
  if (supported) {
    function resume() {
      if (localStorage.getItem(enabledKey)==='pending') logout();
      else if (unlocked || localStorage.getItem(enabledKey)==='yes') check();
    }
    window.addEventListener('storage',event=>{
      if (event.key!==enabledKey && event.key!==null) return;
      if (event.newValue==='yes') {logoutPending=false;check();}
      else {
        logoutPending=event.newValue==='pending';
        lock(logoutPending?'Locking…':'Server widgets are locked.',false);
      }
    });
    window.addEventListener('online',resume);
    window.addEventListener('pageshow',e=>{if (e.persisted) resume();});
    window.addEventListener('pagehide',()=>lock('',false));
    document.addEventListener('visibilitychange',()=>{
      if (document.hidden) live.pause();
      else resume();
    });
    if (localStorage.getItem(enabledKey)==='pending') logout();
  }
  return {get unlocked(){return unlocked;},show,check,render:live.render,remove:live.remove,
    refresh:()=>{if (unlocked) live.refresh();}};
}
