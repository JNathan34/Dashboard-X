import {slices} from './board-layout.js';
import {scattered} from './legacy-layout.js';

export const pagesKey='dashboard_workspace_v1';
const plain=v=>v && typeof v==='object' && !Array.isArray(v);
const safe=id=>typeof id==='string' && id.length>0 && id.length<=256 && !Object.hasOwn(Object.prototype,id) && id!=='prototype';
const coords=b=>plain(b) && ['x','y','w','h'].every(k=>Number.isFinite(b[k]) && b[k]>=0 && b[k]<1e7) && b.w>0 && b.h>0 &&
  ['baseW','baseH'].every(k=>b[k]==null || Number.isFinite(b[k]) && b[k]>0 && b[k]<1e7) &&
  (b.locked==null||typeof b.locked==='boolean') && (b.z==null||Number.isInteger(b.z)&&b.z>=1&&b.z<=38);
const label=value=>typeof value==='string' && !!value.trim() && value.length<=100;
const interfaceFields=new Set(['page','iconSource','libraryIcon','labelBubble','labelSizeMode','labelSize','openTarget','labelVisibility','labelColorMode','labelColor','fontSize','iconScale','showBorder','transparency',
  'showSeconds','timeFormat','showDate','customSurface','classicStyle','view','detailLevel','fontScale','wide','chartMode','accentColor']);
export function layoutAppearance(prefs) {
  return Object.fromEntries(Object.entries(prefs||{}).filter(([key,val])=>interfaceFields.has(key)&&
    (key!=='iconSource'||['library','default','standard'].includes(val))&&
    (key!=='libraryIcon'||/^(art|mark|site)-[a-z0-9-]{1,48}$/.test(val))&&
    ['string','boolean','number'].includes(typeof val) && String(val).length<100));
}
const appearance=value=>plain(value) && Object.keys(layoutAppearance(value)).length===Object.keys(value).length;
function validLink(app) {
  if (!plain(app)||typeof app.url!=='string'||typeof app.name!=='string'||(app.group!=null&&typeof app.group!=='string')) return false;
  try {
    const url=new URL(app.url);
    return ['https:','http:'].includes(url.protocol)&&!!url.hostname&&!url.username&&!url.password;
  } catch {return false;}
}

export function emptyWorkspace() {
  return {version:1,pages:[{id:'home',name:'Home'}],start:'home',assigned:{},views:{home:{}},layouts:[]};
}
export function validView(view) {
  return plain(view) &&
    (view.arrangement==null || slices.includes(view.arrangement)) &&
    (view.columns==null || Number.isInteger(view.columns) && view.columns>=2 && view.columns<=10) &&
    (view.phoneColumns==null || Number.isInteger(view.phoneColumns) && view.phoneColumns>=2 && view.phoneColumns<=3) &&
    (view.tabletColumns==null || Number.isInteger(view.tabletColumns) && view.tabletColumns>=2 && view.tabletColumns<=10) &&
    (view.gap==null || Number.isFinite(view.gap) && view.gap>=6 && view.gap<=28) &&
    (view.rows==null || Array.isArray(view.rows) && view.rows.length<=100 && view.rows.every(row=>
      plain(row) && Array.isArray(row.cards) && row.cards.length<=80 && row.cards.every(safe) &&
      Number.isFinite(row.h) && row.h>=50 && row.h<=2000 && Number.isFinite(row.w) && row.w>=100 && row.w<=5000 &&
      (row.weights==null || Array.isArray(row.weights) && row.weights.length===row.cards.length && row.weights.every(n=>Number.isInteger(n)&&n>=1&&n<=100)))) &&
    (view.simple==null || typeof view.simple==='boolean') &&
    (!view.mode || ['grid','auto','free'].includes(view.mode)) &&
    (!view.policy || ['swap','push','layer'].includes(view.policy)) &&
    (view.scene==null || (typeof view.scene==='string' && /^online-(?:[0-9]|[12]\d|3[0-4])$/.test(view.scene)) || ['','alpine','aurora','dunes','midnight','scene-the-night-is-coming','scene-tufa-at-night','scene-bonzai-rock-sunset','scene-golden-gate-afternoon','scene-horseshoe-bend-sunset','scene-sierra-heavens','scene-lone-pine-sunset','scene-ripples'].includes(view.scene)) &&
    (!view.style || ['glass','brand'].includes(view.style)) &&
    (!view.preset || ['focus','pack','everyday','blank','server','plan'].includes(view.preset)) &&
    (!view.legacy || plain(view.legacy) && Object.entries(view.legacy).every(([id,box])=>safe(id)&&coords(box))) &&
    slices.every(slice=>view[slice]==null || plain(view[slice]) &&
      Object.entries(view[slice]).every(([id,box])=>safe(id)&&coords(box)));
}
export function validLayout(item) {
  if (!plain(item)||!safe(item.id)||!label(item.name)||!validView(item.view)||!Array.isArray(item.slots)) return false;
  const ids=new Set();
  for (const entry of item.slots) {
    if (!plain(entry)||!safe(entry.id)||ids.has(entry.id)||!safe(entry.type)||!/^[a-z][\w-]*$/.test(entry.type)) return false;
    if (entry.appearance!=null && !appearance(entry.appearance)) return false;
    if (entry.appearance?.page!=null && (entry.type!=='page-link'||!safe(entry.appearance.page))) return false;
    if (entry.type==='app'?!validLink(entry.app):entry.app!=null) return false;
    ids.add(entry.id);
  }
  return true;
}
export function validWorkspace(value) {
  if (!plain(value)||value.version!==1||!Array.isArray(value.pages)||!value.pages.length||!plain(value.assigned)
      ||!plain(value.views)||!Array.isArray(value.layouts)||!value.layouts.every(validLayout)) return false;
  if (value.pages[0]?.id!=='home'||new Set(value.layouts.map(l=>l.id)).size!==value.layouts.length) return false;
  if (value.archived!=null && !Array.isArray(value.archived)) return false;
  if (value.start!=='last' && !value.pages.some(item=>item?.id===value.start)) return false;
  const ids=new Set();
  for (const page of [...value.pages,...(value.archived||[])]) {
    if (!plain(page)||!safe(page.id)||ids.has(page.id)||!/^[a-zA-Z0-9_-]+$/.test(page.id)||
        page.id==='last'||!label(page.name)||!Object.hasOwn(value.views,page.id)||!validView(value.views[page.id])) return false;
    ids.add(page.id);
  }
  return Object.entries(value.assigned).every(([id,page])=>safe(id)&&ids.has(page));
}

const isChat=id=>/^widget-ai(?:-\d+)*$/.test(id);

// Earlier conversions gave the assistant opened from search a synthetic
// three-by-three card. Only retire that placeholder when there was no
// original placement and the user hasn't placed it on any device since.
function repairChatSlots(storage,workspace) {
  const key='dashboard_single_button_layout';
  let slots;
  try {slots=JSON.parse(storage.getItem(key));} catch {return;}
  if (!plain(slots)) return;
  let changed=false;
  for (const [id,b] of Object.entries(slots)) {
    if (!isChat(id) || b?.x!==0 || b.y!==0 || b.w!==3 || b.h!==3) continue;
    const view=workspace.views[workspace.assigned[id]||'home'];
    if (!view?.legacy || view.legacy[id] || view.phone?.[id] || view.tablet?.[id]) continue;
    if (view.desktop?.[id]) {
      // A misplaced chat was packed alongside the displaced search row.
      const search=Object.keys(view.legacy).find(k=>/^widget-search(?:-\d+)*$/.test(k));
      if (!scattered(view) || view.desktop[id].locked || view.desktop[id].y!==view.desktop[search].y) continue;
    }
    delete slots[id];
    changed=true;
  }
  if (changed) storage.setItem(key,JSON.stringify(slots));
}

// The original server edition reused IDs on every page. Give each object one
// stable ID across the workspace, including duplicates of the same app. Keep
// all page contents just once, in the existing transactional widget store.
export function convertPages(legacy,normalize,visible) {
  if (!Array.isArray(legacy?.pages) || !legacy.pages.length) throw Error('Invalid pages');
  const workspace=emptyWorkspace(),apps=[],widgetSettings=Object.create(null),widgetLayout=Object.create(null);
  const used=new Set();
  const nextId=key=>{
    let id=key,suffix=2;
    while (used.has(id)) id=key+'-'+suffix++;
    used.add(id);
    return id;
  };
  legacy.pages.forEach((page,i)=>{
    const pageId=i?'imported-'+i:'home';
    const source=page.id===legacy.activePageId && visible?{...page.state,...visible}:page.state;
    if (!plain(source)) throw Error('Invalid page');
    const name=String(page.name||'Page '+(i+1)).slice(0,60);
    const legacyMap=Object.create(null);
    workspace.pages[i]={id:pageId,name};
    workspace.views[pageId]={mode:'grid',legacy:legacyMap,style:'glass'};
    if (page.id===legacy.activePageId) workspace.start=pageId;
    const add=(key,app)=>{
      if (!safe(key)) throw Error('Invalid card name');
      const prefs=source.widgetSettings?.[key]||{};
      if (prefs.removed===true && !app) return;
      const id=nextId(key);
      if (pageId!=='home') workspace.assigned[id]=pageId;
      const old=source.widgetLayout?.[key];
      if (old && ![old.x,old.y,old.w,old.h].every(n=>Number.isFinite(Number(n)))) throw Error('Invalid saved position');
      if (old) {
        const box={x:Math.max(0,Number(old.x)),y:Math.max(0,Number(old.y)),w:Number(old.w),h:Number(old.h)};
        if (!coords(box)) throw Error('Invalid saved size');
        widgetLayout[id]=legacyMap[id]=box;
      } else if (app || !isChat(key)) widgetLayout[id]={x:0,y:0,w:3,h:3};
      widgetSettings[id]={...prefs};
      if (app) apps.push({...app,id});
    };
    const links=normalize(source.apps||[],source.sites||[]);
    for (const [index,app] of links.entries()) add(app.id||'app-'+(index+1),app);
    const types=new Set(Object.keys(source.widgetLayout||{}).filter(id=>id.startsWith('widget-')));
    for (const [key,prefs] of Object.entries(source.widgetSettings||{})) {
      if (key.startsWith('widget-') && (prefs?.notes?.length||prefs?.items?.length||prefs?.conversations?.length||
        prefs?.chatHistory?.length||prefs?.imageUrls?.length||prefs?.imageUrl||prefs?.text||prefs?.html)) types.add(key);
    }
    if (!source.widgetSettings?.['widget-search']?.removed && !types.has('widget-search') && source.classicResponsiveLayout) types.add('widget-search');
    for (const id of types) add(id);
  });
  if (!used.has('widget-search')) widgetSettings['widget-search']={removed:true};
  if (!validWorkspace(workspace)) throw Error('Invalid page collection');
  return {workspace,apps,widgetSettings,widgetLayout,sites:[],responsiveLayout:false};
}

export function migratePages(storage,normalize,issues) {
  // Earlier builds used a browser-side receipt. It is not a server session.
  storage.removeItem('dashboard_server_widget_access_v1');
  const raw=storage.getItem(pagesKey);
  if (raw!==null) {
    let workspace;
    try {workspace=JSON.parse(raw);} catch { /* keep the original in recovery */ }
    if (validWorkspace(workspace)) {
      if (Object.values(workspace.views).some(view=>view?.legacy)) repairChatSlots(storage,workspace);
      return;
    }
    issues.push('pages');
    storage.removeItem(pagesKey);
    return;
  }
  const old=storage.getItem('dashboard_pages_v1');
  if (!old || issues.length) return;
  try {
    const get=(key,fallback)=>JSON.parse(storage.getItem('dashboard_'+key)||'null')??fallback;
    const legacy=JSON.parse(old);
    const current={};
    for (const [name,key] of Object.entries({widgetSettings:'single_widget_settings',widgetLayout:'single_button_layout',apps:'apps_widgets',sites:'sites_widgets'})) {
      if (storage.getItem('dashboard_'+key)!==null) current[name]=get(key,null);
    }
    if (storage.getItem('dashboard_classic_responsive_layout')==='1') current.classicResponsiveLayout=true;
    const converted=convertPages(legacy,normalize,current);
    storage.removeItem('dashboard_pages_v1');
    storage.removeItem('dashboard_classic_responsive_layout');
    storage.setItem(pagesKey,JSON.stringify(converted.workspace));
    storage.setItem('dashboard_apps_widgets',JSON.stringify(converted.apps));
    storage.setItem('dashboard_sites_widgets','[]');
    storage.setItem('dashboard_single_button_layout',JSON.stringify(converted.widgetLayout));
    storage.setItem('dashboard_single_widget_settings',JSON.stringify(converted.widgetSettings));
  } catch {issues.push('saved pages');}
}
