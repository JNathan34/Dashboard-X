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
    renderWidgetSettingsPanel(widgetId, widgetType) {
      if (!runtime.widgetSettingsBody || !runtime.widgetSettingsTitle) return;
      const label = this.getWidgetLabel(widgetId, widgetType);
      const settings = this.getWidgetSettings(widgetId, widgetType);
      const aiModelOptions = Object.entries(runtime.CONFIG.AI_MODELS)
        .map(([value, name]) => `<option value="${value}">${name}</option>`)
        .join('');
      const globalAiModelName = runtime.CONFIG.AI_MODELS[runtime.currentSettings.aiModel] || runtime.currentSettings.aiModel || 'Default';
      runtime.widgetSettingsTitle.textContent = `${label} Settings`;

      if (widgetType === 'app') {
        const app = runtime.APPS.find((item) => String(item?.id || '').trim() === widgetId)
          || (widgetId === runtime.ONE_BUTTON_DEFAULT_APP.id ? runtime.ONE_BUTTON_DEFAULT_APP : null);
        runtime.widgetSettingsBody.innerHTML = `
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
            <p class="widget-settings-note widget-settings-app-target">Target: ${this.escapeAiHtml(app?.name || 'App shortcut')}</p>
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
                <option value="">Use Global (${globalAiModelName})</option>
                ${aiModelOptions}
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
        `;
      } else if (widgetType === 'image') {
        runtime.widgetSettingsBody.innerHTML = `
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
      } else {
        runtime.widgetSettingsBody.innerHTML = '<p class="widget-settings-note">No custom settings available for this widget.</p>';
      }

      runtime.widgetSettingsBody.insertAdjacentHTML('beforeend', this.buildCommonAppearanceSettingsMarkup());
      runtime.widgetSettingsBody.insertAdjacentHTML('beforeend', `
        <div class="widget-settings-actions">
          <button type="button" class="settings-btn widget-settings-reset-btn" id="widget-settings-reset-btn">Reset Widget Settings</button>
          ${this.canDeleteWidget(widgetId, widgetType)
            ? `<button type="button" class="settings-btn danger-btn widget-settings-delete-btn" id="widget-settings-delete-btn">Delete Widget</button>`
            : ''}
        </div>
      `);

      this.bindWidgetSettingsFormEvents(widgetId, widgetType, settings);
    },
    bindWidgetSettingsFormEvents(widgetId, widgetType, settings) {
      if (!runtime.widgetSettingsBody) return;
      const inputs = Array.from(runtime.widgetSettingsBody.querySelectorAll('[data-setting]'));
      inputs.forEach((input) => {
        const key = input.getAttribute('data-setting');
        if (!key) return;

        const value = settings[key];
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
          this.setWidgetSettings(widgetId, { [key]: nextValue }, widgetType);
        });
      });

      if (widgetType === 'app') {
        const iconSourceInput = runtime.widgetSettingsBody.querySelector('[data-setting="iconSource"]');
        const iconSourceGroups = Array.from(runtime.widgetSettingsBody.querySelectorAll('[data-icon-source]'));
        const syncIconSourceUi = () => {
          const selected = iconSourceInput instanceof HTMLSelectElement
            ? String(iconSourceInput.value || '').trim().toLowerCase()
            : '';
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
            if (runtime.widgetSettingsTitle) runtime.widgetSettingsTitle.textContent = `${nextName} Settings`;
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

          if (urlInput instanceof HTMLInputElement) {
            urlInput.value = String(runtime.APPS[appIndex]?.url || '');
            urlInput.addEventListener('change', () => {
              const normalized = runtime.normalizeDashboardUrl(urlInput.value);
              if (!normalized) {
                alert('Please enter a valid URL.');
                urlInput.value = String(runtime.APPS[appIndex]?.url || '');
                return;
              }
              urlInput.value = normalized;
              applyAppPatch({ url: normalized });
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
        uploadBtn.addEventListener('click', () => uploadInput.click());
        uploadInput.addEventListener('change', async (event) => {
          const file = event.target?.files?.[0];
          if (!file) return;
          try {
            const dataUrl = await runtime.readIconFileAsDataUrl(file);
            const iconInput = runtime.widgetSettingsBody.querySelector('[data-setting="customIcon"]');
            const iconSourceInput = runtime.widgetSettingsBody.querySelector('[data-setting="iconSource"]');
            if (iconInput instanceof HTMLInputElement) {
              iconInput.value = dataUrl;
            }
            if (iconSourceInput instanceof HTMLSelectElement) {
              iconSourceInput.value = 'custom';
            }
            this.setWidgetSettings(widgetId, { iconSource: 'custom', customIcon: dataUrl }, widgetType);
          } catch (error) {
            alert(error.message || 'Unable to use this icon file.');
          } finally {
            uploadInput.value = '';
          }
        });
      }

      if (widgetType === 'image') {
        const carouselToggle = runtime.widgetSettingsBody.querySelector('[data-setting="carouselEnabled"]');
        const carouselGroup = runtime.widgetSettingsBody.querySelector('[data-image-carousel]');
        const syncCarouselUi = () => {
          const enabled = carouselToggle instanceof HTMLInputElement ? carouselToggle.checked === true : false;
          if (carouselGroup instanceof HTMLElement) {
            carouselGroup.style.display = enabled ? '' : 'none';
          }
        };
        if (carouselToggle instanceof HTMLInputElement) {
          carouselToggle.addEventListener('change', syncCarouselUi);
        }
        syncCarouselUi();
      }

      const imageUploadBtn = document.getElementById('widget-settings-image-upload-btn');
      const imageUploadInput = document.getElementById('widget-settings-image-file');
      if (imageUploadBtn && imageUploadInput && widgetType === 'image') {
        imageUploadBtn.addEventListener('click', () => imageUploadInput.click());
        imageUploadInput.addEventListener('change', async (event) => {
          const fileList = event.target?.files;
          const files = Array.from(fileList || []).filter(Boolean);
          if (files.length === 0) return;
          try {
            const uploaded = [];
            for (const file of files) {
              // eslint-disable-next-line no-await-in-loop
              const dataUrl = await runtime.readIconFileAsDataUrl(file);
              if (dataUrl) uploaded.push(dataUrl);
            }
            if (uploaded.length === 0) return;

            const firstUrl = uploaded[0];
            const imageUrlInput = runtime.widgetSettingsBody.querySelector('[data-setting="imageUrl"]');
            if (imageUrlInput instanceof HTMLInputElement) {
              imageUrlInput.value = firstUrl;
            }
            const current = this.getWidgetSettings(widgetId, widgetType);
            const willEnableCarousel = current.carouselEnabled === true || uploaded.length > 1;
            const existing = String(current.imageUrls || '').trim();
            const uploadBlock = uploaded.join('\n').trim();

            const nextList = willEnableCarousel
              ? `${existing ? `${existing}\n` : ''}${uploadBlock}`.trim()
              : existing;

            if (willEnableCarousel) {
              this.setWidgetSettings(widgetId, { carouselEnabled: true, imageUrl: firstUrl, imageUrls: nextList }, widgetType);
              const widgetEl = this.getWidgetById(widgetId);
              if (widgetEl instanceof HTMLElement) widgetEl.dataset.carouselIndex = '0';

              const carouselToggle = runtime.widgetSettingsBody.querySelector('[data-setting="carouselEnabled"]');
              if (carouselToggle instanceof HTMLInputElement && carouselToggle.checked !== true) {
                carouselToggle.checked = true;
                carouselToggle.dispatchEvent(new Event('change', { bubbles: true }));
              }
            } else {
              this.setWidgetSettings(widgetId, { imageUrl: firstUrl }, widgetType);
            }
          } catch (error) {
            alert(error.message || 'Unable to use this image file.');
          } finally {
            imageUploadInput.value = '';
          }
        });
      }

      const clearAiChatBtn = document.getElementById('widget-settings-ai-clear-chat-btn');
      if (clearAiChatBtn && widgetType === 'ai') {
        clearAiChatBtn.addEventListener('click', () => {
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
          const label = this.getWidgetLabel(widgetId, widgetType);
          if (!confirm(`Delete "${label}"? This cannot be undone.`)) return;
          this.deleteWidget(widgetId, widgetType);
        });
      }
    }
};

return { methods };
}
