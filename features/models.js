import {glassChoice} from './choice.js';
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
  const serviceGroup=byId('ai-services');
  const services=Object.keys(providers);
  for (const [index,key] of services.entries()) {
    const button=document.createElement('button');
    button.type='button';
    button.dataset.provider=key;
    button.setAttribute('role','radio');
    const icon={gemini:'google-gemini-icon',openai:'openai-icon',anthropic:'claude-icon'}[key];
    if (icon) {
      const image=document.createElement('img');
      image.alt='';
      image.src='./assets/'+icon+'.svg';
      button.append(image);
    } else {
      const mark=document.createElement('i');
      mark.className='uil uil-sliders-horizontal';
      mark.setAttribute('aria-hidden','true');
      button.append(mark);
    }
    button.append(providers[key].name);
    button.onclick=()=>{
      if (provider.value===key) return;
      provider.value=key;
      provider.dispatchEvent(new Event('change',{bubbles:true}));
    };
    button.onkeydown=event=>{
      const offset=({ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1})[event.key];
      if (!offset) return;
      event.preventDefault();
      const next=serviceGroup.children[(index+offset+services.length)%services.length];
      next.focus();
      next.click();
    };
    serviceGroup.append(button);
  }
  const modelSync=glassChoice(select,'Default model');
  const protocolSync=glassChoice(protocol,'API format');
  function fillModels() {
    const profile=connection.read();
    const options=Object.entries(profile.models).map(([id,label])=>new Option(label,id));
    if (!options.length) options.push(new Option('Find or enter a model',''));
    select.replaceChildren(...options);
    select.value=profile.model;
    select.disabled=!profile.model;
    model.value=profile.model;
    modelSync();
  }
  function privacy(profile) {
    const target=profile.base?new URL(profile.base).host:'your chosen server';
    byId('ai-key-info').textContent=profile.remember
      ? 'Saved in this browser and private Drive app data when automatic sync is on. Use a trusted device. API requests go to '+target+'.'
      : 'This key stays in this tab. API requests go to '+target+'.';
  }
  function fill() {
    cancel();
    const profile=connection.read();
    if (input.type==='text') runtime.geminiKeyVisibilityBtn.click();
    provider.value=profile.id;
    for (const button of serviceGroup.children) {
      const selected=button.dataset.provider===profile.id;
      button.setAttribute('aria-checked',String(selected));
      button.tabIndex=selected?0:-1;
    }
    protocol.value=profile.api;
    protocolSync();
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
