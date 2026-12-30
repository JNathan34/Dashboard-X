import {notify,toggleExpanded} from './shared.js';

// Drafts belong to a single tab. Only completed turns belong in backups.
// The source image never enters web storage or the conversation transcript.
const composers=new WeakMap();
const prompts=[
  ['uil-list-checks','Make a plan','Turn this into a realistic step-by-step plan with time estimates.\n\n'],
  ['uil-text-align-start','Summarise','Summarise the main ideas and list any actions I need to take.\n\n'],
  ['uil-pen','Rewrite','Make this clearer and more natural while keeping my meaning.\n\n'],
  ['uil-code-xml','Debug code','Help me find the cause of this error and explain how to fix it.\n\n']
];

function key(widget,id) {
  return 'dashboard_chat_draft:'+JSON.stringify([location.pathname.replace(/index\.html$/,''),widget.dataset.id,id]);
}
function store(widget,id,text) {
  if (!id) return;
  try {
    if (text) sessionStorage.setItem(key(widget,id),text);
    else sessionStorage.removeItem(key(widget,id));
  } catch { /* The field itself remains available in restricted windows. */ }
}
function read(widget,id) {
  try {return sessionStorage.getItem(key(widget,id))||'';} catch {return '';}
}

export function clearDrafts(widget,ids) {
  const composer=composers.get(widget);
  for (const id of ids) {
    store(widget,id,'');
    composer?.images.delete(id);
    if (composer?.id===id) {
      composer.id=null;
      composer.field.value='';
    }
  }
}
export function getAttachment(widget) {
  const composer=composers.get(widget);
  return composer?.images.get(composer.id);
}
export function finishDraft(widget,id) {
  store(widget,id,'');
  const composer=composers.get(widget);
  composer?.images.delete(id);
  if (composer?.id===id) {
    composer.field.value='';
    composer.preview();
  }
}

function iconButton(icon,label,action) {
  const button=document.createElement('button');
  button.type='button';
  button.title=label;
  button.setAttribute('aria-label',label);
  button.innerHTML=`<i class="uil ${icon}" aria-hidden="true"></i>`;
  button.onclick=action;
  return button;
}

function exportChat(widget,conversation) {
  const lines=conversation.messages.map(message=>{
    const who=message.role==='user'?'You':'Assistant';
    return '## '+who+'\n\n'+(message.hasImage?'*Image attached for this turn only.*\n\n':'')+message.content;
  });
  const url=URL.createObjectURL(new Blob([['# '+conversation.title,...lines].join('\n\n')+'\n'],{type:'text/markdown;charset=utf-8'}));
  const a=document.createElement('a');
  a.href=url;
  const name=conversation.title.replace(/[<>:"/\\|?*\p{Cc}]/gu,' ').trim().slice(0,90).replace(/[. ]+$/,'')||'Chat';
  const reserved=/^(?:con|nul|prn|aux|com\d|lpt\d)(?:\.|$)/i.test(name);
  a.download=(reserved?'Chat - ':'')+name+'.md';
  widget.append(a);
  a.click();
  a.remove();
  setTimeout(()=>URL.revokeObjectURL(url),60000);
}

async function prepareImage(file) {
  if (!file || !['image/jpeg','image/png','image/webp'].includes(file.type)) throw Error('Choose a JPEG, PNG or WebP image.');
  if (file.size>15*1024*1024) throw Error('Choose an image smaller than 15 MB.');
  const url=URL.createObjectURL(file);
  try {
    const image=new Image();
    image.src=url;
    await image.decode();
    const {naturalWidth:w,naturalHeight:h}=image;
    if (!w||!h||w*h>60000000) throw Error('Choose a smaller image.');
    const ratio=Math.min(1,1920/Math.max(w,h));
    // Strip metadata and keep a bounded inline request, even for camera photos.
    const canvas=document.createElement('canvas');
    canvas.width=Math.max(1,Math.round(w*ratio));
    canvas.height=Math.max(1,Math.round(h*ratio));
    const ctx=canvas.getContext('2d');
    ctx.fillStyle='#fff';
    ctx.fillRect(0,0,canvas.width,canvas.height);
    ctx.drawImage(image,0,0,canvas.width,canvas.height);
    const jpeg=canvas.toDataURL('image/jpeg',.9);
    if (!jpeg.startsWith('data:image/jpeg;base64,')) throw Error('Could not read the image.');
    return {mimeType:'image/jpeg',data:jpeg.split(',')[1]};
  } finally {URL.revokeObjectURL(url);}
}

function createComposer(widget,editor,runtime) {
  const field=widget.querySelector('.one-button-ai-input');
  const form=widget.querySelector('.one-button-ai-form');
  const file=widget.querySelector('.chat-file');
  const picker=widget.querySelector('.chat-attach');
  const tray=widget.querySelector('.chat-preview');
  const send=widget.querySelector('.one-button-ai-send');
  const messages=widget.querySelector('.one-button-ai-messages');
  const latest=widget.querySelector('.chat-latest');
  const images=new Map();
  const state={id:'',field,images,preview};
  const busy=()=>editor.aiRequests.has(widget.dataset.id)||editor.isEditMode;
  function preview() {
    const item=images.get(state.id);
    tray.replaceChildren();
    tray.hidden=!item;
    if (!item) return;
    const img=document.createElement('img');
    img.alt='Attached image';
    img.src='data:'+item.mimeType+';base64,'+item.data;
    const remove=iconButton('uil-times','Remove image',()=>{
      if (busy()) return;
      images.delete(state.id);preview();field.focus();
    });
    tray.append(img,'Sent to Gemini with this message only',remove);
  }
  async function attach(image) {
    if (!image || busy() || picker.disabled) return;
    const id=state.id;
    picker.disabled=send.disabled=true;
    try {
      const attachment=await prepareImage(image);
      if (id!==state.id || !widget.isConnected) return;
      images.set(id,attachment);
      preview();
      field.focus();
    } catch(error) {notify(error.name==='EncodingError'?'This image could not be opened.':error.message);}
    finally {picker.disabled=send.disabled=false;}
  }
  picker.onclick=()=>{if(!busy())file.click();};
  file.onchange=()=>{attach(file.files[0]);file.value='';};
  field.addEventListener('paste',event=>{
    if (event.clipboardData?.files.length) {
      event.preventDefault();
      attach(event.clipboardData.files[0]);
    }
  });
  form.addEventListener('dragover',e=>{if(e.dataTransfer.types.includes('Files'))e.preventDefault();});
  form.addEventListener('drop',e=>{
    if (!e.dataTransfer.files.length) return;
    e.preventDefault();
    attach(e.dataTransfer.files[0]);
  });
  field.addEventListener('input',()=>store(widget,state.id,field.value));
  messages.addEventListener('scroll',()=>{
    latest.hidden=messages.scrollHeight-messages.scrollTop-messages.clientHeight<135;
  },{passive:true});
  latest.onclick=()=>{messages.scrollTop=messages.scrollHeight;};
  widget.querySelector('.chat-download').onclick=()=>{
    const conversation=editor.getAiActiveConversation(widget.dataset.id).conversation;
    if (conversation?.messages.length) exportChat(widget,conversation);
  };
  state.configure=async()=>{
    if(widget.classList.contains('fullscreen')) toggleExpanded();
    await runtime.openSettings();
    document.querySelector('[data-settings-target="settings-ai-section"]')?.click();
    document.getElementById('openai-api-key')?.focus();
  };
  composers.set(widget,state);
  return state;
}

export function syncComposer(widget,editor,runtime,conversation) {
  const state=composers.get(widget)||createComposer(widget,editor,runtime);
  if (state.id!==conversation.id) {
    const initial=!state.id;
    state.id=conversation.id;
    if (!initial||!state.field.value) state.field.value=read(widget,conversation.id);
    else store(widget,conversation.id,state.field.value);
    state.preview();
    editor.fitAiInputHeight(widget);
  }
  widget.querySelector('.chat-latest').hidden=true;
  widget.querySelector('.chat-download').hidden=!conversation.messages.length;
  widget.querySelector('.one-button-ai-clear-btn').disabled=!conversation.messages.length;
  widget.querySelector('.one-button-ai-title').textContent=
    conversation.messages.length||conversation.titleMode==='custom'?conversation.title:editor.getWidgetSettings(widget.dataset.id,'ai').title||'AI Chat';
  return state;
}

export function starters(widget,runtime,empty) {
  const {field,configure}=composers.get(widget);
  const available=!!String(runtime.currentSettings.geminiApiKey||'').trim();
  const options=document.createElement('div');
  options.className='chat-starters';
  for(const [icon,label,template] of prompts) {
    const btn=iconButton(icon,label,()=>{
      field.value=template+field.value.trimStart();
      field.dispatchEvent(new Event('input',{bubbles:true}));
      field.focus();
      field.setSelectionRange(field.value.length,field.value.length);
    });
    btn.append(label);
    options.append(btn);
  }
  empty.append(options);
  if (!available) {
    const setup=iconButton('uil-key-round','Set up Gemini',configure);
    setup.className='chat-connect';
    setup.append('Set up Gemini');
    empty.append(setup);
  }
}

export function addMessageActions(editor,widget,row,conversation,i) {
  const entries=conversation.messages;
  const message=entries[i];
  const bar=document.createElement('div');
  bar.className='chat-message-tools';
  const user=message.role==='user';
  const widgetId=widget.dataset.id;
  const refresh=()=>editor.renderAiWidgetHistory(widget);
  const copy=iconButton('uil-copy','Copy message',async()=>{
    try {
      await navigator.clipboard.writeText(message.content);
      copy.firstElementChild.className='uil uil-check';
      setTimeout(()=>copy.firstElementChild.className='uil uil-copy',1600);
    } catch {
      const range=document.createRange();
      range.selectNodeContents(row.querySelector('.one-button-ai-msg-bubble'));
      const selection=getSelection();
      selection.removeAllRanges();selection.addRange(range);
      notify('Message selected. Use your browser’s Copy command.');
    }
  });
  if (message.hasImage) {
    const label=document.createElement('small');
    label.textContent='Image attached';
    bar.append(label);
  }
  bar.append(copy);
  if (user) {
    bar.append(iconButton('uil-pen','Edit in a new chat',()=>{
      if (editor.aiRequests.has(widgetId)) return;
      editor.createAiConversation(widgetId,entries.slice(0,i));
      refresh();
      const input=widget.querySelector('.one-button-ai-input');
      input.value=message.content;
      input.dispatchEvent(new Event('input',{bubbles:true}));
      input.focus();
      if (message.hasImage) notify('Attach the image again to include it.');
    }));
  } else if (i===entries.length-1 && entries[i-1]?.role==='user'&&!entries[i-1].hasImage) {
    const versions=message.versions;
    if (versions?.length>1) {
      const change=step=>{
        if (editor.aiRequests.has(widgetId)) return;
        const choice=versions.indexOf(message.content)+step;
        if (!versions[choice]) return;
        message.content=versions[choice];
        editor.setAiWidgetHistory(widgetId,entries);
        refresh();
      };
      const index=versions.indexOf(message.content);
      const previous=iconButton('uil-angle-left','Previous reply',()=>change(-1));
      const next=iconButton('uil-angle-right','Next reply',()=>change(1));
      previous.disabled=index===0;
      next.disabled=index===versions.length-1;
      bar.append(previous,(index+1)+' / '+versions.length,next);
    }
    bar.append(iconButton('uil-refresh','Try another reply',()=>{
      if (!editor.aiRequests.has(widgetId)) editor.sendAiWidgetPrompt(widget,entries[i-1].content,{retry:true});
    }));
  }
  row.append(bar);
}
