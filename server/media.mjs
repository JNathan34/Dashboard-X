// Talk only to the services set by the operator. No upstream access token,
// raw provider response, filesystem path or request log is returned to browsers.
import {Worker} from 'node:worker_threads';
import {readFile} from 'node:fs/promises';

function cached(fetcher,ttl) {
  let value,pending,at=0;
  const read=async()=>{
    if (pending) return pending;
    if (Date.now()-at<ttl) return value;
    pending=Promise.resolve().then(fetcher).then(result=>{
      value=result;
      at=Date.now();
      return result;
    }).finally(()=>{pending=null;});
    return pending;
  };
  read.clear=()=>{at=0;};
  return read;
}
async function get(url,headers={}) {
  const response=await fetch(url,{headers:{accept:'application/json',...headers},redirect:'error',signal:AbortSignal.timeout(5000)});
  if (!response.ok) throw Error('Service unavailable');
  return response.json();
}
const base=url=>String(url||'').replace(/\/+$/,'');
const text=value=>String(value||'').trim().slice(0,160);
const fileLabel=value=>text(String(value||'').split(/[\\/]/).pop()).replace(/\.[a-z0-9]{2,4}$/i,'');
const imagePath=/^\/library\/metadata\/\d+\/thumb(?:\/\d+)?$/;
const posterPath=/^\/[a-z0-9_-]+\.(?:jpg|webp|png)$/i;
const time=value=>{const [hours,mins,secs]=String(value).split(':').map(Number);return hours*3600+mins*60+secs;};

export function createMedia(config,env=process.env) {
  const plex=base(env.PLEX_URL), requests=base(env.SEERR_URL), flows=base(env.FILEFLOWS_URL);
  const web=config.web||{};
  const credentials=cached(async()=>{
    const [preferences,settings]=await Promise.all([
      env.PLEX_PREFERENCES_PATH?readFile(env.PLEX_PREFERENCES_PATH,'utf8').catch(()=>''):'',
      env.SEERR_SETTINGS_PATH?readFile(env.SEERR_SETTINGS_PATH,'utf8').then(JSON.parse).catch(()=>null):null
    ]);
    return {plex:preferences.match(/\bPlexOnlineToken="([^"]+)"/)?.[1],
      machine:preferences.match(/\bMachineIdentifier="([\w-]+)"/)?.[1],requests:settings?.main?.apiKey};
  },60_000);

  async function plexItems(recent) {
    const keys=await credentials();
    if (!keys.plex || !plex) throw Error('Plex not configured');
    const payload=await get(plex+(recent?'/library/recentlyAdded':'/status/sessions'),
      {'X-Plex-Token':keys.plex,'X-Plex-Container-Start':'0','X-Plex-Container-Size':'32'});
    const container=payload.MediaContainer;
    if (!container) throw Error('No response from Plex');
    const items=(container.Metadata||[]).slice(0,32).map(item=>{
      const episode=item.type==='episode';
      const poster=episode?item.grandparentThumb||item.parentThumb||item.thumb:item.thumb;
      const subtitle=episode?[item.grandparentTitle,'S'+(item.parentIndex??0)+' E'+(item.index??0)]:[item.year,item.type];
      return {id:text(item.ratingKey),title:text(item.title),subtitle:text(subtitle.filter(Boolean).join(' · ')),
        ...(recent?{addedAt:Number(item.addedAt)*1000||null}:{state:text(item.Player?.state),
          username:text(item.User?.username)||text(item.User?.title),
          progress:item.duration?Math.min(100,Math.round(100*(item.viewOffset||0)/item.duration)):null}),
        poster:imagePath.test(poster)?'api/plex-art?path='+encodeURIComponent(poster):'',
        url:web.plex && keys.machine && /^\d+$/.test(item.ratingKey)
          ?base(web.plex)+'/#!/server/'+keys.machine+'/details?key='+encodeURIComponent('/library/metadata/'+item.ratingKey):''};
    });
    return {items,total:container.size??items.length};
  }
  async function requestHeaders() {
    const keys=await credentials();
    if (!requests||!keys.requests) throw Error('Requests not configured');
    return {'X-Api-Key':keys.requests};
  }
  const titles=new Map();
  async function details(id,headers) {
    if (!titles.has(id)) {
      if (titles.size>=240) titles.delete(titles.keys().next().value);
      titles.set(id,cached(async()=>{
        const entry=await get(requests+'/api/v1/'+id,headers);
        return {title:text(entry.title||entry.name),poster:entry.posterPath,year:text(entry.releaseDate||entry.firstAirDate).slice(0,4)};
      },3*3600_000));
    }
    return titles.get(id)().catch(()=>({}));
  }
  async function requestList() {
    const headers=await requestHeaders();
    const requestPage=filter=>get(requests+'/api/v1/request?take=20&skip=0&sort=added&filter='+filter,headers);
    const [recent,pending]=await Promise.all([requestPage('all'),requestPage('pending').catch(()=>null)]);
    if (!Array.isArray(recent.results)) throw Error('Request list unavailable');
    const merged=new Map([...recent.results,...pending?.results||[]].map(item=>[item.id,item]));
    const rows=[...merged.values()].sort((a,b)=>Date.parse(b.createdAt)-Date.parse(a.createdAt));
    const items=[];
    for (let i=0;i<rows.length;i+=4) {
      items.push(...await Promise.all(rows.slice(i,i+4).map(async entry=>{
        const type=entry.type==='tv'?'tv':'movie';
        const mediaId=Number(entry.media?.tmdbId);
        const path=type+'/'+mediaId;
        const meta=mediaId>0?await details(path,headers):{};
        const mediaStatus=entry.is4k?entry.media?.status4k:entry.media?.status;
        const status=({1:'Pending',3:'Declined',4:'Failed',5:'Available'})[entry.status]||
          ({3:'Downloading',4:'Partially available',5:'Available',6:'Deleted'})[mediaStatus]||'Approved';
        return {id:Number(entry.id),type,title:meta.title||(type==='tv'?'TV request':'Film request'),
          requestedBy:text(entry.requestedBy?.displayName||entry.requestedBy?.username),
          subtitle:[type==='tv'?'TV':'Film',meta.year].filter(Boolean).join(' · '),status,
          poster:posterPath.test(meta.poster)?'api/tmdb-art?path='+encodeURIComponent(meta.poster):'',
          url:web.requests && mediaId>0?base(web.requests)+'/'+path:''};
      })));
    }
    return {items,total:recent.pageInfo?.results??recent.results.length,pending:pending?.pageInfo?.results??null,
      canManage:config.manageRequests===true};
  }

  async function progress(id) {
    if (!/^[\w-]{1,80}$/.test(id)) return null;
    const result=await fetch(flows+'/api/library-file/'+id+'/log',{signal:AbortSignal.timeout(3000),redirect:'error'});
    if (!result.ok || Number(result.headers.get('content-length'))>4_000_000) return null;
    const log=await result.text();
    const elapsed=time([...log.matchAll(/\btime=\s*(\d+:\d+:[\d.]+)/gi)].at(-1)?.[1]);
    const duration=time(log.match(/Duration:\s*(\d+:\d+:[\d.]+)/i)?.[1]);
    return duration>0 && elapsed>=0 ? Math.min(99.9,Math.round(elapsed/duration*1000)/10) : null;
  }
  async function queue() {
    if (env.FILEFLOWS_DATABASE) {
      const result=await new Promise((resolve,reject)=>{
        const worker=new Worker(new URL('./queue.mjs',import.meta.url),{workerData:env.FILEFLOWS_DATABASE});
        const limit=setTimeout(()=>{reject(Error('Queue timed out'));worker.terminate();},3500);
        worker.once('message',resolve);
        worker.once('error',reject);
        worker.once('exit',()=>{clearTimeout(limit);reject(Error('Queue closed'));});
      });
      result.items.forEach(item=>{item.url=web.fileflows||'';});
      return result;
    }
    if (!flows) throw Error('FileFlows not configured');
    const [stats,active]=await Promise.all([get(flows+'/api/library-file/status'),get(flows+'/api/library-file/list-all?status=2&page=0')]);
    if (!Array.isArray(stats) || !Array.isArray(active)) throw Error('No queue data');
    const counts=Object.fromEntries(stats.map(stat=>[stat.Status,Number(stat.StatusCount)||0]));
    const items=await Promise.all(active.slice(0,8).map(async file=>({
      id:text(file.u),title:fileLabel(file.dn||file.Name)||'Processing file',subtitle:file.os? (file.os/2**30).toFixed(2)+' GiB':'Processing',
      progress:await progress(file.u).catch(()=>null),url:web.fileflows||''
    })));
    return {items,active:active.length,queued:counts[0]||0,finished:counts[1]||0,failed:counts[-2]||0};
  }

  const providers={recent:cached(()=>plexItems(true),25_000),streams:cached(()=>plexItems(false),5000),
    requests:cached(requestList,20_000),queue:cached(queue,6000)};
  return {
    async read(key) {
      if (!Object.hasOwn(providers,key)) return null;
      return providers[key]();
    },
    async manage(id,action) {
      if (!config.manageRequests || !/^\d+$/.test(id) || !['approve','decline'].includes(action)) return false;
      const headers=await requestHeaders();
      const entry=await get(requests+'/api/v1/request/'+id,headers);
      if (entry.status!==1) return false;
      const response=await fetch(requests+'/api/v1/request/'+id+'/'+action,{method:'POST',headers,redirect:'error',signal:AbortSignal.timeout(6000)});
      providers.requests.clear();
      return response.ok;
    },
    async artwork(type,path) {
      let url,headers;
      if (type==='plex' && imagePath.test(path)) {
        const token=(await credentials()).plex;
        if (!token || !plex) return null;
        url=plex+'/photo/:/transcode?'+new URLSearchParams({width:'234',height:'350',minSize:'1',url:path});
        headers={'X-Plex-Token':token};
      } else if (type==='tmdb' && posterPath.test(path)) url='https://image.tmdb.org/t/p/w185'+path;
      else return null;
      const result=await fetch(url,{headers,redirect:'error',signal:AbortSignal.timeout(5500)});
      const mime=result.headers.get('content-type')?.split(';')[0];
      if (!result.ok || !/^image\/(jpeg|png|webp)$/.test(mime) || Number(result.headers.get('content-length'))>2_000_000) return null;
      const body=Buffer.from(await result.arrayBuffer());
      return body.length<=2_000_000?{mime,body}:null;
    }
  };
}
