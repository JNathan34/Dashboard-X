export const pictureLibrary=`
  <div class="widget-settings-group picture-library">
    <div class="library-heading"><label for="widget-settings-image-file">Photos</label>
      <button type="button" class="settings-btn" id="widget-settings-image-upload-btn"><i class="uil uil-upload"></i> Add photos</button>
      <input type="file" id="widget-settings-image-file" accept="image/*,.svg" multiple hidden>
    </div>
    <div class="picture-list" aria-label="Photos in display order"></div>
    <p class="widget-settings-note" id="picture-tip">Choose a cover by selecting a photo. Adding multiple photos starts a slideshow.</p>
    <div class="picture-link">
      <input class="settings-input" id="picture-link" aria-label="Photo link" type="url" placeholder="Paste a photo link" autocomplete="off">
      <button class="settings-btn" type="button" id="picture-add-link">Add link</button>
    </div>
    <div class="picture-feedback"><span role="status"></span><button type="button" hidden>Undo</button></div>
  </div>
  <div class="widget-settings-group" style="grid-column:1/-1">
    <label>Photo description</label>
    <input type="text" class="settings-input" data-setting="description" placeholder="Describe the photo or album" maxlength="180">
  </div>`;

export function bindPictureLibrary(body, settings, runtime, update) {
  const list=body.querySelector('.picture-list');
  const upload=body.querySelector('#widget-settings-image-upload-btn');
  const input=body.querySelector('#widget-settings-image-file');
  const link=body.querySelector('#picture-link');
  const message=body.querySelector('.picture-feedback span');
  const undo=body.querySelector('.picture-feedback button');
  const carousel=body.querySelector('[data-setting=carouselEnabled]');
  const prepareFile=runtime.prepareBackgroundUpload;
  let sources=runtime.pictureSources(settings);
  let removed;
  const status=(text,restore=false)=>{
    message.textContent=text;
    undo.hidden=!restore;
  };
  const render=()=>{
    list.replaceChildren();
    for (const [index,url] of sources.entries()) {
      const thumb=document.createElement('div');
      thumb.className='picture-thumb';
      const cover=document.createElement('button');
      cover.type='button';
      cover.title=index===0?'Cover photo':'Make cover photo';
      cover.setAttribute('aria-label',cover.title+' '+(index+1));
      cover.setAttribute('aria-pressed',String(index===0));
      const image=new Image();
      image.decoding='async';
      image.loading='lazy';
      image.alt='';
      image.referrerPolicy='no-referrer';
      image.onerror=()=>{image.hidden=true;cover.textContent='Unavailable'};
      image.src=url;
      cover.append(image);
      cover.onclick=()=>{
        if (!index) return;
        const [first]=sources.splice(index,1);
        sources.unshift(first);
        save();
        status('Cover updated');
        list.querySelector('button').focus();
      };
      const remove=document.createElement('button');
      remove.type='button';
      remove.className='picture-remove';
      remove.title='Remove photo';
      remove.setAttribute('aria-label','Remove photo '+(index+1));
      remove.innerHTML='<i class="uil uil-times"></i>';
      remove.onclick=()=>{
        removed={url,index,play:carousel.checked};
        sources.splice(index,1);
        save();
        status('Photo removed',true);
        undo.focus({preventScroll:true});
      };
      thumb.append(cover,remove);
      list.append(thumb);
    }
    list.hidden=!sources.length;
    carousel.disabled=sources.length<2;
    if (carousel.disabled) carousel.checked=false;
    for (const row of body.querySelectorAll('[data-image-carousel]')) row.hidden=!carousel.checked;
  };
  const save=()=>{
    render();
    update({imageUrl:sources[0]||'',imageUrls:sources.slice(1).join('\n'),carouselEnabled:carousel.checked});
  };
  carousel.addEventListener('change',render);
  undo.onclick=()=>{
    if (!removed) return;
    sources.splice(removed.index,0,removed.url);
    carousel.checked=removed.play;
    removed=null;
    save();
    status('Photo restored');
  };
  const append=values=>{
    const before=sources.length;
    sources=[...new Set([...sources,...values])];
    const added=sources.length-before;
    if (!added) return status('Already in this album');
    if (sources.length>1) carousel.checked=true;
    save();
    status(added===1?'Photo added':added+' photos added');
  };
  const addLink=()=>{
    try {
      const url=new URL(link.value.trim());
      if (!['http:','https:'].includes(url.protocol) || url.username || url.password) throw Error();
      append([url.href]);
      link.value='';
    } catch {
      status('Enter a full http or https link to a photo.');
      link.focus();
    }
  };
  body.querySelector('#picture-add-link').onclick=addLink;
  link.onkeydown=e=>{ if (e.key==='Enter' && !e.isComposing) {e.preventDefault();addLink()} };
  upload.onclick=()=>input.click();
  input.onchange=async()=>{
    const files=Array.from(input.files||[]);
    if(!files.length) return;
    upload.disabled=true;
    const processed=[];
    try {
      for (const [i,file] of files.entries()){
        if (!list.isConnected) return;
        status('Preparing photo '+(i+1)+' of '+files.length+'…');
        processed.push(await prepareFile(file,'photo'));
      }
      if (list.isConnected) append(processed);
    } catch {
      status('Could not open one of the photos. Try a PNG, JPEG or WebP file.');
    } finally {
      input.value='';
      upload.disabled=false;
    }
  };
  render();
}
