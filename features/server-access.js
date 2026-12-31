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
// These describe the available widgets. No metrics are fetched or displayed
// until the server has verified a session and the user has added a card.
const privateFeatures=`<div class="server-features">
  <div><i class="uil uil-activity" aria-hidden="true"></i><strong>System</strong><span>CPU, memory and network</span></div>
  <div><i class="uil uil-hard-drive" aria-hidden="true"></i><strong>Storage</strong><span>Disks and containers</span></div>
  <div><i class="uil uil-clapperboard" aria-hidden="true"></i><strong>Media</strong><span>Plex and requests</span></div>
</div>`;

function setupLink(root,server) {
  const heading=document.getElementById('settings-server-section').querySelector('.settings-subtitle');
  heading.textContent=server?'Open your secure dashboard to unlock widgets.':'Open your own Dashboard X server to see live data.';
  heading.hidden=false;
  root.innerHTML=`${privateFeatures}<form class="server-form">
    <label for="server-url">HTTPS dashboard address</label>
    <input class="settings-input" id="server-url" type="url" placeholder="https://dashboard.example.com" required>
    <div class="button-group"><button class="settings-btn" type="submit"><i class="uil uil-external-link"></i> Open server dashboard</button>
      <button class="settings-btn" type="button" id="forget-server">Forget address</button></div>
    <p class="form-error" role="status"></p>
    <details class="disclosure"><summary>Connecting to another address</summary>
      <p class="settings-subtitle">Only enter your code on a dashboard you trust. Each site keeps its own layout. Use Account and backup to move your pages.</p>
    </details>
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
  let detected=!!url,discovering=null;
  const settings=document.getElementById('settings-panel');
  let unlocked=false,ready=false,revision=0,checking,busy=false,verifiedAt=0,logoutPending=false;
  const live=createLive({request,linkTarget:tools.linkTarget,
    save:(tile,patch)=>editor.setWidgetSettings(tile.dataset.id,patch,tile.dataset.widgetType),expired:()=>{activate(false);check();}});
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
    root.querySelector('.access-indicator strong').textContent=unlocked?'Unlocked':logoutPending?'Lock pending':'Locked';
    root.querySelector('.access-indicator i').className='uil '+(unlocked?'uil-shield-check':'uil-shield');
    root.querySelector('.server-features').hidden=unlocked||logoutPending;
    root.querySelector('#server-code').disabled=busy;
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
  let retryTimer,retryDelay=1500;
  function retryLater() {
    clearTimeout(retryTimer);
    retryTimer=setTimeout(()=>{
      if (!document.hidden && !logoutPending) check();
    },retryDelay);
    retryDelay=Math.min(30000,retryDelay*2);
  }
  function lock(message,revoke=true) {
    clearTimeout(retryTimer);
    document.body.dataset.serverState='locked';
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
    clearTimeout(retryTimer);
    if (!unlocked) document.body.dataset.serverState='checking';
    const stamp=++revision;
    status('Checking access…');
    return checking=request('session').then(data=>{
      if (revision!==stamp) return;
      if (data.service!=='dashboard' || typeof data.unlocked!=='boolean') throw Error('Dashboard service unavailable.');
      detected=true;
      verifiedAt=Date.now();
      const valid=data.unlocked;
      retryDelay=1500;
      document.body.dataset.serverState=valid?'online':'locked';
      activate(valid);
      updateFlag(valid?'yes':'no');
      status('');
    }).catch(error=>{
      if (revision!==stamp) return;
      document.body.dataset.serverState='offline';
      activate(false);
      status(error.message,true);
      if (localStorage.getItem(enabledKey)==='yes' || document.querySelector('.live-widget')) retryLater();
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
    clearTimeout(retryTimer);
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
      document.body.dataset.serverState='online';
      activate(true);
      busy=false;
      status('');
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
    if (discovering) return discovering;
    if (supported && !detected && !busy && !logoutPending && !ready) {
      const heading=document.getElementById('settings-server-section').querySelector('.settings-subtitle');
      heading.hidden=true;
      root.textContent='Checking for a private server…';
      discovering=check();
      try {await discovering;} finally {discovering=null;}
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
      document.getElementById('settings-server-section').querySelector('.settings-subtitle').hidden=true;
      root.innerHTML=`<div class="access-indicator">
          <i class="uil uil-shield" aria-hidden="true"></i><span></span><strong></strong>
        </div>
        <p role="status" aria-live="polite"></p>
        <form id="server-login" class="server-form" autocomplete="off">
          <div class="code-help">
            <strong>Unlock your server</strong>
            <p>Paste the code from <b>Dashboard-X-admin-code.txt</b> or open the file below. Your server password stays separate.</p>
          </div>
          <label for="server-code">Dashboard admin code</label>
          <input id="server-code" name="code" class="settings-input" type="password" maxlength="512" placeholder="Enter your dashboard code" autocomplete="off" required>
          <div class="code-tools">
            <input type="file" id="server-code-file" hidden accept=".txt,text/plain">
            <button class="settings-btn" id="server-pick-code" type="button"><i class="uil uil-file-plus-2" aria-hidden="true"></i> Open code file</button>
            <details class="disclosure"><summary>Where’s my code?</summary>
              <p>On the Windows PC used for setup, press <kbd>Win + R</kbd> and open this folder.</p>
              <code>%LOCALAPPDATA%\\Dashboard X</code>
              <p>Open <b>Dashboard-X-admin-code.txt</b> and copy the single line. For another installation, use the code from its owner.</p>
            </details>
          </div>
          <label class="settings-inline-toggle"><input type="checkbox" name="remember"> Keep me connected for 30 days</label>
          <button class="settings-btn" type="submit"><i class="uil uil-lock-open"></i> Unlock widgets</button>
          <p class="settings-subtitle">Only stay connected on a trusted device. Lock this device to sign out.</p>
        </form>
        ${privateFeatures}
        <div id="server-online" hidden>
          <button id="server-add" class="server-action">
            <i class="uil uil-plus" aria-hidden="true"></i><span>Add server widget<small>Choose a live card for this page</small></span>
            <i class="uil uil-chevron-right" aria-hidden="true"></i>
          </button>
          <button id="server-page" class="server-action">
            <i class="uil uil-layers" aria-hidden="true"></i><span>New server page<small>Start with 13 widgets and add more anytime</small></span>
            <i class="uil uil-chevron-right" aria-hidden="true"></i>
          </button>
          <button id="server-lock" class="settings-btn"><i class="uil uil-lock" aria-hidden="true"></i> Lock this device</button>
        </div>
        <button class="settings-btn" id="server-retry" hidden>Retry locking</button>`;
      root.querySelector('.access-indicator span').textContent=location.host;
      root.querySelector('#server-login').onsubmit=login;
      const filePicker=root.querySelector('#server-code-file');
      const codeField=root.querySelector('#server-code');
      root.querySelector('#server-pick-code').onclick=()=>filePicker.click();
      filePicker.onchange=async()=>{
        const file=filePicker.files[0];
        filePicker.value='';
        if (!file || busy) return;
        try {
          if (file.size>2048 || !/\.txt$/i.test(file.name)) throw Error();
          const text=(await file.text()).trim();
          if (!text || text.length>512 || /[\r\n]/.test(text)) throw Error();
          if (!settings.classList.contains('open') || unlocked) return;
          codeField.value=text;
          status('Code ready. Choose Unlock widgets to connect.');
          root.querySelector('#server-login [type=submit]').focus();
        } catch {status('Choose the text file containing just your dashboard code.',true);}
      };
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
    else status('');
  }
  if (supported) {
    function resume() {
      if (localStorage.getItem(enabledKey)==='pending') logout();
      else if (unlocked || localStorage.getItem(enabledKey)==='yes' || document.body.dataset.serverState==='offline') check();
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
