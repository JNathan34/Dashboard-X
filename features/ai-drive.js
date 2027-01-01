import {localStorage,writeTransaction} from './storage.js';
import {storeKey,refreshConnections} from './connections.js';
import {providers,protocols,baseURL,validModel} from './providers.js';

const name='dashboard-private-ai-v1.json';
const stateKey='google_ai_sync_v1';
const ids=Object.keys(providers);
const valid=value=>value && typeof value==='object' && !Array.isArray(value);
const encode=JSON.stringify;
const empty=()=>({profiles:{}});
const record=key=>JSON.parse(localStorage.getItem(key)||'{}');

// Never merge a custom key independently of its endpoint. Only copy known
// fields, even when reading another version's app data.
function clean(source) {
  const result=empty();
  if (ids.includes(source.active)) result.active=source.active;
  for (const id of ids) {
    const p=source.profiles?.[id];
    if (!valid(p)) continue;
    const entry={};
    if (id==='custom') {
      if (p.base) entry.base=baseURL(p.base);
      if (Object.hasOwn(protocols,p.api)) entry.api=p.api;
      if (typeof p.tag==='string' && /^[0-9-]{1,80}$/.test(p.tag)) entry.tag=p.tag;
    }
    if (validModel(p.model)) entry.model=p.model;
    if (p.remember===true && typeof p.key==='string' && p.key) {
      if (id==='custom' && (!entry.base || !entry.api || !entry.tag)) throw Error('Incomplete custom connection');
      entry.remember=true;
      entry.key=p.key;
    }
    if (Object.keys(entry).length) result.profiles[id]=entry;
  }
  return result;
}

async function digest(value) {
  if (!value) return '';
  const bytes=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(encode(value)));
  return Array.from(new Uint8Array(bytes),b=>b.toString(16).padStart(2,'0')).join('');
}

export async function syncAI(cloud,runtime,owner,current) {
  const saved=record(stateKey);
  if (saved.owner && saved.owner!==owner) return 'AI sync paused for a different Google account.';
  const raw=localStorage.getItem(storeKey);
  const original=JSON.parse(raw||'{}');
  const local=clean(original);
  const legacy=runtime.currentSettings.geminiApiKey;
  if (legacy && !original.profiles?.gemini) local.profiles.gemini={remember:true,key:legacy};
  const unchanged=()=>current() && localStorage.getItem(storeKey)===raw &&
    runtime.currentSettings.geminiApiKey===legacy;
  const list=await cloud.requestGoogle('drive/v3/files',{
    q:"name = '"+name+"' and trashed = false",spaces:'appDataFolder',
    fields:'files(id,name,version)',orderBy:'modifiedTime desc',pageSize:1
  });
  if (!unchanged()) return;
  if (!Array.isArray(list.files)) throw Error('Drive unavailable');
  const file=list.files.find(f=>f.name===name);
  if (!file && !local.active && !Object.keys(local.profiles).length) return '';
  const resource=file?'/'+encodeURIComponent(file.id):'';
  const readOptions={captureTag:true};
  const remote=file?await cloud.requestGoogle('drive/v3/files'+resource,{alt:'media'},readOptions):null;
  if (!unchanged()) return;
  if (file && (!valid(remote) || remote.owner!==owner || remote.version!==1 || !valid(remote.profiles))) throw Error('Invalid AI backup');
  const drive=remote?clean(remote):empty();
  const next=empty(),hashes={};
  let conflict=false;
  for (const id of ids) {
    const a=local.profiles[id], b=drive.profiles[id];
    const [left,right]=await Promise.all([digest(a),digest(b)]);
    const base=saved.hashes?.[id]||'';
    // A missing record on a fresh device is not a deletion. Once synced,
    // forgetting a key is a real change and must propagate to other devices.
    let value=a;
    if (!remote) value=a;
    else if (left===base || (!a && !saved.owner)) value=b;
    else if (right!==base && left!==right) {
      conflict=true;
      continue;
    }
    if (value) next.profiles[id]=value;
    hashes[id]=value===a?left:right;
  }
  if (conflict) return 'AI sync paused. This browser and Drive have different keys or provider settings.';
  const active=local.active===saved.active?drive.active||local.active:local.active||drive.active;
  if (active) next.active=active;
  if (!unchanged()) return;
  if (!remote || encode(next.profiles)!==encode(drive.profiles) || active!==drive.active) {
    const boundary='ai_'+crypto.randomUUID();
    const part='--'+boundary+'\r\nContent-Type: application/json; charset=UTF-8\r\n\r\n';
    const metadata=file?{}:{name,parents:['appDataFolder'],mimeType:'application/json'};
    const body=part+encode(metadata)+'\r\n'+part+encode({version:1,owner,...next})+'\r\n--'+boundary+'--\r\n';
    await cloud.requestGoogle('upload/drive/v3/files'+resource,{uploadType:'multipart'},{
      method:file?'PATCH':'POST',body,contentType:'multipart/related; boundary='+boundary,
      ifMatch:readOptions.etag,guard:unchanged
    });
  }
  if (!unchanged()) return;
  const profiles={...original.profiles};
  for (const id of ids) {
    if (encode(next.profiles[id])===encode(local.profiles[id]) && !(id==='gemini' && legacy && !profiles.gemini)) continue;
    profiles[id]=next.profiles[id]||{remember:false};
  }
  const updated=encode({active,profiles});
  writeTransaction(localStorage,[[storeKey,updated],[stateKey,encode({owner,hashes,active})]]);
  if (updated!==raw) refreshConnections();
  return 'Saved AI connections are up to date.';
}
