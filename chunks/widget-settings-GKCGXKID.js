import{a as P}from"./chunk-HRQKQEEL.js";import{G as U,H as T,W as M,X as F,a as q,c as I,z as W}from"./chunk-RNA5YKFE.js";import"./chunk-T6QGWFH3.js";var D={Apps:{amazon:["Amazon","#ffb04c"],ebay:["eBay","#9ed8ff"],plex:["Plex","#ffc24b"]},"Home server":{adguard:["AdGuard","#76d8a2"],emby:["Emby","#82db70"],filezilla:["FileZilla","#ff8d88"],grafana:["Grafana","#ff9c43"],homarr:["Homarr","#ff7186"],homeassistant:["Home Assistant","#41cbff"],immich:["Immich","#ff92ba"],jellyfin:["Jellyfin","#a5a2ff"],linux:["Linux","#ffe397"],nextcloud:["Nextcloud","#73caff"],paperlessngx:["Paperless-ngx","#77dea8"],pihole:["Pi-hole","#ff7979"],portainer:["Portainer","#5acafa"],proxmox:["Proxmox","#ffab58"],qbittorrent:["qBittorrent","#89c9ff"],radarr:["Radarr","#ffe16e"],raspberrypi:["Raspberry Pi","#ff83a1"],sonarr:["Sonarr","#73dafa"],synology:["Synology","#e9edf8"],tailscale:["Tailscale","#e4ebff"],truenas:["TrueNAS","#77c5ff"],unraid:["Unraid","#ff9673"],uptimekuma:["Uptime Kuma","#70efaf"],webmin:["Webmin","#fff6a5"]},Symbols:{star:["Star"],bookmark:["Bookmark"],heart:["Favourite"],house:["Home"],"briefcase-business":["Work"],"folder-closed":["Folder"],folders:["Library"],server:["Server"],"hard-drive":["Drive"],monitor:["Desktop"],smartphone:["Phone"],"ethernet-port":["Network"],"tv-minimal-play":["TV"],clapperboard:["Movies"],film:["Film"],popcorn:["Requests"],"chart-no-axes-combined":["Activity"],camera:["Camera"],"gamepad-2":["Games"],music:["Music"],headphones:["Audio"],"gallery-vertical-end":["Photos"],"message-circle":["Chat"],"messages-square":["Messages"],mail:["Mail"],"calendar-check":["Calendar"],"list-todo":["Tasks"],"code-xml":["Code"],terminal:["Terminal"],"key-round":["Passwords"],"shield-check":["Security"],wrench:["Tools"],cpu:["System"],route:["Directions"],rocket:["Launch"],"shopping-cart":["Shopping"],wallet:["Wallet"],"book-open":["Reading"],"graduation-cap":["School"],globe:["Web"],"map-pin":["Map"]}};var _=new Set([...M,...Object.values(P).flat()].map(e=>e.name.toLowerCase())),H=Object.entries(D).map(([e,h])=>{let a=Object.entries(h).map(([i,[o]])=>({id:"art-"+i,label:_.has(o.toLowerCase())?o+" (single colour)":o}));if(e==="Apps"){for(let i of M){let o=F[i.name.toLowerCase()]||i.logo;o&&a.push({id:"mark-"+o,label:i.name})}a.sort((i,o)=>i.label.localeCompare(o.label))}return{section:e,items:a}});for(let[e,h]of Object.entries(P)){let a=h.map(o=>({id:"site-"+o.id,label:o.name,alias:o.alias||""})),i=H.find(o=>o.section===e);i?i.items.push(...a):H.push({section:e,items:a})}function z(e,h,a){let i=e.querySelector("input"),o=e.querySelector(".local-art-grid"),p=e.querySelector("output"),b=I(o),l=[];function y(d){for(let t of l){let n=d===t.value;t.setAttribute("aria-pressed",String(n)),n&&(p.textContent=t.title)}}function S(){let d=i.value.trim().toLowerCase(),t=document.createDocumentFragment();b.reset(),l.length=0;for(let{section:n,items:s}of H){let r=s.filter(m=>[n,m.label,m.alias||"",m.id.slice(m.id.indexOf("-")+1)].some(u=>u.toLowerCase().includes(d)));if(!r.length)continue;let c=document.createElement("strong");c.textContent=n,t.append(c);for(let{id:m,label:u}of r){let w=document.createElement("button");w.type="button",w.title=u,w.setAttribute("aria-label",u),w.value=m,b.show(w,()=>{w.innerHTML=q(m)}),w.onclick=()=>{h=m,y(m),a(m)},l.push(w),t.append(w)}}if(!l.length){let n=document.createElement("span");n.textContent="No matching icons",t.append(n)}o.replaceChildren(t),o.scrollTop=0,y(h||"art-star")}i.addEventListener("input",S),i.addEventListener("keydown",d=>{d.key==="Escape"&&i.value&&(d.stopPropagation(),d.preventDefault(),i.value="",S()),d.key==="Enter"&&l.length&&(d.preventDefault(),l[0].click()),d.key==="ArrowDown"&&(d.preventDefault(),l[0]?.focus())}),o.onkeydown=d=>{let t=l.indexOf(d.target);if(t<0)return;let n=getComputedStyle(o).gridTemplateColumns.split(" ").length,s={ArrowLeft:t-1,ArrowRight:t+1,ArrowDown:t+n,ArrowUp:t-n,Home:0,End:l.length-1}[d.key];Number.isInteger(s)&&(d.preventDefault(),s<0?i.focus():l[Math.min(l.length-1,s)].focus())},S()}function O(e,h,a,i){let o=document.createElement("div");o.className="widget-settings-grid";function p(l,y,S="text",d={}){let t=document.createElement("div");t.className="widget-settings-group",t.style.gridColumn="1 / -1";let n=document.createElement("label");n.textContent=y;let s=document.createElement(S==="select"?"select":"input");if(S==="select")for(let[r,c]of d)s.add(new Option(c,r));else s.type=S,Object.assign(s,d);return s.className="settings-input",S==="color"&&s.classList.add("widget-color-input"),s.dataset.setting=l,t.append(n,s),o.append(t),s}let b=(l,y,S)=>p(l,y,"select",S);if(p("title","Title","text",{placeholder:T(h)[1],maxLength:100}),h==="world"){let l=Intl.supportedValuesOf?.("timeZone")||["Asia/Tokyo","Asia/Kolkata","Europe/Paris","America/Los_Angeles","America/New_York","Australia/Sydney"],y=new Set(["UTC",Intl.DateTimeFormat().resolvedOptions().timeZone,"Europe/London",i.zone,...l]);b("zone","Time zone",[...y].filter(S=>typeof S=="string").map(S=>[S,S.replaceAll("_"," ")])),b("hourFormat","Time format",[["auto","Dashboard setting"],["12","12 hours"],["24","24 hours"]]),p("showSeconds","Show seconds","checkbox").className=""}if(h==="countdate"&&p("date","Target date and local time","datetime-local"),h==="progress"&&(p("target","Target","number",{min:1e-6,max:1e15,step:"any"}),p("unit","Units","text",{placeholder:"Books, km, points\u2026",maxLength:16})),(h==="counter"||h==="progress")&&p("step","Step size","number",{min:1e-6,max:1e12,step:"any"}),h==="agenda"&&b("range","Time range",[[1,"Today"],[7,"Next 7 days"],[14,"Next 14 days"],[30,"Next 30 days"],[90,"Next 90 days"]]),h==="focus"){p("focusMins","Focus minutes","number",{min:1,max:180}),p("breakMins","Break minutes","number",{min:1,max:180});let l=document.createElement("small");l.className="widget-settings-note",l.textContent="New durations take effect at the next session or reset.",o.append(l)}if(h==="page-link"&&b("page","Destination page",a.launcher.workspace.data.pages.map(l=>[l.id,l.name])),h==="top-processes"&&b("sort","Sort by",[["cpu","CPU"],["ramMb","Memory"],["readMB","Read rate"],["writeMB","Write rate"]]),h==="overseerr-requests"&&(b("filter","Show requests",[["all","Recent and pending"],["pending","Only pending"]]),p("showNames","Show requester names","checkbox").className=""),h==="plex-recent"&&b("view","Layout",[["posters","Poster grid"],["list","List"]]),(h.startsWith("ups-")||["power","cpu","gpu","ram","vram","network","load","swap","cpu-power","gpu-power","gpu-fan","gpu-clock"].includes(h)||h.endsWith("-temp"))&&b("chartMode","Chart",[["area","Filled line"],["line","Line"],["number","Numbers only"]]),p("accentColor","Accent colour","color"),p("fontScale","Text size","range",{min:.75,max:1.6,step:.05}),U(h)){let l=document.createElement("p");l.className="widget-settings-note",l.textContent="This card hides when you lock the server. Live readings stay off your backups.",o.append(l)}e.replaceChildren(o)}var R=`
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
  </div>`;function G(e,h,a,i){let o=e.querySelector(".picture-list"),p=e.querySelector("#widget-settings-image-upload-btn"),b=e.querySelector("#widget-settings-image-file"),l=e.querySelector("#picture-link"),y=e.querySelector(".picture-feedback span"),S=e.querySelector(".picture-feedback button"),d=e.querySelector("[data-setting=carouselEnabled]"),t=a.prepareBackgroundUpload,n=a.pictureSources(h),s,r=(g,x=!1)=>{y.textContent=g,S.hidden=!x},c=()=>{o.replaceChildren();for(let[g,x]of n.entries()){let f=document.createElement("div");f.className="picture-thumb";let v=document.createElement("button");v.type="button",v.title=g===0?"Cover photo":"Make cover photo",v.setAttribute("aria-label",v.title+" "+(g+1)),v.setAttribute("aria-pressed",String(g===0));let k=new Image;k.decoding="async",k.loading="lazy",k.alt="",k.referrerPolicy="no-referrer",k.onerror=()=>{k.hidden=!0,v.textContent="Unavailable"},k.src=x,v.append(k),v.onclick=()=>{if(!g)return;let[A]=n.splice(g,1);n.unshift(A),m(),r("Cover updated"),o.querySelector("button").focus()};let L=document.createElement("button");L.type="button",L.className="picture-remove",L.title="Remove photo",L.setAttribute("aria-label","Remove photo "+(g+1)),L.innerHTML='<i class="uil uil-times"></i>',L.onclick=()=>{s={url:x,index:g,play:d.checked},n.splice(g,1),m(),r("Photo removed",!0),S.focus({preventScroll:!0})},f.append(v,L),o.append(f)}o.hidden=!n.length,d.disabled=n.length<2,d.disabled&&(d.checked=!1);for(let g of e.querySelectorAll("[data-image-carousel]"))g.hidden=!d.checked},m=()=>{c(),i({imageUrl:n[0]||"",imageUrls:n.slice(1).join(`
`),carouselEnabled:d.checked})};d.addEventListener("change",c),S.onclick=()=>{s&&(n.splice(s.index,0,s.url),d.checked=s.play,s=null,m(),r("Photo restored"))};let u=g=>{let x=n.length;n=[...new Set([...n,...g])];let f=n.length-x;if(!f)return r("Already in this album");n.length>1&&(d.checked=!0),m(),r(f===1?"Photo added":f+" photos added")},w=()=>{try{let g=new URL(l.value.trim());if(!["http:","https:"].includes(g.protocol)||g.username||g.password)throw Error();u([g.href]),l.value=""}catch{r("Enter a full http or https link to a photo."),l.focus()}};e.querySelector("#picture-add-link").onclick=w,l.onkeydown=g=>{g.key==="Enter"&&!g.isComposing&&(g.preventDefault(),w())},p.onclick=()=>b.click(),b.onchange=async()=>{let g=Array.from(b.files||[]);if(!g.length)return;p.disabled=!0;let x=[];try{for(let[f,v]of g.entries()){if(!o.isConnected)return;r("Preparing photo "+(f+1)+" of "+g.length+"\u2026"),x.push(await t(v,"photo"))}o.isConnected&&u(x)}catch{r("Could not open one of the photos. Try a PNG, JPEG or WebP file.")}finally{b.value="",p.disabled=!1}},c()}function ne(e){return{methods:{openWidgetSettingsPanel(a){let i=a||null,o=String(i?.dataset?.id||"").trim(),p=this.inferWidgetType(i);!o||!p||!e.widgetSettingsModal||!e.widgetSettingsBody||(this.deleteMode&&this.setDeleteMode(!1),e.settingsPanel?.classList.remove("open"),this.closeAddWidgetPanel(),this.activeSettingsWidgetId=o,this.renderWidgetSettingsPanel(o,p),e.widgetSettingsModal.classList.add("open"),e.widgetSettingsModal.setAttribute("aria-hidden","false"))},updateShortcutPreview(a){let i=e.widgetSettingsBody,o=document.getElementById("shortcut-preview");if(!a||!o)return;let p=document.createElement("div");p.className="apps-item";for(let y of a.classList)(y.startsWith("icon-label-")||y==="dark-logo-tile")&&p.classList.add(y);a.dataset.brand&&(p.dataset.brand=a.dataset.brand);for(let y of["background","border","border-color","--icon-label-font-size","--icon-label-color","--widget-icon-scale"])p.style.setProperty(y,a.style.getPropertyValue(y));let b=getComputedStyle(a).getPropertyValue("--shelf-icon")||a.style.getPropertyValue("--single-icon-size");b&&p.style.setProperty("--shelf-icon",b);for(let y of a.querySelectorAll(".apps-icon,.apps-text,.app-mark"))p.append(y.cloneNode(!0));o.replaceChildren(p);let l=!!p.dataset.brand;i.querySelector(".brand-hint").hidden=!l;for(let y of i.querySelectorAll(".standard-tile-settings"))y.hidden=l;o.dataset.kind=l?"Branded tile":"Icon and label"},renderWidgetSettingsPanel(a,i){if(!e.widgetSettingsBody||!e.widgetSettingsTitle)return;document.getElementById("shortcut-preview")?.remove(),e.widgetSettingsBody.dataset.type=i;let o=this.getWidgetLabel(a,i),p=this.getWidgetSettings(a,i),b=this.aiProfile(),l=Object.entries(b.models).map(([r,c])=>`<option value="${e.escapeHtml(r)}">${e.escapeHtml(c)}</option>`).join(""),y=b.models[b.model]||b.model||"Choose model";if(e.widgetSettingsTitle.textContent=`${o} Settings`,i==="app"){let r=e.APPS.find(m=>String(m?.id||"").trim()===a)||(a===e.ONE_BUTTON_DEFAULT_APP.id?e.ONE_BUTTON_DEFAULT_APP:null),c=document.createElement("div");c.id="shortcut-preview",c.setAttribute("aria-hidden","true"),e.widgetSettingsTitle.before(c),e.widgetSettingsBody.innerHTML=`
          <div class="widget-settings-grid link-preferences">
            <div class="widget-settings-group" style="grid-column: 1 / -1;">
              <label>Name</label>
              <input type="text" class="settings-input" data-app-setting="name" placeholder="e.g. YouTube">
            </div>
            <div class="widget-settings-group" style="grid-column: 1 / -1;">
              <label>Website</label>
              <input type="text" class="settings-input" data-app-setting="url" inputmode="url" autocapitalize="off" spellcheck="false" aria-describedby="target-error" placeholder="https://youtube.com">
              <p class="form-error" id="target-error" role="alert"></p>
            </div>
          </div>
          <details class="disclosure shortcut-options">
            <summary><i class="uil uil-arrow-up-right" aria-hidden="true"></i>Link options</summary>
            <div class="widget-settings-group">
              <label>Open in</label>
              <select class="settings-input" data-setting="openTarget">
                <option value="default">Use dashboard setting</option>
                <option value="current">Current tab</option>
                <option value="new">New tab</option>
              </select>
            </div>
            <div class="widget-settings-group" style="grid-column:1/-1">
              <label>Group in Apps</label>
              <input type="text" class="settings-input" data-app-setting="group" list="group-options" autocomplete="off" maxlength="50" placeholder="None">
              <p class="widget-settings-note">Optional. Filter by group on a Simple apps page.</p>
            </div>
          </details>
          <details class="disclosure shortcut-appearance">
            <summary><i class="uil uil-palette" aria-hidden="true"></i>Appearance</summary>
          <div class="widget-settings-group">
            <label>Icon</label>
            <select class="settings-input" data-setting="iconSource">
              <option value="default">Automatic</option>
              <option value="standard">Icon and label</option>
              <option value="library">Built-in icon library</option>
              <option value="website">Website icon from Google</option>
              <option value="text">Text</option>
              <option value="custom">Custom icon</option>
            </select>
          </div>
          <p class="brand-hint widget-settings-note" hidden>Choose Icon and label to customise the text and background.</p>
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
            <p class="widget-settings-note widget-settings-app-target">Target: ${this.escapeAiHtml(r?.name||"App shortcut")}</p>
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
          </details>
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
                <option value="">Use Global (${e.escapeHtml(y)})</option>
                ${l}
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
            ${R}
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
            ${a===e.ONE_BUTTON_CALENDAR_WIDGET_ID?`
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
        `:T(i)?O(e.widgetSettingsBody,i,this,p):e.widgetSettingsBody.innerHTML='<p class="widget-settings-note">No custom settings available for this widget.</p>';let S=this.buildCommonAppearanceSettingsMarkup();i==="app"?e.widgetSettingsBody.querySelector(".shortcut-appearance").insertAdjacentHTML("beforeend",'<div class="standard-tile-settings">'+S+"</div>"):e.widgetSettingsBody.insertAdjacentHTML("beforeend",S),e.widgetSettingsBody.insertAdjacentHTML("beforeend",`
        <div class="widget-settings-actions">
          <button type="button" class="settings-btn widget-settings-reset-btn" id="widget-settings-reset-btn">Reset settings</button>
          ${this.canDeleteWidget(a,i)?`<button type="button" class="settings-btn danger-btn widget-settings-delete-btn" id="widget-settings-delete-btn">${i==="app"?"Remove shortcut":"Remove widget"}</button>`:""}
        </div>
      `);let d=e.widgetSettingsBody,t=d.querySelector(".widget-settings-actions");i==="app"&&d.querySelector(".shortcut-appearance").append(t.querySelector("#widget-settings-reset-btn"));let n=this.launcher.workspace;if(n.active&&n.map[a]&&!n.map[a].locked){let r=document.createElement("button");r.type="button",r.className="settings-btn restore-size",r.textContent="Restore size",r.onclick=()=>{this.closeWidgetSettingsPanel(),n.open("restoreSize",a)},i==="app"?d.querySelector(".shortcut-appearance").append(r):t.prepend(r)}let s=document.createElement("button");s.type="button",s.className="settings-btn finish-editing",s.textContent="Done",s.onclick=()=>{let r=d.querySelector("[aria-invalid=true]");if(r)return r.focus();this.closeWidgetSettingsPanel()},t.append(s),this.bindWidgetSettingsFormEvents(a,i,p),i==="app"&&this.updateShortcutPreview(this.getWidgetById(a)),d.scrollTop=0,d.parentElement.scrollTop=0;for(let r of d.querySelectorAll(".widget-settings-group")){let c=r.querySelector("label:not(.widget-settings-check)");if(!c)continue;r.querySelectorAll("input:not([type=file]),textarea,select").forEach((u,w)=>{let g=u.dataset.setting||u.dataset.appSetting;if(!g)return;u.id||(u.id="preference-"+g),w===0?c.htmlFor=u.id:u.setAttribute("aria-label","Custom "+c.textContent.trim().toLowerCase());let x=r.querySelector(".widget-settings-note");if(x&&!u.hasAttribute("aria-describedby")&&(x.id||(x.id=u.id+"-help"),u.setAttribute("aria-describedby",x.id)),u.type!=="range")return;let f=document.createElement("span");f.className="setting-readout",f.setAttribute("aria-hidden","true");let v=()=>{let k=Number(u.value);f.textContent=g==="typingSpeed"?k+" ms":g==="carouselIntervalSec"?k+" s":["fontSize","labelSize"].includes(g)?k+" rem":Math.round(k*100)+"%",u.setAttribute("aria-valuetext",f.textContent)};c.append(f),u.addEventListener("input",v),v()})}},bindWidgetSettingsFormEvents(a,i,o){if(!e.widgetSettingsBody)return;if(Array.from(e.widgetSettingsBody.querySelectorAll("[data-setting]")).forEach(t=>{let n=t.getAttribute("data-setting");if(!n)return;let s=n==="model"?this.aiWidgetModel(o):o[n];t instanceof HTMLInputElement?t.type==="checkbox"?t.checked=s===!0:t.type==="color"?t.value=/^#[0-9a-f]{6}$/i.test(String(s||""))?String(s):"#ffffff":t.type==="range"||t.type==="number"?t.value=Number.isFinite(Number(s))?String(s):"":t.value=s==null?"":String(s):t instanceof HTMLTextAreaElement?t.value=s==null?"":String(s):t instanceof HTMLSelectElement&&(t.value=s==null?t.value:String(s));let r=t instanceof HTMLInputElement&&(t.type==="range"||t.type==="color"||t.type==="text")||t instanceof HTMLTextAreaElement?"input":"change";t.addEventListener(r,()=>{let c;t instanceof HTMLInputElement&&t.type==="checkbox"?c=t.checked:t instanceof HTMLInputElement&&(t.type==="range"||t.type==="number")?c=t.value===""?0:Number(t.value):c=t.value,this.setWidgetSettings(a,{[n]:c,...n==="model"?{modelProvider:this.aiProfile().scope}:{}},i)})}),i==="app"){let t=e.widgetSettingsBody.querySelector('[data-setting="iconSource"]'),n=Array.from(e.widgetSettingsBody.querySelectorAll("[data-icon-source]")),s=!1,r=()=>{let f=t instanceof HTMLSelectElement?String(t.value||"").trim().toLowerCase():"";f==="library"&&!s&&(z(e.widgetSettingsBody.querySelector(".icon-library"),o.libraryIcon,v=>this.setWidgetSettings(a,{libraryIcon:v},i)),s=!0),n.forEach(v=>{let k=String(v.getAttribute("data-icon-source")||"").trim().toLowerCase(),L=k&&k===f;v instanceof HTMLElement&&(v.style.display=L?"":"none")})};t instanceof HTMLSelectElement&&t.addEventListener("change",r),r();let c=e.APPS.findIndex(f=>String(f?.id||"").trim()===a);if(c!==-1){let f=e.widgetSettingsBody.querySelector('[data-app-setting="name"]'),v=e.widgetSettingsBody.querySelector('[data-app-setting="url"]'),k=e.widgetSettingsBody.querySelector(".widget-settings-app-target"),L=()=>{let C=e.APPS[c],B=String(C?.name||"").trim()||"App shortcut";e.widgetSettingsTitle&&(e.widgetSettingsTitle.textContent=B),k instanceof HTMLElement&&(k.textContent=`Target: ${B}`)},A=C=>{e.APPS[c]={...e.APPS[c],...C},e.saveLinks(),e.rerenderAllLinks(),L()};f instanceof HTMLInputElement&&(f.value=String(e.APPS[c]?.name||""),f.addEventListener("change",()=>{let C=f.value.trim()||"App shortcut";A({name:C})}));let E=e.widgetSettingsBody.querySelector('[data-app-setting="group"]');if(E.value=e.APPS[c].group||"",E.onchange=()=>{E.value=e.groupName(E.value),A({group:E.value||void 0})},v instanceof HTMLInputElement){v.value=String(e.APPS[c]?.url||"");let C=e.widgetSettingsBody.querySelector("#target-error");v.addEventListener("input",()=>{C.textContent="",v.removeAttribute("aria-invalid")}),v.addEventListener("change",()=>{let{url:B,error:N}=this.launcher.validateShortcut(v.value,a);if(N){C.textContent=N+" The original link is unchanged.",v.setAttribute("aria-invalid","true");return}v.value=B.href,A({url:B.href})})}L()}let m=e.widgetSettingsBody.querySelector('[data-setting="labelSizeMode"]'),u=e.widgetSettingsBody.querySelector('[data-setting="labelSize"]'),w=e.widgetSettingsBody.querySelector('[data-setting="labelColorMode"]'),g=e.widgetSettingsBody.querySelector('[data-setting="labelColor"]'),x=()=>{let f=m instanceof HTMLSelectElement?String(m.value||"global"):"global";u instanceof HTMLInputElement&&(u.disabled=f!=="custom",u.style.opacity=f==="custom"?"1":"0.55");let v=w instanceof HTMLSelectElement?String(w.value||"global"):"global";g instanceof HTMLInputElement&&(g.disabled=v!=="custom",g.style.opacity=v==="custom"?"1":"0.55")};x(),m instanceof HTMLSelectElement&&m.addEventListener("change",x),w instanceof HTMLSelectElement&&w.addEventListener("change",x)}let b=document.getElementById("widget-settings-icon-upload-btn"),l=document.getElementById("widget-settings-icon-file");if(b&&l&&i==="app"){let t=e.widgetSettingsBody.querySelector('[data-setting="customIcon"]'),n=e.widgetSettingsBody.querySelector(".icon-preview"),s=document.createElement("p");s.className="form-error",s.setAttribute("role","alert"),b.after(s);let r=c=>{n.hidden=!c,c?n.querySelector("img").src=c:n.querySelector("img").removeAttribute("src"),t.value="",t.hidden=!!c,b.textContent=c?"Replace icon":"Upload icon"};t.value.startsWith("data:image/")&&r(t.value),n.querySelector("button").onclick=()=>{this.setWidgetSettings(a,{customIcon:""},i),r(""),t.focus()},b.addEventListener("click",()=>l.click()),l.addEventListener("change",async c=>{let m=c.target?.files?.[0];if(m)try{s.textContent="",b.disabled=!0;let u=await e.prepareBackgroundUpload(m,"icon");if(!b.isConnected)return;r(u),this.setWidgetSettings(a,{iconSource:"custom",customIcon:u},i)}catch{s.textContent="Could not open that image."}finally{b.disabled=!1,l.value=""}})}i==="image"&&G(e.widgetSettingsBody,o,e,t=>{this.setWidgetSettings(a,t,i)});let y=document.getElementById("widget-settings-ai-clear-chat-btn");if(y&&i==="ai"&&y.addEventListener("click",async()=>{if(!await W("Clear all chats?","This removes every conversation saved in this widget.","Clear chats",{danger:!0}))return;this.clearAiAllHistory(a);let t=this.getWidgetById(a);t&&(this.setAiHistoryOpen(t,!1),this.renderAiWidgetHistory(t))}),i==="weather"){let t=e.widgetSettingsBody.querySelector('[data-setting="autoDetailBySize"]'),n=e.widgetSettingsBody.querySelector('[data-setting="detailLevel"]'),s=e.widgetSettingsBody.querySelector('[data-setting="view"]');if(t instanceof HTMLInputElement&&n instanceof HTMLSelectElement){let r=()=>{let m=(s instanceof HTMLSelectElement?String(s.value||"summary"):"summary")==="summary";t.disabled=!m,t.style.opacity=m?"1":"0.55";let u=t.checked;n.disabled=!m||u,n.style.opacity=!m||u?"0.55":"1"};r(),t.addEventListener("change",r),s instanceof HTMLSelectElement&&s.addEventListener("change",r)}}let S=document.getElementById("widget-settings-reset-btn");S&&S.addEventListener("click",()=>{this.clearWidgetSettings(a),this.renderWidgetSettingsPanel(a,i)});let d=document.getElementById("widget-settings-delete-btn");d&&d.addEventListener("click",()=>{this.deleteWidget(a,i)})}}}}export{ne as createFeature};
