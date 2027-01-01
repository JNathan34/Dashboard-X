import { confirmAction } from './dialogs.js';

// Browsers may deny the storage getter itself, for example in an embedded
// start page. Keep local interactions usable and offer an explicit export.
class TemporaryStorage {
  get temporary() {return true;}
  getItem(key) {return Object.hasOwn(this,key) ? this[key] : null;}
  setItem(key,value) {this[key]=String(value);}
  removeItem(key) {delete this[key];}
}
function openStorage() {
  try {
    const store=window.localStorage;
    store.getItem('dashboard_settings_global');
    return store;
  } catch {return new TemporaryStorage();}
}
export let localStorage=openStorage();
let recovery;

function draftStorage(original,staged,issues) {
  const draft=new TemporaryStorage();
  const snapshot=new Map();
  for (const key of Object.keys(original)) {
    if (!key.startsWith('dashboard_')) continue;
    const raw=original.getItem(key);
    snapshot.set(key,raw);
    draft.setItem(key,raw);
  }
  writeTransaction(draft,staged);
  if (issues?.length) recovery={original,snapshot,issues};
  return draft;
}

// Stage migration changes before writing. A full origin cannot leave a partly
// migrated layout or replace the original user's settings with blank defaults.
export function migrateStorage(convert) {
  const original=localStorage;
  const staged=new Map();
  localStorage={
    getItem(key){return staged.has(key)?staged.get(key):original.getItem(key);},
    setItem(key,value){staged.set(key,String(value));},
    removeItem(key){staged.set(key,null);},
  };
  let issues;
  try {issues=convert();} finally {localStorage=original;}
  if (issues?.length) {
    localStorage=draftStorage(original,staged,issues);
    return;
  }
  try {writeTransaction(original,staged);}
  catch {localStorage=draftStorage(original,staged);}
}

// Keep the damaged original available until the user has reviewed the result.
// A second tab may have repaired it already or edited other dashboard data.
function persistRecovery() {
  const {original,snapshot}=recovery;
  const entries=[];
  const keys=new Set([...snapshot.keys(),...Object.keys(localStorage),...Object.keys(original)]);
  for (const key of keys) {
    if (!key.startsWith('dashboard_')) continue;
    const prior=snapshot.get(key) ?? null;
    const next=localStorage.getItem(key);
    const current=original.getItem(key);
    if (prior!==current && current!==next) throw new Conflict();
    if (prior!==next) entries.push([key,next]);
  }
  writeTransaction(original,entries);
}

// Keep the existing storage keys so old dashboards and v2 backups stay compatible.
// A page saves only the fields it edited. Another open tab may have newer data.
const record = value => !!value && typeof value === 'object' && !Array.isArray(value);
const equal = (a,b) => a === b || JSON.stringify(a) === JSON.stringify(b);
class Conflict extends Error {}

function reconcile(base, local, latest, force, depth = 0) {
  if (equal(local, base)) return latest;
  if (equal(latest, base) || equal(local, latest)) return local;
  if (depth < 3 && (base === undefined || record(base)) && record(local) && record(latest)) {
    // Preserve any explicit layout reorder. An unchanged tab takes the saved order.
    const keys = Object.keys;
    const orderChanged = (a,b) => !equal(keys(a).filter(k=>Object.hasOwn(b,k)), keys(b).filter(k=>Object.hasOwn(a,k)));
    const moved = orderChanged(base || {}, local);
    if (!force && moved && orderChanged(base || {},latest) && orderChanged(local,latest)) throw new Conflict();
    const result = Object.create(null);
    for (const key of new Set(moved ? [...keys(local),...keys(latest)] : [...keys(latest),...keys(local)])) {
      const own = obj => obj && Object.hasOwn(obj,key) ? obj[key] : undefined;
      const next = reconcile(own(base),own(local),own(latest),force,depth+1);
      if (next !== undefined) result[key] = next;
    }
    return result;
  }
  // Never splice two versions of a note, list or chat together.
  if (force) return local;
  throw new Conflict();
}

export function writeTransaction(storage, entries) {
  const before = new Map();
  try {
    for (const [key,value] of entries) {
      const prior = storage.getItem(key);
      if (prior === value) continue;
      if (value === null) storage.removeItem(key);
      else storage.setItem(key,value);
      before.set(key,prior);
    }
  } catch (error) {
    // Free new values first so a full origin has room to restore the old values.
    for (const key of before.keys()) storage.removeItem(key);
    for (const [key,value] of before) if (value !== null) storage.setItem(key,value);
    throw error;
  }
}

export function createDashboardStore({keys, modifiedKey, download, onSave}) {
  const baseline = new Map(keys.map(key=>[key,localStorage.getItem(key)]));
  const pending = new Map();
  const status = document.getElementById('save-status');
  const message = status.querySelector('span');
  const save = status.querySelector('[data-save]');
  const backup = status.querySelector('[data-backup]');
  const reload = status.querySelector('[data-reload]');
  let conflict = false, stale = false, dirty = false;
  let typing, idleTimer, maxTimer;
  const temporary=localStorage.temporary===true;

  if (temporary) {
    status.classList.add('temporary');
  }
  function render() {
    if (temporary) {
      status.hidden=false;
      status.classList.add('unsaved');
      save.hidden=!recovery;
      reload.hidden=true;
      backup.hidden=false;
      if (recovery) {
        message.textContent='Recovery preview. Some saved data was unreadable ('+recovery.issues.join(', ')+'). Your original is unchanged.';
        save.textContent='Save recovered copy';
      } else message.textContent='Temporary dashboard. Browser storage is blocked or full. Download a copy before leaving.';
      return;
    }
    status.hidden = !pending.size && !stale;
    save.hidden = backup.hidden = !pending.size;
    reload.hidden = !stale && !conflict;
    status.classList.toggle('unsaved', !!pending.size);
    message.textContent = !pending.size ? 'Another tab changed your dashboard.'
      : conflict ? 'Both tabs edited the same item. Save your version or reload the other one.'
      : 'Changes unsaved. Check browser storage or download a copy before leaving.';
    save.textContent = conflict ? 'Keep mine' : 'Retry';
  }
  // Rewriting an album alongside every keystroke can block the main thread
  // for tens of milliseconds. Keep the live notes in the widget map, then
  // write once per burst. Every read, competing write or exit flushes first.
  function saveTyping(key, value) {
    if ((baseline.get(key)?.length || 0) < 128*1024 || temporary || pending.size) {
      return commit({[key]:value});
    }
    if (!typing) maxTimer = setTimeout(flush,1500);
    typing = {[key]:value};
    clearTimeout(idleTimer);
    idleTimer = setTimeout(flush,220);
    return true;
  }
  function flush() {
    if (typing) commit();
  }
  function commit(values = {}, {force = false, tentative = false} = {}) {
    if (typing) {
      clearTimeout(idleTimer);
      clearTimeout(maxTimer);
      if (tentative) {
        flush();
        if (pending.size) return false;
      } else {
        values = {...typing,...values};
        typing = null;
      }
    }
    dirty=true;
    let changed=false;
    const previous = tentative && new Map(pending);
    for (const [key,value] of Object.entries(values)) pending.set(key,JSON.stringify(value));
    try {
      const entries = [];
      for (const [key,desired] of pending) {
        const current = localStorage.getItem(key);
        const base = baseline.get(key);
        if (current === base || current === desired) entries.push([key,desired]);
        else {
          stale = true;
          const parse = text => text === null ? undefined : JSON.parse(text);
          const merged = reconcile(parse(base),parse(desired),parse(current),force);
          entries.push([key,JSON.stringify(merged) ?? null]);
        }
      }
      changed=entries.some(([key,value])=>localStorage.getItem(key)!==value);
      if (changed) entries.push([modifiedKey,String(Math.max(Date.now(),(Number(localStorage.getItem(modifiedKey))||0)+1))]);
      writeTransaction(localStorage,entries);
      // The UI still reflects this tab's values, not the fields merged from elsewhere.
      for (const [key,value] of pending) baseline.set(key,value);
      pending.clear();
      conflict = false;
    } catch (error) {
      if (tentative) {
        pending.clear();
        for (const [key,value] of previous) pending.set(key,value);
      }
      conflict = error instanceof Conflict;
      render();
      return false;
    }
    render();
    if (stale) queueRefresh();
    onSave(changed);
    return true;
  }
  // A timer can keep counting after a different tab paused it. Follow just
  // the live entries in a shared map. Keep drafts and all other entries on
  // their own three-way merge baseline, including pending photo-heavy notes.
  const subscriptions=new Map();
  function followChanges(key,raw) {
    const read=subscriptions.get(key);
    if (!read || pending.has(key)) return false;
    const {items,ids,refresh}=read();
    if (!ids.length) return false;
    if (localStorage.getItem(key)!==raw) return true; // a newer event is queued
    let prior, incoming;
    try {
      prior=JSON.parse(baseline.get(key) || '{}');
      incoming=JSON.parse(raw || '{}');
    } catch {return false;}
    if (!record(prior) || !record(incoming)) return false;
    const changes=[];
    for (const id of ids) {
      const next=incoming[id];
      if (next!==undefined && !record(next)) continue;
      if (equal(prior[id],next) || !equal(items[id],prior[id])) continue;
      if (next===undefined) {
        delete items[id];
        delete prior[id];
      } else items[id]=prior[id]=next;
      changes.push(id);
    }
    const synced=equal(prior,incoming);
    // A refresh can itself commit an expired timer, so advance its baseline first.
    if (synced || changes.length) baseline.set(key,synced ? raw : JSON.stringify(prior));
    for (const id of changes) refresh(id);
    return synced;
  }
  // Apply a complete transaction, never a partial storage event. Wait for
  // the user to finish editing before replacing the rendered document.
  function canRefresh(signingIn=false) {
    return !temporary && !pending.size && !typing && !document.hidden &&
      !document.body.matches('.one-button-edit,.board-dragging') &&
      !document.querySelector('dialog[open],.fullscreen,#widget-settings-modal[aria-hidden=false]') &&
      (signingIn || !document.querySelector('#settings-panel[aria-hidden=false]')) &&
      ![...document.querySelectorAll('input.searchbox')].some(input=>input.value) &&
      !document.activeElement?.matches('input:not(.searchbox),textarea,select,[contenteditable=true]');
  }
  let refreshTimer;
  function queueRefresh() {
    clearTimeout(refreshTimer);
    if (!stale || document.hidden || pending.size) return;
    refreshTimer=setTimeout(()=>{
      if (!stale || pending.size || document.hidden) return;
      if (!canRefresh()) return queueRefresh();
      if ([...baseline].some(([key,value])=>localStorage.getItem(key)!==value)) location.reload();
      else {stale=false;render();}
    },900);
  }
  window.addEventListener('storage',event=>{
    if (event.storageArea !== localStorage || (event.key && !baseline.has(event.key))) return;
    if (!event.key) {
      for (const key of subscriptions.keys()) followChanges(key,null);
    } else if (followChanges(event.key,event.newValue)) return;
    stale = true;
    render();
    queueRefresh();
  });
  document.addEventListener('visibilitychange',()=>{if (document.hidden) flush();else queueRefresh();});
  window.addEventListener('pageshow',queueRefresh);
  window.addEventListener('pagehide',flush);
  window.addEventListener('beforeunload',event=>{
    flush();
    if (!pending.size && !(temporary && dirty)) return;
    event.preventDefault();
    event.returnValue = true;
  });
  save.onclick = async () => {
    if (!recovery) return commit({}, {force:conflict});
    const accepted=await confirmAction('Replace the damaged save?',
      'This saves the dashboard you see here, including any edits. Unreadable entries will be lost. Cancel to keep the original in this browser.',
      'Replace save',{danger:true,download});
    if (!accepted) return;
    try {
      persistRecovery();
      dirty=false;
      location.reload();
    } catch (error) {
      message.textContent=error instanceof Conflict
        ? 'Another tab changed the save. Download this copy before reloading.'
        : 'Could not save the recovered dashboard. Free some browser storage or download a copy.';
      reload.hidden=!(error instanceof Conflict);
    }
  };
  backup.onclick = () => {download();dirty=false;};
  render();
  reload.onclick = () => location.reload();
  return {
    commit,saveTyping,flush,canRefresh,
    follow(key,read){subscriptions.set(key,read);},
    get unsaved(){flush();return temporary || !!pending.size;},
    get(key){flush();return pending.get(key) ?? localStorage.getItem(key);},
  };
}
