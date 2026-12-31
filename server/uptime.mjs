import {readFile,writeFile,rename} from 'node:fs/promises';
import {pathToFileURL} from 'node:url';

const states=['Down','Up','Pending','Maintenance'];
const file='/uptime/current.json';

// Run separately without networking. Only public-facing labels and health
// measurements cross into the dashboard, never monitor URLs or messages.
export function collect(db,now=Date.now()) {
  db.exec('PRAGMA query_only=ON; PRAGMA trusted_schema=OFF; BEGIN');
  try {
    if (db.prepare('SELECT count(*) n FROM user').get().n!==1) throw Error('Expected one owner');
    const rows=db.prepare(`SELECT m.id,substr(m.name,1,81) name,m.interval,h.status,h.ping,
      unixepoch(h.time,'subsec')*1000 checked FROM monitor m
      LEFT JOIN heartbeat h ON h.id=(SELECT id FROM heartbeat WHERE monitor_id=m.id ORDER BY time DESC,id DESC LIMIT 1)
      WHERE m.active=1 LIMIT 501`).all();
    if (rows.length>500) throw Error('Too many monitors');
    const outage=db.prepare(`SELECT unixepoch(time,'subsec')*1000 since FROM heartbeat
      WHERE monitor_id=? AND status=0 AND time>coalesce((SELECT time FROM heartbeat
        WHERE monitor_id=? AND status<>0 ORDER BY time DESC LIMIT 1),'') ORDER BY time LIMIT 1`);
    const items=rows.map(({id,name,interval,status,ping,checked})=>{
      const recent=checked>0 && checked<=now+15000 && now-checked<=Math.max(150000,interval*3000);
      const state=recent && states[status] || 'Unknown';
      const safe=/^[\p{L}\p{N} _.'()&+\[\]-]{1,80}$/u.test(name) &&
        !/password|token|secret|api[_-]?key|www\.|(?:\d+\.){3}\d+|[a-z0-9_-]{32}/i.test(name);
      return {name:safe?name:'Monitor '+id,state,checked,
        ms:state==='Up' && Number.isFinite(ping) && ping>=0?ping:null,
        since:state==='Down'?outage.get(id,id)?.since??null:null};
    });
    const order=['Down','Pending','Unknown','Maintenance','Up'];
    items.sort((a,b)=>order.indexOf(a.state)-order.indexOf(b.state)||a.name.localeCompare(b.name));
    return {observed:now,items};
  } finally {db.exec('ROLLBACK');}
}

export async function readUptime(path=file) {
  const data=JSON.parse(await readFile(path,'utf8'));
  const age=Date.now()-data.observed;
  if (!Number.isFinite(age)||age< -15000||age>60000||!Array.isArray(data.items)) throw Error('Monitor feed unavailable');
  return data;
}

if (process.argv[1] && import.meta.url===pathToFileURL(process.argv[1]).href) {
  const {DatabaseSync}=await import('node:sqlite');
  async function tick() {
    let db;
    try {
      db=new DatabaseSync('/kuma/kuma.db',{readOnly:true,allowExtension:false,timeout:600});
      const data=collect(db);
      await writeFile(file+'.next',JSON.stringify(data),{mode:0o640});
      await rename(file+'.next',file);
    } catch (error) {console.error('Uptime snapshot unavailable',error.code||'invalid inventory');}
    finally {db?.close();setTimeout(tick,15000);}
  }
  tick();
}
