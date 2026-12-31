// A disposable origin routes to a real server process on loopback. Simulate
// the TLS terminator and data providers only. No request leaves this machine.
const http=require('node:http');
const crypto=require('node:crypto');
const {root}=require('../scripts/site.cjs');

let certificate;
function testCertificate() {
  if (certificate) return certificate;
  const {existsSync}=require('node:fs');
  const fromGit=(process.env.ProgramFiles||'C:/Program Files')+'/Git/usr/bin/openssl.exe';
  const exe=process.platform==='win32' && existsSync(fromGit)?fromGit:'openssl';
  // One short-lived, in-memory certificate. WebKit does not always install
  // Secure cookies on intercepted responses, so exercise the TLS stack too.
  const result=require('node:child_process').spawnSync(exe,['req','-x509','-newkey','rsa:2048','-nodes',
    '-days','1','-keyout','-','-out','-','-subj','/CN=localhost'],{windowsHide:true,encoding:'utf8'});
  if (result.status!==0) throw Error('OpenSSL is needed for the TLS browser test.');
  const key=result.stdout.match(/-----BEGIN PRIVATE KEY-----[\s\S]+?-----END PRIVATE KEY-----/)[0];
  const cert=result.stdout.match(/-----BEGIN CERTIFICATE-----[\s\S]+?-----END CERTIFICATE-----/)[0];
  return certificate={key,cert};
}
function metrics() {
  return {
    collectedAt:Date.now(),host:{name:'Home server',uptimeSeconds:200000,load:.83,load5:.73,load15:.6},
    cpu:{percent:26.8},gpu:{name:'Sample GPU',percent:42.4,vramPercent:18.2,vramTotalMb:12288,vramUsedMb:2236,fanPercent:30,coreMHz:135,memoryMHz:405},
    ups:{status:"On mains",charge:100,runtime:2625,battery:13.7,load:32,input:240,output:245,frequency:50.3,rated:360},
    ram:{percent:42.8,usedGb:27.4,totalGb:64},network:{downMbps:98.14,upMbps:21.4},
    swap:{percent:50,usedGb:4,totalGb:8},temperatures:{cpu:54,cores:52,gpu:58,nvme:42,acpi:19,auxiliary:41,control:59},power:{totalWatts:121.2,cpu:78.2,gpu:43},
    storage:['System','Media','Library','Archive','Backup'].map((name,i)=>({name,percent:20+i*10,totalGb:1024,freeGb:819.2-i*102.4})),
    processes:Array.from({length:20},(_,i)=>({name:'Service '+(i+1),cpu:19.3-i,ramMb:(i+1)*198,readMB:i/5,writeMB:i/7})),
    history:Array.from({length:35},(_,i)=>Object.fromEntries(['cpu','gpu','ram','vram','power','up','down','cpu-temp','cores-temp','gpu-temp','nvme-temp','acpi-temp','auxiliary-temp','control-temp','gpu-fan','gpu-clock','load','swap','cpu-power','gpu-power'].map((k,j)=>[k,20+j*3+Math.round(7*Math.cos(i/2+j)+4*Math.sin(i+4*j))])))
  };
}
async function fixture({pages=false,tls=false,legacy=false}={}) {
  const {forwardAPI}=await import('../server/pages.mjs');
  let frontend;
  if (tls) {
    frontend=require('node:https').createServer(testCertificate(),serve);
    await new Promise(resolve=>frontend.listen(0,'127.0.0.1',resolve));
  }
  const secure=tls?'https://127.0.0.1:'+frontend.address().port:null;
  const origin=!pages&&secure||'https://start.example.test';
  const host=new URL(origin).host;
  const pageOrigin=secure||(pages?'https://pages.example.test':origin);
  const {makeServer}=await import('../server/server.mjs');
  const {createVerifier}=await import('../server/session.mjs');
  const code=crypto.randomBytes(18).toString('base64url');
  const verifier=legacy?
    {algorithm:'legacy-dashboard',digest:crypto.createHash('sha256').update(code).digest('hex')}:await createVerifier(code);
  const config={origin,trustProxy:true,manageRequests:true,verifier,
    googleClientId:'fixture-001.apps.googleusercontent.com',driveFile:'fixture-save.json'};
  const requests=[];
  const counters={};
  const media={
    read:async key=>{
      const items=Array.from({length:8},(_,i)=>({
        id:i+1,title:'Test film '+(i+1),subtitle:'Film · '+(2026-i),poster:'api/plex-art?path=art',
        url:'https://video.example.test/item/'+i,requestedBy:'Test viewer',
        ...(key==='streams'?{username:i===0?'CinemaFan':i===1?'Second viewer with a very long username':'',
          progress:25,state:i?'paused':'playing'}:{}),
        status:i===0&&!requests.length?'Pending':i%2?'Approved':'Available'
      }));
      return {items:key==='queue'?[]:items,active:0,queued:0,finished:1621,failed:0,total:8,pending:requests.length?0:1,canManage:true};
    },
    artwork:async()=>({mime:'image/png',body:require('node:fs').readFileSync(root+'/assets/app-192.png')}),
    manage:async (id,key)=>{requests.push([id,key]);return true;}
  };
  const uptime=()=>({observed:Date.now(),items:[
    {name:'Test player',state:'Down',since:Date.now()-600000,checked:Date.now()},
    {name:'Test host',state:'Up',ms:42,checked:Date.now()}
  ]});
  const site=makeServer(config,root,{media,metrics,uptime});
  await new Promise(resolve=>site.listen(0,'127.0.0.1',resolve));
  const call=(path,{method='GET',headers={},body}={})=>new Promise((resolve,reject)=>{
    const req=http.request({hostname:'127.0.0.1',port:site.address().port,path,method,
      headers:{host,'x-forwarded-proto':'https',...headers}},res=>{
      const parts=[];
      res.on('data',part=>parts.push(part));
      res.on('end',()=>resolve({status:res.statusCode,headers:res.headers,body:Buffer.concat(parts)}));
    });
    req.on('error',reject);
    req.end(body);
  });
  const upstreamHeaders=[];
  async function forward(url,options) {
    const headers=Object.fromEntries(options.headers.entries());
    upstreamHeaders.push(Object.keys(headers));
    if (url.origin!==origin) throw Error('Unrecognised upstream');
    const body=options.body?Buffer.from(await new Response(options.body).arrayBuffer()):null;
    const response=await call(url.pathname+url.search,{method:options.method,body,headers});
    return new Response(response.body,{headers:response.headers,status:response.status});
  }
  async function edge(request,env={DASHBOARD_UPSTREAM:origin,DASHBOARD_SITE:pageOrigin}) {
    return forwardAPI(request,env,forward);
  }
  async function serve(req,res) {
    try {
      const url=new URL(req.url,pageOrigin);
      const path=url.pathname+url.search;
      counters[path]=(counters[path]||0)+1;
      const headers={...req.headers};
      for (const name of ['host','connection','content-length','accept-encoding']) delete headers[name];
      const parts=[];
      for await (const chunk of req) parts.push(chunk);
      const body=parts.length?Buffer.concat(parts):null;
      if (pages && url.pathname.startsWith('/api/')) {
        const result=await edge(new Request(url,{method:req.method,headers,body}));
        res.writeHead(result.status,Object.fromEntries(result.headers)).end(Buffer.from(await result.arrayBuffer()));
        return;
      }
      const response=await call(path,{method:req.method,body,headers});
      if (pages && url.pathname==='/') {
        response.body=require('node:fs').readFileSync(root+'/index.html');
        response.headers['content-length']=String(response.body.length);
      }
      res.writeHead(response.status,response.headers).end(response.body);
    } catch {res.writeHead(500).end();}
  }
  // Service worker code is fetched by a different network context in
  // Chromium. Trust only this disposable TLS fixture when exercising it.
  const publicKey=tls?new crypto.X509Certificate(testCertificate().cert).publicKey.export({type:'spki',format:'der'}):null;
  const fixturePin=tls?crypto.createHash('sha256').update(publicKey).digest('base64'):null;
  return {call,edge,upstreamHeaders,origin:pageOrigin,code,requests,counters,config,fixturePin,close(){
    frontend?.close();frontend?.closeAllConnections();site.close();site.closeAllConnections();
  }};
}
module.exports={fixture};
