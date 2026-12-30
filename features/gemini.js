// Google may split an SSE record, a CRLF pair or a UTF-8 character between
// reads. Only pass complete events to the renderer. Never save partial output.
export async function readEvents(body,signal,accept,onDone) {
  const reader=body.getReader();
  const decoder=new TextDecoder();
  let pending='', finished=false, data=[];
  function dispatch() {
    const payload=data.join('\n').trim();
    data=[];
    if (payload==='[DONE]') return onDone?.();
    if (!payload) return;
    let event;
    try { event=JSON.parse(payload); }
    catch { throw Error('The response was interrupted. Try sending your message again.'); }
    accept(event);
  }
  const line=text=>{
    if (!text) dispatch();
    else if (text.startsWith('data:')) data.push(text.slice(5).replace(/^ /,''));
  };
  try {
    while (!finished) {
      const {done,value}=await reader.read();
      signal.throwIfAborted();
      finished=done;
      pending+=decoder.decode(value,{stream:!done});
      const lines=pending.split(/\r?\n/);
      pending=lines.pop();
      for (const text of lines) line(text);
    }
    if (pending) line(pending);
    dispatch();
  } finally {
    if (!finished) reader.cancel().catch(()=>{});
    reader.releaseLock();
  }
}

export async function readGeminiReply(response,signal,onText) {
  let answer='', reason='';
  function accept(event) {
    if (event?.error) throw Error('Gemini could not finish this answer. Check your model and try again.');
    if (event?.promptFeedback?.blockReason) throw Error('Gemini declined this request. Edit your message to try again.');
    const candidate=event?.candidates?.[0];
    if (!candidate) return;
    if (candidate.finishReason) reason=candidate.finishReason;
    if (reason && !['STOP','MAX_TOKENS'].includes(reason)) {
      throw Error('Gemini could not complete this answer. Edit your message to try again.');
    }
    for (const part of candidate.content?.parts || []) {
      if (part.thought || typeof part.text!=='string' || !part.text) continue;
      answer+=part.text;
      onText(answer);
    }
  }
  if (response.body && response.headers.get('content-type')?.includes('text/event-stream')) {
    await readEvents(response.body,signal,accept);
    if (!reason) throw Error('The connection ended early. Try sending your message again.');
  } else {
    // A buffering proxy can deliver the response as a single JSON document.
    const result=await response.json();
    for (const message of Array.isArray(result) ? result : [result]) accept(message);
  }
  signal.throwIfAborted();
  if (!answer.trim()) throw Error('No text was returned. Try another message or model.');
  return {text:answer.trim(),truncated:reason==='MAX_TOKENS'};
}
