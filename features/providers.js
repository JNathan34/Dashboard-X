// Provider metadata lives in the deferred chat/settings modules only.
// Paths are fixed for managed providers. A custom connection has its own
// credentials, even when it uses the same protocol as a managed one.
export const providers={
  gemini:{name:'Google Gemini',api:'gemini',base:'https://generativelanguage.googleapis.com/v1beta'},
  openai:{name:'OpenAI',api:'responses',base:'https://api.openai.com/v1',
    models:{'gpt-6.3-astra':'GPT-6.3 Astra','gpt-5-mini':'GPT-5 mini','gpt-4.1-mini':'GPT-4.1 mini'}},
  anthropic:{name:'Anthropic Claude',api:'messages',base:'https://api.anthropic.com/v1',
    models:{'claude-sonnet-5-6':'Claude Sonnet 5.6','claude-opus-5-6':'Claude Opus 5.6'}},
  openrouter:{name:'OpenRouter',api:'chat',base:'https://openrouter.ai/api/v1',models:{'openrouter/auto':'Auto'}},
  groq:{name:'Groq',api:'chat',base:'https://api.groq.com/openai/v1'},
  deepseek:{name:'DeepSeek',api:'chat',base:'https://api.deepseek.com'},
  mistral:{name:'Mistral',api:'chat',base:'https://api.mistral.ai/v1'},
  xai:{name:'xAI',api:'chat',base:'https://api.x.ai/v1'},
  ollama:{name:'Ollama on this device',api:'chat',base:'http://localhost:11434/v1',optional:true},
  custom:{name:'Custom server',api:'chat',base:'',optional:true}
};
export const protocols={chat:'Chat Completions',responses:'OpenAI Responses',messages:'Anthropic Messages',gemini:'Gemini'};
export function validModel(model) {
  return typeof model==='string' && /^[\w][\w./:@+-]{0,159}$/.test(model) &&
    !/(^|\/)\.{1,2}(?:\/|$)/.test(model) && !['constructor','prototype','__proto__'].includes(model) && !/^(?:AIza|gsk_|sk-|xai-)[A-Za-z0-9_-]{20}/.test(model);
}
export function baseURL(raw) {
  const invalid=Error('Use an HTTPS API base URL or a local address such as http://localhost:11434/v1.');
  if (typeof raw!=='string'||!/^https?:\/\//i.test(raw)||/[\s\\?#]/.test(raw)) throw invalid;
  let url;
  try {url=new URL(raw);} catch {throw invalid;}
  const local=['localhost','127.0.0.1','[::1]'].includes(url.hostname);
  if (url.protocol!=='https:' && !(url.protocol==='http:' && local)) throw invalid;
  if (url.username || url.password || url.search || url.hash) throw invalid;
  if (/(?:AIza|gsk_|sk-|xai-)[A-Za-z0-9_-]{20}/.test(url.pathname)) throw Error('Keep keys out of the URL. Use the API key field.');
  return url.origin+url.pathname.replace(/\/+$/,'').replace(/\/(?:chat\/completions|responses|messages|models)$/,'');
}

export function requestOptions(profile,signal) {
  const headers={'Content-Type':'application/json'};
  if (profile.api==='messages') {
    headers['anthropic-version']='2023-06-01';
    headers['anthropic-dangerous-direct-browser-access']='true';
  }
  if (profile.key) {
    if (profile.api==='gemini') headers['x-goog-api-key']=profile.key;
    else if (profile.api==='messages') headers['x-api-key']=profile.key;
    else headers.Authorization='Bearer '+profile.key;
  }
  // No dashboard cookies, referrers, redirects, or keys in URLs.
  return {headers,signal,credentials:'omit',referrerPolicy:'no-referrer',cache:'no-store',redirect:'error'};
}

export async function request(profile,path,signal,body) {
  if (!profile.base || path[0]!=='/') throw Error('Set an API base URL in AI settings.');
  if (!profile.optional && !profile.key) throw Error('Add your '+profile.name+' API key in settings.');
  const options=requestOptions(profile,signal);
  if (body) Object.assign(options,{method:'POST',body:JSON.stringify(body)});
  else delete options.headers['Content-Type'];
  let response;
  try {response=await fetch(profile.base+path,options);}
  catch (e) {
    signal.throwIfAborted();
    throw Error('Could not reach '+profile.name+'. Check your connection and whether the service allows requests from this browser.');
  }
  if (response.ok) return response;
  response.body?.cancel().catch(()=>{});
  if ([401,403].includes(response.status)) throw Error('Check your '+profile.name+' API key and account permissions.');
  if (response.status===429) throw Error(profile.name+' usage limit reached. Try again later.');
  if (response.status===404) throw Error('Model or endpoint unavailable. Check AI settings.');
  if (response.status===413) throw Error('This request is too large. Try a smaller image or a new chat.');
  if (response.status===400||response.status===422) throw Error('The model did not accept this request. Try another model or remove any attachment.');
  throw Error(profile.name+' returned an error ('+response.status+'). Please try again.');
}

export function textModel(id,api) {
  if (!validModel(id)) return false;
  if (api==='gemini' && !/^gemini-[\w.-]+$/.test(id)) return false;
  return !/(?:^|[-/])(?:tts|image|live|robotics|computer-use|embedding|whisper|moderation|realtime|transcribe|audio|dall-e|sora|rerank)(?:-|$)/i.test(id);
}
export async function discoverModels(profile,signal=AbortSignal.timeout(15000)) {
  const models=Object.create(null);
  const gemini=profile.api==='gemini';
  const seen=new Set();
  let token='';
  do {
    seen.add(token);
    const params=new URLSearchParams();
    if(gemini) params.set('pageSize','100');
    if(token) params.set(gemini?'pageToken':'after_id',token);
    const response=await request(profile,'/models'+(params.size?'?'+params:''),signal);
    const result=await response.json();
    const items=gemini?result.models:result.data;
    if (!Array.isArray(items)) throw Error('Unable to read this model list. Enter a model ID manually.');
    for (const model of items) {
      if (!model || typeof model!=='object') continue;
      const id=gemini&&typeof model.name==='string'?model.name.replace(/^models\//,''):model.id;
      if (!textModel(id,profile.api) || (profile.key && id.includes(profile.key))) continue;
      if (gemini && !model.supportedGenerationMethods?.includes('generateContent')) continue;
      const label=String(model.displayName||model.display_name||model.name||id);
      models[id]=profile.key && label.includes(profile.key)?id:label.slice(0,150);
    }
    token=gemini?result.nextPageToken:profile.api==='messages'&&result.has_more&&result.last_id;
    if (typeof token==='string' && (token.length>2048 || (profile.key && token.includes(profile.key)))) break;
  } while (typeof token==='string' && token && !seen.has(token) && seen.size<30);
  if (!Object.keys(models).length) throw Error('No chat models were returned. Enter a model ID manually.');
  return models;
}
