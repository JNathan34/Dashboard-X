function A(t){return{methods:{openWidgetSettingsPanel(n){let i=n||null,S=String(i?.dataset?.id||"").trim(),h=this.inferWidgetType(i);!S||!h||!t.widgetSettingsModal||!t.widgetSettingsBody||(this.deleteMode&&this.setDeleteMode(!1),t.settingsPanel?.classList.remove("open"),this.closeAddWidgetPanel(),this.activeSettingsWidgetId=S,this.renderWidgetSettingsPanel(S,h),t.widgetSettingsModal.classList.add("open"),t.widgetSettingsModal.setAttribute("aria-hidden","false"))},renderWidgetSettingsPanel(n,i){if(!t.widgetSettingsBody||!t.widgetSettingsTitle)return;let S=this.getWidgetLabel(n,i),h=this.getWidgetSettings(n,i),L=Object.entries(t.CONFIG.AI_MODELS).map(([w,b])=>`<option value="${w}">${b}</option>`).join(""),y=t.CONFIG.AI_MODELS[t.currentSettings.aiModel]||t.currentSettings.aiModel||"Default";if(t.widgetSettingsTitle.textContent=`${S} Settings`,i==="app"){let w=t.APPS.find(b=>String(b?.id||"").trim()===n)||(n===t.ONE_BUTTON_DEFAULT_APP.id?t.ONE_BUTTON_DEFAULT_APP:null);t.widgetSettingsBody.innerHTML=`
          <div class="widget-settings-grid">
            <div class="widget-settings-group" style="grid-column: 1 / -1;">
              <label>Name</label>
              <input type="text" class="settings-input" data-app-setting="name" placeholder="e.g. YouTube">
            </div>
            <div class="widget-settings-group" style="grid-column: 1 / -1;">
              <label>URL</label>
              <input type="text" class="settings-input" data-app-setting="url" placeholder="https://youtube.com">
              <p class="widget-settings-note">Tip: you can type youtube.com</p>
            </div>
          </div>
          <div class="widget-settings-divider"></div>
          <div class="widget-settings-group">
            <label>Icon Source</label>
            <select class="settings-input" data-setting="iconSource">
              <option value="default">Default</option>
              <option value="website">Website Icon</option>
              <option value="text">Text</option>
              <option value="custom">Custom Icon</option>
            </select>
          </div>
          <div class="widget-settings-group" data-icon-source="custom">
            <label>Icon Class / Image URL</label>
            <input type="text" class="settings-input" data-setting="customIcon" placeholder="uil-youtube or https://.../icon.png">
            <div class="widget-settings-inline">
              <button type="button" class="settings-btn" id="widget-settings-icon-upload-btn">Upload Icon</button>
              <input type="file" id="widget-settings-icon-file" accept="image/*,.svg" style="display:none;">
            </div>
            <p class="widget-settings-note widget-settings-app-target">Target: ${this.escapeAiHtml(w?.name||"App shortcut")}</p>
          </div>
          <div class="widget-settings-group" data-icon-source="text">
            <label>Icon Text</label>
            <input type="text" class="settings-input" data-setting="iconText" placeholder="YT">
            <p class="widget-settings-note">Use letters, numbers, or emoji. Leave blank to auto-generate.</p>
          </div>
          <div class="widget-settings-group">
            <label>Icon Scale</label>
            <input type="range" min="0.6" max="1.8" step="0.05" data-setting="iconScale">
          </div>
          <div class="widget-settings-divider"></div>
          <div class="widget-settings-grid">
            <div class="widget-settings-group" style="grid-column: 1 / -1;">
              <label>Label Text</label>
              <input type="text" class="settings-input" data-setting="labelText" placeholder="(use app name)">
              <p class="widget-settings-note">Leave blank to use the app name.</p>
            </div>
            <div class="widget-settings-group">
              <label>Label Visibility</label>
              <select class="settings-input" data-setting="labelVisibility">
                <option value="global">Use Global</option>
                <option value="always">Always</option>
                <option value="hover">On Hover</option>
                <option value="hidden">Hidden</option>
              </select>
            </div>
            <div class="widget-settings-group">
              <label>Label Bubble</label>
              <select class="settings-input" data-setting="labelBubble">
                <option value="global">Use Global</option>
                <option value="on">On</option>
                <option value="off">Off</option>
              </select>
            </div>
            <div class="widget-settings-group">
              <label>Label Size</label>
              <select class="settings-input" data-setting="labelSizeMode">
                <option value="global">Use Global</option>
                <option value="custom">Custom</option>
              </select>
              <input type="range" min="0.55" max="1.1" step="0.01" data-setting="labelSize">
            </div>
            <div class="widget-settings-group">
              <label>Label Color</label>
              <select class="settings-input" data-setting="labelColorMode">
                <option value="global">Use Global</option>
                <option value="custom">Custom</option>
              </select>
              <input type="color" class="settings-input widget-color-input" data-setting="labelColor">
            </div>
          </div>
        `}else i==="time"?t.widgetSettingsBody.innerHTML=`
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
        `:i==="date"?t.widgetSettingsBody.innerHTML=`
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
        `:i==="analog"?t.widgetSettingsBody.innerHTML=`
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
        `:i==="ai"?t.widgetSettingsBody.innerHTML=`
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
                <option value="">Use Global (${y})</option>
                ${L}
              </select>
            </div>
            <div class="widget-settings-group">
              <label>Typing Speed (ms)</label>
              <input type="range" min="8" max="60" step="2" data-setting="typingSpeed">
            </div>
            <div class="widget-settings-group">
              <label>Chat History</label>
              <button type="button" class="settings-btn" id="widget-settings-ai-clear-chat-btn">Clear all chats</button>
            </div>
          </div>
        `:i==="image"?t.widgetSettingsBody.innerHTML=`
          <div class="widget-settings-grid">
            <div class="widget-settings-group" style="grid-column: 1 / -1;">
              <label>Image URL or Data URL</label>
              <input type="text" class="settings-input" data-setting="imageUrl" placeholder="https://.../image.png">
              <div class="widget-settings-inline">
                <button type="button" class="settings-btn" id="widget-settings-image-upload-btn">Upload Image</button>
                <input type="file" id="widget-settings-image-file" accept="image/*,.svg" multiple style="display:none;">
              </div>
            </div>
            <div class="widget-settings-group">
              <label>Carousel</label>
              <label class="widget-settings-check">
                <input type="checkbox" data-setting="carouselEnabled">
                <span>Enabled</span>
              </label>
              <p class="widget-settings-note">Cycles through a list of images automatically.</p>
            </div>
            <div class="widget-settings-group">
              <label>Carousel Interval (sec)</label>
              <input type="range" min="2" max="60" step="1" data-setting="carouselIntervalSec">
            </div>
            <div class="widget-settings-group">
              <label>Shuffle</label>
              <label class="widget-settings-check">
                <input type="checkbox" data-setting="carouselShuffle">
                <span>Enabled</span>
              </label>
            </div>
            <div class="widget-settings-group" style="grid-column: 1 / -1;" data-image-carousel>
              <label>Carousel Images (one per line)</label>
              <textarea class="settings-input" data-setting="imageUrls" rows="5" placeholder="https://.../1.jpg&#10;https://.../2.jpg"></textarea>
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
        `:i==="text"?t.widgetSettingsBody.innerHTML=`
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
        `:i==="notes"?t.widgetSettingsBody.innerHTML=`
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
        `:i==="todo"?t.widgetSettingsBody.innerHTML=`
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
        `:i==="timer"?t.widgetSettingsBody.innerHTML=`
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
        `:i==="countdown"?t.widgetSettingsBody.innerHTML=`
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
        `:i==="alarm"?t.widgetSettingsBody.innerHTML=`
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
        `:i==="calculator"?t.widgetSettingsBody.innerHTML=`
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
        `:i==="search"?t.widgetSettingsBody.innerHTML=`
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
        `:i==="weather"?t.widgetSettingsBody.innerHTML=`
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
        `:i==="calendar"?t.widgetSettingsBody.innerHTML=`
          <div class="widget-settings-grid">
            <div class="widget-settings-group">
              <label>Content Scale</label>
              <input type="range" min="0.8" max="1.35" step="0.05" data-setting="fontScale">
            </div>
            <div class="widget-settings-group">
              <label>Accent Color</label>
              <input type="color" class="settings-input widget-color-input" data-setting="accentColor">
            </div>
            ${n===t.ONE_BUTTON_CALENDAR_WIDGET_ID?`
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
        `:t.widgetSettingsBody.innerHTML='<p class="widget-settings-note">No custom settings available for this widget.</p>';t.widgetSettingsBody.insertAdjacentHTML("beforeend",this.buildCommonAppearanceSettingsMarkup()),t.widgetSettingsBody.insertAdjacentHTML("beforeend",`
        <div class="widget-settings-actions">
          <button type="button" class="settings-btn widget-settings-reset-btn" id="widget-settings-reset-btn">Reset Widget Settings</button>
          ${this.canDeleteWidget(n,i)?'<button type="button" class="settings-btn danger-btn widget-settings-delete-btn" id="widget-settings-delete-btn">Delete Widget</button>':""}
        </div>
      `),this.bindWidgetSettingsFormEvents(n,i,h)},bindWidgetSettingsFormEvents(n,i,S){if(!t.widgetSettingsBody)return;if(Array.from(t.widgetSettingsBody.querySelectorAll("[data-setting]")).forEach(e=>{let a=e.getAttribute("data-setting");if(!a)return;let s=S[a];e instanceof HTMLInputElement?e.type==="checkbox"?e.checked=s===!0:e.type==="color"?e.value=/^#[0-9a-f]{6}$/i.test(String(s||""))?String(s):"#ffffff":e.type==="range"||e.type==="number"?e.value=Number.isFinite(Number(s))?String(s):"":e.value=s==null?"":String(s):e instanceof HTMLTextAreaElement?e.value=s==null?"":String(s):e instanceof HTMLSelectElement&&(e.value=s==null?e.value:String(s));let l=e instanceof HTMLInputElement&&(e.type==="range"||e.type==="color"||e.type==="text")||e instanceof HTMLTextAreaElement?"input":"change";e.addEventListener(l,()=>{let o;e instanceof HTMLInputElement&&e.type==="checkbox"?o=e.checked:e instanceof HTMLInputElement&&(e.type==="range"||e.type==="number")?o=e.value===""?0:Number(e.value):o=e.value,this.setWidgetSettings(n,{[a]:o},i)})}),i==="app"){let e=t.widgetSettingsBody.querySelector('[data-setting="iconSource"]'),a=Array.from(t.widgetSettingsBody.querySelectorAll("[data-icon-source]")),s=()=>{let d=e instanceof HTMLSelectElement?String(e.value||"").trim().toLowerCase():"";a.forEach(g=>{let u=String(g.getAttribute("data-icon-source")||"").trim().toLowerCase(),c=u&&u===d;g instanceof HTMLElement&&(g.style.display=c?"":"none")})};e instanceof HTMLSelectElement&&e.addEventListener("change",s),s();let l=t.APPS.findIndex(d=>String(d?.id||"").trim()===n);if(l!==-1){let d=t.widgetSettingsBody.querySelector('[data-app-setting="name"]'),g=t.widgetSettingsBody.querySelector('[data-app-setting="url"]'),u=t.widgetSettingsBody.querySelector(".widget-settings-app-target"),c=()=>{let v=t.APPS[l],T=String(v?.name||"").trim()||"App shortcut";t.widgetSettingsTitle&&(t.widgetSettingsTitle.textContent=`${T} Settings`),u instanceof HTMLElement&&(u.textContent=`Target: ${T}`)},B=v=>{t.APPS[l]={...t.APPS[l],...v},t.saveLinks(),t.rerenderAllLinks(),c()};d instanceof HTMLInputElement&&(d.value=String(t.APPS[l]?.name||""),d.addEventListener("change",()=>{let v=d.value.trim()||"App shortcut";B({name:v})})),g instanceof HTMLInputElement&&(g.value=String(t.APPS[l]?.url||""),g.addEventListener("change",()=>{let v=t.normalizeDashboardUrl(g.value);if(!v){alert("Please enter a valid URL."),g.value=String(t.APPS[l]?.url||"");return}g.value=v,B({url:v})})),c()}let o=t.widgetSettingsBody.querySelector('[data-setting="labelSizeMode"]'),r=t.widgetSettingsBody.querySelector('[data-setting="labelSize"]'),p=t.widgetSettingsBody.querySelector('[data-setting="labelColorMode"]'),m=t.widgetSettingsBody.querySelector('[data-setting="labelColor"]'),f=()=>{let d=o instanceof HTMLSelectElement?String(o.value||"global"):"global";r instanceof HTMLInputElement&&(r.disabled=d!=="custom",r.style.opacity=d==="custom"?"1":"0.55");let g=p instanceof HTMLSelectElement?String(p.value||"global"):"global";m instanceof HTMLInputElement&&(m.disabled=g!=="custom",m.style.opacity=g==="custom"?"1":"0.55")};f(),o instanceof HTMLSelectElement&&o.addEventListener("change",f),p instanceof HTMLSelectElement&&p.addEventListener("change",f)}let L=document.getElementById("widget-settings-icon-upload-btn"),y=document.getElementById("widget-settings-icon-file");if(L&&y&&i==="app"&&(L.addEventListener("click",()=>y.click()),y.addEventListener("change",async e=>{let a=e.target?.files?.[0];if(a)try{let s=await t.readIconFileAsDataUrl(a),l=t.widgetSettingsBody.querySelector('[data-setting="customIcon"]'),o=t.widgetSettingsBody.querySelector('[data-setting="iconSource"]');l instanceof HTMLInputElement&&(l.value=s),o instanceof HTMLSelectElement&&(o.value="custom"),this.setWidgetSettings(n,{iconSource:"custom",customIcon:s},i)}catch(s){alert(s.message||"Unable to use this icon file.")}finally{y.value=""}})),i==="image"){let e=t.widgetSettingsBody.querySelector('[data-setting="carouselEnabled"]'),a=t.widgetSettingsBody.querySelector("[data-image-carousel]"),s=()=>{let l=e instanceof HTMLInputElement?e.checked===!0:!1;a instanceof HTMLElement&&(a.style.display=l?"":"none")};e instanceof HTMLInputElement&&e.addEventListener("change",s),s()}let w=document.getElementById("widget-settings-image-upload-btn"),b=document.getElementById("widget-settings-image-file");w&&b&&i==="image"&&(w.addEventListener("click",()=>b.click()),b.addEventListener("change",async e=>{let a=e.target?.files,s=Array.from(a||[]).filter(Boolean);if(s.length!==0)try{let l=[];for(let u of s){let c=await t.readIconFileAsDataUrl(u);c&&l.push(c)}if(l.length===0)return;let o=l[0],r=t.widgetSettingsBody.querySelector('[data-setting="imageUrl"]');r instanceof HTMLInputElement&&(r.value=o);let p=this.getWidgetSettings(n,i),m=p.carouselEnabled===!0||l.length>1,f=String(p.imageUrls||"").trim(),d=l.join(`
`).trim(),g=m?`${f?`${f}
`:""}${d}`.trim():f;if(m){this.setWidgetSettings(n,{carouselEnabled:!0,imageUrl:o,imageUrls:g},i);let u=this.getWidgetById(n);u instanceof HTMLElement&&(u.dataset.carouselIndex="0");let c=t.widgetSettingsBody.querySelector('[data-setting="carouselEnabled"]');c instanceof HTMLInputElement&&c.checked!==!0&&(c.checked=!0,c.dispatchEvent(new Event("change",{bubbles:!0})))}else this.setWidgetSettings(n,{imageUrl:o},i)}catch(l){alert(l.message||"Unable to use this image file.")}finally{b.value=""}}));let x=document.getElementById("widget-settings-ai-clear-chat-btn");if(x&&i==="ai"&&x.addEventListener("click",()=>{this.clearAiAllHistory(n);let e=this.getWidgetById(n);e&&(this.setAiHistoryOpen(e,!1),this.renderAiWidgetHistory(e))}),i==="weather"){let e=t.widgetSettingsBody.querySelector('[data-setting="autoDetailBySize"]'),a=t.widgetSettingsBody.querySelector('[data-setting="detailLevel"]'),s=t.widgetSettingsBody.querySelector('[data-setting="view"]');if(e instanceof HTMLInputElement&&a instanceof HTMLSelectElement){let l=()=>{let r=(s instanceof HTMLSelectElement?String(s.value||"summary"):"summary")==="summary";e.disabled=!r,e.style.opacity=r?"1":"0.55";let p=e.checked;a.disabled=!r||p,a.style.opacity=!r||p?"0.55":"1"};l(),e.addEventListener("change",l),s instanceof HTMLSelectElement&&s.addEventListener("change",l)}}let E=document.getElementById("widget-settings-reset-btn");E&&E.addEventListener("click",()=>{this.clearWidgetSettings(n),this.renderWidgetSettingsPanel(n,i)});let M=document.getElementById("widget-settings-delete-btn");M&&M.addEventListener("click",()=>{let e=this.getWidgetLabel(n,i);confirm(`Delete "${e}"? This cannot be undone.`)&&this.deleteWidget(n,i)})}}}}export{A as createFeature};
