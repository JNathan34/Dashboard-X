import {confirmAction, notify} from './shared.js';

const serviceByType={'service-uptime':'uptime','plex-recent':'media/recent','plex-streams':'media/streams',
  'overseerr-requests':'media/requests','fileflows-queue':'media/queue'};
const periods={uptime:15000,'media/recent':60000,'media/streams':10000,'media/requests':30000,'media/queue':10000,dashboard:4000};
const palette={'ups-charge':'#85e9cc','ups-runtime':'#9cc4ff','ups-load':'#ffce90','ups-voltage':'#c7adff',cpu:'#9cc4ff',ram:'#c7adff',gpu:'#94edc6',vram:'#74e0da',network:'#97d9ff',power:'#ffce90',
  thermals:'#ffbd91',load:'#9cc4ff',swap:'#c7adff','gpu-fan':'#97d9ff','gpu-clock':'#94edc6',
  'cpu-power':'#ffce90','gpu-power':'#ffce90',
  uptime:'#85e9cc',storage:'#95c7ff','plex-recent':'#ffd678','plex-streams':'#ffd678','overseerr-requests':'#c5acff'};
const fmt=(value,digits=1)=>Number.isFinite(value)?value.toLocaleString('en-GB',{maximumFractionDigits:digits}):'–';
const percent=value=>Math.max(0,Math.min(100,Number(value)||0));
const duration=total=>{
  if (!Number.isFinite(total)) return '–';
  const days=Math.floor(total/86400),hours=Math.floor(total/3600)%24,minutes=Math.floor(total/60)%60;
  return (days?days+'d ':'')+hours+'h '+minutes+'m';
};
const size=value=>Number.isFinite(value)?value>=1024?fmt(value/1024,2)+' TiB':fmt(value)+' GiB':'–';
const statusText=value=>!value?'':String(value);
function append(parent,tag,css='',text) {
  const el=document.createElement(tag);
  if (css) el.className=css;
  if (text!=null) el.textContent=text;
  parent.append(el);return el;
}
function action(parent,label,icon,run) {
  const btn=append(parent,'button','tool-btn');
  btn.type='button';
  btn.title=label;btn.setAttribute('aria-label',label);
  if (icon) append(btn,'i','uil '+icon).setAttribute('aria-hidden','true');
  else btn.textContent=label;
  btn.onclick=run;
  return btn;
}
function meter(parent,value,label) {
  const bar=append(parent,'div','live-meter');
  const fill=append(bar,'span');
  fill.style.width=percent(value)+'%';
  bar.setAttribute('role','meter');bar.setAttribute('aria-label',label);
  bar.setAttribute('aria-valuemin','0');bar.setAttribute('aria-valuemax','100');
  bar.setAttribute('aria-valuenow',String(percent(value)));
}
function chart(host,series,mode='area',unit='') {
  if (mode==='number') return;
  const values=series.flat().filter(Number.isFinite);
  if (values.length<2) return;
  const max=Math.max(...values,unit==='%'?100:1)*1.05;
  const min=unit==='°C'?Math.min(...values)-5:0;
  const draw=(parent,tag,attrs)=>{
    const el=document.createElementNS('http://www.w3.org/2000/svg',tag);
    for (const [key,value] of Object.entries(attrs)) el.setAttribute(key,value);
    parent.append(el);return el;
  };
  const svg=draw(host,'svg',{viewBox:'0 0 300 72',preserveAspectRatio:'none',class:'live-trend','aria-hidden':'true'});
  const title=append(host,'span','visually-hidden');
  title.textContent='Range '+fmt(Math.min(...values))+unit+' to '+fmt(Math.max(...values))+unit;
  series.forEach((values,index)=>{
    const points=[];
    for (let i=0;i<values.length;i++) if (Number.isFinite(values[i])) {
      const pos=(i/Math.max(1,values.length-1))*296+2;
      const height=(values[i]-min)/(max-min)*65;
      points.push([pos,69-height]);
    }
    if (points.length<2) return;
    const color=index?'#ffc889':'currentColor';
    const line='M'+points.map(p=>p.map(n=>n.toFixed(1)).join(' ')).join(' L');
    if (mode==='area') draw(svg,'path',{d:line+' V72 H'+points[0][0]+' Z',fill:color,'fill-opacity':'.13'});
    draw(svg,'path',{d:line,stroke:color,'stroke-width':'2','stroke-linejoin':'round','stroke-linecap':'round',
      'vector-effect':'non-scaling-stroke',fill:'none'});
  });
}

const thermalLabels={cpu:'CPU package',cores:'CPU core / chiplet',control:'CPU control · Tctl',
  gpu:'Graphics card',nvme:'NVMe composite',auxiliary:'NVMe sensor 1',acpi:'ACPI zone'};
function thermalOverview(root,{temperatures={},history=[]}) {
  const sensors=Object.keys(thermalLabels).filter(key=>Number.isFinite(temperatures[key]));
  if (!sensors.length) return append(root,'span','tool-empty','No temperature readings');
  const list=append(root,'div','thermal-list');
  for (const title of ['Sensor','Trend','Now','Peak']) append(list,'small','',title);
  for (const key of sensors) {
    const current=temperatures[key];
    const samples=history.map(row=>row[key+'-temp']).filter(Number.isFinite);
    const label=append(list,'span','thermal-label',thermalLabels[key]);
    label.title=label.textContent;
    const trend=append(list,'div','thermal-spark');
    chart(trend,[samples],'line','°C');
    append(list,'strong','',fmt(current)+'°');
    append(list,'span','thermal-peak',fmt(Math.max(current,...samples))+'°');
  }
  append(root,'small','thermal-note',history.length>1?'°C · Peak over the last '+history.length+' readings':'°C · Collecting history…');
}

function metric(root,type,data,prefs) {
  const {cpu,ram,gpu,network,power,temperatures,host,history=[]}=data;
  const temp=type.endsWith('-temp');
  const ups=data.ups;
  const info={
    'ups-charge':[ups?.charge,'%',ups?.status+(ups?.battery!=null?' · '+fmt(ups.battery)+' V':'')],
    'ups-runtime':[ups?.runtime==null?null:ups.runtime<60?ups.runtime+'s':duration(ups.runtime),'','Estimated · '+ups?.status],
    'ups-load':[ups?.load,'%',ups?.rated!=null?'Rated capacity · '+ups.rated+' W':ups?.status],
    'ups-voltage':[ups?.input,'V','Input'+(ups?.frequency!=null?' · '+fmt(ups.frequency)+' Hz':'')],
    uptime:[duration(host.uptimeSeconds),'',host.name+' · Load '+fmt(host.load,2)],
    cpu:[cpu?.percent,'%','1 min load  '+fmt(host.load,2)],
    gpu:[gpu?.percent,'%',gpu?.name],
    ram:[ram?.percent,'%',ram?size(ram.usedGb)+' / '+size(ram.totalGb):''],
    vram:[gpu?.vramPercent,'%',gpu?fmt(gpu.vramUsedMb,0)+' / '+fmt(gpu.vramTotalMb,0)+' MiB':''],
    load:[host.load,'1 min','5 min  '+fmt(host.load5,2)+'  ·  15 min  '+fmt(host.load15,2)],
    swap:[data.swap?.percent,'%',data.swap?size(data.swap.usedGb)+' / '+size(data.swap.totalGb):''],
    'cpu-power':[power?.cpu,'W','Processor'],
    'gpu-power':[power?.gpu,'W',gpu?.name],
    'gpu-fan':[gpu?.fanPercent,'%',gpu?.name],
    'gpu-clock':[gpu?.coreMHz,'MHz',gpu?.memoryMHz!=null?'Memory  '+fmt(gpu.memoryMHz,0)+' MHz':gpu?.name],
    network:[network?.downMbps,'Mbps','↓ Download'],
    power:[power?.totalWatts,'W',[power?.cpu!=null?'CPU '+fmt(power.cpu)+' W':'',power?.gpu!=null?'GPU '+fmt(power.gpu)+' W':''].filter(Boolean).join('  ·  ')],
  };
  const sensor=type==='core-temp'?'cores':type.split('-')[0];
  const [value,unit,detail]=temp?[temperatures?.[sensor],'°C',thermalLabels[sensor]]:info[type];
  const main=append(root,'div','metric-body');
  if (value==null) {
    append(main,'span','tool-empty',history.length<2 && ['cpu','network'].includes(type)?'Measuring…':type.startsWith('ups-')?ups?'Reading unavailable':'UPS unavailable':'Sensor unavailable');
    return;
  }
  const numbers=append(main,'div','metric-values');
  function statistic(value,unit,detail) {
    const line=append(numbers,'div','metric-stat');
    const pair=append(line,'div','metric-pair');
    append(pair,'b','',typeof value==='string'?value:fmt(value,type==='network'||type==='load'?2:1));
    if (unit) append(pair,'span','',unit);
    if (detail) append(line,'small','',detail);
  }
  statistic(value,unit,detail);
  if (type==='network') statistic(network.upMbps,unit,'↑ Upload');
  if (type==='ups-voltage' && ups.output!=null) statistic(ups.output,'V','Output');
  const keys=type==='ups-voltage'?['ups-voltage','ups-output']:type==='network'?['down','up']:[type==='core-temp'?'cores-temp':type];
  if (type!=='uptime') chart(main,keys.map(key=>history.map(row=>row[key])),prefs.chartMode,unit);
  else {
    const value=new Date(data.collectedAt-host.uptimeSeconds*1000);
    if (Number.isFinite(value.valueOf())) append(main,'small','live-start','Since '+value.toLocaleString('en-GB',{dateStyle:'medium',timeStyle:'short'}));
  }
  if (prefs.chartMode!=='number' && !main.querySelector('svg') && unit==='%') meter(main,value,'Usage');
}
function disks(root,data) {
  const grid=append(root,'div','disk-readings');
  if (!data.storage.length) append(grid,'span','tool-empty','No drives configured.');
  for (const drive of data.storage) {
    const row=append(grid,'div','disk-item');
    append(row,'strong','',drive.name);
    if (drive.percent==null) {append(row,'small','','Unavailable');continue;}
    append(row,'span','',fmt(drive.percent)+'%');
    meter(row,drive.percent,drive.name);
    append(row,'small','',size(drive.freeGb)+' free of '+size(drive.totalGb));
    if (drive.percent>90) row.classList.add('is-full');
  }
}
function containers(root,data,prefs,save) {
  const sort=prefs.sort;
  const list=data.processes.slice().sort((a,b)=>(b[sort]??-1)-(a[sort]??-1));
  if (!list.length) {append(root,'span','tool-empty','No container readings.');return;}
  const table=append(root,'table','server-processes');
  const columns=[['name','Container'],['cpu','CPU'],['ramMb','Memory'],['readMB','Read'],['writeMB','Write']];
  const head=append(append(table,'thead'),'tr');
  for (const [key,title] of columns) {
    const th=append(head,'th');
    th.scope='col';
    if (key==='name') {th.textContent=title;continue;}
    if (key===sort) th.setAttribute('aria-sort','descending');
    const sortButton=action(th,title,null,()=>save({sort:key}));
    sortButton.dataset.key=key;
    sortButton.className='process-sort';
    sortButton.title='Sort by '+title;
  }
  const body=append(table,'tbody');
  for (const row of list) {
    const line=append(body,'tr');
    const name=append(line,'th','',row.name);
    name.title=row.name;
    name.scope='row';
    const values=[fmt(row.cpu)+'%',row.ramMb>=1024?fmt(row.ramMb/1024,2)+' GiB':fmt(row.ramMb,0)+' MiB',
      fmt(row.readMB,2)+' MB/s',fmt(row.writeMB,2)+' MB/s'];
    values.forEach((value,i)=>{
      const cell=append(line,'td','',value);
      cell.dataset.label=columns[i+1][1];
      cell.title=value;
    });
  }
}
function serviceStatus(root,{items,observed}) {
  if (!items.length) return append(root,'div','tool-empty','No active monitors');
  const list=append(root,'div','uptime-list');
  for (const item of items) {
    const row=append(list,'div','uptime-row');
    row.dataset.state=item.state;
    const title=append(row,'strong','',item.name);
    title.title=item.name;
    append(row,'span','',item.state);
    const down=item.state==='Down' && item.since;
    const at=down?item.since:item.checked;
    if (at) {
      const time=new Date(at);
      const today=time.toDateString()===new Date(observed).toDateString();
      const label=time.toLocaleString(undefined,{...today?{}:{month:'short',day:'numeric'},hour:'2-digit',minute:'2-digit'});
      append(row,'small','',(down?'Down since ':'Checked ')+label+(item.ms!=null?' · '+fmt(item.ms,0)+' ms':'')).title=time.toLocaleString();
    } else append(row,'small','','No check recorded');
  }
}
function itemLabel(type,data) {
  if (type==='service-uptime') {
    const down=data.items.filter(item=>item.state==='Down').length;
    const up=data.items.filter(item=>item.state==='Up').length;
    return down?down+' down':data.items.length?up+' of '+data.items.length+' up':'';
  }
  if (type==='fileflows-queue') return data.active+' active · '+data.queued+' queued';
  if (type==='overseerr-requests') return data.pending==null?data.total+' total':data.pending+' pending';
  if (type==='plex-streams') return data.total+(data.total===1?' stream':' streams');
  return '';
}
function media(root,type,data,prefs,{target,manage}) {
  const isRequests=type==='overseerr-requests';
  const queue=type==='fileflows-queue';
  const shelf=type==='plex-recent' && prefs.view!=='list';
  const list=append(root,'div',shelf?'media-posters':'media-rows');
  const items=isRequests && prefs.filter==='pending'?data.items.filter(item=>item.status==='Pending'):data.items;
  if (queue) {
    const counters=append(list,'div','media-counts');
    for (const [name,value] of [['Processing',data.active],['Queued',data.queued],['Finished',data.finished],['Failed',data.failed]]) {
      const item=append(counters,'div');
      append(item,'strong','',fmt(value,0));
      append(item,'small','',name);
    }
  }
  if (!items.length) {
    append(list,'div','tool-empty',queue?'The queue is empty.':isRequests?'No matching requests.':type==='plex-streams'?'Nothing is playing.':'Nothing added yet.');
  }
  for (const item of items) {
    const row=append(list,'div','media-item');
    const link=append(row,/^https?:\/\//.test(item.url)?'a':'div','media-link');
    if (link.tagName==='A') {
      link.href=item.url;link.target=target;link.rel='noopener noreferrer';link.dataset.target='';
      link.dataset.key='media-'+item.id;
    }
    if (!queue) {
      const wrap=append(link,'span','media-art');
      append(wrap,'i','uil uil-film').setAttribute('aria-hidden','true');
      if (/^api\/(?:plex|tmdb)-art\?path=/.test(item.poster)) {
        const img=append(wrap,'img');
        img.alt='';img.loading='lazy';img.decoding='async';img.onerror=()=>img.remove();img.src='/'+item.poster;
      }
    }
    const label=append(link,'div','media-text');
    const heading=type==='plex-streams'?append(label,'div','stream-heading'):label;
    const title=append(heading,'strong','',item.title);
    title.title=item.title;
    if (type==='plex-streams') {
      const viewer=append(heading,'span','stream-viewer');
      append(viewer,'i','uil uil-user').setAttribute('aria-hidden','true');
      const name=append(viewer,'bdi','',item.username||'Unknown viewer');
      viewer.title='Viewer: '+name.textContent;
    }
    const detail=[item.subtitle,isRequests&&prefs.showNames&&statusText(item.requestedBy),statusText(item.state)].filter(Boolean);
    append(label,'small','',detail.join(' · '));
    if (Number.isFinite(item.progress)) meter(label,item.progress,'Progress');
    if (isRequests) {
      const badge=append(label,'span','request-state',item.status);
      badge.dataset.status=item.status;
      if (item.status==='Pending' && data.canManage) {
        const controls=append(row,'div','request-actions');
        for (const [key,title,icon] of [['approve','Approve','uil-check'],['decline','Decline','uil-times']]) {
          action(controls,title+' '+item.title,icon,()=>manage(item,key)).dataset.key=key+item.id;
        }
      }
    }
  }
}


// One timer and one in-flight fetch per source, however many pages use it.
// Off-screen cards do not initiate requests. Private values stay in memory.
export function createLive({request,linkTarget,expired,save}) {
  const channels=new Map(),tiles=new Map();
  let version=0,frame;
  const observer=new IntersectionObserver(entries=>{
    for (const entry of entries) {
      const state=tiles.get(entry.target);
      if (state) state.visible=entry.isIntersecting;
    }
    refresh();
  },{rootMargin:'70px'});
  function channel(key) {
    if (!channels.has(key)) channels.set(key,{key,timer:null,pending:false,data:null,time:0});
    return channels.get(key);
  }
  async function manage(item,key) {
    const stamp=version;
    const decision=key==='approve'?'Approve':'Decline';
    if (!await confirmAction(decision+' request?',item.title+' · This will update the live request on your server.',decision,{danger:key==='decline'})) return;
    if (stamp!==version || !Number.isInteger(item.id)) return;
    try {
      await request('media-request/'+item.id+'/'+key,{});
      if (stamp!==version) return;
      notify('Request updated.');
      const source=channel('media/requests');
      source.time=0;
      source.data=null;
      refresh();
    } catch (error) {
      if (stamp!==version) return;
      if (error.status===401) return expired();
      notify('Could not update the request. Refresh the list and try again.');
    }
  }
  function draw(tile,prefs,source) {
    const type=tile.dataset.widgetType;
    const content=tile.querySelector('.tool-content');
    const extra=tile.querySelector('.tool-extra');
    const prior=content.contains(document.activeElement)?document.activeElement.dataset.key:null;
    const scrolling=()=>type==='top-processes' ? content.querySelector('tbody')||content : content;
    const y=scrolling().scrollTop,x=content.scrollLeft;
    const fragment=document.createDocumentFragment();
    const {data}=source;
    if (source.error) {
      const fallback=append(fragment,'div','tool-empty');
      append(fallback,'span','','Source unavailable');
      action(fallback,'Retry',null,()=>{source.time=0;refresh();});
    } else if (!data) {
      append(fragment,'span','tool-empty','Connecting…');
    } else if (type==='storage') disks(fragment,data);
    else if (type==='thermals') thermalOverview(fragment,data);
    else if (type==='top-processes') containers(fragment,data,prefs,patch=>save(tile,patch));
    else if (type==='service-uptime') serviceStatus(fragment,data);
    else if (serviceByType[type]) media(fragment,type,data,prefs,{target:linkTarget(),manage});
    else metric(fragment,type,data,prefs);
    content.replaceChildren(fragment);
    scrolling().scrollTop=y;content.scrollLeft=x;
    if (prior) content.querySelector('[data-key="'+CSS.escape(prior)+'"]')?.focus({preventScroll:true});
    extra.textContent=data?itemLabel(type,data):'';
    tile.classList.toggle('live-ready',!!data);
    extra.title=data?'Updated '+new Date(source.time).toLocaleTimeString():'';
    const entry=tiles.get(tile);
    if (entry) entry.seen=source.time;
  }
  function hasView(tile,state) {
    return tile.isConnected && (state.visible||tile.classList.contains('fullscreen')) &&
      !tile.classList.contains('server-locked') && !document.hidden && tile.getClientRects().length>0;
  }
  function schedule() {
    frame=null;
    const visible=new Set();
    for (const [tile,state] of tiles) {
      if (!tile.isConnected) {remove(tile);continue;}
      if (!hasView(tile,state)) continue;
      const source=channel(state.key);
      visible.add(source);
      if (state.seen!==source.time) draw(tile,state.prefs,source);
    }
    for (const source of channels.values()) {
      clearTimeout(source.timer);
      if (source.pending || !visible.has(source)) continue;
      const remaining=(source.error?15000:periods[source.key])-(Date.now()-source.time);
      if (remaining>0) source.timer=setTimeout(refresh,remaining);
      else poll(source);
    }
  }
  async function poll(source) {
    source.pending=true;
    const stamp=version;
    try {
      const data=await request(source.key);
      if (stamp!==version) return;
      if (!data || (source.key==='dashboard'?!data.host:!Array.isArray(data.items))) throw Error();
      // Avoid replacing a media row and its image when nothing has changed.
      const same=source.key!=='dashboard' && source.data && JSON.stringify(source.data)===JSON.stringify(data);
      source.data=data;
      source.time=Date.now();
      source.error=false;
      if (same) for (const [tile,state] of tiles) {
        if (state.key===source.key && hasView(tile,state)) state.seen=source.time;
      }
    } catch (error) {
      if (stamp!==version) return;
      if (error.status===401) return expired();
      source.error=true;
      source.data=null;
      source.time=Date.now();
    } finally {
      source.pending=false;
      if (stamp===version) refresh();
    }
  }
  function refresh() {
    if (tiles.size && !frame && !document.hidden) frame=requestAnimationFrame(schedule);
  }
  function render(tile,prefs) {
    const type=tile.dataset.widgetType;
    const key=serviceByType[type]||'dashboard';
    if (!tiles.has(tile)) {
      tiles.set(tile,{key,prefs,visible:false,seen:-1});
      observer.observe(tile);
    }
    const state=tiles.get(tile);
    state.prefs=prefs;
    if (!/^#[a-f0-9]{6}$/i.test(prefs.accentColor))
      tile.style.setProperty('--tool-accent',palette[type]||(type.endsWith('-temp')?'#ffb88a':'var(--brand-color)'));
    draw(tile,prefs,channel(key));
    refresh();
  }
  function remove(tile) {
    observer.unobserve(tile);
    tiles.delete(tile);
    if (!tiles.size) pause();
    else refresh();
  }
  function pause() {
    if (frame) cancelAnimationFrame(frame);
    frame=null;
    for (const source of channels.values()) clearTimeout(source.timer);
  }
  function clear() {
    version++;pause();
    observer.disconnect();
    tiles.clear();
    channels.clear();
  }
  return {render,refresh,pause,remove,clear};
}
