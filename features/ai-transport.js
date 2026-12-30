import {readEvents,readGeminiReply} from './gemini.js';
import {request,validModel} from './providers.js';

export function contextFor(history,scope) {
  // Never send turns from another provider when somebody changes connection.
  // Legacy chats were exclusively Gemini.
  let start=history.length;
  while (start>0 && (history[start-1].scope||'gemini')===scope && history.length-start<19) start--;
  while (start<history.length && history[start].role!=='user') start++;
  return history.slice(start).map(({role,content})=>({role,content}));
}

export function buildRequest(profile,model,history,attachment) {
  if (!validModel(model)) throw Error('Choose a valid model in AI settings.');
  const messages=contextFor(history,profile.scope);
  if (messages.at(-1)?.role!=='user') throw Error('Send a new message with this provider, or switch back to retry the last one.');
  if (profile.api==='gemini') {
    const contents=messages.map(({role,content})=>({role:role==='user'?'user':'model',parts:[{text:content}]}));
    if (attachment) contents.at(-1).parts.push({inlineData:attachment});
    return {path:'/models/'+encodeURIComponent(model)+':streamGenerateContent?alt=sse',body:{contents}};
  }
  const last=messages.at(-1);
  if (attachment) {
    const {mimeType,data}=attachment;
    const url='data:'+mimeType+';base64,'+data;
    const content=last.content;
    if (profile.api==='responses') last.content=[{type:'input_text',text:content},{type:'input_image',image_url:url}];
    if (profile.api==='chat') last.content=[{type:'text',text:content},{type:'image_url',image_url:{url}}];
    if (profile.api==='messages') last.content=[{type:'image',source:{type:'base64',media_type:mimeType,data}},{type:'text',text:content}];
  }
  if (profile.api==='responses') return {path:'/responses',body:{model,input:messages,stream:true,store:false}};
  if (profile.api==='messages') return {path:'/messages',body:{model,messages,max_tokens:4096,stream:true}};
  return {path:'/chat/completions',body:{model,messages,stream:true}};
}

export async function readReply(api,response,signal,onText=()=>{}) {
  if (api==='gemini') return readGeminiReply(response,signal,onText);
  const streamed=response.body&&response.headers.get('content-type')?.includes('text/event-stream');
  let text='',complete=false,truncated=false;
  const append=value=>{
    if (typeof value!=='string'||!value) return;
    text+=value;
    onText(text);
  };
  const blocks=parts=>{
    if (Array.isArray(parts)) for (const part of parts) {
      if (part?.type==='text'||part?.type==='output_text') append(part.text);
      else if (part?.type==='refusal') append(part.refusal);
    }
  };
  const responseText=message=>{
    if (typeof message.output_text==='string') return append(message.output_text);
    for (const item of message.output||[]) if (item.type==='message') blocks(item.content);
  };
  const accept=event=>{
    if (event?.error || event?.type==='error' || event?.type==='response.failed' || event?.status==='failed') {
      throw Error('The service could not complete this response. Check the model or try again.');
    }
    if (api==='responses') {
      if (!streamed) {
        responseText(event);
        truncated=event.status==='incomplete';
      } else if (event.type==='response.output_text.delta'||event.type==='response.refusal.delta') append(event.delta);
      else if (event.type==='response.completed'||event.type==='response.incomplete') {
        complete=true;
        truncated=event.type==='response.incomplete';
        if (!text && event.response) responseText(event.response);
      }
    } else if (api==='messages') {
      if (!streamed) blocks(event.content);
      if (event.type==='content_block_start') blocks([event.content_block]);
      if (event.type==='content_block_delta' && event.delta?.type==='text_delta') append(event.delta.text);
      if ((event.stop_reason||event.delta?.stop_reason)==='max_tokens') truncated=true;
      if (event.type==='message_stop') complete=true;
    } else {
      const choice=event.choices?.[0];
      if (!choice) return;
      const message=choice.delta||choice.message;
      const content=message?.content||message?.refusal;
      if (Array.isArray(content)) blocks(content); else append(content);
      if (choice.finish_reason==='content_filter') throw Error('This request was declined by the provider.');
      if (choice.finish_reason) complete=true;
      if (choice.finish_reason==='length') truncated=true;
    }
  };
  if (streamed) {
    await readEvents(response.body,signal,accept,()=>{if(api==='chat') complete=true;});
    if (!complete) throw Error('The connection ended early. Try sending your message again.');
  } else {
    let result;
    try {result=await response.json();} catch {throw Error('Could not read the response. Check the API address and format.');}
    if (!result || typeof result!=='object') throw Error('Could not read the response. Check the API address and format.');
    accept(result);
  }
  signal.throwIfAborted();
  if (!text.trim()) throw Error('No text was returned. Try another message or model.');
  return {text:text.trim(),truncated};
}

export async function sendChat(profile,model,history,attachment,signal,onText) {
  const {path,body}=buildRequest(profile,model,history,attachment);
  const response=await request(profile,path,signal,body);
  // Some API-compatible gateways echo a header in a successful response.
  // Do not put that key into the transcript, including streamed previews.
  const redact=text=>profile.key?text.replaceAll(profile.key,'[redacted]'):text;
  const result=await readReply(profile.api,response,signal,text=>onText?.(redact(text)));
  return {...result,text:redact(result.text)};
}
