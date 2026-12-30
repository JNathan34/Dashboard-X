import{K as N,L as I,M as q,e as P,v as H,w as M}from"./chunk-SSKWX63B.js";import"./chunk-T6QGWFH3.js";var U={Apps:{amazon:["Amazon","#ffb04c"],ebay:["eBay","#9ed8ff"],plex:["Plex","#ffc24b"]},"Home server":{adguard:["AdGuard","#76d8a2"],emby:["Emby","#82db70"],filezilla:["FileZilla","#ff8d88"],grafana:["Grafana","#ff9c43"],homarr:["Homarr","#ff7186"],homeassistant:["Home Assistant","#41cbff"],immich:["Immich","#ff92ba"],jellyfin:["Jellyfin","#a5a2ff"],linux:["Linux","#ffe397"],nextcloud:["Nextcloud","#73caff"],paperlessngx:["Paperless-ngx","#77dea8"],pihole:["Pi-hole","#ff7979"],portainer:["Portainer","#5acafa"],proxmox:["Proxmox","#ffab58"],qbittorrent:["qBittorrent","#89c9ff"],radarr:["Radarr","#ffe16e"],raspberrypi:["Raspberry Pi","#ff83a1"],sonarr:["Sonarr","#73dafa"],synology:["Synology","#e9edf8"],tailscale:["Tailscale","#e4ebff"],truenas:["TrueNAS","#77c5ff"],unraid:["Unraid","#ff9673"],uptimekuma:["Uptime Kuma","#70efaf"],webmin:["Webmin","#fff6a5"]},Symbols:{star:["Star"],bookmark:["Bookmark"],heart:["Favourite"],house:["Home"],"briefcase-business":["Work"],"folder-closed":["Folder"],folders:["Library"],server:["Server"],"hard-drive":["Drive"],monitor:["Desktop"],smartphone:["Phone"],"ethernet-port":["Network"],"tv-minimal-play":["TV"],clapperboard:["Movies"],film:["Film"],popcorn:["Requests"],"chart-no-axes-combined":["Activity"],camera:["Camera"],"gamepad-2":["Games"],music:["Music"],headphones:["Audio"],"gallery-vertical-end":["Photos"],"message-circle":["Chat"],"messages-square":["Messages"],mail:["Mail"],"calendar-check":["Calendar"],"list-todo":["Tasks"],"code-xml":["Code"],terminal:["Terminal"],"key-round":["Passwords"],"shield-check":["Security"],wrench:["Tools"],cpu:["System"],route:["Directions"],rocket:["Launch"],"shopping-cart":["Shopping"],wallet:["Wallet"],"book-open":["Reading"],"graduation-cap":["School"],globe:["Web"],"map-pin":["Map"]}};var G=Object.entries(U).map(([e,y])=>{let n=Object.entries(y).map(([i,[l]])=>({id:"art-"+i,label:l}));if(e==="Apps"){for(let i of I){let l=q[i.name.toLowerCase()]||i.logo;l&&n.push({id:"mark-"+l,label:i.name})}n.sort((i,l)=>i.label.localeCompare(l.label))}return{section:e,items:n}});function W(e,y,n){let i=e.querySelector("input"),l=e.querySelector(".local-art-grid"),u=e.querySelector("output"),r=[];function p(c){for(let d of r){let t=c===d.value;d.setAttribute("aria-pressed",String(t)),t&&(u.textContent=d.title)}}function v(){let c=i.value.trim().toLowerCase(),d=document.createDocumentFragment();r.length=0;for(let{section:t,items:o}of G){let s=o.filter(a=>[t,a.label,a.id.slice(a.id.indexOf("-")+1)].some(f=>f.toLowerCase().includes(c)));if(!s.length)continue;let m=document.createElement("strong");m.textContent=t,d.append(m);for(let{id:a,label:f}of s){let h=document.createElement("button");h.type="button",h.title=f,h.setAttribute("aria-label",f),h.value=a,h.innerHTML=N(a),h.onclick=()=>{y=a,p(a),n(a)},r.push(h),d.append(h)}}if(!r.length){let t=document.createElement("span");t.textContent="No matching icons",d.append(t)}l.replaceChildren(d),l.scrollTop=0,p(y||"art-star")}i.addEventListener("input",v),i.addEventListener("keydown",c=>{c.key==="Escape"&&i.value&&(c.stopPropagation(),c.preventDefault(),i.value="",v()),c.key==="Enter"&&r.length&&(c.preventDefault(),r[0].click()),c.key==="ArrowDown"&&(c.preventDefault(),r[0]?.focus())}),l.onkeydown=c=>{let d=r.indexOf(c.target);if(d<0)return;let t=getComputedStyle(l).gridTemplateColumns.split(" ").length,o={ArrowLeft:d-1,ArrowRight:d+1,ArrowDown:d+t,ArrowUp:d-t,Home:0,End:r.length-1}[c.key];Number.isInteger(o)&&(c.preventDefault(),o<0?i.focus():r[Math.min(r.length-1,o)].focus())},v()}function F(e,y,n,i){let l=document.createElement("div");l.className="widget-settings-grid";function u(p,v,c="text",d={}){let t=document.createElement("div");t.className="widget-settings-group",t.style.gridColumn="1 / -1";let o=document.createElement("label");o.textContent=v;let s=document.createElement(c==="select"?"select":"input");if(c==="select")for(let[m,a]of d)s.add(new Option(a,m));else s.type=c,Object.assign(s,d);return s.className="settings-input",c==="color"&&s.classList.add("widget-color-input"),s.dataset.setting=p,t.append(o,s),l.append(t),s}let r=(p,v,c)=>u(p,v,"select",c);if(u("title","Title","text",{placeholder:M(y)[1],maxLength:100}),y==="world"){let p=Intl.supportedValuesOf?.("timeZone")||["Asia/Tokyo","Asia/Kolkata","Europe/Paris","America/Los_Angeles","America/New_York","Australia/Sydney"],v=new Set(["UTC",Intl.DateTimeFormat().resolvedOptions().timeZone,"Europe/London",i.zone,...p]);r("zone","Time zone",[...v].filter(c=>typeof c=="string").map(c=>[c,c.replaceAll("_"," ")])),r("hourFormat","Time format",[["auto","Dashboard setting"],["12","12 hours"],["24","24 hours"]]),u("showSeconds","Show seconds","checkbox").className=""}if(y==="countdate"&&u("date","Target date and local time","datetime-local"),y==="progress"&&(u("target","Target","number",{min:1e-6,max:1e15,step:"any"}),u("unit","Units","text",{placeholder:"Books, km, points\u2026",maxLength:16})),(y==="counter"||y==="progress")&&u("step","Step size","number",{min:1e-6,max:1e12,step:"any"}),y==="agenda"&&r("range","Time range",[[1,"Today"],[7,"Next 7 days"],[14,"Next 14 days"],[30,"Next 30 days"],[90,"Next 90 days"]]),y==="focus"){u("focusMins","Focus minutes","number",{min:1,max:180}),u("breakMins","Break minutes","number",{min:1,max:180});let p=document.createElement("small");p.className="widget-settings-note",p.textContent="New durations take effect at the next session or reset.",l.append(p)}if(y==="page-link"&&r("page","Destination page",n.launcher.workspace.data.pages.map(p=>[p.id,p.name])),y==="top-processes"&&r("sort","Sort by",[["cpu","CPU"],["ramMb","Memory"],["readMB","Read rate"],["writeMB","Write rate"]]),y==="overseerr-requests"&&(r("filter","Show requests",[["all","Recent and pending"],["pending","Only pending"]]),u("showNames","Show requester names","checkbox").className=""),y==="plex-recent"&&r("view","Layout",[["posters","Poster grid"],["list","List"]]),(["power","cpu","gpu","ram","vram","network"].includes(y)||y.endsWith("-temp"))&&r("chartMode","Chart",[["area","Filled line"],["line","Line"],["number","Numbers only"]]),u("accentColor","Accent colour","color"),u("fontScale","Text size","range",{min:.75,max:1.6,step:.05}),H(y)){let p=document.createElement("p");p.className="widget-settings-note",p.textContent="This card hides when you lock the server. Live readings stay off your backups.",l.append(p)}e.replaceChildren(l)}var D=`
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
  </div>`;function z(e,y,n,i){let l=e.querySelector(".picture-list"),u=e.querySelector("#widget-settings-image-upload-btn"),r=e.querySelector("#widget-settings-image-file"),p=e.querySelector("#picture-link"),v=e.querySelector(".picture-feedback span"),c=e.querySelector(".picture-feedback button"),d=e.querySelector("[data-setting=carouselEnabled]"),t=n.prepareBackgroundUpload,o=n.pictureSources(y),s,m=(g,x=!1)=>{v.textContent=g,c.hidden=!x},a=()=>{l.replaceChildren();for(let[g,x]of o.entries()){let w=document.createElement("div");w.className="picture-thumb";let b=document.createElement("button");b.type="button",b.title=g===0?"Cover photo":"Make cover photo",b.setAttribute("aria-label",b.title+" "+(g+1)),b.setAttribute("aria-pressed",String(g===0));let S=new Image;S.decoding="async",S.loading="lazy",S.alt="",S.referrerPolicy="no-referrer",S.onerror=()=>{S.hidden=!0,b.textContent="Unavailable"},S.src=x,b.append(S),b.onclick=()=>{if(!g)return;let[A]=o.splice(g,1);o.unshift(A),f(),m("Cover updated"),l.querySelector("button").focus()};let k=document.createElement("button");k.type="button",k.className="picture-remove",k.title="Remove photo",k.setAttribute("aria-label","Remove photo "+(g+1)),k.innerHTML='<i class="uil uil-times"></i>',k.onclick=()=>{s={url:x,index:g,play:d.checked},o.splice(g,1),f(),m("Photo removed",!0),c.focus({preventScroll:!0})},w.append(b,k),l.append(w)}l.hidden=!o.length,d.disabled=o.length<2,d.disabled&&(d.checked=!1);for(let g of e.querySelectorAll("[data-image-carousel]"))g.hidden=!d.checked},f=()=>{a(),i({imageUrl:o[0]||"",imageUrls:o.slice(1).join(`
`),carouselEnabled:d.checked})};d.addEventListener("change",a),c.onclick=()=>{s&&(o.splice(s.index,0,s.url),d.checked=s.play,s=null,f(),m("Photo restored"))};let h=g=>{let x=o.length;o=[...new Set([...o,...g])];let w=o.length-x;if(!w)return m("Already in this album");o.length>1&&(d.checked=!0),f(),m(w===1?"Photo added":w+" photos added")},L=()=>{try{let g=new URL(p.value.trim());if(!["http:","https:"].includes(g.protocol)||g.username||g.password)throw Error();h([g.href]),p.value=""}catch{m("Enter a full http or https link to a photo."),p.focus()}};e.querySelector("#picture-add-link").onclick=L,p.onkeydown=g=>{g.key==="Enter"&&!g.isComposing&&(g.preventDefault(),L())},u.onclick=()=>r.click(),r.onchange=async()=>{let g=Array.from(r.files||[]);if(!g.length)return;u.disabled=!0;let x=[];try{for(let[w,b]of g.entries()){if(!l.isConnected)return;m("Preparing photo "+(w+1)+" of "+g.length+"\u2026"),x.push(await t(b,"photo"))}l.isConnected&&h(x)}catch{m("Could not open one of the photos. Try a PNG, JPEG or WebP file.")}finally{r.value="",u.disabled=!1}},a()}function ee(e){return{methods:{openWidgetSettingsPanel(n){let i=n||null,l=String(i?.dataset?.id||"").trim(),u=this.inferWidgetType(i);!l||!u||!e.widgetSettingsModal||!e.widgetSettingsBody||(this.deleteMode&&this.setDeleteMode(!1),e.settingsPanel?.classList.remove("open"),this.closeAddWidgetPanel(),this.activeSettingsWidgetId=l,this.renderWidgetSettingsPanel(l,u),e.widgetSettingsModal.classList.add("open"),e.widgetSettingsModal.setAttribute("aria-hidden","false"))},updateShortcutPreview(n){let i=e.widgetSettingsBody,l=document.getElementById("shortcut-preview");if(!n||!l)return;let u=document.createElement("div");u.className="apps-item";for(let v of n.classList)(v.startsWith("icon-label-")||v==="dark-logo-tile")&&u.classList.add(v);n.dataset.brand&&(u.dataset.brand=n.dataset.brand);for(let v of["background","border","border-color","--icon-label-font-size","--icon-label-color","--widget-icon-scale"])u.style.setProperty(v,n.style.getPropertyValue(v));let r=getComputedStyle(n).getPropertyValue("--shelf-icon")||n.style.getPropertyValue("--single-icon-size");r&&u.style.setProperty("--shelf-icon",r);for(let v of n.querySelectorAll(".apps-icon,.apps-text,.app-mark"))u.append(v.cloneNode(!0));l.replaceChildren(u);let p=!!u.dataset.brand;i.querySelector(".brand-hint").hidden=!p;for(let v of i.querySelectorAll(".standard-tile-settings"))v.hidden=p;l.dataset.kind=p?"Branded tile":"Icon and label"},renderWidgetSettingsPanel(n,i){if(!e.widgetSettingsBody||!e.widgetSettingsTitle)return;document.getElementById("shortcut-preview")?.remove(),e.widgetSettingsBody.dataset.type=i;let l=this.getWidgetLabel(n,i),u=this.getWidgetSettings(n,i),r=Object.entries(e.CONFIG.AI_MODELS).map(([d,t])=>`<option value="${d}">${e.escapeHtml(t)}</option>`).join(""),p=e.CONFIG.AI_MODELS[e.currentSettings.aiModel]||e.currentSettings.aiModel||"Default";if(e.widgetSettingsTitle.textContent=`${l} Settings`,i==="app"){let d=e.APPS.find(o=>String(o?.id||"").trim()===n)||(n===e.ONE_BUTTON_DEFAULT_APP.id?e.ONE_BUTTON_DEFAULT_APP:null),t=document.createElement("div");t.id="shortcut-preview",t.setAttribute("aria-hidden","true"),e.widgetSettingsTitle.before(t),e.widgetSettingsBody.innerHTML=`
          <div class="widget-settings-grid link-preferences">
            <div class="widget-settings-group" style="grid-column: 1 / -1;">
              <label>Name</label>
              <input type="text" class="settings-input" data-app-setting="name" placeholder="e.g. YouTube">
            </div>
            <div class="widget-settings-group" style="grid-column: 1 / -1;">
              <label>URL</label>
              <input type="text" class="settings-input" data-app-setting="url" inputmode="url" autocapitalize="off" spellcheck="false" aria-describedby="target-error" placeholder="https://youtube.com">
              <p class="form-error" id="target-error" role="alert"></p>
            </div>
            <div class="widget-settings-group" style="grid-column:1/-1">
              <label>Open shortcut in</label>
              <select class="settings-input" data-setting="openTarget">
                <option value="default">Use dashboard setting</option>
                <option value="current">Current tab</option>
                <option value="new">New tab</option>
              </select>
            </div>
            <div class="widget-settings-group" style="grid-column:1/-1">
              <label>Group</label>
              <input type="text" class="settings-input" data-app-setting="group" list="group-options" autocomplete="off" maxlength="50" placeholder="None">
              <p class="widget-settings-note">Filter by group in Apps. Clear the name to ungroup.</p>
            </div>
          </div>
          <div class="widget-settings-divider"></div>
          <div class="widget-settings-group">
            <label>Tile style</label>
            <select class="settings-input" data-setting="iconSource">
              <option value="default">Automatic</option>
              <option value="standard">Icon and label</option>
              <option value="library">Built-in icon library</option>
              <option value="website">Website icon from Google</option>
              <option value="text">Text</option>
              <option value="custom">Custom icon</option>
            </select>
          </div>
          <p class="brand-hint widget-settings-note" hidden>Using built-in artwork. Select Icon and label to change the label or background.</p>
          <div class="widget-settings-group icon-library" data-icon-source="library">
            <label for="art-search">Choose an icon <output></output></label>
            <input type="search" class="settings-input" autocomplete="off" id="art-search" placeholder="Find a logo or symbol">
            <div class="local-art-grid" role="group" aria-label="Local artwork"></div>
            <p class="widget-settings-note">These icons work offline. Your shortcut address stays on this device when the icon loads.</p>
          </div>
          <div class="widget-settings-group" data-icon-source="custom">
            <label>Icon name or image link</label>
            <div class="icon-preview" hidden>
              <img alt="Uploaded icon" width="44" height="44"><span>Uploaded icon</span>
              <button type="button" class="settings-btn">Remove</button>
            </div>
            <input type="text" class="settings-input" data-setting="customIcon" placeholder="uil-youtube or https://.../icon.png">
            <div class="widget-settings-inline">
              <button type="button" class="settings-btn" id="widget-settings-icon-upload-btn">Upload Icon</button>
              <input type="file" id="widget-settings-icon-file" accept="image/*,.svg" style="display:none;">
            </div>
            <p class="widget-settings-note widget-settings-app-target">Target: ${this.escapeAiHtml(d?.name||"App shortcut")}</p>
          </div>
          <div class="widget-settings-group" data-icon-source="text">
            <label>Icon text</label>
            <input type="text" class="settings-input" data-setting="iconText" placeholder="YT">
            <p class="widget-settings-note">Use letters, numbers, or emoji. Leave blank to auto-generate.</p>
          </div>
          <div class="widget-settings-group">
            <label>Icon size</label>
            <input type="range" min="0.6" max="1.8" step="0.01" data-setting="iconScale">
          </div>
          <div class="widget-settings-divider standard-tile-settings"></div>
          <div class="widget-settings-grid standard-tile-settings">
            <div class="widget-settings-group" style="grid-column: 1 / -1;">
              <label>Label text</label>
              <input type="text" class="settings-input" data-setting="labelText" placeholder="(use app name)">
              <p class="widget-settings-note">Leave blank to use the app name.</p>
            </div>
            <div class="widget-settings-group">
              <label>Show label</label>
              <select class="settings-input" data-setting="labelVisibility">
                <option value="global">Use Global</option>
                <option value="always">Always</option>
                <option value="hover">On Hover</option>
                <option value="hidden">Hidden</option>
              </select>
            </div>
            <div class="widget-settings-group">
              <label>Label background</label>
              <select class="settings-input" data-setting="labelBubble">
                <option value="global">Use Global</option>
                <option value="on">On</option>
                <option value="off">Off</option>
              </select>
            </div>
            <div class="widget-settings-group">
              <label>Label size</label>
              <select class="settings-input" data-setting="labelSizeMode">
                <option value="global">Use Global</option>
                <option value="custom">Custom</option>
              </select>
              <input type="range" min="0.55" max="1.1" step="0.01" data-setting="labelSize">
            </div>
            <div class="widget-settings-group">
              <label>Label colour</label>
              <select class="settings-input" data-setting="labelColorMode">
                <option value="global">Use Global</option>
                <option value="custom">Custom</option>
              </select>
              <input type="color" class="settings-input widget-color-input" data-setting="labelColor">
            </div>
          </div>
        `}else i==="time"?e.widgetSettingsBody.innerHTML=`
          <div class="widget-settings-grid">
            <div class="widget-settings-group">
              <label>Time Format</label>
              <select class="settings-input" data-setting="timeFormat">
                <option value="global">Use Global</option>
                <option value="12">12 hour</option>
                <option value="24">24 hour</option>
              </select>
            </div>
            <div class="widget-settings-group">
              <label>Show Seconds</label>
              <label class="widget-settings-check">
                <input type="checkbox" data-setting="showSeconds">
                <span>Enabled</span>
              </label>
            </div>
            <div class="widget-settings-group">
              <label>Show Date</label>
              <label class="widget-settings-check">
                <input type="checkbox" data-setting="showDate">
                <span>Enabled</span>
              </label>
              <p class="widget-settings-note">Adds a date line below the time.</p>
            </div>
            <div class="widget-settings-group">
              <label>Date Format</label>
              <select class="settings-input" data-setting="dateFormat">
                <option value="long">Long</option>
                <option value="short">Short</option>
                <option value="numeric">Numeric</option>
              </select>
            </div>
            <div class="widget-settings-group">
              <label>Font</label>
              <select class="settings-input" data-setting="fontFamily">
                <option value="inherit">Default</option>
                <option value="Inter, sans-serif">Inter</option>
                <option value="Arial, sans-serif">Arial</option>
                <option value="'Segoe UI', sans-serif">Segoe UI</option>
                <option value="'Courier New', monospace">Courier</option>
              </select>
            </div>
            <div class="widget-settings-group">
              <label>Font Size (rem)</label>
              <input type="number" min="0" max="8" step="0.1" class="settings-input" data-setting="fontSize" placeholder="Auto">
            </div>
            <div class="widget-settings-group">
              <label>Text Color</label>
              <input type="color" class="settings-input widget-color-input" data-setting="color">
            </div>
          </div>
        `:i==="date"?e.widgetSettingsBody.innerHTML=`
          <div class="widget-settings-grid">
            <div class="widget-settings-group">
              <label>Date Format</label>
              <select class="settings-input" data-setting="dateFormat">
                <option value="long">Long</option>
                <option value="short">Short</option>
                <option value="numeric">Numeric</option>
              </select>
            </div>
            <div class="widget-settings-group">
              <label>Font</label>
              <select class="settings-input" data-setting="fontFamily">
                <option value="inherit">Default</option>
                <option value="Inter, sans-serif">Inter</option>
                <option value="Arial, sans-serif">Arial</option>
                <option value="'Segoe UI', sans-serif">Segoe UI</option>
                <option value="'Courier New', monospace">Courier</option>
              </select>
            </div>
            <div class="widget-settings-group">
              <label>Font Size (rem)</label>
              <input type="number" min="0" max="6" step="0.1" class="settings-input" data-setting="fontSize" placeholder="Auto">
            </div>
            <div class="widget-settings-group">
              <label>Text Color</label>
              <input type="color" class="settings-input widget-color-input" data-setting="color">
            </div>
          </div>
        `:i==="analog"?e.widgetSettingsBody.innerHTML=`
          <div class="widget-settings-grid">
            <div class="widget-settings-group">
              <label>Show Seconds Hand</label>
              <label class="widget-settings-check">
                <input type="checkbox" data-setting="showSeconds">
                <span>Enabled</span>
              </label>
            </div>
            <div class="widget-settings-group">
              <label>Show Numbers</label>
              <label class="widget-settings-check">
                <input type="checkbox" data-setting="showNumbers">
                <span>Enabled</span>
              </label>
            </div>
            <div class="widget-settings-group">
              <label>Accent Color</label>
              <input type="color" class="settings-input widget-color-input" data-setting="accentColor">
            </div>
          </div>
        `:i==="ai"?e.widgetSettingsBody.innerHTML=`
          <div class="widget-settings-grid">
            <div class="widget-settings-group">
              <label>Widget Title</label>
              <input type="text" class="settings-input" data-setting="title" placeholder="AI Chat">
            </div>
            <div class="widget-settings-group">
              <label>Input Placeholder</label>
              <input type="text" class="settings-input" data-setting="placeholder" placeholder="Ask something...">
            </div>
            <div class="widget-settings-group">
              <label>Content Scale</label>
              <input type="range" min="0.75" max="1.6" step="0.05" data-setting="fontScale">
            </div>
            <div class="widget-settings-group">
              <label>Model</label>
              <select class="settings-input" data-setting="model">
                <option value="">Use Global (${e.escapeHtml(p)})</option>
                ${r}
              </select>
            </div>
            <div class="widget-settings-group">
              <label>Response refresh interval</label>
              <input type="range" min="8" max="60" step="2" data-setting="typingSpeed">
            </div>
            <div class="widget-settings-group">
              <label>Chat History</label>
              <button type="button" class="settings-btn" id="widget-settings-ai-clear-chat-btn">Clear all chats</button>
            </div>
          </div>
        `:i==="image"?e.widgetSettingsBody.innerHTML=`
          <div class="widget-settings-grid">
            ${D}
            <div class="widget-settings-group">
              <label>Slideshow</label>
              <label class="widget-settings-check">
                <input type="checkbox" data-setting="carouselEnabled">
                <span>Play automatically</span>
              </label>
            </div>
            <div class="widget-settings-group" data-image-carousel>
              <label>Time per photo</label>
              <input type="range" min="2" max="60" step="1" data-setting="carouselIntervalSec">
            </div>
            <div class="widget-settings-group" data-image-carousel>
              <label>Shuffle</label>
              <label class="widget-settings-check">
                <input type="checkbox" data-setting="carouselShuffle">
                <span>Enabled</span>
              </label>
            </div>
            <div class="widget-settings-group">
              <label>Fit Mode</label>
              <select class="settings-input" data-setting="imageFit">
                <option value="cover">Cover</option>
                <option value="contain">Contain</option>
                <option value="fill">Fill</option>
              </select>
            </div>
            <div class="widget-settings-group">
              <label>Image Opacity</label>
              <input type="range" min="0.2" max="1" step="0.05" data-setting="imageOpacity">
            </div>
          </div>
        `:i==="text"?e.widgetSettingsBody.innerHTML=`
          <div class="widget-settings-grid">
            <div class="widget-settings-group" style="grid-column: 1 / -1;">
              <label>Text Content</label>
              <textarea class="settings-input" data-setting="text" rows="4" placeholder="Type your text..."></textarea>
            </div>
            <div class="widget-settings-group">
              <label>Font</label>
              <select class="settings-input" data-setting="fontFamily">
                <option value="inherit">Default</option>
                <option value="Inter, sans-serif">Inter</option>
                <option value="Arial, sans-serif">Arial</option>
                <option value="'Segoe UI', sans-serif">Segoe UI</option>
                <option value="'Courier New', monospace">Courier</option>
              </select>
            </div>
            <div class="widget-settings-group">
              <label>Font Size</label>
              <input type="range" min="0.7" max="2.4" step="0.05" data-setting="fontSize">
            </div>
            <div class="widget-settings-group">
              <label>Weight</label>
              <select class="settings-input" data-setting="fontWeight">
                <option value="400">Regular</option>
                <option value="500">Medium</option>
                <option value="600">Semi Bold</option>
                <option value="700">Bold</option>
                <option value="800">Extra Bold</option>
              </select>
            </div>
            <div class="widget-settings-group">
              <label>Text Align</label>
              <select class="settings-input" data-setting="textAlign">
                <option value="left">Left</option>
                <option value="center">Center</option>
                <option value="right">Right</option>
              </select>
            </div>
            <div class="widget-settings-group">
              <label>Text Color</label>
              <input type="color" class="settings-input widget-color-input" data-setting="textColor">
            </div>
          </div>
        `:i==="notes"?e.widgetSettingsBody.innerHTML=`
          <div class="widget-settings-grid">
            <div class="widget-settings-group" style="grid-column: 1 / -1;">
              <label>Widget Title</label>
              <input type="text" class="settings-input" data-setting="title" placeholder="Notes">
            </div>
            <div class="widget-settings-group" style="grid-column: 1 / -1;">
              <label>Placeholder</label>
              <input type="text" class="settings-input" data-setting="placeholder" placeholder="Write a note...">
            </div>
            <div class="widget-settings-group">
              <label>Content Scale</label>
              <input type="range" min="0.75" max="1.6" step="0.05" data-setting="fontScale">
              <p class="widget-settings-note">Scales text inside the widget.</p>
            </div>
          </div>
        `:i==="todo"?e.widgetSettingsBody.innerHTML=`
          <div class="widget-settings-grid">
            <div class="widget-settings-group" style="grid-column: 1 / -1;">
              <label>Widget Title</label>
              <input type="text" class="settings-input" data-setting="title" placeholder="To-do">
            </div>
            <div class="widget-settings-group" style="grid-column: 1 / -1;">
              <label>Placeholder</label>
              <input type="text" class="settings-input" data-setting="placeholder" placeholder="Add a task...">
            </div>
            <div class="widget-settings-group">
              <label>Show Completed</label>
              <label class="widget-settings-check">
                <input type="checkbox" data-setting="showCompleted">
                <span>Enabled</span>
              </label>
            </div>
            <div class="widget-settings-group">
              <label>Content Scale</label>
              <input type="range" min="0.75" max="1.6" step="0.05" data-setting="fontScale">
            </div>
          </div>
        `:i==="timer"?e.widgetSettingsBody.innerHTML=`
          <div class="widget-settings-grid">
            <div class="widget-settings-group" style="grid-column: 1 / -1;">
              <label>Widget Title</label>
              <input type="text" class="settings-input" data-setting="title" placeholder="Stopwatch">
            </div>
            <div class="widget-settings-group">
              <label>Content Scale</label>
              <input type="range" min="0.75" max="1.6" step="0.05" data-setting="fontScale">
            </div>
          </div>
        `:i==="countdown"?e.widgetSettingsBody.innerHTML=`
          <div class="widget-settings-grid">
            <div class="widget-settings-group" style="grid-column: 1 / -1;">
              <label>Widget Title</label>
              <input type="text" class="settings-input" data-setting="title" placeholder="Timer">
            </div>
            <div class="widget-settings-group">
              <label>Content Scale</label>
              <input type="range" min="0.75" max="1.6" step="0.05" data-setting="fontScale">
            </div>
          </div>
        `:i==="alarm"?e.widgetSettingsBody.innerHTML=`
          <div class="widget-settings-grid">
            <div class="widget-settings-group" style="grid-column: 1 / -1;">
              <label>Widget Title</label>
              <input type="text" class="settings-input" data-setting="title" placeholder="Alarm">
            </div>
            <div class="widget-settings-group">
              <label>Content Scale</label>
              <input type="range" min="0.75" max="1.6" step="0.05" data-setting="fontScale">
            </div>
          </div>
        `:i==="calculator"?e.widgetSettingsBody.innerHTML=`
          <div class="widget-settings-grid">
            <div class="widget-settings-group" style="grid-column: 1 / -1;">
              <label>Widget Title</label>
              <input type="text" class="settings-input" data-setting="title" placeholder="Calculator">
            </div>
            <div class="widget-settings-group">
              <label>Content Scale</label>
              <input type="range" min="0.75" max="1.6" step="0.05" data-setting="fontScale">
            </div>
          </div>
        `:i==="search"?e.widgetSettingsBody.innerHTML=`
          <div class="widget-settings-grid">
            <div class="widget-settings-group">
              <label>Placeholder</label>
              <input type="text" class="settings-input" data-setting="placeholder" placeholder="Search Google...">
            </div>
            <div class="widget-settings-group">
              <label>Text Size</label>
              <input type="range" min="0.8" max="1.6" step="0.05" data-setting="fontSize">
            </div>
            <div class="widget-settings-group">
              <label>Text Color</label>
              <input type="color" class="settings-input widget-color-input" data-setting="textColor">
            </div>
            <div class="widget-settings-group">
              <label>Engine Selector</label>
              <select class="settings-input" data-setting="showEngineSelector">
                <option value="global">Use Global</option>
                <option value="on">On</option>
                <option value="off">Off</option>
              </select>
              <p class="widget-settings-note">Shows the Google/Bing/DuckDuckGo switcher inside the search bar.</p>
            </div>
          </div>
        `:i==="weather"?e.widgetSettingsBody.innerHTML=`
          <div class="widget-settings-grid">
            <div class="widget-settings-group">
              <label>Temperature Unit</label>
              <select class="settings-input" data-setting="temperatureUnit">
                <option value="c">Celsius</option>
                <option value="f">Fahrenheit</option>
              </select>
            </div>
            <div class="widget-settings-group">
              <label>Widget Style</label>
              <select class="settings-input" data-setting="view">
                <option value="summary">Summary</option>
                <option value="hourly">Hourly</option>
                <option value="forecast">Forecast</option>
              </select>
              <p class="widget-settings-note">Hourly and forecast views work best in a taller widget.</p>
            </div>
            <div class="widget-settings-group">
              <label>Content Scale</label>
              <input type="range" min="0.7" max="1.6" step="0.05" data-setting="fontScale">
            </div>
            <div class="widget-settings-group">
              <label>Text Color</label>
              <input type="color" class="settings-input widget-color-input" data-setting="textColor">
            </div>
            <div class="widget-settings-group">
              <label>Auto Details by Size</label>
              <label class="widget-settings-check">
                <input type="checkbox" data-setting="autoDetailBySize">
                <span>Enabled</span>
              </label>
            </div>
            <div class="widget-settings-group">
              <label>Fixed Detail Level</label>
              <select class="settings-input" data-setting="detailLevel">
                <option value="compact">Compact</option>
                <option value="normal">Normal</option>
                <option value="detailed">Detailed</option>
              </select>
              <p class="widget-settings-note">Used when auto size mode is off.</p>
            </div>
          </div>
        `:i==="calendar"?e.widgetSettingsBody.innerHTML=`
          <div class="widget-settings-grid">
            <div class="widget-settings-group">
              <label>Content Scale</label>
              <input type="range" min="0.8" max="1.35" step="0.05" data-setting="fontScale">
            </div>
            <div class="widget-settings-group">
              <label>Accent Color</label>
              <input type="color" class="settings-input widget-color-input" data-setting="accentColor">
            </div>
            ${n===e.ONE_BUTTON_CALENDAR_WIDGET_ID?`
            <div class="widget-settings-group">
              <label>Show Search Bar</label>
              <label class="widget-settings-check">
                <input type="checkbox" data-setting="showSearch">
                <span>Enabled</span>
              </label>
            </div>
            `:`
            <div class="widget-settings-group">
              <label>Search Bar</label>
              <p class="widget-settings-note">Search is controlled by the primary calendar widget.</p>
            </div>
            `}
          </div>
        `:M(i)?F(e.widgetSettingsBody,i,this,u):e.widgetSettingsBody.innerHTML='<p class="widget-settings-note">No custom settings available for this widget.</p>';let v=this.buildCommonAppearanceSettingsMarkup();e.widgetSettingsBody.insertAdjacentHTML("beforeend",i==="app"?'<div class="standard-tile-settings">'+v+"</div>":v),e.widgetSettingsBody.insertAdjacentHTML("beforeend",`
        <div class="widget-settings-actions">
          <button type="button" class="settings-btn widget-settings-reset-btn" id="widget-settings-reset-btn">Reset settings</button>
          ${this.canDeleteWidget(n,i)?`<button type="button" class="settings-btn danger-btn widget-settings-delete-btn" id="widget-settings-delete-btn">${i==="app"?"Remove shortcut":"Remove widget"}</button>`:""}
        </div>
      `),this.bindWidgetSettingsFormEvents(n,i,u);let c=e.widgetSettingsBody;i==="app"&&this.updateShortcutPreview(this.getWidgetById(n)),c.scrollTop=0,c.parentElement.scrollTop=0;for(let d of c.querySelectorAll(".widget-settings-group")){let t=d.querySelector("label:not(.widget-settings-check)");if(!t)continue;d.querySelectorAll("input:not([type=file]),textarea,select").forEach((s,m)=>{let a=s.dataset.setting||s.dataset.appSetting;if(!a)return;s.id||(s.id="preference-"+a),m===0?t.htmlFor=s.id:s.setAttribute("aria-label","Custom "+t.textContent.trim().toLowerCase());let f=d.querySelector(".widget-settings-note");if(f&&!s.hasAttribute("aria-describedby")&&(f.id||(f.id=s.id+"-help"),s.setAttribute("aria-describedby",f.id)),s.type!=="range")return;let h=document.createElement("span");h.className="setting-readout",h.setAttribute("aria-hidden","true");let L=()=>{let g=Number(s.value);h.textContent=a==="typingSpeed"?g+" ms":a==="carouselIntervalSec"?g+" s":["fontSize","labelSize"].includes(a)?g+" rem":Math.round(g*100)+"%",s.setAttribute("aria-valuetext",h.textContent)};t.append(h),s.addEventListener("input",L),L()})}},bindWidgetSettingsFormEvents(n,i,l){if(!e.widgetSettingsBody)return;if(Array.from(e.widgetSettingsBody.querySelectorAll("[data-setting]")).forEach(t=>{let o=t.getAttribute("data-setting");if(!o)return;let s=l[o];t instanceof HTMLInputElement?t.type==="checkbox"?t.checked=s===!0:t.type==="color"?t.value=/^#[0-9a-f]{6}$/i.test(String(s||""))?String(s):"#ffffff":t.type==="range"||t.type==="number"?t.value=Number.isFinite(Number(s))?String(s):"":t.value=s==null?"":String(s):t instanceof HTMLTextAreaElement?t.value=s==null?"":String(s):t instanceof HTMLSelectElement&&(t.value=s==null?t.value:String(s));let m=t instanceof HTMLInputElement&&(t.type==="range"||t.type==="color"||t.type==="text")||t instanceof HTMLTextAreaElement?"input":"change";t.addEventListener(m,()=>{let a;t instanceof HTMLInputElement&&t.type==="checkbox"?a=t.checked:t instanceof HTMLInputElement&&(t.type==="range"||t.type==="number")?a=t.value===""?0:Number(t.value):a=t.value,this.setWidgetSettings(n,{[o]:a},i)})}),i==="app"){let t=e.widgetSettingsBody.querySelector('[data-setting="iconSource"]'),o=Array.from(e.widgetSettingsBody.querySelectorAll("[data-icon-source]")),s=!1,m=()=>{let w=t instanceof HTMLSelectElement?String(t.value||"").trim().toLowerCase():"";w==="library"&&!s&&(W(e.widgetSettingsBody.querySelector(".icon-library"),l.libraryIcon,b=>this.setWidgetSettings(n,{libraryIcon:b},i)),s=!0),o.forEach(b=>{let S=String(b.getAttribute("data-icon-source")||"").trim().toLowerCase(),k=S&&S===w;b instanceof HTMLElement&&(b.style.display=k?"":"none")})};t instanceof HTMLSelectElement&&t.addEventListener("change",m),m();let a=e.APPS.findIndex(w=>String(w?.id||"").trim()===n);if(a!==-1){let w=e.widgetSettingsBody.querySelector('[data-app-setting="name"]'),b=e.widgetSettingsBody.querySelector('[data-app-setting="url"]'),S=e.widgetSettingsBody.querySelector(".widget-settings-app-target"),k=()=>{let C=e.APPS[a],T=String(C?.name||"").trim()||"App shortcut";e.widgetSettingsTitle&&(e.widgetSettingsTitle.textContent=T),S instanceof HTMLElement&&(S.textContent=`Target: ${T}`)},A=C=>{e.APPS[a]={...e.APPS[a],...C},e.saveLinks(),e.rerenderAllLinks(),k()};w instanceof HTMLInputElement&&(w.value=String(e.APPS[a]?.name||""),w.addEventListener("change",()=>{let C=w.value.trim()||"App shortcut";A({name:C})}));let E=e.widgetSettingsBody.querySelector('[data-app-setting="group"]');if(E.value=e.APPS[a].group||"",E.onchange=()=>{E.value=e.groupName(E.value),A({group:E.value||void 0})},b instanceof HTMLInputElement){b.value=String(e.APPS[a]?.url||"");let C=e.widgetSettingsBody.querySelector("#target-error");b.addEventListener("input",()=>{C.textContent="",b.removeAttribute("aria-invalid")}),b.addEventListener("change",()=>{let{url:T,error:B}=this.launcher.validateShortcut(b.value,n);if(B){C.textContent=B+" The original link is unchanged.",b.setAttribute("aria-invalid","true");return}b.value=T.href,A({url:T.href})})}k()}let f=e.widgetSettingsBody.querySelector('[data-setting="labelSizeMode"]'),h=e.widgetSettingsBody.querySelector('[data-setting="labelSize"]'),L=e.widgetSettingsBody.querySelector('[data-setting="labelColorMode"]'),g=e.widgetSettingsBody.querySelector('[data-setting="labelColor"]'),x=()=>{let w=f instanceof HTMLSelectElement?String(f.value||"global"):"global";h instanceof HTMLInputElement&&(h.disabled=w!=="custom",h.style.opacity=w==="custom"?"1":"0.55");let b=L instanceof HTMLSelectElement?String(L.value||"global"):"global";g instanceof HTMLInputElement&&(g.disabled=b!=="custom",g.style.opacity=b==="custom"?"1":"0.55")};x(),f instanceof HTMLSelectElement&&f.addEventListener("change",x),L instanceof HTMLSelectElement&&L.addEventListener("change",x)}let r=document.getElementById("widget-settings-icon-upload-btn"),p=document.getElementById("widget-settings-icon-file");if(r&&p&&i==="app"){let t=e.widgetSettingsBody.querySelector('[data-setting="customIcon"]'),o=e.widgetSettingsBody.querySelector(".icon-preview"),s=document.createElement("p");s.className="form-error",s.setAttribute("role","alert"),r.after(s);let m=a=>{o.hidden=!a,a?o.querySelector("img").src=a:o.querySelector("img").removeAttribute("src"),t.value="",t.hidden=!!a,r.textContent=a?"Replace icon":"Upload icon"};t.value.startsWith("data:image/")&&m(t.value),o.querySelector("button").onclick=()=>{this.setWidgetSettings(n,{customIcon:""},i),m(""),t.focus()},r.addEventListener("click",()=>p.click()),p.addEventListener("change",async a=>{let f=a.target?.files?.[0];if(f)try{s.textContent="",r.disabled=!0;let h=await e.prepareBackgroundUpload(f,"icon");if(!r.isConnected)return;m(h),this.setWidgetSettings(n,{iconSource:"custom",customIcon:h},i)}catch{s.textContent="Could not open that image."}finally{r.disabled=!1,p.value=""}})}i==="image"&&z(e.widgetSettingsBody,l,e,t=>{this.setWidgetSettings(n,t,i)});let v=document.getElementById("widget-settings-ai-clear-chat-btn");if(v&&i==="ai"&&v.addEventListener("click",async()=>{if(!await P("Clear all chats?","This removes every conversation saved in this widget.","Clear chats",{danger:!0}))return;this.clearAiAllHistory(n);let t=this.getWidgetById(n);t&&(this.setAiHistoryOpen(t,!1),this.renderAiWidgetHistory(t))}),i==="weather"){let t=e.widgetSettingsBody.querySelector('[data-setting="autoDetailBySize"]'),o=e.widgetSettingsBody.querySelector('[data-setting="detailLevel"]'),s=e.widgetSettingsBody.querySelector('[data-setting="view"]');if(t instanceof HTMLInputElement&&o instanceof HTMLSelectElement){let m=()=>{let f=(s instanceof HTMLSelectElement?String(s.value||"summary"):"summary")==="summary";t.disabled=!f,t.style.opacity=f?"1":"0.55";let h=t.checked;o.disabled=!f||h,o.style.opacity=!f||h?"0.55":"1"};m(),t.addEventListener("change",m),s instanceof HTMLSelectElement&&s.addEventListener("change",m)}}let c=document.getElementById("widget-settings-reset-btn");c&&c.addEventListener("click",()=>{this.clearWidgetSettings(n),this.renderWidgetSettingsPanel(n,i)});let d=document.getElementById("widget-settings-delete-btn");d&&d.addEventListener("click",()=>{this.deleteWidget(n,i)})}}}}export{ee as createFeature};
