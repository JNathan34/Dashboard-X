import {toolContent, slices, validWorkspace, localStorage, editText, notify, confirmAction} from './shared.js';
import {setupBookmarks} from './bookmarks.js';
import { setupModels } from './models.js';
export function createSettings(runtime) {
  function setupSettings() {
    const loadSettingsPreviews = () => {
      if (!runtime.settingsPanel.classList.contains('open')) return;
      runtime.settingsPanel.querySelectorAll('img[data-preview-src]').forEach(image => {
        image.src = image.dataset.previewSrc;
        delete image.dataset.previewSrc;
      });
    };
    new MutationObserver(loadSettingsPreviews).observe(runtime.settingsPanel, { attributes: true, attributeFilter: ['class'] });
    // Populate static options
    runtime.CONFIG.COLOR_OPTIONS.forEach(color => {
      if (!runtime.colorOptionsContainer) return;
      const swatch = document.createElement('button');
      swatch.title = 'Accent ' + color;
      swatch.className = 'color-option';
      swatch.style.backgroundColor = color;
      swatch.dataset.color = color;
      swatch.addEventListener('click', () => runtime.updateSetting('brandColor', color));
      runtime.colorOptionsContainer.appendChild(swatch);
    });

    // Add Custom Color Picker
    if (runtime.colorOptionsContainer) {
      const customPicker = document.createElement('div');
      customPicker.className = 'color-option';
      customPicker.style.background = 'rgba(255,255,255,0.1)';
      customPicker.style.display = 'flex';
      customPicker.style.alignItems = 'center';
      customPicker.style.justifyContent = 'center';
      customPicker.innerHTML = '<i class="uil uil-palette" style="font-size: 1.8rem;"></i>';
      customPicker.style.position = 'relative';
      customPicker.title = 'Custom Color';

      const colorInput = document.createElement('input');
      colorInput.type = 'color';
      colorInput.setAttribute('aria-label','Custom accent colour');
      colorInput.style.cssText = 'opacity: 0; position: absolute; top: 0; left: 0; width: 100%; height: 100%; cursor: pointer;';
      colorInput.value = runtime.currentSettings.brandColor;
      colorInput.addEventListener('input', (e) => runtime.updateSetting('brandColor', e.target.value));

      customPicker.appendChild(colorInput);
      runtime.colorOptionsContainer.appendChild(customPicker);
    }

    document.getElementById('import-designs-btn').onclick = () => runtime.importDesignsInput.click();
    const space=runtime.OneButtonEditor.launcher.workspace;
    const pageScope=document.getElementById('scene-page');
    const sharedScope=document.getElementById('scene-shared');
    let thisPage=!!space.view.scene;
    function setScope(page) {
      thisPage=page;
      pageScope.setAttribute('aria-pressed',String(page));
      sharedScope.setAttribute('aria-pressed',String(!page));
    }
    pageScope.onclick=()=>setScope(true);
    sharedScope.onclick=()=>setScope(false);
    document.getElementById('scene-clear').onclick=document.getElementById('share-wallpaper').onclick=()=>{
      space.setScene('');
      setScope(false);
    };
    setScope(thisPage);
    new MutationObserver(()=>{
      setScope(!!space.view.scene);
      runtime.syncThemeSelection();
    }).observe(document.body,{attributes:true,attributeFilter:['data-board-scene']});
    async function chooseWallpaper(bg,style={}) {
      if (thisPage && space.data.pages.length>1 && bg!=='shuffle') {
        const key=bg.match(/^\.\/assets\/([a-z-]+)\.webp$/)?.[1]||'online-'+online.indexOf(bg);
        space.setScene(key);
        if (Object.keys(style).length) runtime.updateSettingsBatch(style);
        return;
      }
      if (thisPage && bg==='shuffle' && !await confirmAction('Shuffle shared wallpapers?', 'Shuffle changes the background each time a shared page opens.', 'Use shared wallpaper')) return;
      if (space.view.scene) space.setScene('');
      setScope(false);
      runtime.updateSettingsBatch({bgMode:bg==='shuffle'?'shuffle':'static',background:bg,...style});
    }
    const themes = [
      ['Alpine dusk','#b7d8ff',0.1],['Northern lights','#88eccb',0.05],['Desert glow','#ffb891',0.05],
    ];
    themes.forEach(([name,accent,dim],i)=>{
      const bg = runtime.DEFAULTS.BACKGROUND_IMAGES[i];
      const option = document.createElement('button');
      option.className = 'built-in-theme';
      option.type = 'button';
      Object.assign(option.dataset,{bg,accent,dim});
      option.style.setProperty('--theme-accent',accent);
      option.style.backgroundImage = 'linear-gradient(0deg,#060c18c7,transparent 70%),url("'+bg+'")';
      option.textContent = name;
      option.onclick = () => {
        chooseWallpaper(bg,{brandColor:accent,bgDim:dim});
        closeSettings();
        notify(name+' applied');
      };
      document.getElementById('built-in-themes').append(option);
    });
    runtime.syncThemeSelection();
    const local=runtime.DEFAULTS.BACKGROUND_IMAGES.filter(bg=>bg.startsWith('./'));
    const online=runtime.DEFAULTS.BACKGROUND_IMAGES.filter(bg=>!bg.startsWith('./'));
    const titles=['Alpine dusk','Northern lights','Desert glow','The night is coming','Tufa at night',
      'Bonzai Rock','Golden Gate','Horseshoe Bend','Sierra heavens','Lone Pine','Ripples'];
    const onlineNames=['Red rock road','Forest mist','Above the clouds','Golden valley','Milky Way','Mountain valley',
      'White water','Green hills','City lights','Bubbles','Woodland path','Earth at night','Blue forest','Lavender lake',
      'Highlands','Cloud inversion','Dawn','First light','Violet tunnel','Deep water','Skyline','Nebula','Circuit board',
      'Microchips','Electricity','Neon','Soft waves','Pink light','Storm clouds','Glacier lake','Oak tree','Wildflowers',
      'Coastline','Winter lake','Summit'];
    const gallery=document.getElementById('online-wallpapers');
    const expand=document.getElementById('bg-expand-btn');
    function addPhoto(container,bg,name) {
      const thumb=document.createElement('button');
      thumb.type='button';
      thumb.className='background-option';
      thumb.title=name;
      thumb.dataset.bg=bg;
      runtime.setSettingsPreview(thumb,bg);
      const title=document.createElement('span');
      title.textContent=name;
      thumb.append(title);
      thumb.onclick=()=>chooseWallpaper(bg);
      container.append(thumb);
    }
    local.forEach((bg,i)=>addPhoto(runtime.backgroundOptionsContainer,bg,titles[i]));
    expand.onclick=()=>{
      const open=gallery.hidden;
      gallery.hidden=!open;
      expand.setAttribute('aria-expanded',String(open));
      expand.textContent=open?'Hide online wallpapers':'Explore '+online.length+' online wallpapers';
      if (open && !gallery.childElementCount) online.forEach((bg,i)=>addPhoto(gallery,bg,onlineNames[i]));
      if (open) {
        runtime.syncThemeSelection();
        gallery.scrollIntoView({block:'nearest'});
      }
    };

    // Add the special shuffle card
    if (runtime.backgroundOptionsContainer) {
      const shuffleCard = document.createElement('button');
      shuffleCard.className = 'background-option shuffle-card';
      shuffleCard.dataset.bg = 'shuffle';
      shuffleCard.title = 'Shuffle Background on Refresh';
      shuffleCard.innerHTML = '<i class="uil uil-shuffle" aria-hidden="true"></i><span>Shuffle</span>';
      shuffleCard.onclick=()=>chooseWallpaper('shuffle');
      runtime.backgroundOptionsContainer.prepend(shuffleCard);
      runtime.syncThemeSelection();
    }



    if (runtime.exportDesignsBtn instanceof HTMLButtonElement && runtime.exportDesignsBtn.dataset.bound !== 'true') {
      runtime.exportDesignsBtn.addEventListener('click', runtime.openDesignExportModal);
      runtime.exportDesignsBtn.dataset.bound = 'true';
    }
    if (runtime.importDesignsInput instanceof HTMLInputElement && runtime.importDesignsInput.dataset.bound !== 'true') {
      runtime.importDesignsInput.addEventListener('change', runtime.importDesignsOnly);
      runtime.importDesignsInput.dataset.bound = 'true';
    }

    if (runtime.designSaveBtn instanceof HTMLButtonElement && runtime.designSaveBtn.dataset.bound !== 'true') {
      runtime.designNameInput.onkeydown = e => { if (e.key === 'Enter') runtime.designSaveBtn.click(); };
      runtime.designSaveBtn.addEventListener('click', async () => {
        const name = String(runtime.designNameInput?.value || '').trim();
        if (!name) {
          runtime.designNameInput.setCustomValidity('Enter a design name.');
          runtime.designNameInput.oninput = () => runtime.designNameInput.setCustomValidity('');
          runtime.designNameInput.reportValidity();
          return;
        }

        const includeLinks = runtime.designIncludeLinksToggle ? (runtime.designIncludeLinksToggle.checked === true) : true;
        const includeWidgets = runtime.designIncludeWidgetsToggle ? (runtime.designIncludeWidgetsToggle.checked === true) : true;
        const snapshot = shareableDesign(runtime.buildDesignSnapshot({ includeLinks, includeWidgets }));
        snapshot.name = name;

        const list = runtime.loadDashboardDesigns();
        const existingIdx = list.findIndex((d) => String(d.name || '').trim().toLowerCase() === name.toLowerCase());
        if (existingIdx >= 0) {
          const ok = await confirmAction('Replace saved design?', 'Your current appearance will replace “'+list[existingIdx].name+'”.', 'Replace');
          if (!ok) return;
          snapshot.id = list[existingIdx].id;
          snapshot.createdAt = list[existingIdx].createdAt || snapshot.createdAt;
          snapshot.updatedAt = new Date().toISOString();
          list[existingIdx] = snapshot;
        } else {
          list.push(snapshot);
        }

        const ordered = list
          .slice()
          .sort((a, b) => String(b.updatedAt || '').localeCompare(String(a.updatedAt || '')));
        const saveResult = runtime.saveDashboardDesigns(ordered);
        if (!saveResult?.ok) {
          return notify('Could not save the design. Remove large wallpapers or free up browser storage.');
        }

        if (runtime.designNameInput instanceof HTMLInputElement) runtime.designNameInput.value = '';
        runtime.renderDesignsUI();
      });
      runtime.designSaveBtn.dataset.bound = 'true';
    }

    // Event Listeners
    function showStarterWidgets() {
      const starter=document.getElementById('add-starter');
      const group=starter.querySelector('.button-group');
      const editor=runtime.OneButtonEditor;
      const choices={time:'Clock',search:'Search',weather:'Weather',todo:'To-do',notes:'Notes'};
      const missing=Object.keys(choices).filter(type=>!editor.getWidgetsByType(type).some(el=>editor.launcher.workspace.owns(el.dataset.id)));
      starter.hidden=!missing.length;
      group.replaceChildren();
      const offer=(title,types)=>{
        const button=document.createElement('button');
        button.type='button';
        button.className='settings-btn';
        button.textContent=title;
        button.onclick=()=>{
          closeSettings();
          for (const type of types) if (!editor.getWidgetsByType(type).some(el=>editor.launcher.workspace.owns(el.dataset.id))) editor.addUtilityWidget(type);
          notify('Added '+new Intl.ListFormat('en-GB').format(types.map(type=>choices[type])));
        };
        group.append(button);
      };
      for (const type of missing) offer('+ '+choices[type],[type]);
      if (missing.length>1) offer('Add all',missing);
    }
    const openSettings = () => {
      showStarterWidgets();
      runtime.renderDesignsUI();
      if (runtime.settingsPanelContent) runtime.settingsPanelContent.scrollTop = 0;
      runtime.OneButtonEditor.closeWidgetSettingsPanel();
      runtime.settingsPanel.classList.add('open');
      runtime.settingsPanel.setAttribute('aria-hidden', 'false');
      if (typeof runtime.settingsSearchApplyQuery === 'function') runtime.settingsSearchApplyQuery(runtime.settingsSearchInput?.value || '');
    };

    const closeSettings = () => {
      document.getElementById('backup-inventory').open=false;
      if (runtime.openaiApiKeyInput.type === 'text') document.getElementById('gemini-key-visibility-btn').click();
      runtime.settingsPanel.classList.remove('open');
      runtime.settingsPanel.setAttribute('aria-hidden', 'true');

      if (typeof runtime.settingsSearchClearQuery === 'function') runtime.settingsSearchClearQuery({ focus: false });

      const expandBtn = document.getElementById('bg-expand-btn');
      if (expandBtn?.getAttribute('aria-expanded')==='true') {
        expandBtn.click();
      }
    };

    runtime.settingsPanel.addEventListener('click', (e) => {
      if (e.target === runtime.settingsPanel) closeSettings();
    });
    if (runtime.settingsCloseBtnTop instanceof HTMLButtonElement) runtime.settingsCloseBtnTop.addEventListener('click', closeSettings);

    if (runtime.settingsPanel && runtime.settingsPanel.dataset.escapeBound !== 'true') {
      document.addEventListener('keydown', (event) => {
        if (event.key !== 'Escape') return;
        if (!runtime.settingsPanel.classList.contains('open') || document.querySelector('dialog[open]')) return;
        closeSettings();
      });
      runtime.settingsPanel.dataset.escapeBound = 'true';
    }
    runtime.bgDimSlider.addEventListener('input', (e) => runtime.updateSetting('bgDim', e.target.value));
    if (runtime.bgDimSlider) runtime.bgDimSlider.style.accentColor = 'var(--brand-color)';
    runtime.iconSizeSlider.addEventListener('input', (e) => runtime.updateSetting('iconSize', e.target.value));
    if (runtime.websiteIconToggle) runtime.websiteIconToggle.addEventListener('change', (e) => runtime.updateSetting('useWebsiteIcons', e.target.checked));

    if (runtime.searchEngineSelect instanceof HTMLSelectElement && runtime.searchEngineSelect.dataset.bound !== 'true') {
      runtime.searchEngineSelect.addEventListener('change', () => runtime.updateSetting('searchEngine', runtime.normalizeSearchEngineKey(runtime.searchEngineSelect.value)));
      runtime.searchEngineSelect.dataset.bound = 'true';
    }

    if (runtime.searchEngineSelectorToggle instanceof HTMLInputElement && runtime.searchEngineSelectorToggle.dataset.bound !== 'true') {
      runtime.searchEngineSelectorToggle.addEventListener('change', () => runtime.updateSetting('showSearchEngineSelector', runtime.searchEngineSelectorToggle.checked === true));
      runtime.searchEngineSelectorToggle.dataset.bound = 'true';
    }

    if (runtime.geminiKeyVisibilityBtn instanceof HTMLButtonElement && runtime.geminiKeyVisibilityBtn.dataset.bound !== 'true') {
      runtime.geminiKeyVisibilityBtn.addEventListener('click', () => {
        if (!(runtime.openaiApiKeyInput instanceof HTMLInputElement)) return;
        const isHidden = runtime.openaiApiKeyInput.type === 'password';
        runtime.openaiApiKeyInput.type = isHidden ? 'text' : 'password';

        const icon = runtime.geminiKeyVisibilityBtn.querySelector('i');
        if (icon instanceof HTMLElement) {
          icon.className = isHidden ? 'uil uil-eye-slash' : 'uil uil-eye';
        }
        runtime.geminiKeyVisibilityBtn.setAttribute('aria-label', isHidden ? 'Hide API key' : 'Show API key');
      });
      runtime.geminiKeyVisibilityBtn.dataset.bound = 'true';
    }
    runtime.exportSettingsBtn.addEventListener('click', runtime.exportSettings);
    if (runtime.resetDashboardBtn instanceof HTMLButtonElement && runtime.resetDashboardBtn.dataset.bound !== 'true') {
      runtime.resetDashboardBtn.addEventListener('click', runtime.resetUnifiedDashboard);
      runtime.resetDashboardBtn.dataset.bound = 'true';
    }
    if (runtime.searchCalendarLauncherToggle instanceof HTMLInputElement && runtime.searchCalendarLauncherToggle.dataset.bound !== 'true') {
      runtime.searchCalendarLauncherToggle.addEventListener('change', () => runtime.updateSetting('showCalendarSearchLauncher', runtime.searchCalendarLauncherToggle.checked === true));
      runtime.searchCalendarLauncherToggle.dataset.bound = 'true';
    }
    if (runtime.searchAiLauncherToggle instanceof HTMLInputElement && runtime.searchAiLauncherToggle.dataset.bound !== 'true') {
      runtime.searchAiLauncherToggle.addEventListener('change', () => runtime.updateSetting('showAiSearchLauncher', runtime.searchAiLauncherToggle.checked === true));
      runtime.searchAiLauncherToggle.dataset.bound = 'true';
    }
    const settingsEditModeBtn = document.getElementById('settings-edit-mode-btn');
    const hideFloatingEditToggle = document.getElementById('hide-floating-edit-toggle');
    if (settingsEditModeBtn instanceof HTMLButtonElement && settingsEditModeBtn.dataset.bound !== 'true') {
      settingsEditModeBtn.addEventListener('click', () => {
        runtime.OneButtonEditor.setEditMode(!runtime.OneButtonEditor.isEditMode);
        closeSettings();
      });
      settingsEditModeBtn.dataset.bound = 'true';
    }
    if (hideFloatingEditToggle instanceof HTMLInputElement && hideFloatingEditToggle.dataset.bound !== 'true') {
      hideFloatingEditToggle.addEventListener('change', () => runtime.updateSetting('hideFloatingEditButton', hideFloatingEditToggle.checked));
      hideFloatingEditToggle.dataset.bound = 'true';
    }
    runtime.OneButtonEditor.syncSettingsEditControls();
    setupBookmarks(runtime,closeSettings);
    document.getElementById('import-settings-btn').onclick=()=>runtime.importSettingsInput.click();
    runtime.importSettingsInput.addEventListener('change', runtime.importSettings);

    // Inject Cloud Sync UI
    if (runtime.exportSettingsBtn && runtime.exportSettingsBtn.parentNode) {
      const cloudSection = document.createElement('div');
      cloudSection.style.cssText = 'margin-bottom: 15px; background: rgba(255,255,255,0.04); padding: 20px; border-radius: 16px; border: 1px solid rgba(255,255,255,0.06); display: flex; flex-direction: column; gap: 15px;';
      cloudSection.innerHTML = `
        <div style="display:flex; justify-content:space-between; align-items:center;">
          <div style="display:flex; align-items:center; gap:12px;">
            <div style="width: 42px; height: 42px; border-radius: 12px; background: rgba(66, 133, 244, 0.1); display: flex; align-items: center; justify-content: center; color: #4285f4; border: 1px solid rgba(66, 133, 244, 0.2);">
                <img src="./assets/google-icon.svg" width="24" height="24" loading="lazy" alt="">
            </div>
            <div>
                <div style="font-weight:600; font-size: 1rem; color: #fff;">Google Drive</div>
                <div id="cloud-status-text" role="status" style="font-size: 0.8rem; opacity: 0.6;">Optional online backup and calendar</div>
            </div>
          </div>
        </div>

        <div id="cloud-user-card" style="display:none; background: rgba(255,255,255,0.05); padding: 12px; border-radius: 12px; align-items: center; gap: 12px; border: 1px solid rgba(255,255,255,0.05);">
            <!-- Injected via JS -->
        </div>

        <div class="preference-list">
          <label id="cloud-session-choice" hidden><span>Stay signed in for 30 days<small>Only on this browser. You can sign out at any time.</small></span>
            <input type="checkbox" id="cloud-remember" checked>
          </label>
          <label><span>Automatic Drive sync<small id="cloud-auto-state" role="status">Save changes and restore them on your other devices when signed in.</small><small id="cloud-ai-state" role="status">Includes remembered keys and custom AI connections.</small></span>
            <input type="checkbox" id="cloud-auto" checked>
          </label>
          <label><span>Google Calendar<small>Show read-only events in Calendar and Agenda.</small></span>
            <input type="checkbox" id="cloud-calendar-enabled" disabled>
          </label>
        </div>
        <div id="cloud-permissions" hidden>
          <div><span><i class="uil uil-cloud"></i> Drive backup</span><span data-access="drive"></span></div>
          <div><span><i class="uil uil-calendar-alt"></i> Calendar</span><span data-access="calendar"></span></div>
          <button type="button" class="settings-btn" id="cloud-grant-btn" hidden>Review Google permissions</button>
        </div>
        <div class="cloud-manual-actions">
          <button id="cloud-upload-btn" class="settings-btn cloud-action-btn" type="button" style="display:none;">
            <i class="uil uil-cloud-upload" aria-hidden="true"></i>
            <span><strong>Upload</strong><small>Send this dashboard to Drive</small></span>
          </button>
          <button id="cloud-sync-btn" class="settings-btn cloud-action-btn" type="button" style="display:none;">
            <i class="uil uil-cloud-download" aria-hidden="true"></i>
            <span><strong>Sync</strong><small>Download the dashboard from Drive</small></span>
          </button>
        </div>
        <div id="cloud-upload-progress" class="cloud-upload-progress" data-state="idle" hidden role="status" aria-live="polite">
          <div class="cloud-upload-progress-track"><span></span></div>
          <span class="cloud-upload-progress-label"></span>
        </div>

        <small style="display:block;line-height:1.45;margin-bottom:10px">Signing in or switching accounts restores the latest Drive dashboard over this device’s layout. Export local changes first if you want to keep them.</small>
        <button id="cloud-auth-btn" type="button" style="width:100%; padding:12px; background: #fff; color: #1f1f1f; border: none; border-radius: 999px; font-weight:600; cursor:pointer; display:none; align-items:center; justify-content:center; gap:10px; transition: background .2s; font-size: .97rem;">
            <img src="./assets/google-icon.svg" alt="" width="18" height="18">
            <span>Sign in with Google</span>
        </button>
        <button type="button" id="cloud-extend-btn" class="settings-btn" hidden>Stay signed in for 30 days</button>
        <button type="button" id="cloud-switch-btn" class="settings-btn" hidden>Switch Google account</button>
        <button type="button" id="cloud-forget-btn" class="settings-btn" hidden>Forget this account on this device</button>
        <style>
            .uil-sync.spinning { animation: spin 1s linear infinite; }
            @keyframes spin { 100% { transform: rotate(360deg); } }
        </style>
      `;
      runtime.exportSettingsBtn.parentNode.before(cloudSection);
      runtime.CloudManager.statusEl = document.getElementById('cloud-status-text');
      runtime.CloudManager.userCardEl = document.getElementById('cloud-user-card');
      runtime.CloudManager.btnEl = document.getElementById('cloud-auth-btn');
      runtime.CloudManager.syncBtnEl = document.getElementById('cloud-sync-btn');
      runtime.CloudManager.uploadBtnEl = document.getElementById('cloud-upload-btn');
      runtime.CloudManager.uploadProgressEl = document.getElementById('cloud-upload-progress');

      runtime.CloudManager.forgetBtn = document.getElementById('cloud-forget-btn');
      runtime.CloudManager.rememberToggle=document.getElementById('cloud-remember');
      runtime.CloudManager.extendBtn=document.getElementById('cloud-extend-btn');
      runtime.CloudManager.extendBtn.onclick=()=>{
        runtime.CloudManager.rememberToggle.checked=true;
        runtime.CloudManager.handleAuthClick('extend');
      };
      if (runtime.CloudManager.lastAIStatus) runtime.CloudManager.aiStatus(runtime.CloudManager.lastAIStatus);
      const auto=document.getElementById('cloud-auto');
      auto.checked=localStorage.getItem('google_auto_sync')!=='off';
      auto.onchange=()=>runtime.CloudManager.ensureLoaded().then(manager=>manager.setAutoSync(auto.checked));
      runtime.CloudManager.calendarToggle=document.getElementById('cloud-calendar-enabled');
      runtime.CloudManager.calendarToggle.onchange=event=>runtime.CloudManager.setCalendarEnabled(event.target.checked);
      runtime.CloudManager.permissionsEl=document.getElementById('cloud-permissions');
      runtime.CloudManager.grantBtn=document.getElementById('cloud-grant-btn');
      runtime.CloudManager.switchBtn=document.getElementById('cloud-switch-btn');
      runtime.CloudManager.grantBtn.onclick=()=>runtime.CloudManager.handleAuthClick('grant');
      runtime.CloudManager.switchBtn.onclick=()=>runtime.CloudManager.handleAuthClick('switch');
      runtime.CloudManager.forgetBtn.onclick = () => runtime.CloudManager.signOut();
      runtime.CloudManager.btnEl.addEventListener('click', () => runtime.CloudManager.handleAuthClick());
      if (runtime.CloudManager.syncBtnEl) {
        runtime.CloudManager.syncBtnEl.addEventListener('click', () => runtime.CloudManager.downloadNow());
      }
      if (runtime.CloudManager.uploadBtnEl) {
        runtime.CloudManager.uploadBtnEl.addEventListener('click', () => runtime.CloudManager.uploadNow());
      }

      // Add hover effect
      runtime.CloudManager.btnEl.addEventListener('mouseenter', () => {
        runtime.CloudManager.btnEl.style.filter = 'brightness(1.2)';
      });
      runtime.CloudManager.btnEl.addEventListener('mouseleave', () => {
        runtime.CloudManager.btnEl.style.filter = 'none';
      });
    }

    const preferenceFields = {
      'icon-label-visibility-select':'iconLabelVisibility', 'icon-label-size-slider':'iconLabelSize',
      'icon-label-bubble-toggle':'iconLabelBubble', 'icon-label-color-input':'iconLabelColor',
      'panel-style':'panelStyle', 'profile-display':'profileDisplay', 'compact-dock':'compactDock', 'clock-color-toggle':'clockColor', 'hide-footer-toggle':'hideFooter', 'grid-size-select':'gridSize',
      'web-suggestions':'webSuggestions', 'reduce-motion':'reduceMotion', 'brand-tiles':'brandTiles', 'open-new-tab':'openNewTab',
    };
    for (const [id,key] of Object.entries(preferenceFields)) {
      const input = document.getElementById(id);
      if (input.type === 'checkbox') input.checked = runtime.currentSettings[key] === true;
      else input.value = String(runtime.currentSettings[key]);
      input.addEventListener(['range','color'].includes(input.type) ? 'input' : 'change', () => {
        const value = input.type === 'checkbox' ? input.checked : input.value;
        runtime.updateSetting(key, ['gridSize','homeAppRows'].includes(key) ? Number(value) : value);
      });
    }
    for (const format of ['12','24']) {
      document.getElementById('tf-' + format).onclick = () => runtime.updateSetting('timeFormat',format);
    }
    runtime.applySetting('timeFormat',runtime.currentSettings.timeFormat);

    // Custom Background Playlist Events
    if (runtime.addBgUrlBtn) {
        runtime.addBgUrlBtn.addEventListener('click', () => {
            const url = runtime.newBgUrlInput.value.trim();
            const input = runtime.newBgUrlInput;
            let valid = false;
            try {
              const parsed = new URL(url);
              valid = /^https?:$/.test(parsed.protocol) && !parsed.username && !parsed.password;
            } catch {}
            input.setCustomValidity(valid ? '' : 'Enter a complete HTTP or HTTPS picture URL.');
            input.oninput = () => input.setCustomValidity('');
            if (!input.reportValidity()) return;
            if (runtime.addCustomBackground(url)) input.value = '';
        });
        runtime.newBgUrlInput?.addEventListener('keydown', (event) => {
            if (event.key === 'Enter') runtime.addBgUrlBtn.click();
        });
    }
    if (runtime.uploadBgBtn && runtime.bgFileInput) {
        runtime.uploadBgBtn.addEventListener('click', () => runtime.bgFileInput.click());
        runtime.bgFileInput.addEventListener('change', async (e) => {
            const files = Array.from(e.target.files);
            runtime.bgFileInput.value = '';
            runtime.uploadBgBtn.disabled = true;
            for (const file of files) {
                try {
                    const background = await runtime.prepareBackgroundUpload(file);
                    runtime.addCustomBackground(background);
                } catch (error) {
                    console.error('Failed to prepare background image:', error);
                    notify('Could not open that image. Try a different PNG, JPEG or WebP file.');
                }
            }
            runtime.uploadBgBtn.disabled = false;
        });
    }

    for (const button of runtime.bgModeButtons) {
      button.onclick = () => {
        const mode = button.dataset.bgMode;
        const pictures = runtime.currentSettings.customBackgrounds;
        if (mode === 'cycle' && !pictures.length) return;
        const selected = runtime.currentSettings.background;
        const background = pictures.includes(selected) ? selected : pictures[0] || runtime.DEFAULTS.BACKGROUND_IMAGES[0];
        runtime.updateSettingsBatch({bgMode:mode,background});
      };
    }
    runtime.bgIntervalSelect.onchange = e => runtime.updateSetting('bgInterval',e.target.value);
    runtime.renderCustomBackgrounds();

    // Re-apply settings to ensure visual state matches current configuration
    runtime.applySetting('brandColor', runtime.currentSettings.brandColor);
    if (runtime.currentSettings.bgMode !== 'cycle') runtime.applySetting('background', runtime.currentSettings.background);
    runtime.applySetting('clockColor', runtime.currentSettings.clockColor);
    runtime.applySetting('centerApps', runtime.currentSettings.centerApps);
    runtime.applySetting('gridColumns', runtime.currentSettings.gridColumns);
    runtime.applySetting('gridSize', runtime.currentSettings.gridSize);

    runtime.applySetting('iconLabelVisibility', runtime.currentSettings.iconLabelVisibility);
    runtime.applySetting('iconLabelBubble', runtime.currentSettings.iconLabelBubble);
    runtime.applySetting('iconLabelColor', runtime.currentSettings.iconLabelColor);
    runtime.applySetting('iconLabelSize', runtime.currentSettings.iconLabelSize);

    setupModels(runtime);
    initSettingsNavUI();
    runtime.renderCustomBackgrounds();
    if (runtime.bgModeSelect) runtime.bgModeSelect.value = runtime.currentSettings.bgMode || 'static';
    if (runtime.bgIntervalSelect) runtime.bgIntervalSelect.value = runtime.currentSettings.bgInterval || 'refresh';

    return openSettings;
  }

  function initSettingsNavUI() {
    const nav = runtime.settingsNav;
    const input = runtime.settingsSearchInput;
    const pane = runtime.settingsPanel.querySelector('.settings-sections');
    const items = [...nav.querySelectorAll('[data-settings-target]')];
    const lookup=id=>items.find(item=>item.dataset.settingsTarget==='settings-'+id+'-section');
    const sections=new Map(items.map(item=>[item,document.getElementById(item.dataset.settingsTarget)]));
    const groups=[
      ['background','background-playlist','accent'],['interface','pages','designs'],
      ['apps'],['search'],['ai'],['server'],['backup'],['help']
    ].map(keys=>keys.map(lookup));
    const tabs=document.createElement('div');
    tabs.className='settings-subnav';
    tabs.setAttribute('role','group');
    tabs.setAttribute('aria-label','Related settings');
    const roots=groups.map(([item,...others])=>{
      if (others.length) {
        const start=document.createElement('button');
        start.type='button';
        start.textContent=item===lookup('background')?'Gallery':'Display';
        start.onclick=()=>item.click();
        tabs.append(start,...others);
        item.relatedTab=start;
        for (const child of others) child.className='settings-child';
      }
      return item;
    });
    nav.replaceChildren(...roots);
    pane.prepend(tabs);
    let selected=roots[0];
    function show(query = '') {
      const q = query.trim().toLowerCase();
      const matches=new Set(items.filter(item=>!q ||
        (item.textContent+' '+sections.get(item).textContent+' '+(item.dataset.keywords||'')).toLowerCase().includes(q)));
      const activeGroup=groups.find(group=>group.includes(selected));
      tabs.hidden=!!q || activeGroup.length===1;
      for (const group of groups) {
        const current=!q && group===activeGroup;
        const root=group[0];
        const found=group.find(item=>matches.has(item));
        root.hidden=!found;
        root.classList.toggle('is-active',current);
        if (current) root.setAttribute('aria-current','page');
        else root.removeAttribute('aria-current');
        if (root.relatedTab) {
          for (const item of group) {
            const tab=item.relatedTab || item;
            tab.hidden=!current;
            tab.setAttribute('aria-pressed',String(item===selected));
          }
        }
      }
      for (const [item,section] of sections) {
        section.hidden=q ? !matches.has(item) : item!==selected;
        section.setAttribute('aria-label',item.textContent.trim());
        if (section.hidden) continue;
        if (item===lookup('server')) runtime.OneButtonEditor.server?.show();
        if (item===lookup('backup') && section.dataset.connected==='true') {
          runtime.CloudManager.checkRemember();
        } else if (item===lookup('backup') && !section.dataset.connected) {
          section.dataset.connected='pending';
          runtime.CloudManager.ensureLoaded().then(manager => {
            manager.init();
            manager.checkRemember();
            section.dataset.connected='true';
          }).catch(() => {
            delete section.dataset.connected;
            document.getElementById('cloud-status-text').textContent = 'Account unavailable. Reopen this section to retry.';
          });
        }
      }
      runtime.settingsSearchEmpty.hidden=!q || matches.size>0;
      input.closest('.settings-search').dataset.hasQuery=q?'true':'false';
      pane.scrollTop=0;
      if (!q) revealSelected();
    }
    for (const item of items) item.onclick = () => {
      const group=groups.find(g=>g[0]===item);
      selected=input.value && group ? group.find(entry=>!sections.get(entry).hidden)||item : item;
      input.value = '';
      show();
    };
    nav.onkeydown=e=>{
      const visible=roots.filter(b=>!b.hidden);
      const i=visible.indexOf(e.target);
      if (i<0 || !visible.length) return;
      const delta=['ArrowDown','ArrowRight'].includes(e.key)?1:['ArrowUp','ArrowLeft'].includes(e.key)?-1:0;
      if (!delta) return;
      e.preventDefault();
      visible[(i+delta+visible.length)%visible.length].focus();
    };
    const revealSelected=()=>{
      const parent=groups.find(g=>g.includes(selected))[0];
      if (nav.clientWidth<nav.scrollWidth && !input.value) nav.scrollLeft=parent.offsetLeft-nav.offsetLeft-(nav.clientWidth-parent.clientWidth)/2;
      if (nav.clientHeight<nav.scrollHeight && !input.value) {
        const a=parent.getBoundingClientRect(), b=nav.getBoundingClientRect();
        if (a.top<b.top || a.bottom>b.bottom) nav.scrollTop+=a.top-b.top-10;
      }
    };
    new ResizeObserver(revealSelected).observe(nav);
    input.oninput = () => show(input.value);
    runtime.settingsSearchApplyQuery = show;
    runtime.settingsSearchClearQuery = ({focus=true} = {}) => {
      input.value = '';
      show();
      if (focus) input.focus();
    };
    runtime.settingsSearchClearBtn.onclick = () => runtime.settingsSearchClearQuery();
    show();
  }

  function getDesignModeBadge(design) {
    const workspace=design.data?.workspace;
    if (workspace?.pages?.length>1) return {text:workspace.pages.length+' pages',className:'design-badge--advanced'};
    return {text:workspace?.views?.home?.simple?'Simple apps':'Grid',className:'design-badge--advanced'};
  }

  function buildDesignPreviewDataUrl(design) {
    const wallpaper = design.data?.settings?.background;
    const builtIn = runtime.DEFAULTS.BACKGROUND_IMAGES.slice(0,3);
    if (builtIn.includes(wallpaper)) return wallpaper;
    if (/^data:image\/(png|jpeg|webp);base64,/i.test(wallpaper)) return wallpaper;
    // Never fetch arbitrary websites just to draw a preview of an imported design.
    const color = String(design.data?.settings?.brandColor || '');
    const accent = /^#[a-f0-9]{6}$/i.test(color) ? color : '#b7d8ff';
    const svg = '<svg viewBox="0 0 160 90" xmlns="http://www.w3.org/2000/svg"><rect width="160" height="90" fill="#141d34"/><path d="M0 52 Q70 47 160 0 V90 H0Z" fill="'+accent+'" opacity=".36"/><g fill="white"><rect x="12" y="12" width="36" height="8" rx="4"/><rect x="12" y="28" width="68" height="6" rx="3" opacity=".6"/><path d="M12 50 h40 v22 H12z M60 50h40v22H60z M108 50h40v22H108z" opacity=".85"/></g></svg>';
    return 'data:image/svg+xml,'+encodeURIComponent(svg);
  }

  const contentFields = {
    ...toolContent,
    notes:['notes','activeNoteId','text','html'],todo:['items'],
    image:['imageUrl','imageUrls','description'], text:['text'],
    ai:['chatHistory','conversations','activeConversationId'],
    timer:['running','elapsedMs','startedAt'],
    countdown:['running','endsAt','remainingMs','ringing','ringStartedAt'],
    alarm:['time','enabled','ringing','ringStartedAt','lastFiredKey'],
    calculator:['expression','result']
  };
  function widgetStyle(id,prefs) {
    const keys = contentFields[runtime.OneButtonEditor.getUtilityWidgetTypeFromId(id)] || [];
    return Object.fromEntries(Object.entries(prefs || {}).filter(([key])=>!keys.includes(key)));
  }
  function shareableDesign(design) {
    const data = {...design.data};
    data.settings = {...data.settings};
    for (const key of ['calendarEvents','customBackgrounds','webSuggestions','webSuggestionsChosen','geminiApiKey','openaiApiKey']) delete data.settings[key];
    if (data.widgetSettings) {
      data.widgetSettings = Object.fromEntries(Object.entries(data.widgetSettings).map(([id,prefs])=>[id,widgetStyle(id,prefs)]));
    }
    if (design.includes?.widgets===false) {
      delete data.widgetLayout;
      delete data.widgetSettings;
      delete data.workspace;
    }
    if (data.workspace) data.workspace=structuredClone({...data.workspace,layouts:[]});
    if (design.includes?.links===false) {
      // Shortcut IDs may themselves contain parts of a URL. A theme without
      // links must not contain those IDs, even in per-device position maps.
      delete data.apps;delete data.sites;
      const widgets=map=>Object.fromEntries(Object.entries(map||{}).filter(([id])=>id.startsWith('widget-')));
      if (data.widgetLayout) data.widgetLayout=widgets(data.widgetLayout);
      if (data.widgetSettings) data.widgetSettings=widgets(data.widgetSettings);
      if (data.workspace) {
        data.workspace.assigned=widgets(data.workspace.assigned);
        for (const view of Object.values(data.workspace.views)) {
          for (const key of [...slices,'legacy']) if (view[key]) view[key]=widgets(view[key]);
        }
      }
    }
    // Generated previews can be reconstructed from the style. Avoid duplicating images.
    return {...design,data,preview:''};
  }
  function withCurrentContent(design,settings,layout) {
    const next = {...design.data?.widgetSettings};
    const positions = {...design.data?.widgetLayout};
    for (const [id,current] of Object.entries(settings)) {
      const fields = contentFields[runtime.OneButtonEditor.getUtilityWidgetTypeFromId(id)];
      if (!fields || !current || typeof current!=='object') continue;
      const data = Object.fromEntries(fields.filter(key=>Object.hasOwn(current,key)).map(key=>[key,current[key]]));
      next[id] = {...(next[id] || widgetStyle(id,current)),...data};
      const active = current.enabled || current.running || current.ringing || current.elapsedMs || current.expression
        || (Array.isArray(current.notes) && current.notes.some(n=>n?.text || n?.html || n?.titleMode==='custom')) || current.text || current.html
        || current.imageUrl || current.imageUrls || current.items?.length || current.chatHistory?.length || (Array.isArray(current.conversations) && current.conversations.some(c=>c?.messages?.length));
      // Keep a card reachable when it was added after the design was created.
      if (layout[id] && (active||Object.keys(data).length>0)) {
        positions[id]??=layout[id];
        if (!current.removed) delete next[id].removed;
      }
    }
    return {widgetSettings:next, widgetLayout:positions};
  }

  function mergePages(design,current,items,links) {
    if (!design || !validWorkspace(design)) return current;
    const target=structuredClone(design);
    // Page layouts are a separate library. Changing the look should never
    // remove, export or silently overwrite a layout that was saved later.
    target.layouts=current.layouts;
    const extra=new Set();
    for (const id of items) {
      if (links.has(id)) continue;
      const prior=current.assigned[id]||'home';
      if (prior!=='home') {
        extra.add(prior);
        target.assigned[id]=prior;
      }
      const from=current.views[prior];
      const into=target.views[prior]??={mode:'grid',preset:'blank'};
      for (const key of [...slices,'legacy']) {
        if (from?.[key]?.[id]) (into[key]??={})[id]=structuredClone(from[key][id]);
      }
    }
    for (const page of current.pages) {
      if (extra.has(page.id)&&!target.pages.some(next=>next.id===page.id)) target.pages.push(page);
    }
    if (target.pages.length>1) for (const view of Object.values(target.views)) view.mode='grid';
    return target;
  }

  function buildDesignSnapshot({ includeLinks = true, includeWidgets = true } = {}) {
    const nowIso = new Date().toISOString();
    const settingsSnapshot = { ...runtime.currentSettings };
    if (!includeWidgets) { delete settingsSnapshot.homeLayout; delete settingsSnapshot.savedFreeform; }
    // Never store sensitive keys or large libraries inside a design snapshot.
    delete settingsSnapshot.geminiApiKey;
    delete settingsSnapshot.calendarEvents;
    delete settingsSnapshot.customBackgrounds;

    const data = {
      settings: settingsSnapshot,
    };

    if (includeLinks) {
      data.apps = Array.isArray(runtime.APPS) ? runtime.APPS.map((app) => ({ ...app })) : [];
      data.sites = Array.isArray(runtime.SITES) ? runtime.SITES.map((site) => ({ ...site })) : [];
    }

    if (includeWidgets) {
      data.widgetSettings = runtime.OneButtonEditor?.widgetSettingsById ? JSON.parse(JSON.stringify(runtime.OneButtonEditor.widgetSettingsById)) : {};
      data.widgetLayout = runtime.OneButtonEditor?.layoutById ? JSON.parse(JSON.stringify(runtime.OneButtonEditor.layoutById)) : {};
      data.responsiveLayout = localStorage.getItem('dashboard_classic_responsive_layout') === '1';
      const workspace=runtime.OneButtonEditor.launcher.workspace;
      data.workspace=structuredClone({...workspace.data,layouts:[]});
      data.workspace.views[workspace.page].mode=workspace.mode();
      data.widgetLayoutMeta = runtime.OneButtonEditor
        ? { stridePx: Number(runtime.OneButtonEditor.snapStridePx) || 0, gapPx: Number(runtime.OneButtonEditor.snapGapPx) || 0 }
        : { stridePx: 0, gapPx: 0 };
    }

    return {
      id: `design-${Date.now().toString(16)}-${Math.random().toString(16).slice(2, 8)}`,
      name: '',
      createdAt: nowIso,
      updatedAt: nowIso,
      includes: { links: !!includeLinks, widgets: !!includeWidgets },
      data,
      preview: '',
    };
  }

  function renderDesignsUI() {
    if (!(runtime.designsListEl instanceof HTMLElement)) return;

    const designs = runtime.loadDashboardDesigns()
      .slice()
      .sort((a, b) => String(b.updatedAt || '').localeCompare(String(a.updatedAt || '')));

    if (designs.length === 0) {
      runtime.designsListEl.innerHTML = `<div class="design-empty">No designs yet. Save your current dashboard as a design above.</div>`;
      return;
    }

    const formatUpdated = (iso) => {
      const d = iso ? new Date(iso) : null;
      if (!(d instanceof Date) || Number.isNaN(d.getTime())) return 'Saved';
      return `Saved ${d.toLocaleString()}`;
    };

    runtime.designsListEl.innerHTML = '';
    designs.forEach((design) => {
      const row = document.createElement('div');
      row.className = 'design-item';
      row.dataset.designId = design.id;

      const left = document.createElement('div');
      left.className = 'design-item-left';
      const badge = getDesignModeBadge(design);
      const includesLinks = design?.includes?.links !== false;
      const includesWidgets = design?.includes?.widgets !== false;
      const includesLabel = [
        includesLinks ? 'Links' : null,
        includesWidgets ? 'Widgets' : null,
      ].filter(Boolean).join(' + ') || 'Settings only';
      const previewUrl = String(design.preview || '').startsWith('data:image/') ? design.preview : buildDesignPreviewDataUrl(design);
      left.innerHTML = `
        <div class="design-preview" aria-hidden="true">
          <img src="${runtime.escapeHtml(previewUrl)}" alt="">
        </div>
        <div class="design-item-text">
          <div class="design-item-top">
            <div class="design-item-name">${runtime.escapeHtml(design.name || 'Untitled')}</div>
            <span class="design-badge ${badge.className}">${badge.text}</span>
          </div>
          <div class="design-item-meta">${formatUpdated(design.updatedAt)} • ${includesLabel}</div>
        </div>
      `;

      const actions = document.createElement('div');
      actions.className = 'design-item-actions';

      const applyBtn = document.createElement('button');
      applyBtn.type = 'button';
      applyBtn.className = 'settings-btn';
      applyBtn.innerHTML = '<i class="uil uil-check"></i> Apply';

      const renameBtn = document.createElement('button');
      renameBtn.type = 'button';
      renameBtn.className = 'settings-btn';
      renameBtn.innerHTML = '<i class="uil uil-edit"></i>';
      renameBtn.title = 'Rename';

      const deleteBtn = document.createElement('button');
      deleteBtn.type = 'button';
      deleteBtn.className = 'settings-btn danger-btn';
      deleteBtn.innerHTML = '<i class="uil uil-trash-alt"></i>';
      deleteBtn.title = 'Delete';

      actions.appendChild(applyBtn);
      actions.appendChild(renameBtn);
      actions.appendChild(deleteBtn);

      row.appendChild(left);
      row.appendChild(actions);
      runtime.designsListEl.appendChild(row);

      applyBtn.addEventListener('click', async () => {
        const sourceMode = runtime.normalizeDashboardMode(design?.data?.settings?.dashboardMode || 'widgets');
        const nextMode = 'widgets';
        if (runtime.dashboardStore.unsaved) return notify('Save pending edits before applying a design.');
        const includesLinks = design?.includes?.links !== false;
        const includesWidgets = design?.includes?.widgets !== false;

        const confirmParts = [
          `Apply design "${design.name}"?`,
          includesLinks ? 'Dashboard shortcuts will be replaced.' : null,
          includesWidgets && sourceMode === 'widgets' ? 'Widget settings and layout will be replaced.' : null,
          sourceMode === 'classic' ? 'This older Classic design will be converted into editable widgets.' : null,
        ].filter(Boolean);
        const title = confirmParts.shift();
        confirmParts.push('Your notes, tasks, events, photos and conversations stay in place.');
        if (!await confirmAction(title,confirmParts.join(' '),'Apply design')) return;

        const globalExisting = runtime.loadStoredSettings(runtime.STORAGE_KEYS.GLOBAL_SETTINGS);
        const classicExistingSettings = runtime.loadStoredSettings(runtime.STORAGE_KEYS.MODE_SETTINGS.classic);
        const widgetsExistingSettings = runtime.loadStoredSettings(runtime.STORAGE_KEYS.MODE_SETTINGS.widgets);
        const classicExistingApps = runtime.safeParseJson(localStorage.getItem(runtime.STORAGE_KEYS.MODE_APPS.classic) || 'null', []);
        const classicExistingSites = runtime.safeParseJson(localStorage.getItem(runtime.STORAGE_KEYS.MODE_SITES.classic) || 'null', []);
        const widgetsExistingApps = runtime.safeParseJson(localStorage.getItem(runtime.STORAGE_KEYS.MODE_APPS.widgets) || 'null', []);
        const widgetsExistingSites = runtime.safeParseJson(localStorage.getItem(runtime.STORAGE_KEYS.MODE_SITES.widgets) || 'null', []);
        const existingWidgetSettings = runtime.safeParseJson(localStorage.getItem(runtime.ONE_BUTTON_WIDGET_SETTINGS_KEY) || 'null', {});
        const existingWidgetLayout = runtime.safeParseJson(localStorage.getItem(runtime.ONE_BUTTON_LAYOUT_KEY) || 'null', {});

        const appearance=shareableDesign(design);
        const designSettings = appearance.data.settings;
        if (!includesWidgets) { delete designSettings.homeLayout; delete designSettings.savedFreeform; }
        const globalNext = { ...globalExisting };
        const designModeSettings = {};
        Object.entries(designSettings).forEach(([key, value]) => {
          if (runtime.GLOBAL_SETTING_KEYS.has(key)) globalNext[key] = value;
          else designModeSettings[key] = value;
        });
        globalNext.dashboardMode = nextMode;

        const modesNext = {
          classic: {
            settings: classicExistingSettings,
            apps: classicExistingApps,
            sites: classicExistingSites,
          },
          widgets: {
            settings: widgetsExistingSettings,
            apps: widgetsExistingApps,
            sites: widgetsExistingSites,
            widgetSettings: existingWidgetSettings,
            widgetLayout: existingWidgetLayout,
            responsiveLayout: localStorage.getItem('dashboard_classic_responsive_layout') === '1',
          },
        };

        modesNext.widgets.settings = { ...widgetsExistingSettings, ...designModeSettings };
        if (includesLinks) {
          const designApps = Array.isArray(design?.data?.apps) ? design.data.apps : [];
          const designSites = Array.isArray(design?.data?.sites) ? design.data.sites : [];
          modesNext.widgets.apps = runtime.convertSitesToWidgetApps(designApps, designSites);
          modesNext.widgets.sites = designSites;
        }
        if (includesWidgets && sourceMode === 'widgets') {
            Object.assign(modesNext.widgets,withCurrentContent(appearance,existingWidgetSettings,existingWidgetLayout));
            modesNext.widgets.responsiveLayout = design.data.responsiveLayout === true;
        } else if (sourceMode === 'classic') {
          Object.assign(modesNext.widgets,withCurrentContent(appearance,existingWidgetSettings,existingWidgetLayout));
          modesNext.widgets.responsiveLayout = true;
          modesNext.widgets.settings.homeLayout = 'auto';
          modesNext.widgets.settings.savedFreeform = false;
        }

        const current=runtime.OneButtonEditor.launcher.workspace.data;
        const retained=new Set(Object.keys(modesNext.widgets.widgetLayout||{}));
        const designed=new Set(Object.keys(appearance.data.widgetLayout||{}));
        if (!includesLinks) {
          for (const app of widgetsExistingApps) {
            retained.add(app.id);
            if (existingWidgetLayout[app.id]) modesNext.widgets.widgetLayout[app.id]=existingWidgetLayout[app.id];
            if (existingWidgetSettings[app.id]) modesNext.widgets.widgetSettings[app.id]=existingWidgetSettings[app.id];
          }
        }
        const workspace=mergePages(appearance.data.workspace,current,retained,designed);
        try {
          runtime.applySettingsData({ version: 2, globalSettings: globalNext, modes: modesNext,workspace });
        } catch { notify('Unable to apply this design. Current dashboard kept.'); }
      });

      renameBtn.addEventListener('click', () => {
        editText('Rename design',String(design.name || ''),trimmed=>{
        const list = runtime.loadDashboardDesigns();
        const idx = list.findIndex((d) => d.id === design.id);
        if (idx < 0) return;
        list[idx] = { ...list[idx], name: trimmed, updatedAt: new Date().toISOString() };
        if (!runtime.saveDashboardDesigns(list).ok) return notify('Could not rename this design.');
        renderDesignsUI();
        });
      });

      deleteBtn.addEventListener('click', async () => {
        if (!await confirmAction('Delete design?', 'This removes “'+design.name+'” from saved designs. Your dashboard stays as it is.', 'Delete',{danger:true})) return;
        const list = runtime.loadDashboardDesigns().filter((d) => d.id !== design.id);
        runtime.saveDashboardDesigns(list);
        renderDesignsUI();
      });
    });
  }

  function downloadJson(filename, payload) {
    const dataStr = URL.createObjectURL(new Blob([JSON.stringify(payload,runtime.portableSetting,2)],{type:'application/json'}));
    setTimeout(()=>URL.revokeObjectURL(dataStr),30000);
    const downloadAnchorNode = document.createElement('a');
    downloadAnchorNode.setAttribute("href", dataStr);
    downloadAnchorNode.setAttribute("download", filename);
    document.body.appendChild(downloadAnchorNode);
    downloadAnchorNode.click();
    downloadAnchorNode.remove();
  }

  function exportDesignsOnly(designs) {
    const list = Array.isArray(designs) ? designs : runtime.loadDashboardDesigns();
    const payload = {
      version: 1,
      designs: runtime.sanitizeDashboardDesignList(list).map(shareableDesign),
      timestamp: Date.now(),
    };
    downloadJson("dashboard_designs.json", payload);
  }

  function ensureDesignExportModal() {
    if (document.getElementById('design-export-modal')) return;

    const modal = document.createElement('dialog');
    modal.id = 'design-export-modal';
    modal.setAttribute('aria-label','Export designs');

    modal.innerHTML = `
      <div style="width:min(760px, 94vw); max-height:min(78vh, 640px); border-radius:18px; border:1px solid rgba(255,255,255,0.12); background:rgba(20,20,20,0.92); box-shadow:0 30px 90px rgba(0,0,0,0.55); overflow:hidden; display:flex; flex-direction:column;">
        <div style="display:flex; align-items:center; justify-content:space-between; gap:12px; padding:16px 16px 12px; border-bottom:1px solid rgba(255,255,255,0.08);">
          <div style="min-width:0;">
            <div style="font-weight:800; font-size:1.05rem; letter-spacing:0.2px; color:#fff;">Export Designs</div>
            <div style="opacity:0.7; font-size:0.85rem; margin-top:4px; color:#fff;">Choose which designs to export.</div>
          </div>
          <button type="button" id="design-export-close" class="settings-icon-btn" aria-label="Close export dialog"><i class="uil uil-times"></i></button>
        </div>

        <div style="padding:14px 16px; display:flex; gap:10px; flex-wrap:wrap; align-items:center; justify-content:space-between; border-bottom:1px solid rgba(255,255,255,0.08);">
          <div style="display:flex; gap:10px; flex-wrap:wrap; align-items:center;">
            <button type="button" id="design-export-select-all" class="settings-btn" style="margin:0; padding:10px 12px; height:auto;"><i class="uil uil-check-square" aria-hidden="true"></i> Select all</button>
            <button type="button" id="design-export-select-none" class="settings-btn" style="margin:0; padding:10px 12px; height:auto;"><i class="uil uil-square" aria-hidden="true"></i> Select none</button>
          </div>
          <div style="opacity:0.7; font-size:0.85rem; color:#fff;"><span id="design-export-count">0</span> selected</div>
        </div>

        <div id="design-export-list" style="padding:12px 16px; overflow:auto; display:grid; gap:10px;"></div>

        <div style="padding:14px 16px; display:flex; gap:10px; justify-content:flex-end; border-top:1px solid rgba(255,255,255,0.08);">
          <button type="button" id="design-export-cancel" class="settings-btn">Cancel</button>
          <button type="button" id="design-export-go" class="settings-btn"><i class="uil uil-export" aria-hidden="true"></i> Export selected</button>
        </div>
      </div>
    `;

    document.body.appendChild(modal);
  }

  function openDesignExportModal() {
    ensureDesignExportModal();
    const modal = document.getElementById('design-export-modal');
    if (!(modal instanceof HTMLElement)) return;

    const listEl = modal.querySelector('#design-export-list');
    const countEl = modal.querySelector('#design-export-count');
    if (!(listEl instanceof HTMLElement) || !(countEl instanceof HTMLElement)) return;

    const designs = runtime.loadDashboardDesigns()
      .slice()
      .sort((a, b) => String(b.updatedAt || '').localeCompare(String(a.updatedAt || '')));

    listEl.innerHTML = '';
    if (designs.length === 0) {
      listEl.innerHTML = '<div style="padding:10px 12px; border-radius:12px; border:1px dashed rgba(255,255,255,0.18); color:rgba(255,255,255,0.70); background:rgba(255,255,255,0.04);">No designs to export yet.</div>';
    } else {
      designs.forEach((design) => {
        const row = document.createElement('label');
        row.style.cssText = 'display:flex; align-items:center; gap:12px; padding:10px 12px; border-radius:14px; border:1px solid rgba(255,255,255,0.10); background:rgba(255,255,255,0.03); cursor:pointer;';

        const previewUrl = String(design.preview || '').startsWith('data:image/') ? design.preview : buildDesignPreviewDataUrl(design);
        row.innerHTML = `
          <input type="checkbox" data-design-export-check="${runtime.escapeHtml(design.id)}" checked style="width:18px; height:18px; accent-color: var(--brand-color);">
          <div style="width:96px; height:54px; border-radius:12px; overflow:hidden; border:1px solid rgba(255,255,255,0.10); background:rgba(0,0,0,0.25); flex:0 0 auto;">
            <img src="${runtime.escapeHtml(previewUrl)}" alt="" style="width:100%; height:100%; object-fit:cover; display:block;">
          </div>
          <div style="min-width:0; display:flex; flex-direction:column; gap:4px;">
            <div style="font-weight:800; color:#fff; font-size:0.98rem; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${runtime.escapeHtml(design.name || 'Untitled')}</div>
            <div style="opacity:0.65; color:#fff; font-size:0.82rem;">${getDesignModeBadge(design).text} design</div>
          </div>
        `;
        listEl.appendChild(row);
      });
    }

    const updateCount = () => {
      const checks = Array.from(modal.querySelectorAll('input[type="checkbox"][data-design-export-check]'));
      const selected = checks.filter((c) => c instanceof HTMLInputElement && c.checked).length;
      countEl.textContent = String(selected);
      modal.querySelector('#design-export-go').disabled = selected === 0;
    };

    modal.querySelectorAll('input[type="checkbox"][data-design-export-check]').forEach((el) => {
      el.addEventListener('change', updateCount);
    });

    const close = () => modal.close();

    const closeBtn = modal.querySelector('#design-export-close');
    const cancelBtn = modal.querySelector('#design-export-cancel');
    const goBtn = modal.querySelector('#design-export-go');
    const allBtn = modal.querySelector('#design-export-select-all');
    const noneBtn = modal.querySelector('#design-export-select-none');

    if (closeBtn instanceof HTMLButtonElement) closeBtn.onclick = close;
    if (cancelBtn instanceof HTMLButtonElement) cancelBtn.onclick = close;

    if (allBtn instanceof HTMLButtonElement) {
      allBtn.onclick = () => {
        modal.querySelectorAll('input[type="checkbox"][data-design-export-check]').forEach((el) => {
          if (el instanceof HTMLInputElement) el.checked = true;
        });
        updateCount();
      };
    }
    if (noneBtn instanceof HTMLButtonElement) {
      noneBtn.onclick = () => {
        modal.querySelectorAll('input[type="checkbox"][data-design-export-check]').forEach((el) => {
          if (el instanceof HTMLInputElement) el.checked = false;
        });
        updateCount();
      };
    }

    if (goBtn instanceof HTMLButtonElement) {
      goBtn.onclick = () => {
        const selectedIds = new Set(
          Array.from(modal.querySelectorAll('input[type="checkbox"][data-design-export-check]'))
            .filter((el) => el instanceof HTMLInputElement && el.checked)
            .map((el) => String(el.dataset.designExportCheck || '').trim())
            .filter(Boolean)
        );

        const selectedDesigns = designs.filter((d) => selectedIds.has(String(d.id)));
        if (selectedDesigns.length === 0) {
          notify('Select at least one design to export.');
          return;
        }
        exportDesignsOnly(selectedDesigns);
        close();
      };
    }

    updateCount();
    modal.showModal();
  }

  function importDesignsOnly(event) {
    const file = event?.target?.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = async (e) => {
      try {
        const imported = JSON.parse(e.target.result);
        const incoming = Array.isArray(imported) ? imported : (Array.isArray(imported?.designs) ? imported.designs : null);
        if (!Array.isArray(incoming)) {
          notify('Invalid designs file.');
          return;
        }

        const existing = runtime.loadDashboardDesigns();
        const byId = new Map(existing.map((d) => [String(d.id), d]));
        const sanitizedIncoming = runtime.sanitizeDashboardDesignList(incoming);
        if (!sanitizedIncoming.length || sanitizedIncoming.length !== incoming.length) return notify('No valid design collection found.');
        runtime.validateSettingsData({designs:sanitizedIncoming});
        if (sanitizedIncoming.some(d=>byId.has(d.id)) && !await confirmAction('Replace matching designs?', 'The incoming file includes designs already saved here. Other designs will stay as they are.', 'Replace')) return;
        sanitizedIncoming.forEach((d) => {
          byId.set(String(d.id), d);
        });
        const merged = Array.from(byId.values())
          .slice()
          .sort((a, b) => String(b.updatedAt || '').localeCompare(String(a.updatedAt || '')));

        if (!runtime.saveDashboardDesigns(merged).ok) return notify('Could not save imported designs. Check browser storage.');
        if (runtime.settingsPanel?.classList?.contains('open')) {
          renderDesignsUI();
        }
        notify(sanitizedIncoming.length===1 ? 'Design imported' : sanitizedIncoming.length+' designs imported');
      } catch (err) {
        notify('Invalid designs file.');
      } finally {
        event.target.value = '';
      }
    };
    reader.onerror=()=>{
      notify('Could not read the designs file.');
      event.target.value='';
    };
    reader.readAsText(file);
  }
return { setupSettings, getDesignModeBadge, buildDesignPreviewDataUrl, buildDesignSnapshot, renderDesignsUI, downloadJson, exportDesignsOnly, ensureDesignExportModal, openDesignExportModal, importDesignsOnly };
}
