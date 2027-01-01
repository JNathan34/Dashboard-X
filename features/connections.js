import {localStorage} from './storage.js';
import {providers,protocols,baseURL,validModel} from './providers.js';

// Remembered connections have a separate Drive sync path. Portable layouts
// and normal dashboard backups cannot supply a key or change its destination.
export const storeKey='dashboard_ai_profiles_v1';
export function refreshConnections(){instance?.restore();}
const tabKey='dashboard_ai_tab_v1';
const records=()=>{
  try {
    const data=JSON.parse(localStorage.getItem(storeKey));
    if (data&&typeof data==='object'&&!Array.isArray(data)) return data;
  } catch {}
  return {};
};
let instance;
export function connections(runtime) {
  if (instance) return instance;
  const config=records();
  const valid=p=>p && typeof p==='object' && !Array.isArray(p);
  let profiles=valid(config.profiles)?config.profiles:{};
  let snapshot=JSON.stringify(profiles);
  const listeners=new Set();
  let active=Object.hasOwn(providers,config.active)?config.active:'gemini';
  const choices=new Map();
  let confirmServer=false;
  let tab={};
  try {tab=JSON.parse(sessionStorage.getItem(tabKey))||{};} catch {}
  if (typeof tab!=='object'||Array.isArray(tab)) tab={};
  // Older builds offered several fixed Chat Completions endpoints.
  // Preserve an active one as Custom only at the exact same destination.
  const former={
    openrouter:'https://openrouter.ai/api/v1',groq:'https://api.groq.com/openai/v1',
    deepseek:'https://api.deepseek.com',mistral:'https://api.mistral.ai/v1',
    xai:'https://api.x.ai/v1',ollama:'http://localhost:11434/v1'
  };
  if (Object.hasOwn(former,config.active) && !profiles.custom) {
    const id=config.active,tag=crypto.getRandomValues(new Uint32Array(4)).join('-');
    const previous=profiles[id]||{};
    profiles.custom={...previous,api:'chat',base:former[id],tag,model:previous.model||(id==='openrouter'?'openrouter/auto':'')};
    if (tab[id]) {tab['custom-'+tag]=tab[id];delete tab[id];}
    delete profiles[id];
    active='custom';
  }
  function entry(id=active) {
    if (!valid(profiles[id])) profiles[id]={};
    return profiles[id];
  }
  const legacy=runtime.currentSettings.geminiApiKey;
  if (!Object.hasOwn(profiles,'gemini') && typeof legacy==='string' && legacy.trim()) {
    profiles.gemini={key:legacy.trim(),remember:true};
  }
  function read() {
    const profile=valid(profiles[active])?profiles[active]:{};
    const custom=active==='custom';
    const provider=providers[active];
    let {base,api}=provider;
    if (custom) {
      if (Object.hasOwn(protocols,profile.api)) api=profile.api;
      try {base=baseURL(profile.base);} catch {base='';}
    }
    const scope=custom?'custom-'+(profile.tag||'unset'):active;
    const remember=(!tab[scope] && profile.remember===true) || (profile.remember===undefined && !tab[scope] &&
      !!runtime.CloudManager?.allows?.('drive') && localStorage.getItem('google_auto_sync')!=='off');
    const key=String((remember?profile.key:tab[scope])||'').trim();
    const models={...(choices.get(scope)||(active==='gemini'?runtime.CONFIG.AI_MODELS:provider.models))};
    const saved=active==='gemini'?runtime.currentSettings.aiModel:profile.model;
    const model=validModel(saved)?saved:Object.keys(models)[0]||'';
    if(model && !Object.hasOwn(models,model)) models[model]=model;
    const ready=!confirmServer && !!base && !!model && (!!key||!!provider.optional);
    const name=custom && base?new URL(base).host:provider.name;
    return {...provider,id:active,confirmServer,explicit:validModel(saved),api,base,model,models,scope,ready,key,remember,name};
  }
  function update(refresh=true) {
    const {name,id,scope,models,model,ready}=read();
    runtime.CONFIG.AI_ACTIVE={name,id,scope,models,model,ready};
    if (refresh) {
      for (const widget of runtime.OneButtonEditor.getWidgetsByType('ai')) runtime.OneButtonEditor.applyWidgetSettings(widget);
    }
  }
  // Keep the selected service tab-local. Changes to a remembered key in
  // another tab must not be undone by switching providers here.
  function syncProfiles() {
    const latest=records().profiles;
    const imported=valid(latest)?latest:{};
    const next=JSON.stringify(imported);
    if (next===snapshot) return true;
    const previous=read();
    const oldProfile=JSON.stringify(profiles[active]);
    profiles=imported;
    snapshot=next;
    if (oldProfile===JSON.stringify(profiles[active])) return true;
    const current=read();
    if (previous.scope!==current.scope) confirmServer=true;
    choices.delete(previous.scope);
    if (previous.scope!==current.scope) {
      delete tab[previous.scope];
      try {sessionStorage.setItem(tabKey,JSON.stringify(tab));} catch {}
    }
    update();
    for (const listener of listeners) listener(previous.scope!==current.scope);
    return false;
  }
  window.addEventListener('storage',event=>{
    if (event.storageArea===localStorage && (event.key===storeKey || event.key===null)) syncProfiles();
  });
  function save() {
    let local=!localStorage.temporary,session=true;
    try {
      localStorage.setItem(storeKey,JSON.stringify({active,profiles}));
      snapshot=JSON.stringify(profiles);
    } catch {local=false;}
    try {sessionStorage.setItem(tabKey,JSON.stringify(tab));} catch {session=false;}
    update();
    if (local) runtime.CloudManager?.queueSync?.(500);
    return local&&session;
  }
  function setKey(value,remember) {
    if (!syncProfiles()) return false;
    const {scope}=read();
    const p=entry();
    if(remember && value) p.key=value;
    else delete p.key;
    if(!remember && value) tab[scope]=value;
    else delete tab[scope];
    p.remember=remember;
    const saved=save();
    if (saved && active==='gemini' && runtime.currentSettings.geminiApiKey) runtime.updateSetting('geminiApiKey','');
    return saved;
  }
  function setCustom(address,api) {
    if (!syncProfiles()) return false;
    const previous=read();
    if(active!=='custom'||!Object.hasOwn(protocols,api)) throw Error('Select a supported API format.');
    const base=address.trim()?baseURL(address):'';
    confirmServer=false;
    if (base===previous.base && api===previous.api) return true;
    // Changing even the path changes the recipient. Never inherit the old key.
    delete tab[previous.scope];
    choices.delete(previous.scope);
    profiles.custom={base,api,tag:crypto.getRandomValues(new Uint32Array(4)).join('-')};
    return save();
  }
  function chooseModel(id) {
    if (!syncProfiles()) return false;
    if (!validModel(id)) throw Error('Enter the model ID provided by your service.');
    if (active==='gemini') runtime.updateSetting('aiModel',id);
    else entry().model=id;
    return save();
  }
  instance={read,chooseModel,setKey,setCustom,
    onChange(listener) {listeners.add(listener);},
    confirm() {confirmServer=false;update();},
    choose(id) {syncProfiles();confirmServer=false;if (Object.hasOwn(providers,id)) active=id; return save();},
    setModels(models) {choices.set(read().scope,models);update();},
    restore() {
      const saved=records();
      if (Object.hasOwn(providers,saved.active) && !tab[read().scope]) active=saved.active;
      if (syncProfiles()) {
        update();
        for (const listener of listeners) listener(false);
      }
    },
    refresh:update
  };
  if (active==='custom' && config.active!=='custom') save();
  else update(false);
  return instance;
}
