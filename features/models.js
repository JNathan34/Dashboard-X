import {connections} from './connections.js';
import {providers,protocols,discoverModels} from './providers.js';

export function setupModels(runtime) {
  const byId=id=>document.getElementById(id);
  const provider=byId('ai-provider');
  const protocol=byId('ai-protocol');
  const url=byId('ai-base');
  const hint=byId('ai-base-info');
  const select=byId('default-ai-model');
  const reload=byId('refresh-ai-models');
  const status=byId('ai-model-status');
  const input=byId('openai-api-key');
  const remember=byId('ai-remember');
  const forget=byId('ai-forget');
  const manual=byId('ai-manual');
  const model=byId('ai-model-id');
  const connection=connections(runtime);
  let pending;
  const notify=saved=>{
    if (!saved) status.textContent='Browser storage is unavailable. This change may only last until reload.';
  };
  const cancel=()=>{
    pending?.abort();
    pending=null;
    reload.disabled=false;
    reload.removeAttribute('aria-busy');
    status.textContent='';
  };
  provider.replaceChildren(...Object.entries(providers).map(([id,p])=>new Option(p.name,id)));
  protocol.replaceChildren(...Object.entries(protocols).map(([id,name])=>new Option(name,id)));
  function fillModels() {
    const profile=connection.read();
    const options=Object.entries(profile.models).map(([id,label])=>new Option(label,id));
    if (!options.length) options.push(new Option('Find or enter a model',''));
    select.replaceChildren(...options);
    select.value=profile.model;
    select.disabled=!profile.model;
    model.value=profile.model;
  }
  function privacy(profile) {
    const target=profile.base?new URL(profile.base).host:'your chosen server';
    const scope=profile.remember?'Saved in this browser. Use a trusted device.':'This key stays in this tab.';
    byId('ai-key-info').textContent=scope+' Only '+target+' receives your key. Backups exclude it.';
  }
  function fill() {
    cancel();
    const profile=connection.read();
    if (input.type==='text') runtime.geminiKeyVisibilityBtn.click();
    provider.value=profile.id;
    protocol.value=profile.api;
    byId('ai-custom').hidden=profile.id!=='custom';
    url.value=profile.id==='custom'?profile.base:'';
    hint.textContent=profile.confirmServer?'Another tab changed this server. Check the address before using it.':'Changing the server or API format clears its key.';
    byId('ai-confirm-server').hidden=!profile.confirmServer;
    url.removeAttribute('aria-invalid');
    input.value=profile.key;
    input.disabled=!profile.base||profile.confirmServer;
    input.placeholder=profile.optional?'Optional':'Paste your key';
    byId('ai-key-label').textContent=profile.optional?'API key (optional)':'API key';
    forget.hidden=!profile.key;
    remember.checked=profile.remember;
    remember.disabled=input.disabled;
    privacy(profile);
    fillModels();
    manual.open=!profile.model&&!!profile.base;
  }
  function applyEndpoint() {
    try {
      const saved=connection.setCustom(url.value,protocol.value);
      fill();
      notify(saved);
    } catch (e) {
      cancel();
      connection.setCustom('',protocol.value);
      url.setAttribute('aria-invalid','true');
      hint.textContent=e.message;
      input.disabled=remember.disabled=forget.hidden=true;
      input.value='';
      fillModels();
    }
  }
  byId('ai-confirm-server').onclick=()=>{connection.confirm();fill();};
  connection.onChange(fill);
  provider.onchange=()=>{
    const saved=connection.choose(provider.value);
    fill();
    notify(saved);
  };
  url.onchange=protocol.onchange=applyEndpoint;
  url.onkeydown=event=>{if (event.key==='Enter') {event.preventDefault();url.blur();}};
  const setKey=()=>{
    cancel();
    if(input.disabled) return;
    const value=input.value.trim();
    const saved=connection.setKey(value,remember.checked);
    if (input.value.trim()!==value) return;
    input.value=value;
    forget.hidden=!value;
    privacy(connection.read());
    notify(saved);
  };
  input.onchange=remember.onchange=setKey;
  forget.onclick=()=>{
    input.value='';
    remember.checked=false;
    setKey();
    input.focus();
  };
  function useModel(id) {
    try {
      cancel();
      const saved=connection.chooseModel(id);
      fillModels();
      manual.open=false;
      status.textContent='Default model updated.';
      notify(saved);
    } catch (e) {status.textContent=e.message;}
  }
  select.onchange=()=>useModel(select.value);
  model.onkeydown=event=>{if(event.key==='Enter'){event.preventDefault();useModel(model.value.trim());}};
  byId('ai-model-apply').onclick=()=>useModel(model.value.trim());
  reload.onclick=async()=>{
    const profile=connection.read();
    if (profile.confirmServer) {byId('ai-confirm-server').focus();return;}
    if (!profile.base) {status.textContent='Enter your API base URL first.';url.focus();return;}
    if (!profile.key && !profile.optional) {
      status.textContent='Enter your '+profile.name+' API key first.';
      input.focus();
      return;
    }
    const controller=new AbortController();
    pending=controller;
    reload.disabled=true;
    reload.setAttribute('aria-busy','true');
    status.textContent='Checking available models…';
    const timer=setTimeout(()=>controller.abort(new DOMException('Timed out','TimeoutError')),15000);
    try {
      const models=await discoverModels(profile,controller.signal);
      if (pending!==controller || input.value.trim()!==profile.key) return;
      const current=profile.model;
      const ids=Object.keys(models);
      if (current && !models[current] && profile.explicit) models[current]=current+' (unavailable)';
      connection.setModels(models);
      if (!current || (!profile.explicit && !ids.includes(current))) connection.chooseModel(ids[0]);
      fillModels();
      manual.open=false;
      status.textContent=!profile.explicit||!current||ids.includes(current)?ids.length+' models available.':'Choose a new model. Your saved default is unavailable.';
    } catch (err) {
      if (pending!==controller) return;
      status.textContent=controller.signal.aborted?'Model search timed out. Try again.':
        (err instanceof SyntaxError?'No model list was returned. Enter a model ID manually.':err.message);
    } finally {
      clearTimeout(timer);
      if (pending===controller) {
        pending=null;
        reload.disabled=false;
        reload.removeAttribute('aria-busy');
      }
    }
  };
  fill();
}
