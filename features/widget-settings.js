import {iconLibrary} from './icon-library.js';
import {definition, confirmAction} from './shared.js';
import {settingsForCard} from './card-settings.js';
import {pictureLibrary,bindPictureLibrary} from './picture-settings.js';
export function createFeature(runtime) {
const methods = {
    openWidgetSettingsPanel(widgetEl) {
      const targetWidget = widgetEl || null;
      const widgetId = String(targetWidget?.dataset?.id || '').trim();
      const widgetType = this.inferWidgetType(targetWidget);
      if (!widgetId || !widgetType || !runtime.widgetSettingsModal || !runtime.widgetSettingsBody) return;

      if (this.deleteMode) this.setDeleteMode(false);
      runtime.settingsPanel?.classList.remove('open');
      this.closeAddWidgetPanel();
      this.activeSettingsWidgetId = widgetId;
      this.renderWidgetSettingsPanel(widgetId, widgetType);
      runtime.widgetSettingsModal.classList.add('open');
      runtime.widgetSettingsModal.setAttribute('aria-hidden', 'false');
    },
    updateShortcutPreview(tile) {
      const body=runtime.widgetSettingsBody;
      const preview=document.getElementById('shortcut-preview');
      if (!tile || !preview) return;
      const sample=document.createElement('div');
      sample.className='apps-item';
      for (const name of tile.classList) {
        if (name.startsWith('icon-label-') || name==='dark-logo-tile') sample.classList.add(name);
      }
      if (tile.dataset.brand) sample.dataset.brand=tile.dataset.brand;
      for (const key of ['background','border','border-color','--icon-label-font-size','--icon-label-color','--widget-icon-scale']) {
        sample.style.setProperty(key,tile.style.getPropertyValue(key));
      }
      const shelf=getComputedStyle(tile).getPropertyValue('--shelf-icon') || tile.style.getPropertyValue('--single-icon-size');
      if (shelf) sample.style.setProperty('--shelf-icon',shelf);
      for (const item of tile.querySelectorAll('.apps-icon,.apps-text,.app-mark')) sample.append(item.cloneNode(true));
      preview.replaceChildren(sample);
      const brand=!!sample.dataset.brand;
      body.querySelector('.brand-hint').hidden=!brand;
      for (const item of body.querySelectorAll('.standard-tile-settings')) item.hidden=brand;
      preview.dataset.kind=brand?'Branded tile':'Icon and label';
    },
    renderWidgetSettingsPanel(widgetId, widgetType) {
      if (!runtime.widgetSettingsBody || !runtime.widgetSettingsTitle) return;
      document.getElementById('shortcut-preview')?.remove();
      runtime.widgetSettingsBody.dataset.type=widgetType;
      const label = this.getWidgetLabel(widgetId, widgetType);
      const settings = this.getWidgetSettings(widgetId, widgetType);
      const profile=this.aiProfile();
      const aiModelOptions = Object.entries(profile.models)
        .map(([value, name]) => `<option value="${runtime.escapeHtml(value)}">${runtime.escapeHtml(name)}</option>`)
        .join('');
      const globalAiModelName = profile.models[profile.model]||profile.model||'Choose model';
      runtime.widgetSettingsTitle.textContent = `${label} Settings`;

      if (widgetType === 'app') {
        const app = runtime.APPS.find((item) => String(item?.id || '').trim() === widgetId)
          || (widgetId === runtime.ONE_BUTTON_DEFAULT_APP.id ? runtime.ONE_BUTTON_DEFAULT_APP : null);
        const preview=document.createElement('div');
        preview.id='shortcut-preview';
        preview.setAttribute('aria-hidden','true');
        runtime.widgetSettingsTitle.before(preview);
        runtime.widgetSettingsBody.innerHTML = `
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
            <p class="widget-settings-note widget-settings-app-target">Target: ${this.escapeAiHtml(app?.name || 'App shortcut')}</p>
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
        `;
      } else if (widgetType === 'time') {
        runtime.widgetSettingsBody.innerHTML = `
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
        `;
      } else if (widgetType === 'date') {
        runtime.widgetSettingsBody.innerHTML = `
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
        `;
      } else if (widgetType === 'analog') {
        runtime.widgetSettingsBody.innerHTML = `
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
        `;
      } else if (widgetType === 'ai') {
        runtime.widgetSettingsBody.innerHTML = `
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
                <option value="">Use Global (${runtime.escapeHtml(globalAiModelName)})</option>
                ${aiModelOptions}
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
        `;
      } else if (widgetType === 'image') {
        runtime.widgetSettingsBody.innerHTML = `
          <div class="widget-settings-grid">
            ${pictureLibrary}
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
        `;
      } else if (widgetType === 'text') {
        runtime.widgetSettingsBody.innerHTML = `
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
        `;
      } else if (widgetType === 'notes') {
        runtime.widgetSettingsBody.innerHTML = `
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
        `;
      } else if (widgetType === 'todo') {
        runtime.widgetSettingsBody.innerHTML = `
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
        `;
      } else if (widgetType === 'timer') {
        runtime.widgetSettingsBody.innerHTML = `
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
        `;
      } else if (widgetType === 'countdown') {
        runtime.widgetSettingsBody.innerHTML = `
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
        `;
      } else if (widgetType === 'alarm') {
        runtime.widgetSettingsBody.innerHTML = `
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
        `;
      } else if (widgetType === 'calculator') {
        runtime.widgetSettingsBody.innerHTML = `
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
        `;
      } else if (widgetType === 'search') {
        runtime.widgetSettingsBody.innerHTML = `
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
        `;
      } else if (widgetType === 'weather') {
        runtime.widgetSettingsBody.innerHTML = `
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
        `;
      } else if (widgetType === 'calendar') {
        runtime.widgetSettingsBody.innerHTML = `
          <div class="widget-settings-grid">
            <div class="widget-settings-group">
              <label>Content Scale</label>
              <input type="range" min="0.8" max="1.35" step="0.05" data-setting="fontScale">
            </div>
            <div class="widget-settings-group">
              <label>Accent Color</label>
              <input type="color" class="settings-input widget-color-input" data-setting="accentColor">
            </div>
            ${widgetId === runtime.ONE_BUTTON_CALENDAR_WIDGET_ID ? `
            <div class="widget-settings-group">
              <label>Show Search Bar</label>
              <label class="widget-settings-check">
                <input type="checkbox" data-setting="showSearch">
                <span>Enabled</span>
              </label>
            </div>
            ` : `
            <div class="widget-settings-group">
              <label>Search Bar</label>
              <p class="widget-settings-note">Search is controlled by the primary calendar widget.</p>
            </div>
            `}
          </div>
        `;
      } else if (definition(widgetType)) {
        settingsForCard(runtime.widgetSettingsBody,widgetType,this,settings);
      } else {
        runtime.widgetSettingsBody.innerHTML = '<p class="widget-settings-note">No custom settings available for this widget.</p>';
      }

      const shared=this.buildCommonAppearanceSettingsMarkup();
      if (widgetType==='app') {
        runtime.widgetSettingsBody.querySelector('.shortcut-appearance').insertAdjacentHTML('beforeend',
          '<div class="standard-tile-settings">'+shared+'</div>');
      } else runtime.widgetSettingsBody.insertAdjacentHTML('beforeend',shared);
      runtime.widgetSettingsBody.insertAdjacentHTML('beforeend', `
        <div class="widget-settings-actions">
          <button type="button" class="settings-btn widget-settings-reset-btn" id="widget-settings-reset-btn">Reset settings</button>
          ${this.canDeleteWidget(widgetId, widgetType)
            ? `<button type="button" class="settings-btn danger-btn widget-settings-delete-btn" id="widget-settings-delete-btn">${widgetType==='app'?'Remove shortcut':'Remove widget'}</button>`
            : ''}
        </div>
      `);

      const body = runtime.widgetSettingsBody;
      const actions=body.querySelector('.widget-settings-actions');
      if (widgetType==='app') {
        body.querySelector('.shortcut-appearance').append(actions.querySelector('#widget-settings-reset-btn'));
      }
      const space=this.launcher.workspace;
      if (space.active && space.map[widgetId] && !space.map[widgetId].locked) {
        const restore=document.createElement('button');
        restore.type='button';
        restore.className='settings-btn restore-size';
        restore.textContent='Restore size';
        restore.onclick=()=>{
          this.closeWidgetSettingsPanel();
          space.open('restoreSize',widgetId);
        };
        if (widgetType==='app') body.querySelector('.shortcut-appearance').append(restore);
        else actions.prepend(restore);
      }
      const done=document.createElement('button');
      done.type='button';
      done.className='settings-btn finish-editing';
      done.textContent='Done';
      done.onclick=()=>{
        const invalid=body.querySelector('[aria-invalid=true]');
        if (invalid) return invalid.focus();
        this.closeWidgetSettingsPanel();
      };
      actions.append(done);
      this.bindWidgetSettingsFormEvents(widgetId, widgetType, settings);
      if (widgetType==='app') this.updateShortcutPreview(this.getWidgetById(widgetId));
      body.scrollTop=0;
      body.parentElement.scrollTop=0;
      // Editor templates share the same label, help and value conventions.
      for (const group of body.querySelectorAll('.widget-settings-group')) {
        const label = group.querySelector('label:not(.widget-settings-check)');
        if (!label) continue;
        const fields = group.querySelectorAll('input:not([type=file]),textarea,select');
        fields.forEach((field,index)=>{
          const name = field.dataset.setting || field.dataset.appSetting;
          if (!name) return;
          field.id ||= 'preference-' + name;
          if (index === 0) label.htmlFor = field.id;
          else field.setAttribute('aria-label','Custom ' + label.textContent.trim().toLowerCase());
          const note = group.querySelector('.widget-settings-note');
          if (note && !field.hasAttribute('aria-describedby')) {
            note.id ||= field.id+'-help';
            field.setAttribute('aria-describedby',note.id);
          }
          if (field.type !== 'range') return;
          const readout = document.createElement('span');
          readout.className = 'setting-readout';
          readout.setAttribute('aria-hidden','true');
          const update = () => {
            const value = Number(field.value);
            readout.textContent = name === 'typingSpeed' ? value+' ms'
              : name === 'carouselIntervalSec' ? value+' s'
              : ['fontSize','labelSize'].includes(name) ? value+' rem'
              : Math.round(value*100)+'%';
            field.setAttribute('aria-valuetext',readout.textContent);
          };
          label.append(readout);
          field.addEventListener('input', update);
          update();
        });
      }
    },
    bindWidgetSettingsFormEvents(widgetId, widgetType, settings) {
      if (!runtime.widgetSettingsBody) return;
      const inputs = Array.from(runtime.widgetSettingsBody.querySelectorAll('[data-setting]'));
      inputs.forEach((input) => {
        const key = input.getAttribute('data-setting');
        if (!key) return;

        const value = key==='model'?this.aiWidgetModel(settings):settings[key];
        if (input instanceof HTMLInputElement) {
          if (input.type === 'checkbox') {
            input.checked = value === true;
          } else if (input.type === 'color') {
            input.value = /^#[0-9a-f]{6}$/i.test(String(value || '')) ? String(value) : '#ffffff';
          } else if (input.type === 'range' || input.type === 'number') {
            input.value = Number.isFinite(Number(value)) ? String(value) : '';
          } else {
            input.value = value == null ? '' : String(value);
          }
        } else if (input instanceof HTMLTextAreaElement) {
          input.value = value == null ? '' : String(value);
        } else if (input instanceof HTMLSelectElement) {
          input.value = value == null ? input.value : String(value);
        }

        const eventName = (
          (input instanceof HTMLInputElement && (input.type === 'range' || input.type === 'color' || input.type === 'text'))
          || input instanceof HTMLTextAreaElement
        ) ? 'input' : 'change';
        input.addEventListener(eventName, () => {
          let nextValue;
          if (input instanceof HTMLInputElement && input.type === 'checkbox') {
            nextValue = input.checked;
          } else if (input instanceof HTMLInputElement && (input.type === 'range' || input.type === 'number')) {
            nextValue = input.value === '' ? 0 : Number(input.value);
          } else {
            nextValue = input.value;
          }
          this.setWidgetSettings(widgetId, { [key]:nextValue,...(key==='model'?{modelProvider:this.aiProfile().scope}:{}) }, widgetType);
        });
      });

      if (widgetType === 'app') {
        const iconSourceInput = runtime.widgetSettingsBody.querySelector('[data-setting="iconSource"]');
        const iconSourceGroups = Array.from(runtime.widgetSettingsBody.querySelectorAll('[data-icon-source]'));
        let prepared=false;
        const syncIconSourceUi = () => {
          const selected = iconSourceInput instanceof HTMLSelectElement
            ? String(iconSourceInput.value || '').trim().toLowerCase()
            : '';
          if (selected==='library' && !prepared) {
            iconLibrary(runtime.widgetSettingsBody.querySelector('.icon-library'),settings.libraryIcon,
              libraryIcon=>this.setWidgetSettings(widgetId,{libraryIcon},widgetType));
            prepared=true;
          }
          iconSourceGroups.forEach((group) => {
            const key = String(group.getAttribute('data-icon-source') || '').trim().toLowerCase();
            const show = key && key === selected;
            if (group instanceof HTMLElement) {
              group.style.display = show ? '' : 'none';
            }
          });
        };
        if (iconSourceInput instanceof HTMLSelectElement) {
          iconSourceInput.addEventListener('change', syncIconSourceUi);
        }
        syncIconSourceUi();

        const appIndex = runtime.APPS.findIndex((app) => String(app?.id || '').trim() === widgetId);
        if (appIndex !== -1) {
          const nameInput = runtime.widgetSettingsBody.querySelector('[data-app-setting="name"]');
          const urlInput = runtime.widgetSettingsBody.querySelector('[data-app-setting="url"]');
          const targetNote = runtime.widgetSettingsBody.querySelector('.widget-settings-app-target');

          const syncUi = () => {
            const currentApp = runtime.APPS[appIndex];
            const nextName = String(currentApp?.name || '').trim() || 'App shortcut';
            if (runtime.widgetSettingsTitle) runtime.widgetSettingsTitle.textContent=nextName;
            if (targetNote instanceof HTMLElement) targetNote.textContent = `Target: ${nextName}`;
          };

          const applyAppPatch = (patch) => {
            runtime.APPS[appIndex] = { ...runtime.APPS[appIndex], ...patch };
            runtime.saveLinks();
            runtime.rerenderAllLinks();
            syncUi();
          };

          if (nameInput instanceof HTMLInputElement) {
            nameInput.value = String(runtime.APPS[appIndex]?.name || '');
            nameInput.addEventListener('change', () => {
              const nextName = nameInput.value.trim() || 'App shortcut';
              applyAppPatch({ name: nextName });
            });
          }

          const groupInput=runtime.widgetSettingsBody.querySelector('[data-app-setting="group"]');
          groupInput.value=runtime.APPS[appIndex].group || '';
          groupInput.onchange=()=>{
            groupInput.value=runtime.groupName(groupInput.value);
            applyAppPatch({group:groupInput.value || undefined});
          };
          if (urlInput instanceof HTMLInputElement) {
            urlInput.value = String(runtime.APPS[appIndex]?.url || '');
            const targetError = runtime.widgetSettingsBody.querySelector('#target-error');
            urlInput.addEventListener('input', () => {
              targetError.textContent = '';
              urlInput.removeAttribute('aria-invalid');
            });
            urlInput.addEventListener('change', () => {
              const {url,error} = this.launcher.validateShortcut(urlInput.value,widgetId);
              if (error) {
                targetError.textContent = error + ' The original link is unchanged.';
                urlInput.setAttribute('aria-invalid','true');
                return;
              }
              urlInput.value = url.href;
              applyAppPatch({ url:url.href });
            });
          }

          syncUi();
        }

        const labelSizeModeSelect = runtime.widgetSettingsBody.querySelector('[data-setting="labelSizeMode"]');
        const labelSizeInput = runtime.widgetSettingsBody.querySelector('[data-setting="labelSize"]');
        const labelColorModeSelect = runtime.widgetSettingsBody.querySelector('[data-setting="labelColorMode"]');
        const labelColorInput = runtime.widgetSettingsBody.querySelector('[data-setting="labelColor"]');
        const syncLabelControlState = () => {
          const sizeMode = labelSizeModeSelect instanceof HTMLSelectElement
            ? String(labelSizeModeSelect.value || 'global')
            : 'global';
          if (labelSizeInput instanceof HTMLInputElement) {
            labelSizeInput.disabled = sizeMode !== 'custom';
            labelSizeInput.style.opacity = sizeMode === 'custom' ? '1' : '0.55';
          }

          const colorMode = labelColorModeSelect instanceof HTMLSelectElement
            ? String(labelColorModeSelect.value || 'global')
            : 'global';
          if (labelColorInput instanceof HTMLInputElement) {
            labelColorInput.disabled = colorMode !== 'custom';
            labelColorInput.style.opacity = colorMode === 'custom' ? '1' : '0.55';
          }
        };
        syncLabelControlState();
        if (labelSizeModeSelect instanceof HTMLSelectElement) {
          labelSizeModeSelect.addEventListener('change', syncLabelControlState);
        }
        if (labelColorModeSelect instanceof HTMLSelectElement) {
          labelColorModeSelect.addEventListener('change', syncLabelControlState);
        }
      }

      const uploadBtn = document.getElementById('widget-settings-icon-upload-btn');
      const uploadInput = document.getElementById('widget-settings-icon-file');
      if (uploadBtn && uploadInput && widgetType === 'app') {
        const iconInput = runtime.widgetSettingsBody.querySelector('[data-setting="customIcon"]');
        const preview = runtime.widgetSettingsBody.querySelector('.icon-preview');
        const iconError=document.createElement('p');
        iconError.className='form-error';
        iconError.setAttribute('role','alert');
        uploadBtn.after(iconError);
        const showPreview = data => {
          preview.hidden=!data;
          if (data) preview.querySelector('img').src=data;
          else preview.querySelector('img').removeAttribute('src');
          iconInput.value='';
          iconInput.hidden=!!data;
          uploadBtn.textContent=data?'Replace icon':'Upload icon';
        };
        if (iconInput.value.startsWith('data:image/')) showPreview(iconInput.value);
        preview.querySelector('button').onclick=()=>{
          this.setWidgetSettings(widgetId,{customIcon:''},widgetType);
          showPreview('');
          iconInput.focus();
        };
        uploadBtn.addEventListener('click', () => uploadInput.click());
        uploadInput.addEventListener('change', async (event) => {
          const file = event.target?.files?.[0];
          if (!file) return;
          try {
            iconError.textContent='';
            uploadBtn.disabled=true;
            const dataUrl = await runtime.prepareBackgroundUpload(file,'icon');
            if (!uploadBtn.isConnected) return;
            showPreview(dataUrl);
            this.setWidgetSettings(widgetId, { iconSource: 'custom', customIcon: dataUrl }, widgetType);
          } catch (error) {
            iconError.textContent='Could not open that image.';
          } finally {
            uploadBtn.disabled=false;
            uploadInput.value = '';
          }
        });
      }

      if (widgetType === 'image') {
        bindPictureLibrary(runtime.widgetSettingsBody,settings,runtime,patch=>{
          this.setWidgetSettings(widgetId,patch,widgetType);
        });
      }

      const clearAiChatBtn = document.getElementById('widget-settings-ai-clear-chat-btn');
      if (clearAiChatBtn && widgetType === 'ai') {
        clearAiChatBtn.addEventListener('click', async () => {
          if (!await confirmAction('Clear all chats?', 'This removes every conversation saved in this widget.', 'Clear chats',{danger:true})) return;
          this.clearAiAllHistory(widgetId);
          const widgetEl = this.getWidgetById(widgetId);
          if (widgetEl) {
            this.setAiHistoryOpen(widgetEl, false);
            this.renderAiWidgetHistory(widgetEl);
          }
        });
      }

      if (widgetType === 'weather') {
        const autoDetailInput = runtime.widgetSettingsBody.querySelector('[data-setting="autoDetailBySize"]');
        const fixedDetailInput = runtime.widgetSettingsBody.querySelector('[data-setting="detailLevel"]');
        const viewSelect = runtime.widgetSettingsBody.querySelector('[data-setting="view"]');
        if (autoDetailInput instanceof HTMLInputElement && fixedDetailInput instanceof HTMLSelectElement) {
          const syncDetailControlState = () => {
            const view = viewSelect instanceof HTMLSelectElement ? String(viewSelect.value || 'summary') : 'summary';
            const isSummary = view === 'summary';
            autoDetailInput.disabled = !isSummary;
            autoDetailInput.style.opacity = isSummary ? '1' : '0.55';

            const usingAutoDetail = autoDetailInput.checked;
            fixedDetailInput.disabled = !isSummary || usingAutoDetail;
            fixedDetailInput.style.opacity = (!isSummary || usingAutoDetail) ? '0.55' : '1';
          };
          syncDetailControlState();
          autoDetailInput.addEventListener('change', syncDetailControlState);
          if (viewSelect instanceof HTMLSelectElement) {
            viewSelect.addEventListener('change', syncDetailControlState);
          }
        }
      }

      const resetBtn = document.getElementById('widget-settings-reset-btn');
      if (resetBtn) {
        resetBtn.addEventListener('click', () => {
          this.clearWidgetSettings(widgetId);
          this.renderWidgetSettingsPanel(widgetId, widgetType);
        });
      }

      const deleteBtn = document.getElementById('widget-settings-delete-btn');
      if (deleteBtn) {
        deleteBtn.addEventListener('click', () => {
          this.deleteWidget(widgetId, widgetType);
        });
      }
    }
};

return { methods };
}
