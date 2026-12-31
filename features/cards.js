import {notify,toggleExpanded} from './dialogs.js';
import {localStorage} from './storage.js';

// Card identifiers are stable across old server layouts, backups and the picker.
// Longer names take precedence (cpu-temp before cpu, ai-launcher before ai).
export const toolGroups=[
  ['Planning & habits',[
    ['agenda','Agenda','uil-calendar-range','Upcoming events and dated tasks','today planner list schedule Google Calendar'],
    ['focus','Focus sessions','uil-focus','Alternate focus and breaks','pomodoro timer study'],
    ['habit','Habit tracker','uil-calendar-check','Build a daily streak','routine calendar check in'],
    ['countdate','Count down to a date','uil-calendar-clock','Track a date or milestone','event countdown birthday days'],
    ['progress','Goal','uil-target','Track progress toward a target','progress savings goal'],
    ['counter','Counter','uil-list-plus','Count up or down in steps','tally tracker'],
    ['world','World clock','uil-earth','Show the time in another city','timezone local time zone'],
    ['converter','Unit converter','uil-arrow-left-right','Length, weight, temperature and more','convert measures miles fahrenheit units'],
  ]],
  ['Navigation',[
    ['links','Link collection','uil-bookmark','Group related sites in a list','folder favourites bookmarks shortcuts'],
    ['ai-launcher','Open AI chat','uil-robot','Jump into a full conversation','ask gemini assistant button'],
    ['calendar-launcher','Open calendar','uil-calendar-alt','Open your calendar in one tap','schedule calendar button'],
    ['page-link','Page shortcut','uil-layers','Jump to a particular page','navigation dashboard page'],
    ['page-previous','Previous page','uil-arrow-left','Go back one page','navigation arrow'],
    ['page-next','Next page','uil-arrow-right','Go forward one page','navigation arrow'],
  ]],
];

const liveGroups=[
  ['Private server',[
    ['service-uptime','Service uptime','uil-activity','Live outages and response times','uptime kuma status down offline monitors'],
    ['uptime','Server status','uil-server','Uptime and system load','host uptime'],
    ['cpu','CPU','uil-cpu','Processor usage','cpu load processor utilisation'],
    ['gpu','GPU','uil-monitor','Graphics usage','gpu nvidia graphics'],
    ['ram','Memory','uil-memory-stick','RAM in use and total capacity','ram usage'],
    ['vram','Graphics memory','uil-circuit-board','VRAM in use and capacity','vram GPU memory'],
    ['network','Network','uil-activity','Download and upload rates','traffic internet speed lan'],
    ['storage','Storage','uil-hard-drive','Disk space by drive','drive hdd free space'],
    ['top-processes','Containers','uil-boxes','CPU, RAM and disk activity','processes docker top services'],
    ['load','System load','uil-chart-line','1, 5 and 15 minute averages','load average cpu'],
    ['swap','Swap memory','uil-memory-stick','Used and total swap space','swap usage virtual memory'],
  ]],
  ['UPS',[
    ['ups-charge','UPS battery','uil-zap','Charge, power source and battery voltage','nut backup mains status'],
    ['ups-runtime','UPS runtime','uil-clock','Estimated time on battery','nut backup remaining minutes'],
    ['ups-load','UPS load','uil-chart-line','Output load and rated capacity','nut power watts'],
    ['ups-voltage','UPS voltage','uil-bolt','Input and output voltage','nut mains electricity frequency']
  ]],
  ['Power and cooling',[
    ['power','Power draw','uil-zap','Component power readings','watts cpu gpu consumption'],
    ['cpu-power','CPU power','uil-zap','Processor power draw','watts processor'],
    ['gpu-power','GPU power','uil-zap','Graphics power draw','watts graphics'],
    ['gpu-fan','GPU fan','uil-monitor','Fan speed as a percentage','cooling speed fan graphics'],
    ['gpu-clock','GPU clock','uil-activity','Graphics and memory clocks','frequency MHz GPU'],
  ]],
  ['Temperatures',[
    ['thermals','Temperature overview','uil-thermometer','All sensors and recent peaks','heat thermal temps cooling'],
    ['control-temp','CPU control','uil-thermometer','Tctl temperature for fan control','cpu temperature cooling'],
    ['acpi-temp','ACPI temperature','uil-thermometer','Firmware thermal zone','acpi thermal zone system heat'],
    ['auxiliary-temp','NVMe sensor 1','uil-thermometer','Secondary drive temperature','ssd nvme heat'],
    ['cpu-temp','CPU temperature','uil-thermometer','Processor package sensor','cpu heat'],
    ['core-temp','Core temperature','uil-thermometer','Core or chiplet sensor','core temp heat'],
    ['gpu-temp','GPU temperature','uil-thermometer','Graphics sensor','gpu heat'],
    ['nvme-temp','NVMe temperature','uil-thermometer','Solid state drive sensor','ssd disk heat']
  ]],
  ['Media server',[
    ['plex-recent','Recently added','uil-film','New arrivals in Plex','movies series television shows'],
    ['plex-streams','Now playing','uil-play-circle','Active Plex streams','sessions movies tv'],
    ['overseerr-requests','Media requests','uil-inbox','Review requests in Seerr','overseerr jellyseerr approvals'],
    ['fileflows-queue','FileFlows','uil-list-video','Processing queue and totals','queue transcode video'],
  ]]
];
const entries=[...toolGroups,...liveGroups].flatMap(([,items])=>items);
const registry=new Map(entries.map(item=>[item[0],item]));
const inlineOnly=new Set(['ups-charge','ups-runtime','ups-load','ups-voltage','cpu','ram','gpu','network','uptime','power','cpu-temp','fileflows-queue',
  'load','swap','cpu-power','gpu-power','gpu-fan','gpu-clock','control-temp','acpi-temp','auxiliary-temp']);
const privateTypes=new Set(liveGroups.flatMap(([,items])=>items.map(item=>item[0])));
const ordered=[...registry.keys()].sort((a,b)=>b.length-a.length);
export const cardType=id=>ordered.find(type=>id==='widget-'+type||id.startsWith('widget-'+type+'-'));
export const protectedType=type=>privateTypes.has(type);
export const definition=type=>registry.get(type);
export const toolContent={
  world:['zone'],countdate:['date'],counter:['value','step'],progress:['value','target','step','unit'],
  focus:['phase','running','endsAt','remaining','rounds','focusMins','breakMins'],habit:['days'],
  links:['links'],converter:['category','from','to','amount'],'page-link':['page']
};
export function cardDefaults(type) {
  const meta=definition(type);
  if (!meta) return;
  const values={
    world:{zone:'Europe/London',showSeconds:false,hourFormat:'auto'},
    countdate:{date:''},counter:{value:0,step:1},progress:{value:0,step:1,target:100,unit:''},
    focus:{phase:'work',running:false,endsAt:0,remaining:null,rounds:0,focusMins:25,breakMins:5},
    habit:{days:[]},links:{links:[]},converter:{category:'Length',from:'km',to:'mi',amount:'1'},
    'page-link':{page:'home'},agenda:{range:14},
  };
  return {title:'',transparency:.55,showBorder:true,accentColor:'',fontScale:1,
    ...(protectedType(type)?{chartMode:'area',sort:'cpu',filter:'all',showNames:true,view:'posters'}:values[type])};
}

const enabledKey='dashboard_private_enabled';
const serviceOrigin=()=>document.querySelector('meta[name=dashboard-server]')?.content;
export function setupCards(editor,tools) {
  const shelf=document.getElementById('apps');
  let client,loading;
  function loadClient() {
    if (client) return Promise.resolve(client);
    return loading??=import('./server-access.js').then(module=>{
      client=module.createAccess(editor,serviceOrigin(),tools);
      return client;
    }).catch(()=>{loading=null;notify('Could not load the server connection. Please try again.');});
  }
  const server={
    get unlocked(){return !!client?.unlocked;},
    get groups(){return client?.unlocked ? liveGroups:[];},
    protectedType,
    drive:()=>loadClient().then(access=>access?.drive()),
    signOut:()=>loadClient().then(access=>access?.signOut()),
    show:()=>loadClient().then(access=>access?.show()),
    refresh:()=>client?.refresh()
  };
  const mayConnect=serviceOrigin() || (location.protocol==='https:' && /^\/(index\.html)?$/.test(location.pathname));
  if (mayConnect) {
    // Start only after local shortcuts are usable. A regular start page never
    // waits for a session, a source server, or a third-party identity provider.
    requestAnimationFrame(()=>{
      if (['yes','pending'].includes(localStorage.getItem(enabledKey)) || shelf.querySelector('.live-widget')) {
        loadClient().then(access=>access?.check());
      }
    });
  }
  if (mayConnect) window.addEventListener('storage',e=>{
    if (!client && e.key===enabledKey && e.newValue==='yes') loadClient().then(access=>access?.check());
  });
  function ensure(type,id) {
    const entry=definition(type);
    if (!entry||!id||editor.isWidgetRemoved(id)) return;
    const existing=editor.getWidgetById(id);
    if (existing) return existing;
    const tile=document.createElement('div');
    const live=protectedType(type);
    tile.className='one-button-widget tool-widget'+(live?' live-widget':'');
    tile.dataset.id=id;
    tile.dataset.widgetType=type;
    if (inlineOnly.has(type)) tile.dataset.inlineOnly='';
    if (live && !server.unlocked) tile.classList.add('server-locked');
    tile.setAttribute('aria-label',entry[1]);
    const surface=document.createElement('div');
    surface.className='tool-surface';
    surface.innerHTML=`<div class="tool-heading">
      <i class="uil ${entry[2]}" aria-hidden="true"></i><strong></strong><span class="tool-extra"></span>
      ${inlineOnly.has(type)?'':'<button class="expand-widget" type="button" title="Expand" aria-label="Expand"><i class="uil uil-expand-arrows-alt"></i></button>'}
    </div><div class="tool-content"></div>`;
    tile.append(surface,editor.buildSettingsHandle(entry[1]+' settings'),editor.buildResizeHandle());
    shelf.append(tile);
    tile.addEventListener('dashboard-expansion',()=>tile.refreshTool?.());
    return tile;
  }
  function apply(tile,settings) {
    const type=tile.dataset.widgetType;
    const entry=definition(type);
    const caption=String(settings.title||'').trim()||entry[1];
    tile.setAttribute('aria-label',caption);
    tile.querySelector('.tool-heading strong').textContent=caption;
    tile.style.setProperty('--tool-accent',/^#[a-f0-9]{6}$/i.test(settings.accentColor)?settings.accentColor:'var(--brand-color)');
    tile.style.setProperty('--tool-scale',Math.max(.75,Math.min(1.6,Number(settings.fontScale)||1)));
    if (protectedType(type)) {
      if (server.unlocked) client.render(tile,settings);
      return;
    }
    if (tile.refreshTool) tile.refreshTool();
    else if (!tile.toolPending) {
      tile.toolPending=true;
      import('./tools.js').then(module=>{
        if (tile.isConnected) module.attachTool(tile,editor,tools);
      }).catch(()=>{
        tile.toolPending=false;
        const retry=document.createElement('button');
        retry.textContent='Retry loading';
        retry.onclick=()=>apply(tile,settings);
        tile.querySelector('.tool-content').replaceChildren(retry);
      });
    }
  }
  function destroy(tile) {
    tile?.releaseTool?.();
    if (tile?.classList.contains('live-widget')) client?.remove(tile);
  }
  function sync() {
    server.refresh();
    for (const el of shelf.querySelectorAll('.tool-widget:not(.live-widget)')) el.syncTool?.();
  }
  function launch(type,opener) {
    const workspace=editor.launcher.workspace;
    const choices=editor.getWidgetsByType(type);
    const existing=choices.find(el=>workspace.owns(el.dataset.id)) || (type==='ai'?null:choices[0]);
    const id=existing?.dataset.id || (type==='ai' && editor.savedAssistantId()) || editor.buildUtilityWidgetId(type);
    const tile=existing||editor.ensureUtilityWidget(type,id);
    if (!tile) return;
    if (!editor.layoutById[id]) {
      tile.dataset.launcherOverlay='true';
      if (type==='ai' && !workspace.owns(id)) {
        workspace.placeOnPage(id,workspace.page);
        workspace.persist();
      }
    }
    toggleExpanded(tile,opener);
  }
  return {ensure,apply,destroy,sync,launch,server};
}
