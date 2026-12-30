// Run SQLite outside the HTTP event loop. Read the queue table only. No user
// input is placed in SQL and the container sees a read-only file mount.
import {workerData,parentPort} from 'node:worker_threads';
import {DatabaseSync} from 'node:sqlite';
const db=new DatabaseSync(workerData,{readOnly:true});
try {
  db.exec('PRAGMA query_only=ON; PRAGMA trusted_schema=OFF; PRAGMA busy_timeout=250;');
  const result=db.prepare(`
    SELECT
      COUNT(CASE WHEN Status=1 THEN 1 END) AS finished,
      COUNT(CASE WHEN Status<>1 AND COALESCE(FailureReason,'')<>'' THEN 1 END) AS failed,
      COUNT(CASE WHEN Status=0 THEN 1 END) AS queued,
      COUNT(CASE WHEN Status=2 THEN 1 END) AS active
    FROM LibraryFile`).get();
  const rows=db.prepare(`SELECT Uid AS id,Name AS name,Status AS status,ProcessingStarted AS started,
      OriginalSize AS size FROM LibraryFile WHERE Status IN (0,2)
      ORDER BY Status DESC,ProcessingOrder ASC,DateCreated ASC LIMIT 12`).all();
  result.items=rows.map(row=>({
    id:String(row.id),title:String(row.name||'Processing file').split(/[\\/]/).pop().replace(/\.[a-z0-9]{2,4}$/i,'').slice(0,150),
    subtitle:[row.status===2?'Processing':'Queued',row.size>0?(row.size/2**30).toFixed(2)+' GiB':''].filter(Boolean).join(' · '),
    started:row.status===2 && row.started ? Date.parse(row.started)||null:null
  }));
  parentPort.postMessage(result);
} finally {db.close();}
