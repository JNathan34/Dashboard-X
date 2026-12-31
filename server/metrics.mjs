// Read-only Linux data sources. No Docker socket, privileged container or host exec.
import {readFile,readdir,statfs} from 'node:fs/promises';
import {createConnection} from 'node:net';
import {execFile} from 'node:child_process';
import {promisify} from 'node:util';
import {performance} from 'node:perf_hooks';
import {join} from 'node:path';

const execute=promisify(execFile);
const read=async file=>{try{return (await readFile(file,'utf8')).trim();}catch{return '';}};
const list=async dir=>{try{return await readdir(dir);}catch{return [];}};
const rounded=(v,digits=1)=>Number.isFinite(v)?Number(v.toFixed(digits)):null;
const number=value=>value!=null && value!=='' && Number.isFinite(Number(value)) ? Number(value) : null;
const total=values=>values.some(v=>v!=null) ? values.reduce((a,b)=>a+(b||0),0) : null;
const percent=(part,full)=>part!=null && full>0 ? rounded(100*part/full) : null;
const gb=value=>rounded(value/2**30,2);
export function cpuTicks(raw) {
  const fields=raw.match(/^cpu\s+(.+)$/m)?.[1].trim().split(/\s+/).slice(0,8).map(Number);
  if (!fields?.length || fields.length<4 || !fields.every(Number.isFinite)) return null;
  return {total:total(fields),idle:fields[3]+(fields[4]||0)};
}
export function cpuBusy(before,next) {
  if (!before || !next || before.total>=next.total || next.idle<before.idle) return null;
  return Math.max(0,Math.min(100,percent(next.total-before.total-(next.idle-before.idle),next.total-before.total)));
}
export function memory(raw,swap=false) {
  const values=Object.fromEntries([...raw.matchAll(/^(\w+):\s+(\d+)\s+kB$/gm)].map(([,key,n])=>[key,Number(n)*1024]));
  const total=swap?values.SwapTotal:values.MemTotal;
  const free=swap?values.SwapFree:values.MemAvailable;
  if (!total || free==null || free>total) return null;
  const used=total-free;
  return {percent:percent(used,total),usedGb:gb(used),totalGb:gb(total)};
}
async function gpuData() {
  try {
    const {stdout}=await execute('nvidia-smi',[
      '--query-gpu=name,utilization.gpu,memory.used,memory.total,temperature.gpu,power.draw,fan.speed,clocks.gr,clocks.mem',
      '--format=csv,noheader,nounits'
    ],{timeout:2500});
    const [name,...fields]=stdout.split('\n')[0].split(',').map(s=>s.trim());
    const [usage,used,total,temp,power,fanPercent,coreMHz,memoryMHz]=fields.map(number);
    if (!name || !total) return null;
    return {name,percent:usage,vramUsedMb:used,vramTotalMb:total,vramPercent:percent(used,total),
      temperature:temp,powerWatts:rounded(power),fanPercent,coreMHz,memoryMHz};
  } catch {return null;}
}

export async function sensorData(root) {
  const sensors=[];
  await Promise.all((await list(root)).filter(name=>/^hwmon\d+$/.test(name)).map(async node=>{
    const dir=join(root,node);
    const chip=await read(join(dir,'name'));
    const fields=(await list(dir)).filter(name=>/^(temp|power)\d+_input$/.test(name));
    await Promise.all(fields.map(async name=>{
      const raw=number(await read(join(dir,name)));
      if (raw==null) return;
      const label=await read(join(dir,name.replace('_input','_label')));
      const power=name.startsWith('power');
      const value=raw/(power ? 1e6 : 1e3);
      if (power ? value<0 || value>5000 : value< -30 || value>180) return;
      sensors.push({node,chip,label,power,value});
    }));
  }));
  // Keep the same device selected regardless of asynchronous read order.
  const temps=sensors.filter(s=>!s.power).sort((a,b)=>a.node.localeCompare(b.node,'en',{numeric:true}));
  const get=(labels,devices)=>rounded(temps.find(s=>labels.test(s.label)&&devices.test(s.chip))?.value);
  const cpu=/^(?:coretemp|k10temp|zenpower|cpu_thermal|cpu-thermal)$/i;
  const power=sensors.filter(s=>s.power && cpu.test(s.chip) && /SVI2_P_|Package|^CPU/i.test(s.label));
  return {
    cpu:get(/^(?:Tdie|Package id 0)$/i,cpu)??get(/^(?:Tctl|)$/i,cpu),
    cores:get(/^(?:Tccd1|Core 0)$/i,cpu),
    nvme:get(/^Composite$/i,/nvme/i),
    auxiliary:get(/^Sensor 1$/i,/nvme/i),
    acpi:get(/.*/,/^acpitz$/i),
    control:get(/^Tctl$/i,cpu),
    watts:rounded(total(power.map(s=>s.value))),
  };
}

export function diskStats(info,name) {
  if (!info?.blocks || !(info.bsize>0) || info.bfree==null) return null;
  const used=info.blocks-info.bfree, capacity=used+info.bavail;
  if (!(capacity>0)) return null;
  return {name,usedGb:gb(used*info.bsize),totalGb:gb(capacity*info.bsize),
    freeGb:gb(info.bavail*info.bsize),percent:percent(used,capacity)};
}
async function disks(sources) {
  return Promise.all(sources.map(async ({name,path})=>{
    try {return diskStats(await statfs(path),name) || {name};} catch {return {name};}
  }));
}

async function network(dir) {
  if (!dir) return null;
  const [rx,tx]=await Promise.all(['rx_bytes','tx_bytes'].map(file=>read(join(dir,file))));
  if (number(rx)==null || number(tx)==null) return null;
  return {rx:Number(rx),tx:Number(tx)};
}
function traffic(before,now,seconds) {
  if (!before || !now || !(seconds>0)) return null;
  const speed=key=>now[key]>=before[key]?rounded(8*(now[key]-before[key])/seconds/1e6,2):null;
  return {downMbps:speed('rx'),upMbps:speed('tx')};
}

const field=(text,key)=>number(text.match(new RegExp('^'+key+' (\\d+)$','m'))?.[1]);
async function processes(dir,aliases) {
  if (!dir) return [];
  const result=[];
  const groups=(await list(dir)).filter(s=>/^docker-[0-9a-f]{64}\.scope$/.test(s));
  // Small batches keep a large server from exhausting file descriptors.
  for (let i=0;i<groups.length;i+=12) {
    await Promise.all(groups.slice(i,i+12).map(async scope=>{
      const id=scope.slice(7,19);
      const [cpu,mem,breakdown,io]=await Promise.all(['cpu.stat','memory.current','memory.stat','io.stat']
        .map(file=>read(join(dir,scope,file))));
      const usage=field(cpu,'usage_usec');
      if (usage==null && !mem) return;
      const ram=mem ? Math.max(0,Number(mem)-(field(breakdown,'inactive_file')||0)) : null;
      const ioBytes=fieldName=>total([...io.matchAll(new RegExp(fieldName+'=(\\d+)','g'))].map(m=>Number(m[1])));
      result.push({id,name:aliases?.[id]||'Container '+id.slice(0,8),usage,ramMb:ram==null?null:rounded(ram/2**20),
        read:ioBytes('rbytes'),write:ioBytes('wbytes')});
    }));
  }
  return result;
}
function rates(current,prior,seconds) {
  const before=new Map((prior||[]).map(row=>[row.id,row]));
  return current.map(row=>{
    const old=before.get(row.id);
    const delta=(key,unit)=>seconds>0 && old?.[key]!=null && row[key]!=null && row[key]>=old[key]
      ? rounded((row[key]-old[key])/seconds/unit,2) : null;
    return {id:row.id,name:row.name,cpu:delta('usage',10000),ramMb:row.ramMb,
      readMB:delta('read',1e6),writeMB:delta('write',1e6)};
  }).sort((a,b)=>(b.cpu??-1)-(a.cpu??-1)||(b.ramMb??0)-(a.ramMb??0));
}

// Read only selected NUT measurements. No commands or device identifiers
// from the browser are ever passed to the UPS.
export function readUps({host,port=3493,device='ups'}={}) {
  if (!host || !/^[\w.-]{1,64}$/.test(device)) return null;
  return new Promise(resolve=>{
    const socket=createConnection({host,port});
    let text='';
    const finish=value=>{clearTimeout(timer);socket.destroy();resolve(value);};
    const timer=setTimeout(()=>finish(null),900);
    socket.on('error',()=>finish(null)).on('end',()=>finish(null));
    socket.on('connect',()=>socket.write('LIST VAR '+device+'\n'));
    socket.setEncoding('utf8');
    socket.on('data',chunk=>{
      text+=chunk;
      if (text.length>65536 || text.startsWith('ERR ')) return finish(null);
      if (!text.includes('END LIST VAR '+device+'\n')) return;
      const fields=new Map();
      for (const line of text.split('\n')) {
        const match=line.match(/^VAR (\S+) ([\w.]+) "([^"]*)"$/);
        if (match && match[1]===device) fields.set(match[2],match[3].trim());
      }
      const value=(key,max=1000000)=>{
        const raw=fields.get(key);
        return raw && Number(raw)>=0 && Number(raw)<=max?Number(raw):null;
      };
      const flags=fields.get('ups.status')?.split(/\s+/)||[];
      const status=[['FSD','Shutdown pending'],['LB','Low battery'],['RB','Replace battery'],['OVER','Overload'],
        ['OFF','Off'],['OB','On battery'],['BYPASS','Bypass'],['CHRG','Charging'],['OL','On mains']]
        .find(([key])=>flags.includes(key))?.[1]||'Unknown status';
      finish({status,charge:value('battery.charge',100),runtime:value('battery.runtime'),load:value('ups.load'),
        battery:value('battery.voltage'),input:value('input.voltage'),output:value('output.voltage'),
        frequency:value('input.frequency'),rated:value('ups.realpower.nominal')});
    });
  }).catch(()=>null);
}

// Only collect when an unlocked client requests dashboard metrics. Keep a bounded
// sample window across clients and share one read even on simultaneous refresh.
export function createMetrics(config) {
  let last,inFlight,cache,history=[];
  async function sample() {
    const now=performance.now();
    const [stat,ram,uptime,load,net,sensors,gpu,storage,groups,ups]=await Promise.all([
      read('/proc/stat'),read('/proc/meminfo'),read('/proc/uptime'),read('/proc/loadavg'),
      network(config.networkStats),sensorData('/sys/class/hwmon'),gpuData(),
      disks(config.disks||[]),processes(config.containers,config.names),readUps(config.ups||{})
    ]);
    const ticks=cpuTicks(stat);
    const seconds=last?(now-last.now)/1000:null;
    if (seconds>90) {last=null;history=[];}
    const watts=total([sensors.watts,gpu?.powerWatts]);
    const loads=load.split(/\s+/).slice(0,3).map(number);
    const data={
      collectedAt:Date.now(),ups,
      host:{name:config.name||'My server',uptimeSeconds:number(uptime.split(' ')[0]),load:loads[0],load5:loads[1]??null,load15:loads[2]??null},
      cpu:{percent:cpuBusy(last?.ticks,ticks)},ram:memory(ram),swap:memory(ram,true),gpu,
      network:traffic(last?.net,net,seconds),storage,
      temperatures:{cpu:sensors.cpu,cores:sensors.cores,gpu:gpu?.temperature??null,nvme:sensors.nvme,
        auxiliary:sensors.auxiliary,acpi:sensors.acpi,control:sensors.control},
      power:{cpu:sensors.watts,gpu:gpu?.powerWatts??null,totalWatts:rounded(watts)},
      processes:rates(groups,last?.groups,seconds)
    };
    history.push({at:data.collectedAt,cpu:data.cpu.percent,ram:data.ram?.percent??null,gpu:gpu?.percent??null,vram:gpu?.vramPercent??null,
      'ups-charge':ups?.charge??null,'ups-load':ups?.load??null,'ups-runtime':ups?.runtime??null,
      'ups-voltage':ups?.input??null,'ups-output':ups?.output??null,
      swap:data.swap?.percent??null,load:data.host.load,'gpu-fan':gpu?.fanPercent??null,
      'gpu-clock':gpu?.coreMHz??null,'cpu-power':data.power.cpu,'gpu-power':data.power.gpu,
      down:data.network?.downMbps??null,up:data.network?.upMbps??null,power:data.power.totalWatts,...Object.fromEntries(
        Object.entries(data.temperatures).map(([key,value])=>[key+'-temp',value]))});
    history=history.slice(-60);
    last={now,ticks,net,groups};
    cache={...data,history};
    return cache;
  }
  return ()=>cache && Date.now()-cache.collectedAt<1800
    ? Promise.resolve(cache) : (inFlight??=sample().finally(()=>{inFlight=null;}));
}
