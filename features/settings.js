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
      const swatch = document.createElement('div');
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
      colorInput.style.cssText = 'opacity: 0; position: absolute; top: 0; left: 0; width: 100%; height: 100%; cursor: pointer;';
      colorInput.value = runtime.currentSettings.brandColor;
      colorInput.addEventListener('input', (e) => runtime.updateSetting('brandColor', e.target.value));

      customPicker.appendChild(colorInput);
      runtime.colorOptionsContainer.appendChild(customPicker);
    }

    const initialBgCount = 11;
    runtime.DEFAULTS.BACKGROUND_IMAGES.forEach((bg, index) => {
      if (!runtime.backgroundOptionsContainer) return;
      const thumb = document.createElement('div');
      thumb.className = 'background-option';
      runtime.setSettingsPreview(thumb, bg);
      thumb.dataset.bg = bg;
      thumb.addEventListener('click', () => {
        runtime.updateSetting('bgMode', 'static');
        runtime.updateSetting('background', bg);
      });

      if (index >= initialBgCount) {
        thumb.style.display = 'none';
        thumb.classList.add('hidden-bg-option');
      }

      runtime.backgroundOptionsContainer.appendChild(thumb);
    });

    if (runtime.DEFAULTS.BACKGROUND_IMAGES.length > initialBgCount) {
      const expandBtn = document.createElement('button');
      expandBtn.id = 'bg-expand-btn';
      expandBtn.innerHTML = `<i class="uil uil-angle-down"></i> Show ${runtime.DEFAULTS.BACKGROUND_IMAGES.length - initialBgCount} More`;
      expandBtn.style.cssText = 'grid-column: 1 / -1; padding: 12px; background: rgba(255,255,255,0.08); border: 1px solid rgba(255,255,255,0.1); color: #fff; border-radius: 8px; cursor: pointer; margin-top: 10px; font-size: 0.9rem; transition: all 0.2s;';
      expandBtn.addEventListener('mouseenter', () => expandBtn.style.background = 'rgba(255,255,255,0.15)');
      expandBtn.addEventListener('mouseleave', () => expandBtn.style.background = 'rgba(255,255,255,0.08)');

      let isExpanded = false;
      expandBtn.addEventListener('click', () => {
        isExpanded = !isExpanded;
        expandBtn.innerHTML = isExpanded
          ? `<i class="uil uil-angle-up"></i> Show Less`
          : `<i class="uil uil-angle-down"></i> Show ${runtime.DEFAULTS.BACKGROUND_IMAGES.length - initialBgCount} More`;

        document.querySelectorAll('.hidden-bg-option').forEach(el => {
          el.style.display = isExpanded ? '' : 'none';
          if (isExpanded) el.animate([{ opacity: 0, transform: 'scale(0.9)' }, { opacity: 1, transform: 'scale(1)' }], { duration: 300, easing: 'ease-out' });
        });
      });
      runtime.backgroundOptionsContainer.appendChild(expandBtn);
    }

    // Add the special shuffle card
    if (runtime.backgroundOptionsContainer) {
      const shuffleCard = document.createElement('div');
      shuffleCard.className = 'background-option shuffle-card';
      shuffleCard.dataset.bg = 'shuffle';
      shuffleCard.title = 'Shuffle Background on Refresh';
      shuffleCard.innerHTML = `<i class="uil uil-shuffle"></i>`;
      shuffleCard.addEventListener('click', () => {
        runtime.updateSetting('bgMode', 'shuffle');
        runtime.updateSetting('background', 'shuffle');
        runtime.setRandomBackgroundImage();
      });
      runtime.backgroundOptionsContainer.prepend(shuffleCard);
    }

    initSettingsSearchUI();
    initSettingsNavUI();

    if (runtime.exportDesignsBtn instanceof HTMLButtonElement && runtime.exportDesignsBtn.dataset.bound !== 'true') {
      runtime.exportDesignsBtn.addEventListener('click', runtime.openDesignExportModal);
      runtime.exportDesignsBtn.dataset.bound = 'true';
    }
    if (runtime.importDesignsInput instanceof HTMLInputElement && runtime.importDesignsInput.dataset.bound !== 'true') {
      runtime.importDesignsInput.addEventListener('change', runtime.importDesignsOnly);
      runtime.importDesignsInput.dataset.bound = 'true';
    }

    if (runtime.designSaveBtn instanceof HTMLButtonElement && runtime.designSaveBtn.dataset.bound !== 'true') {
      runtime.designSaveBtn.addEventListener('click', () => {
        const name = String(runtime.designNameInput?.value || '').trim();
        if (!name) {
          alert('Please enter a design name.');
          return;
        }

        const includeLinks = runtime.designIncludeLinksToggle ? (runtime.designIncludeLinksToggle.checked === true) : true;
        const includeWidgets = runtime.designIncludeWidgetsToggle ? (runtime.designIncludeWidgetsToggle.checked === true) : true;
        const snapshot = runtime.buildDesignSnapshot({ includeLinks, includeWidgets });
        snapshot.name = name;
        snapshot.preview = runtime.buildDesignPreviewDataUrl(snapshot);

        const list = runtime.loadDashboardDesigns();
        const existingIdx = list.findIndex((d) => String(d.name || '').trim().toLowerCase() === name.toLowerCase());
        if (existingIdx >= 0) {
          const ok = confirm(`Overwrite existing design "${list[existingIdx].name}"?`);
          if (!ok) return;
          snapshot.id = list[existingIdx].id;
          snapshot.createdAt = list[existingIdx].createdAt || snapshot.createdAt;
          snapshot.updatedAt = new Date().toISOString();
          list[existingIdx] = snapshot;
        } else {
          list.push(snapshot);
        }

        // Keep the list bounded.
        const max = 25;
        const trimmed = list
          .slice()
          .sort((a, b) => String(b.updatedAt || '').localeCompare(String(a.updatedAt || '')))
          .slice(0, max);
        const saveResult = runtime.saveDashboardDesigns(trimmed);
        if (!saveResult?.ok) {
          alert(
            saveResult?.degraded
              ? 'Saved, but had to remove preview images to fit storage.'
              : 'Could not save this design (storage limit reached). Try turning off “Include apps & websites” and/or “Include widgets & layout”, or remove large custom backgrounds.'
          );
        }

        if (runtime.designNameInput instanceof HTMLInputElement) runtime.designNameInput.value = '';
        runtime.renderDesignsUI();
      });
      runtime.designSaveBtn.dataset.bound = 'true';
    }

    // Event Listeners
    const openSettings = () => {
      runtime.renderLinkManagementUI();
      runtime.renderDesignsUI();
      if (runtime.settingsPanelContent) runtime.settingsPanelContent.scrollTop = 0;
      runtime.OneButtonEditor.closeWidgetSettingsPanel();
      runtime.settingsPanel.classList.add('open');
      runtime.settingsPanel.setAttribute('aria-hidden', 'false');
      if (typeof runtime.settingsSearchApplyQuery === 'function') runtime.settingsSearchApplyQuery(runtime.settingsSearchInput?.value || '');
      if (runtime.settingsSearchInput instanceof HTMLInputElement) runtime.settingsSearchInput.focus();
    };

    const closeSettings = () => {
      runtime.settingsPanel.classList.remove('open');
      runtime.settingsPanel.setAttribute('aria-hidden', 'true');

      if (typeof runtime.settingsSearchClearQuery === 'function') runtime.settingsSearchClearQuery({ focus: false });

      const expandBtn = document.getElementById('bg-expand-btn');
      if (expandBtn && expandBtn.innerHTML.includes('Show Less')) {
        expandBtn.click();
      }
    };

    const ensureClassicAppsEditBanner = () => {
      let banner = document.getElementById('classic-apps-edit-banner');
      if (banner instanceof HTMLElement) return banner;

      banner = document.createElement('div');
      banner.id = 'classic-apps-edit-banner';
      banner.style.cssText = [
        'position:fixed',
        'right:18px',
        'top:18px',
        'z-index:1600',
        'display:none',
        'align-items:center',
        'gap:10px',
        'padding:10px 12px',
        'border-radius:14px',
        'border:1px solid rgba(255,255,255,0.12)',
        'background:rgba(20,20,20,0.70)',
        'backdrop-filter: blur(14px)',
        'box-shadow:0 18px 60px rgba(0,0,0,0.45)',
        'color:#fff',
      ].join(';') + ';';

      banner.innerHTML = `
        <div style="display:flex; flex-direction:column; line-height:1.1; min-width:0;">
          <div style="font-weight:800; letter-spacing:0.2px; font-size:0.95rem;">Edit apps</div>
          <div style="opacity:0.75; font-size:0.78rem;">Drag to reorder • Press Esc to exit</div>
        </div>
        <button type="button" id="classic-apps-edit-banner-done" class="settings-btn" style="margin:0; padding:10px 12px; height:auto;">
          <i class="uil uil-check" aria-hidden="true"></i> Done
        </button>
      `;

      document.body.appendChild(banner);
      return banner;
    };

    const setClassicAppsEditMode = (next) => {
      runtime.classicAppsEditMode = next === true;
      runtime.classicSitesEditMode = runtime.classicAppsEditMode === true;
      document.body.classList.toggle('classic-apps-edit', runtime.classicAppsEditMode === true);
      document.body.classList.toggle('classic-sites-edit', runtime.classicSitesEditMode === true);
      if (runtime.classicAppsEditMode !== true) runtime.clearClassicAppsDragState();
      runtime.generateApps();
      runtime.generateSites();

      if (runtime.classicAppsEditModeBtn instanceof HTMLButtonElement) {
        runtime.classicAppsEditModeBtn.innerHTML = runtime.classicAppsEditMode
          ? '<i class="uil uil-check" aria-hidden="true"></i> Exit Edit Mode'
          : '<i class="uil uil-edit" aria-hidden="true"></i> Enter Edit Mode';
        runtime.classicAppsEditModeBtn.setAttribute('aria-pressed', runtime.classicAppsEditMode ? 'true' : 'false');
      }

      const sitesEditToggle = document.getElementById('sites-edit-toggle');
      if (sitesEditToggle instanceof HTMLButtonElement) {
        sitesEditToggle.setAttribute('aria-pressed', runtime.classicAppsEditMode ? 'true' : 'false');
        const label = sitesEditToggle.querySelector('span');
        if (label) label.textContent = runtime.classicAppsEditMode ? 'done' : 'edit';
      }

      const banner = ensureClassicAppsEditBanner();
      if (banner instanceof HTMLElement) banner.style.display = runtime.classicAppsEditMode ? 'flex' : 'none';
    };

    runtime.settingsPanel.addEventListener('click', (e) => {
      if (e.target === runtime.settingsPanel) closeSettings();
    });
    if (runtime.settingsCloseBtnTop instanceof HTMLButtonElement) runtime.settingsCloseBtnTop.addEventListener('click', closeSettings);

    if (runtime.settingsPanel && runtime.settingsPanel.dataset.escapeBound !== 'true') {
      document.addEventListener('keydown', (event) => {
        if (event.key !== 'Escape') return;
        if (runtime.classicAppsEditMode === true && !runtime.settingsPanel.classList.contains('open')) {
          event.preventDefault();
          setClassicAppsEditMode(false);
          return;
        }
        if (!runtime.settingsPanel.classList.contains('open')) return;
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

    if (runtime.openaiApiKeyInput) {
      runtime.openaiApiKeyInput.addEventListener('change', (e) => runtime.updateSetting('geminiApiKey', e.target.value.trim()));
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
        runtime.settingsPanel?.classList.remove('open');
      });
      settingsEditModeBtn.dataset.bound = 'true';
    }
    if (hideFloatingEditToggle instanceof HTMLInputElement && hideFloatingEditToggle.dataset.bound !== 'true') {
      hideFloatingEditToggle.addEventListener('change', () => runtime.updateSetting('hideFloatingEditButton', hideFloatingEditToggle.checked));
      hideFloatingEditToggle.dataset.bound = 'true';
    }
    runtime.OneButtonEditor.syncSettingsEditControls();
    if (runtime.deleteAllChatsBtn instanceof HTMLButtonElement) {
      runtime.deleteAllChatsBtn.addEventListener('click', () => runtime.AI_Chat.deleteAllChats());
    }
    runtime.importSettingsInput.addEventListener('change', runtime.importSettings);

    // Classic sites edit toggle (basic mode)
    const sitesEditToggle = document.getElementById('sites-edit-toggle');
    if (sitesEditToggle instanceof HTMLButtonElement && sitesEditToggle.dataset.bound !== 'true') {
      sitesEditToggle.addEventListener('click', () => {
        if (runtime.ONE_BUTTON_MODE) return;
        setClassicAppsEditMode(runtime.classicAppsEditMode !== true);
      });

      // Ensure it resets when switching modes.
      sitesEditToggle.setAttribute('aria-pressed', runtime.classicAppsEditMode ? 'true' : 'false');
      const label = sitesEditToggle.querySelector('span');
      if (label) label.textContent = runtime.classicAppsEditMode ? 'done' : 'edit';
      sitesEditToggle.dataset.bound = 'true';
    }

    // Classic apps edit mode entry (basic mode)
    if (runtime.classicAppsEditModeBtn instanceof HTMLButtonElement && runtime.classicAppsEditModeBtn.dataset.bound !== 'true') {
      runtime.classicAppsEditModeBtn.addEventListener('click', () => {
        if (runtime.ONE_BUTTON_MODE) return;
        const next = runtime.classicAppsEditMode !== true;
        if (next) closeSettings();
        setClassicAppsEditMode(next);
      });
      runtime.classicAppsEditModeBtn.dataset.bound = 'true';
    }

    const banner = ensureClassicAppsEditBanner();
    const doneBtn = banner?.querySelector?.('#classic-apps-edit-banner-done');
    if (doneBtn instanceof HTMLButtonElement && doneBtn.dataset.bound !== 'true') {
      doneBtn.addEventListener('click', () => setClassicAppsEditMode(false));
      doneBtn.dataset.bound = 'true';
    }

    // Sync initial state on load (and after mode switches/reloads).
    setClassicAppsEditMode(runtime.classicAppsEditMode === true);

    // Inject Cloud Sync UI
    if (runtime.exportSettingsBtn && runtime.exportSettingsBtn.parentNode) {
      const cloudSection = document.createElement('div');
      cloudSection.style.cssText = 'margin-bottom: 15px; background: rgba(255,255,255,0.04); padding: 20px; border-radius: 16px; border: 1px solid rgba(255,255,255,0.06); display: flex; flex-direction: column; gap: 15px;';
      cloudSection.innerHTML = `
        <div style="display:flex; justify-content:space-between; align-items:center;">
          <div style="display:flex; align-items:center; gap:12px;">
            <div style="width: 42px; height: 42px; border-radius: 12px; background: rgba(66, 133, 244, 0.1); display: flex; align-items: center; justify-content: center; color: #4285f4; border: 1px solid rgba(66, 133, 244, 0.2);">
                <img src="https://upload.wikimedia.org/wikipedia/commons/c/c1/Google_%22G%22_logo.svg" width="24" height="24" loading="lazy" alt="">
            </div>
            <div>
                <div style="font-weight:600; font-size: 1rem; color: #fff;">Google Cloud</div>
                <div id="cloud-status-text" style="font-size: 0.8rem; opacity: 0.6;">Sync settings across devices</div>
            </div>
          </div>
        </div>

        <div id="cloud-user-card" style="display:none; background: rgba(255,255,255,0.05); padding: 12px; border-radius: 12px; align-items: center; gap: 12px; border: 1px solid rgba(255,255,255,0.05);">
            <!-- Injected via JS -->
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

        <button id="cloud-auth-btn" style="width:100%; padding:12px; background: #fff; color: #1f1f1f; border: none; border-radius: 8px; font-weight:600; cursor:pointer; display:flex; align-items:center; justify-content:center; gap:10px; transition: all 0.2s; font-size: 0.9rem;">
            <img src="https://upload.wikimedia.org/wikipedia/commons/c/c1/Google_%22G%22_logo.svg" width="18" height="18">
            <span>Sign in with Google</span>
        </button>
        <style>
            .uil-sync.spinning { animation: spin 1s linear infinite; }
            @keyframes spin { 100% { transform: rotate(360deg); } }
        </style>
      `;
      runtime.exportSettingsBtn.parentNode.insertBefore(cloudSection, runtime.exportSettingsBtn);
      runtime.CloudManager.statusEl = document.getElementById('cloud-status-text');
      runtime.CloudManager.userCardEl = document.getElementById('cloud-user-card');
      runtime.CloudManager.btnEl = document.getElementById('cloud-auth-btn');
      runtime.CloudManager.syncBtnEl = document.getElementById('cloud-sync-btn');
      runtime.CloudManager.uploadBtnEl = document.getElementById('cloud-upload-btn');
      runtime.CloudManager.uploadProgressEl = document.getElementById('cloud-upload-progress');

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

    // Inject Time Format Toggle + Interface Controls
    if (runtime.iconSizeSlider && runtime.iconSizeSlider.parentElement) {
      const originalSliderParent = runtime.iconSizeSlider.parentElement;

      // 1. Time Format Section (Separate)
      const timeFormatWrapper = document.createElement('div');
      timeFormatWrapper.style.marginTop = '15px';
      timeFormatWrapper.innerHTML = `
        <div>
            <label style="display:block; margin-bottom:8px; font-size:0.9rem;">Time Format</label>
            <div style="opacity:0.65; font-size:0.8rem; margin-bottom:10px;">Controls how time is displayed across the dashboard.</div>
            <div style="display:flex; background:rgba(255,255,255,0.1); border-radius:6px; padding:4px;">
                <button id="tf-12" style="flex:1; border:none; background:transparent; color:#fff; padding:6px; cursor:pointer; border-radius:4px; transition: background 0.2s;">12h</button>
                <button id="tf-24" style="flex:1; border:none; background:transparent; color:#fff; padding:6px; cursor:pointer; border-radius:4px; transition: background 0.2s;">24h</button>
            </div>
        </div>
      `;

      // 2. Row 1: Controls (Icon Size | Grid Size)
      const slidersRow = document.createElement('div');
      slidersRow.style.cssText = 'display: flex; align-items: center; justify-content: space-between; gap: 20px; margin-top: 15px; background: rgba(255,255,255,0.04); padding: 20px; border-radius: 16px; border: 1px solid rgba(255,255,255,0.06);';

      // Icon Size
      const sliderGroup = document.createElement('div');
      sliderGroup.style.cssText = 'display: flex; flex-direction: column; flex: 1; min-width: 100px;';
      sliderGroup.innerHTML = '<label style="font-size: 0.85rem; margin-bottom: 6px; opacity: 0.9; font-weight: 600;">Icon Size</label><div style="opacity:0.65; font-size:0.78rem; margin-bottom:10px;">Tile icon size.</div>';
      runtime.iconSizeSlider.style.width = '100%';
      runtime.iconSizeSlider.style.accentColor = 'var(--brand-color)';
      sliderGroup.appendChild(runtime.iconSizeSlider);
      slidersRow.appendChild(sliderGroup);

      // Separator
      const sep1 = document.createElement('div');
      sep1.style.cssText = 'width: 1px; height: 35px; background: rgba(255,255,255,0.1);';
      slidersRow.appendChild(sep1);

      // Grid Size
      const gridSizeGroup = document.createElement('div');
      gridSizeGroup.style.cssText = 'display: flex; flex-direction: column; flex: 1; min-width: 100px;';
      gridSizeGroup.innerHTML = '<label style="font-size: 0.85rem; margin-bottom: 6px; opacity: 0.9; font-weight: 600;">Grid Step</label><div style="opacity:0.65; font-size:0.78rem; margin-bottom:10px;">Movement and resize precision.</div>';
      const gridSizeSelect = document.createElement('select');
      gridSizeSelect.id = 'grid-size-select';
      gridSizeSelect.className = 'settings-input';
      gridSizeSelect.innerHTML = `
        <option value="1">1</option>
        <option value="0.5">0.5</option>
        <option value="0.2">0.2</option>
        <option value="0.1">0.1</option>
        <option value="0">0</option>
      `;
      gridSizeSelect.value = String(runtime.OneButtonEditor.normalizeGridScale(runtime.currentSettings.gridSize ?? 0.5));
      gridSizeSelect.addEventListener('change', (e) => runtime.updateSetting('gridSize', Number(e.target.value)));
      gridSizeGroup.appendChild(gridSizeSelect);
      slidersRow.appendChild(gridSizeGroup);

      // 3. Row 2: dashboard visibility and clock appearance
      const togglesRow = document.createElement('div');
      togglesRow.style.cssText = 'display: flex; align-items: center; justify-content: space-evenly; gap: 10px; margin-top: 10px; background: rgba(255,255,255,0.04); padding: 20px; border-radius: 16px; border: 1px solid rgba(255,255,255,0.06);';

      // Color Clock
      const clockGroup = document.createElement('div');
      clockGroup.style.cssText = 'display: flex; flex-direction: column; align-items: center; gap: 8px;';
      clockGroup.innerHTML = `
        <label style="font-size: 0.85rem; opacity: 0.9; font-weight: 600;">Color Clock</label>
        <div style="opacity:0.65; font-size:0.78rem; margin-top:-4px;">Use accent color.</div>
        <label class="switch" style="position: relative; display: inline-block; width: 44px; height: 24px;">
            <input type="checkbox" id="clock-color-toggle" style="opacity: 0; width: 0; height: 0;">
            <span class="slider round" style="position: absolute; cursor: pointer; top: 0; left: 0; right: 0; bottom: 0; background-color: rgba(255,255,255,0.15); transition: .3s; border-radius: 24px;"></span>
        </label>
        <style>
        #clock-color-toggle:checked + .slider,
        #hide-footer-toggle:checked + .slider,
        #icon-label-bubble-toggle:checked + .slider { background-color: var(--brand-color); }
        #clock-color-toggle:checked + .slider:before,
        #hide-footer-toggle:checked + .slider:before,
        #icon-label-bubble-toggle:checked + .slider:before { transform: translateX(20px); }
            .slider:before { position: absolute; content: ""; height: 18px; width: 18px; left: 3px; bottom: 3px; background-color: white; transition: .3s; border-radius: 50%; box-shadow: 0 2px 4px rgba(0,0,0,0.2); }
        </style>
      `;
      togglesRow.appendChild(clockGroup);

  // Separator 4
  const sep4 = document.createElement('div');
  sep4.style.cssText = 'width: 1px; height: 35px; background: rgba(255,255,255,0.1);';
  togglesRow.appendChild(sep4);

  // Hide Footer Toggle
      const footerGroup = document.createElement('div');
      footerGroup.style.cssText = 'display: flex; flex-direction: column; align-items: center; gap: 8px;';
      footerGroup.innerHTML = `
    <label style="font-size: 0.85rem; opacity: 0.9; font-weight: 600;">Hide Info</label>
    <div style="opacity:0.65; font-size:0.78rem; margin-top:-4px;">Footer section.</div>
    <label class="switch" style="position: relative; display: inline-block; width: 44px; height: 24px;">
        <input type="checkbox" id="hide-footer-toggle" style="opacity: 0; width: 0; height: 0;">
        <span class="slider round" style="position: absolute; cursor: pointer; top: 0; left: 0; right: 0; bottom: 0; background-color: rgba(255,255,255,0.15); transition: .3s; border-radius: 24px;"></span>
    </label>
  `;
  togglesRow.appendChild(footerGroup);

      // 4. Row 3: Icon label styling
      const labelsRow = document.createElement('div');
      labelsRow.style.cssText = 'display: flex; align-items: center; justify-content: space-evenly; gap: 12px; margin-top: 10px; background: rgba(255,255,255,0.04); padding: 20px; border-radius: 16px; border: 1px solid rgba(255,255,255,0.06); flex-wrap: wrap;';

      // Label visibility
      const labelVisibilityGroup = document.createElement('div');
      labelVisibilityGroup.style.cssText = 'display: flex; flex-direction: column; flex: 1; min-width: 140px; gap: 8px;';
      labelVisibilityGroup.innerHTML = '<label style="font-size: 0.85rem; opacity: 0.9; font-weight: 500;">Icon Text</label>';
      const labelVisibilitySelect = document.createElement('select');
      labelVisibilitySelect.id = 'icon-label-visibility-select';
      labelVisibilitySelect.className = 'settings-input';
      labelVisibilitySelect.innerHTML = `
        <option value="always">Always</option>
        <option value="hover">On Hover</option>
        <option value="hidden">Hidden</option>
      `;
      labelVisibilitySelect.value = String(runtime.currentSettings.iconLabelVisibility || 'always');
      labelVisibilitySelect.addEventListener('change', (e) => runtime.updateSetting('iconLabelVisibility', e.target.value));
      labelVisibilityGroup.appendChild(labelVisibilitySelect);
      labelsRow.appendChild(labelVisibilityGroup);

      // Bubble toggle
      const bubbleGroup = document.createElement('div');
      bubbleGroup.style.cssText = 'display: flex; flex-direction: column; align-items: center; gap: 8px; min-width: 120px;';
      bubbleGroup.innerHTML = `
        <label style="font-size: 0.85rem; opacity: 0.9; font-weight: 500;">Bubble</label>
        <label class="switch" style="position: relative; display: inline-block; width: 44px; height: 24px;">
            <input type="checkbox" id="icon-label-bubble-toggle" style="opacity: 0; width: 0; height: 0;">
            <span class="slider round" style="position: absolute; cursor: pointer; top: 0; left: 0; right: 0; bottom: 0; background-color: rgba(255,255,255,0.15); transition: .3s; border-radius: 24px;"></span>
        </label>
      `;
      labelsRow.appendChild(bubbleGroup);

      // Text color
      const labelColorGroup = document.createElement('div');
      labelColorGroup.style.cssText = 'display: flex; flex-direction: column; align-items: center; gap: 8px; min-width: 120px;';
      labelColorGroup.innerHTML = '<label style="font-size: 0.85rem; opacity: 0.9; font-weight: 500;">Text Color</label>';
      const labelColorInput = document.createElement('input');
      labelColorInput.type = 'color';
      labelColorInput.id = 'icon-label-color-input';
      labelColorInput.value = String(runtime.currentSettings.iconLabelColor || '#ffffff');
      labelColorInput.style.cssText = 'width: 44px; height: 28px; border: 1px solid rgba(255,255,255,0.18); background: transparent; border-radius: 8px; padding: 0; cursor: pointer;';
      labelColorInput.addEventListener('input', (e) => runtime.updateSetting('iconLabelColor', e.target.value));
      labelColorGroup.appendChild(labelColorInput);
      labelsRow.appendChild(labelColorGroup);

      // Text size
      const labelSizeGroup = document.createElement('div');
      labelSizeGroup.style.cssText = 'display: flex; flex-direction: column; flex: 1; min-width: 140px; gap: 8px;';
      labelSizeGroup.innerHTML = '<label style="font-size: 0.85rem; opacity: 0.9; font-weight: 500;">Text Size</label>';
      const labelSizeSlider = document.createElement('input');
      labelSizeSlider.type = 'range';
      labelSizeSlider.id = 'icon-label-size-slider';
      labelSizeSlider.min = '0.55';
      labelSizeSlider.max = '1.1';
      labelSizeSlider.step = '0.01';
      labelSizeSlider.value = String(Number(runtime.currentSettings.iconLabelSize) || 0.72);
      labelSizeSlider.style.width = '100%';
      labelSizeSlider.style.accentColor = 'var(--brand-color)';
      labelSizeSlider.addEventListener('input', (e) => runtime.updateSetting('iconLabelSize', Number(e.target.value)));
      labelSizeGroup.appendChild(labelSizeSlider);
      labelsRow.appendChild(labelSizeGroup);

      // Insert new elements and hide old slider parent
      originalSliderParent.insertAdjacentElement('afterend', timeFormatWrapper);
      timeFormatWrapper.insertAdjacentElement('afterend', slidersRow);
      slidersRow.insertAdjacentElement('afterend', togglesRow);
      togglesRow.insertAdjacentElement('afterend', labelsRow);
      originalSliderParent.style.display = 'none';

      document.getElementById('tf-12').addEventListener('click', () => runtime.updateSetting('timeFormat', '12'));
      document.getElementById('tf-24').addEventListener('click', () => runtime.updateSetting('timeFormat', '24'));
      document.getElementById('clock-color-toggle').addEventListener('change', (e) => runtime.updateSetting('clockColor', e.target.checked));
      document.getElementById('hide-footer-toggle').addEventListener('change', (e) => runtime.updateSetting('hideFooter', e.target.checked));
      document.getElementById('icon-label-bubble-toggle').addEventListener('change', (e) => runtime.updateSetting('iconLabelBubble', e.target.checked));

      runtime.applySetting('timeFormat', runtime.currentSettings.timeFormat || '12');
    }

    // Custom Background Playlist Events
    if (runtime.addBgUrlBtn) {
        runtime.addBgUrlBtn.addEventListener('click', () => {
            const url = runtime.newBgUrlInput.value.trim();
            if (url) {
                runtime.addCustomBackground(url);
                runtime.newBgUrlInput.value = '';
            }
        });
        runtime.newBgUrlInput?.addEventListener('keydown', (event) => {
            if (event.key === 'Enter') runtime.addBgUrlBtn.click();
        });
    }
    if (runtime.uploadBgBtn && runtime.bgFileInput) {
        runtime.uploadBgBtn.addEventListener('click', () => runtime.bgFileInput.click());
        runtime.bgFileInput.addEventListener('change', (e) => {
            Array.from(e.target.files).forEach(async (file) => {
                try {
                    const background = await runtime.prepareBackgroundUpload(file);
                    runtime.addCustomBackground(background);
                } catch (error) {
                    console.error('Failed to prepare background image:', error);
                    alert('That image could not be added. Please try a different PNG, JPG, or WebP file.');
                }
            });
            runtime.bgFileInput.value = ''; // Reset
        });
    }

    if (runtime.bgModeSelect) {
        runtime.bgModeSelect.addEventListener('change', (e) => {
            runtime.updateSetting('bgMode', e.target.value);
            runtime.startBackgroundCycle();
        });
    }
    if (runtime.bgIntervalSelect) {
        runtime.bgIntervalSelect.addEventListener('change', (e) => {
            runtime.updateSetting('bgInterval', e.target.value);
            runtime.startBackgroundCycle();
        });
    }

    // Re-apply settings to ensure visual state matches current configuration
    runtime.applySetting('brandColor', runtime.currentSettings.brandColor);
    if (runtime.currentSettings.bgMode === 'static') runtime.applySetting('background', runtime.currentSettings.background);
    runtime.applySetting('clockColor', runtime.currentSettings.clockColor);
    runtime.applySetting('centerApps', runtime.currentSettings.centerApps);
    runtime.applySetting('gridColumns', runtime.currentSettings.gridColumns);
    runtime.applySetting('gridSize', runtime.currentSettings.gridSize);
    runtime.applySetting('useWebsiteIcons', runtime.currentSettings.useWebsiteIcons);
    runtime.applySetting('iconLabelVisibility', runtime.currentSettings.iconLabelVisibility);
    runtime.applySetting('iconLabelBubble', runtime.currentSettings.iconLabelBubble);
    runtime.applySetting('iconLabelColor', runtime.currentSettings.iconLabelColor);
    runtime.applySetting('iconLabelSize', runtime.currentSettings.iconLabelSize);

    runtime.renderCustomBackgrounds();
    if (runtime.bgModeSelect) runtime.bgModeSelect.value = runtime.currentSettings.bgMode || 'static';
    if (runtime.bgIntervalSelect) runtime.bgIntervalSelect.value = runtime.currentSettings.bgInterval || 'refresh';
    runtime.CloudManager.ensureLoaded().then(manager => manager.init()).catch(error => console.error('Account UI unavailable', error));
    return openSettings;
  }

  function initSettingsSearchUI() {
    if (!(runtime.settingsPanel instanceof HTMLElement)) return;
    if (!(runtime.settingsSearchInput instanceof HTMLInputElement)) return;
    if (runtime.settingsSearchInput.dataset.bound === 'true') return;

    const searchWrapper = runtime.settingsSearchInput.closest('.settings-search');

    const applyQuery = (query) => {
      const q = String(query || '').trim().toLowerCase();
      const sections = Array.from(runtime.settingsPanel.querySelectorAll('.settings-section'));

      let visibleCount = 0;
      sections.forEach((section) => {
        const haystack = String(section.textContent || '').toLowerCase();
        const match = !q || haystack.includes(q);
        section.classList.toggle('settings-section-hidden', !match);
        if (match) visibleCount += 1;
      });

      const navItems = Array.from(runtime.settingsPanel.querySelectorAll('.settings-nav-item[data-settings-target]'));
      navItems.forEach((btn) => {
        const target = String(btn.dataset.settingsTarget || '').trim();
        const section = target ? document.getElementById(target) : null;
        const isDisplayed = section instanceof HTMLElement
          && section.offsetParent !== null
          && section.getClientRects().length > 0;
        const hidden = !isDisplayed || (section ? section.classList.contains('settings-section-hidden') : false);
        btn.hidden = hidden === true;
      });

      if (searchWrapper instanceof HTMLElement) {
        searchWrapper.dataset.hasQuery = q ? 'true' : 'false';
      }
      if (runtime.settingsSearchEmpty instanceof HTMLElement) {
        runtime.settingsSearchEmpty.hidden = !q || visibleCount > 0;
      }
    };

    const clear = ({ focus = true } = {}) => {
      runtime.settingsSearchInput.value = '';
      applyQuery('');
      if (focus) runtime.settingsSearchInput.focus();
    };

    runtime.settingsSearchInput.addEventListener('input', (e) => applyQuery(e.target.value));
    if (runtime.settingsSearchClearBtn instanceof HTMLButtonElement) {
      runtime.settingsSearchClearBtn.addEventListener('click', () => clear({ focus: true }));
    }

    // Initialize state
    applyQuery(runtime.settingsSearchInput.value);

    runtime.settingsSearchApplyQuery = applyQuery;
    runtime.settingsSearchClearQuery = clear;
    runtime.settingsSearchInput.dataset.bound = 'true';
  }

  function initSettingsNavUI() {
    if (!(runtime.settingsNav instanceof HTMLElement)) return;
    if (runtime.settingsNav.dataset.bound === 'true') return;
    if (!(runtime.settingsPanelContent instanceof HTMLElement)) return;

    const navItems = Array.from(runtime.settingsNav.querySelectorAll('.settings-nav-item[data-settings-target]'));
    const navTargetIds = new Set(navItems.map((btn) => String(btn.dataset.settingsTarget || '').trim()).filter(Boolean));
    const headerEl = runtime.settingsPanelContent.querySelector('.settings-panel-header');
    let navSelectionLockUntil = 0;

    const setActive = (activeId) => {
      navItems.forEach((btn) => {
        const isActive = String(btn.dataset.settingsTarget || '') === activeId;
        btn.classList.toggle('is-active', isActive);
        if (isActive) btn.setAttribute('aria-current', 'true');
        else btn.removeAttribute('aria-current');
      });
    };

    const scrollToSection = (sectionId) => {
      const section = document.getElementById(sectionId);
      if (!(section instanceof HTMLElement)) return;

      // Account for the sticky header so the section title doesn't end up hidden underneath it.
      const headerHeight = headerEl instanceof HTMLElement ? headerEl.offsetHeight : 0;
      const sectionRect = section.getBoundingClientRect();
      const containerRect = runtime.settingsPanelContent.getBoundingClientRect();
      const absoluteTop = sectionRect.top - containerRect.top + runtime.settingsPanelContent.scrollTop;
      const targetTop = Math.max(0, absoluteTop - headerHeight - 14);

      runtime.settingsPanelContent.scrollTo({ top: targetTop, behavior: 'smooth' });
      setActive(sectionId);
    };

    navItems.forEach((btn) => {
      btn.addEventListener('click', () => {
        const sectionId = String(btn.dataset.settingsTarget || '').trim();
        if (!sectionId) return;
        // Smooth scrolling near the bottom may be clamped before a short
        // section reaches the marker. Keep the user's chosen item active
        // until that programmatic scroll has settled.
        navSelectionLockUntil = Date.now() + 900;
        scrollToSection(sectionId);
      });
    });

    let ticking = false;
    const updateActiveFromScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        ticking = false;
        if (Date.now() < navSelectionLockUntil) return;
        const visibleSections = Array.from(runtime.settingsPanel.querySelectorAll('.settings-section')).filter(
          (el) => el instanceof HTMLElement
            && navTargetIds.has(String(el.id || '').trim())
            && !el.classList.contains('settings-section-hidden')
            && el.offsetParent !== null
            && el.getClientRects().length > 0
        );
        if (visibleSections.length === 0) return;

        // The final section often cannot scroll far enough for its heading to
        // cross the normal marker. At the true bottom, explicitly select it.
        const remainingScroll = runtime.settingsPanelContent.scrollHeight
          - runtime.settingsPanelContent.clientHeight
          - runtime.settingsPanelContent.scrollTop;
        if (remainingScroll <= 3) {
          const finalSection = visibleSections[visibleSections.length - 1];
          if (finalSection?.id) setActive(finalSection.id);
          return;
        }

        // Pick the last section whose top is above the container's scroll marker.
        const headerHeight = headerEl instanceof HTMLElement ? headerEl.offsetHeight : 0;
        const containerRect = runtime.settingsPanelContent.getBoundingClientRect();
        const scrollTop = runtime.settingsPanelContent.scrollTop;
        const marker = scrollTop + headerHeight + 28;

        let current = visibleSections[0];
        visibleSections.forEach((section) => {
          const rect = section.getBoundingClientRect();
          const absoluteTop = rect.top - containerRect.top + scrollTop;
          if (absoluteTop <= marker) current = section;
        });
        if (current?.id) setActive(current.id);
      });
    };

    runtime.settingsPanelContent.addEventListener('scroll', updateActiveFromScroll, { passive: true });
    window.addEventListener('resize', updateActiveFromScroll, { passive: true });

    runtime.settingsNav.dataset.bound = 'true';
    updateActiveFromScroll();
  }
  function normalizeDesignMode(value) {
    return runtime.normalizeDashboardMode(value || runtime.CONFIG.DEFAULT_SETTINGS.dashboardMode);
  }

  function getDesignModeBadge(design) {
    return { text: 'Dashboard', className: 'design-badge--advanced' };
  }

  function escapeSvgText(value) {
    return String(value ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }

  function svgToDataUrl(svg) {
    const encoded = encodeURIComponent(String(svg || ''))
      .replace(/%0A/g, '')
      .replace(/%20/g, ' ')
      .replace(/%3D/g, '=')
      .replace(/%3A/g, ':')
      .replace(/%2F/g, '/')
      .replace(/%2C/g, ',')
      .replace(/%3B/g, ';');
    return `data:image/svg+xml;charset=utf-8,${encoded}`;
  }

  function getWidgetTypeForPreview(widgetId, widgetSettings = null) {
    const id = String(widgetId || '').trim();
    if (!id) return 'unknown';
    try {
      if (runtime.OneButtonEditor && typeof runtime.OneButtonEditor.getWidgetTypeById === 'function') {
        const t = String(runtime.OneButtonEditor.getWidgetTypeById(id) || '').trim();
        if (t) return t;
      }
    } catch (e) { /* ignore */ }

    if (id.startsWith('app-')) return 'app';
    if (id.includes('weather')) return 'weather';
    if (id.includes('calendar')) return 'calendar';
    if (id.includes('search')) return 'search';
    if (id.includes('ai')) return 'ai';
    if (id.includes('notes')) return 'notes';
    if (id.includes('todo')) return 'todo';
    if (id.includes('timer')) return 'timer';
    if (id.includes('countdown')) return 'countdown';
    if (id.includes('calc')) return 'calculator';
    if (id.includes('analog')) return 'analog';
    if (id.includes('date')) return 'date';
    if (id.includes('time')) return 'time';

    const view = String(widgetSettings?.view || '').toLowerCase();
    if (view === 'forecast' || view === 'hourly' || view === 'summary') return 'weather';

    return 'unknown';
  }

  function buildDesignPreviewDataUrl(design) {
    const W = 320;
    const H = 180;
    const pad = 14;

    const mode = normalizeDesignMode(design?.data?.settings?.dashboardMode);
    const widgetLayout = design?.data?.widgetLayout && typeof design.data.widgetLayout === 'object' ? design.data.widgetLayout : null;
    const widgetSettingsById = design?.data?.widgetSettings && typeof design.data.widgetSettings === 'object' ? design.data.widgetSettings : {};
    const apps = Array.isArray(design?.data?.apps) ? design.data.apps : [];
    const sites = Array.isArray(design?.data?.sites) ? design.data.sites : [];

    const bg = '#0b0b0f';
    const grid = 'rgba(255,255,255,0.06)';
    const border = 'rgba(255,255,255,0.14)';
    const text = 'rgba(255,255,255,0.86)';
    const sub = 'rgba(255,255,255,0.58)';

    const designBrand = String(design?.data?.settings?.brandColor || runtime.currentSettings.brandColor || '#5e81ff').trim() || '#5e81ff';
    const brand = (alpha) => runtime.cssColorToRgba(designBrand, alpha);

    const typeColor = (type) => {
      switch (type) {
        case 'search': return brand(0.5);
        case 'weather': return 'rgba(77,208,225,0.50)';
        case 'time':
        case 'date':
        case 'analog': return 'rgba(186,104,200,0.50)';
        case 'notes':
        case 'todo': return 'rgba(129,199,132,0.50)';
        case 'calendar': return 'rgba(229,115,115,0.50)';
        case 'ai': return 'rgba(255,183,77,0.50)';
        case 'app': return 'rgba(255,255,255,0.22)';
        default: return 'rgba(255,255,255,0.16)';
      }
    };

    let shapes = '';
    let info = '';

    if (mode !== 'classic' && widgetLayout && Object.keys(widgetLayout).length > 0) {
      const meta = design?.data?.widgetLayoutMeta || {};
      const stride = Number(meta?.stridePx) || 120;
      const gap = Number(meta?.gapPx) || 12;
      const sizePx = (units) => (Math.max(1, Number(units) || 1) * stride) - gap;

      const items = Object.entries(widgetLayout)
        .map(([id, layout]) => ({
          id,
          x: Number(layout?.x) || 0,
          y: Number(layout?.y) || 0,
          w: Math.max(1, Number(layout?.w) || 1),
          h: Math.max(1, Number(layout?.h) || 1),
        }))
        .filter((item) => Number.isFinite(item.x) && Number.isFinite(item.y));

      let minX = Infinity;
      let minY = Infinity;
      let maxX = -Infinity;
      let maxY = -Infinity;
      items.forEach((item) => {
        const ww = sizePx(item.w);
        const hh = sizePx(item.h);
        minX = Math.min(minX, item.x);
        minY = Math.min(minY, item.y);
        maxX = Math.max(maxX, item.x + ww);
        maxY = Math.max(maxY, item.y + hh);
      });

      const contentW = Math.max(1, maxX - minX);
      const contentH = Math.max(1, maxY - minY);
      const scale = Math.min((W - pad * 2) / contentW, (H - pad * 2) / contentH, 1.4);

      items.forEach((item) => {
        const ww = sizePx(item.w);
        const hh = sizePx(item.h);
        const x = pad + (item.x - minX) * scale;
        const y = pad + (item.y - minY) * scale;
        const w = Math.max(8, ww * scale);
        const h = Math.max(8, hh * scale);
        const r = Math.max(6, Math.min(16, Math.round(Math.min(w, h) * 0.09)));
        const type = getWidgetTypeForPreview(item.id, widgetSettingsById?.[item.id]);
        const fill = typeColor(type);
        shapes += `<rect x="${x.toFixed(2)}" y="${y.toFixed(2)}" width="${w.toFixed(2)}" height="${h.toFixed(2)}" rx="${r}" fill="${fill}" stroke="${border}" stroke-width="1"/>`;
      });

      info = `<text x="${pad}" y="${H - 16}" fill="${sub}" font-size="12" font-family="Inter, system-ui, -apple-system, Segoe UI, Roboto, sans-serif">Widgets: ${items.length}</text>`;
    } else {
      if (mode === 'classic') {
        // Classic mode preview: show a search bar + a 4x2 grid of app tiles (closer to the real classic dashboard).
        const cols = 4;
        const rows = 2;
        const maxTiles = cols * rows;
        const count = Math.min(maxTiles, Math.max(0, apps.length));
        const showTiles = Math.max(4, Math.min(maxTiles, count || maxTiles));

        const innerW = W - pad * 2;
        const searchH = 24;
        const searchY = pad + 30;
        shapes += `<rect x="${pad}" y="${searchY}" width="${innerW}" height="${searchH}" rx="12" fill="rgba(255,255,255,0.06)" stroke="${border}" stroke-width="1"/>`;
        shapes += `<circle cx="${pad + 14}" cy="${searchY + searchH / 2}" r="6" fill="${brand(0.55)}"/>`;
        shapes += `<rect x="${pad + 26}" y="${searchY + 8}" width="${Math.max(40, innerW * 0.48)}" height="8" rx="4" fill="rgba(255,255,255,0.14)"/>`;

        const gap = 8;
        const gridTop = searchY + searchH + 16;
        const footerReserve = 26;
        const gridBottom = H - footerReserve;
        const gridAvailH = Math.max(1, gridBottom - gridTop);
        const tileW = Math.floor((innerW - gap * (cols - 1)) / cols);
        const tileHFromWidth = Math.floor(tileW * 0.86);
        const tileHFromHeight = Math.floor((gridAvailH - gap * (rows - 1)) / rows);
        const tileH = Math.max(22, Math.min(tileHFromWidth, tileHFromHeight));
        const r = Math.max(10, Math.min(16, Math.round(Math.min(tileW, tileH) * 0.16)));

        for (let i = 0; i < showTiles; i += 1) {
          const col = i % cols;
          const row = Math.floor(i / cols);
          const x = pad + col * (tileW + gap);
          const y = gridTop + row * (tileH + gap);
          shapes += `<rect x="${x}" y="${y}" width="${tileW}" height="${tileH}" rx="${r}" fill="rgba(255,255,255,0.08)" stroke="${border}" stroke-width="1"/>`;

          const iconR = Math.max(6, Math.min(10, Math.round(Math.min(tileW, tileH) * 0.22)));
          const iconCx = x + (tileW / 2);
          const iconCy = y + Math.max(iconR + 7, Math.round(tileH * 0.42));
          shapes += `<circle cx="${iconCx.toFixed(2)}" cy="${iconCy.toFixed(2)}" r="${iconR}" fill="${brand(0.55)}"/>`;

          const lineW = Math.max(18, Math.round(tileW * 0.62));
          const lineH = 5;
          const lineX = x + (tileW - lineW) / 2;
          const lineY = y + tileH - 10;
          shapes += `<rect x="${lineX.toFixed(2)}" y="${lineY.toFixed(2)}" width="${lineW}" height="${lineH}" rx="2.5" fill="rgba(255,255,255,0.14)"/>`;
        }

        info = `<text x="${pad}" y="${H - 16}" fill="${sub}" font-size="12" font-family="Inter, system-ui, -apple-system, Segoe UI, Roboto, sans-serif">Apps: ${apps.length} &#8226; Sites: ${sites.length}</text>`;
      } else {
        const tiles = Math.min(12, apps.length || 8);
        const cols = 6;
        const tile = 22;
        const gap = 8;
        const startX = pad;
        const startY = pad + 18;

        for (let i = 0; i < tiles; i += 1) {
          const col = i % cols;
          const row = Math.floor(i / cols);
          const x = startX + col * (tile + gap);
          const y = startY + row * (tile + gap);
          const label = String(apps[i]?.name || '').trim().slice(0, 1).toUpperCase() || '';
          shapes += `<rect x="${x}" y="${y}" width="${tile}" height="${tile}" rx="7" fill="rgba(255,255,255,0.10)" stroke="${border}" stroke-width="1"/>`;
          if (label) {
            shapes += `<text x="${x + tile / 2}" y="${y + tile / 2 + 4}" fill="${text}" font-size="12" font-weight="700" text-anchor="middle" font-family="Inter, system-ui, -apple-system, Segoe UI, Roboto, sans-serif">${escapeSvgText(label)}</text>`;
          }
        }

        info = `<text x="${pad}" y="${H - 16}" fill="${sub}" font-size="12" font-family="Inter, system-ui, -apple-system, Segoe UI, Roboto, sans-serif">Apps: ${apps.length} &#8226; Sites: ${sites.length}</text>`;
      }
    }

    const badge = getDesignModeBadge(design);
    const badgeFill = badge.text === 'Advanced' ? brand(0.22) : 'rgba(255,255,255,0.12)';
    const badgeStroke = badge.text === 'Advanced' ? brand(0.42) : 'rgba(255,255,255,0.16)';

    const svg = `
      <svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
        <defs>
          <linearGradient id="bg" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stop-color="${bg}"/>
            <stop offset="1" stop-color="#111118"/>
          </linearGradient>
        </defs>
        <rect width="${W}" height="${H}" rx="18" fill="url(#bg)"/>
        <rect x="${pad - 1}" y="${pad - 1}" width="${W - (pad - 1) * 2}" height="${H - (pad - 1) * 2}" rx="16" fill="none" stroke="${grid}" stroke-width="1"/>
        <g transform="translate(${W - pad - 24}, ${pad})">
          <rect width="24" height="22" rx="11" fill="${badgeFill}" stroke="${badgeStroke}" stroke-width="1"/>
        </g>
        ${shapes}
      </svg>
    `;

    return svgToDataUrl(svg);
  }

  function buildDesignSnapshot({ includeLinks = true, includeWidgets = true } = {}) {
    const nowIso = new Date().toISOString();
    const settingsSnapshot = { ...runtime.currentSettings };
    // Never store sensitive keys or large libraries inside a design snapshot.
    delete settingsSnapshot.geminiApiKey;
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

      applyBtn.addEventListener('click', () => {
        const sourceMode = runtime.normalizeDashboardMode(design?.data?.settings?.dashboardMode || 'widgets');
        const nextMode = 'widgets';
        const needsReload = false;
        const includesLinks = design?.includes?.links !== false;
        const includesWidgets = design?.includes?.widgets !== false;

        const confirmParts = [
          `Apply design "${design.name}"?`,
          includesLinks ? 'Dashboard shortcuts will be replaced.' : null,
          includesWidgets && sourceMode === 'widgets' ? 'Widget settings and layout will be replaced.' : null,
          sourceMode === 'classic' ? 'This older Classic design will be converted into editable widgets.' : null,
        ].filter(Boolean);
        if (!confirm(confirmParts.join('\n'))) return;

        const globalExisting = runtime.loadStoredSettings(runtime.STORAGE_KEYS.GLOBAL_SETTINGS);
        const classicExistingSettings = runtime.loadStoredSettings(runtime.STORAGE_KEYS.MODE_SETTINGS.classic);
        const widgetsExistingSettings = runtime.loadStoredSettings(runtime.STORAGE_KEYS.MODE_SETTINGS.widgets);
        const classicExistingApps = runtime.safeParseJson(localStorage.getItem(runtime.STORAGE_KEYS.MODE_APPS.classic) || 'null', []);
        const classicExistingSites = runtime.safeParseJson(localStorage.getItem(runtime.STORAGE_KEYS.MODE_SITES.classic) || 'null', []);
        const widgetsExistingApps = runtime.safeParseJson(localStorage.getItem(runtime.STORAGE_KEYS.MODE_APPS.widgets) || 'null', []);
        const widgetsExistingSites = runtime.safeParseJson(localStorage.getItem(runtime.STORAGE_KEYS.MODE_SITES.widgets) || 'null', []);
        const existingWidgetSettings = runtime.safeParseJson(localStorage.getItem(runtime.ONE_BUTTON_WIDGET_SETTINGS_KEY) || 'null', {});
        const existingWidgetLayout = runtime.safeParseJson(localStorage.getItem(runtime.ONE_BUTTON_LAYOUT_KEY) || 'null', {});

        const designSettings = (design?.data?.settings && typeof design.data.settings === 'object') ? design.data.settings : {};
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
            modesNext.widgets.widgetSettings = (design?.data?.widgetSettings && typeof design.data.widgetSettings === 'object') ? design.data.widgetSettings : {};
            modesNext.widgets.widgetLayout = (design?.data?.widgetLayout && typeof design.data.widgetLayout === 'object') ? design.data.widgetLayout : {};
            modesNext.widgets.responsiveLayout = design.data.responsiveLayout === true;
        } else if (sourceMode === 'classic') {
          modesNext.widgets.widgetSettings = {};
          modesNext.widgets.widgetLayout = {};
        }

        runtime.applySettingsData({ version: 2, globalSettings: globalNext, modes: modesNext });
        if (needsReload) location.reload();
      });

      renameBtn.addEventListener('click', () => {
        const nextName = prompt('Rename design:', String(design.name || ''));
        if (nextName == null) return;
        const trimmed = String(nextName).trim();
        if (!trimmed) return;
        const list = runtime.loadDashboardDesigns();
        const idx = list.findIndex((d) => d.id === design.id);
        if (idx < 0) return;
        list[idx] = { ...list[idx], name: trimmed, updatedAt: new Date().toISOString() };
        runtime.saveDashboardDesigns(list);
        renderDesignsUI();
      });

      deleteBtn.addEventListener('click', () => {
        if (!confirm(`Delete design "${design.name}"?`)) return;
        const list = runtime.loadDashboardDesigns().filter((d) => d.id !== design.id);
        runtime.saveDashboardDesigns(list);
        renderDesignsUI();
      });
    });
  }

  function downloadJson(filename, payload) {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(payload, null, 2));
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
      designs: runtime.sanitizeDashboardDesignList(list),
      timestamp: Date.now(),
    };
    downloadJson("dashboard_designs.json", payload);
  }

  function ensureDesignExportModal() {
    if (document.getElementById('design-export-modal')) return;

    const modal = document.createElement('div');
    modal.id = 'design-export-modal';
    modal.setAttribute('aria-hidden', 'true');
    modal.style.cssText = 'position:fixed; inset:0; display:none; align-items:center; justify-content:center; padding:24px; background:rgba(0,0,0,0.7); backdrop-filter: blur(10px); z-index: 2100;';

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

    modal.addEventListener('click', (event) => {
      if (event.target === modal) {
        modal.style.display = 'none';
        modal.setAttribute('aria-hidden', 'true');
      }
    });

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
          <input type="checkbox" data-design-export-check="${escapeSvgText(design.id)}" checked style="width:18px; height:18px; accent-color: var(--brand-color);">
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
      const checks = Array.from(modal.querySelectorAll('input[type=\"checkbox\"][data-design-export-check]'));
      const selected = checks.filter((c) => c instanceof HTMLInputElement && c.checked).length;
      countEl.textContent = String(selected);
    };

    modal.querySelectorAll('input[type="checkbox"][data-design-export-check]').forEach((el) => {
      el.addEventListener('change', updateCount);
    });

    const close = () => {
      modal.style.display = 'none';
      modal.setAttribute('aria-hidden', 'true');
    };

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
          alert('Select at least one design to export.');
          return;
        }
        exportDesignsOnly(selectedDesigns);
        close();
      };
    }

    updateCount();
    modal.style.display = 'flex';
    modal.setAttribute('aria-hidden', 'false');
  }

  function importDesignsOnly(event) {
    const file = event?.target?.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const imported = JSON.parse(e.target.result);
        const incoming = Array.isArray(imported) ? imported : (Array.isArray(imported?.designs) ? imported.designs : null);
        if (!Array.isArray(incoming)) {
          alert('Invalid designs file.');
          return;
        }

        const existing = runtime.loadDashboardDesigns();
        const byId = new Map(existing.map((d) => [String(d.id), d]));
        const sanitizedIncoming = runtime.sanitizeDashboardDesignList(incoming);
        sanitizedIncoming.forEach((d) => {
          byId.set(String(d.id), d);
        });
        const merged = Array.from(byId.values())
          .slice()
          .sort((a, b) => String(b.updatedAt || '').localeCompare(String(a.updatedAt || '')))
          .slice(0, 25);

        runtime.saveDashboardDesigns(merged);
        if (runtime.settingsPanel?.classList?.contains('open')) {
          renderDesignsUI();
        }
        alert(`Imported ${sanitizedIncoming.length} design(s).`);
      } catch (err) {
        alert('Invalid designs file.');
      } finally {
        event.target.value = '';
      }
    };
    reader.readAsText(file);
  }
return { setupSettings, normalizeDesignMode, getDesignModeBadge, escapeSvgText, svgToDataUrl, getWidgetTypeForPreview, buildDesignPreviewDataUrl, buildDesignSnapshot, renderDesignsUI, downloadJson, exportDesignsOnly, ensureDesignExportModal, openDesignExportModal, importDesignsOnly };
}
