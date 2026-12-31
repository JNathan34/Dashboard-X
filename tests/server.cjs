const {test}=require('node:test');
const assert=require('node:assert/strict');
const {brotliDecompressSync,gunzipSync}=require('node:zlib');
const {fixture}=require('./server-fixture.cjs');
const {readSite}=require('../scripts/site.cjs');

async function setup(t,options) {
  const env=await fixture(options);
  t.after(()=>env.close());
  return env;
}
const writeHeaders=origin=>({origin,'x-dashboard-action':'1','content-type':'application/json'});
const asJSON=result=>JSON.parse(result.body.toString());

test('Plex sessions expose the viewer name only on active streams',async t=>{
  const fs=require('node:fs/promises'),path=require('node:path');
  const {createMedia}=await import('../server/media.mjs');
  const dir=await fs.mkdtemp(path.join(require('node:os').tmpdir(),'dashboard-media-'));
  t.after(()=>fs.rm(dir,{recursive:true,force:true}));
  const prefs=path.join(dir,'Preferences.xml');
  await fs.writeFile(prefs,'<Preferences PlexOnlineToken="fixture" />');
  const users=[{username:'Alice',title:'Display',id:99,email:'private@example.test'},{title:' Bob '},null];
  t.mock.method(global,'fetch',async()=>Response.json({MediaContainer:{Metadata:users.map(User=>({
    ratingKey:1,title:'Same film',User,Player:{state:'playing'},duration:100,viewOffset:25
  }))}}));
  const media=createMedia({},{PLEX_URL:'http://plex.test',PLEX_PREFERENCES_PATH:prefs});
  const streams=await media.read('streams');
  assert.deepEqual(streams.items.map(i=>i.username),['Alice','Bob','']);
  assert.equal(streams.items[0].progress,25);
  assert.doesNotMatch(JSON.stringify(streams),/private@example|Display/);
  assert.doesNotMatch(JSON.stringify(await media.read('recent')),/username|Alice|Bob/);
});

test('the server snapshot only serves package files, compresses and limits cache lifetimes',async t=>{
  const {call,config}=await setup(t);
  const files=readSite();
  const home=await call('/');
  assert.equal(home.status,200);
  assert.match(home.headers['cache-control'],/no-cache/);
  assert.equal(home.headers['x-frame-options'],'DENY');
  const html=home.body.toString();
  assert.ok(html.includes('name="dashboard-server" content="'+config.origin+'"'));
  assert.ok(html.includes('name="google-client" content="'+config.googleClientId+'"'));
  assert.ok(html.includes('name="dashboard-drive-file" content="'+config.driveFile+'"'));
  assert.ok(!html.includes(config.verifier.digest));
  for (const path of ['/private.json','/server.mjs','/server/private.json','/script.js','/missing.js','/chunks/nothing.js']) {
    assert.equal((await call(path)).status,404);
  }
  assert.equal((await call('/healthz')).status,200);
  const script='/'+html.match(/src="(script\.min\.js\?v=[^"]+)"/)[1];
  for (const format of ['br','gzip']) {
    const result=await call(script,{headers:{'accept-encoding':format}});
    assert.ok(result.body.length<files['script.min.js'].length);
    assert.equal(result.headers['content-encoding'],format);
    assert.match(result.headers['cache-control'],/immutable/);
    assert.ok((format==='br'?brotliDecompressSync:gunzipSync)(result.body).equals(files['script.min.js']));
    assert.equal((await call(script,{headers:{'if-none-match':result.headers.etag}})).status,304);
  }
  assert.equal((await call('/sw.js',{headers:{'accept-encoding':'br;q=0, gzip;q=0.0'}})).headers['content-encoding'],undefined);
  assert.equal((await call(script,{method:'HEAD'})).body.length,0);
  assert.equal((await call(script.split('?')[0])).headers['cache-control'],'no-cache');
  assert.equal((await call('/sw.js')).headers['cache-control'],'private, no-cache, no-store, max-age=0');
});

test('server sessions protect charts, posters, requests and private actions throughout login and logout',async t=>{
  const {call,origin,code,requests}=await setup(t);
  const headers=writeHeaders(origin);
  const session=(data,extra={})=>call('/api/session',{method:'POST',headers:{...headers,...extra},body:JSON.stringify(data)});
  assert.deepEqual(asJSON(await call('/api/session')),{service:'dashboard',unlocked:false});
  for (const path of ['/api/dashboard','/api/uptime','/api/media/recent','/api/media/queue','/api/media/streams','/api/media/requests','/api/plex-art','/api/tmdb-art']) {
    const denied=await call(path);
    assert.equal(denied.status,401);
    assert.match(denied.headers['cache-control'],/no-store/);
    assert.equal(denied.headers['access-control-allow-origin'],undefined);
  }
  assert.equal((await session({code},{origin:'https://other.example.test'})).status,403);
  assert.equal((await call('/api/session',{headers:{'x-forwarded-proto':'http'}})).status,403);
  assert.equal((await session({code},{'content-type':'text/plain'})).status,403);
  assert.equal((await session({code:''})).status,401);
  const login=await session({code,remember:true});
  assert.equal(login.status,200);
  const cookie=login.headers['set-cookie'][0];
  assert.match(cookie,/^__Host-dashboard=[a-f0-9]{64}; Secure; HttpOnly; Path=\/; SameSite=Strict; Max-Age=2592000$/);
  headers.cookie=cookie.split(';')[0];
  assert.ok(asJSON(await call('/api/session',{headers})).unlocked);
  for (const path of ['/api/dashboard','/api/uptime','/api/media/recent','/api/plex-art?path=saved','/api/media/queue']) {
    const response=await call(path,{headers});
    assert.equal(response.status,200);
    assert.match(response.headers['cache-control'],/no-store/);
    assert.equal(response.headers['cross-origin-resource-policy'],'same-origin');
  }
  const action={headers,method:'POST',body:'{}'};
  assert.equal((await call('/api/media-request/2/approve',action)).status,200);
  assert.deepEqual(requests,[['2','approve']]);
  assert.equal((await call('/api/session/logout',action)).status,200);
  assert.equal((await call('/api/dashboard',{headers})).status,401);
  assert.equal((await call('/api/media-request/2/decline',action)).status,401);
  assert.equal(requests.length,1);
});
test('attempt limits and session expiry work without a client clock',async t=>{
  const {call,origin,code}=await setup(t);
  const headers=writeHeaders(origin);
  const post=value=>call('/api/session',{method:'POST',headers,body:JSON.stringify({code:value})});
  const clock=Date.now();
  t.mock.method(Date,'now',()=>clock);
  for(let i=0;i<6;i++) assert.equal((await post(null)).status,401);
  const wait=await post(code);
  assert.equal(wait.status,429);
  assert.equal(wait.headers['retry-after'],'60');
  Date.now.mock.mockImplementation(()=>clock+61000);
  const success=await post(code);
  assert.equal(success.status,200);
  assert.doesNotMatch(success.headers['set-cookie'][0],/Max-Age/);
  headers.cookie=success.headers['set-cookie'][0].split(';')[0];
  Date.now.mock.mockImplementation(()=>clock+13*3600000);
  assert.equal((await call('/api/dashboard',{headers})).status,401);
});

test('Pages forwards only a same-origin widget request and never forwards other credentials',async t=>{
  const {edge,origin,code,upstreamHeaders}=await setup(t,{pages:true});
  const headers={...writeHeaders(origin),authorization:'local-test',cookie:'other=unrelated'};
  const post=()=>new Request(origin+'/api/session',{headers,method:'POST',body:JSON.stringify({code})});
  assert.equal((await edge(post(),{})).status,404);
  assert.equal((await edge(new Request('https://other.example.test/api/dashboard'))).status,404);
  assert.equal((await edge(new Request(origin+'/healthz'))).status,404);
  assert.equal((await edge(new Request(origin+'/api/media/requests',{headers:{'sec-fetch-site':'cross-site'}}))).status,403);
  assert.equal(upstreamHeaders.length,0);
  const result=await edge(post());
  assert.equal(result.status,200);
  assert.match(result.headers.get('set-cookie'),/HttpOnly/);
  assert.deepEqual(upstreamHeaders[0],['accept','content-type','origin','x-dashboard-action']);
  headers.cookie=result.headers.get('set-cookie').split(';')[0]+'; extra=other';
  const data=await edge(new Request(origin+'/api/dashboard',{headers}));
  assert.equal(data.status,200);
  assert.match(data.headers.get('cache-control'),/private, no-store/);
  assert.ok((await data.json()).history.length);
  assert.deepEqual(upstreamHeaders[1],['accept','cookie']);
});
test('host metrics report actual counter deltas and omit missing samples',async()=>{
  const {cpuTicks,cpuBusy,memory}=await import('../server/metrics.mjs');
  const before=cpuTicks('cpu 100 0 20 5000 10 0 0 0 0 0\ncpu0 3 0 4 5');
  const after=cpuTicks('cpu 120 0 30 5050 30 0 0 0 0 0');
  assert.equal(cpuBusy(before,after),30);
  assert.equal(cpuBusy(null,after),null);
  assert.equal(cpuBusy(after,before),null);
  assert.equal(memory(''),null);
  assert.deepEqual(memory('MemTotal: 8388608 kB\nMemAvailable: 2097152 kB'),{percent:75,usedGb:6,totalGb:8});
});

test('first-run setup creates a private config once and verifies the issued code',async t=>{
  const fs=require('node:fs');
  const path=require('node:path');
  const {spawnSync}=require('node:child_process');
  const privateDir=fs.mkdtempSync(path.join(require('node:os').tmpdir(),'dx-config-'));
  t.after(()=>fs.rmSync(privateDir,{recursive:true,force:true}));
  const configFile=path.join(privateDir,'private.json');
  const origin='https://start.example.test';
  function generate(url) {
    return spawnSync(process.execPath,[path.resolve(__dirname,'../server/server.mjs'),'init',url],{
      windowsHide:true,encoding:'utf8',env:{...process.env,DASHBOARD_CONFIG:configFile}
    });
  }
  for (const url of ['http://start.example.test',origin+'/path','https://name@start.example.test']) {
    assert.notEqual(generate(url).status,0);
    assert.ok(!fs.existsSync(configFile));
  }
  const result=generate(origin);
  assert.equal(result.status,0);
  const code=result.stdout.trim().split('\n').at(-1);
  assert.ok(/^[\w-]{32}$/.test(code));
  const raw=fs.readFileSync(configFile,'utf8');
  assert.ok(!raw.includes(code));
  const config=JSON.parse(raw);
  assert.equal(config.origin,origin);
  assert.equal(config.manageRequests,false);
  assert.equal(config.verifier.algorithm,'scrypt');
  const {createGate}=await import('../server/session.mjs');
  const gate=createGate(config);
  const req=require('node:stream').Readable.from([JSON.stringify({code})]);
  Object.assign(req,{headers:{host:new URL(origin).host,...writeHeaders(origin)},method:'POST',socket:{encrypted:true}});
  let status;
  await gate.authorize(req,{writeHead(value){status=value;},end(){}},'/api/session');
  assert.equal(status,200);
  const again=generate(origin);
  assert.notEqual(again.status,0);
  assert.equal(again.stdout,'');
  assert.equal(fs.readFileSync(configFile,'utf8'),raw);
});

test('an upgraded dashboard keeps its existing admin code and issues a fresh server-side session',async t=>{
  const {call,origin,config,code}=await setup(t,{legacy:true});
  assert.ok(!(await call('/')).body.includes(config.verifier.digest));
  assert.equal((await call('/api/session')).status,200);
  const headers=writeHeaders(origin);
  const response=await call('/api/session',{method:'POST',headers,body:JSON.stringify({code:'  '+code+'  '})});
  assert.equal(response.status,200);
  const cookie=response.headers['set-cookie'][0].split(';')[0];
  assert.equal((await call('/api/dashboard',{headers:{cookie}})).status,200);
  await call('/api/session/logout',{method:'POST',headers:{...headers,cookie},body:'{}'});
  assert.equal((await call('/api/dashboard',{headers:{cookie}})).status,401);
});

test('private sessions survive a restart without saving cookies and stay revoked after locking',async t=>{
  const fs=require('node:fs/promises'),path=require('node:path');
  const dir=await fs.mkdtemp(path.join(require('node:os').tmpdir(),'dashboard-access-'));
  t.after(()=>fs.rm(dir,{recursive:true,force:true}));
  const {createGate}=await import('../server/session.mjs');
  const {origin,config,code}=await setup(t);
  async function request(cookie,body,route='/api/session',settings=config) {
    const req=require('node:stream').Readable.from(body?[JSON.stringify(body)]:[]);
    Object.assign(req,{headers:{host:new URL(origin).host,...writeHeaders(origin),cookie},method:body?'POST':'GET',socket:{encrypted:true}});
    let result,headers;
    await createGate(settings,dir).authorize(req,{writeHead(_,h){headers=h},end(x){result=JSON.parse(x)}},route);
    return {key:result.key,unlocked:result.unlocked,cookie:headers['Set-Cookie']?.split(';')[0]};
  }
  const drive=(cookie,action,key)=>request(cookie,{action,key},'/api/session/drive');
  const admin=await request('',{code});
  assert.equal((await drive('','link')).key,undefined);
  const {key}=await drive(admin.cookie,'link');
  assert.match(key,/^[0-9a-f]{64}$/);
  assert.ok(!(await fs.readFile(path.join(dir,'widget-sessions.json'),'utf8')).includes(key));
  assert.equal((await drive('','restore','0'.repeat(64))).unlocked,undefined);
  const restored=await drive('','restore',key);
  assert.ok(restored.unlocked);
  assert.ok((await request(restored.cookie)).unlocked);
  assert.equal((await drive(restored.cookie,'link')).key,undefined);
  await drive(admin.cookie,'unlink',key);
  assert.equal((await request(restored.cookie)).unlocked,false);
  assert.equal((await drive('','restore',key)).unlocked,undefined);
  for (const remember of [false,true]) {
    const {cookie}=await request('',{code,remember});
    const raw=await fs.readFile(path.join(dir,'widget-sessions.json'),'utf8');
    assert.ok(!raw.includes(cookie.split('=')[1])&&!raw.includes(code));
    assert.equal((await request(cookie)).unlocked,true);
    assert.equal((await request(cookie,null,'/api/session',{...config,verifier:{digest:'0'.repeat(64)}})).unlocked,false);
    await request(cookie,{},'/api/session/logout');
    assert.equal((await request(cookie)).unlocked,false);
  }
});

test('extra thermal sensors use hardware labels and missing sensors stay unavailable',async t=>{
  const {sensorData,memory}=await import('../server/metrics.mjs');
  const fs=require('node:fs/promises'),path=require('node:path');
  const root=await fs.mkdtemp(path.join(require('node:os').tmpdir(),'dashboard-temps-'));
  t.after(()=>fs.rm(root,{recursive:true,force:true}));
  assert.equal((await sensorData(root)).acpi,null);
  for(const [i,[chip,labels]] of [['acpitz',[['',16800]]],['nvme',[['Sensor 1',43700],['Composite',40200]]],
    ['zenpower',[['Tctl',58300],['Tdie',55200],['Tccd1',59100]]]].entries()){
    const dir=path.join(root,'hwmon'+i);
    await fs.mkdir(dir);
    await fs.writeFile(path.join(dir,'name'),chip);
    for(const [j,[label,value]] of labels.entries()){
      const file=path.join(dir,'temp'+(j+1));
      await fs.writeFile(file+'_input',String(value));
      if(label)await fs.writeFile(file+'_label',label);
    }
  }
  assert.deepEqual(await sensorData(root),{cpu:55.2,cores:59.1,control:58.3,acpi:16.8,nvme:40.2,auxiliary:43.7,watts:null});
  assert.deepEqual(memory('SwapTotal: 8388608 kB\nSwapFree: 2097152 kB',true),{percent:75,usedGb:6,totalGb:8});
  assert.equal(memory('SwapTotal: 0 kB\nSwapFree: 0 kB',true),null);
});

test('UPS polling reads only measurements and handles a fragmented battery alert',async t=>{
  const {readUps}=await import('../server/metrics.mjs');
  const server=require('node:net').createServer(socket=>socket.once('data',command=>{
    assert.equal(command.toString(),'LIST VAR ups\n');
    socket.write('BEGIN LIST VAR ups\nVAR ups battery.charge "23"\nVAR ups ups.status "OB');
    setTimeout(()=>socket.end(' LB"\nVAR ups device.serial "private"\nEND LIST VAR ups\n'),10);
  }));
  await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
  t.after(()=>server.close());
  const config={host:'127.0.0.1',port:server.address().port};
  const data=await readUps(config);
  assert.equal(data.charge,23);
  assert.equal(data.status,'Low battery');
  assert.equal(data.runtime,null);
  assert.ok(!JSON.stringify(data).includes('private'));
  assert.equal(await readUps({...config,device:'bad\nname'}),null);
});

test('service uptime sorts outages, reports their start and ages out old checks',async t=>{
  const {DatabaseSync}=require('node:sqlite');
  const {collect}=await import('../server/uptime.mjs');
  const db=new DatabaseSync(':memory:');
  t.after(()=>db.close());
  db.exec(`CREATE TABLE user(id);INSERT INTO user VALUES(1);
    CREATE TABLE monitor(id,name,interval,active);
    INSERT INTO monitor VALUES(1,'Online',60,1),(2,'Offline',60,1),(3,'Late',60,1),(4,'Paused',60,0),(5,'Retry',60,1);
    CREATE TABLE heartbeat(id,monitor_id,status,time,ping);
    INSERT INTO heartbeat VALUES(1,1,1,'2026-12-01 10:59',42),(2,2,0,'2026-12-01 08:00',NULL),
    (3,2,1,'2026-12-01 09:00',40),(4,2,0,'2026-12-01 10:00',NULL),(5,2,0,'2026-12-01 10:59',NULL),
    (6,3,1,'2026-12-01 09:00',32),(7,5,2,'2026-12-01 10:59',NULL);`);
  const {items}=collect(db,Date.parse('2026-12-01T11:00Z'));
  assert.deepEqual(items.map(i=>i.state),['Down','Pending','Unknown','Up']);
  assert.equal(items[0].since,Date.parse('2026-12-01T10:00Z'));
  assert.equal(items[2].ms,null);
  assert.equal(items[3].ms,42);
});
