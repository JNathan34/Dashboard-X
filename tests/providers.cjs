const {test}=require('node:test');
const assert=require('node:assert/strict');
const {baseURL,providers,validModel,requestOptions,request,discoverModels}=require('../features/providers.js');
const {buildRequest,contextFor,readReply,sendChat}=require('../features/ai-transport.js');

const signal=()=>new AbortController().signal;
const profile=(id,overrides)=>({...providers[id],id,scope:id,key:'fixture-credential',...overrides});
const prompt=(scope,content='Hi')=>({role:'user',content,scope});
const response=value=>new Response(JSON.stringify(value),{headers:{'Content-Type':'application/json'}});
function stream(events) {
  const raw=events.map(event=>'event: data\r\ndata: '+(typeof event==='string'?event:JSON.stringify(event))+'\r\n\r\n').join('');
  const body=new ReadableStream({start(controller){
    // Split inside UTF-8 characters, SSE field names and line endings.
    for (const b of new TextEncoder().encode(raw)) controller.enqueue(Uint8Array.of(b));
    controller.close();
  }});
  return new Response(body,{headers:{'Content-Type':'text/event-stream;charset=UTF-8'}});
}
test('trusted HTTPS and loopback API addresses avoid URL credentials and stray model paths',()=>{
  for(const bad of ['http://example.com','http://localhost.example.org','https://name:secret@example.com/',
    'https://example.org/v1?key=hidden','https://example.org/#','https://example.org/?','https:example.com',
    'javascript:alert(1)','file:///local','//host/path','https://example.org/secret space','https://example.org/sk-'+'z'.repeat(30)])
    assert.throws(()=>baseURL(bad));
  for(const [raw,canonical] of [
    ['https://example.org/v1/chat/completions','https://example.org/v1'],
    ['https://example.org/api/messages/','https://example.org/api'],
    ['http://[::1]:11434/v1/','http://[::1]:11434/v1'],
    ['http://127.0.0.1:8080/models','http://127.0.0.1:8080'],
    ['http://localhost:8888/responses','http://localhost:8888']
  ]) assert.equal(baseURL(raw),canonical);
  for (const bad of ['','../input','model/../../data','a?key=x','foo#hash','constructor','__proto__','sk-'+'x'.repeat(30)])
    assert.equal(validModel(bad),false);
  for (const valid of ['local:8b','lab/first-llm:free','gpt-5-mini','eu.test/large_v2','vendor/model@custom'])
    assert.ok(validModel(valid));
});
test('each service uses its own header and skips browser credentials, cache and redirects',()=>{
  for (const id of Object.keys(providers)) {
    const p=profile(id);
    const options=requestOptions(p,signal());
    assert.equal(options.credentials,'omit');
    assert.equal(options.cache,'no-store');
    assert.equal(options.redirect,'error');
    assert.equal(options.referrerPolicy,'no-referrer');
    const authName=p.api==='gemini'?'x-goog-api-key':p.api==='messages'?'x-api-key':'Authorization';
    assert.equal(options.headers[authName],(authName==='Authorization'?'Bearer ':'')+p.key);
    assert.equal(Object.values(options.headers).filter(v=>v.includes(p.key)).length,1);
    assert.equal(requestOptions({...p,key:''},signal()).headers[authName],undefined);
  }
});
test('chat context stays with the selected provider, including custom server changes and old Gemini conversations',()=>{
  const history=[prompt(undefined,'old'),{role:'assistant',content:'first'},prompt('openai','private'),
    {role:'assistant',content:'private answer',scope:'openai'},prompt('custom-1','custom question')];
  assert.deepEqual(contextFor(history,'custom-1'),[{role:'user',content:'custom question'}]);
  assert.deepEqual(contextFor(history,'custom-2'),[]);
  assert.deepEqual(contextFor(history,'openai'),[]);
  assert.deepEqual(contextFor(history.slice(0,2),'gemini').map(m=>m.content),['old','first']);
  assert.equal(contextFor(Array.from({length:39},()=>prompt('openai')),'openai').length,19);
  assert.throws(()=>buildRequest(profile('openai'),'model',history,null),/switch back/);
});
const cases={
  gemini:{path:'/models/model:streamGenerateContent?alt=sse',
    buffered:{candidates:[{content:{parts:[{text:'hidden',thought:true},{text:'Café ☕'}]},finishReason:'MAX_TOKENS'}]},
    events:[{candidates:[{content:{parts:[{text:'Café '}]}}]},{candidates:[{content:{parts:[{text:'☕'}]},finishReason:'STOP'}]}]},
  openai:{path:'/responses',
    buffered:{status:'incomplete',output:[{type:'message',content:[{type:'output_text',text:'Café ☕'}]}]},
    events:[{type:'response.output_text.delta',delta:'Café '},{type:'response.output_text.delta',delta:'☕'},
      {type:'response.completed',response:{output_text:'Café ☕'}}]},
  anthropic:{path:'/messages',
    buffered:{content:[{type:'text',text:'Café ☕'}],stop_reason:'max_tokens'},
    events:[{type:'content_block_start',content_block:{type:'text',text:'Café '}},
      {type:'content_block_delta',delta:{type:'text_delta',text:'☕'}},{type:'message_stop'}]},
  openrouter:{path:'/chat/completions',
    buffered:{choices:[{message:{content:'Café ☕'},finish_reason:'length'}]},
    events:[{choices:[{delta:{content:'Café '}}]},{choices:[{delta:{content:'☕'}}]},'[DONE]']}
};
for (const [id,fixture] of Object.entries(cases)) test(id+' accepts images and handles split streams, limited replies, interrupted output and errors',async()=>{
  const p=profile(id);
  const history=[prompt(id)];
  const attachment={mimeType:'image/png',data:'cGljdHVyZQ=='};
  const {path,body}=buildRequest(p,'model',history,attachment);
  assert.equal(path,fixture.path);
  if(p.api==='responses') assert.equal(body.store,false);
  assert.ok(JSON.stringify(body).includes(attachment.data));
  assert.ok(!JSON.stringify(body).includes(p.key));
  assert.deepEqual(history,[prompt(id)]);
  assert.deepEqual(await readReply(p.api,response(fixture.buffered),signal()),{text:'Café ☕',truncated:true});
  const frames=[];
  assert.deepEqual(await readReply(p.api,stream(fixture.events),signal(),text=>frames.push(text)),{text:'Café ☕',truncated:false});
  assert.deepEqual(frames,['Café ','Café ☕']);
  await assert.rejects(readReply(p.api,stream(fixture.events.slice(0,1)),signal()),/ended early/);
  await assert.rejects(readReply(p.api,stream(['invalid']),signal()),/interrupted/);
  await assert.rejects(readReply(p.api,response({error:{message:p.key}}),signal()),e=>!e.message.includes(p.key));
  await assert.rejects(readReply(p.api,stream(fixture.events),AbortSignal.abort()),e=>e.name==='AbortError');
});
test('model discovery uses provider pagination and filters out unsupported models and credentials',async t=>{
  const p=profile('anthropic');
  const urls=[];
  t.mock.method(global,'fetch',async url=>{
    urls.push(url);
    if (urls.length===1) return response({data:[{id:'first',display_name:'First model'},null],last_id:'first',has_more:true});
    return response({data:[{id:'second',display_name:p.key},{id:p.key},{id:'embedding-9'},{id:'constructor'}],has_more:true,last_id:'first'});
  });
  assert.deepEqual({...await discoverModels(p)},{first:'First model',second:'second'});
  assert.deepEqual(urls,[p.base+'/models',p.base+'/models?after_id=first']);
});
test('API errors and echoed keys do not reach stored chats',async t=>{
  const p=profile('openai');
  let status=401;
  const sent=[];
  t.mock.method(global,'fetch',async(url,options)=>{
    sent.push([url,options]);
    if (status===200) return response({status:'completed',output_text:'Do not display '+p.key});
    return new Response('rejected '+p.key,{status});
  });
  await assert.rejects(request({...p,key:''},'/models',signal()),/API key/);
  assert.equal(sent.length,0);
  for (status of [400,401,403,404,413,422,429,500])
    await assert.rejects(request(p,'/models',signal()),e=>!e.message.includes(p.key));
  status=200;
  const result=await sendChat(p,'my-model',[prompt(p.id)],null,signal(),text=>assert.ok(!text.includes(p.key)));
  assert.equal(result.text,'Do not display [redacted]');
  assert.ok(sent.every(([url,options])=>!url.includes(p.key)&&!options.body?.includes(p.key)));
});
