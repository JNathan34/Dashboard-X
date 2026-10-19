// =================================================================================
// CONFIGURATION
// =================================================================================

let APPS = [];
let SITES = [];

const DEFAULTS = {
  APPS: [
    { id: 'app-1', name: "YouTube", url: "https://www.youtube.com/", icon: "uil-youtube" },
    { id: 'app-2', name: "Facebook", url: "https://www.facebook.com/", icon: "uil-facebook-f" },
    { id: 'app-3', name: "Amazon", url: "https://www.amazon.co.uk/", icon: "uil-amazon" },
    { id: 'app-5', name: "eBay", url: "https://www.ebay.co.uk/", icon: "uil-shopping-bag" },
    { id: 'app-7', name: "Gmail", url: "https://mail.google.com/", icon: "uil-envelope" },
  ],
  SITES: [
    // Default sites removed
  ],
  BACKGROUND_IMAGES: [
    "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1920&q=80",
    "https://images.unsplash.com/photo-1482192596544-9eb780fc7f66?auto=format&fit=crop&w=1920&q=80",
    "https://images.unsplash.com/photo-1499346030926-9a72daac6c63?auto=format&fit=crop&w=1920&q=80",
    "https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=1920&q=80",
    "https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=1920&q=80",
    "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1920&q=80",
    "https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=1920&q=80",
    "https://images.unsplash.com/photo-1472214103451-9374bd1c798e?auto=format&fit=crop&w=1920&q=80",
    "https://images.unsplash.com/photo-1519501025264-65ba15a82390?auto=format&fit=crop&w=1920&q=80",
    "https://images.unsplash.com/photo-1550684848-fac1c5b4e853?auto=format&fit=crop&w=1920&q=80",
    "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=1920&q=80",
    "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1920&q=80",
    "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1920&q=80",
    "https://images.unsplash.com/photo-1532274402911-5a369e4c4bb5?auto=format&fit=crop&w=1920&q=80",
    "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=1920&q=80",
    "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=1920&q=80",
    "https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?auto=format&fit=crop&w=1920&q=80",
    "https://images.unsplash.com/photo-1477346611705-65d1883cee1e?auto=format&fit=crop&w=1920&q=80",
    "https://images.unsplash.com/photo-1511447333015-45b65e60f6d5?auto=format&fit=crop&w=1920&q=80",
    "https://images.unsplash.com/photo-1518837695005-2083093ee35b?auto=format&fit=crop&w=1920&q=80",
    "https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?auto=format&fit=crop&w=1920&q=80",
    "https://images.unsplash.com/photo-1516339901601-2e1b62dc0c45?auto=format&fit=crop&w=1920&q=80",
    "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=1920&q=80",
    "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1920&q=80",
    "https://images.unsplash.com/photo-1534224039826-c7a0eda0e6b3?auto=format&fit=crop&w=1920&q=80",
    "https://images.unsplash.com/photo-1614850523459-c2f4c699c52e?auto=format&fit=crop&w=1920&q=80",
    "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1920&q=80",
    "https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?auto=format&fit=crop&w=1920&q=80",
    "https://images.unsplash.com/photo-1504608524841-42fe6f032b4b?auto=format&fit=crop&w=1920&q=80",
    "https://images.unsplash.com/photo-1493246507139-91e8fad9978e?auto=format&fit=crop&w=1920&q=80",
    "https://images.unsplash.com/photo-1502082553048-f009c37129b9?auto=format&fit=crop&w=1920&q=80",
    "https://images.unsplash.com/photo-1465146344425-f00d5f5c8f07?auto=format&fit=crop&w=1920&q=80",
    "https://images.unsplash.com/photo-1475924156734-496f6cac6ec1?auto=format&fit=crop&w=1920&q=80",
    "https://images.unsplash.com/photo-1494500764479-0c8f2919a3d8?auto=format&fit=crop&w=1920&q=80",
    "https://images.unsplash.com/photo-1506748686214-e9df14d4d9d0?auto=format&fit=crop&w=1920&q=80"
  ]
};

const CONFIG = {
  COLOR_OPTIONS: ['#5e81ff', '#e57373', '#81c784', '#ffb74d', '#ba68c8', '#4dd0e1', '#009688', '#e91e63', '#673ab7', '#3f51b5', '#cddc39', '#607d8b', '#ff5722', '#795548', '#9e9e9e'],
  AI_MODELS: {
    'gemini-3-pro-preview': 'Gemini 3 Pro Preview',
    'gemini-3-flash-preview': 'Gemini 3 Flash Preview',
    'gemini-2.5-pro': 'Gemini 2.5 Pro',
    'gemini-2.5-flash': 'Gemini 2.5 Flash',
    'gemini-2.5-flash-lite': 'Gemini 2.5 Flash Lite',
    'gemini-2.0-flash': 'Gemini 2.0 Flash',
    'gemini-2.0-flash-lite': 'Gemini 2.0 Flash Lite'
  },
  DEFAULT_SETTINGS: {
    brandColor: '#5e81ff',
    background: "https://images.unsplash.com/photo-1614850523459-c2f4c699c52e?auto=format&fit=crop&w=1920&q=80",
    bgDim: 0.55,
    iconSize: 3,
    useWebsiteIcons: false,
    geminiApiKey: '',
    aiModel: 'gemini-3-flash-preview',
    dashboardMode: 'widgets', // Unified dashboard; legacy mode data remains supported for migration/import.
    // Layout is now simpler, AI chat is nested within Apps
    layout: [],
    timeFormat: '12',
    clockColor: false,
    centerApps: true,
    gridColumns: 4,
    gridSize: 0.5,
    customBackgrounds: [],
    bgMode: 'static', // static, shuffle, cycle
    bgInterval: 'refresh', // refresh, or ms value
    hideFooter: true,
    iconLabelVisibility: 'always', // always | hover | hidden
    iconLabelBubble: false,
    iconLabelColor: '#ffffff',
    iconLabelSize: 0.72,
    searchEngine: 'google', // google | bing | duckduckgo
    showSearchEngineSelector: true,
    showCalendarSearchLauncher: true,
    showAiSearchLauncher: true,
    hideFloatingEditButton: false,
  },
  // Google Cloud Configuration
  GOOGLE: {
    CLIENT_ID: '660239609424-15b3r6pt9mjejffj9roao9l44as08bk1.apps.googleusercontent.com', // Enter your Client ID here (e.g., "123...apps.googleusercontent.com")
    API_KEY: ''    // Enter your API Key here
  }
};

const STORAGE_KEYS = Object.freeze({
  LEGACY_SETTINGS: 'dashboard_settings',
  GLOBAL_SETTINGS: 'dashboard_settings_global',
  MODE_SETTINGS: {
    classic: 'dashboard_settings_classic',
    widgets: 'dashboard_settings_widgets',
  },
  LEGACY_APPS: 'dashboard_apps',
  LEGACY_SITES: 'dashboard_sites',
  MODE_APPS: {
    classic: 'dashboard_apps_classic',
    widgets: 'dashboard_apps_widgets',
  },
  MODE_SITES: {
    classic: 'dashboard_sites_classic',
    widgets: 'dashboard_sites_widgets',
  },
});

const LOCAL_META_KEYS = Object.freeze({
  LAST_MODIFIED: 'dashboard_local_last_modified',
  CLOUD_PUSH_ON_START: 'dashboard_cloud_push_on_start',
});

const escapeHtml = (value) => String(value ?? '')
  .replaceAll('&', '&amp;')
  .replaceAll('<', '&lt;')
  .replaceAll('>', '&gt;')
  .replaceAll('"', '&quot;')
  .replaceAll("'", '&#039;');

// =================================================================================
// RUNTIME ERROR OVERLAY (helps when the dashboard goes blank)
// =================================================================================
(() => {
  let shown = false;
  const ensureOverlay = (title, details) => {
    if (shown) return;
    shown = true;

    const mount = () => {
      const host = document.body || document.documentElement;
      if (!host) return;
      if (document.getElementById('fatal-error-overlay')) return;

      const wrap = document.createElement('div');
      wrap.id = 'fatal-error-overlay';
      wrap.style.cssText = [
        'position:fixed',
        'inset:0',
        'z-index:999999',
        'background:rgba(0,0,0,0.82)',
        'backdrop-filter:blur(8px)',
        'display:flex',
        'align-items:center',
        'justify-content:center',
        'padding:24px',
      ].join(';');

      const card = document.createElement('div');
      card.style.cssText = [
        'width:min(980px, 96vw)',
        'max-height:86vh',
        'overflow:auto',
        'border-radius:18px',
        'border:1px solid rgba(255,255,255,0.14)',
        'background:rgba(20,20,20,0.92)',
        'box-shadow:0 30px 90px rgba(0,0,0,0.55)',
        'color:#fff',
        'font-family:Inter, system-ui, -apple-system, Segoe UI, Roboto, sans-serif',
        'padding:18px 18px 14px 18px',
      ].join(';');

      const header = document.createElement('div');
      header.style.cssText = 'display:flex; align-items:center; justify-content:space-between; gap:12px; margin-bottom:12px;';
      header.innerHTML = `
        <div style="min-width:0;">
          <div style="font-weight:800; font-size:1.05rem; letter-spacing:0.2px;">${title}</div>
          <div style="opacity:0.75; font-size:0.9rem; margin-top:4px;">The dashboard hit a runtime error. The details below help diagnose it.</div>
        </div>
        <button type="button" id="fatal-error-close" style="width:40px; height:40px; border-radius:12px; border:1px solid rgba(255,255,255,0.12); background:rgba(255,255,255,0.06); color:#fff; cursor:pointer;">✕</button>
      `;

      const pre = document.createElement('pre');
      pre.style.cssText = [
        'white-space:pre-wrap',
        'word-break:break-word',
        'background:rgba(0,0,0,0.35)',
        'border:1px solid rgba(255,255,255,0.10)',
        'border-radius:14px',
        'padding:12px',
        'font-size:0.85rem',
        'line-height:1.35',
        'color:rgba(255,255,255,0.9)',
      ].join(';');
      pre.textContent = details;

      const actions = document.createElement('div');
      actions.style.cssText = 'display:flex; flex-wrap:wrap; gap:10px; justify-content:flex-end; margin-top:12px;';
      actions.innerHTML = `
        <button type="button" id="fatal-error-copy" style="padding:10px 12px; border-radius:12px; border:1px solid rgba(255,255,255,0.14); background:rgba(255,255,255,0.06); color:#fff; cursor:pointer;">Copy error</button>
        <button type="button" id="fatal-error-reset" style="padding:10px 12px; border-radius:12px; border:1px solid rgba(255,255,255,0.14); background:rgba(229, 115, 115, 0.18); color:#fff; cursor:pointer;">Reset local data</button>
        <button type="button" id="fatal-error-reload" style="padding:10px 12px; border-radius:12px; border:1px solid rgba(255,255,255,0.14); background:rgba(var(--brand-rgb),0.18); color:#fff; cursor:pointer;">Reload</button>
      `;

      card.appendChild(header);
      card.appendChild(pre);
      card.appendChild(actions);
      wrap.appendChild(card);
      host.appendChild(wrap);

      const close = () => wrap.remove();
      wrap.querySelector('#fatal-error-close')?.addEventListener('click', close);
      wrap.addEventListener('click', (event) => { if (event.target === wrap) close(); });
      wrap.querySelector('#fatal-error-reload')?.addEventListener('click', () => location.reload());
      wrap.querySelector('#fatal-error-reset')?.addEventListener('click', () => {
        const ok = confirm('Reset ALL local dashboard data in this browser? You can re-sync from Google after signing in.');
        if (!ok) return;
        try { localStorage.clear(); } catch (e) { /* ignore */ }
        location.reload();
      });
      wrap.querySelector('#fatal-error-copy')?.addEventListener('click', async () => {
        try {
          await navigator.clipboard.writeText(details);
        } catch (e) {
          // ignore
        }
      });
    };

    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', mount, { once: true });
    } else {
      mount();
    }
  };

  window.addEventListener('error', (event) => {
    // Ignore non-ErrorEvent resource load failures (e.g. blocked third-party scripts).
    if (!(event instanceof ErrorEvent)) return;

    const msg = String(event.message || '').trim();
    const filename = String(event.filename || '').trim();
    const lineno = Number(event.lineno || 0);
    const colno = Number(event.colno || 0);
    const err = event.error;

    // Ignore the common cross-origin "Script error." with no useful context.
    const isGeneric = msg.toLowerCase() === 'script error.' || msg.toLowerCase() === 'script error';
    const hasUsefulLocation = !!filename || lineno > 0 || colno > 0;
    const hasUsefulError = !!(err && (err.stack || err.message));

    if (isGeneric && !hasUsefulLocation && !hasUsefulError) return;

    const details = [
      hasUsefulError ? (err.stack || err.message) : msg,
      hasUsefulLocation ? `\nSource: ${filename || '(unknown)'}:${lineno || 0}:${colno || 0}` : '',
    ].filter(Boolean).join('');

    ensureOverlay('Dashboard Error', details || 'Unknown error');
  });

  window.addEventListener('unhandledrejection', (event) => {
    const reason = event?.reason;
    const hasUseful = !!(reason && (reason.stack || reason.message));
    if (!hasUseful) return;
    const message = reason.stack || String(reason.message || 'Unhandled promise rejection');
    ensureOverlay('Dashboard Error', message);
  });

  window.__dashboardShowErrorOverlay = (details) => {
    ensureOverlay('Dashboard Error', String(details || 'Unknown error'));
  };
})();

const GLOBAL_SETTING_KEYS = new Set([
  'dashboardMode',
  'brandColor',
  'background',
  'bgMode',
  'bgInterval',
  'customBackgrounds',
  'bgDim',
  'timeFormat',
  'clockColor',
  'hideFooter',
  'geminiApiKey',
  'aiModel',
  'searchEngine',
  'showSearchEngineSelector',
]);

// =================================================================================
// MAIN SCRIPT
// =================================================================================
document.addEventListener('DOMContentLoaded', () => {
  try {
  // --- DOM Elements ---
  const searchInput = document.getElementById("main-search");
  const mainContainer = document.getElementById('container');
  const resultsContainer = document.getElementById("autocomplete-results");
  const weatherWidget = document.getElementById('weather-widget');

  // Inject styles for keyboard navigation (to clear hover effects)
  const styleKeyboardNav = document.createElement('style');
  styleKeyboardNav.textContent = `
    #autocomplete-results.using-keyboard .autocomplete-item { pointer-events: none; }
  `;
  document.head.appendChild(styleKeyboardNav);

  document.addEventListener('mousemove', () => {
    if (resultsContainer) resultsContainer.classList.remove('using-keyboard');
  });

  // Create wrapper for alignment to ensure dropdown matches search bar width/position
  const searchWrapper = document.createElement('div');
  searchWrapper.className = 'search-wrapper';
  if (searchInput && searchInput.parentNode) {
    searchInput.parentNode.insertBefore(searchWrapper, searchInput);
    searchWrapper.appendChild(searchInput);
    if (resultsContainer) searchWrapper.appendChild(resultsContainer);
  }

  const SEARCH_ENGINES = Object.freeze({
    google: {
      key: 'google',
      label: 'Google',
      iconUrl: 'https://img.icons8.com/fluency/48/google-logo.png',
      searchUrl: (q) => `https://www.google.com/search?q=${encodeURIComponent(q)}`,
    },
    bing: {
      key: 'bing',
      label: 'Bing',
      iconUrl: 'https://img.icons8.com/fluency/48/bing--v1.png',
      searchUrl: (q) => `https://www.bing.com/search?q=${encodeURIComponent(q)}`,
    },
    duckduckgo: {
      key: 'duckduckgo',
      label: 'DuckDuckGo',
      iconUrl: 'https://img.icons8.com/color/48/duckduckgo--v1.png',
      searchUrl: (q) => `https://duckduckgo.com/?q=${encodeURIComponent(q)}`,
    },
  });

  const normalizeSearchEngineKey = (value) => {
    const raw = String(value || '').trim().toLowerCase();
    if (raw === 'duck' || raw === 'ddg') return 'duckduckgo';
    if (SEARCH_ENGINES[raw]) return raw;
    return 'google';
  };

  const getSearchEngineMeta = (value) => SEARCH_ENGINES[normalizeSearchEngineKey(value)] || SEARCH_ENGINES.google;

  const shouldAutoUpdateSearchPlaceholder = (inputEl) => {
    if (!(inputEl instanceof HTMLInputElement)) return false;
    const ph = String(inputEl.getAttribute('placeholder') || '').trim();
    if (!ph) return true;
    if (/^Search\\s+(Google|Bing|DuckDuckGo)\\.\\.\\.$/i.test(ph)) return true;
    if (/^Search\\s+with\\s+(Google|Bing|DuckDuckGo)\\s+or\\s+enter\\s+address$/i.test(ph)) return true;
    return false;
  };

  const buildDefaultSearchPlaceholder = (engineKey) => {
    const meta = getSearchEngineMeta(engineKey);
    return `Search with ${meta.label} or enter address`;
  };

  const refreshSearchEngineUiForWrapper = (wrapperEl) => {
    if (!(wrapperEl instanceof HTMLElement)) return;
    const inputEl = wrapperEl.querySelector('.searchbox');
    const btn = wrapperEl.querySelector('.search-engine-btn');
    const menu = wrapperEl.querySelector('.search-engine-menu');

    const override = String(wrapperEl.dataset.engineSelectorOverride || '').trim().toLowerCase();
    const showSelector = override === 'on'
      ? true
      : (override === 'off' ? false : (currentSettings.showSearchEngineSelector !== false));
    wrapperEl.classList.toggle('has-engine-selector', showSelector);
    if (btn instanceof HTMLButtonElement) btn.hidden = !showSelector;
    if (menu instanceof HTMLElement) menu.hidden = true;
    wrapperEl.classList.remove('engine-menu-open');

    const meta = getSearchEngineMeta(currentSettings.searchEngine);
    if (btn instanceof HTMLButtonElement) {
      const logo = btn.querySelector('.search-engine-logo');
      if (logo instanceof HTMLImageElement) {
        logo.src = meta.iconUrl;
        logo.alt = meta.label;
      }
      btn.setAttribute('aria-label', `Search engine: ${meta.label}`);
      btn.title = meta.label;
    }

    if (inputEl instanceof HTMLInputElement) {
      if (inputEl.id === 'main-search' || shouldAutoUpdateSearchPlaceholder(inputEl)) {
        inputEl.placeholder = buildDefaultSearchPlaceholder(meta.key);
      }
    }

    if (menu instanceof HTMLElement) {
      menu.querySelectorAll('[data-engine-option]').forEach((optionEl) => {
        if (!(optionEl instanceof HTMLButtonElement)) return;
        optionEl.classList.toggle('active', optionEl.dataset.engineOption === meta.key);
      });
    }
  };

  let searchEngineGlobalCloseBound = false;
  const bindSearchEngineGlobalClose = () => {
    if (searchEngineGlobalCloseBound) return;
    searchEngineGlobalCloseBound = true;

    document.addEventListener('click', (event) => {
      const target = event.target;
      document.querySelectorAll('.search-wrapper.engine-menu-open').forEach((wrapper) => {
        if (!(wrapper instanceof HTMLElement)) return;
        if (target instanceof Node && wrapper.contains(target)) return;
        const menu = wrapper.querySelector('.search-engine-menu');
        if (menu instanceof HTMLElement) menu.hidden = true;
        wrapper.classList.remove('engine-menu-open');
        const btn = wrapper.querySelector('.search-engine-btn');
        if (btn instanceof HTMLButtonElement) btn.setAttribute('aria-expanded', 'false');
      });
    }, true);

    window.addEventListener('keydown', (event) => {
      if (event.key !== 'Escape') return;
      document.querySelectorAll('.search-wrapper.engine-menu-open').forEach((wrapper) => {
        if (!(wrapper instanceof HTMLElement)) return;
        const menu = wrapper.querySelector('.search-engine-menu');
        if (menu instanceof HTMLElement) menu.hidden = true;
        wrapper.classList.remove('engine-menu-open');
        const btn = wrapper.querySelector('.search-engine-btn');
        if (btn instanceof HTMLButtonElement) btn.setAttribute('aria-expanded', 'false');
      });
    });
  };

  const ensureSearchEngineSelectorUi = (wrapperEl, inputEl, { hideAutocompleteOnOpen = false } = {}) => {
    if (!(wrapperEl instanceof HTMLElement) || !(inputEl instanceof HTMLInputElement)) return;
    bindSearchEngineGlobalClose();

    let btn = wrapperEl.querySelector('.search-engine-btn');
    if (!(btn instanceof HTMLButtonElement)) {
      btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'search-engine-btn';
      btn.setAttribute('aria-haspopup', 'menu');
      btn.setAttribute('aria-expanded', 'false');
      btn.innerHTML = `
        <img class="search-engine-logo" src="${SEARCH_ENGINES.google.iconUrl}" alt="Google" loading="lazy" decoding="async">
        <i class="uil uil-angle-down" aria-hidden="true"></i>
      `;
      wrapperEl.insertBefore(btn, inputEl);
    }

    let menu = wrapperEl.querySelector('.search-engine-menu');
    if (!(menu instanceof HTMLElement)) {
      menu = document.createElement('div');
      menu.className = 'search-engine-menu';
      menu.hidden = true;
      menu.setAttribute('role', 'menu');
      menu.innerHTML = Object.values(SEARCH_ENGINES).map((engine) => `
        <button type="button" class="search-engine-option" role="menuitem" data-engine-option="${engine.key}">
          <img class="search-engine-logo" src="${engine.iconUrl}" alt="${engine.label}" loading="lazy" decoding="async">
          <span class="search-engine-option-label">${engine.label}</span>
        </button>
      `).join('');
      wrapperEl.appendChild(menu);
    }

    if (btn.dataset.bound !== 'true') {
      btn.addEventListener('click', () => {
        const override = String(wrapperEl.dataset.engineSelectorOverride || '').trim().toLowerCase();
        const showSelector = override === 'on'
          ? true
          : (override === 'off' ? false : (currentSettings.showSearchEngineSelector !== false));
        if (!showSelector) return;

        const isOpen = wrapperEl.classList.contains('engine-menu-open');
        document.querySelectorAll('.search-wrapper.engine-menu-open').forEach((wrapper) => {
          if (!(wrapper instanceof HTMLElement)) return;
          const otherMenu = wrapper.querySelector('.search-engine-menu');
          if (otherMenu instanceof HTMLElement) otherMenu.hidden = true;
          wrapper.classList.remove('engine-menu-open');
          const otherBtn = wrapper.querySelector('.search-engine-btn');
          if (otherBtn instanceof HTMLButtonElement) otherBtn.setAttribute('aria-expanded', 'false');
        });

        if (hideAutocompleteOnOpen && resultsContainer) {
          resultsContainer.style.display = 'none';
        }

        const nextOpen = !isOpen;
        menu.hidden = !nextOpen;
        wrapperEl.classList.toggle('engine-menu-open', nextOpen);
        btn.setAttribute('aria-expanded', nextOpen ? 'true' : 'false');
      });
      btn.dataset.bound = 'true';
    }

    if (menu.dataset.bound !== 'true') {
      menu.addEventListener('click', (event) => {
        const target = event.target instanceof HTMLElement ? event.target.closest('[data-engine-option]') : null;
        if (!(target instanceof HTMLButtonElement)) return;
        const engineKey = normalizeSearchEngineKey(target.dataset.engineOption);
        updateSetting('searchEngine', engineKey);
        menu.hidden = true;
        wrapperEl.classList.remove('engine-menu-open');
        btn.setAttribute('aria-expanded', 'false');
        inputEl.focus();
      });
      menu.dataset.bound = 'true';
    }

    refreshSearchEngineUiForWrapper(wrapperEl);
  };

  const isScrollNearBottom = (el, thresholdPx = 6) => {
    if (!(el instanceof HTMLElement)) return true;
    const threshold = Number.isFinite(Number(thresholdPx)) ? Math.max(0, Number(thresholdPx)) : 0;
    const distance = el.scrollHeight - el.scrollTop - el.clientHeight;
    return distance <= threshold;
  };

  const settingsIcon = document.getElementById('settings-icon');
  const settingsPanel = document.getElementById('settings-panel');
  const settingsPanelContent = settingsPanel?.querySelector?.('.settings-panel-content') || null;
  const settingsCloseBtnTop = document.getElementById('settings-close-btn-top');
  const settingsSearchInput = document.getElementById('settings-search-input');
  const settingsSearchClearBtn = document.getElementById('settings-search-clear');
  const settingsSearchEmpty = document.getElementById('settings-search-empty');
  const settingsNav = settingsPanel?.querySelector?.('.settings-nav') || null;
  const designNameInput = document.getElementById('design-name-input');
  const designSaveBtn = document.getElementById('design-save-btn');
  const designIncludeLinksToggle = document.getElementById('design-include-links');
  const designIncludeWidgetsToggle = document.getElementById('design-include-widgets');
  const designsListEl = document.getElementById('designs-list');
  const exportDesignsBtn = document.getElementById('export-designs-btn');
  const importDesignsInput = document.getElementById('import-designs-input');
  const widgetPickerModal = document.getElementById('widget-picker-modal');
  const widgetPickerGrid = document.getElementById('widget-picker-grid');
  const widgetPickerCloseBtn = document.getElementById('widget-picker-close-btn');
  const widgetPickerSearchInput = document.getElementById('widget-picker-search');
  const widgetSettingsModal = document.getElementById('widget-settings-modal');
  const widgetSettingsCloseBtn = document.getElementById('widget-settings-close-btn');
  const widgetSettingsTitle = document.getElementById('widget-settings-title');
  const widgetSettingsBody = document.getElementById('widget-settings-body');
  const colorOptionsContainer = document.getElementById('color-options');
  const backgroundOptionsContainer = document.getElementById('background-options');
  
  const newBgUrlInput = document.getElementById('new-bg-url');
  const addBgUrlBtn = document.getElementById('add-bg-url-btn');
  const uploadBgBtn = document.getElementById('upload-bg-btn');
  const bgFileInput = document.getElementById('bg-file-input');
  const customBgList = document.getElementById('custom-bg-list');
  const bgModeSelect = document.getElementById('bg-mode-select');
  const bgIntervalSelect = document.getElementById('bg-interval-select');
  const bgModeButtons = Array.from(document.querySelectorAll('.background-mode-card[data-bg-mode]'));
  const bgIntervalRow = document.getElementById('background-interval-row');
  const customBgStatus = document.getElementById('custom-bg-status');
  const searchEngineSelect = document.getElementById('search-engine-select');
  const searchEngineSelectorToggle = document.getElementById('search-engine-selector-toggle');
  const searchCalendarLauncherToggle = document.getElementById('search-calendar-launcher-toggle');
  const searchAiLauncherToggle = document.getElementById('search-ai-launcher-toggle');
  const classicAppsEditModeBtn = document.getElementById('classic-apps-edit-mode-btn');

  const bgDimSlider = document.getElementById('bg-dim-slider');
  const iconSizeSlider = document.getElementById('icon-size-slider');
  const websiteIconToggle = document.getElementById('website-icon-toggle');
  const openaiApiKeyInput = document.getElementById('openai-api-key');
  const geminiKeyVisibilityBtn = document.getElementById('gemini-key-visibility-btn');
  const exportSettingsBtn = document.getElementById('export-settings-btn');
  const resetDashboardBtn = document.getElementById('reset-dashboard-btn');
  const deleteAllChatsBtn = document.getElementById('delete-all-chats-btn');
  const importSettingsInput = document.getElementById('import-settings-input');

  const appsManagementList = document.getElementById('apps-management-list');
  const sitesManagementList = document.getElementById('sites-management-list');
  const addNewAppBtn = document.getElementById('add-new-app-btn');
  const addNewSiteBtn = document.getElementById('add-new-site-btn');
  const newAppNameInput = document.getElementById('new-app-name');
  const newAppUrlInput = document.getElementById('new-app-url');
  const newAppIconInput = document.getElementById('new-app-icon');
  const newAppIconUploadBtn = document.getElementById('new-app-icon-upload-btn');
  const newAppIconWebsiteBtn = document.getElementById('new-app-icon-website-btn');
  const newAppIconFileInput = document.getElementById('new-app-icon-file');
  const newSiteNameInput = document.getElementById('new-site-name');
  const newSiteUrlInput = document.getElementById('new-site-url');

  // Dynamic elements
  let appsLoop, sitesList, aiChatWidget, calendarWidget, aiChatMessages, aiChatForm, aiChatInput, aiModelSelect;

  let currentSettings = {};
  let classicSitesEditMode = false;
  let classicAppsEditMode = false;
  let classicAppsDrag = null;
  let settingsSearchApplyQuery = null;
  let settingsSearchClearQuery = null;
  let suggestionIndex = -1;
  let originalSearchQuery = '';
  let editingState = { type: null, index: -1 };
  let bgCycleIntervalId = null;
  let timeUpdateTimer = null;

  const normalizeDashboardMode = (value) => {
    const token = String(value || '').trim().toLowerCase();
    if (token === 'classic' || token === 'old') return 'classic';
    return 'widgets';
  };

  const getModeToken = () => (ONE_BUTTON_MODE ? 'widgets' : 'classic');

  const safeParseJson = (raw, fallback) => {
    try {
      const parsed = JSON.parse(raw);
      if (parsed == null) return fallback;
      if (Array.isArray(fallback) && !Array.isArray(parsed)) return fallback;
      if (fallback && typeof fallback === 'object' && !Array.isArray(fallback)
        && (typeof parsed !== 'object' || Array.isArray(parsed))) return fallback;
      return parsed;
    } catch (error) {
      return fallback;
    }
  };

  const loadStoredSettings = (key) => safeParseJson(localStorage.getItem(key) || 'null', {});

  const externalScriptLoads = new Map();

  const loadExternalScriptOnce = (src, globalName) => {
    if (globalName && typeof window[globalName] !== 'undefined') {
      return Promise.resolve(window[globalName]);
    }
    if (externalScriptLoads.has(src)) return externalScriptLoads.get(src);

    const loadPromise = new Promise((resolve, reject) => {
      const scriptEl = document.createElement('script');
      scriptEl.src = src;
      scriptEl.async = true;
      scriptEl.addEventListener('load', () => resolve(globalName ? window[globalName] : true), { once: true });
      scriptEl.addEventListener('error', () => reject(new Error(`Could not load ${src}`)), { once: true });
      document.head.appendChild(scriptEl);
    }).catch((error) => {
      externalScriptLoads.delete(src);
      throw error;
    });

    externalScriptLoads.set(src, loadPromise);
    return loadPromise;
  };

  const ensureAiFormattingLibraries = () => {
    if (!document.querySelector('link[data-ai-highlight-theme]')) {
      const themeEl = document.createElement('link');
      themeEl.rel = 'stylesheet';
      themeEl.href = 'https://cdnjs.cloudflare.com/ajax/libs/highlight.js/11.9.0/styles/atom-one-dark.min.css';
      themeEl.dataset.aiHighlightTheme = 'true';
      document.head.appendChild(themeEl);
    }

    return Promise.allSettled([
      loadExternalScriptOnce('https://cdn.jsdelivr.net/npm/marked@15.0.12/marked.min.js', 'marked'),
      loadExternalScriptOnce('https://cdn.jsdelivr.net/npm/dompurify@3.0.11/dist/purify.min.js', 'DOMPurify'),
      loadExternalScriptOnce('https://cdnjs.cloudflare.com/ajax/libs/highlight.js/11.9.0/highlight.min.js', 'hljs'),
    ]);
  };

  const convertSitesToWidgetApps = (rawApps, rawSites) => {
    const apps = Array.isArray(rawApps)
      ? rawApps.filter((item) => item && typeof item === 'object').map((item) => ({ ...item }))
      : [];
    const sites = Array.isArray(rawSites) ? rawSites : [];
    const usedIds = new Set(apps.map((app) => String(app.id || '').trim()).filter(Boolean));
    const usedUrls = new Set(apps.map((app) => normalizeDashboardUrl(app.url)).filter(Boolean));

    sites.forEach((site, index) => {
      if (!site || typeof site !== 'object') return;
      const url = normalizeDashboardUrl(site.url);
      if (!url || usedUrls.has(url)) return;

      const name = String(site.name || '').trim() || `Website ${index + 1}`;
      const slug = `${name}-${url}`.toLowerCase()
        .replace(/https?:\/\//g, '')
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-+|-+$/g, '')
        .slice(0, 34) || `website-${index + 1}`;
      let id = `app-site-${slug}`;
      let suffix = 2;
      while (usedIds.has(id)) {
        id = `app-site-${slug}-${suffix}`;
        suffix += 1;
      }

      usedIds.add(id);
      usedUrls.add(url);
      apps.push({ id, name, url, icon: 'favicon' });
    });

    return apps;
  };

  function syncSearchLauncherVisibility() {
    const showCalendar = currentSettings.showCalendarSearchLauncher !== false
      && currentSettings.showCalendarSearchLauncher !== 'false';
    const showAi = currentSettings.showAiSearchLauncher !== false
      && currentSettings.showAiSearchLauncher !== 'false';
    document.querySelectorAll('.classic-search-launchers').forEach((launchers) => {
      const calendarBtn = launchers.querySelector('.classic-calendar-launcher');
      const aiBtn = launchers.querySelector('.classic-ai-launcher');
      if (calendarBtn instanceof HTMLElement) calendarBtn.hidden = !showCalendar;
      if (aiBtn instanceof HTMLElement) aiBtn.hidden = !showAi;
      launchers.hidden = !showCalendar && !showAi;
    });
    if (searchCalendarLauncherToggle instanceof HTMLInputElement) searchCalendarLauncherToggle.checked = showCalendar;
    if (searchAiLauncherToggle instanceof HTMLInputElement) searchAiLauncherToggle.checked = showAi;
  }

  const buildClassicDashboardWidgetLayout = (apps, availableWidth = window.innerWidth) => {
    const stride = 89;
    const viewportWidth = Math.max(360, Number(availableWidth) || Number(window.innerWidth) || 1280);
    const layout = {};
    const unitsForPixels = (pixels) => Math.max(1, (Math.max(77, pixels) + 12) / stride);
    const place = (id, x, y, widthPx, heightPx) => {
      layout[id] = {
        x: Math.max(0, x),
        y: Math.max(0, y),
        w: Number(unitsForPixels(widthPx).toFixed(4)),
        h: Number(unitsForPixels(heightPx).toFixed(4)),
      };
    };

    const isCompact = viewportWidth < 1100;
    const isPhone = viewportWidth < 520;
    const clockWidth = Math.min(620, viewportWidth * 0.82);
    place('widget-time', (viewportWidth - clockWidth) / 2, isPhone ? 60 : isCompact ? 0 : 20, clockWidth, isPhone ? 90 : 110);

    const searchWidth = isCompact
      ? Math.max(300, viewportWidth * 0.78)
      : Math.min(1240, Math.max(300, viewportWidth * 0.72));
    place('widget-search', (viewportWidth - searchWidth) / 2, isPhone ? 238 : isCompact ? 198 : 144, searchWidth, 77);

    const weatherWidth = Math.min(180, Math.max(150, viewportWidth * 0.24));
    const weatherX = isCompact ? (viewportWidth - weatherWidth) / 2 : Math.max(12, viewportWidth - weatherWidth - 20);
    // Keep a full grid unit between the compact weather and search widgets.
    // Their layout boxes are 77px tall even though the classic weather pill
    // is visually shorter, so an overlap here causes collision resolution to
    // move the weather widget away from its intended position.
    place('widget-weather', weatherX, isPhone ? 160 : isCompact ? 120 : 20, weatherWidth, 77);

    const appGap = 20;
    const compactAvailableWidth = Math.max(280, viewportWidth - 80);
    const compactColumns = Math.max(
      2,
      Math.min(4, Math.floor((compactAvailableWidth + appGap) / (150 + appGap)))
    );
    const compactCardWidth = Math.min(
      205,
      (compactAvailableWidth - ((compactColumns - 1) * appGap)) / compactColumns
    );
    const appWidthPx = isCompact ? Math.max(132, compactCardWidth) : 184;
    const appHeightPx = isCompact ? 140 : 140;
    const appsPerRow = isCompact
      ? compactColumns
      : Math.max(1, Math.min(5, Math.floor((viewportWidth - 40 + appGap) / (appWidthPx + appGap))));
    const rowWidth = (appsPerRow * appWidthPx) + ((appsPerRow - 1) * appGap);
    const firstX = Math.max(20, (viewportWidth - rowWidth) / 2);
    const firstY = isPhone ? 349 : isCompact ? 309 : 239;

    (Array.isArray(apps) ? apps : []).forEach((app, index) => {
      const id = String(app?.id || '').trim();
      if (!id) return;
      place(
        id,
        firstX + ((index % appsPerRow) * (appWidthPx + appGap)),
        firstY + (Math.floor(index / appsPerRow) * (appHeightPx + appGap)),
        appWidthPx,
        appHeightPx
      );
    });

    return layout;
  };

  const applyClassicWidgetAppearancePreset = (rawSettings, apps) => {
    const settings = rawSettings && typeof rawSettings === 'object' ? { ...rawSettings } : {};
    settings['widget-time'] = {
      ...(settings['widget-time'] || {}),
      fontSize: 5,
      showSeconds: true,
      showDate: true,
      dateFormat: 'long',
      classicStyle: true,
      showBorder: false,
      transparency: 1,
      removed: false,
    };
    settings['widget-search'] = {
      ...(settings['widget-search'] || {}),
      classicStyle: true,
      showBorder: false,
      transparency: 1,
      removed: false,
    };
    settings['widget-weather'] = {
      ...(settings['widget-weather'] || {}),
      classicStyle: true,
      view: 'summary',
      autoDetailBySize: false,
      detailLevel: 'normal',
      fontScale: 1,
      showBorder: true,
      transparency: 0.65,
      removed: false,
    };
    (Array.isArray(apps) ? apps : []).forEach((app) => {
      const id = String(app?.id || '').trim();
      if (!id) return;
      settings[id] = {
        ...(settings[id] || {}),
        classicStyle: true,
        iconScale: 0.82,
        labelBubble: 'off',
        labelSizeMode: 'custom',
        labelSize: 1.05,
        showBorder: true,
        transparency: 0.65,
      };
    });
    return settings;
  };

  const restoreClassicDashboardAsWidgets = (classicSettings, widgetSettings, classicApps, classicSites) => {
    const unifiedApps = convertSitesToWidgetApps(classicApps, classicSites);
    localStorage.setItem(STORAGE_KEYS.MODE_SETTINGS.widgets, JSON.stringify({ ...widgetSettings, ...classicSettings, centerApps: true }));
    localStorage.setItem(STORAGE_KEYS.MODE_APPS.widgets, JSON.stringify(unifiedApps));
    localStorage.setItem(STORAGE_KEYS.MODE_SITES.widgets, JSON.stringify([]));
    localStorage.setItem('dashboard_single_button_layout', JSON.stringify(buildClassicDashboardWidgetLayout(unifiedApps)));

    const savedWidgetSettings = applyClassicWidgetAppearancePreset(
      safeParseJson(localStorage.getItem('dashboard_single_widget_settings') || 'null', {}),
      unifiedApps
    );
    localStorage.setItem('dashboard_single_widget_settings', JSON.stringify(savedWidgetSettings));
    localStorage.setItem('dashboard_classic_responsive_layout', '1');
    return unifiedApps;
  };

  const migrateSeparatedStorageIfNeeded = () => {
    const hasGlobal = !!localStorage.getItem(STORAGE_KEYS.GLOBAL_SETTINGS);
    const hasClassic = !!localStorage.getItem(STORAGE_KEYS.MODE_SETTINGS.classic);
    const hasWidgets = !!localStorage.getItem(STORAGE_KEYS.MODE_SETTINGS.widgets);

    if (!hasGlobal || !hasClassic || !hasWidgets) {
      const legacy = loadStoredSettings(STORAGE_KEYS.LEGACY_SETTINGS);
      const global = {};
      const mode = {};
      Object.entries(legacy || {}).forEach(([key, value]) => {
        if (GLOBAL_SETTING_KEYS.has(key)) global[key] = value;
        else mode[key] = value;
      });

      if (!hasGlobal) {
        localStorage.setItem(STORAGE_KEYS.GLOBAL_SETTINGS, JSON.stringify({ ...global }));
      }
      if (!hasClassic) {
        localStorage.setItem(STORAGE_KEYS.MODE_SETTINGS.classic, JSON.stringify({ ...mode }));
      }
      if (!hasWidgets) {
        localStorage.setItem(STORAGE_KEYS.MODE_SETTINGS.widgets, JSON.stringify({ ...mode }));
      }
    }

    const hasClassicApps = !!localStorage.getItem(STORAGE_KEYS.MODE_APPS.classic);
    const hasWidgetsApps = !!localStorage.getItem(STORAGE_KEYS.MODE_APPS.widgets);
    const hasClassicSites = !!localStorage.getItem(STORAGE_KEYS.MODE_SITES.classic);
    const hasWidgetsSites = !!localStorage.getItem(STORAGE_KEYS.MODE_SITES.widgets);

    if (!hasClassicApps || !hasWidgetsApps || !hasClassicSites || !hasWidgetsSites) {
      const legacyApps = safeParseJson(localStorage.getItem(STORAGE_KEYS.LEGACY_APPS) || 'null', null);
      const legacySites = safeParseJson(localStorage.getItem(STORAGE_KEYS.LEGACY_SITES) || 'null', null);

      if (!hasClassicApps && legacyApps != null) {
        localStorage.setItem(STORAGE_KEYS.MODE_APPS.classic, JSON.stringify(legacyApps));
      }
      if (!hasWidgetsApps && legacyApps != null) {
        localStorage.setItem(STORAGE_KEYS.MODE_APPS.widgets, JSON.stringify(legacyApps));
      }
      if (!hasClassicSites && legacySites != null) {
        localStorage.setItem(STORAGE_KEYS.MODE_SITES.classic, JSON.stringify(legacySites));
      }
      if (!hasWidgetsSites && legacySites != null) {
        localStorage.setItem(STORAGE_KEYS.MODE_SITES.widgets, JSON.stringify(legacySites));
      }
    }
  };

  const normalizeDashboardUrl = (value) => {
    const raw = String(value || '').trim();
    if (!raw) return '';
    if (/^(?:#|\.{1,2}\/|\/)/.test(raw)) return raw;
    if (/^[a-zA-Z]:[\\/]/.test(raw)) return raw;
    if (/^[a-zA-Z][a-zA-Z\d+.-]*:\/\//.test(raw)) return raw;
    if (/^(?:mailto|tel|sms|data|blob|about|chrome|edge|brave|opera|vivaldi|file):/i.test(raw)) return raw;
    if (raw.startsWith('//')) return `https:${raw}`;

    const isLocalhost = /^(?:localhost|127\.0\.0\.1|\[::1\])(?::\d+)?(?:\/|$)/i.test(raw);
    const isIpAddress = /^(?:\d{1,3}\.){3}\d{1,3}(?::\d+)?(?:\/|$)/.test(raw);
    const scheme = (isLocalhost || isIpAddress) ? 'http' : 'https';
    return `${scheme}://${raw}`;
  };

  const migrateToUnifiedDashboard = () => {
    const globalSettings = loadStoredSettings(STORAGE_KEYS.GLOBAL_SETTINGS);
    const classicSettings = loadStoredSettings(STORAGE_KEYS.MODE_SETTINGS.classic);
    const widgetSettings = loadStoredSettings(STORAGE_KEYS.MODE_SETTINGS.widgets);
    const classicApps = safeParseJson(localStorage.getItem(STORAGE_KEYS.MODE_APPS.classic) || 'null', []);
    const classicSites = safeParseJson(localStorage.getItem(STORAGE_KEYS.MODE_SITES.classic) || 'null', []);
    const widgetApps = safeParseJson(localStorage.getItem(STORAGE_KEYS.MODE_APPS.widgets) || 'null', []);
    const widgetSites = safeParseJson(localStorage.getItem(STORAGE_KEYS.MODE_SITES.widgets) || 'null', []);
    const savedWidgetLayout = safeParseJson(localStorage.getItem('dashboard_single_button_layout') || 'null', {});
    const savedWidgetAppearance = safeParseJson(localStorage.getItem('dashboard_single_widget_settings') || 'null', {});
    const storedMode = String(globalSettings.dashboardMode || '').trim();
    const previousMode = storedMode
      ? normalizeDashboardMode(storedMode)
      : ((classicApps.length > 0 || classicSites.length > 0) && widgetApps.length === 0 && widgetSites.length === 0
        ? 'classic'
        : 'widgets');

    const needsV1Repair = !!localStorage.getItem('dashboard_unified_migration_v1')
      && !localStorage.getItem('dashboard_unified_migration_v2')
      && widgetApps.length === 0
      && (classicApps.length > 0 || classicSites.length > 0);
    const classicUnifiedForComparison = convertSitesToWidgetApps(classicApps, classicSites);
    const widgetUrlSet = new Set(widgetApps.map((app) => normalizeDashboardUrl(app?.url)).filter(Boolean));
    const sameShortcutSet = classicUnifiedForComparison.length === widgetApps.length
      && classicUnifiedForComparison.every((app) => widgetUrlSet.has(normalizeDashboardUrl(app?.url)));
    const needsClassicAppearanceRepair = !!localStorage.getItem('dashboard_unified_migration_v1')
      && !localStorage.getItem('dashboard_unified_migration_v3')
      && sameShortcutSet
      && classicUnifiedForComparison.length > 0;
    const needsClassicFineTune = !!localStorage.getItem('dashboard_unified_migration_v3')
      && !localStorage.getItem('dashboard_unified_migration_v4')
      && sameShortcutSet
      && classicUnifiedForComparison.length > 0;
    const needsClassicPixelTune = !!localStorage.getItem('dashboard_unified_migration_v4')
      && !localStorage.getItem('dashboard_unified_migration_v5')
      && sameShortcutSet
      && classicUnifiedForComparison.length > 0;
    const needsClassicGridRepair = !!localStorage.getItem('dashboard_unified_migration_v5')
      && !localStorage.getItem('dashboard_unified_migration_v6')
      && sameShortcutSet
      && classicUnifiedForComparison.length > 0;
    const needsResponsiveClassicRepair = !!localStorage.getItem('dashboard_unified_migration_v6')
      && !localStorage.getItem('dashboard_unified_migration_v7')
      && sameShortcutSet
      && classicUnifiedForComparison.length > 0;
    const needsCompactClassicRepair = !!localStorage.getItem('dashboard_unified_migration_v7')
      && !localStorage.getItem('dashboard_unified_migration_v8')
      && sameShortcutSet
      && classicUnifiedForComparison.length > 0;
    const needsEmptyFirstLoadRepair = !localStorage.getItem('dashboard_unified_migration_v9')
      && widgetApps.length === 0
      && widgetSites.length === 0
      && Object.keys(savedWidgetLayout).every((id) => id === 'widget-search')
      && Object.keys(savedWidgetAppearance).every((id) => id === 'widget-search')
      && savedWidgetAppearance?.['widget-search']?.removed !== true;

    if (!hadPersistedDashboardData || needsEmptyFirstLoadRepair) {
      // A fresh browser has no intentional empty state. Seed the complete
      // dashboard before migration can turn missing shortcut storage into [].
      restoreClassicDashboardAsWidgets({}, {}, DEFAULTS.APPS, []);
    } else if (previousMode === 'classic' || needsV1Repair || needsClassicAppearanceRepair || needsClassicFineTune || needsClassicPixelTune || needsClassicGridRepair || needsResponsiveClassicRepair || needsCompactClassicRepair) {
      restoreClassicDashboardAsWidgets(classicSettings, widgetSettings, classicApps, classicSites);
    } else {
      const unifiedApps = convertSitesToWidgetApps(widgetApps, widgetSites);
      localStorage.setItem(STORAGE_KEYS.MODE_APPS.widgets, JSON.stringify(unifiedApps));
    }

    globalSettings.dashboardMode = 'widgets';
    localStorage.setItem(STORAGE_KEYS.GLOBAL_SETTINGS, JSON.stringify(globalSettings));
    localStorage.setItem('dashboard_unified_migration_v1', String(Date.now()));
    localStorage.setItem('dashboard_unified_migration_v2', String(Date.now()));
    localStorage.setItem('dashboard_unified_migration_v3', String(Date.now()));
    localStorage.setItem('dashboard_unified_migration_v4', String(Date.now()));
    localStorage.setItem('dashboard_unified_migration_v5', String(Date.now()));
    localStorage.setItem('dashboard_unified_migration_v6', String(Date.now()));
    localStorage.setItem('dashboard_unified_migration_v7', String(Date.now()));
    localStorage.setItem('dashboard_unified_migration_v8', String(Date.now()));
    localStorage.setItem('dashboard_unified_migration_v9', String(Date.now()));
  };

  const hadPersistedDashboardData = [
    STORAGE_KEYS.LEGACY_SETTINGS,
    STORAGE_KEYS.GLOBAL_SETTINGS,
    STORAGE_KEYS.MODE_SETTINGS.classic,
    STORAGE_KEYS.MODE_SETTINGS.widgets,
    STORAGE_KEYS.LEGACY_APPS,
    STORAGE_KEYS.LEGACY_SITES,
    STORAGE_KEYS.MODE_APPS.classic,
    STORAGE_KEYS.MODE_APPS.widgets,
    STORAGE_KEYS.MODE_SITES.classic,
    STORAGE_KEYS.MODE_SITES.widgets,
    'dashboard_single_button_layout',
    'dashboard_single_widget_settings',
  ].some((key) => localStorage.getItem(key) !== null);

  migrateSeparatedStorageIfNeeded();

  migrateToUnifiedDashboard();

  const persistedGlobalSettings = loadStoredSettings(STORAGE_KEYS.GLOBAL_SETTINGS);
  let ONE_BUTTON_MODE = true;
  const SNAP_UNIT_PX = 77;
  const SNAP_GAP_PX = 12;
  const SNAP_STRIDE_PX = SNAP_UNIT_PX + SNAP_GAP_PX;
  const ONE_BUTTON_DEFAULT_APP = Object.freeze({
    id: 'app-single',
    name: 'Google',
    url: 'https://www.google.com/',
    icon: 'uil-search',
  });
  const ONE_BUTTON_SEARCH_WIDGET_ID = 'widget-search';
  const ONE_BUTTON_TIME_WIDGET_ID = 'widget-time';
  const ONE_BUTTON_DATE_WIDGET_ID = 'widget-date';
  const ONE_BUTTON_ANALOG_WIDGET_ID = 'widget-analog';
  const ONE_BUTTON_AI_WIDGET_ID = 'widget-ai';
  const ONE_BUTTON_AI_LAUNCHER_WIDGET_ID = 'widget-ai-launcher';
  const ONE_BUTTON_IMAGE_WIDGET_ID = 'widget-image';
  const ONE_BUTTON_TEXT_WIDGET_ID = 'widget-text';
  const ONE_BUTTON_NOTES_WIDGET_ID = 'widget-notes';
  const ONE_BUTTON_TODO_WIDGET_ID = 'widget-todo';
  const ONE_BUTTON_TIMER_WIDGET_ID = 'widget-timer';
  const ONE_BUTTON_COUNTDOWN_WIDGET_ID = 'widget-countdown';
  const ONE_BUTTON_ALARM_WIDGET_ID = 'widget-alarm';
  const ONE_BUTTON_CALCULATOR_WIDGET_ID = 'widget-calculator';
  const ONE_BUTTON_LEGACY_CLOCK_WIDGET_ID = 'widget-clock';
  const ONE_BUTTON_WEATHER_WIDGET_ID = 'widget-weather';
  const ONE_BUTTON_CALENDAR_WIDGET_ID = 'widget-calendar';
  const ONE_BUTTON_LAYOUT_KEY = 'dashboard_single_button_layout';
  const ONE_BUTTON_WIDGET_SETTINGS_KEY = 'dashboard_single_widget_settings';

  document.body.classList.toggle('one-button-mode', ONE_BUTTON_MODE);
  document.documentElement.style.setProperty('--snap-unit', `${SNAP_UNIT_PX}px`);
  document.documentElement.style.setProperty('--snap-gap', `${SNAP_GAP_PX}px`);
  document.documentElement.style.setProperty('--snap-stride', `${SNAP_STRIDE_PX}px`);
  document.documentElement.style.setProperty('--snap-move-step', `${SNAP_STRIDE_PX}px`);
  document.documentElement.style.setProperty('--snap-dot-opacity', '0.35');

  const OneButtonEditor = {
    isEditMode: false,
    deleteMode: false,
    draggedDuringGesture: false,
    toggleBtn: null,
    addBtn: null,
    deleteBtn: null,
    moveHandler: null,
    upHandler: null,
    resizeBound: false,
    resizeFrame: 0,
    pickerBound: false,
    settingsBound: false,
    aiFullscreenEscapeBound: false,
    overlayDismissBound: false,
    interaction: null,
    layoutById: {},
    widgetSettingsById: {},
    activeSettingsWidgetId: null,
    initialized: false,
    snapScale: 0.5,
    snapUnitPx: SNAP_UNIT_PX,
    snapGapPx: SNAP_GAP_PX,
    snapStridePx: SNAP_STRIDE_PX,
    moveStepPx: SNAP_STRIDE_PX,
    aiTypingTokens: {},
    timerTickersById: {},
    countdownTickersById: {},
    countdownRingTickersById: {},
    alarmTickersById: {},
    alarmRingTickersById: {},
    imageCarouselTickersById: {},
    alarmAudioCtx: null,

    normalizeGridScale(value) {
      const numeric = Number(value);
      if (!Number.isFinite(numeric)) return 0.5;
      if (numeric <= 0) return 0;
      if (numeric <= 0.1) return 0.1;
      if (numeric <= 0.2) return 0.2;
      if (numeric <= 0.5) return 0.5;
      return 1;
    },

    setGridScale(value) {
      const normalizedScale = this.normalizeGridScale(value);
      const stepPx = normalizedScale === 0 ? 0 : SNAP_STRIDE_PX * normalizedScale;

      this.snapScale = normalizedScale;
      this.snapUnitPx = SNAP_UNIT_PX;
      this.snapGapPx = SNAP_GAP_PX;
      this.snapStridePx = SNAP_STRIDE_PX;
      this.moveStepPx = stepPx;

      document.documentElement.style.setProperty('--snap-move-step', `${Math.max(1, stepPx)}px`);
      document.documentElement.style.setProperty('--snap-dot-opacity', normalizedScale === 0 ? '0' : '0.35');

      if (ONE_BUTTON_MODE && this.initialized && typeof this.refresh === 'function') {
        this.refresh({ persistLayout: false });
      }
    },

    init() {
      if (!ONE_BUTTON_MODE) return;
      this.setGridScale(currentSettings.gridSize ?? 0.5);

      this.toggleBtn = document.getElementById('single-button-edit-btn');
      if (this.toggleBtn && this.toggleBtn.dataset.bound !== 'true') {
        this.toggleBtn.addEventListener('click', () => this.setEditMode(!this.isEditMode));
        this.toggleBtn.dataset.bound = 'true';
      }

      this.addBtn = document.getElementById('single-button-add-btn');
      if (this.addBtn && this.addBtn.dataset.bound !== 'true') {
        this.addBtn.addEventListener('click', () => this.openAddWidgetPanel());
        this.addBtn.dataset.bound = 'true';
      }

      this.deleteBtn = document.getElementById('single-button-delete-btn');
      if (this.deleteBtn && this.deleteBtn.dataset.bound !== 'true') {
        this.deleteBtn.addEventListener('click', () => {
          const willEnable = !this.deleteMode;
          if (willEnable) {
            const ok = confirm('Delete mode: click widgets to delete them. This cannot be undone. Continue?');
            if (!ok) return;
          }
          this.setDeleteMode(willEnable);
        });
        this.deleteBtn.dataset.bound = 'true';
      }

      this.bindWidgetPickerEvents();
      this.bindWidgetSettingsEvents();
      this.loadLayout();
      this.loadWidgetSettings();
      this.applyClassicResponsiveLayout({ persist: true });

      if (this.isWidgetRemoved(ONE_BUTTON_SEARCH_WIDGET_ID)) {
        const legacySearchEl = document.getElementById('search');
        legacySearchEl?.remove();
        const savedSearchEl = this.getWidgetById(ONE_BUTTON_SEARCH_WIDGET_ID);
        savedSearchEl?.remove();
        if (this.layoutById?.[ONE_BUTTON_SEARCH_WIDGET_ID]) {
          delete this.layoutById[ONE_BUTTON_SEARCH_WIDGET_ID];
          this.saveLayout();
        }
      } else {
        this.ensureSearchWidget();
      }
      this.ensureSavedUtilityWidgets();
      if (localStorage.getItem('dashboard_classic_responsive_layout') === '1') {
        this.ensureTimeWidget(ONE_BUTTON_TIME_WIDGET_ID);
        this.ensureWeatherWidget(ONE_BUTTON_WEATHER_WIDGET_ID);
      }
      // Apply the complete saved/responsive layout synchronously so the first
      // visible frame is already correct.
      this.syncWidgetLayouts({ persistLayout: false });
      this.initialized = true;

      if (!this.resizeBound) {
        window.addEventListener('resize', () => {
          if (this.resizeFrame) cancelAnimationFrame(this.resizeFrame);
          this.resizeFrame = requestAnimationFrame(() => {
            this.resizeFrame = 0;
            if (this.applyClassicResponsiveLayout({ persist: false })) this.refresh();
            else this.refresh({ persistLayout: false });
          });
        });
        this.resizeBound = true;
      }
    },

    applyClassicResponsiveLayout(options = {}) {
      if (localStorage.getItem('dashboard_classic_responsive_layout') !== '1') return false;
      const preset = buildClassicDashboardWidgetLayout(APPS);
      this.layoutById = { ...this.layoutById, ...preset };
      if (options.persist === true) this.saveLayout();
      return true;
    },

    getContainer() {
      return document.getElementById('container');
    },

    getLoop() {
      return document.getElementById('apps-loop');
    },

    getSearchWidget() {
      return this.getWidgetsByType('search')[0] || null;
    },

    getTimeWidget() {
      return this.getWidgetsByType('time')[0] || null;
    },

    getDateWidget() {
      return this.getWidgetsByType('date')[0] || null;
    },

    getAnalogClockWidget() {
      return this.getWidgetsByType('analog')[0] || null;
    },

    getLegacyClockWidget() {
      return document.getElementById('clock-widget');
    },

    getWeatherWidget() {
      return this.getWidgetsByType('weather')[0] || document.getElementById('weather-widget');
    },

    getCalendarWidget() {
      return this.getWidgetsByType('calendar')[0] || document.getElementById('calendar-widget');
    },

    getCalendarPrimaryWidget() {
      const calendars = this.getWidgetsByType('calendar');
      return calendars.find((widget) => widget.dataset.calendarPrimary === 'true')
        || this.getWidgetById(ONE_BUTTON_CALENDAR_WIDGET_ID)
        || calendars[0] || document.getElementById('calendar-widget');
    },

    getWidgetsByType(widgetType) {
      return Array.from(document.querySelectorAll(`#apps .one-button-widget[data-widget-type="${widgetType}"][data-id]`));
    },

    getWidgets() {
      const appWidgets = Array.from(this.getLoop()?.querySelectorAll('.apps-item[data-id]') || []);
      const utilityWidgets = Array.from(document.querySelectorAll('#apps .one-button-widget[data-id]'));
      return [...appWidgets, ...utilityWidgets];
    },

    getContainerRect() {
      const container = this.getContainer();
      if (!container) return null;
      return container.getBoundingClientRect();
    },

    shouldUseCompactResponsiveLayout(rect) {
      if (!rect) return false;
      // Freeform layouts are saved as desktop pixel coordinates. At narrower
      // widths, display a separate flow layout instead of clamping every item
      // to the right edge and then scattering it during collision resolution.
      return Object.values(this.layoutById).some((layout) => {
        if (!layout || typeof layout !== 'object') return false;
        const right = (Number(layout.x) || 0) + this.unitsToPixels(layout.w);
        return right > rect.width;
      });
    },

    buildCompactResponsiveLayout(rect, widgets) {
      if (!this.shouldUseCompactResponsiveLayout(rect)) return null;

      const preset = buildClassicDashboardWidgetLayout(APPS, rect.width);
      const widgetIds = new Set(
        widgets
          .map((widgetEl) => String(widgetEl?.dataset?.id || '').trim())
          .filter(Boolean)
      );
      const responsiveLayouts = {};

      Object.entries(preset).forEach(([id, layout]) => {
        if (widgetIds.has(id)) responsiveLayouts[id] = layout;
      });

      const presetBottom = Object.values(responsiveLayouts).reduce(
        (bottom, layout) => Math.max(bottom, Number(layout.y) + this.unitsToPixels(layout.h)),
        0
      );
      const pagePadding = rect.width < 520 ? 16 : 20;
      const itemGap = rect.width < 520 ? 12 : 20;
      const availableWidth = Math.max(this.snapUnitPx, rect.width - (pagePadding * 2));
      let cursorX = pagePadding;
      let cursorY = presetBottom + itemGap;
      let rowHeight = 0;

      const remainingWidgets = widgets
        .filter((widgetEl) => {
          const id = String(widgetEl?.dataset?.id || '').trim();
          return id && !responsiveLayouts[id];
        })
        .sort((first, second) => {
          const firstLayout = this.layoutById[String(first?.dataset?.id || '')] || {};
          const secondLayout = this.layoutById[String(second?.dataset?.id || '')] || {};
          return ((Number(firstLayout.y) || 0) - (Number(secondLayout.y) || 0))
            || ((Number(firstLayout.x) || 0) - (Number(secondLayout.x) || 0));
        });

      remainingWidgets.forEach((widgetEl) => {
        const id = String(widgetEl.dataset.id || '').trim();
        const saved = this.layoutById[id] || this.getDefaultLayout(widgetEl, id, rect, responsiveLayouts);
        const savedWidth = this.unitsToPixels(saved?.w);
        const savedHeight = this.unitsToPixels(saved?.h);
        const widthPx = Math.min(availableWidth, Math.max(this.snapUnitPx, savedWidth));
        const heightPx = Math.max(this.snapUnitPx, savedHeight);

        if (cursorX > pagePadding && cursorX + widthPx > rect.width - pagePadding) {
          cursorX = pagePadding;
          cursorY += rowHeight + itemGap;
          rowHeight = 0;
        }

        const occupiesFullRow = widthPx > (availableWidth - itemGap) / 2;
        if (occupiesFullRow && cursorX > pagePadding) {
          cursorX = pagePadding;
          cursorY += rowHeight + itemGap;
          rowHeight = 0;
        }

        const x = occupiesFullRow
          ? pagePadding + ((availableWidth - widthPx) / 2)
          : cursorX;
        responsiveLayouts[id] = {
          x,
          y: cursorY,
          w: Number(((widthPx + this.snapGapPx) / this.snapStridePx).toFixed(4)),
          h: Number(((heightPx + this.snapGapPx) / this.snapStridePx).toFixed(4)),
        };

        rowHeight = Math.max(rowHeight, heightPx);
        if (occupiesFullRow) {
          cursorX = pagePadding;
          cursorY += rowHeight + itemGap;
          rowHeight = 0;
        } else {
          cursorX += widthPx + itemGap;
        }
      });

      return responsiveLayouts;
    },

    isSearchWidget(widgetEl) {
      return widgetEl?.dataset?.widgetType === 'search';
    },

    isTimeWidget(widgetEl) {
      return widgetEl?.dataset?.widgetType === 'time';
    },

    isDateWidget(widgetEl) {
      return widgetEl?.dataset?.widgetType === 'date';
    },

    isAnalogClockWidget(widgetEl) {
      return widgetEl?.dataset?.widgetType === 'analog';
    },

    isAiWidget(widgetEl) {
      return widgetEl?.dataset?.widgetType === 'ai';
    },

    isImageWidget(widgetEl) {
      return widgetEl?.dataset?.widgetType === 'image';
    },

    isTextWidget(widgetEl) {
      return widgetEl?.dataset?.widgetType === 'text';
    },

    isNotesWidget(widgetEl) {
      return widgetEl?.dataset?.widgetType === 'notes';
    },

    isTodoWidget(widgetEl) {
      return widgetEl?.dataset?.widgetType === 'todo';
    },

    isTimerWidget(widgetEl) {
      return widgetEl?.dataset?.widgetType === 'timer';
    },

    isCountdownWidget(widgetEl) {
      return widgetEl?.dataset?.widgetType === 'countdown';
    },

    isAlarmWidget(widgetEl) {
      return widgetEl?.dataset?.widgetType === 'alarm';
    },

    isCalculatorWidget(widgetEl) {
      return widgetEl?.dataset?.widgetType === 'calculator';
    },

    isWeatherWidget(widgetEl) {
      return widgetEl?.dataset?.widgetType === 'weather';
    },

    isCalendarWidget(widgetEl) {
      return widgetEl?.dataset?.widgetType === 'calendar';
    },

    buildResizeHandle(label = 'Resize widget') {
      const resizeHandle = document.createElement('button');
      resizeHandle.type = 'button';
      resizeHandle.className = 'single-resize-handle';
      resizeHandle.setAttribute('aria-label', label);
      resizeHandle.title = 'Drag corner to resize';
      resizeHandle.innerHTML = '<span aria-hidden="true">+</span>';
      return resizeHandle;
    },

    buildSettingsHandle(label = 'Widget settings') {
      const settingsHandle = document.createElement('button');
      settingsHandle.type = 'button';
      settingsHandle.className = 'single-settings-handle';
      settingsHandle.setAttribute('aria-label', label);
      settingsHandle.title = 'Widget settings';
      settingsHandle.innerHTML = '<i class="uil uil-cog" aria-hidden="true"></i>';
      return settingsHandle;
    },

    inferWidgetType(widgetEl) {
      if (!widgetEl) return '';
      if (widgetEl.classList.contains('apps-item')) return 'app';
      return String(widgetEl.dataset.widgetType || '').trim();
    },

    getUtilityWidgetTypeFromId(widgetId) {
      const id = String(widgetId || '').trim();
      if (!id.startsWith('widget-')) return '';
      if (id === ONE_BUTTON_SEARCH_WIDGET_ID || id.startsWith(`${ONE_BUTTON_SEARCH_WIDGET_ID}-`)) return 'search';
      if (id === ONE_BUTTON_TIME_WIDGET_ID || id.startsWith(`${ONE_BUTTON_TIME_WIDGET_ID}-`)) return 'time';
      if (id === ONE_BUTTON_DATE_WIDGET_ID || id.startsWith(`${ONE_BUTTON_DATE_WIDGET_ID}-`)) return 'date';
      if (id === ONE_BUTTON_ANALOG_WIDGET_ID || id.startsWith(`${ONE_BUTTON_ANALOG_WIDGET_ID}-`)) return 'analog';
      if (id === ONE_BUTTON_AI_WIDGET_ID || id.startsWith(`${ONE_BUTTON_AI_WIDGET_ID}-`)) return 'ai';
      if (id === ONE_BUTTON_IMAGE_WIDGET_ID || id.startsWith(`${ONE_BUTTON_IMAGE_WIDGET_ID}-`)) return 'image';
      if (id === ONE_BUTTON_TEXT_WIDGET_ID || id.startsWith(`${ONE_BUTTON_TEXT_WIDGET_ID}-`)) return 'text';
      if (id === ONE_BUTTON_NOTES_WIDGET_ID || id.startsWith(`${ONE_BUTTON_NOTES_WIDGET_ID}-`)) return 'notes';
      if (id === ONE_BUTTON_TODO_WIDGET_ID || id.startsWith(`${ONE_BUTTON_TODO_WIDGET_ID}-`)) return 'todo';
      if (id === ONE_BUTTON_TIMER_WIDGET_ID || id.startsWith(`${ONE_BUTTON_TIMER_WIDGET_ID}-`)) return 'timer';
      if (id === ONE_BUTTON_COUNTDOWN_WIDGET_ID || id.startsWith(`${ONE_BUTTON_COUNTDOWN_WIDGET_ID}-`)) return 'countdown';
      if (id === ONE_BUTTON_ALARM_WIDGET_ID || id.startsWith(`${ONE_BUTTON_ALARM_WIDGET_ID}-`)) return 'alarm';
      if (id === ONE_BUTTON_CALCULATOR_WIDGET_ID || id.startsWith(`${ONE_BUTTON_CALCULATOR_WIDGET_ID}-`)) return 'calculator';
      if (id === ONE_BUTTON_WEATHER_WIDGET_ID || id.startsWith(`${ONE_BUTTON_WEATHER_WIDGET_ID}-`)) return 'weather';
      if (id === ONE_BUTTON_CALENDAR_WIDGET_ID || id.startsWith(`${ONE_BUTTON_CALENDAR_WIDGET_ID}-`)) return 'calendar';
      return '';
    },

    buildUtilityWidgetId(widgetType) {
      const baseByType = {
        search: ONE_BUTTON_SEARCH_WIDGET_ID,
        time: ONE_BUTTON_TIME_WIDGET_ID,
        date: ONE_BUTTON_DATE_WIDGET_ID,
        analog: ONE_BUTTON_ANALOG_WIDGET_ID,
        ai: ONE_BUTTON_AI_WIDGET_ID,
        image: ONE_BUTTON_IMAGE_WIDGET_ID,
        text: ONE_BUTTON_TEXT_WIDGET_ID,
        notes: ONE_BUTTON_NOTES_WIDGET_ID,
        todo: ONE_BUTTON_TODO_WIDGET_ID,
        timer: ONE_BUTTON_TIMER_WIDGET_ID,
        countdown: ONE_BUTTON_COUNTDOWN_WIDGET_ID,
        alarm: ONE_BUTTON_ALARM_WIDGET_ID,
        calculator: ONE_BUTTON_CALCULATOR_WIDGET_ID,
        weather: ONE_BUTTON_WEATHER_WIDGET_ID,
        calendar: ONE_BUTTON_CALENDAR_WIDGET_ID,
      };
      const baseId = baseByType[widgetType];
      if (!baseId) return '';

      const exists = (candidateId) => (
        !!this.getWidgetById(candidateId)
        || !!this.layoutById[candidateId]
        || APPS.some((app) => String(app?.id || '').trim() === candidateId)
      );

      if (!exists(baseId)) return baseId;
      let suffix = 2;
      while (exists(`${baseId}-${suffix}`)) suffix += 1;
      return `${baseId}-${suffix}`;
    },

    getWidgetTypeById(widgetId) {
      if (!widgetId) return '';
      const utilityType = this.getUtilityWidgetTypeFromId(widgetId);
      if (utilityType) return utilityType;
      if (String(widgetId).trim() === ONE_BUTTON_DEFAULT_APP.id) return 'app';
      return APPS.some((app) => String(app?.id || '').trim() === widgetId) ? 'app' : '';
    },

    getWidgetById(widgetId) {
      if (!widgetId) return null;
      return this.getWidgets().find((widget) => String(widget?.dataset?.id || '').trim() === widgetId) || null;
    },

    getWidgetLabel(widgetId, widgetType = '') {
      if (widgetType === 'app') {
        const app = APPS.find((item) => String(item?.id || '').trim() === widgetId)
          || (widgetId === ONE_BUTTON_DEFAULT_APP.id ? ONE_BUTTON_DEFAULT_APP : null);
        if (app?.name) return app.name;
      }
      if (widgetType === 'search') return 'Search';
      if (widgetType === 'time') return 'Time';
      if (widgetType === 'date') return 'Date';
      if (widgetType === 'analog') return 'Analog Clock';
      if (widgetType === 'ai') return 'AI Chat';
      if (widgetType === 'image') return 'Image';
      if (widgetType === 'text') return 'Text';
      if (widgetType === 'notes') {
        const settings = this.getWidgetSettings(widgetId, 'notes');
        return String(settings.title || 'Notes').trim() || 'Notes';
      }
      if (widgetType === 'todo') {
        const settings = this.getWidgetSettings(widgetId, 'todo');
        return String(settings.title || 'To-do').trim() || 'To-do';
      }
      if (widgetType === 'timer') {
        const settings = this.getWidgetSettings(widgetId, 'timer');
        return String(settings.title || 'Stopwatch').trim() || 'Stopwatch';
      }
      if (widgetType === 'countdown') {
        const settings = this.getWidgetSettings(widgetId, 'countdown');
        return String(settings.title || 'Timer').trim() || 'Timer';
      }
      if (widgetType === 'alarm') {
        const settings = this.getWidgetSettings(widgetId, 'alarm');
        return String(settings.title || 'Alarm').trim() || 'Alarm';
      }
      if (widgetType === 'calculator') {
        const settings = this.getWidgetSettings(widgetId, 'calculator');
        return String(settings.title || 'Calculator').trim() || 'Calculator';
      }
      if (widgetType === 'weather') return 'Weather';
      if (widgetType === 'calendar') return 'Calendar';
      return 'Widget';
    },

    getDefaultWidgetSettings(widgetType) {
      switch (widgetType) {
        case 'app':
          return {
            iconSource: 'default',
            customIcon: '',
            iconText: '',
            iconScale: 1,
            labelText: '',
            labelVisibility: 'global', // global | always | hover | hidden
            labelBubble: 'global', // global | on | off
            labelColorMode: 'global', // global | custom
            labelColor: '#ffffff',
            labelSizeMode: 'global', // global | custom
            labelSize: 0.72,
            showBackground: true,
            showBorder: true,
            transparency: 0.65,
          };
        case 'search':
          return {
            placeholder: 'Search Google...',
            fontSize: 1,
            textColor: '',
            showEngineSelector: 'global', // global | on | off
            showBackground: true,
            showBorder: true,
            transparency: 0.65,
          };
        case 'time':
          return {
            fontFamily: 'inherit',
            fontSize: 0,
            color: '',
            timeFormat: 'global',
            showSeconds: true,
            showDate: false,
            dateFormat: 'long',
            showBackground: true,
            showBorder: true,
            transparency: 0.65,
          };
        case 'date':
          return {
            fontFamily: 'inherit',
            fontSize: 0,
            color: '',
            dateFormat: 'long',
            showBackground: true,
            showBorder: true,
            transparency: 0.65,
          };
        case 'analog':
          return {
            showSeconds: true,
            showNumbers: true,
            accentColor: '',
            showBackground: true,
            showBorder: true,
            transparency: 0.65,
          };
        case 'ai':
          return {
            title: 'AI Chat',
            placeholder: 'Ask something...',
            fontScale: 1,
            model: '',
            typingSpeed: 16,
            showBackground: true,
            showBorder: true,
            transparency: 0.65,
            chatHistory: [],
            conversations: [],
            activeConversationId: '',
          };
        case 'image':
          return {
            imageUrl: '',
            imageUrls: '',
            carouselEnabled: false,
            carouselIntervalSec: 12,
            carouselShuffle: false,
            imageFit: 'cover',
            imageOpacity: 1,
            showBackground: true,
            showBorder: true,
            transparency: 0.65,
          };
        case 'text':
          return {
            text: 'Custom Text',
            fontFamily: 'inherit',
            fontSize: 1,
            fontWeight: '600',
            textAlign: 'center',
            textColor: '',
            showBackground: true,
            showBorder: true,
            transparency: 0.65,
          };
        case 'notes':
          return {
            title: 'Notes',
            placeholder: 'Write a note...',
            text: '',
            html: '',
            notes: [],
            activeNoteId: '',
            fontScale: 1,
            showBackground: true,
            showBorder: true,
            transparency: 0.65,
          };
        case 'todo':
          return {
            title: 'To-do',
            placeholder: 'Add a task...',
            items: [],
            showCompleted: true,
            fontScale: 1,
            showBackground: true,
            showBorder: true,
            transparency: 0.65,
          };
        case 'timer':
          return {
            title: 'Stopwatch',
            fontScale: 1,
            elapsedMs: 0,
            running: false,
            startedAt: 0,
            showBackground: true,
            showBorder: true,
            transparency: 0.65,
          };
        case 'countdown':
          return {
            title: 'Timer',
            fontScale: 1,
            durationMs: 5 * 60 * 1000,
            remainingMs: 5 * 60 * 1000,
            running: false,
            endsAt: 0,
            ringing: false,
            ringStartedAt: 0,
            showBackground: true,
            showBorder: true,
            transparency: 0.65,
          };
        case 'alarm':
          return {
            title: 'Alarm',
            fontScale: 1,
            time: '07:00',
            enabled: false,
            ringing: false,
            lastFiredKey: '',
            showBackground: true,
            showBorder: true,
            transparency: 0.65,
          };
        case 'calculator':
          return {
            title: 'Calculator',
            fontScale: 1,
            expression: '',
            result: '',
            showBackground: true,
            showBorder: true,
            transparency: 0.65,
          };
        case 'weather':
          return {
            fontScale: 1,
            textColor: '',
            temperatureUnit: 'c',
            view: 'summary',
            autoDetailBySize: true,
            detailLevel: 'normal',
            showBackground: true,
            showBorder: true,
            transparency: 0.65,
          };
        case 'calendar':
          return {
            fontScale: 1,
            accentColor: '',
            showSearch: true,
            showBackground: true,
            showBorder: true,
            transparency: 0.65,
          };
        default:
          return {};
      }
    },

    loadWidgetSettings() {
      this.widgetSettingsById = {};
      try {
        const raw = localStorage.getItem(ONE_BUTTON_WIDGET_SETTINGS_KEY);
        if (!raw) return;
        const parsed = JSON.parse(raw);
        if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return;
        this.widgetSettingsById = parsed;

        let migrated = false;
        Object.values(this.widgetSettingsById).forEach((settings) => {
          if (!settings || typeof settings !== 'object') return;
          if (!Object.prototype.hasOwnProperty.call(settings, 'showBackground')) return;
          if (settings.showBackground === false) {
            settings.transparency = 1;
          }
          delete settings.showBackground;
          migrated = true;
        });
        if (migrated) this.saveWidgetSettings();
      } catch (error) {
        this.widgetSettingsById = {};
      }
    },

    saveWidgetSettings() {
      try {
        localStorage.setItem(ONE_BUTTON_WIDGET_SETTINGS_KEY, JSON.stringify(this.widgetSettingsById));
        CloudManager.scheduleSave();
      } catch (error) {
        // ignore
      }
    },

    getWidgetSettings(widgetId, widgetType = '') {
      const type = widgetType || this.getWidgetTypeById(widgetId);
      const defaults = this.getDefaultWidgetSettings(type);
      const saved = this.widgetSettingsById[widgetId] && typeof this.widgetSettingsById[widgetId] === 'object'
        ? this.widgetSettingsById[widgetId]
        : {};
      return { ...defaults, ...saved };
    },

    isWidgetRemoved(widgetId) {
      const id = String(widgetId || '').trim();
      if (!id) return false;
      return this.widgetSettingsById?.[id]?.removed === true;
    },

    setWidgetSettings(widgetId, patch, widgetType = '') {
      if (!widgetId || !patch || typeof patch !== 'object') return;
      const type = widgetType || this.getWidgetTypeById(widgetId);
      const previous = this.getWidgetSettings(widgetId, type);
      const next = { ...previous, ...patch };
      delete next.showBackground;
      this.widgetSettingsById[widgetId] = next;
      this.saveWidgetSettings();

      const widgetEl = this.getWidgetById(widgetId);
      if (widgetEl) this.applyWidgetSettings(widgetEl);

      if (type === 'time' || type === 'date') {
        updateTime();
      }
      if (type === 'weather' && weatherDataCache) {
        renderWeatherSummaryFromCache();
      }
      if (type === 'calendar') {
        const widgetEl = this.getWidgetById(widgetId) || this.getCalendarPrimaryWidget();
        const searchContainer = widgetEl?.querySelector('.calendar-search-container, #calendar-search-container');
        const searchToggleBtn = widgetEl?.querySelector('.calendar-search-toggle, #calendar-search-toggle');
        const isPrimaryCalendar = widgetId === ONE_BUTTON_CALENDAR_WIDGET_ID;
        if (searchContainer instanceof HTMLElement && (!isPrimaryCalendar || next.showSearch === false)) {
          searchContainer.style.display = 'none';
        }
        if (searchToggleBtn instanceof HTMLElement) {
          searchToggleBtn.style.display = (!isPrimaryCalendar || next.showSearch === false) ? 'none' : '';
        }
      }
    },

    clearWidgetSettings(widgetId) {
      if (!widgetId) return;
      if (this.widgetSettingsById[widgetId]) {
        delete this.widgetSettingsById[widgetId];
        this.saveWidgetSettings();
      }
      const widgetEl = this.getWidgetById(widgetId);
      if (widgetEl) this.applyWidgetSettings(widgetEl);
      updateTime();
      if (weatherDataCache) renderWeatherSummaryFromCache();
    },

    canDeleteWidget(widgetId, widgetType = '') {
      const id = String(widgetId || '').trim();
      if (!id) return false;
      const type = widgetType || this.getWidgetTypeById(id);

      if (type === 'app') {
        return APPS.some((app) => String(app?.id || '').trim() === id);
      }

      return !!this.getUtilityWidgetTypeFromId(id);
    },

    deleteWidget(widgetId, widgetType = '') {
      const id = String(widgetId || '').trim();
      if (!id) return false;
      const type = widgetType || this.getWidgetTypeById(id);
      if (!this.canDeleteWidget(id, type)) return false;

      // Once customized, the default preset must not recreate deleted widgets
      // during the next resize or startup.
      localStorage.removeItem('dashboard_classic_responsive_layout');

      if (this.interaction?.widgetId === id) {
        if (this.moveHandler) window.removeEventListener('pointermove', this.moveHandler);
        if (this.upHandler) {
          window.removeEventListener('pointerup', this.upHandler);
          window.removeEventListener('pointercancel', this.upHandler);
        }
        this.moveHandler = null;
        this.upHandler = null;
        this.interaction.widgetEl?.classList.remove('is-dragging', 'is-resizing');
        this.interaction = null;
        this.draggedDuringGesture = false;
      }

      if (type === 'app') {
        const index = APPS.findIndex((app) => String(app?.id || '').trim() === id);
        if (index >= 0) {
          const widgetEl = this.getWidgetById(id);
          widgetEl?.remove();
          APPS.splice(index, 1);
          saveLinks();
          if (typeof renderLinkManagementUI === 'function') renderLinkManagementUI();
        }
      } else if (type === 'search' && id === ONE_BUTTON_SEARCH_WIDGET_ID) {
        // Primary search widget is special: allow "deleting" it by persisting a removed flag,
        // otherwise OneButtonEditor.init() would recreate it on reload.
        const widgetEl = this.getWidgetById(id) || document.getElementById('search');
        widgetEl?.remove();

        const prev = (this.widgetSettingsById?.[id] && typeof this.widgetSettingsById[id] === 'object')
          ? this.widgetSettingsById[id]
          : {};
        this.widgetSettingsById[id] = { ...prev, removed: true };
        this.saveWidgetSettings();
      } else {
        const widgetEl = this.getWidgetById(id);
        widgetEl?.remove();
      }

      if (this.layoutById?.[id]) {
        delete this.layoutById[id];
        this.saveLayout();
      }
      if (this.widgetSettingsById?.[id]) {
        // Keep the removed flag for the primary search widget.
        if (!(type === 'search' && id === ONE_BUTTON_SEARCH_WIDGET_ID)) {
          delete this.widgetSettingsById[id];
          this.saveWidgetSettings();
        }
      }

      this.closeWidgetSettingsPanel();
      if (type === 'calendar') {
        const remaining = this.getCalendarPrimaryWidget();
        if (remaining) this.ensureCalendarWidget(remaining.dataset.id);
      }
      this.refresh();
      return true;
    },

    bindWidgetSettingsEvents() {
      if (this.settingsBound) return;

      if (widgetSettingsCloseBtn) {
        widgetSettingsCloseBtn.addEventListener('click', () => this.closeWidgetSettingsPanel());
      }
      if (widgetSettingsModal) {
        widgetSettingsModal.addEventListener('click', (event) => {
          if (event.target === widgetSettingsModal) {
            this.closeWidgetSettingsPanel();
          }
        });
      }
      window.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && widgetSettingsModal?.classList.contains('open')) {
          this.closeWidgetSettingsPanel();
        }
      });

      this.settingsBound = true;
    },

    openWidgetSettingsPanel(widgetEl) {
      const targetWidget = widgetEl || null;
      const widgetId = String(targetWidget?.dataset?.id || '').trim();
      const widgetType = this.inferWidgetType(targetWidget);
      if (!widgetId || !widgetType || !widgetSettingsModal || !widgetSettingsBody) return;

      if (this.deleteMode) this.setDeleteMode(false);
      settingsPanel?.classList.remove('open');
      this.closeAddWidgetPanel();
      this.activeSettingsWidgetId = widgetId;
      this.renderWidgetSettingsPanel(widgetId, widgetType);
      widgetSettingsModal.classList.add('open');
      widgetSettingsModal.setAttribute('aria-hidden', 'false');
    },

    closeWidgetSettingsPanel() {
      if (!widgetSettingsModal) return;
      widgetSettingsModal.classList.remove('open');
      widgetSettingsModal.setAttribute('aria-hidden', 'true');
      this.activeSettingsWidgetId = null;
    },

    buildCommonAppearanceSettingsMarkup() {
      return `
        <div class="widget-settings-divider"></div>
        <div class="widget-settings-grid">
          <div class="widget-settings-group">
            <label>Show Border</label>
            <label class="widget-settings-check">
              <input type="checkbox" data-setting="showBorder">
              <span>Enabled</span>
            </label>
          </div>
          <div class="widget-settings-group">
            <label>Transparency</label>
            <input type="range" min="0" max="1" step="0.05" data-setting="transparency">
            <p class="widget-settings-note">0 = solid, 1 = transparent</p>
          </div>
        </div>
      `;
    },

    renderWidgetSettingsPanel(widgetId, widgetType) {
      if (!widgetSettingsBody || !widgetSettingsTitle) return;
      const label = this.getWidgetLabel(widgetId, widgetType);
      const settings = this.getWidgetSettings(widgetId, widgetType);
      const aiModelOptions = Object.entries(CONFIG.AI_MODELS)
        .map(([value, name]) => `<option value="${value}">${name}</option>`)
        .join('');
      const globalAiModelName = CONFIG.AI_MODELS[currentSettings.aiModel] || currentSettings.aiModel || 'Default';
      widgetSettingsTitle.textContent = `${label} Settings`;

      if (widgetType === 'app') {
        const app = APPS.find((item) => String(item?.id || '').trim() === widgetId)
          || (widgetId === ONE_BUTTON_DEFAULT_APP.id ? ONE_BUTTON_DEFAULT_APP : null);
        widgetSettingsBody.innerHTML = `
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
        widgetSettingsBody.innerHTML = `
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
        widgetSettingsBody.innerHTML = `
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
        widgetSettingsBody.innerHTML = `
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
        widgetSettingsBody.innerHTML = `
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
        widgetSettingsBody.innerHTML = `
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
        widgetSettingsBody.innerHTML = `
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
        widgetSettingsBody.innerHTML = `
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
        widgetSettingsBody.innerHTML = `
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
        widgetSettingsBody.innerHTML = `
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
        widgetSettingsBody.innerHTML = `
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
        widgetSettingsBody.innerHTML = `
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
        widgetSettingsBody.innerHTML = `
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
        widgetSettingsBody.innerHTML = `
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
        widgetSettingsBody.innerHTML = `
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
        widgetSettingsBody.innerHTML = `
          <div class="widget-settings-grid">
            <div class="widget-settings-group">
              <label>Content Scale</label>
              <input type="range" min="0.8" max="1.35" step="0.05" data-setting="fontScale">
            </div>
            <div class="widget-settings-group">
              <label>Accent Color</label>
              <input type="color" class="settings-input widget-color-input" data-setting="accentColor">
            </div>
            ${widgetId === ONE_BUTTON_CALENDAR_WIDGET_ID ? `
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
        widgetSettingsBody.innerHTML = '<p class="widget-settings-note">No custom settings available for this widget.</p>';
      }

      widgetSettingsBody.insertAdjacentHTML('beforeend', this.buildCommonAppearanceSettingsMarkup());
      widgetSettingsBody.insertAdjacentHTML('beforeend', `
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
      if (!widgetSettingsBody) return;
      const inputs = Array.from(widgetSettingsBody.querySelectorAll('[data-setting]'));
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
        const iconSourceInput = widgetSettingsBody.querySelector('[data-setting="iconSource"]');
        const iconSourceGroups = Array.from(widgetSettingsBody.querySelectorAll('[data-icon-source]'));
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

        const appIndex = APPS.findIndex((app) => String(app?.id || '').trim() === widgetId);
        if (appIndex !== -1) {
          const nameInput = widgetSettingsBody.querySelector('[data-app-setting="name"]');
          const urlInput = widgetSettingsBody.querySelector('[data-app-setting="url"]');
          const targetNote = widgetSettingsBody.querySelector('.widget-settings-app-target');

          const syncUi = () => {
            const currentApp = APPS[appIndex];
            const nextName = String(currentApp?.name || '').trim() || 'App shortcut';
            if (widgetSettingsTitle) widgetSettingsTitle.textContent = `${nextName} Settings`;
            if (targetNote instanceof HTMLElement) targetNote.textContent = `Target: ${nextName}`;
          };

          const applyAppPatch = (patch) => {
            APPS[appIndex] = { ...APPS[appIndex], ...patch };
            saveLinks();
            rerenderAllLinks();
            syncUi();
          };

          if (nameInput instanceof HTMLInputElement) {
            nameInput.value = String(APPS[appIndex]?.name || '');
            nameInput.addEventListener('change', () => {
              const nextName = nameInput.value.trim() || 'App shortcut';
              applyAppPatch({ name: nextName });
            });
          }

          if (urlInput instanceof HTMLInputElement) {
            urlInput.value = String(APPS[appIndex]?.url || '');
            urlInput.addEventListener('change', () => {
              const normalized = normalizeDashboardUrl(urlInput.value);
              if (!normalized) {
                alert('Please enter a valid URL.');
                urlInput.value = String(APPS[appIndex]?.url || '');
                return;
              }
              urlInput.value = normalized;
              applyAppPatch({ url: normalized });
            });
          }

          syncUi();
        }

        const labelSizeModeSelect = widgetSettingsBody.querySelector('[data-setting="labelSizeMode"]');
        const labelSizeInput = widgetSettingsBody.querySelector('[data-setting="labelSize"]');
        const labelColorModeSelect = widgetSettingsBody.querySelector('[data-setting="labelColorMode"]');
        const labelColorInput = widgetSettingsBody.querySelector('[data-setting="labelColor"]');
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
            const dataUrl = await readIconFileAsDataUrl(file);
            const iconInput = widgetSettingsBody.querySelector('[data-setting="customIcon"]');
            const iconSourceInput = widgetSettingsBody.querySelector('[data-setting="iconSource"]');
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
        const carouselToggle = widgetSettingsBody.querySelector('[data-setting="carouselEnabled"]');
        const carouselGroup = widgetSettingsBody.querySelector('[data-image-carousel]');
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
              const dataUrl = await readIconFileAsDataUrl(file);
              if (dataUrl) uploaded.push(dataUrl);
            }
            if (uploaded.length === 0) return;

            const firstUrl = uploaded[0];
            const imageUrlInput = widgetSettingsBody.querySelector('[data-setting="imageUrl"]');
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

              const carouselToggle = widgetSettingsBody.querySelector('[data-setting="carouselEnabled"]');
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
        const autoDetailInput = widgetSettingsBody.querySelector('[data-setting="autoDetailBySize"]');
        const fixedDetailInput = widgetSettingsBody.querySelector('[data-setting="detailLevel"]');
        const viewSelect = widgetSettingsBody.querySelector('[data-setting="view"]');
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
    },

    bindSimpleSearchInput(searchWidgetEl) {
      if (!searchWidgetEl) return;
      const inputEl = searchWidgetEl.querySelector('.searchbox');
      if (!(inputEl instanceof HTMLInputElement)) return;
      if (inputEl.id === 'main-search' || inputEl.dataset.simpleSearchBound === 'true') return;

      const wrapperEl = inputEl.closest('.search-wrapper');
      if (wrapperEl instanceof HTMLElement) {
        ensureSearchEngineSelectorUi(wrapperEl, inputEl);
      }

      inputEl.dataset.simpleSearchBound = 'true';
      inputEl.addEventListener('keydown', (event) => {
        if (event.key !== 'Enter') return;
        event.preventDefault();
        performSearch(inputEl.value.trim(), inputEl);
      });
    },

    ensureSearchWidget(widgetId = ONE_BUTTON_SEARCH_WIDGET_ID) {
      const appsSection = document.getElementById('apps');
      if (!appsSection) return null;

      if (widgetId === ONE_BUTTON_SEARCH_WIDGET_ID && this.isWidgetRemoved(widgetId)) {
        const removedEl = this.getWidgetById(widgetId) || document.getElementById('search');
        removedEl?.remove();
        return null;
      }

      let searchWidget = this.getWidgetById(widgetId);
      if (!searchWidget && widgetId === ONE_BUTTON_SEARCH_WIDGET_ID) {
        searchWidget = document.getElementById('search');
      }
      if (!searchWidget) {
        searchWidget = document.createElement('section');
        searchWidget.className = 'searchbar one-button-search-widget one-button-widget';
        searchWidget.innerHTML = `
          <label class="visually-hidden">Search Google</label>
          <div class="search-wrapper">
            <input type="text" class="searchbox" placeholder="Search Google..." autocomplete="off">
          </div>
        `;
        appsSection.appendChild(searchWidget);
      } else if (searchWidget.parentElement !== appsSection) {
        appsSection.appendChild(searchWidget);
      }

      if (widgetId === ONE_BUTTON_SEARCH_WIDGET_ID && !searchWidget.id) {
        searchWidget.id = 'search';
      }

      searchWidget.classList.add('one-button-search-widget', 'one-button-widget');
      searchWidget.dataset.widgetType = 'search';
      searchWidget.dataset.id = widgetId;

      if (widgetId === ONE_BUTTON_SEARCH_WIDGET_ID && !searchWidget.querySelector('.classic-search-launchers')) {
        const launchers = document.createElement('div');
        launchers.className = 'classic-search-launchers';
        launchers.innerHTML = `
          <button type="button" class="view-toggle-btn classic-calendar-launcher" aria-label="Toggle calendar" aria-pressed="false" title="Calendar"><i class="uil uil-calendar-alt" aria-hidden="true"></i></button>
          <button type="button" class="view-toggle-btn classic-ai-launcher" aria-label="Toggle AI assistant" aria-pressed="false" title="AI Assistant"><i class="uil uil-robot" aria-hidden="true"></i></button>
        `;
        const wrapper = searchWidget.querySelector('.search-wrapper');
        searchWidget.insertBefore(launchers, wrapper || searchWidget.firstChild);

        launchers.querySelector('.classic-calendar-launcher')?.addEventListener('click', (event) => {
          event.preventDefault();
          event.stopPropagation();
          const button = event.currentTarget;
          const existingWidget = this.getCalendarWidget();
          const id = existingWidget?.dataset?.id || this.buildUtilityWidgetId('calendar');
          const widgetEl = id ? this.ensureCalendarWidget(id) : null;
          if (!(widgetEl instanceof HTMLElement)) return;
          document.querySelectorAll('#apps .one-button-ai-widget.fullscreen').forEach((aiWidget) => {
            aiWidget.classList.remove('fullscreen');
            const icon = aiWidget.querySelector('.one-button-ai-fullscreen-btn i');
            icon?.classList.remove('uil-compress-arrows');
            icon?.classList.add('uil-expand-arrows-alt');
          });
          widgetEl?.classList.remove('launcher-collapsed');
          widgetEl.dataset.launcherOverlay = 'true';
          widgetEl.classList.add('fullscreen');
          const calendarFullscreenIcon = widgetEl.querySelector('.calendar-fullscreen-btn i');
          calendarFullscreenIcon?.classList.remove('uil-expand-arrows-alt');
          calendarFullscreenIcon?.classList.add('uil-compress-arrows');
          document.body.classList.add('ai-chat-fullscreen');
          if (button instanceof HTMLButtonElement) button.setAttribute('aria-pressed', 'true');
        });
        launchers.querySelector('.classic-ai-launcher')?.addEventListener('click', (event) => {
          event.preventDefault();
          event.stopPropagation();
          const button = event.currentTarget;
          const existingWidget = this.getWidgetsByType('ai')[0];
          const id = existingWidget?.dataset?.id || this.buildUtilityWidgetId('ai');
          const widgetEl = id ? this.ensureAiChatWidget(id) : null;
          if (!(widgetEl instanceof HTMLElement)) return;
          document.querySelectorAll('#apps .one-button-calendar-widget.fullscreen').forEach((calendarWidget) => {
            calendarWidget.classList.remove('fullscreen');
            const icon = calendarWidget.querySelector('.calendar-fullscreen-btn i');
            icon?.classList.remove('uil-compress-arrows');
            icon?.classList.add('uil-expand-arrows-alt');
          });
          widgetEl?.classList.remove('launcher-collapsed');
          widgetEl.dataset.launcherOverlay = 'true';
          widgetEl.classList.add('fullscreen');
          document.body.classList.add('ai-chat-fullscreen');
          const fullscreenIcon = widgetEl.querySelector('.one-button-ai-fullscreen-btn i');
          fullscreenIcon?.classList.remove('uil-expand-arrows-alt');
          fullscreenIcon?.classList.add('uil-compress-arrows');
          if (button instanceof HTMLButtonElement) button.setAttribute('aria-pressed', 'true');
          widgetEl.querySelector('.one-button-ai-input')?.focus();
        });
      }
      syncSearchLauncherVisibility();

      if (!searchWidget.querySelector('.single-resize-handle')) {
        searchWidget.appendChild(this.buildResizeHandle('Resize search bar'));
      }
      if (!searchWidget.querySelector('.single-settings-handle')) {
        searchWidget.appendChild(this.buildSettingsHandle('Search widget settings'));
      }
      this.bindSimpleSearchInput(searchWidget);
      return searchWidget;
    },

    buildAnalogClockFaceMarkup() {
      const numbersMarkup = Array.from({ length: 12 }).map((_, index) => {
        const number = index + 1;
        const angle = ((number / 12) * Math.PI * 2) - (Math.PI / 2);
        const x = 50 + (Math.cos(angle) * 39);
        const y = 50 + (Math.sin(angle) * 39);
        return `<span class="analog-number" style="--num-x:${x.toFixed(3)}%;--num-y:${y.toFixed(3)}%;">${number}</span>`;
      }).join('');

      return `
          <div class="analog-clock-face">
            ${numbersMarkup}
            <span class="analog-hand analog-hour-hand"></span>
            <span class="analog-hand analog-minute-hand"></span>
            <span class="analog-hand analog-second-hand"></span>
            <span class="analog-center-dot"></span>
          </div>
      `;
    },

    ensureTimeWidget(widgetId = ONE_BUTTON_TIME_WIDGET_ID) {
      const appsSection = document.getElementById('apps');
      if (!appsSection) return null;

      let timeWidgetEl = this.getWidgetById(widgetId);
      if (!timeWidgetEl && widgetId === ONE_BUTTON_TIME_WIDGET_ID) {
        timeWidgetEl = document.getElementById('time-widget');
      }
      if (!timeWidgetEl) {
        timeWidgetEl = document.createElement('section');
        timeWidgetEl.className = 'widget one-button-widget one-button-time-widget';
        timeWidgetEl.innerHTML = '<div class="one-button-time-stack"><div class="one-button-time-value">--:--:--</div><div class="one-button-time-date">Date</div></div>';
        appsSection.appendChild(timeWidgetEl);
      } else if (timeWidgetEl.parentElement !== appsSection) {
        appsSection.appendChild(timeWidgetEl);
      }

      if (!timeWidgetEl.querySelector('.one-button-time-value') || !timeWidgetEl.querySelector('.one-button-time-date')) {
        timeWidgetEl.innerHTML = '<div class="one-button-time-stack"><div class="one-button-time-value">--:--:--</div><div class="one-button-time-date">Date</div></div>';
      }

      if (widgetId === ONE_BUTTON_TIME_WIDGET_ID && !timeWidgetEl.id) {
        timeWidgetEl.id = 'time-widget';
      }

      timeWidgetEl.classList.add('one-button-widget', 'one-button-time-widget');
      timeWidgetEl.dataset.widgetType = 'time';
      timeWidgetEl.dataset.id = widgetId;

      if (!timeWidgetEl.querySelector('.single-resize-handle')) {
        timeWidgetEl.appendChild(this.buildResizeHandle('Resize time widget'));
      }
      if (!timeWidgetEl.querySelector('.single-settings-handle')) {
        timeWidgetEl.appendChild(this.buildSettingsHandle('Time widget settings'));
      }
      return timeWidgetEl;
    },

    ensureDateWidget(widgetId = ONE_BUTTON_DATE_WIDGET_ID) {
      const appsSection = document.getElementById('apps');
      if (!appsSection) return null;

      let dateWidgetEl = this.getWidgetById(widgetId);
      if (!dateWidgetEl && widgetId === ONE_BUTTON_DATE_WIDGET_ID) {
        dateWidgetEl = document.getElementById('date-widget');
      }
      if (!dateWidgetEl) {
        dateWidgetEl = document.createElement('section');
        dateWidgetEl.className = 'widget one-button-widget one-button-date-widget';
        dateWidgetEl.innerHTML = '<div class="one-button-date-value">Date</div>';
        appsSection.appendChild(dateWidgetEl);
      } else if (dateWidgetEl.parentElement !== appsSection) {
        appsSection.appendChild(dateWidgetEl);
      }

      if (widgetId === ONE_BUTTON_DATE_WIDGET_ID && !dateWidgetEl.id) {
        dateWidgetEl.id = 'date-widget';
      }

      dateWidgetEl.classList.add('one-button-widget', 'one-button-date-widget');
      dateWidgetEl.dataset.widgetType = 'date';
      dateWidgetEl.dataset.id = widgetId;

      if (!dateWidgetEl.querySelector('.single-resize-handle')) {
        dateWidgetEl.appendChild(this.buildResizeHandle('Resize date widget'));
      }
      if (!dateWidgetEl.querySelector('.single-settings-handle')) {
        dateWidgetEl.appendChild(this.buildSettingsHandle('Date widget settings'));
      }
      return dateWidgetEl;
    },

    ensureAnalogClockWidget(widgetId = ONE_BUTTON_ANALOG_WIDGET_ID) {
      const appsSection = document.getElementById('apps');
      if (!appsSection) return null;

      let analogWidgetEl = this.getWidgetById(widgetId);
      if (!analogWidgetEl) {
        analogWidgetEl = document.createElement('section');
        analogWidgetEl.className = 'widget one-button-widget one-button-analog-clock-widget';
        analogWidgetEl.innerHTML = this.buildAnalogClockFaceMarkup();
        appsSection.appendChild(analogWidgetEl);
      } else if (analogWidgetEl.parentElement !== appsSection) {
        appsSection.appendChild(analogWidgetEl);
      }

      const hasLegacyTicks = analogWidgetEl.querySelector('.analog-tick');
      const numberCount = analogWidgetEl.querySelectorAll('.analog-number').length;
      const hasClockFace = analogWidgetEl.querySelector('.analog-clock-face');
      if (!hasClockFace || hasLegacyTicks || numberCount !== 12) {
        analogWidgetEl.innerHTML = this.buildAnalogClockFaceMarkup();
      }

      if (widgetId === ONE_BUTTON_ANALOG_WIDGET_ID && !analogWidgetEl.id) {
        analogWidgetEl.id = 'analog-widget';
      }

      analogWidgetEl.classList.add('one-button-widget', 'one-button-analog-clock-widget');
      analogWidgetEl.dataset.widgetType = 'analog';
      analogWidgetEl.dataset.id = widgetId;

      if (!analogWidgetEl.querySelector('.single-resize-handle')) {
        analogWidgetEl.appendChild(this.buildResizeHandle('Resize analog clock widget'));
      }
      if (!analogWidgetEl.querySelector('.single-settings-handle')) {
        analogWidgetEl.appendChild(this.buildSettingsHandle('Analog clock settings'));
      }
      return analogWidgetEl;
    },

    buildAiModelOptionsMarkup(selectedModel = '') {
      const selected = String(selectedModel || '').trim();
      const globalModel = String(currentSettings.aiModel || CONFIG.DEFAULT_SETTINGS.aiModel || 'gemini-3-flash-preview').trim();
      const globalLabel = CONFIG.AI_MODELS[globalModel] || globalModel || 'Global model';
      const modelOptions = Object.entries(CONFIG.AI_MODELS)
        .map(([value, label]) => `<option value="${value}"${selected === value ? ' selected' : ''}>${label}</option>`)
        .join('');
      return `
        <option value=""${selected === '' ? ' selected' : ''}>Global (${globalLabel})</option>
        ${modelOptions}
      `.trim();
    },

    buildAiWidgetMarkup() {
      return `
        <div class="one-button-ai-header">
          <div class="one-button-ai-title"><i class="uil uil-robot" aria-hidden="true"></i><span>AI Chat</span></div>
          <div class="one-button-ai-toolbar">
            <select class="one-button-ai-model-select settings-input" aria-label="Select AI model">
              ${this.buildAiModelOptionsMarkup('')}
            </select>
            <button type="button" class="one-button-ai-history-btn" title="Chat history" aria-label="Open chat history">
              <i class="uil uil-history"></i>
            </button>
            <button type="button" class="one-button-ai-new-btn" title="New chat" aria-label="Start a new chat">
              <i class="uil uil-plus"></i>
            </button>
            <button type="button" class="one-button-ai-clear-btn" title="Clear current chat" aria-label="Clear current chat">
              <i class="uil uil-trash-alt"></i>
            </button>
            <button type="button" class="one-button-ai-fullscreen-btn" title="Toggle fullscreen" aria-label="Toggle fullscreen">
              <i class="uil uil-expand-arrows-alt"></i>
            </button>
          </div>
        </div>
        <div class="one-button-ai-history-panel" hidden>
          <div class="one-button-ai-history-head">
            <span>Chat History</span>
            <button type="button" class="one-button-ai-history-close" aria-label="Close history">
              <i class="uil uil-times"></i>
            </button>
          </div>
          <div class="one-button-ai-history-list"></div>
          <button type="button" class="one-button-ai-clear-history-btn settings-btn">Clear All History</button>
        </div>
        <div class="one-button-ai-messages" role="log" aria-live="polite"></div>
        <form class="one-button-ai-form">
          <textarea class="one-button-ai-input settings-input" rows="1" placeholder="Ask something..."></textarea>
          <button type="submit" class="one-button-ai-send settings-btn" aria-label="Send message">
            <i class="uil uil-message"></i>
          </button>
        </form>
      `;
    },

    escapeAiHtml(value) {
      return String(value ?? '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
    },

    formatAiInlineText(segment) {
      let html = this.escapeAiHtml(segment);
      html = html.replace(/`([^`\n]+)`/g, '<code class="one-button-ai-inline-code">$1</code>');
      html = html.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
      html = html.replace(/\*([^*\n]+)\*/g, '<em>$1</em>');
      html = html.replace(/~~([^~]+)~~/g, '<del>$1</del>');
      html = html.replace(/\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g, '<a href="$2" target="_blank" rel="noopener noreferrer">$1</a>');
      html = html.replace(/\n/g, '<br>');
      return html;
    },

    renderAiMarkdown(content) {
      const rawText = String(content || '');
      if (typeof marked === 'undefined' || typeof DOMPurify === 'undefined') {
        return this.formatAiMessageToHtml(rawText);
      }

      let markdownText = rawText;
      const fenceCount = (markdownText.match(/```/g) || []).length;
      if (fenceCount % 2 === 1) markdownText += '\n```';

      const dirtyHtml = marked.parse(markdownText, {
        gfm: true,
        breaks: true,
        headerIds: false,
        mangle: false,
      });

      return DOMPurify.sanitize(dirtyHtml, {
        ADD_ATTR: ['target', 'rel', 'class', 'align', 'start', 'reversed', 'checked', 'disabled', 'open'],
        ADD_TAGS: ['table', 'thead', 'tbody', 'tfoot', 'tr', 'th', 'td', 'hr', 'blockquote', 'del', 'details', 'summary', 'kbd', 'mark', 'sub', 'sup'],
      });
    },

    formatAiMessageToHtml(content) {
      const text = String(content || '');
      const codeBlockRegex = /```([\w+-]*)?\n?([\s\S]*?)```/g;
      let html = '';
      let cursor = 0;
      let match;

      while ((match = codeBlockRegex.exec(text)) !== null) {
        html += this.formatAiInlineText(text.slice(cursor, match.index));
        const languageRaw = String(match[1] || '').trim().toLowerCase().replace(/[^a-z0-9_+-]/g, '');
        const language = languageRaw || 'plaintext';
        const codeContent = String(match[2] || '').replace(/\n$/, '');
        html += `
          <div class="one-button-ai-code-block">
            <div class="one-button-ai-code-meta">
              <span>${this.escapeAiHtml(language)}</span>
              <button type="button" class="one-button-ai-copy-code-btn">Copy</button>
            </div>
            <pre><code class="language-${language}">${this.escapeAiHtml(codeContent)}</code></pre>
          </div>
        `;
        cursor = codeBlockRegex.lastIndex;
      }

      html += this.formatAiInlineText(text.slice(cursor));
      return html;
    },

    enhanceAiRenderedMessage(containerEl) {
      if (!(containerEl instanceof HTMLElement)) return;

      containerEl.querySelectorAll('a').forEach((link) => {
        if (!(link instanceof HTMLAnchorElement)) return;
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
      });

      // Normalize code blocks: wrap plain <pre><code>... into the widget code block container
      containerEl.querySelectorAll('pre').forEach((preEl) => {
        if (!(preEl instanceof HTMLElement)) return;
        if (preEl.closest('.one-button-ai-code-block')) return;
        const codeEl = preEl.querySelector('code');
        if (!(codeEl instanceof HTMLElement)) return;

        const classMatch = String(codeEl.className || '').match(/language-([^\s]+)/);
        const language = String(classMatch?.[1] || '').trim().toLowerCase() || 'plaintext';

        const wrapper = document.createElement('div');
        wrapper.className = 'one-button-ai-code-block';

        const meta = document.createElement('div');
        meta.className = 'one-button-ai-code-meta';
        const label = document.createElement('span');
        label.textContent = language;
        const copyBtn = document.createElement('button');
        copyBtn.type = 'button';
        copyBtn.className = 'one-button-ai-copy-code-btn';
        copyBtn.textContent = 'Copy';
        meta.appendChild(label);
        meta.appendChild(copyBtn);

        wrapper.appendChild(meta);
        preEl.parentNode?.insertBefore(wrapper, preEl);
        wrapper.appendChild(preEl);
      });

      containerEl.querySelectorAll('pre code').forEach((codeEl) => {
        try {
          if (typeof hljs !== 'undefined') hljs.highlightElement(codeEl);
        } catch (error) {
          // ignore highlight errors
        }

        // Keep code copyable as plain text while making any complete web URLs
        // inside syntax-highlighted spans directly clickable.
        const textNodes = [];
        const walker = document.createTreeWalker(codeEl, NodeFilter.SHOW_TEXT);
        let currentNode = walker.nextNode();
        while (currentNode) {
          if (!currentNode.parentElement?.closest('a')) textNodes.push(currentNode);
          currentNode = walker.nextNode();
        }
        textNodes.forEach((textNode) => {
          const source = String(textNode.nodeValue || '');
          const urlPattern = /https?:\/\/[^\s<>"'`\]\)]+/gi;
          if (!urlPattern.test(source)) return;
          urlPattern.lastIndex = 0;
          const fragment = document.createDocumentFragment();
          let cursor = 0;
          let match;
          while ((match = urlPattern.exec(source)) !== null) {
            if (match.index > cursor) fragment.append(document.createTextNode(source.slice(cursor, match.index)));
            const link = document.createElement('a');
            link.className = 'one-button-ai-code-link';
            link.href = match[0];
            link.target = '_blank';
            link.rel = 'noopener noreferrer';
            link.textContent = match[0];
            fragment.append(link);
            cursor = match.index + match[0].length;
          }
          if (cursor < source.length) fragment.append(document.createTextNode(source.slice(cursor)));
          textNode.parentNode?.replaceChild(fragment, textNode);
        });
      });

      containerEl.querySelectorAll('table').forEach((tableEl) => {
        if (!(tableEl instanceof HTMLTableElement) || tableEl.closest('.one-button-ai-table-block')) return;
        const wrapper = document.createElement('div');
        wrapper.className = 'one-button-ai-table-block';
        const toolbar = document.createElement('div');
        toolbar.className = 'one-button-ai-table-toolbar';
        const label = document.createElement('span');
        label.textContent = 'Table';
        const copyBtn = document.createElement('button');
        copyBtn.type = 'button';
        copyBtn.className = 'one-button-ai-copy-table-btn';
        copyBtn.textContent = 'Copy';
        copyBtn.setAttribute('aria-label', 'Copy table');
        toolbar.append(label, copyBtn);
        tableEl.parentNode?.insertBefore(wrapper, tableEl);
        wrapper.append(toolbar, tableEl);
      });

      containerEl.querySelectorAll('img').forEach((imageEl) => {
        if (!(imageEl instanceof HTMLImageElement) || imageEl.closest('.one-button-ai-image-block')) return;
        imageEl.loading = 'lazy';
        imageEl.decoding = 'async';
        const wrapper = document.createElement('figure');
        wrapper.className = 'one-button-ai-image-block';
        const toolbar = document.createElement('div');
        toolbar.className = 'one-button-ai-image-toolbar';
        toolbar.innerHTML = `
          <button type="button" class="one-button-ai-image-download" aria-label="Download image" title="Download image"><i class="uil uil-download-alt" aria-hidden="true"></i><span>Download</span></button>
          <button type="button" class="one-button-ai-image-fullscreen" aria-label="View image full screen" title="Full screen"><i class="uil uil-expand-arrows-alt" aria-hidden="true"></i><span>Full screen</span></button>
        `;
        imageEl.parentNode?.insertBefore(wrapper, imageEl);
        wrapper.append(imageEl, toolbar);
      });

      containerEl.querySelectorAll('.one-button-ai-copy-code-btn').forEach((copyBtn) => {
        if (!(copyBtn instanceof HTMLButtonElement) || copyBtn.dataset.bound === 'true') return;
        copyBtn.dataset.bound = 'true';
        copyBtn.addEventListener('click', async () => {
          const codeEl = copyBtn.closest('.one-button-ai-code-block')?.querySelector('pre code');
          const codeText = String(codeEl?.textContent || '').trim();
          if (!codeText) return;
          try {
            await navigator.clipboard.writeText(codeText);
            const originalText = copyBtn.textContent || 'Copy';
            copyBtn.textContent = 'Copied';
            setTimeout(() => {
              copyBtn.textContent = originalText;
            }, 1200);
          } catch (error) {
            // ignore clipboard errors
          }
        });
      });

      containerEl.querySelectorAll('.one-button-ai-copy-table-btn').forEach((copyBtn) => {
        if (!(copyBtn instanceof HTMLButtonElement) || copyBtn.dataset.bound === 'true') return;
        copyBtn.dataset.bound = 'true';
        copyBtn.addEventListener('click', async (event) => {
          event.preventDefault();
          event.stopPropagation();
          const tableEl = copyBtn.closest('.one-button-ai-table-block')?.querySelector('table');
          if (!(tableEl instanceof HTMLTableElement)) return;
          const tableText = Array.from(tableEl.rows).map((row) =>
            Array.from(row.cells).map((cell) => String(cell.textContent || '').trim().replace(/\s+/g, ' ')).join('\t')
          ).join('\n');
          if (!tableText) return;
          try {
            await navigator.clipboard.writeText(tableText);
            copyBtn.textContent = 'Copied';
            setTimeout(() => { copyBtn.textContent = 'Copy'; }, 1200);
          } catch (error) {
            copyBtn.textContent = 'Could not copy';
            setTimeout(() => { copyBtn.textContent = 'Copy'; }, 1400);
          }
        });
      });

      containerEl.querySelectorAll('.one-button-ai-image-download').forEach((downloadBtn) => {
        if (!(downloadBtn instanceof HTMLButtonElement) || downloadBtn.dataset.bound === 'true') return;
        downloadBtn.dataset.bound = 'true';
        downloadBtn.addEventListener('click', async (event) => {
          event.preventDefault();
          event.stopPropagation();
          const imageEl = downloadBtn.closest('.one-button-ai-image-block')?.querySelector('img');
          const source = imageEl instanceof HTMLImageElement ? String(imageEl.currentSrc || imageEl.src || '') : '';
          if (!source) return;
          let filename = 'ai-image.jpg';
          try {
            const pathname = new URL(source, location.href).pathname;
            const candidate = decodeURIComponent(pathname.split('/').filter(Boolean).pop() || '');
            if (candidate && /\.[a-z0-9]{2,5}$/i.test(candidate)) filename = candidate;
          } catch (error) {
            // Keep the safe default filename.
          }
          try {
            const response = await fetch(source);
            if (!response.ok) throw new Error('Image download failed');
            const blobUrl = URL.createObjectURL(await response.blob());
            const anchor = document.createElement('a');
            anchor.href = blobUrl;
            anchor.download = filename;
            anchor.click();
            setTimeout(() => URL.revokeObjectURL(blobUrl), 1000);
          } catch (error) {
            const anchor = document.createElement('a');
            anchor.href = source;
            anchor.download = filename;
            anchor.target = '_blank';
            anchor.rel = 'noopener noreferrer';
            anchor.click();
          }
        });
      });

      containerEl.querySelectorAll('.one-button-ai-image-fullscreen').forEach((fullscreenBtn) => {
        if (!(fullscreenBtn instanceof HTMLButtonElement) || fullscreenBtn.dataset.bound === 'true') return;
        fullscreenBtn.dataset.bound = 'true';
        fullscreenBtn.addEventListener('click', (event) => {
          event.preventDefault();
          event.stopPropagation();
          const wrapper = fullscreenBtn.closest('.one-button-ai-image-block');
          if (!(wrapper instanceof HTMLElement)) return;
          const imageEl = wrapper.querySelector('img');
          const source = imageEl instanceof HTMLImageElement ? String(imageEl.currentSrc || imageEl.src || '') : '';
          if (!source) return;

          document.querySelector('.one-button-ai-image-lightbox')?.remove();
          const lightbox = document.createElement('div');
          lightbox.className = 'one-button-ai-image-lightbox';
          lightbox.setAttribute('role', 'dialog');
          lightbox.setAttribute('aria-modal', 'true');
          lightbox.setAttribute('aria-label', 'Image preview');
          lightbox.innerHTML = `
            <div class="one-button-ai-image-lightbox-actions">
              <button type="button" class="one-button-ai-lightbox-download"><i class="uil uil-download-alt" aria-hidden="true"></i><span>Download</span></button>
              <button type="button" class="one-button-ai-lightbox-zoom-out" aria-label="Zoom out" title="Zoom out"><i class="uil uil-minus" aria-hidden="true"></i></button>
              <button type="button" class="one-button-ai-lightbox-zoom-reset" aria-label="Reset zoom" title="Reset zoom"><span>100%</span></button>
              <button type="button" class="one-button-ai-lightbox-zoom-in" aria-label="Zoom in" title="Zoom in"><i class="uil uil-plus" aria-hidden="true"></i></button>
              <button type="button" class="one-button-ai-lightbox-close"><i class="uil uil-times" aria-hidden="true"></i><span>Close</span></button>
            </div>
            <div class="one-button-ai-image-lightbox-viewport"><img alt="${this.escapeAiHtml(imageEl.alt || 'AI response image')}"></div>
          `;
          const previewImage = lightbox.querySelector('img');
          if (previewImage instanceof HTMLImageElement) previewImage.src = source;
          const viewport = lightbox.querySelector('.one-button-ai-image-lightbox-viewport');
          const zoomLabel = lightbox.querySelector('.one-button-ai-lightbox-zoom-reset span');
          let zoom = 1;
          let panX = 0;
          let panY = 0;
          let dragStart = null;
          const applyImageTransform = () => {
            if (!(previewImage instanceof HTMLImageElement)) return;
            previewImage.style.transform = `translate(${panX}px, ${panY}px) scale(${zoom})`;
            previewImage.classList.toggle('is-zoomed', zoom > 1);
            if (zoomLabel instanceof HTMLElement) zoomLabel.textContent = `${Math.round(zoom * 100)}%`;
          };
          const setZoom = (nextZoom) => {
            zoom = Math.max(1, Math.min(6, Number(nextZoom) || 1));
            if (zoom === 1) {
              panX = 0;
              panY = 0;
            }
            applyImageTransform();
          };
          lightbox.querySelector('.one-button-ai-lightbox-zoom-in')?.addEventListener('click', () => setZoom(zoom + 0.5));
          lightbox.querySelector('.one-button-ai-lightbox-zoom-out')?.addEventListener('click', () => setZoom(zoom - 0.5));
          lightbox.querySelector('.one-button-ai-lightbox-zoom-reset')?.addEventListener('click', () => setZoom(1));
          viewport?.addEventListener('wheel', (wheelEvent) => {
            wheelEvent.preventDefault();
            setZoom(zoom + (wheelEvent.deltaY < 0 ? 0.25 : -0.25));
          }, { passive: false });
          previewImage?.addEventListener('dblclick', () => setZoom(zoom > 1 ? 1 : 2));
          previewImage?.addEventListener('pointerdown', (pointerEvent) => {
            if (zoom <= 1 || !(previewImage instanceof HTMLImageElement)) return;
            dragStart = { x: pointerEvent.clientX, y: pointerEvent.clientY, panX, panY };
            previewImage.setPointerCapture?.(pointerEvent.pointerId);
            previewImage.classList.add('is-panning');
            pointerEvent.preventDefault();
          });
          previewImage?.addEventListener('pointermove', (pointerEvent) => {
            if (!dragStart) return;
            panX = dragStart.panX + (pointerEvent.clientX - dragStart.x);
            panY = dragStart.panY + (pointerEvent.clientY - dragStart.y);
            applyImageTransform();
          });
          const endImagePan = () => {
            dragStart = null;
            previewImage?.classList.remove('is-panning');
          };
          previewImage?.addEventListener('pointerup', endImagePan);
          previewImage?.addEventListener('pointercancel', endImagePan);
          const handleLightboxKey = (keyEvent) => {
            if (keyEvent.key === 'Escape') closeLightbox();
          };
          const closeLightbox = () => {
            lightbox.remove();
            document.body.classList.remove('ai-image-lightbox-open');
            window.removeEventListener('keydown', handleLightboxKey);
          };
          lightbox.querySelector('.one-button-ai-lightbox-close')?.addEventListener('click', closeLightbox);
          lightbox.querySelector('.one-button-ai-lightbox-download')?.addEventListener('click', () => {
            const originalDownload = wrapper.querySelector('.one-button-ai-image-download');
            if (originalDownload instanceof HTMLButtonElement) originalDownload.click();
          });
          lightbox.addEventListener('click', (lightboxEvent) => {
            if (lightboxEvent.target === lightbox || lightboxEvent.target === viewport) closeLightbox();
          });
          window.addEventListener('keydown', handleLightboxKey);
          document.body.appendChild(lightbox);
          document.body.classList.add('ai-image-lightbox-open');
          lightbox.querySelector('.one-button-ai-lightbox-close')?.focus();
        });
      });
    },

    normalizeAiMessages(messages, maxItems = 120) {
      const normalized = Array.isArray(messages)
        ? messages
          .filter((item) => item && typeof item === 'object')
          .map((item) => ({
            role: String(item.role || '').trim() === 'user' ? 'user' : 'assistant',
            content: String(item.content || '').trim(),
          }))
          .filter((item) => item.content)
        : [];
      return normalized.slice(-Math.max(1, Number(maxItems) || 120));
    },

    buildAiConversationPreview(conversation) {
      const firstUserMessage = Array.isArray(conversation?.messages)
        ? conversation.messages.find((item) => item?.role === 'user' && String(item?.content || '').trim())
        : null;
      const source = String(firstUserMessage?.content || '').trim();
      if (!source) return 'New Chat';
      return source.length > 34 ? `${source.slice(0, 34)}…` : source;
    },

    normalizeAiConversation(conversation, index = 0) {
      const nowIso = new Date().toISOString();
      const id = String(conversation?.id || '').trim() || `chat-${Date.now()}-${index}-${Math.random().toString(36).slice(2, 7)}`;
      const messages = this.normalizeAiMessages(conversation?.messages || []);
      const createdAt = String(conversation?.createdAt || '').trim() || nowIso;
      const updatedAt = String(conversation?.updatedAt || '').trim() || createdAt;
      const titleRaw = String(conversation?.title || '').trim();
      const title = titleRaw || this.buildAiConversationPreview({ messages });
      return {
        id,
        title,
        createdAt,
        updatedAt,
        messages,
      };
    },

    getAiConversationState(widgetId) {
      const settings = this.getWidgetSettings(widgetId, 'ai');
      let needsMigration = false;
      let conversations = [];

      if (Array.isArray(settings.conversations) && settings.conversations.length > 0) {
        conversations = settings.conversations
          .map((conversation, index) => this.normalizeAiConversation(conversation, index))
          .filter((conversation) => conversation && conversation.id);
      }

      if (conversations.length === 0) {
        const legacyHistory = this.normalizeAiMessages(settings.chatHistory || []);
        conversations = [this.normalizeAiConversation({
          id: `chat-${Date.now()}-legacy`,
          title: this.buildAiConversationPreview({ messages: legacyHistory }),
          messages: legacyHistory,
        })];
        needsMigration = true;
      }

      let activeConversationId = String(settings.activeConversationId || '').trim();
      if (!activeConversationId || !conversations.some((conversation) => conversation.id === activeConversationId)) {
        activeConversationId = conversations[0].id;
        needsMigration = true;
      }

      if (needsMigration) {
        this.setWidgetSettings(widgetId, {
          conversations,
          activeConversationId,
          chatHistory: [],
        }, 'ai');
      }

      return { conversations, activeConversationId };
    },

    saveAiConversationState(widgetId, state, extraPatch = {}) {
      if (!widgetId || !state || !Array.isArray(state.conversations) || state.conversations.length === 0) return;
      this.setWidgetSettings(widgetId, {
        conversations: state.conversations,
        activeConversationId: state.activeConversationId || state.conversations[0].id,
        chatHistory: [],
        ...extraPatch,
      }, 'ai');
    },

    getAiActiveConversation(widgetId, options = {}) {
      const createIfMissing = options?.createIfMissing !== false;
      const state = this.getAiConversationState(widgetId);
      let conversation = state.conversations.find((item) => item.id === state.activeConversationId);
      if (!conversation && createIfMissing) {
        conversation = this.normalizeAiConversation({ id: `chat-${Date.now()}-new`, messages: [] });
        state.conversations = [conversation];
        state.activeConversationId = conversation.id;
        this.saveAiConversationState(widgetId, state);
      }
      return { state, conversation };
    },

    cancelAiTyping(widgetId) {
      if (!widgetId) return;
      this.aiTypingTokens[widgetId] = `cancel-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    },

    getAiSelectedModel(widgetId) {
      const settings = this.getWidgetSettings(widgetId, 'ai');
      const selected = String(settings.model || '').trim();
      if (selected && CONFIG.AI_MODELS[selected]) return selected;
      return String(currentSettings.aiModel || CONFIG.DEFAULT_SETTINGS.aiModel || 'gemini-3-flash-preview').trim();
    },

    buildNotesTitlePreview(note) {
      const explicit = String(note?.title || '').trim();
      if (explicit) return explicit;
      const sourceText = String(note?.text || '').trim();
      if (sourceText) {
        const firstLine = sourceText.split('\n').map((line) => line.trim()).find(Boolean) || '';
        if (firstLine) return firstLine.length > 26 ? `${firstLine.slice(0, 26)}…` : firstLine;
      }
      return 'New Note';
    },

    normalizeNotesItem(note, index = 0) {
      const nowIso = new Date().toISOString();
      const id = String(note?.id || '').trim() || `note-${Date.now()}-${index}-${Math.random().toString(36).slice(2, 7)}`;
      const html = String(note?.html ?? '');
      const text = String(note?.text ?? '');
      const createdAt = String(note?.createdAt || '').trim() || nowIso;
      const updatedAt = String(note?.updatedAt || '').trim() || createdAt;
      const titleModeRaw = String(note?.titleMode || '').trim().toLowerCase();
      const titleMode = titleModeRaw === 'custom' ? 'custom' : 'auto';
      const titleRaw = String(note?.title || '').trim();
      const title = titleMode === 'custom' ? (titleRaw || 'Untitled') : (titleRaw || this.buildNotesTitlePreview({ text }));
      return {
        id,
        title,
        titleMode,
        createdAt,
        updatedAt,
        html,
        text,
      };
    },

    getNotesState(widgetId) {
      const settings = this.getWidgetSettings(widgetId, 'notes');
      let needsMigration = false;
      let notes = [];

      if (Array.isArray(settings.notes) && settings.notes.length > 0) {
        notes = settings.notes
          .map((item, index) => this.normalizeNotesItem(item, index))
          .filter((item) => item && item.id);
      }

      if (notes.length === 0) {
        const legacyHtml = (settings.html != null && String(settings.html).trim() !== '')
          ? String(settings.html)
          : '';
        const legacyText = settings.text == null ? '' : String(settings.text);
        notes = [this.normalizeNotesItem({
          id: `note-${Date.now()}-legacy`,
          titleMode: 'auto',
          title: '',
          html: legacyHtml,
          text: legacyText,
        })];
        needsMigration = true;
      }

      let activeNoteId = String(settings.activeNoteId || '').trim();
      if (!activeNoteId || !notes.some((note) => note.id === activeNoteId)) {
        activeNoteId = notes[0].id;
        needsMigration = true;
      }

      if (needsMigration) {
        this.setWidgetSettings(widgetId, {
          notes,
          activeNoteId,
          html: '',
          text: '',
        }, 'notes');
      }

      return { notes, activeNoteId };
    },

    saveNotesState(widgetId, state, extraPatch = {}) {
      if (!widgetId || !state || !Array.isArray(state.notes) || state.notes.length === 0) return;
      this.setWidgetSettings(widgetId, {
        notes: state.notes,
        activeNoteId: state.activeNoteId || state.notes[0].id,
        html: '',
        text: '',
        ...extraPatch,
      }, 'notes');
    },

    setNotesActiveNote(widgetId, noteId) {
      const nextId = String(noteId || '').trim();
      if (!widgetId || !nextId) return;
      const state = this.getNotesState(widgetId);
      if (!state.notes.some((note) => note.id === nextId)) return;
      state.activeNoteId = nextId;
      this.saveNotesState(widgetId, state);
    },

    createNotesItem(widgetId) {
      const state = this.getNotesState(widgetId);
      const note = this.normalizeNotesItem({ id: `note-${Date.now()}-new`, titleMode: 'auto', title: '', html: '', text: '' });
      state.notes = [...state.notes, note].slice(-50);
      state.activeNoteId = note.id;
      this.saveNotesState(widgetId, state);
      return note.id;
    },

    deleteNotesItem(widgetId, noteId) {
      const targetId = String(noteId || '').trim();
      if (!widgetId || !targetId) return;
      const state = this.getNotesState(widgetId);
      const remaining = state.notes.filter((note) => note.id !== targetId);
      if (remaining.length === state.notes.length) return;
      if (remaining.length === 0) {
        const fresh = this.normalizeNotesItem({ id: `note-${Date.now()}-fresh`, titleMode: 'auto', title: '', html: '', text: '' });
        this.saveNotesState(widgetId, { notes: [fresh], activeNoteId: fresh.id });
        return;
      }
      state.notes = remaining;
      if (!remaining.some((note) => note.id === state.activeNoteId)) {
        state.activeNoteId = remaining[0].id;
      }
      this.saveNotesState(widgetId, state);
    },

    renameNotesItem(widgetId, noteId, title) {
      const targetId = String(noteId || '').trim();
      const nextTitle = String(title || '').trim();
      if (!widgetId || !targetId) return;
      const state = this.getNotesState(widgetId);
      const idx = state.notes.findIndex((note) => note.id === targetId);
      if (idx < 0) return;
      const next = { ...state.notes[idx] };
      next.titleMode = 'custom';
      next.title = nextTitle || 'Untitled';
      next.updatedAt = new Date().toISOString();
      const nextNotes = [...state.notes];
      nextNotes[idx] = next;
      state.notes = nextNotes;
      this.saveNotesState(widgetId, state);
    },

    setNotesHistoryOpen(widgetEl, isOpen) {
      if (!(widgetEl instanceof HTMLElement)) return;
      const panelEl = widgetEl.querySelector('.one-button-notes-history-panel');
      const shouldOpen = isOpen === true;
      widgetEl.dataset.notesHistoryOpen = shouldOpen ? 'true' : 'false';
      widgetEl.classList.toggle('show-history', shouldOpen);
      if (panelEl instanceof HTMLElement) panelEl.hidden = !shouldOpen;
    },

    renderNotesHistoryList(widgetEl, state) {
      if (!(widgetEl instanceof HTMLElement)) return;
      const listEl = widgetEl.querySelector('.one-button-notes-history-list');
      if (!(listEl instanceof HTMLElement)) return;
      listEl.innerHTML = '';

      const sorted = [...state.notes].sort((a, b) => {
        const aTime = new Date(a.updatedAt || a.createdAt || 0).getTime();
        const bTime = new Date(b.updatedAt || b.createdAt || 0).getTime();
        return bTime - aTime;
      });

      if (sorted.length === 0) {
        const emptyEl = document.createElement('div');
        emptyEl.className = 'one-button-notes-history-empty';
        emptyEl.textContent = 'No notes yet.';
        listEl.appendChild(emptyEl);
        return;
      }

      sorted.forEach((note) => {
        const rowEl = document.createElement('div');
        rowEl.className = `one-button-notes-history-item${note.id === state.activeNoteId ? ' is-active' : ''}`;

        const selectBtn = document.createElement('button');
        selectBtn.type = 'button';
        selectBtn.className = 'one-button-notes-history-select';
        selectBtn.dataset.noteId = note.id;
        const title = String(note.title || 'New Note');
        const updatedDate = new Date(note.updatedAt || note.createdAt || Date.now());
        selectBtn.innerHTML = `
          <span class="one-button-notes-history-title">${this.escapeAiHtml(title)}</span>
          <span class="one-button-notes-history-meta">${updatedDate.toLocaleString()}</span>
        `;

        const renameBtn = document.createElement('button');
        renameBtn.type = 'button';
        renameBtn.className = 'one-button-notes-history-rename';
        renameBtn.dataset.noteRenameId = note.id;
        renameBtn.setAttribute('aria-label', `Rename ${title}`);
        renameBtn.innerHTML = '<i class="uil uil-pen"></i>';

        const deleteBtn = document.createElement('button');
        deleteBtn.type = 'button';
        deleteBtn.className = 'one-button-notes-history-delete';
        deleteBtn.dataset.noteDeleteId = note.id;
        deleteBtn.setAttribute('aria-label', `Delete ${title}`);
        deleteBtn.innerHTML = '<i class="uil uil-trash-alt"></i>';

        rowEl.appendChild(selectBtn);
        rowEl.appendChild(renameBtn);
        rowEl.appendChild(deleteBtn);
        listEl.appendChild(rowEl);
      });
    },

    setAiActiveConversation(widgetId, conversationId) {
      const nextConversationId = String(conversationId || '').trim();
      if (!widgetId || !nextConversationId) return;
      const state = this.getAiConversationState(widgetId);
      if (!state.conversations.some((conversation) => conversation.id === nextConversationId)) return;
      this.cancelAiTyping(widgetId);
      state.activeConversationId = nextConversationId;
      this.saveAiConversationState(widgetId, state);
    },

    createAiConversation(widgetId, initialMessages = []) {
      if (!widgetId) return null;
      const state = this.getAiConversationState(widgetId);
      this.cancelAiTyping(widgetId);
      const conversation = this.normalizeAiConversation({
        id: `chat-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        messages: this.normalizeAiMessages(initialMessages),
      });
      state.conversations = [...state.conversations, conversation].slice(-40);
      state.activeConversationId = conversation.id;
      this.saveAiConversationState(widgetId, state);
      return conversation;
    },

    clearAiActiveConversation(widgetId) {
      if (!widgetId) return;
      const state = this.getAiConversationState(widgetId);
      const activeConversation = state.conversations.find((conversation) => conversation.id === state.activeConversationId);
      if (!activeConversation) return;
      this.cancelAiTyping(widgetId);
      activeConversation.messages = [];
      activeConversation.updatedAt = new Date().toISOString();
      activeConversation.title = 'New Chat';
      this.saveAiConversationState(widgetId, state);
    },

    clearAiAllHistory(widgetId) {
      if (!widgetId) return;
      this.cancelAiTyping(widgetId);
      const freshConversation = this.normalizeAiConversation({
        id: `chat-${Date.now()}-fresh`,
        messages: [],
        title: 'New Chat',
      });
      this.saveAiConversationState(widgetId, {
        conversations: [freshConversation],
        activeConversationId: freshConversation.id,
      });
    },

    deleteAiConversation(widgetId, conversationId) {
      if (!widgetId || !conversationId) return;
      const targetId = String(conversationId).trim();
      const state = this.getAiConversationState(widgetId);
      const remaining = state.conversations.filter((conversation) => conversation.id !== targetId);
      if (remaining.length === state.conversations.length) return;

      this.cancelAiTyping(widgetId);
      if (remaining.length === 0) {
        const freshConversation = this.normalizeAiConversation({
          id: `chat-${Date.now()}-fresh`,
          messages: [],
          title: 'New Chat',
        });
        this.saveAiConversationState(widgetId, {
          conversations: [freshConversation],
          activeConversationId: freshConversation.id,
        });
        return;
      }

      state.conversations = remaining;
      if (!remaining.some((conversation) => conversation.id === state.activeConversationId)) {
        state.activeConversationId = remaining[0].id;
      }
      this.saveAiConversationState(widgetId, state);
    },

    getAiWidgetHistory(widgetId) {
      const { conversation } = this.getAiActiveConversation(widgetId, { createIfMissing: true });
      return this.normalizeAiMessages(conversation?.messages || []);
    },

    setAiWidgetHistory(widgetId, history) {
      if (!widgetId) return;
      const { state, conversation } = this.getAiActiveConversation(widgetId, { createIfMissing: true });
      if (!conversation) return;
      conversation.messages = this.normalizeAiMessages(history);
      conversation.updatedAt = new Date().toISOString();
      conversation.title = this.buildAiConversationPreview(conversation);
      this.saveAiConversationState(widgetId, state);
    },

    renderAiHistoryList(widgetEl, state) {
      if (!(widgetEl instanceof HTMLElement) || !state) return;
      const listEl = widgetEl.querySelector('.one-button-ai-history-list');
      if (!(listEl instanceof HTMLElement)) return;
      listEl.innerHTML = '';

      const sortedConversations = [...state.conversations]
        .sort((left, right) => new Date(right.updatedAt).getTime() - new Date(left.updatedAt).getTime());

      if (sortedConversations.length === 0) {
        const emptyEl = document.createElement('div');
        emptyEl.className = 'one-button-ai-history-empty';
        emptyEl.textContent = 'No chats yet.';
        listEl.appendChild(emptyEl);
        return;
      }

      sortedConversations.forEach((conversation) => {
        const rowEl = document.createElement('div');
        rowEl.className = `one-button-ai-history-item${conversation.id === state.activeConversationId ? ' is-active' : ''}`;

        const selectBtn = document.createElement('button');
        selectBtn.type = 'button';
        selectBtn.className = 'one-button-ai-history-select';
        selectBtn.dataset.conversationId = conversation.id;
        const title = String(conversation.title || 'New Chat');
        const updatedDate = new Date(conversation.updatedAt || conversation.createdAt || Date.now());
        selectBtn.innerHTML = `
          <span class="one-button-ai-history-title">${this.escapeAiHtml(title)}</span>
          <span class="one-button-ai-history-meta">${updatedDate.toLocaleString()}</span>
        `;

        const deleteBtn = document.createElement('button');
        deleteBtn.type = 'button';
        deleteBtn.className = 'one-button-ai-history-delete';
        deleteBtn.dataset.conversationDeleteId = conversation.id;
        deleteBtn.setAttribute('aria-label', `Delete ${title}`);
        deleteBtn.innerHTML = '<i class="uil uil-trash-alt"></i>';

        rowEl.appendChild(selectBtn);
        rowEl.appendChild(deleteBtn);
        listEl.appendChild(rowEl);
      });
    },

    setAiHistoryOpen(widgetEl, isOpen) {
      if (!(widgetEl instanceof HTMLElement)) return;
      const panelEl = widgetEl.querySelector('.one-button-ai-history-panel');
      const shouldOpen = isOpen === true;
      widgetEl.dataset.aiHistoryOpen = shouldOpen ? 'true' : 'false';
      widgetEl.classList.toggle('show-history', shouldOpen);
      if (panelEl instanceof HTMLElement) {
        panelEl.hidden = !shouldOpen;
      }
    },

    renderAiWidgetHistory(widgetEl) {
      if (!(widgetEl instanceof HTMLElement)) return;
      const widgetId = String(widgetEl.dataset.id || '').trim();
      const messagesEl = widgetEl.querySelector('.one-button-ai-messages');
      if (!(messagesEl instanceof HTMLElement) || !widgetId) return;

      const state = this.getAiConversationState(widgetId);
      const activeConversation = state.conversations.find((conversation) => conversation.id === state.activeConversationId)
        || state.conversations[0];
      const activeMessages = this.normalizeAiMessages(activeConversation?.messages || []);

      this.renderAiHistoryList(widgetEl, state);
      this.setAiHistoryOpen(widgetEl, widgetEl.dataset.aiHistoryOpen === 'true');
      messagesEl.innerHTML = '';

      if (activeMessages.length === 0) {
        const emptyEl = document.createElement('div');
        emptyEl.className = 'one-button-ai-empty';
        emptyEl.innerHTML = `
          <span class="one-button-ai-empty-icon"><i class="uil uil-robot" aria-hidden="true"></i></span>
          <strong>How can I help?</strong>
          <span>Ask a question, plan something, or work through an idea.</span>
        `;
        messagesEl.appendChild(emptyEl);
        return;
      }

      activeMessages.forEach((message) => {
        const rowEl = document.createElement('article');
        rowEl.className = `one-button-ai-msg ${message.role === 'user' ? 'is-user' : 'is-assistant'}`;

        const bubbleEl = document.createElement('div');
        bubbleEl.className = 'one-button-ai-msg-bubble';
        bubbleEl.innerHTML = this.renderAiMarkdown(message.content);
        this.enhanceAiRenderedMessage(bubbleEl);

        rowEl.appendChild(bubbleEl);
        messagesEl.appendChild(rowEl);
      });

      if (isScrollNearBottom(messagesEl, 2)) {
        messagesEl.scrollTop = messagesEl.scrollHeight;
      }
    },

    async sendAiWidgetPrompt(widgetEl, prompt) {
      if (!(widgetEl instanceof HTMLElement)) return;
      const widgetId = String(widgetEl.dataset.id || '').trim();
      if (!widgetId || !prompt) return;

      const apiKey = String(currentSettings.geminiApiKey || '').trim();
      if (!apiKey) {
        const history = this.getAiWidgetHistory(widgetId);
        this.setAiWidgetHistory(widgetId, [...history, { role: 'assistant', content: 'Add your Gemini API key in settings first.' }]);
        return;
      }

      const selectedModel = this.getAiSelectedModel(widgetId);
      const settings = this.getWidgetSettings(widgetId, 'ai');
      const typingSpeed = Math.max(8, Math.min(60, Number(settings.typingSpeed) || 16));
      const { state, conversation } = this.getAiActiveConversation(widgetId, { createIfMissing: true });
      if (!conversation) return;
      const conversationId = conversation.id;

      conversation.messages = this.normalizeAiMessages([...conversation.messages, { role: 'user', content: prompt }], 140);
      conversation.updatedAt = new Date().toISOString();
      conversation.title = this.buildAiConversationPreview(conversation);
      this.saveAiConversationState(widgetId, state);
      this.renderAiWidgetHistory(widgetEl);

      const messagesEl = widgetEl.querySelector('.one-button-ai-messages');
      const sendBtn = widgetEl.querySelector('.one-button-ai-send');
      const inputEl = widgetEl.querySelector('.one-button-ai-input');
      const clearBtn = widgetEl.querySelector('.one-button-ai-clear-btn');
      const newBtn = widgetEl.querySelector('.one-button-ai-new-btn');
      const historyBtn = widgetEl.querySelector('.one-button-ai-history-btn');
      const modelSelectEl = widgetEl.querySelector('.one-button-ai-model-select');
      if (sendBtn instanceof HTMLButtonElement) sendBtn.disabled = true;
      if (inputEl instanceof HTMLTextAreaElement) inputEl.disabled = true;
      if (clearBtn instanceof HTMLButtonElement) clearBtn.disabled = true;
      if (newBtn instanceof HTMLButtonElement) newBtn.disabled = true;
      if (historyBtn instanceof HTMLButtonElement) historyBtn.disabled = true;
      if (modelSelectEl instanceof HTMLSelectElement) modelSelectEl.disabled = true;
      widgetEl.classList.add('ai-widget-loading');
      const typingToken = `typing-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
      this.aiTypingTokens[widgetId] = typingToken;

      let typingRow = null;
      let typingBubble = null;
      let autoFollowTyping = messagesEl instanceof HTMLElement && isScrollNearBottom(messagesEl, 24);
      const disableTypingAutoFollow = () => {
        autoFollowTyping = false;
      };
      if (messagesEl instanceof HTMLElement) {
        messagesEl.addEventListener('wheel', disableTypingAutoFollow, { passive: true });
        messagesEl.addEventListener('touchstart', disableTypingAutoFollow, { passive: true });
        messagesEl.addEventListener('pointerdown', disableTypingAutoFollow, { passive: true });
      }
      if (messagesEl instanceof HTMLElement) {
        typingRow = document.createElement('article');
        typingRow.className = 'one-button-ai-msg is-assistant is-typing';
        typingBubble = document.createElement('div');
        typingBubble.className = 'one-button-ai-msg-bubble';
        typingBubble.innerHTML = `<span class="one-button-ai-thinking"><span class="one-button-ai-thinking-label">AI is thinking</span><span class="one-button-ai-thinking-dots" aria-hidden="true"><span></span><span></span><span></span></span></span>`;
        typingRow.appendChild(typingBubble);
        messagesEl.appendChild(typingRow);
        if (autoFollowTyping) {
          messagesEl.scrollTop = messagesEl.scrollHeight;
        }
      }

      try {
        const conversationForApi = conversation.messages.slice(-20).map((entry) => ({
          role: entry.role === 'user' ? 'user' : 'model',
          parts: [{ text: entry.content }],
        }));

        const makeRequest = async (modelName) => fetch(
          `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(modelName)}:generateContent?key=${encodeURIComponent(apiKey)}`,
          {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              contents: conversationForApi,
              generationConfig: { temperature: 0.7 },
            }),
          }
        );

        let response = await makeRequest(selectedModel);
        if (!response.ok && (response.status === 404 || response.status === 400) && selectedModel !== 'gemini-2.0-flash') {
          response = await makeRequest('gemini-2.0-flash');
        }

        if (!response.ok) {
          let errorText = `Request failed (${response.status})`;
          try {
            const errorJson = await response.json();
            if (errorJson?.error?.message) errorText = String(errorJson.error.message);
          } catch (error) {
            // ignore parsing error
          }
          throw new Error(errorText);
        }

        const data = await response.json();
        const assistantText = String(
          data?.candidates?.[0]?.content?.parts
            ?.map((part) => String(part?.text || ''))
            .join('\n')
            .trim()
          || 'No response received.'
        );

        if (messagesEl instanceof HTMLElement && typingBubble instanceof HTMLElement) {
          typingBubble.innerHTML = '';
          let cursor = 0;
          const step = Math.max(1, Math.min(14, Math.ceil(assistantText.length / 120)));
          while (cursor < assistantText.length && this.aiTypingTokens[widgetId] === typingToken) {
            const preservedScrollTop = messagesEl.scrollTop;
            cursor = Math.min(assistantText.length, cursor + step);
            const partial = assistantText.slice(0, cursor);
            // Use the same Markdown pipeline for every frame. Alternating
            // renderers changes line metrics and causes the chat to flicker.
            typingBubble.innerHTML = this.renderAiMarkdown(partial);
            if (autoFollowTyping) {
              messagesEl.scrollTop = messagesEl.scrollHeight;
            } else {
              // Respect manual scrolling while the response continues below.
              messagesEl.scrollTop = preservedScrollTop;
            }
            await new Promise((resolve) => setTimeout(resolve, typingSpeed));
          }
        }

        if (typingRow instanceof HTMLElement) typingRow.remove();

        if (this.aiTypingTokens[widgetId] !== typingToken) return;

        const latestState = this.getAiConversationState(widgetId);
        const targetConversation = latestState.conversations.find((item) => item.id === conversationId);
        if (targetConversation) {
          targetConversation.messages = this.normalizeAiMessages(
            [...targetConversation.messages, { role: 'assistant', content: assistantText }],
            140
          );
          targetConversation.updatedAt = new Date().toISOString();
          targetConversation.title = this.buildAiConversationPreview(targetConversation);
          this.saveAiConversationState(widgetId, latestState);
        }
      } catch (error) {
        if (this.aiTypingTokens[widgetId] !== typingToken) return;
        const message = String(error?.message || 'AI request failed.');
        const latestState = this.getAiConversationState(widgetId);
        const targetConversation = latestState.conversations.find((item) => item.id === conversationId);
        if (targetConversation) {
          targetConversation.messages = this.normalizeAiMessages(
            [...targetConversation.messages, { role: 'assistant', content: `Error: ${message}` }],
            140
          );
          targetConversation.updatedAt = new Date().toISOString();
          targetConversation.title = this.buildAiConversationPreview(targetConversation);
          this.saveAiConversationState(widgetId, latestState);
        }
      } finally {
        if (this.aiTypingTokens[widgetId] === typingToken) {
          delete this.aiTypingTokens[widgetId];
        }
        if (sendBtn instanceof HTMLButtonElement) sendBtn.disabled = false;
        if (inputEl instanceof HTMLTextAreaElement) {
          inputEl.disabled = false;
          inputEl.focus();
        }
        if (clearBtn instanceof HTMLButtonElement) clearBtn.disabled = false;
        if (newBtn instanceof HTMLButtonElement) newBtn.disabled = false;
        if (historyBtn instanceof HTMLButtonElement) historyBtn.disabled = false;
        if (modelSelectEl instanceof HTMLSelectElement) modelSelectEl.disabled = false;
        widgetEl.classList.remove('ai-widget-loading');
        const preserveManualScroll = messagesEl instanceof HTMLElement && !autoFollowTyping;
        const preservedScrollTop = messagesEl instanceof HTMLElement ? messagesEl.scrollTop : 0;
        if (messagesEl instanceof HTMLElement) {
          messagesEl.removeEventListener('wheel', disableTypingAutoFollow);
          messagesEl.removeEventListener('touchstart', disableTypingAutoFollow);
          messagesEl.removeEventListener('pointerdown', disableTypingAutoFollow);
        }
        this.renderAiWidgetHistory(widgetEl);
        if (preserveManualScroll && messagesEl instanceof HTMLElement) {
          messagesEl.scrollTop = preservedScrollTop;
        }
      }
    },

    fitAiInputHeight(widgetEl) {
      if (!(widgetEl instanceof HTMLElement)) return;
      const inputEl = widgetEl.querySelector('.one-button-ai-input');
      if (!(inputEl instanceof HTMLTextAreaElement)) return;

      const widgetHeight = Math.max(120, Number(widgetEl.clientHeight) || 120);
      const scaleValue = Number.parseFloat(getComputedStyle(widgetEl).getPropertyValue('--ai-scale')) || 1;
      const minHeight = Math.max(30, Math.round(34 * Math.min(1.15, scaleValue)));
      const maxHeight = Math.max(minHeight + 10, Math.min(190, Math.round(widgetHeight * 0.38)));

      inputEl.style.minHeight = `${minHeight}px`;
      inputEl.style.maxHeight = `${maxHeight}px`;
      inputEl.style.height = 'auto';
      inputEl.style.height = `${Math.min(maxHeight, Math.max(minHeight, inputEl.scrollHeight))}px`;
    },

    bindFullscreenClickAway() {
      if (this.overlayDismissBound) return;
      document.addEventListener('click', (event) => {
        const fullscreenEl = document.querySelector('#apps .one-button-ai-widget.fullscreen, #apps .one-button-calendar-widget.fullscreen');
        if (!(fullscreenEl instanceof HTMLElement)) return;
        if (event.target instanceof Node && fullscreenEl.contains(event.target)) return;

        event.preventDefault();
        event.stopPropagation();
        fullscreenEl.classList.remove('fullscreen');
        if (fullscreenEl.dataset.launcherOverlay === 'true') fullscreenEl.classList.add('launcher-collapsed');
        const aiIcon = fullscreenEl.querySelector('.one-button-ai-fullscreen-btn i');
        aiIcon?.classList.remove('uil-compress-arrows');
        aiIcon?.classList.add('uil-expand-arrows-alt');
        const calendarIcon = fullscreenEl.querySelector('.calendar-fullscreen-btn i');
        calendarIcon?.classList.remove('uil-compress-arrows');
        calendarIcon?.classList.add('uil-expand-arrows-alt');
        document.body.classList.remove('ai-chat-fullscreen');
        document.querySelectorAll('.classic-ai-launcher, .classic-calendar-launcher').forEach((button) => button.setAttribute('aria-pressed', 'false'));
      }, { capture: true });
      this.overlayDismissBound = true;
    },

    bindAiWidgetEvents(widgetEl) {
      if (!(widgetEl instanceof HTMLElement) || widgetEl.dataset.aiBound === 'true') return;

      const formEl = widgetEl.querySelector('.one-button-ai-form');
      const inputEl = widgetEl.querySelector('.one-button-ai-input');
      const clearBtn = widgetEl.querySelector('.one-button-ai-clear-btn');
      const historyBtn = widgetEl.querySelector('.one-button-ai-history-btn');
      const newBtn = widgetEl.querySelector('.one-button-ai-new-btn');
      const fullscreenBtn = widgetEl.querySelector('.one-button-ai-fullscreen-btn');
      const modelSelectEl = widgetEl.querySelector('.one-button-ai-model-select');
      const historyListEl = widgetEl.querySelector('.one-button-ai-history-list');
      const historyCloseBtn = widgetEl.querySelector('.one-button-ai-history-close');
      const clearHistoryBtn = widgetEl.querySelector('.one-button-ai-clear-history-btn');
      if (!(formEl instanceof HTMLFormElement) || !(inputEl instanceof HTMLTextAreaElement)) return;
      const widgetId = String(widgetEl.dataset.id || '').trim();
      if (!widgetId) return;

      const syncFullscreenIcon = (targetEl) => {
        if (!(targetEl instanceof HTMLElement)) return;
        const btn = targetEl.querySelector('.one-button-ai-fullscreen-btn');
        if (!(btn instanceof HTMLButtonElement)) return;
        const icon = btn.querySelector('i');
        if (!(icon instanceof HTMLElement)) return;
        const isFullscreen = targetEl.classList.contains('fullscreen');
        icon.classList.toggle('uil-compress-arrows', isFullscreen);
        icon.classList.toggle('uil-expand-arrows-alt', !isFullscreen);
      };

      const syncFullscreenBodyClass = () => {
        const anyFullscreen = document.querySelector('#apps .one-button-ai-widget.fullscreen, #apps .one-button-calendar-widget.fullscreen');
        document.body.classList.toggle('ai-chat-fullscreen', !!anyFullscreen);
      };

      if (clearBtn instanceof HTMLButtonElement) {
        clearBtn.addEventListener('click', (event) => {
          event.preventDefault();
          event.stopPropagation();
          this.clearAiActiveConversation(widgetId);
          this.renderAiWidgetHistory(widgetEl);
        });
      }

      if (newBtn instanceof HTMLButtonElement) {
        newBtn.addEventListener('click', (event) => {
          event.preventDefault();
          event.stopPropagation();
          this.createAiConversation(widgetId);
          this.setAiHistoryOpen(widgetEl, false);
          this.renderAiWidgetHistory(widgetEl);
          this.fitAiInputHeight(widgetEl);
        });
      }

      if (historyBtn instanceof HTMLButtonElement) {
        historyBtn.addEventListener('click', (event) => {
          event.preventDefault();
          event.stopPropagation();
          const nextOpen = widgetEl.dataset.aiHistoryOpen !== 'true';
          this.setAiHistoryOpen(widgetEl, nextOpen);
        });
      }

      if (historyCloseBtn instanceof HTMLButtonElement) {
        historyCloseBtn.addEventListener('click', (event) => {
          event.preventDefault();
          event.stopPropagation();
          this.setAiHistoryOpen(widgetEl, false);
        });
      }

      if (clearHistoryBtn instanceof HTMLButtonElement) {
        clearHistoryBtn.addEventListener('click', (event) => {
          event.preventDefault();
          event.stopPropagation();
          if (!confirm('Clear all AI chat history for this widget?')) return;
          this.clearAiAllHistory(widgetId);
          this.setAiHistoryOpen(widgetEl, false);
          this.renderAiWidgetHistory(widgetEl);
        });
      }

      if (historyListEl instanceof HTMLElement) {
        historyListEl.addEventListener('click', (event) => {
          const deleteBtn = event.target instanceof Element ? event.target.closest('[data-conversation-delete-id]') : null;
          if (deleteBtn instanceof HTMLElement) {
            const conversationId = String(deleteBtn.dataset.conversationDeleteId || '').trim();
            if (!conversationId) return;
            this.deleteAiConversation(widgetId, conversationId);
            this.renderAiWidgetHistory(widgetEl);
            return;
          }

          const selectBtn = event.target instanceof Element ? event.target.closest('[data-conversation-id]') : null;
          if (selectBtn instanceof HTMLElement) {
            const conversationId = String(selectBtn.dataset.conversationId || '').trim();
            if (!conversationId) return;
            this.setAiActiveConversation(widgetId, conversationId);
            this.setAiHistoryOpen(widgetEl, false);
            this.renderAiWidgetHistory(widgetEl);
          }
        });
      }

      if (modelSelectEl instanceof HTMLSelectElement) {
        modelSelectEl.addEventListener('change', () => {
          this.setWidgetSettings(widgetId, { model: modelSelectEl.value || '' }, 'ai');
        });
      }

      if (fullscreenBtn instanceof HTMLButtonElement) {
        fullscreenBtn.addEventListener('click', (event) => {
          event.preventDefault();
          event.stopPropagation();

          const willEnable = !widgetEl.classList.contains('fullscreen');
          document.querySelectorAll('#apps .one-button-ai-widget.fullscreen').forEach((otherEl) => {
            if (otherEl === widgetEl) return;
            otherEl.classList.remove('fullscreen');
            syncFullscreenIcon(otherEl);
          });

          widgetEl.classList.toggle('fullscreen', willEnable);
          if (!willEnable && widgetEl.dataset.launcherOverlay === 'true') {
            widgetEl.classList.add('launcher-collapsed');
          }
          if (!willEnable) {
            document.querySelectorAll('.classic-ai-launcher').forEach((button) => button.setAttribute('aria-pressed', 'false'));
          }
          syncFullscreenIcon(widgetEl);
          syncFullscreenBodyClass();
          this.fitAiInputHeight(widgetEl);

          const messagesEl = widgetEl.querySelector('.one-button-ai-messages');
          if (messagesEl instanceof HTMLElement) {
            messagesEl.scrollTop = messagesEl.scrollHeight;
          }

          if (willEnable) {
            inputEl.focus();
          }
        });
      }

      if (!this.aiFullscreenEscapeBound) {
        window.addEventListener('keydown', (event) => {
          if (event.key !== 'Escape') return;
          const fullscreenEl = document.querySelector('#apps .one-button-ai-widget.fullscreen, #apps .one-button-calendar-widget.fullscreen');
          if (!(fullscreenEl instanceof HTMLElement)) return;
          fullscreenEl.classList.remove('fullscreen');
          if (fullscreenEl.dataset.launcherOverlay === 'true') fullscreenEl.classList.add('launcher-collapsed');
          syncFullscreenIcon(fullscreenEl);
          syncFullscreenBodyClass();
          if (fullscreenEl.classList.contains('one-button-calendar-widget')) {
            document.querySelectorAll('.classic-calendar-launcher').forEach((button) => button.setAttribute('aria-pressed', 'false'));
          } else if (fullscreenEl.classList.contains('one-button-ai-widget')) {
            document.querySelectorAll('.classic-ai-launcher').forEach((button) => button.setAttribute('aria-pressed', 'false'));
          }
        });
        this.aiFullscreenEscapeBound = true;
      }

      inputEl.addEventListener('input', () => this.fitAiInputHeight(widgetEl));
      inputEl.addEventListener('keydown', (event) => {
        if (event.key === 'Enter' && !event.shiftKey) {
          event.preventDefault();
          formEl.requestSubmit();
        }
      });

      formEl.addEventListener('submit', (event) => {
        event.preventDefault();
        if (this.isEditMode) return;
        const prompt = inputEl.value.trim();
        if (!prompt) return;
        inputEl.value = '';
        this.fitAiInputHeight(widgetEl);
        this.sendAiWidgetPrompt(widgetEl, prompt);
      });

      syncFullscreenIcon(widgetEl);
      syncFullscreenBodyClass();
      this.fitAiInputHeight(widgetEl);
      widgetEl.dataset.aiBound = 'true';
    },

    ensureAiChatWidget(widgetId = ONE_BUTTON_AI_WIDGET_ID) {
      const appsSection = document.getElementById('apps');
      if (!appsSection) return null;
      ensureAiFormattingLibraries();

      let aiWidgetEl = this.getWidgetById(widgetId);
      if (!aiWidgetEl && widgetId === ONE_BUTTON_AI_WIDGET_ID) {
        aiWidgetEl = document.getElementById('ai-chat-widget');
      }
      if (!aiWidgetEl) {
        aiWidgetEl = document.createElement('section');
        aiWidgetEl.className = 'widget one-button-widget one-button-ai-widget';
        aiWidgetEl.innerHTML = this.buildAiWidgetMarkup();
        appsSection.appendChild(aiWidgetEl);
      } else if (aiWidgetEl.parentElement !== appsSection) {
        appsSection.appendChild(aiWidgetEl);
      }

      if (!aiWidgetEl.querySelector('.one-button-ai-messages')
        || !aiWidgetEl.querySelector('.one-button-ai-history-panel')
        || !aiWidgetEl.querySelector('.one-button-ai-model-select')) {
        aiWidgetEl.innerHTML = this.buildAiWidgetMarkup();
      }

      if (widgetId === ONE_BUTTON_AI_WIDGET_ID && !aiWidgetEl.id) {
        aiWidgetEl.id = 'ai-chat-widget';
      }

      aiWidgetEl.classList.add('one-button-widget', 'one-button-ai-widget');
      aiWidgetEl.dataset.widgetType = 'ai';
      aiWidgetEl.dataset.id = widgetId;
      if (!aiWidgetEl.dataset.aiHistoryOpen) {
        aiWidgetEl.dataset.aiHistoryOpen = 'false';
      }

      const modelSelectEl = aiWidgetEl.querySelector('.one-button-ai-model-select');
      if (modelSelectEl instanceof HTMLSelectElement) {
        const settings = this.getWidgetSettings(widgetId, 'ai');
        const preferredModel = String(settings.model || '').trim();
        const selectedModel = preferredModel && CONFIG.AI_MODELS[preferredModel] ? preferredModel : '';
        modelSelectEl.innerHTML = this.buildAiModelOptionsMarkup(selectedModel);
        modelSelectEl.value = selectedModel;
      }

      if (!aiWidgetEl.querySelector('.single-resize-handle')) {
        aiWidgetEl.appendChild(this.buildResizeHandle('Resize AI chat widget'));
      }
      if (!aiWidgetEl.querySelector('.single-settings-handle')) {
        aiWidgetEl.appendChild(this.buildSettingsHandle('AI chat widget settings'));
      }

      this.bindAiWidgetEvents(aiWidgetEl);
      this.bindFullscreenClickAway();
      this.renderAiWidgetHistory(aiWidgetEl);
      this.fitAiInputHeight(aiWidgetEl);
      return aiWidgetEl;
    },

    buildImageWidgetMarkup() {
      return `
        <div class="one-button-image-frame">
          <img class="one-button-image-preview" alt="Custom widget image">
          <div class="one-button-image-empty">Set an image in widget settings.</div>
        </div>
      `;
    },

    ensureImageWidget(widgetId = ONE_BUTTON_IMAGE_WIDGET_ID) {
      const appsSection = document.getElementById('apps');
      if (!appsSection) return null;

      let imageWidgetEl = this.getWidgetById(widgetId);
      if (!imageWidgetEl) {
        imageWidgetEl = document.createElement('section');
        imageWidgetEl.className = 'widget one-button-widget one-button-image-widget';
        imageWidgetEl.innerHTML = this.buildImageWidgetMarkup();
        appsSection.appendChild(imageWidgetEl);
      } else if (imageWidgetEl.parentElement !== appsSection) {
        appsSection.appendChild(imageWidgetEl);
      }

      if (!imageWidgetEl.querySelector('.one-button-image-frame')) {
        imageWidgetEl.innerHTML = this.buildImageWidgetMarkup();
      }

      imageWidgetEl.classList.add('one-button-widget', 'one-button-image-widget');
      imageWidgetEl.dataset.widgetType = 'image';
      imageWidgetEl.dataset.id = widgetId;

      if (!imageWidgetEl.querySelector('.single-resize-handle')) {
        imageWidgetEl.appendChild(this.buildResizeHandle('Resize image widget'));
      }
      if (!imageWidgetEl.querySelector('.single-settings-handle')) {
        imageWidgetEl.appendChild(this.buildSettingsHandle('Image widget settings'));
      }
      return imageWidgetEl;
    },

    buildTextWidgetMarkup() {
      return '<div class="one-button-text-content">Custom Text</div>';
    },

    ensureTextWidget(widgetId = ONE_BUTTON_TEXT_WIDGET_ID) {
      const appsSection = document.getElementById('apps');
      if (!appsSection) return null;

      let textWidgetEl = this.getWidgetById(widgetId);
      if (!textWidgetEl) {
        textWidgetEl = document.createElement('section');
        textWidgetEl.className = 'widget one-button-widget one-button-text-widget';
        textWidgetEl.innerHTML = this.buildTextWidgetMarkup();
        appsSection.appendChild(textWidgetEl);
      } else if (textWidgetEl.parentElement !== appsSection) {
        appsSection.appendChild(textWidgetEl);
      }

      if (!textWidgetEl.querySelector('.one-button-text-content')) {
        textWidgetEl.innerHTML = this.buildTextWidgetMarkup();
      }

      textWidgetEl.classList.add('one-button-widget', 'one-button-text-widget');
      textWidgetEl.dataset.widgetType = 'text';
      textWidgetEl.dataset.id = widgetId;

      if (!textWidgetEl.querySelector('.single-resize-handle')) {
        textWidgetEl.appendChild(this.buildResizeHandle('Resize text widget'));
      }
      if (!textWidgetEl.querySelector('.single-settings-handle')) {
        textWidgetEl.appendChild(this.buildSettingsHandle('Text widget settings'));
      }
      return textWidgetEl;
    },

    buildNotesWidgetMarkup() {
      return `
        <div class="one-button-notes-header">
          <div class="one-button-notes-title">Notes</div>
          <div class="one-button-notes-actions">
            <button type="button" class="one-button-notes-history-btn" title="Notes history" aria-label="Notes history">
              <i class="uil uil-history" aria-hidden="true"></i>
            </button>
            <button type="button" class="one-button-notes-new-btn" title="New note" aria-label="New note">
              <i class="uil uil-plus" aria-hidden="true"></i>
            </button>
            <div class="one-button-notes-toolbar" role="toolbar" aria-label="Formatting">
              <button type="button" class="one-button-notes-tool" data-notes-cmd="bold" title="Bold (Ctrl+B)" aria-label="Bold">
                <span class="notes-tool-label notes-tool-bold">B</span>
              </button>
              <button type="button" class="one-button-notes-tool" data-notes-cmd="italic" title="Italic (Ctrl+I)" aria-label="Italic">
                <span class="notes-tool-label notes-tool-italic">I</span>
              </button>
              <button type="button" class="one-button-notes-tool" data-notes-cmd="underline" title="Underline (Ctrl+U)" aria-label="Underline">
                <span class="notes-tool-label notes-tool-underline">U</span>
              </button>
              <button type="button" class="one-button-notes-tool" data-notes-cmd="insertUnorderedList" title="Bullet list" aria-label="Bullet list">
                <span class="notes-tool-label">•</span>
              </button>
              <button type="button" class="one-button-notes-tool" data-notes-cmd="insertOrderedList" title="Numbered list" aria-label="Numbered list">
                <span class="notes-tool-label">1.</span>
              </button>
            </div>
            <button type="button" class="one-button-notes-clear-btn" title="Clear notes" aria-label="Clear notes">
              <i class="uil uil-trash-alt" aria-hidden="true"></i>
            </button>
          </div>
        </div>
        <div class="one-button-notes-history-panel" hidden>
          <div class="one-button-notes-history-head">
            <span>Notes</span>
            <button type="button" class="one-button-notes-history-close" aria-label="Close notes history">
              <i class="uil uil-times"></i>
            </button>
          </div>
          <div class="one-button-notes-history-list"></div>
          <button type="button" class="one-button-notes-clear-history-btn settings-btn">Clear All Notes</button>
        </div>
        <div class="one-button-notes-editor" contenteditable="true" role="textbox" aria-multiline="true" data-placeholder="Write a note..."></div>
      `.trim();
    },

    bindNotesWidgetEvents(widgetEl) {
      if (!(widgetEl instanceof HTMLElement) || widgetEl.dataset.notesBound === 'true') return;
      const widgetId = String(widgetEl.dataset.id || '').trim();
      if (!widgetId) return;

      const editorEl = widgetEl.querySelector('.one-button-notes-editor');
      const clearBtn = widgetEl.querySelector('.one-button-notes-clear-btn');
      const toolbar = widgetEl.querySelector('.one-button-notes-toolbar');
      const historyBtn = widgetEl.querySelector('.one-button-notes-history-btn');
      const newBtn = widgetEl.querySelector('.one-button-notes-new-btn');
      const panelEl = widgetEl.querySelector('.one-button-notes-history-panel');
      const listEl = widgetEl.querySelector('.one-button-notes-history-list');
      const closeBtn = widgetEl.querySelector('.one-button-notes-history-close');
      const clearAllBtn = widgetEl.querySelector('.one-button-notes-clear-history-btn');
      if (!(editorEl instanceof HTMLElement)) return;

      let saveTimer = null;
      const commit = () => {
        if (saveTimer) window.clearTimeout(saveTimer);
        saveTimer = null;
        const html = editorEl.innerHTML;
        const text = editorEl.textContent || '';
        const state = this.getNotesState(widgetId);
        const idx = state.notes.findIndex((note) => note.id === state.activeNoteId);
        if (idx < 0) return;
        const nowIso = new Date().toISOString();
        const next = { ...state.notes[idx] };
        next.html = html;
        next.text = text;
        next.updatedAt = nowIso;
        if (next.titleMode !== 'custom') {
          next.title = this.buildNotesTitlePreview({ text });
        }
        const nextNotes = [...state.notes];
        nextNotes[idx] = this.normalizeNotesItem(next, idx);
        state.notes = nextNotes;
        this.saveNotesState(widgetId, state);
      };

      editorEl.addEventListener('input', () => {
        if (this.isEditMode) return;
        if (saveTimer) window.clearTimeout(saveTimer);
        saveTimer = window.setTimeout(commit, 250);
      });
      editorEl.addEventListener('blur', () => {
        if (this.isEditMode) return;
        commit();
      });

      editorEl.addEventListener('keydown', (event) => {
        if (this.isEditMode) return;
        if (event.key === 'Tab') {
          event.preventDefault();
          document.execCommand('insertText', false, '  ');
        }
      });

      if (toolbar instanceof HTMLElement) {
        toolbar.addEventListener('click', (event) => {
          const btn = event.target instanceof Element ? event.target.closest('[data-notes-cmd]') : null;
          if (!(btn instanceof HTMLButtonElement)) return;
          event.preventDefault();
          event.stopPropagation();
          if (this.isEditMode) return;

          const cmd = String(btn.dataset.notesCmd || '').trim();
          if (!cmd) return;
          editorEl.focus();
          try {
            document.execCommand(cmd, false, null);
          } catch (e) {
            // ignore
          }
          commit();
        });
      }

      if (clearBtn instanceof HTMLButtonElement) {
        clearBtn.addEventListener('click', (event) => {
          event.preventDefault();
          event.stopPropagation();
          if (this.isEditMode) return;
          editorEl.innerHTML = '';
          const state = this.getNotesState(widgetId);
          const idx = state.notes.findIndex((note) => note.id === state.activeNoteId);
          if (idx >= 0) {
            const nowIso = new Date().toISOString();
            const next = { ...state.notes[idx], html: '', text: '', updatedAt: nowIso };
            if (next.titleMode !== 'custom') next.title = 'New Note';
            const nextNotes = [...state.notes];
            nextNotes[idx] = this.normalizeNotesItem(next, idx);
            state.notes = nextNotes;
            this.saveNotesState(widgetId, state);
          }
          editorEl.focus();
        });
      }

      const renderAndOpenHistory = (shouldOpen) => {
        const state = this.getNotesState(widgetId);
        this.renderNotesHistoryList(widgetEl, state);
        this.setNotesHistoryOpen(widgetEl, shouldOpen);
      };

      if (historyBtn instanceof HTMLButtonElement) {
        historyBtn.addEventListener('click', (event) => {
          event.preventDefault();
          event.stopPropagation();
          if (this.isEditMode) return;
          const willOpen = widgetEl.dataset.notesHistoryOpen !== 'true';
          renderAndOpenHistory(willOpen);
        });
      }

      if (newBtn instanceof HTMLButtonElement) {
        newBtn.addEventListener('click', (event) => {
          event.preventDefault();
          event.stopPropagation();
          if (this.isEditMode) return;
          this.createNotesItem(widgetId);
          this.setNotesHistoryOpen(widgetEl, false);
          editorEl.focus();
        });
      }

      if (closeBtn instanceof HTMLButtonElement) {
        closeBtn.addEventListener('click', (event) => {
          event.preventDefault();
          event.stopPropagation();
          if (this.isEditMode) return;
          this.setNotesHistoryOpen(widgetEl, false);
        });
      }

      if (listEl instanceof HTMLElement) {
        listEl.addEventListener('click', (event) => {
          const target = event.target instanceof Element ? event.target : null;
          if (!target) return;
          const selectBtn = target.closest('[data-note-id]');
          if (selectBtn instanceof HTMLButtonElement) {
            event.preventDefault();
            event.stopPropagation();
            if (this.isEditMode) return;
            const noteId = String(selectBtn.dataset.noteId || '').trim();
            if (!noteId) return;
            this.setNotesActiveNote(widgetId, noteId);
            this.setNotesHistoryOpen(widgetEl, false);
            editorEl.focus();
            return;
          }

          const renameBtn = target.closest('[data-note-rename-id]');
          if (renameBtn instanceof HTMLButtonElement) {
            event.preventDefault();
            event.stopPropagation();
            if (this.isEditMode) return;
            const noteId = String(renameBtn.dataset.noteRenameId || '').trim();
            if (!noteId) return;
            const state = this.getNotesState(widgetId);
            const current = state.notes.find((note) => note.id === noteId);
            const nextTitle = prompt('Rename note:', String(current?.title || ''));
            if (nextTitle == null) return;
            this.renameNotesItem(widgetId, noteId, nextTitle);
            renderAndOpenHistory(true);
            return;
          }

          const deleteBtn = target.closest('[data-note-delete-id]');
          if (deleteBtn instanceof HTMLButtonElement) {
            event.preventDefault();
            event.stopPropagation();
            if (this.isEditMode) return;
            const noteId = String(deleteBtn.dataset.noteDeleteId || '').trim();
            if (!noteId) return;
            if (!confirm('Delete this note?')) return;
            this.deleteNotesItem(widgetId, noteId);
            renderAndOpenHistory(true);
          }
        });
      }

      if (clearAllBtn instanceof HTMLButtonElement) {
        clearAllBtn.addEventListener('click', (event) => {
          event.preventDefault();
          event.stopPropagation();
          if (this.isEditMode) return;
          if (!confirm('Clear all notes in this widget? This cannot be undone.')) return;
          const fresh = this.normalizeNotesItem({ id: `note-${Date.now()}-fresh`, titleMode: 'auto', title: '', html: '', text: '' });
          this.saveNotesState(widgetId, { notes: [fresh], activeNoteId: fresh.id });
          this.setNotesHistoryOpen(widgetEl, false);
          editorEl.focus();
        });
      }

      // Ensure state is migrated and list can render on first open.
      this.getNotesState(widgetId);
      if (panelEl instanceof HTMLElement) this.setNotesHistoryOpen(widgetEl, widgetEl.dataset.notesHistoryOpen === 'true');

      widgetEl.dataset.notesBound = 'true';
    },

    ensureNotesWidget(widgetId = ONE_BUTTON_NOTES_WIDGET_ID) {
      const appsSection = document.getElementById('apps');
      if (!appsSection) return null;

      let notesWidgetEl = this.getWidgetById(widgetId);
      if (!notesWidgetEl) {
        notesWidgetEl = document.createElement('section');
        notesWidgetEl.className = 'widget one-button-widget one-button-notes-widget';
        notesWidgetEl.innerHTML = this.buildNotesWidgetMarkup();
        appsSection.appendChild(notesWidgetEl);
      } else if (notesWidgetEl.parentElement !== appsSection) {
        appsSection.appendChild(notesWidgetEl);
      }

      if (!notesWidgetEl.querySelector('.one-button-notes-editor')) {
        notesWidgetEl.innerHTML = this.buildNotesWidgetMarkup();
      }
      if (!notesWidgetEl.querySelector('.one-button-notes-history-panel') || !notesWidgetEl.querySelector('.one-button-notes-history-btn')) {
        notesWidgetEl.innerHTML = this.buildNotesWidgetMarkup();
      }

      notesWidgetEl.classList.add('one-button-widget', 'one-button-notes-widget');
      notesWidgetEl.dataset.widgetType = 'notes';
      notesWidgetEl.dataset.id = widgetId;

      if (!notesWidgetEl.querySelector('.single-resize-handle')) {
        notesWidgetEl.appendChild(this.buildResizeHandle('Resize notes widget'));
      }
      if (!notesWidgetEl.querySelector('.single-settings-handle')) {
        notesWidgetEl.appendChild(this.buildSettingsHandle('Notes widget settings'));
      }

      this.bindNotesWidgetEvents(notesWidgetEl);
      return notesWidgetEl;
    },

    buildTodoWidgetMarkup() {
      return `
        <div class="one-button-todo-header">
          <div class="one-button-todo-title">To-do</div>
          <div class="one-button-todo-actions">
            <button type="button" class="one-button-todo-clear-done-btn" title="Clear completed" aria-label="Clear completed">
              <i class="uil uil-check-circle" aria-hidden="true"></i>
            </button>
            <button type="button" class="one-button-todo-clear-all-btn" title="Clear all" aria-label="Clear all">
              <i class="uil uil-trash-alt" aria-hidden="true"></i>
            </button>
          </div>
        </div>
        <div class="one-button-todo-list" role="list"></div>
        <form class="one-button-todo-form">
          <input type="text" class="one-button-todo-input" placeholder="Add a task..." autocomplete="off">
          <button type="submit" class="one-button-todo-add-btn" aria-label="Add task">
            <i class="uil uil-plus" aria-hidden="true"></i>
          </button>
        </form>
      `.trim();
    },

    renderTodoWidgetList(widgetEl, settings) {
      if (!(widgetEl instanceof HTMLElement)) return;
      const listEl = widgetEl.querySelector('.one-button-todo-list');
      if (!(listEl instanceof HTMLElement)) return;

      const items = Array.isArray(settings?.items) ? settings.items : [];
      const showCompleted = settings?.showCompleted !== false;
      const visible = showCompleted ? items : items.filter((item) => item && item.done !== true);

      if (visible.length === 0) {
        listEl.innerHTML = '<div class="one-button-todo-empty">No tasks yet.</div>';
        return;
      }

      listEl.innerHTML = visible.map((item) => {
        const id = String(item?.id || '').trim();
        const text = String(item?.text || '').trim();
        const done = item?.done === true;
        const safeText = this.escapeAiHtml(text || 'Untitled task');
        const safeId = this.escapeAiHtml(id);
        return `
          <div class="one-button-todo-item${done ? ' is-done' : ''}" data-item-id="${safeId}">
            <label class="one-button-todo-label">
              <input class="one-button-todo-checkbox" type="checkbox" data-item-id="${safeId}" ${done ? 'checked' : ''}>
              <span class="one-button-todo-text">${safeText}</span>
            </label>
            <div class="one-button-todo-item-actions">
              <button type="button" class="one-button-todo-edit-btn" data-todo-edit-id="${safeId}" title="Edit" aria-label="Edit">
                <i class="uil uil-pen" aria-hidden="true"></i>
              </button>
              <button type="button" class="one-button-todo-delete-btn" data-todo-delete-id="${safeId}" title="Delete" aria-label="Delete">
                <i class="uil uil-times" aria-hidden="true"></i>
              </button>
            </div>
          </div>
        `.trim();
      }).join('');
    },

    bindTodoWidgetEvents(widgetEl) {
      if (!(widgetEl instanceof HTMLElement) || widgetEl.dataset.todoBound === 'true') return;
      const widgetId = String(widgetEl.dataset.id || '').trim();
      if (!widgetId) return;

      const formEl = widgetEl.querySelector('.one-button-todo-form');
      const inputEl = widgetEl.querySelector('.one-button-todo-input');
      const listEl = widgetEl.querySelector('.one-button-todo-list');
      const clearDoneBtn = widgetEl.querySelector('.one-button-todo-clear-done-btn');
      const clearAllBtn = widgetEl.querySelector('.one-button-todo-clear-all-btn');

      const getItems = () => {
        const settings = this.getWidgetSettings(widgetId, 'todo');
        return Array.isArray(settings.items) ? settings.items : [];
      };

      const setItems = (items) => {
        this.setWidgetSettings(widgetId, { items }, 'todo');
      };

      if (formEl instanceof HTMLFormElement && inputEl instanceof HTMLInputElement) {
        formEl.addEventListener('submit', (event) => {
          event.preventDefault();
          if (this.isEditMode) return;
          const text = inputEl.value.trim();
          if (!text) return;

          const id = `todo-${Date.now().toString(16)}-${Math.random().toString(16).slice(2, 8)}`;
          const next = [...getItems(), { id, text, done: false, createdAt: Date.now() }];
          inputEl.value = '';
          setItems(next);
          inputEl.focus();
        });
      }

      if (listEl instanceof HTMLElement) {
        listEl.addEventListener('change', (event) => {
          const target = event.target;
          if (!(target instanceof HTMLInputElement) || target.type !== 'checkbox') return;
          const itemId = String(target.dataset.itemId || '').trim();
          if (!itemId) return;

          const next = getItems().map((item) => (
            item && String(item.id || '').trim() === itemId
              ? { ...item, done: !!target.checked }
              : item
          ));
          setItems(next);
        });

        listEl.addEventListener('click', (event) => {
          const deleteBtn = event.target instanceof Element ? event.target.closest('[data-todo-delete-id]') : null;
          if (deleteBtn instanceof HTMLElement) {
            event.preventDefault();
            event.stopPropagation();
            const itemId = String(deleteBtn.dataset.todoDeleteId || '').trim();
            if (!itemId) return;
            const next = getItems().filter((item) => String(item?.id || '').trim() !== itemId);
            setItems(next);
            return;
          }

          const editBtn = event.target instanceof Element ? event.target.closest('[data-todo-edit-id]') : null;
          if (editBtn instanceof HTMLElement) {
            event.preventDefault();
            event.stopPropagation();
            const itemId = String(editBtn.dataset.todoEditId || '').trim();
            if (!itemId) return;
            const items = getItems();
            const index = items.findIndex((item) => String(item?.id || '').trim() === itemId);
            if (index === -1) return;
            const currentText = String(items[index]?.text || '').trim();
            const nextText = prompt('Edit task', currentText) ?? '';
            const trimmed = nextText.trim();
            if (!trimmed) return;
            const next = items.slice();
            next[index] = { ...next[index], text: trimmed };
            setItems(next);
          }
        });
      }

      if (clearDoneBtn instanceof HTMLButtonElement) {
        clearDoneBtn.addEventListener('click', (event) => {
          event.preventDefault();
          event.stopPropagation();
          const remaining = getItems().filter((item) => item && item.done !== true);
          setItems(remaining);
        });
      }

      if (clearAllBtn instanceof HTMLButtonElement) {
        clearAllBtn.addEventListener('click', (event) => {
          event.preventDefault();
          event.stopPropagation();
          if (!confirm('Clear all tasks?')) return;
          setItems([]);
        });
      }

      widgetEl.dataset.todoBound = 'true';
    },

    ensureTodoWidget(widgetId = ONE_BUTTON_TODO_WIDGET_ID) {
      const appsSection = document.getElementById('apps');
      if (!appsSection) return null;

      let todoWidgetEl = this.getWidgetById(widgetId);
      if (!todoWidgetEl) {
        todoWidgetEl = document.createElement('section');
        todoWidgetEl.className = 'widget one-button-widget one-button-todo-widget';
        todoWidgetEl.innerHTML = this.buildTodoWidgetMarkup();
        appsSection.appendChild(todoWidgetEl);
      } else if (todoWidgetEl.parentElement !== appsSection) {
        appsSection.appendChild(todoWidgetEl);
      }

      if (!todoWidgetEl.querySelector('.one-button-todo-list')) {
        todoWidgetEl.innerHTML = this.buildTodoWidgetMarkup();
      }

      todoWidgetEl.classList.add('one-button-widget', 'one-button-todo-widget');
      todoWidgetEl.dataset.widgetType = 'todo';
      todoWidgetEl.dataset.id = widgetId;

      if (!todoWidgetEl.querySelector('.single-resize-handle')) {
        todoWidgetEl.appendChild(this.buildResizeHandle('Resize to-do widget'));
      }
      if (!todoWidgetEl.querySelector('.single-settings-handle')) {
        todoWidgetEl.appendChild(this.buildSettingsHandle('To-do widget settings'));
      }

      this.bindTodoWidgetEvents(todoWidgetEl);
      return todoWidgetEl;
    },

    buildTimerWidgetMarkup() {
      return `
        <div class="one-button-timer-header">
          <div class="one-button-timer-title">Stopwatch</div>
        </div>
        <div class="one-button-timer-display" aria-live="polite">00:00:00.00</div>
        <div class="one-button-timer-controls">
          <button type="button" class="one-button-timer-start-btn" aria-label="Start stopwatch">
            <i class="uil uil-play" aria-hidden="true"></i>
            <span>Start</span>
          </button>
          <button type="button" class="one-button-timer-reset-btn" aria-label="Reset stopwatch">
            <i class="uil uil-refresh" aria-hidden="true"></i>
            <span>Reset</span>
          </button>
        </div>
      `.trim();
    },

    formatHms(totalMs, options = {}) {
      const ms = Math.max(0, Number(totalMs) || 0);
      const totalSeconds = Math.floor(ms / 1000);
      const hours = Math.floor(totalSeconds / 3600);
      const minutes = Math.floor((totalSeconds % 3600) / 60);
      const seconds = totalSeconds % 60;

      const showHours = options.showHours !== false;
      if (!showHours && hours <= 0) {
        return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
      }
      return `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
    },

    formatStopwatch(totalMs) {
      const ms = Math.max(0, Number(totalMs) || 0);
      const totalSeconds = Math.floor(ms / 1000);
      const hours = Math.floor(totalSeconds / 3600);
      const minutes = Math.floor((totalSeconds % 3600) / 60);
      const seconds = totalSeconds % 60;
      const centiseconds = Math.floor((ms % 1000) / 10);
      return `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}.${String(centiseconds).padStart(2, '0')}`;
    },

    formatDurationForInput(totalMs) {
      const ms = Math.max(0, Number(totalMs) || 0);
      const totalSeconds = Math.floor(ms / 1000);
      const hours = Math.floor(totalSeconds / 3600);
      const minutes = Math.floor((totalSeconds % 3600) / 60);
      const seconds = totalSeconds % 60;
      if (hours > 0) {
        return `${hours}:${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
      }
      return `${minutes}:${String(seconds).padStart(2, '0')}`;
    },

    getAlarmAudioContext() {
      if (this.alarmAudioCtx) return this.alarmAudioCtx;
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return null;
      try {
        this.alarmAudioCtx = new Ctx();
        return this.alarmAudioCtx;
      } catch {
        return null;
      }
    },

    unlockAlarmAudio() {
      const ctx = this.getAlarmAudioContext();
      if (!ctx) return;
      if (ctx.state === 'suspended') {
        ctx.resume().catch(() => {});
      }
    },

    playBeepSequence(options = {}) {
      const ctx = this.getAlarmAudioContext();
      if (!ctx) return;
      if (ctx.state === 'suspended') {
        ctx.resume().catch(() => {});
      }

      const count = Math.max(1, Math.min(10, Number(options.count) || 3));
      const frequency = Math.max(100, Math.min(2400, Number(options.frequency) || 880));
      const beepMs = Math.max(40, Math.min(800, Number(options.beepMs) || 140));
      const gapMs = Math.max(40, Math.min(1200, Number(options.gapMs) || 90));
      const volume = Math.max(0.02, Math.min(1, Number(options.volume) || 0.09));
      const typeRaw = String(options.type || 'sine').trim().toLowerCase();
      const type = ['sine', 'square', 'triangle', 'sawtooth'].includes(typeRaw) ? typeRaw : 'sine';

      const now = ctx.currentTime;
      const beepSec = beepMs / 1000;
      const gapSec = gapMs / 1000;
      const totalSec = count * beepSec + Math.max(0, (count - 1)) * gapSec;

      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.0001, now);
      gain.connect(ctx.destination);

      const osc = ctx.createOscillator();
      osc.type = type;
      osc.frequency.setValueAtTime(frequency, now);
      osc.connect(gain);

      for (let i = 0; i < count; i += 1) {
        const t0 = now + (i * (beepSec + gapSec));
        const t1 = t0 + beepSec;
        gain.gain.setValueAtTime(0.0001, t0);
        gain.gain.linearRampToValueAtTime(volume, t0 + 0.01);
        gain.gain.setValueAtTime(volume, Math.max(t0 + 0.02, t1 - 0.03));
        gain.gain.linearRampToValueAtTime(0.0001, t1);
      }

      osc.start(now);
      osc.stop(now + totalSec + 0.02);
      osc.onended = () => {
        try { osc.disconnect(); } catch {}
        try { gain.disconnect(); } catch {}
      };
    },

    getTimerElapsedMs(settings, nowMs = Date.now()) {
      const elapsed = Math.max(0, Number(settings?.elapsedMs) || 0);
      if (settings?.running === true && Number.isFinite(Number(settings?.startedAt)) && Number(settings.startedAt) > 0) {
        const delta = Math.max(0, nowMs - Number(settings.startedAt));
        return elapsed + delta;
      }
      return elapsed;
    },

    renderTimerWidget(widgetEl, settings) {
      if (!(widgetEl instanceof HTMLElement)) return;
      const displayEl = widgetEl.querySelector('.one-button-timer-display');
      const startBtn = widgetEl.querySelector('.one-button-timer-start-btn');
      const startIcon = startBtn?.querySelector('i');
      const startLabel = startBtn?.querySelector('span');

      const elapsedMs = this.getTimerElapsedMs(settings);
      if (displayEl instanceof HTMLElement) {
        displayEl.textContent = this.formatStopwatch(elapsedMs);
      }

      const running = settings?.running === true;
      if (startBtn instanceof HTMLButtonElement) {
        startBtn.setAttribute('aria-label', running ? 'Pause stopwatch' : 'Start stopwatch');
      }
      if (startIcon instanceof HTMLElement) {
        startIcon.className = `uil ${running ? 'uil-pause' : 'uil-play'}`;
      }
      if (startLabel instanceof HTMLElement) {
        startLabel.textContent = running ? 'Pause' : 'Start';
      }
    },

    syncTimerTicker(widgetEl, settings) {
      if (!(widgetEl instanceof HTMLElement)) return;
      const widgetId = String(widgetEl.dataset.id || '').trim();
      if (!widgetId) return;

      const running = settings?.running === true;
      const existing = this.timerTickersById[widgetId];

      if (!running && existing) {
        window.clearInterval(existing);
        delete this.timerTickersById[widgetId];
        return;
      }

      if (running && !existing) {
        this.timerTickersById[widgetId] = window.setInterval(() => {
          const el = this.getWidgetById(widgetId);
          if (!(el instanceof HTMLElement)) {
            const current = this.timerTickersById[widgetId];
            if (current) window.clearInterval(current);
            delete this.timerTickersById[widgetId];
            return;
          }

          const currentSettings = this.getWidgetSettings(widgetId, 'timer');
          this.renderTimerWidget(el, currentSettings);
        }, 50);
      }
    },

    bindTimerWidgetEvents(widgetEl) {
      if (!(widgetEl instanceof HTMLElement) || widgetEl.dataset.timerBound === 'true') return;
      const widgetId = String(widgetEl.dataset.id || '').trim();
      if (!widgetId) return;

      const startBtn = widgetEl.querySelector('.one-button-timer-start-btn');
      const resetBtn = widgetEl.querySelector('.one-button-timer-reset-btn');

      if (startBtn instanceof HTMLButtonElement) {
        startBtn.addEventListener('click', (event) => {
          event.preventDefault();
          event.stopPropagation();
          if (this.isEditMode) return;

          const settings = this.getWidgetSettings(widgetId, 'timer');
          if (settings.running === true) {
            const elapsedMs = this.getTimerElapsedMs(settings);
            this.setWidgetSettings(widgetId, { running: false, startedAt: 0, elapsedMs }, 'timer');
          } else {
            this.setWidgetSettings(widgetId, { running: true, startedAt: Date.now() }, 'timer');
          }
        });
      }

      if (resetBtn instanceof HTMLButtonElement) {
        resetBtn.addEventListener('click', (event) => {
          event.preventDefault();
          event.stopPropagation();
          if (this.isEditMode) return;
          this.setWidgetSettings(widgetId, { running: false, startedAt: 0, elapsedMs: 0 }, 'timer');
        });
      }

      widgetEl.dataset.timerBound = 'true';
    },

    ensureTimerWidget(widgetId = ONE_BUTTON_TIMER_WIDGET_ID) {
      const appsSection = document.getElementById('apps');
      if (!appsSection) return null;

      let timerWidgetEl = this.getWidgetById(widgetId);
      if (!timerWidgetEl) {
        timerWidgetEl = document.createElement('section');
        timerWidgetEl.className = 'widget one-button-widget one-button-timer-widget';
        timerWidgetEl.innerHTML = this.buildTimerWidgetMarkup();
        appsSection.appendChild(timerWidgetEl);
      } else if (timerWidgetEl.parentElement !== appsSection) {
        appsSection.appendChild(timerWidgetEl);
      }

      if (!timerWidgetEl.querySelector('.one-button-timer-display') || !timerWidgetEl.querySelector('.one-button-timer-reset-btn')) {
        timerWidgetEl.innerHTML = this.buildTimerWidgetMarkup();
      }

      timerWidgetEl.classList.add('one-button-widget', 'one-button-timer-widget');
      timerWidgetEl.dataset.widgetType = 'timer';
      timerWidgetEl.dataset.id = widgetId;

      if (!timerWidgetEl.querySelector('.single-resize-handle')) {
        timerWidgetEl.appendChild(this.buildResizeHandle('Resize stopwatch widget'));
      }
      if (!timerWidgetEl.querySelector('.single-settings-handle')) {
        timerWidgetEl.appendChild(this.buildSettingsHandle('Stopwatch widget settings'));
      }

      this.bindTimerWidgetEvents(timerWidgetEl);
      return timerWidgetEl;
    },

    buildCountdownWidgetMarkup() {
      return `
        <div class="one-button-countdown-header">
          <div class="one-button-countdown-title">Timer</div>
        </div>
        <div class="one-button-countdown-display" aria-live="polite">00:05:00</div>
        <div class="one-button-countdown-picker" role="group" aria-label="Set timer duration">
          <div class="one-button-countdown-stepper" data-seg="h">
            <button type="button" class="one-button-countdown-step-btn one-button-countdown-step-up" data-delta="1" aria-label="Increase hours">
              <i class="uil uil-angle-up" aria-hidden="true"></i>
            </button>
            <div class="one-button-countdown-step-value" aria-label="Hours">00</div>
            <button type="button" class="one-button-countdown-step-btn one-button-countdown-step-down" data-delta="-1" aria-label="Decrease hours">
              <i class="uil uil-angle-down" aria-hidden="true"></i>
            </button>
          </div>
          <div class="one-button-countdown-step-sep" aria-hidden="true">:</div>
          <div class="one-button-countdown-stepper" data-seg="m">
            <button type="button" class="one-button-countdown-step-btn one-button-countdown-step-up" data-delta="1" aria-label="Increase minutes">
              <i class="uil uil-angle-up" aria-hidden="true"></i>
            </button>
            <div class="one-button-countdown-step-value" aria-label="Minutes">00</div>
            <button type="button" class="one-button-countdown-step-btn one-button-countdown-step-down" data-delta="-1" aria-label="Decrease minutes">
              <i class="uil uil-angle-down" aria-hidden="true"></i>
            </button>
          </div>
          <div class="one-button-countdown-step-sep" aria-hidden="true">:</div>
          <div class="one-button-countdown-stepper" data-seg="s">
            <button type="button" class="one-button-countdown-step-btn one-button-countdown-step-up" data-delta="1" aria-label="Increase seconds">
              <i class="uil uil-angle-up" aria-hidden="true"></i>
            </button>
            <div class="one-button-countdown-step-value" aria-label="Seconds">00</div>
            <button type="button" class="one-button-countdown-step-btn one-button-countdown-step-down" data-delta="-1" aria-label="Decrease seconds">
              <i class="uil uil-angle-down" aria-hidden="true"></i>
            </button>
          </div>
        </div>
        <div class="one-button-countdown-controls">
          <button type="button" class="one-button-countdown-start-btn" aria-label="Start timer">
            <i class="uil uil-play" aria-hidden="true"></i>
            <span>Start</span>
          </button>
          <button type="button" class="one-button-countdown-reset-btn" aria-label="Reset timer">
            <i class="uil uil-refresh" aria-hidden="true"></i>
            <span>Reset</span>
          </button>
          <button type="button" class="one-button-countdown-stop-btn" aria-label="Stop timer alarm">
            <i class="uil uil-bell-slash" aria-hidden="true"></i>
            <span>Stop</span>
          </button>
        </div>
      `.trim();
    },

    parseDurationInputToMs(raw) {
      const text = String(raw || '').trim();
      if (!text) return null;

      if (/^\d+$/.test(text)) {
        const minutes = Number(text);
        if (!Number.isFinite(minutes) || minutes < 0) return null;
        return Math.round(minutes * 60 * 1000);
      }

      const parts = text.split(':').map((part) => part.trim());
      if (parts.length < 2 || parts.length > 3) return null;
      if (parts.some((part) => part === '' || !/^\d+$/.test(part))) return null;

      const numbers = parts.map((part) => Number(part));
      if (numbers.some((n) => !Number.isFinite(n) || n < 0)) return null;

      let hours = 0;
      let minutes = 0;
      let seconds = 0;

      if (numbers.length === 2) {
        [minutes, seconds] = numbers;
      } else {
        [hours, minutes, seconds] = numbers;
      }

      if (seconds >= 60 || minutes >= 60) return null;
      return Math.round((((hours * 60) + minutes) * 60 + seconds) * 1000);
    },

    getCountdownRemainingMs(settings, nowMs = Date.now()) {
      const remaining = Math.max(0, Number(settings?.remainingMs) || 0);
      if (settings?.running === true && Number.isFinite(Number(settings?.endsAt)) && Number(settings.endsAt) > 0) {
        return Math.max(0, Number(settings.endsAt) - nowMs);
      }
      return remaining;
    },

    renderCountdownWidget(widgetEl, settings) {
      if (!(widgetEl instanceof HTMLElement)) return;
      const displayEl = widgetEl.querySelector('.one-button-countdown-display');
      const startBtn = widgetEl.querySelector('.one-button-countdown-start-btn');
      const startIcon = startBtn?.querySelector('i');
      const startLabel = startBtn?.querySelector('span');
      const stopBtn = widgetEl.querySelector('.one-button-countdown-stop-btn');
      const pickerEl = widgetEl.querySelector('.one-button-countdown-picker');

      const remainingMs = this.getCountdownRemainingMs(settings);
      if (displayEl instanceof HTMLElement) {
        displayEl.textContent = this.formatHms(remainingMs, { showHours: true });
      }

      const ringing = settings?.ringing === true;
      const running = settings?.running === true;
      widgetEl.classList.toggle('countdown-running', running);
      if (startBtn instanceof HTMLButtonElement) {
        startBtn.setAttribute('aria-label', running ? 'Pause timer' : 'Start timer');
      }
      if (startIcon instanceof HTMLElement) {
        startIcon.className = `uil ${running ? 'uil-pause' : 'uil-play'}`;
      }
      if (startLabel instanceof HTMLElement) {
        startLabel.textContent = running ? 'Pause' : 'Start';
      }

      widgetEl.classList.toggle('countdown-finished', (remainingMs <= 0 && !running) || ringing);
      widgetEl.classList.toggle('countdown-ringing', ringing);
      if (stopBtn instanceof HTMLButtonElement) {
        stopBtn.disabled = !ringing;
      }

      if (pickerEl instanceof HTMLElement) {
        const msForPicker = running ? remainingMs : Math.max(0, Number(settings?.remainingMs) || remainingMs);
        const totalSeconds = Math.floor(Math.max(0, msForPicker) / 1000);
        const hours = Math.floor(totalSeconds / 3600);
        const minutes = Math.floor((totalSeconds % 3600) / 60);
        const seconds = totalSeconds % 60;
        const segToValue = { h: hours, m: minutes, s: seconds };
        ['h', 'm', 's'].forEach((seg) => {
          const stepper = pickerEl.querySelector(`.one-button-countdown-stepper[data-seg="${seg}"]`);
          const valueEl = stepper?.querySelector('.one-button-countdown-step-value');
          if (valueEl instanceof HTMLElement) {
            valueEl.textContent = String(segToValue[seg]).padStart(2, '0');
          }
        });
      }

      if (running && remainingMs <= 0) {
        const widgetId = String(widgetEl.dataset.id || '').trim();
        if (widgetId) {
          const nowMs = Date.now();
          const alreadyRinging = this.getWidgetSettings(widgetId, 'countdown')?.ringing === true;
          this.setWidgetSettings(widgetId, {
            running: false,
            endsAt: 0,
            remainingMs: 0,
            ringing: true,
            ringStartedAt: alreadyRinging ? (Number(settings?.ringStartedAt) || nowMs) : nowMs,
          }, 'countdown');
        }
      }
    },

    syncCountdownRingTicker(widgetEl, settings) {
      if (!(widgetEl instanceof HTMLElement)) return;
      const widgetId = String(widgetEl.dataset.id || '').trim();
      if (!widgetId) return;

      const ringing = settings?.ringing === true;
      const existing = this.countdownRingTickersById[widgetId];

      if (!ringing && existing) {
        window.clearInterval(existing);
        delete this.countdownRingTickersById[widgetId];
        return;
      }

      if (ringing && !existing) {
        this.countdownRingTickersById[widgetId] = window.setInterval(() => {
          const el = this.getWidgetById(widgetId);
          if (!(el instanceof HTMLElement)) {
            const current = this.countdownRingTickersById[widgetId];
            if (current) window.clearInterval(current);
            delete this.countdownRingTickersById[widgetId];
            return;
          }

          const currentSettings = this.getWidgetSettings(widgetId, 'countdown');
          if (currentSettings.ringing !== true) return;

          const startedAt = Number(currentSettings.ringStartedAt) || 0;
          const nowMs = Date.now();
          if (startedAt > 0 && (nowMs - startedAt) >= (5 * 60 * 1000)) {
            this.setWidgetSettings(widgetId, { ringing: false }, 'countdown');
            return;
          }

          this.unlockAlarmAudio();
          this.playBeepSequence({ count: 7, frequency: 1040, beepMs: 190, gapMs: 90, volume: 0.9, type: 'square' });
        }, 1400);
      }
    },

    syncCountdownTicker(widgetEl, settings) {
      if (!(widgetEl instanceof HTMLElement)) return;
      const widgetId = String(widgetEl.dataset.id || '').trim();
      if (!widgetId) return;

      const running = settings?.running === true;
      const existing = this.countdownTickersById[widgetId];

      if (!running && existing) {
        window.clearInterval(existing);
        delete this.countdownTickersById[widgetId];
        return;
      }

      if (running && !existing) {
        this.countdownTickersById[widgetId] = window.setInterval(() => {
          const el = this.getWidgetById(widgetId);
          if (!(el instanceof HTMLElement)) {
            const current = this.countdownTickersById[widgetId];
            if (current) window.clearInterval(current);
            delete this.countdownTickersById[widgetId];
            return;
          }

          const currentSettings = this.getWidgetSettings(widgetId, 'countdown');
          this.renderCountdownWidget(el, currentSettings);
          this.syncCountdownRingTicker(el, currentSettings);
        }, 250);
      }
    },

    bindCountdownWidgetEvents(widgetEl) {
      if (!(widgetEl instanceof HTMLElement) || widgetEl.dataset.countdownBound === 'true') return;
      const widgetId = String(widgetEl.dataset.id || '').trim();
      if (!widgetId) return;

      const startBtn = widgetEl.querySelector('.one-button-countdown-start-btn');
      const resetBtn = widgetEl.querySelector('.one-button-countdown-reset-btn');
      const stopBtn = widgetEl.querySelector('.one-button-countdown-stop-btn');
      const pickerEl = widgetEl.querySelector('.one-button-countdown-picker');

      const setDurationFromParts = (hours, minutes, seconds) => {
        const h = Math.max(0, Math.min(99, Number(hours) || 0));
        const m = Math.max(0, Math.min(59, Number(minutes) || 0));
        const s = Math.max(0, Math.min(59, Number(seconds) || 0));
        const durationMs = Math.round((((h * 60) + m) * 60 + s) * 1000);
        this.setWidgetSettings(widgetId, { durationMs, remainingMs: durationMs, running: false, endsAt: 0 }, 'countdown');
      };

      const bumpDuration = (seg, delta) => {
        const settings = this.getWidgetSettings(widgetId, 'countdown');
        if (settings.running === true) return;

        const baseMs = Math.max(0, Number(settings.remainingMs) || 0);
        const totalSeconds = Math.floor(baseMs / 1000);
        let h = Math.floor(totalSeconds / 3600);
        let m = Math.floor((totalSeconds % 3600) / 60);
        let s = totalSeconds % 60;

        const d = Number(delta) || 0;
        if (seg === 'h') h = Math.max(0, Math.min(99, h + d));
        if (seg === 'm') m = Math.max(0, Math.min(59, m + d));
        if (seg === 's') s = Math.max(0, Math.min(59, s + d));

        setDurationFromParts(h, m, s);
      };

      if (pickerEl instanceof HTMLElement) {
        pickerEl.addEventListener('click', (event) => {
          const btn = event.target instanceof Element ? event.target.closest('.one-button-countdown-step-btn') : null;
          if (!(btn instanceof HTMLButtonElement) || btn.disabled) return;
          event.preventDefault();
          event.stopPropagation();
          if (this.isEditMode) return;

          const stepper = btn.closest('.one-button-countdown-stepper');
          const seg = stepper instanceof HTMLElement ? String(stepper.dataset.seg || '').trim() : '';
          const delta = Number(btn.dataset.delta) || 0;
          if (!['h', 'm', 's'].includes(seg) || !delta) return;
          bumpDuration(seg, delta);
        });
      }

      if (startBtn instanceof HTMLButtonElement) {
        startBtn.addEventListener('click', (event) => {
          event.preventDefault();
          event.stopPropagation();
          if (this.isEditMode) return;
          this.unlockAlarmAudio();

          const settings = this.getWidgetSettings(widgetId, 'countdown');
          if (settings.ringing === true) return;
          if (settings.running === true) {
            const remainingMs = this.getCountdownRemainingMs(settings);
            this.setWidgetSettings(widgetId, { running: false, endsAt: 0, remainingMs }, 'countdown');
            return;
          }

          let remainingMs = this.getCountdownRemainingMs(settings);
          const durationMs = Math.max(0, Number(settings.durationMs) || 0);
          if (remainingMs <= 0) remainingMs = durationMs;
          if (remainingMs <= 0) return;

          this.setWidgetSettings(widgetId, { running: true, endsAt: Date.now() + remainingMs }, 'countdown');
        });
      }

      if (resetBtn instanceof HTMLButtonElement) {
        resetBtn.addEventListener('click', (event) => {
          event.preventDefault();
          event.stopPropagation();
          if (this.isEditMode) return;
          const settings = this.getWidgetSettings(widgetId, 'countdown');
          const durationMs = Math.max(0, Number(settings.durationMs) || 0);
          this.setWidgetSettings(widgetId, { running: false, endsAt: 0, remainingMs: durationMs, ringing: false }, 'countdown');
        });
      }

      if (stopBtn instanceof HTMLButtonElement) {
        stopBtn.addEventListener('click', (event) => {
          event.preventDefault();
          event.stopPropagation();
          if (this.isEditMode) return;
          this.setWidgetSettings(widgetId, { ringing: false }, 'countdown');
        });
      }

      widgetEl.dataset.countdownBound = 'true';
    },

    ensureCountdownWidget(widgetId = ONE_BUTTON_COUNTDOWN_WIDGET_ID) {
      const appsSection = document.getElementById('apps');
      if (!appsSection) return null;

      let countdownWidgetEl = this.getWidgetById(widgetId);
      if (!countdownWidgetEl) {
        countdownWidgetEl = document.createElement('section');
        countdownWidgetEl.className = 'widget one-button-widget one-button-countdown-widget';
        countdownWidgetEl.innerHTML = this.buildCountdownWidgetMarkup();
        appsSection.appendChild(countdownWidgetEl);
      } else if (countdownWidgetEl.parentElement !== appsSection) {
        appsSection.appendChild(countdownWidgetEl);
      }

      if (!countdownWidgetEl.querySelector('.one-button-countdown-display') || !countdownWidgetEl.querySelector('.one-button-countdown-picker') || !countdownWidgetEl.querySelector('.one-button-countdown-stop-btn')) {
        countdownWidgetEl.innerHTML = this.buildCountdownWidgetMarkup();
      }

      countdownWidgetEl.classList.add('one-button-widget', 'one-button-countdown-widget');
      countdownWidgetEl.dataset.widgetType = 'countdown';
      countdownWidgetEl.dataset.id = widgetId;

      if (!countdownWidgetEl.querySelector('.single-resize-handle')) {
        countdownWidgetEl.appendChild(this.buildResizeHandle('Resize timer widget'));
      }
      if (!countdownWidgetEl.querySelector('.single-settings-handle')) {
        countdownWidgetEl.appendChild(this.buildSettingsHandle('Timer widget settings'));
      }

      this.bindCountdownWidgetEvents(countdownWidgetEl);
      return countdownWidgetEl;
    },

    buildAlarmWidgetMarkup() {
      return `
        <div class="one-button-alarm-header">
          <div class="one-button-alarm-title">Alarm</div>
        </div>
        <div class="one-button-alarm-body">
          <div class="one-button-alarm-row">
            <input type="time" class="one-button-alarm-time-input" aria-label="Alarm time">
            <label class="one-button-alarm-enable">
              <input type="checkbox" class="one-button-alarm-enable-input" aria-label="Enable alarm">
              <span class="one-button-alarm-enable-pill" aria-hidden="true"></span>
              <span class="one-button-alarm-enable-text">Enabled</span>
            </label>
          </div>
          <div class="one-button-alarm-status" aria-live="polite"></div>
        </div>
        <div class="one-button-alarm-controls">
          <button type="button" class="one-button-alarm-test-btn" aria-label="Test alarm sound">
            <i class="uil uil-volume-up" aria-hidden="true"></i>
            <span>Test</span>
          </button>
          <button type="button" class="one-button-alarm-stop-btn" aria-label="Stop alarm">
            <i class="uil uil-bell-slash" aria-hidden="true"></i>
            <span>Stop</span>
          </button>
        </div>
      `.trim();
    },

    getLocalDateKey(date = new Date()) {
      const y = date.getFullYear();
      const m = String(date.getMonth() + 1).padStart(2, '0');
      const d = String(date.getDate()).padStart(2, '0');
      return `${y}-${m}-${d}`;
    },

    parseHm(text) {
      const raw = String(text || '').trim();
      const match = raw.match(/^(\d{1,2}):(\d{2})$/);
      if (!match) return null;
      const h = Number(match[1]);
      const m = Number(match[2]);
      if (!Number.isFinite(h) || !Number.isFinite(m)) return null;
      if (h < 0 || h > 23 || m < 0 || m > 59) return null;
      return { h, m };
    },

    renderAlarmWidget(widgetEl, settings) {
      if (!(widgetEl instanceof HTMLElement)) return;
      const titleEl = widgetEl.querySelector('.one-button-alarm-title');
      const timeInput = widgetEl.querySelector('.one-button-alarm-time-input');
      const enableInput = widgetEl.querySelector('.one-button-alarm-enable-input');
      const statusEl = widgetEl.querySelector('.one-button-alarm-status');
      const stopBtn = widgetEl.querySelector('.one-button-alarm-stop-btn');

      if (titleEl instanceof HTMLElement) {
        titleEl.textContent = String(settings.title || 'Alarm');
      }

      if (timeInput instanceof HTMLInputElement && document.activeElement !== timeInput) {
        timeInput.value = String(settings.time || '07:00');
      }
      if (enableInput instanceof HTMLInputElement) {
        enableInput.checked = settings.enabled === true;
      }

      const ringing = settings.ringing === true;
      widgetEl.classList.toggle('alarm-ringing', ringing);

      if (stopBtn instanceof HTMLButtonElement) {
        stopBtn.disabled = !ringing;
      }

      if (statusEl instanceof HTMLElement) {
        if (ringing) {
          statusEl.textContent = 'Ringing…';
        } else if (settings.enabled === true) {
          const parsed = this.parseHm(settings.time);
          statusEl.textContent = parsed ? `Enabled • ${String(parsed.h).padStart(2, '0')}:${String(parsed.m).padStart(2, '0')}` : 'Enabled';
        } else {
          statusEl.textContent = 'Disabled';
        }
      }
    },

    syncAlarmRingTicker(widgetEl, settings) {
      if (!(widgetEl instanceof HTMLElement)) return;
      const widgetId = String(widgetEl.dataset.id || '').trim();
      if (!widgetId) return;

      const ringing = settings?.ringing === true;
      const existing = this.alarmRingTickersById[widgetId];

      if (!ringing && existing) {
        window.clearInterval(existing);
        delete this.alarmRingTickersById[widgetId];
        return;
      }

      if (ringing && !existing) {
        this.alarmRingTickersById[widgetId] = window.setInterval(() => {
          const el = this.getWidgetById(widgetId);
          if (!(el instanceof HTMLElement)) {
            const current = this.alarmRingTickersById[widgetId];
            if (current) window.clearInterval(current);
            delete this.alarmRingTickersById[widgetId];
            return;
          }
          const currentSettings = this.getWidgetSettings(widgetId, 'alarm');
          if (currentSettings.ringing !== true) return;
          this.playBeepSequence({ count: 4, frequency: 880, beepMs: 120, gapMs: 80, volume: 0.12 });
        }, 3800);
      }
    },

    syncAlarmTicker(widgetEl, settings) {
      if (!(widgetEl instanceof HTMLElement)) return;
      const widgetId = String(widgetEl.dataset.id || '').trim();
      if (!widgetId) return;

      const shouldTick = settings?.enabled === true || settings?.ringing === true;
      const existing = this.alarmTickersById[widgetId];

      if (!shouldTick && existing) {
        window.clearInterval(existing);
        delete this.alarmTickersById[widgetId];
        return;
      }

      if (shouldTick && !existing) {
        this.alarmTickersById[widgetId] = window.setInterval(() => {
          const el = this.getWidgetById(widgetId);
          if (!(el instanceof HTMLElement)) {
            const current = this.alarmTickersById[widgetId];
            if (current) window.clearInterval(current);
            delete this.alarmTickersById[widgetId];
            return;
          }

          const currentSettings = this.getWidgetSettings(widgetId, 'alarm');
          this.renderAlarmWidget(el, currentSettings);
          this.syncAlarmRingTicker(el, currentSettings);

          if (currentSettings.enabled !== true || currentSettings.ringing === true) return;
          const parsed = this.parseHm(currentSettings.time);
          if (!parsed) return;

          const now = new Date();
          if (now.getHours() !== parsed.h || now.getMinutes() !== parsed.m) return;

          const fireKey = `${this.getLocalDateKey(now)} ${String(parsed.h).padStart(2, '0')}:${String(parsed.m).padStart(2, '0')}`;
          if (String(currentSettings.lastFiredKey || '') === fireKey) return;

          this.unlockAlarmAudio();
          this.playBeepSequence({ count: 5, frequency: 880, beepMs: 130, gapMs: 90, volume: 0.12 });
          this.setWidgetSettings(widgetId, { ringing: true, lastFiredKey: fireKey }, 'alarm');
        }, 1000);
      }
    },

    syncImageCarouselTicker(widgetEl, settings, listOverride = null) {
      if (!(widgetEl instanceof HTMLElement)) return;
      const widgetId = String(widgetEl.dataset.id || '').trim();
      if (!widgetId) return;

      const enabled = settings?.carouselEnabled === true;
      const rawInterval = Number(settings?.carouselIntervalSec);
      const intervalSec = Math.max(2, Math.min(300, Number.isFinite(rawInterval) ? rawInterval : 12));

      const parseListFromSettings = (source) => {
        const raw = String(source?.imageUrls || '').replace(/\r\n/g, '\n');
        const imageUrl = String(source?.imageUrl || '').trim();
        const lines = raw
          .split('\n')
          .map((line) => line.split(','))
          .flat()
          .map((part) => String(part || '').trim())
          .filter(Boolean);
        const deduped = [];
        const seen = new Set();
        lines.forEach((u) => {
          if (seen.has(u)) return;
          seen.add(u);
          deduped.push(u);
        });
        if (imageUrl && !seen.has(imageUrl)) deduped.unshift(imageUrl);
        return deduped;
      };

      const list = Array.isArray(listOverride) ? listOverride : parseListFromSettings(settings);
      const shouldTick = enabled && list.length >= 2;
      const existing = this.imageCarouselTickersById[widgetId];

      if (!shouldTick && existing) {
        window.clearInterval(existing.id);
        delete this.imageCarouselTickersById[widgetId];
        return;
      }

      if (shouldTick) {
        const prev = existing;
        if (prev && prev.intervalSec === intervalSec) return;
        if (prev) {
          window.clearInterval(prev.id);
          delete this.imageCarouselTickersById[widgetId];
        }

        this.imageCarouselTickersById[widgetId] = {
          intervalSec,
          id: window.setInterval(() => {
            const el = this.getWidgetById(widgetId);
            if (!(el instanceof HTMLElement)) {
              const current = this.imageCarouselTickersById[widgetId];
              if (current) window.clearInterval(current.id);
              delete this.imageCarouselTickersById[widgetId];
              return;
            }

            const currentSettings = this.getWidgetSettings(widgetId, 'image');
            if (currentSettings.carouselEnabled !== true) return;

            const rawIdx = Number(el.dataset.carouselIndex);
            const idx = Number.isFinite(rawIdx) ? rawIdx : 0;
            const localList = parseListFromSettings(currentSettings);
            if (localList.length < 2) return;

            let nextIndex = idx + 1;
            if (currentSettings.carouselShuffle === true) {
              const maxTries = 5;
              let tries = 0;
              while (tries < maxTries) {
                const candidate = Math.floor(Math.random() * localList.length);
                if (candidate !== idx) {
                  nextIndex = candidate;
                  break;
                }
                tries += 1;
              }
            }

            nextIndex = nextIndex % localList.length;
            el.dataset.carouselIndex = String(nextIndex);
            this.applyWidgetSettings(el);
          }, Math.round(intervalSec * 1000)),
        };
      }
    },

    bindAlarmWidgetEvents(widgetEl) {
      if (!(widgetEl instanceof HTMLElement) || widgetEl.dataset.alarmBound === 'true') return;
      const widgetId = String(widgetEl.dataset.id || '').trim();
      if (!widgetId) return;

      const timeInput = widgetEl.querySelector('.one-button-alarm-time-input');
      const enableInput = widgetEl.querySelector('.one-button-alarm-enable-input');
      const testBtn = widgetEl.querySelector('.one-button-alarm-test-btn');
      const stopBtn = widgetEl.querySelector('.one-button-alarm-stop-btn');

      if (timeInput instanceof HTMLInputElement) {
        timeInput.addEventListener('change', (event) => {
          event.preventDefault();
          event.stopPropagation();
          if (this.isEditMode) return;
          const next = String(timeInput.value || '').trim() || '07:00';
          this.setWidgetSettings(widgetId, { time: next, ringing: false }, 'alarm');
        });
      }

      if (enableInput instanceof HTMLInputElement) {
        enableInput.addEventListener('change', (event) => {
          event.preventDefault();
          event.stopPropagation();
          if (this.isEditMode) return;
          const enabled = enableInput.checked === true;
          if (enabled) this.unlockAlarmAudio();
          this.setWidgetSettings(widgetId, { enabled, ringing: false }, 'alarm');
        });
      }

      if (testBtn instanceof HTMLButtonElement) {
        testBtn.addEventListener('click', (event) => {
          event.preventDefault();
          event.stopPropagation();
          if (this.isEditMode) return;
          this.unlockAlarmAudio();
          this.playBeepSequence({ count: 3, frequency: 880, beepMs: 120, gapMs: 90, volume: 0.1 });
        });
      }

      if (stopBtn instanceof HTMLButtonElement) {
        stopBtn.addEventListener('click', (event) => {
          event.preventDefault();
          event.stopPropagation();
          if (this.isEditMode) return;
          this.setWidgetSettings(widgetId, { ringing: false }, 'alarm');
        });
      }

      widgetEl.dataset.alarmBound = 'true';
    },

    ensureAlarmWidget(widgetId = ONE_BUTTON_ALARM_WIDGET_ID) {
      const appsSection = document.getElementById('apps');
      if (!appsSection) return null;

      let alarmWidgetEl = this.getWidgetById(widgetId);
      if (!alarmWidgetEl) {
        alarmWidgetEl = document.createElement('section');
        alarmWidgetEl.className = 'widget one-button-widget one-button-alarm-widget';
        alarmWidgetEl.innerHTML = this.buildAlarmWidgetMarkup();
        appsSection.appendChild(alarmWidgetEl);
      } else if (alarmWidgetEl.parentElement !== appsSection) {
        appsSection.appendChild(alarmWidgetEl);
      }

      if (!alarmWidgetEl.querySelector('.one-button-alarm-time-input')) {
        alarmWidgetEl.innerHTML = this.buildAlarmWidgetMarkup();
      }

      alarmWidgetEl.classList.add('one-button-widget', 'one-button-alarm-widget');
      alarmWidgetEl.dataset.widgetType = 'alarm';
      alarmWidgetEl.dataset.id = widgetId;

      if (!alarmWidgetEl.querySelector('.single-resize-handle')) {
        alarmWidgetEl.appendChild(this.buildResizeHandle('Resize alarm widget'));
      }
      if (!alarmWidgetEl.querySelector('.single-settings-handle')) {
        alarmWidgetEl.appendChild(this.buildSettingsHandle('Alarm widget settings'));
      }

      this.bindAlarmWidgetEvents(alarmWidgetEl);
      return alarmWidgetEl;
    },

    buildCalculatorWidgetMarkup() {
      const keys = [
        ['C', '(', ')', '⌫'],
        ['7', '8', '9', '/'],
        ['4', '5', '6', '*'],
        ['1', '2', '3', '-'],
        ['0', '.', '=', '+'],
      ];

      const buttons = keys.map((row) => (
        row.map((key) => {
          const isOp = ['/', '*', '-', '+'].includes(key);
          const isAction = ['C', '⌫', '='].includes(key);
          const cls = isOp ? 'is-op' : (isAction ? 'is-action' : 'is-num');
          const safeKey = this.escapeAiHtml(key);
          return `<button type="button" class="one-button-calculator-key ${cls}" data-calc-key="${safeKey}">${safeKey}</button>`;
        }).join('')
      )).join('');

      return `
        <div class="one-button-calculator-header">
          <div class="one-button-calculator-title">Calculator</div>
        </div>
        <div class="one-button-calculator-display">
          <input type="text" class="one-button-calculator-input" spellcheck="false" autocomplete="off" placeholder="0" aria-label="Calculator expression">
          <div class="one-button-calculator-result" aria-live="polite"></div>
        </div>
        <div class="one-button-calculator-keys" role="group" aria-label="Calculator keypad">
          ${buttons}
        </div>
      `.trim();
    },

    normalizeCalculatorExpression(raw) {
      return String(raw || '').replace(/[^\d+\-*/().\s]/g, '');
    },

    evaluateCalculatorExpression(expression) {
      const input = String(expression || '').replace(/\s+/g, '');
      if (!input) return { ok: true, value: 0 };
      if (/[^0-9+\-*/().]/.test(input)) return { ok: false, error: 'Invalid characters' };

      const tokens = [];
      let i = 0;
      let prev = 'start';

      const isDigitOrDot = (ch) => /[0-9.]/.test(ch);

      while (i < input.length) {
        const ch = input[i];

        if (isDigitOrDot(ch) || (ch === '-' && (prev === 'start' || prev === 'op' || prev === '(') && isDigitOrDot(input[i + 1] || ''))) {
          let num = '';
          let dotCount = 0;
          if (ch === '-') {
            num += '-';
            i += 1;
          }
          while (i < input.length && isDigitOrDot(input[i])) {
            if (input[i] === '.') {
              dotCount += 1;
              if (dotCount > 1) return { ok: false, error: 'Invalid number' };
            }
            num += input[i];
            i += 1;
          }
          if (num === '-' || num === '.' || num === '-.') return { ok: false, error: 'Invalid number' };
          const value = Number(num);
          if (!Number.isFinite(value)) return { ok: false, error: 'Invalid number' };
          tokens.push({ t: 'num', v: value });
          prev = 'num';
          continue;
        }

        if (ch === '(') {
          tokens.push({ t: '(' });
          prev = '(';
          i += 1;
          continue;
        }

        if (ch === ')') {
          tokens.push({ t: ')' });
          prev = ')';
          i += 1;
          continue;
        }

        if (['+', '-', '*', '/'].includes(ch)) {
          if (ch === '-' && (prev === 'start' || prev === 'op' || prev === '(') && !isDigitOrDot(input[i + 1] || '')) {
            tokens.push({ t: 'num', v: 0 });
            tokens.push({ t: 'op', v: '-' });
            prev = 'op';
            i += 1;
            continue;
          }

          if (prev === 'start' || prev === 'op' || prev === '(') {
            if (ch === '+') {
              i += 1;
              continue;
            }
            return { ok: false, error: 'Invalid operator placement' };
          }

          tokens.push({ t: 'op', v: ch });
          prev = 'op';
          i += 1;
          continue;
        }

        return { ok: false, error: 'Invalid expression' };
      }

      const prec = { '+': 1, '-': 1, '*': 2, '/': 2 };
      const output = [];
      const ops = [];

      for (const token of tokens) {
        if (token.t === 'num') {
          output.push(token);
        } else if (token.t === 'op') {
          while (ops.length > 0) {
            const top = ops[ops.length - 1];
            if (top.t === 'op' && prec[top.v] >= prec[token.v]) {
              output.push(ops.pop());
            } else {
              break;
            }
          }
          ops.push(token);
        } else if (token.t === '(') {
          ops.push(token);
        } else if (token.t === ')') {
          let found = false;
          while (ops.length > 0) {
            const top = ops.pop();
            if (top.t === '(') {
              found = true;
              break;
            }
            output.push(top);
          }
          if (!found) return { ok: false, error: 'Mismatched parentheses' };
        }
      }

      while (ops.length > 0) {
        const top = ops.pop();
        if (top.t === '(') return { ok: false, error: 'Mismatched parentheses' };
        output.push(top);
      }

      const stack = [];
      for (const token of output) {
        if (token.t === 'num') {
          stack.push(token.v);
        } else if (token.t === 'op') {
          const b = stack.pop();
          const a = stack.pop();
          if (!Number.isFinite(a) || !Number.isFinite(b)) return { ok: false, error: 'Invalid expression' };
          let v;
          if (token.v === '+') v = a + b;
          else if (token.v === '-') v = a - b;
          else if (token.v === '*') v = a * b;
          else if (token.v === '/') v = a / b;
          else return { ok: false, error: 'Invalid operator' };
          if (!Number.isFinite(v)) return { ok: false, error: 'Math error' };
          stack.push(v);
        }
      }

      if (stack.length !== 1) return { ok: false, error: 'Invalid expression' };
      return { ok: true, value: stack[0] };
    },

    renderCalculatorWidget(widgetEl, settings) {
      if (!(widgetEl instanceof HTMLElement)) return;
      const inputEl = widgetEl.querySelector('.one-button-calculator-input');
      const resultEl = widgetEl.querySelector('.one-button-calculator-result');
      if (inputEl instanceof HTMLInputElement && document.activeElement !== inputEl) {
        const nextExpr = settings.expression == null ? '' : String(settings.expression);
        if (inputEl.value !== nextExpr) inputEl.value = nextExpr;
      }
      if (resultEl instanceof HTMLElement) {
        resultEl.textContent = settings.result == null ? '' : String(settings.result);
      }
    },

    bindCalculatorWidgetEvents(widgetEl) {
      if (!(widgetEl instanceof HTMLElement) || widgetEl.dataset.calculatorBound === 'true') return;
      const widgetId = String(widgetEl.dataset.id || '').trim();
      if (!widgetId) return;

      const inputEl = widgetEl.querySelector('.one-button-calculator-input');
      const keysEl = widgetEl.querySelector('.one-button-calculator-keys');

      const applyExpression = (expr, patch = {}) => {
        const normalized = this.normalizeCalculatorExpression(expr);
        this.setWidgetSettings(widgetId, { expression: normalized, ...patch }, 'calculator');
      };

      const evaluate = () => {
        const settings = this.getWidgetSettings(widgetId, 'calculator');
        const expr = String(settings.expression || '').trim();
        const res = this.evaluateCalculatorExpression(expr);
        if (!res.ok) {
          this.setWidgetSettings(widgetId, { result: 'Error' }, 'calculator');
          return;
        }
        const value = Number(res.value);
        const valueString = Number.isFinite(value) ? String(Number(value.toPrecision(12))) : 'Error';
        this.setWidgetSettings(widgetId, { expression: valueString, result: '' }, 'calculator');
      };

      if (inputEl instanceof HTMLInputElement) {
        inputEl.addEventListener('input', () => {
          if (this.isEditMode) return;
          applyExpression(inputEl.value, { result: '' });
        });
        inputEl.addEventListener('keydown', (event) => {
          if (event.key === 'Enter') {
            event.preventDefault();
            evaluate();
          }
        });
      }

      if (keysEl instanceof HTMLElement) {
        keysEl.addEventListener('click', (event) => {
          const btn = event.target instanceof Element ? event.target.closest('[data-calc-key]') : null;
          if (!(btn instanceof HTMLButtonElement)) return;
          event.preventDefault();
          event.stopPropagation();
          if (this.isEditMode) return;

          const key = String(btn.dataset.calcKey || '');
          const settings = this.getWidgetSettings(widgetId, 'calculator');
          const expr = String(settings.expression || '');

          if (key === 'C') {
            this.setWidgetSettings(widgetId, { expression: '', result: '' }, 'calculator');
            if (inputEl instanceof HTMLInputElement) inputEl.focus();
            return;
          }
          if (key === '⌫') {
            applyExpression(expr.slice(0, -1), { result: '' });
            if (inputEl instanceof HTMLInputElement) inputEl.focus();
            return;
          }
          if (key === '=') {
            evaluate();
            if (inputEl instanceof HTMLInputElement) inputEl.focus();
            return;
          }

          applyExpression(expr + key, { result: '' });
          if (inputEl instanceof HTMLInputElement) inputEl.focus();
        });
      }

      widgetEl.dataset.calculatorBound = 'true';
    },

    ensureCalculatorWidget(widgetId = ONE_BUTTON_CALCULATOR_WIDGET_ID) {
      const appsSection = document.getElementById('apps');
      if (!appsSection) return null;

      let calculatorWidgetEl = this.getWidgetById(widgetId);
      if (!calculatorWidgetEl) {
        calculatorWidgetEl = document.createElement('section');
        calculatorWidgetEl.className = 'widget one-button-widget one-button-calculator-widget';
        calculatorWidgetEl.innerHTML = this.buildCalculatorWidgetMarkup();
        appsSection.appendChild(calculatorWidgetEl);
      } else if (calculatorWidgetEl.parentElement !== appsSection) {
        appsSection.appendChild(calculatorWidgetEl);
      }

      if (!calculatorWidgetEl.querySelector('.one-button-calculator-keys')) {
        calculatorWidgetEl.innerHTML = this.buildCalculatorWidgetMarkup();
      }

      calculatorWidgetEl.classList.add('one-button-widget', 'one-button-calculator-widget');
      calculatorWidgetEl.dataset.widgetType = 'calculator';
      calculatorWidgetEl.dataset.id = widgetId;

      if (!calculatorWidgetEl.querySelector('.single-resize-handle')) {
        calculatorWidgetEl.appendChild(this.buildResizeHandle('Resize calculator widget'));
      }
      if (!calculatorWidgetEl.querySelector('.single-settings-handle')) {
        calculatorWidgetEl.appendChild(this.buildSettingsHandle('Calculator widget settings'));
      }

      this.bindCalculatorWidgetEvents(calculatorWidgetEl);
      return calculatorWidgetEl;
    },

    buildWeatherWidgetMarkup(widgetId) {
      const isPrimary = widgetId === ONE_BUTTON_WEATHER_WIDGET_ID;
      if (isPrimary) {
        return `
          <div id="weather-info" class="weather-info"></div>
          <div id="weather-error" class="weather-error"></div>
        `;
      }
      return `
        <div class="weather-info"></div>
        <div class="weather-error"></div>
      `;
    },

    ensureWeatherWidget(widgetId = ONE_BUTTON_WEATHER_WIDGET_ID) {
      const appsSection = document.getElementById('apps');
      if (!appsSection) return null;

      let weatherWidgetEl = this.getWidgetById(widgetId);
      if (!weatherWidgetEl && widgetId === ONE_BUTTON_WEATHER_WIDGET_ID) {
        weatherWidgetEl = document.getElementById('weather-widget');
      }
      if (!weatherWidgetEl) {
        weatherWidgetEl = document.createElement('div');
        weatherWidgetEl.className = 'widget one-button-widget one-button-weather-widget';
        if (widgetId === ONE_BUTTON_WEATHER_WIDGET_ID) {
          weatherWidgetEl.id = 'weather-widget';
        }
        weatherWidgetEl.innerHTML = this.buildWeatherWidgetMarkup(widgetId);
        appsSection.appendChild(weatherWidgetEl);
      } else if (weatherWidgetEl.parentElement !== appsSection) {
        appsSection.appendChild(weatherWidgetEl);
      }

      const infoEl = weatherWidgetEl.querySelector('.weather-info, #weather-info');
      const errorEl = weatherWidgetEl.querySelector('.weather-error, #weather-error');
      if (!(infoEl instanceof HTMLElement) || !(errorEl instanceof HTMLElement)) {
        weatherWidgetEl.innerHTML = this.buildWeatherWidgetMarkup(widgetId);
      } else {
        infoEl.classList.add('weather-info');
        errorEl.classList.add('weather-error');
      }

      if (widgetId === ONE_BUTTON_WEATHER_WIDGET_ID && !weatherWidgetEl.id) {
        weatherWidgetEl.id = 'weather-widget';
      }

      weatherWidgetEl.classList.add('one-button-widget', 'one-button-weather-widget');
      weatherWidgetEl.dataset.widgetType = 'weather';
      weatherWidgetEl.dataset.id = widgetId;

      if (!weatherWidgetEl.querySelector('.single-resize-handle')) {
        weatherWidgetEl.appendChild(this.buildResizeHandle('Resize weather widget'));
      }
      if (!weatherWidgetEl.querySelector('.single-settings-handle')) {
        weatherWidgetEl.appendChild(this.buildSettingsHandle('Weather widget settings'));
      }

      if (weatherWidgetEl.dataset.weatherClickBound !== 'true') {
        weatherWidgetEl.addEventListener('click', () => {
          if (this.isEditMode || this.draggedDuringGesture) return;
          if (weatherDataCache) showWeatherPanel();
        });
        weatherWidgetEl.dataset.weatherClickBound = 'true';
      }

      weatherWidgetEl.classList.remove('hidden');
      if (!weatherWidgetEl.style.display || weatherWidgetEl.style.display === 'none') {
        weatherWidgetEl.style.display = 'flex';
      }
      weatherWidgetEl.style.cursor = 'pointer';

      return weatherWidgetEl;
    },

    buildCalendarWidgetMarkup(primary = false) {
      const toggleId = primary ? ' id="calendar-search-toggle"' : '';
      const searchContainerId = primary ? ' id="calendar-search-container"' : '';
      const searchInputId = primary ? ' id="calendar-search-input"' : '';
      const contentId = primary ? ' id="calendar-content"' : '';
      return `
        <div class="widget-header">
          <div class="widget-title-container">
            <h3 style="margin:0; font-size:1.1rem;">Google Calendar</h3>
          </div>
          <div class="widget-actions">
            <button class="widget-btn calendar-search-toggle"${toggleId} title="Search Events"><i class="uil uil-search"></i></button>
            <button type="button" class="widget-btn calendar-fullscreen-btn" title="Toggle full screen" aria-label="Toggle full screen"><i class="uil uil-expand-arrows-alt"></i></button>
          </div>
        </div>
        <div class="calendar-search-container"${searchContainerId} style="display:none; margin-bottom: 10px;">
          <input type="text" class="settings-input calendar-search-input"${searchInputId} placeholder="Search events..." style="width:100%;">
        </div>
        <div class="calendar-content"${contentId} style="flex:1; display:flex; flex-direction:column; overflow:hidden; min-height:0;"></div>
      `;
    },

    syncCalendarWidgetClones() {
      const primaryWidgetEl = this.getCalendarPrimaryWidget();
      const primaryContentEl = primaryWidgetEl?.querySelector('.calendar-content, #calendar-content');
      const markup = primaryContentEl?.innerHTML || '<div style="text-align:center; padding:20px; opacity:0.7;">Calendar loading...</div>';

      this.getWidgetsByType('calendar').forEach((widgetEl) => {
        const widgetId = String(widgetEl?.dataset?.id || '').trim();
        if (!widgetId || widgetEl === primaryWidgetEl) return;
        const contentEl = widgetEl.querySelector('.calendar-content, #calendar-content');
        if (contentEl instanceof HTMLElement) {
          contentEl.innerHTML = markup;
          const prev = contentEl.querySelector('.cal-prev-btn');
          const next = contentEl.querySelector('.cal-next-btn');
          if (prev) prev.onclick = () => CalendarManager.changeMonth(-1);
          if (next) next.onclick = () => CalendarManager.changeMonth(1);
        }
      });
    },

    ensureCalendarWidget(widgetId = ONE_BUTTON_CALENDAR_WIDGET_ID) {
      const appsSection = document.getElementById('apps');
      if (!appsSection) return null;

      const primaryWidget = this.getCalendarPrimaryWidget();
      const isPrimary = !primaryWidget || !primaryWidget.dataset.id || primaryWidget.dataset.id === widgetId;
      let calendarWidgetEl = this.getWidgetById(widgetId);
      if (!calendarWidgetEl && isPrimary) {
        const legacyWidget = document.getElementById('calendar-widget');
        if (!legacyWidget?.dataset.id || legacyWidget.dataset.id === widgetId) {
          calendarWidgetEl = legacyWidget;
        }
      }
      if (!calendarWidgetEl) {
        calendarWidgetEl = document.createElement('div');
        calendarWidgetEl.className = 'widget one-button-widget one-button-calendar-widget';
        if (isPrimary) calendarWidgetEl.id = 'calendar-widget';
        calendarWidgetEl.innerHTML = this.buildCalendarWidgetMarkup(isPrimary);
        appsSection.appendChild(calendarWidgetEl);
      } else if (calendarWidgetEl.parentElement !== appsSection) {
        appsSection.appendChild(calendarWidgetEl);
      }

      const searchToggleBtn = calendarWidgetEl.querySelector('.calendar-search-toggle, #calendar-search-toggle');
      if (searchToggleBtn && isPrimary) searchToggleBtn.style.display = '';
      const searchContainer = calendarWidgetEl.querySelector('.calendar-search-container, #calendar-search-container');
      const searchInput = calendarWidgetEl.querySelector('.calendar-search-input, #calendar-search-input');
      const contentEl = calendarWidgetEl.querySelector('.calendar-content, #calendar-content');
      if (!(searchToggleBtn instanceof HTMLElement)
        || !(searchContainer instanceof HTMLElement)
        || !(searchInput instanceof HTMLElement)
        || !(contentEl instanceof HTMLElement)) {
        calendarWidgetEl.innerHTML = this.buildCalendarWidgetMarkup(isPrimary);
      }

      if (isPrimary && !calendarWidgetEl.id) {
        calendarWidgetEl.id = 'calendar-widget';
      }
      if (!isPrimary) {
        const cloneSearchToggle = calendarWidgetEl.querySelector('.calendar-search-toggle, #calendar-search-toggle');
        if (cloneSearchToggle instanceof HTMLElement) {
          cloneSearchToggle.style.display = 'none';
        }
      }

      calendarWidgetEl.classList.add('one-button-widget');
      calendarWidgetEl.classList.add('one-button-calendar-widget');
      calendarWidgetEl.classList.remove('hidden');
      calendarWidgetEl.dataset.widgetType = 'calendar';
      calendarWidgetEl.dataset.id = widgetId;
      calendarWidgetEl.dataset.calendarPrimary = isPrimary ? 'true' : 'false';
      this.bindFullscreenClickAway();

      if (!calendarWidgetEl.querySelector('.calendar-fullscreen-btn')) {
        const actionsEl = calendarWidgetEl.querySelector('.widget-actions');
        actionsEl?.insertAdjacentHTML('beforeend', '<button type="button" class="widget-btn calendar-fullscreen-btn" title="Toggle full screen" aria-label="Toggle full screen"><i class="uil uil-expand-arrows-alt"></i></button>');
      }
      const calendarFullscreenBtn = calendarWidgetEl.querySelector('.calendar-fullscreen-btn');
      if (calendarFullscreenBtn instanceof HTMLButtonElement && calendarFullscreenBtn.dataset.bound !== 'true') {
        calendarFullscreenBtn.dataset.bound = 'true';
        calendarFullscreenBtn.addEventListener('click', (event) => {
          event.preventDefault();
          event.stopPropagation();
          const willEnable = !calendarWidgetEl.classList.contains('fullscreen');
          document.querySelectorAll('#apps .one-button-ai-widget.fullscreen, #apps .one-button-calendar-widget.fullscreen').forEach((otherWidget) => {
            if (otherWidget !== calendarWidgetEl) otherWidget.classList.remove('fullscreen');
          });
          calendarWidgetEl.classList.toggle('fullscreen', willEnable);
          if (!willEnable && calendarWidgetEl.dataset.launcherOverlay === 'true') {
            calendarWidgetEl.classList.add('launcher-collapsed');
          }
          const icon = calendarFullscreenBtn.querySelector('i');
          icon?.classList.toggle('uil-compress-arrows', willEnable);
          icon?.classList.toggle('uil-expand-arrows-alt', !willEnable);
          document.body.classList.toggle('ai-chat-fullscreen', !!document.querySelector('#apps .one-button-ai-widget.fullscreen, #apps .one-button-calendar-widget.fullscreen'));
          document.querySelectorAll('.classic-calendar-launcher').forEach((button) => button.setAttribute('aria-pressed', willEnable ? 'true' : 'false'));
        });
      }

      if (!calendarWidgetEl.querySelector('.single-resize-handle')) {
        calendarWidgetEl.appendChild(this.buildResizeHandle('Resize calendar widget'));
      }
      if (!calendarWidgetEl.querySelector('.single-settings-handle')) {
        calendarWidgetEl.appendChild(this.buildSettingsHandle('Calendar widget settings'));
      }

      if (isPrimary && calendarWidgetEl.dataset.searchBound !== 'true') {
        CalendarManager.bindSearchEvents();
        calendarWidgetEl.dataset.searchBound = 'true';
      }
      if (isPrimary) {
        CalendarManager.init();
      } else {
        this.syncCalendarWidgetClones();
      }
      return calendarWidgetEl;
    },

    ensureSavedUtilityWidgets() {
      if (this.layoutById[ONE_BUTTON_LEGACY_CLOCK_WIDGET_ID]) {
        if (!this.layoutById[ONE_BUTTON_TIME_WIDGET_ID]) {
          this.layoutById[ONE_BUTTON_TIME_WIDGET_ID] = { ...this.layoutById[ONE_BUTTON_LEGACY_CLOCK_WIDGET_ID] };
        }
        if (!this.layoutById[ONE_BUTTON_DATE_WIDGET_ID]) {
          const legacy = this.layoutById[ONE_BUTTON_LEGACY_CLOCK_WIDGET_ID];
          this.layoutById[ONE_BUTTON_DATE_WIDGET_ID] = {
            x: Number(legacy?.x) || 0,
            y: (Number(legacy?.y) || 0) + this.snapStridePx,
            w: Math.max(1, Math.round(Number(legacy?.w) || 2)),
            h: 1,
          };
        }
        delete this.layoutById[ONE_BUTTON_LEGACY_CLOCK_WIDGET_ID];
        this.saveLayout();
      }

      Object.keys(this.layoutById).forEach((widgetId) => {
        const widgetType = this.getUtilityWidgetTypeFromId(widgetId);
        if (widgetType === 'search') this.ensureSearchWidget(widgetId);
        if (widgetType === 'time') this.ensureTimeWidget(widgetId);
        if (widgetType === 'date') this.ensureDateWidget(widgetId);
        if (widgetType === 'analog') this.ensureAnalogClockWidget(widgetId);
        if (widgetType === 'ai') this.ensureAiChatWidget(widgetId);
        if (widgetType === 'image') this.ensureImageWidget(widgetId);
        if (widgetType === 'text') this.ensureTextWidget(widgetId);
        if (widgetType === 'notes') this.ensureNotesWidget(widgetId);
        if (widgetType === 'todo') this.ensureTodoWidget(widgetId);
        if (widgetType === 'timer') this.ensureTimerWidget(widgetId);
        if (widgetType === 'countdown') this.ensureCountdownWidget(widgetId);
        if (widgetType === 'alarm') this.ensureAlarmWidget(widgetId);
        if (widgetType === 'calculator') this.ensureCalculatorWidget(widgetId);
        if (widgetType === 'weather') this.ensureWeatherWidget(widgetId);
        if (widgetType === 'calendar') this.ensureCalendarWidget(widgetId);
      });
    },

    bindWidgetPickerEvents() {
      if (this.pickerBound) return;

      if (widgetPickerCloseBtn) {
        widgetPickerCloseBtn.addEventListener('click', () => this.closeAddWidgetPanel());
      }

      if (widgetPickerModal) {
        widgetPickerModal.addEventListener('click', (event) => {
          if (event.target === widgetPickerModal) {
            this.closeAddWidgetPanel();
          }
        });
      }

      if (widgetPickerGrid) {
        widgetPickerGrid.addEventListener('click', (event) => {
          const optionBtn = event.target instanceof Element ? event.target.closest('.widget-picker-item') : null;
          if (!(optionBtn instanceof HTMLButtonElement) || optionBtn.disabled) return;

          const widgetType = optionBtn.dataset.widgetType;
          if (widgetType === 'shortcut') {
            this.addNewAppShortcutWidget();
          } else if (widgetType === 'app') {
            this.addAppWidgetFromTemplate({
              name: optionBtn.dataset.name || '',
              url: optionBtn.dataset.url || '',
              icon: optionBtn.dataset.icon || 'uil-apps',
            });
          } else if (widgetType === 'search') {
            const widgetId = this.buildUtilityWidgetId('search');
            if (widgetId === ONE_BUTTON_SEARCH_WIDGET_ID && this.isWidgetRemoved(widgetId)) {
              const prev = (this.widgetSettingsById?.[widgetId] && typeof this.widgetSettingsById[widgetId] === 'object')
                ? this.widgetSettingsById[widgetId]
                : {};
              delete prev.removed;
              this.widgetSettingsById[widgetId] = { ...prev };
              this.saveWidgetSettings();
            }
            this.ensureSearchWidget(widgetId);
            this.refresh();
            this.closeAddWidgetPanel();
          } else if (widgetType === 'time' || widgetType === 'clock') {
            this.ensureTimeWidget(this.buildUtilityWidgetId('time'));
            this.refresh();
            this.closeAddWidgetPanel();
          } else if (widgetType === 'date') {
            this.ensureDateWidget(this.buildUtilityWidgetId('date'));
            this.refresh();
            this.closeAddWidgetPanel();
          } else if (widgetType === 'analog') {
            this.ensureAnalogClockWidget(this.buildUtilityWidgetId('analog'));
            this.refresh();
            this.closeAddWidgetPanel();
          } else if (widgetType === 'ai') {
            this.ensureAiChatWidget(this.buildUtilityWidgetId('ai'));
            this.refresh();
            this.closeAddWidgetPanel();
          } else if (widgetType === 'image') {
            this.ensureImageWidget(this.buildUtilityWidgetId('image'));
            this.refresh();
            this.closeAddWidgetPanel();
          } else if (widgetType === 'text') {
            this.ensureTextWidget(this.buildUtilityWidgetId('text'));
            this.refresh();
            this.closeAddWidgetPanel();
          } else if (widgetType === 'notes') {
            this.ensureNotesWidget(this.buildUtilityWidgetId('notes'));
            this.refresh();
            this.closeAddWidgetPanel();
          } else if (widgetType === 'todo') {
            this.ensureTodoWidget(this.buildUtilityWidgetId('todo'));
            this.refresh();
            this.closeAddWidgetPanel();
          } else if (widgetType === 'timer') {
            this.ensureTimerWidget(this.buildUtilityWidgetId('timer'));
            this.refresh();
            this.closeAddWidgetPanel();
          } else if (widgetType === 'countdown') {
            this.ensureCountdownWidget(this.buildUtilityWidgetId('countdown'));
            this.refresh();
            this.closeAddWidgetPanel();
          } else if (widgetType === 'alarm') {
            this.ensureAlarmWidget(this.buildUtilityWidgetId('alarm'));
            this.refresh();
            this.closeAddWidgetPanel();
          } else if (widgetType === 'calculator') {
            this.ensureCalculatorWidget(this.buildUtilityWidgetId('calculator'));
            this.refresh();
            this.closeAddWidgetPanel();
          } else if (widgetType === 'weather') {
            this.ensureWeatherWidget(this.buildUtilityWidgetId('weather'));
            this.refresh();
            this.closeAddWidgetPanel();
          } else if (widgetType === 'weather-hourly') {
            this.addWeatherWidgetWithView('hourly');
          } else if (widgetType === 'weather-forecast') {
            this.addWeatherWidgetWithView('forecast');
          } else if (widgetType === 'calendar') {
            this.ensureCalendarWidget(this.buildUtilityWidgetId('calendar'));
            this.refresh();
            this.closeAddWidgetPanel();
          }
        });
      }

      if (widgetPickerSearchInput && widgetPickerSearchInput.dataset.bound !== 'true') {
        widgetPickerSearchInput.addEventListener('input', () => this.renderWidgetPickerOptions(widgetPickerSearchInput.value));
        widgetPickerSearchInput.addEventListener('keydown', (event) => {
          if (event.key !== 'ArrowDown') return;
          const firstOption = widgetPickerGrid?.querySelector('.widget-picker-item:not([disabled])');
          if (!(firstOption instanceof HTMLElement)) return;
          event.preventDefault();
          firstOption.focus();
        });
        widgetPickerSearchInput.dataset.bound = 'true';
      }

      window.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && widgetPickerModal?.classList.contains('open')) {
          this.closeAddWidgetPanel();
        }
      });

      this.pickerBound = true;
    },

    getWidgetPickerOptions() {
      const options = [];
      const searchCount = this.getWidgetsByType('search').length;
      const timeCount = this.getWidgetsByType('time').length;
      const dateCount = this.getWidgetsByType('date').length;
      const analogCount = this.getWidgetsByType('analog').length;
      const aiCount = this.getWidgetsByType('ai').length;
      const imageCount = this.getWidgetsByType('image').length;
      const textCount = this.getWidgetsByType('text').length;
      const notesCount = this.getWidgetsByType('notes').length;
      const todoCount = this.getWidgetsByType('todo').length;
      const timerCount = this.getWidgetsByType('timer').length;
      const countdownCount = this.getWidgetsByType('countdown').length;
      const alarmCount = this.getWidgetsByType('alarm').length;
      const calculatorCount = this.getWidgetsByType('calculator').length;
      const weatherCount = this.getWidgetsByType('weather').length;
      const calendarCount = this.getWidgetsByType('calendar').length;

      options.push({
        type: 'ai',
        name: 'AI Chat',
        icon: 'uil-robot',
        subtitle: `${aiCount} on dashboard - Add another`,
        category: 'Productivity',
      });
      options.push({
        type: 'notes',
        name: 'Notes',
        icon: 'uil-notes',
        subtitle: `${notesCount} on dashboard - Add another`,
        category: 'Productivity',
      });
      options.push({
        type: 'todo',
        name: 'To-do List',
        icon: 'uil-check-square',
        subtitle: `${todoCount} on dashboard - Add another`,
        category: 'Productivity',
      });
      options.push({
        type: 'timer',
        name: 'Stopwatch',
        icon: 'uil-stopwatch',
        subtitle: `${timerCount} on dashboard - Add another`,
        category: 'Productivity',
      });
      options.push({
        type: 'countdown',
        name: 'Timer',
        icon: 'uil-hourglass',
        subtitle: `${countdownCount} on dashboard - Add another`,
        category: 'Productivity',
      });
      options.push({
        type: 'alarm',
        name: 'Alarm',
        icon: 'uil-bell',
        subtitle: `${alarmCount} on dashboard - Add another`,
        category: 'Productivity',
      });
      options.push({
        type: 'calculator',
        name: 'Calculator',
        icon: 'uil-calculator',
        subtitle: `${calculatorCount} on dashboard - Add another`,
        category: 'Utility',
      });
      options.push({
        type: 'weather',
        name: 'Weather',
        icon: 'uil-cloud-sun',
        subtitle: `${weatherCount} on dashboard - Add another`,
        category: 'Information',
      });
      options.push({
        type: 'weather-hourly',
        name: 'Weather (Hourly)',
        icon: 'uil-chart-line',
        subtitle: `${weatherCount} on dashboard - Adds an hourly forecast view`,
        category: 'Information',
      });
      options.push({
        type: 'weather-forecast',
        name: 'Weather (Forecast)',
        icon: 'uil-cloud-showers-heavy',
        subtitle: `${weatherCount} on dashboard - Adds a multi-day forecast view`,
        category: 'Information',
      });
      options.push({
        type: 'calendar',
        name: 'Google Calendar',
        icon: 'uil-calendar-alt',
        subtitle: `${calendarCount} on dashboard - Add another`,
        category: 'Information',
      });
      options.push({
        type: 'image',
        name: 'Image',
        icon: 'uil-image',
        subtitle: `${imageCount} on dashboard - Add another`,
        category: 'Media',
      });
      options.push({
        type: 'text',
        name: 'Text',
        icon: 'uil-align-center',
        subtitle: `${textCount} on dashboard - Add another`,
        category: 'Media',
      });
      options.push({
        type: 'shortcut',
        name: 'App Shortcut',
        icon: 'uil-link',
        subtitle: 'Create a new shortcut',
        category: 'Utility',
      });
      options.push({
        type: 'search',
        name: 'Search Bar',
        icon: 'uil-search',
        subtitle: `${searchCount} on dashboard - Add another`,
        category: 'Utility',
      });
      options.push({
        type: 'time',
        name: 'Digital Clock',
        icon: 'uil-clock',
        subtitle: `${timeCount} on dashboard - Add another`,
        category: 'System',
      });
      options.push({
        type: 'date',
        name: 'Date',
        icon: 'uil-calendar-alt',
        subtitle: `${dateCount} on dashboard - Add another`,
        category: 'System',
      });
      options.push({
        type: 'analog',
        name: 'Analog Clock',
        icon: 'uil-clock',
        subtitle: `${analogCount} on dashboard - Add another`,
        category: 'System',
      });

      return options;
    },

    renderWidgetPickerOptions(searchQuery = '') {
      if (!widgetPickerGrid) return;

      widgetPickerGrid.innerHTML = '';
      const options = this.getWidgetPickerOptions();
      const needle = String(searchQuery || '').trim().toLowerCase();
      const filtered = needle
        ? options.filter((option) => {
          const name = String(option?.name || '').toLowerCase();
          const subtitle = String(option?.subtitle || '').toLowerCase();
          const category = String(option?.category || '').toLowerCase();
          return name.includes(needle) || subtitle.includes(needle) || category.includes(needle);
        })
        : options;

      const groups = new Map();
      filtered.forEach((option) => {
        const category = String(option?.category || 'Other').trim() || 'Other';
        if (!groups.has(category)) groups.set(category, []);
        groups.get(category).push(option);
      });

      const orderedCategories = ['Productivity', 'Information', 'Media', 'Utility', 'System'];
      const remainingCategories = Array.from(groups.keys())
        .filter((category) => !orderedCategories.includes(category))
        .sort((a, b) => a.localeCompare(b));
      const categoriesToRender = [...orderedCategories, ...remainingCategories];

      const renderCategory = (category) => {
        const options = groups.get(category) || [];
        if (options.length === 0) return;

        const label = document.createElement('div');
        label.className = 'widget-picker-category-label';
        label.textContent = category;
        widgetPickerGrid.appendChild(label);

        options.forEach((option) => {
          const btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'widget-picker-item';
          btn.dataset.widgetType = option.type;
          btn.disabled = !!option.disabled;

          if (option.type === 'app') {
            btn.dataset.name = option.name;
            btn.dataset.url = option.url;
            btn.dataset.icon = option.icon || 'uil-apps';
          }

          btn.innerHTML = `
            ${getWidgetPickerIconMarkup(option.icon, option.url)}
            <strong>${option.name}</strong>
            <span>${option.subtitle || ''}</span>
          `;
          widgetPickerGrid.appendChild(btn);
        });
      };

      categoriesToRender.forEach(renderCategory);

      if (widgetPickerGrid.childElementCount === 0) {
        const empty = document.createElement('div');
        empty.className = 'widget-picker-empty';
        empty.textContent = 'No widgets match your search.';
        widgetPickerGrid.appendChild(empty);
      }
    },

    buildUniqueAppId(name, url) {
      const baseRaw = `${name || 'app'}-${url || Date.now()}`.toLowerCase();
      const slug = baseRaw
        .replace(/https?:\/\//g, '')
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-+|-+$/g, '')
        .slice(0, 40) || `app-${Date.now()}`;
      const baseId = `app-${slug}`;

      const used = new Set(APPS.map((app) => String(app?.id || '').trim()).filter(Boolean));
      let candidate = baseId;
      let suffix = 1;
      while (used.has(candidate)) {
        candidate = `${baseId}-${suffix}`;
        suffix += 1;
      }

      return candidate;
    },

    addAppWidgetFromTemplate(template) {
      const name = String(template?.name || '').trim();
      let url = normalizeDashboardUrl(template?.url);
      const icon = String(template?.icon || '').trim() || 'uil-apps';
      if (!name || !url) return;

      APPS.push({
        id: this.buildUniqueAppId(name, url),
        name,
        url,
        icon,
      });

      saveLinks();
      rerenderAllLinks();
      this.closeAddWidgetPanel();
    },

    addNewAppShortcutWidget() {
      const name = 'New Shortcut';
      const url = 'https://example.com';
      const icon = 'favicon';
      const id = this.buildUniqueAppId(name, url);

      APPS.push({ id, name, url, icon });
      saveLinks();
      rerenderAllLinks();

      const widgetEl = this.getWidgetById(id);
      if (widgetEl) {
        this.openWidgetSettingsPanel(widgetEl);
        const nameInput = widgetSettingsBody?.querySelector('[data-app-setting="name"]');
        if (nameInput instanceof HTMLInputElement) {
          nameInput.focus();
          nameInput.select();
        }
      }
    },

    addWeatherWidgetWithView(view) {
      const normalized = ['summary', 'hourly', 'forecast'].includes(String(view || '').trim().toLowerCase())
        ? String(view).trim().toLowerCase()
        : 'summary';

      const widgetId = this.buildUtilityWidgetId('weather');
      if (!widgetId) return;

      this.ensureWeatherWidget(widgetId);
      this.setWidgetSettings(widgetId, { view: normalized }, 'weather');

      const rect = this.getContainerRect();
      if (rect && !this.layoutById[widgetId]) {
        const defaultUnits = normalized === 'hourly'
          ? { w: 1, h: 2 }
          : (normalized === 'forecast' ? { w: 2, h: 2 } : { w: 2, h: 1 });

        const candidate = this.findClosestAvailableLayout(
          rect,
          defaultUnits.w,
          defaultUnits.h,
          this.layoutById,
          widgetId,
          rect.width / 2,
          rect.height / 2
        ) || this.findFirstAvailableLayout(rect, defaultUnits.w, defaultUnits.h, this.layoutById, widgetId);

        if (candidate) {
          this.layoutById[widgetId] = this.sanitizeLayout(candidate, rect);
          this.saveLayout();
        }
      }

      this.refresh();
      this.closeAddWidgetPanel();
    },

    unitsToPixels(units) {
      const numeric = Number(units);
      const normalized = Number.isFinite(numeric) ? Math.max(1, numeric) : 1;
      // unit = stride - gap, so: width = w*stride - gap (works for fractional w too)
      return (normalized * this.snapStridePx) - this.snapGapPx;
    },

    getMaxUnitsForSpace(spacePx) {
      const safeSpace = Math.max(this.snapUnitPx, Math.floor(spacePx || 0));
      return Math.max(1, Math.floor((safeSpace + this.snapGapPx) / this.snapStridePx));
    },

    getIconSizeRem(wUnits, hUnits) {
      const w = Math.max(1, Number(wUnits) || 1);
      const h = Math.max(1, Number(hUnits) || 1);
      const scaleUnits = Math.sqrt(w * h);
      const rem = 2.55 + ((scaleUnits - 1) * 1.1);
      return Math.max(2.55, Math.min(7.2, rem));
    },

    applyIconScale(widgetEl, layout) {
      if (!widgetEl || !layout || !widgetEl.classList.contains('apps-item')) return;
      const iconRem = this.getIconSizeRem(layout.w, layout.h);
      widgetEl.style.setProperty('--single-icon-size', `${iconRem.toFixed(2)}rem`);
    },

    sanitizeLayout(layout, rect, options = {}) {
      if (!rect) return { x: 0, y: 0, w: 1, h: 1 };
      const shouldSnapPosition = options?.snapPosition === true;
      const shouldSnapSize = options?.snapSize === true;

      const maxW = this.getMaxUnitsForSpace(rect.width);
      const maxH = this.getMaxUnitsForSpace(rect.height);
      const sizeStepUnits = (shouldSnapSize && this.snapScale > 0) ? this.snapScale : 0;
      const rawW = Number.isFinite(Number(layout?.w)) ? Number(layout.w) : 1;
      const rawH = Number.isFinite(Number(layout?.h)) ? Number(layout.h) : 1;
      const snappedW = sizeStepUnits > 0 ? (Math.round(rawW / sizeStepUnits) * sizeStepUnits) : rawW;
      const snappedH = sizeStepUnits > 0 ? (Math.round(rawH / sizeStepUnits) * sizeStepUnits) : rawH;
      const w = Math.max(1, Math.min(maxW, Number(snappedW.toFixed(4))));
      const h = Math.max(1, Math.min(maxH, Number(snappedH.toFixed(4))));

      const widthPx = this.unitsToPixels(w);
      const heightPx = this.unitsToPixels(h);
      const maxX = Math.max(0, rect.width - widthPx);
      const maxY = Math.max(0, rect.height - heightPx);

      const rawX = Number.isFinite(layout?.x) ? layout.x : 0;
      const rawY = Number.isFinite(layout?.y) ? layout.y : 0;
      const moveStep = this.moveStepPx;
      const snappedX = (shouldSnapPosition && moveStep > 0) ? Math.round(rawX / moveStep) * moveStep : rawX;
      const snappedY = (shouldSnapPosition && moveStep > 0) ? Math.round(rawY / moveStep) * moveStep : rawY;

      return {
        x: Math.max(0, Math.min(maxX, snappedX)),
        y: Math.max(0, Math.min(maxY, snappedY)),
        w,
        h,
      };
    },

    getWidgetMinimumUnits(widgetEl) {
      const widgetId = String(widgetEl?.dataset?.id || '').trim();
      const widgetType = this.inferWidgetType(widgetEl);
      if (!widgetId || !widgetType) return null;

      if (widgetType === 'weather') {
        const settings = this.getWidgetSettings(widgetId, 'weather');
        const view = String(settings.view || 'summary').trim().toLowerCase();
        if (view === 'hourly') return { w: 1, h: 2 };
        if (view === 'forecast') return { w: 2, h: 2 };
      }

      return null;
    },

    enforceWidgetMinimumSize(widgetEl, layout, rect) {
      if (!rect || !layout || !(widgetEl instanceof HTMLElement)) return layout;
      const min = this.getWidgetMinimumUnits(widgetEl);
      if (!min) return layout;

      const maxW = this.getMaxUnitsForSpace(rect.width);
      const maxH = this.getMaxUnitsForSpace(rect.height);
      const minW = Math.max(1, Math.min(maxW, Math.round(Number(min.w) || 1)));
      const minH = Math.max(1, Math.min(maxH, Math.round(Number(min.h) || 1)));
      if (layout.w >= minW && layout.h >= minH) return layout;

      return this.sanitizeLayout(
        {
          ...layout,
          w: Math.max(layout.w, minW),
          h: Math.max(layout.h, minH),
        },
        rect
      );
    },

    areLayoutsOverlapping(a, b) {
      if (!a || !b) return false;
      const aRight = a.x + this.unitsToPixels(a.w);
      const aBottom = a.y + this.unitsToPixels(a.h);
      const bRight = b.x + this.unitsToPixels(b.w);
      const bBottom = b.y + this.unitsToPixels(b.h);
      // Fractional unit conversion can leave a harmless 1–2px shared edge.
      // Ignore that rounding seam so a whole widget is not relocated.
      const tolerance = 3;
      return a.x < bRight - tolerance
        && aRight > b.x + tolerance
        && a.y < bBottom - tolerance
        && aBottom > b.y + tolerance;
    },

    hasCollision(widgetId, candidateLayout, sourceLayouts = this.layoutById) {
      return Object.entries(sourceLayouts).some(([id, other]) => id !== widgetId && this.areLayoutsOverlapping(candidateLayout, other));
    },

    findFirstAvailableLayout(rect, wUnits = 1, hUnits = 1, sourceLayouts = this.layoutById, excludeId = null) {
      if (!rect) return null;
      const maxCols = this.getMaxUnitsForSpace(rect.width);
      const maxRows = this.getMaxUnitsForSpace(rect.height);
      const w = Math.max(1, Math.min(maxCols, Number.isFinite(Number(wUnits)) ? Number(wUnits) : 1));
      const h = Math.max(1, Math.min(maxRows, Number.isFinite(Number(hUnits)) ? Number(hUnits) : 1));
      const maxColStart = Math.max(0, maxCols - w);
      const maxRowStart = Math.max(0, maxRows - h);

      for (let row = 0; row <= maxRowStart; row += 1) {
        for (let col = 0; col <= maxColStart; col += 1) {
          const candidate = {
            x: col * this.snapStridePx,
            y: row * this.snapStridePx,
            w,
            h,
          };
          if (!this.hasCollision(excludeId, candidate, sourceLayouts)) {
            return candidate;
          }
        }
      }
      return null;
    },

    findClosestAvailableLayout(
      rect,
      wUnits = 1,
      hUnits = 1,
      sourceLayouts = this.layoutById,
      excludeId = null,
      preferredCenterX = rect?.width ? rect.width / 2 : 0,
      preferredCenterY = rect?.height ? rect.height / 2 : 0
    ) {
      if (!rect) return null;
      const maxCols = this.getMaxUnitsForSpace(rect.width);
      const maxRows = this.getMaxUnitsForSpace(rect.height);
      const w = Math.max(1, Math.min(maxCols, Number.isFinite(Number(wUnits)) ? Number(wUnits) : 1));
      const h = Math.max(1, Math.min(maxRows, Number.isFinite(Number(hUnits)) ? Number(hUnits) : 1));
      const maxColStart = Math.max(0, maxCols - w);
      const maxRowStart = Math.max(0, maxRows - h);
      const widthPx = this.unitsToPixels(w);
      const heightPx = this.unitsToPixels(h);

      let best = null;
      let bestDistance = Number.POSITIVE_INFINITY;

      for (let row = 0; row <= maxRowStart; row += 1) {
        for (let col = 0; col <= maxColStart; col += 1) {
          const candidate = {
            x: col * this.snapStridePx,
            y: row * this.snapStridePx,
            w,
            h,
          };
          if (this.hasCollision(excludeId, candidate, sourceLayouts)) continue;

          const centerX = candidate.x + (widthPx / 2);
          const centerY = candidate.y + (heightPx / 2);
          const distance = Math.hypot(centerX - preferredCenterX, centerY - preferredCenterY);

          if (distance < bestDistance) {
            best = candidate;
            bestDistance = distance;
          } else if (distance === bestDistance && best) {
            if (candidate.y < best.y || (candidate.y === best.y && candidate.x < best.x)) {
              best = candidate;
            }
          }
        }
      }

      return best;
    },

    getDefaultLayout(widgetEl, widgetId, rect, sourceLayouts = this.layoutById) {
      if (this.isSearchWidget(widgetEl)) {
        const maxCols = this.getMaxUnitsForSpace(rect.width);
        const defaultWidthUnits = Math.max(2, Math.min(maxCols, 7));
        const centered = this.findClosestAvailableLayout(
          rect,
          defaultWidthUnits,
          1,
          sourceLayouts,
          widgetId,
          rect.width / 2,
          rect.height / 2
        );
        if (centered) return centered;

        return this.findFirstAvailableLayout(rect, defaultWidthUnits, 1, sourceLayouts, widgetId)
          || this.sanitizeLayout({ x: 0, y: 0, w: defaultWidthUnits, h: 1 }, rect);
      }

      if (this.isTimeWidget(widgetEl)) {
        const maxCols = this.getMaxUnitsForSpace(rect.width);
        const maxRows = this.getMaxUnitsForSpace(rect.height);
        const defaultW = Math.max(2, Math.min(maxCols, 4));
        const defaultH = Math.max(2, Math.min(maxRows, 2));
        return this.findClosestAvailableLayout(
          rect,
          defaultW,
          defaultH,
          sourceLayouts,
          widgetId,
          rect.width / 2,
          rect.height / 2
        ) || this.findFirstAvailableLayout(rect, defaultW, defaultH, sourceLayouts, widgetId)
          || this.sanitizeLayout({ x: 0, y: 0, w: defaultW, h: defaultH }, rect);
      }

      if (this.isDateWidget(widgetEl)) {
        const maxCols = this.getMaxUnitsForSpace(rect.width);
        const maxRows = this.getMaxUnitsForSpace(rect.height);
        const defaultW = Math.max(2, Math.min(maxCols, 4));
        const defaultH = Math.max(1, Math.min(maxRows, 2));
        return this.findClosestAvailableLayout(
          rect,
          defaultW,
          defaultH,
          sourceLayouts,
          widgetId,
          rect.width / 2,
          rect.height / 2
        ) || this.findFirstAvailableLayout(rect, defaultW, defaultH, sourceLayouts, widgetId)
          || this.sanitizeLayout({ x: 0, y: 0, w: defaultW, h: defaultH }, rect);
      }

      if (this.isAnalogClockWidget(widgetEl)) {
        const maxCols = this.getMaxUnitsForSpace(rect.width);
        const maxRows = this.getMaxUnitsForSpace(rect.height);
        const defaultW = Math.max(2, Math.min(maxCols, 3));
        const defaultH = Math.max(2, Math.min(maxRows, 3));
        return this.findClosestAvailableLayout(
          rect,
          defaultW,
          defaultH,
          sourceLayouts,
          widgetId,
          rect.width / 2,
          rect.height / 2
        ) || this.findFirstAvailableLayout(rect, defaultW, defaultH, sourceLayouts, widgetId)
          || this.sanitizeLayout({ x: 0, y: 0, w: defaultW, h: defaultH }, rect);
      }

      if (this.isAiWidget(widgetEl)) {
        const maxCols = this.getMaxUnitsForSpace(rect.width);
        const maxRows = this.getMaxUnitsForSpace(rect.height);
        const defaultW = Math.max(3, Math.min(maxCols, 4));
        const defaultH = Math.max(3, Math.min(maxRows, 4));
        return this.findClosestAvailableLayout(
          rect,
          defaultW,
          defaultH,
          sourceLayouts,
          widgetId,
          rect.width / 2,
          rect.height / 2
        ) || this.findFirstAvailableLayout(rect, defaultW, defaultH, sourceLayouts, widgetId)
          || this.sanitizeLayout({ x: 0, y: 0, w: defaultW, h: defaultH }, rect);
      }

      if (this.isImageWidget(widgetEl)) {
        const maxCols = this.getMaxUnitsForSpace(rect.width);
        const maxRows = this.getMaxUnitsForSpace(rect.height);
        const defaultW = Math.max(2, Math.min(maxCols, 3));
        const defaultH = Math.max(2, Math.min(maxRows, 3));
        return this.findClosestAvailableLayout(
          rect,
          defaultW,
          defaultH,
          sourceLayouts,
          widgetId,
          rect.width / 2,
          rect.height / 2
        ) || this.findFirstAvailableLayout(rect, defaultW, defaultH, sourceLayouts, widgetId)
          || this.sanitizeLayout({ x: 0, y: 0, w: defaultW, h: defaultH }, rect);
      }

      if (this.isTextWidget(widgetEl)) {
        const maxCols = this.getMaxUnitsForSpace(rect.width);
        const maxRows = this.getMaxUnitsForSpace(rect.height);
        const defaultW = Math.max(2, Math.min(maxCols, 3));
        const defaultH = Math.max(1, Math.min(maxRows, 2));
        return this.findClosestAvailableLayout(
          rect,
          defaultW,
          defaultH,
          sourceLayouts,
          widgetId,
          rect.width / 2,
          rect.height / 2
        ) || this.findFirstAvailableLayout(rect, defaultW, defaultH, sourceLayouts, widgetId)
          || this.sanitizeLayout({ x: 0, y: 0, w: defaultW, h: defaultH }, rect);
      }

      if (this.isNotesWidget(widgetEl)) {
        const maxCols = this.getMaxUnitsForSpace(rect.width);
        const maxRows = this.getMaxUnitsForSpace(rect.height);
        const defaultW = Math.max(2, Math.min(maxCols, 4));
        const defaultH = Math.max(2, Math.min(maxRows, 3));
        return this.findClosestAvailableLayout(
          rect,
          defaultW,
          defaultH,
          sourceLayouts,
          widgetId,
          rect.width / 2,
          rect.height / 2
        ) || this.findFirstAvailableLayout(rect, defaultW, defaultH, sourceLayouts, widgetId)
          || this.sanitizeLayout({ x: 0, y: 0, w: defaultW, h: defaultH }, rect);
      }

      if (this.isTodoWidget(widgetEl)) {
        const maxCols = this.getMaxUnitsForSpace(rect.width);
        const maxRows = this.getMaxUnitsForSpace(rect.height);
        const defaultW = Math.max(2, Math.min(maxCols, 4));
        const defaultH = Math.max(3, Math.min(maxRows, 4));
        return this.findClosestAvailableLayout(
          rect,
          defaultW,
          defaultH,
          sourceLayouts,
          widgetId,
          rect.width / 2,
          rect.height / 2
        ) || this.findFirstAvailableLayout(rect, defaultW, defaultH, sourceLayouts, widgetId)
          || this.sanitizeLayout({ x: 0, y: 0, w: defaultW, h: defaultH }, rect);
      }

      if (this.isTimerWidget(widgetEl)) {
        const maxCols = this.getMaxUnitsForSpace(rect.width);
        const maxRows = this.getMaxUnitsForSpace(rect.height);
        const defaultW = Math.max(2, Math.min(maxCols, 3));
        const defaultH = Math.max(2, Math.min(maxRows, 2));
        return this.findClosestAvailableLayout(
          rect,
          defaultW,
          defaultH,
          sourceLayouts,
          widgetId,
          rect.width / 2,
          rect.height / 2
        ) || this.findFirstAvailableLayout(rect, defaultW, defaultH, sourceLayouts, widgetId)
          || this.sanitizeLayout({ x: 0, y: 0, w: defaultW, h: defaultH }, rect);
      }

      if (this.isCountdownWidget(widgetEl)) {
        const maxCols = this.getMaxUnitsForSpace(rect.width);
        const maxRows = this.getMaxUnitsForSpace(rect.height);
        const defaultW = Math.max(2, Math.min(maxCols, 3));
        const defaultH = Math.max(2, Math.min(maxRows, 2));
        return this.findClosestAvailableLayout(
          rect,
          defaultW,
          defaultH,
          sourceLayouts,
          widgetId,
          rect.width / 2,
          rect.height / 2
        ) || this.findFirstAvailableLayout(rect, defaultW, defaultH, sourceLayouts, widgetId)
          || this.sanitizeLayout({ x: 0, y: 0, w: defaultW, h: defaultH }, rect);
      }

      if (this.isCalculatorWidget(widgetEl)) {
        const maxCols = this.getMaxUnitsForSpace(rect.width);
        const maxRows = this.getMaxUnitsForSpace(rect.height);
        const defaultW = Math.max(2, Math.min(maxCols, 3));
        const defaultH = Math.max(3, Math.min(maxRows, 4));
        return this.findClosestAvailableLayout(
          rect,
          defaultW,
          defaultH,
          sourceLayouts,
          widgetId,
          rect.width / 2,
          rect.height / 2
        ) || this.findFirstAvailableLayout(rect, defaultW, defaultH, sourceLayouts, widgetId)
          || this.sanitizeLayout({ x: 0, y: 0, w: defaultW, h: defaultH }, rect);
      }

      if (this.isWeatherWidget(widgetEl)) {
        const maxCols = this.getMaxUnitsForSpace(rect.width);
        const maxRows = this.getMaxUnitsForSpace(rect.height);
        const defaultW = Math.max(2, Math.min(maxCols, 3));
        const defaultH = Math.max(1, Math.min(maxRows, 2));
        return this.findClosestAvailableLayout(
          rect,
          defaultW,
          defaultH,
          sourceLayouts,
          widgetId,
          rect.width / 2,
          rect.height / 2
        ) || this.findFirstAvailableLayout(rect, defaultW, defaultH, sourceLayouts, widgetId)
          || this.sanitizeLayout({ x: 0, y: 0, w: defaultW, h: defaultH }, rect);
      }

      if (this.isCalendarWidget(widgetEl)) {
        const maxCols = this.getMaxUnitsForSpace(rect.width);
        const maxRows = this.getMaxUnitsForSpace(rect.height);
        const defaultW = Math.max(3, Math.min(maxCols, 5));
        const defaultH = Math.max(3, Math.min(maxRows, 4));
        return this.findClosestAvailableLayout(
          rect,
          defaultW,
          defaultH,
          sourceLayouts,
          widgetId,
          rect.width / 2,
          rect.height / 2
        ) || this.findFirstAvailableLayout(rect, defaultW, defaultH, sourceLayouts, widgetId)
          || this.sanitizeLayout({ x: 0, y: 0, w: defaultW, h: defaultH }, rect);
      }

      return this.findClosestAvailableLayout(
        rect,
        1,
        1,
        sourceLayouts,
        widgetId,
        rect.width / 2,
        rect.height / 2
      ) || this.findFirstAvailableLayout(rect, 1, 1, sourceLayouts, widgetId) || { x: 0, y: 0, w: 1, h: 1 };
    },

    // Keep overlap prevention predictable by finding the nearest free grid slot.
    resolveCollision(widgetId, desiredLayout, rect, sourceLayouts = this.layoutById) {
      if (!rect) return null;
      const target = this.sanitizeLayout(desiredLayout, rect);
      const maxCols = this.getMaxUnitsForSpace(rect.width);
      const maxRows = this.getMaxUnitsForSpace(rect.height);
      const startCol = Math.round(target.x / this.snapStridePx);
      const startRow = Math.round(target.y / this.snapStridePx);
      const maxColStart = Math.max(0, maxCols - target.w);
      const maxRowStart = Math.max(0, maxRows - target.h);
      const radiusLimit = Math.max(maxCols, maxRows);

      for (let radius = 0; radius <= radiusLimit; radius += 1) {
        for (let rowOffset = -radius; rowOffset <= radius; rowOffset += 1) {
          for (let colOffset = -radius; colOffset <= radius; colOffset += 1) {
            if (Math.max(Math.abs(rowOffset), Math.abs(colOffset)) !== radius) continue;
            const col = startCol + colOffset;
            const row = startRow + rowOffset;
            if (col < 0 || row < 0 || col > maxColStart || row > maxRowStart) continue;

            const candidate = {
              x: col * this.snapStridePx,
              y: row * this.snapStridePx,
              w: target.w,
              h: target.h,
            };
            if (!this.hasCollision(widgetId, candidate, sourceLayouts)) return candidate;
          }
        }
      }

      return this.findFirstAvailableLayout(rect, target.w, target.h, sourceLayouts, widgetId);
    },

    loadLayout() {
      this.layoutById = {};
      try {
        const raw = localStorage.getItem(ONE_BUTTON_LAYOUT_KEY);
        if (!raw) return;
        const parsed = JSON.parse(raw);

        if (parsed && typeof parsed === 'object' && !Array.isArray(parsed) && Number.isFinite(parsed.x)) {
          const fallbackId = String(APPS?.[0]?.id || ONE_BUTTON_DEFAULT_APP.id);
          this.layoutById[fallbackId] = {
            x: Number(parsed.x),
            y: Number(parsed.y),
            w: Number(parsed.w),
            h: Number(parsed.h),
          };
          return;
        }

        if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
          Object.entries(parsed).forEach(([id, layout]) => {
            if (!id || !layout || typeof layout !== 'object') return;
            this.layoutById[id] = {
              x: Number(layout.x),
              y: Number(layout.y),
              w: Number(layout.w),
              h: Number(layout.h),
            };
          });
        }
      } catch (error) {
        this.layoutById = {};
      }
    },

    saveLayout() {
      try {
        localStorage.setItem(ONE_BUTTON_LAYOUT_KEY, JSON.stringify(this.layoutById));
        CloudManager.scheduleSave();
      } catch (error) {
        // ignore
      }
    },

    applySpecialWidgetScale(widgetEl, layout) {
      if (!widgetEl || !layout) return;

      if (this.isTimeWidget(widgetEl)) {
        const scaleUnits = Math.max(1, Math.sqrt(layout.w * layout.h));
        const scale = Math.max(0.95, Math.min(2.3, 0.85 + (scaleUnits * 0.30)));
        widgetEl.style.setProperty('--time-scale', scale.toFixed(2));
      } else if (this.isDateWidget(widgetEl)) {
        const scaleUnits = Math.max(1, Math.sqrt(layout.w * layout.h));
        const scale = Math.max(0.95, Math.min(2, 0.9 + (scaleUnits * 0.22)));
        widgetEl.style.setProperty('--date-scale', scale.toFixed(2));
      } else if (this.isAnalogClockWidget(widgetEl)) {
        const widthPx = this.unitsToPixels(layout.w);
        const heightPx = this.unitsToPixels(layout.h);
        const minSidePx = Math.min(widthPx, heightPx);
        const faceSizePx = Math.max(52, minSidePx - 16);
        const scale = Math.max(0.65, Math.min(3.2, faceSizePx / 120));
        const handBase = Math.max(2, Math.round(faceSizePx / 56));
        const centerSize = Math.max(6, Math.round(faceSizePx / 15));
        const borderWidth = Math.max(1.5, Math.min(3.2, faceSizePx / 56));

        widgetEl.style.setProperty('--analog-scale', scale.toFixed(3));
        widgetEl.style.setProperty('--analog-face-size', `${Math.round(faceSizePx)}px`);
        widgetEl.style.setProperty('--analog-hour-width', `${Math.max(3, handBase + 1)}px`);
        widgetEl.style.setProperty('--analog-minute-width', `${Math.max(2, handBase)}px`);
        widgetEl.style.setProperty('--analog-second-width', `${Math.max(1, handBase - 1)}px`);
        widgetEl.style.setProperty('--analog-center-size', `${centerSize}px`);
        widgetEl.style.setProperty('--analog-border-width', `${borderWidth.toFixed(2)}px`);
      } else if (this.isAiWidget(widgetEl)) {
        const w = Math.max(1, Math.round(Number(layout.w) || 1));
        const h = Math.max(1, Math.round(Number(layout.h) || 1));
        const minSide = Math.max(1, Math.min(w, h));
        const area = Math.max(1, w * h);
        const scale = Math.max(0.72, Math.min(1.28, 0.56 + (minSide * 0.22) + Math.min(0.18, (area - 1) * 0.015)));
        widgetEl.style.setProperty('--ai-scale', scale.toFixed(2));
        widgetEl.classList.toggle('ai-compact', area <= 6 || minSide <= 2);
        widgetEl.classList.toggle('ai-tiny', area <= 3 || (w <= 2 && h <= 2));
      } else if (this.isTextWidget(widgetEl)) {
        const scaleUnits = Math.max(1, Math.sqrt(layout.w * layout.h));
        const scale = Math.max(0.9, Math.min(2.2, 0.84 + (scaleUnits * 0.24)));
        widgetEl.style.setProperty('--text-widget-scale', scale.toFixed(2));
      } else if (this.isNotesWidget(widgetEl)) {
        const widthPx = this.unitsToPixels(layout.w);
        const heightPx = this.unitsToPixels(layout.h);
        const minSidePx = Math.min(widthPx, heightPx);
        const scale = Math.max(0.7, Math.min(1.35, minSidePx / 220));
        widgetEl.style.setProperty('--notes-scale', scale.toFixed(3));

        const w = Math.max(1, Math.round(Number(layout.w) || 1));
        const h = Math.max(1, Math.round(Number(layout.h) || 1));
        const area = Math.max(1, w * h);
        widgetEl.classList.toggle('notes-compact', area <= 4 || h <= 2 || w <= 2);
      } else if (this.isTodoWidget(widgetEl)) {
        const w = Math.max(1, Math.round(Number(layout.w) || 1));
        const h = Math.max(1, Math.round(Number(layout.h) || 1));
        const minSide = Math.max(1, Math.min(w, h));
        const area = Math.max(1, w * h);
        const scale = Math.max(0.72, Math.min(1.28, 0.56 + (minSide * 0.22) + Math.min(0.18, (area - 1) * 0.015)));
        widgetEl.style.setProperty('--todo-scale', scale.toFixed(2));

        widgetEl.classList.toggle('todo-compact', area <= 3 || w <= 2 || h <= 2);
      } else if (this.isTimerWidget(widgetEl)) {
        const widthPx = this.unitsToPixels(layout.w);
        const heightPx = this.unitsToPixels(layout.h);
        const minSidePx = Math.min(widthPx, heightPx);
        const scale = Math.max(0.7, Math.min(1.35, minSidePx / 200));
        widgetEl.style.setProperty('--timer-scale', scale.toFixed(3));

        const w = Math.max(1, Math.round(Number(layout.w) || 1));
        const h = Math.max(1, Math.round(Number(layout.h) || 1));
        const area = Math.max(1, w * h);
        widgetEl.classList.toggle('timer-compact', area <= 2 || h <= 1 || w <= 1);
      } else if (this.isCountdownWidget(widgetEl)) {
        const widthPx = this.unitsToPixels(layout.w);
        const heightPx = this.unitsToPixels(layout.h);
        const minSidePx = Math.min(widthPx, heightPx);
        const scale = Math.max(0.7, Math.min(1.35, minSidePx / 200));
        widgetEl.style.setProperty('--countdown-scale', scale.toFixed(3));

        const w = Math.max(1, Math.round(Number(layout.w) || 1));
        const h = Math.max(1, Math.round(Number(layout.h) || 1));
        const area = Math.max(1, w * h);
        widgetEl.classList.toggle('countdown-compact', area <= 2 || h <= 1 || w <= 1);
      } else if (this.isAlarmWidget(widgetEl)) {
        const widthPx = this.unitsToPixels(layout.w);
        const heightPx = this.unitsToPixels(layout.h);
        const minSidePx = Math.min(widthPx, heightPx);
        const scale = Math.max(0.7, Math.min(1.35, minSidePx / 210));
        widgetEl.style.setProperty('--alarm-scale', scale.toFixed(3));

        const w = Math.max(1, Math.round(Number(layout.w) || 1));
        const h = Math.max(1, Math.round(Number(layout.h) || 1));
        const area = Math.max(1, w * h);
        widgetEl.classList.toggle('alarm-compact', area <= 2 || h <= 1 || w <= 1);
      } else if (this.isCalculatorWidget(widgetEl)) {
        const widthPx = this.unitsToPixels(layout.w);
        const heightPx = this.unitsToPixels(layout.h);
        const minSidePx = Math.min(widthPx, heightPx);
        const scale = Math.max(0.65, Math.min(1.18, minSidePx / 240));
        widgetEl.style.setProperty('--calculator-scale', scale.toFixed(3));

        const w = Math.max(1, Math.round(Number(layout.w) || 1));
        const h = Math.max(1, Math.round(Number(layout.h) || 1));
        const area = Math.max(1, w * h);
        widgetEl.classList.toggle('calculator-narrow', w <= 2);
        widgetEl.classList.toggle('calculator-short', h <= 3);
        widgetEl.classList.toggle('calculator-compact', area <= 6 || w <= 2 || h <= 3);
      } else if (this.isWeatherWidget(widgetEl)) {
        const widthPx = this.unitsToPixels(layout.w);
        const heightPx = this.unitsToPixels(layout.h);
        const minSidePx = Math.min(widthPx, heightPx);
        const scale = Math.max(0.65, Math.min(1.8, minSidePx / 180));
        widgetEl.style.setProperty('--weather-scale', scale.toFixed(3));

        const w = Math.max(1, Math.round(Number(layout.w) || 1));
        const h = Math.max(1, Math.round(Number(layout.h) || 1));
        const area = Math.max(1, w * h);
        widgetEl.classList.toggle('weather-compact', area <= 3 || h <= 1 || w <= 1);
        widgetEl.classList.toggle('weather-narrow', w <= 1);
        widgetEl.classList.toggle('weather-short', h <= 1);
        widgetEl.classList.toggle('weather-wide', w >= 3);
      }
    },

    applyWidgetAppearance(widgetEl, settings) {
      if (!widgetEl || !settings) return;
      const showBorder = settings.showBorder !== false;
      const transparencyValue = Number(settings.transparency);
      const transparency = Math.max(0, Math.min(1, Number.isFinite(transparencyValue) ? transparencyValue : 0.65));
      const opacity = 1 - transparency;
      const borderAlpha = Math.max(0.08, Math.min(0.38, 0.08 + (opacity * 0.3)));

      widgetEl.style.background = `rgba(0, 0, 0, ${opacity.toFixed(3)})`;
      if (opacity <= 0.01) {
        widgetEl.style.background = 'transparent';
        widgetEl.style.backdropFilter = 'none';
        widgetEl.style.webkitBackdropFilter = 'none';
      } else {
        const baseBlur = Number.parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--blur')) || 18;
        const blurPx = Math.max(1, baseBlur * opacity);
        widgetEl.style.backdropFilter = `blur(${blurPx.toFixed(2)}px)`;
        widgetEl.style.webkitBackdropFilter = `blur(${blurPx.toFixed(2)}px)`;
      }

      if (showBorder) {
        widgetEl.style.border = '';
        widgetEl.style.borderColor = `rgba(255, 255, 255, ${borderAlpha.toFixed(3)})`;
      } else {
        widgetEl.style.border = 'none';
      }
    },

    applyWidgetSettings(widgetEl) {
      if (!widgetEl) return;
      const widgetId = String(widgetEl.dataset.id || '').trim();
      const widgetType = this.inferWidgetType(widgetEl);
      if (!widgetId || !widgetType) return;
      const settings = this.getWidgetSettings(widgetId, widgetType);
      widgetEl.classList.toggle('classic-dashboard-style', settings.classicStyle === true);

      if (widgetType === 'app') {
        const app = APPS.find((item) => String(item?.id || '').trim() === widgetId)
          || (widgetId === ONE_BUTTON_DEFAULT_APP.id ? ONE_BUTTON_DEFAULT_APP : null);
        if (!app) return;
        let iconValue = String(app.icon || '').trim();
        let useWebsiteIcon = isUsingWebsiteIcons();
        const iconSource = String(settings.iconSource || 'default').trim().toLowerCase();

        if (iconSource === 'website') {
          useWebsiteIcon = true;
        } else if (iconSource === 'custom') {
          useWebsiteIcon = false;
          iconValue = String(settings.customIcon || '').trim() || iconValue;
        } else if (iconSource === 'text') {
          useWebsiteIcon = false;
        }

        const getAutoText = () => {
          const name = String(app.name || '').trim();
          const parts = name.split(/\s+/).filter(Boolean);
          if (parts.length >= 2) return `${parts[0][0] || ''}${parts[1][0] || ''}`.toUpperCase();
          if (name.length >= 2) return name.slice(0, 2).toUpperCase();
          return (name.slice(0, 1) || 'A').toUpperCase();
        };

        let iconConfig = getAppIconMarkup({ ...app, icon: iconValue }, useWebsiteIcon);
        if (iconSource === 'text') {
          const raw = String(settings.iconText || '').trim();
          const chosen = raw || getAutoText();
          const safe = this.escapeAiHtml(Array.from(chosen).slice(0, 4).join(''));
          iconConfig = {
            markup: `<span class="apps-text-icon" aria-hidden="true">${safe}</span>`,
            fallback: `<span class="apps-text-icon" aria-hidden="true">${safe}</span>`,
          };
        }
        const iconWrap = widgetEl.querySelector('.apps-icon');
        if (iconWrap) {
          iconWrap.innerHTML = iconConfig.markup;
          const img = iconWrap.querySelector('img.apps-favicon');
          if (img) {
            img.addEventListener('error', () => {
              iconWrap.innerHTML = iconConfig.fallback;
            }, { once: true });
          }
        }
        const scale = Math.max(0.6, Math.min(1.8, Number(settings.iconScale) || 1));
        widgetEl.style.setProperty('--widget-icon-scale', scale.toFixed(2));

        const textSpan = widgetEl.querySelector('.apps-text span');
        if (textSpan instanceof HTMLElement) {
          const customLabel = String(settings.labelText || '').trim();
          textSpan.textContent = customLabel || String(app.name || '').trim() || 'App';
        }

        widgetEl.classList.remove(
          'icon-label-visibility-always',
          'icon-label-visibility-hover',
          'icon-label-visibility-hidden',
          'icon-label-no-bubble',
          'icon-label-force-bubble'
        );

        const visibility = String(settings.labelVisibility || 'global').trim().toLowerCase();
        if (visibility === 'always' || visibility === 'hover' || visibility === 'hidden') {
          widgetEl.classList.add(`icon-label-visibility-${visibility}`);
        }

        const bubble = String(settings.labelBubble || 'global').trim().toLowerCase();
        if (bubble === 'off') {
          widgetEl.classList.add('icon-label-no-bubble');
        } else if (bubble === 'on') {
          widgetEl.classList.add('icon-label-force-bubble');
        }

        const colorMode = String(settings.labelColorMode || 'global').trim().toLowerCase();
        const labelColor = String(settings.labelColor || '').trim();
        if (colorMode === 'custom' && /^#(?:[0-9a-f]{3}|[0-9a-f]{6})$/i.test(labelColor)) {
          widgetEl.style.setProperty('--icon-label-color', labelColor);
        } else {
          widgetEl.style.removeProperty('--icon-label-color');
        }

        const sizeMode = String(settings.labelSizeMode || 'global').trim().toLowerCase();
        const numericSize = Number(settings.labelSize);
        if (sizeMode === 'custom' && Number.isFinite(numericSize)) {
          const clamped = Math.max(0.55, Math.min(1.1, numericSize));
          widgetEl.style.setProperty('--icon-label-font-size', `${clamped}rem`);
        } else {
          widgetEl.style.removeProperty('--icon-label-font-size');
        }

        this.applyWidgetAppearance(widgetEl, settings);
        return;
      }

      if (widgetType === 'search') {
        const input = widgetEl.querySelector('.searchbox');
        if (input instanceof HTMLInputElement) {
          input.placeholder = String(settings.placeholder || 'Search Google...');
          const fontScale = Math.max(0.8, Math.min(1.6, Number(settings.fontSize) || 1));
          input.style.fontSize = `${fontScale}rem`;
          input.style.color = settings.textColor ? String(settings.textColor) : '';

          const wrapperEl = input.closest('.search-wrapper');
          if (wrapperEl instanceof HTMLElement) {
            const raw = String(settings.showEngineSelector || 'global').trim().toLowerCase();
            wrapperEl.dataset.engineSelectorOverride = (raw === 'on' || raw === 'off') ? raw : 'global';
            ensureSearchEngineSelectorUi(wrapperEl, input);
          }
        }
        this.applyWidgetAppearance(widgetEl, settings);
        return;
      }

      if (widgetType === 'time') {
        const valueEl = widgetEl.querySelector('.one-button-time-value');
        const dateEl = widgetEl.querySelector('.one-button-time-date');
        if (valueEl instanceof HTMLElement) {
          const useAccent = currentSettings.clockColor === true || currentSettings.clockColor === 'true';
          valueEl.style.fontFamily = settings.fontFamily && settings.fontFamily !== 'inherit' ? String(settings.fontFamily) : '';
          valueEl.style.fontSize = Number(settings.fontSize) > 0 ? `${Number(settings.fontSize)}rem` : '';
          valueEl.style.color = settings.color ? String(settings.color) : (useAccent ? 'var(--brand-color)' : '');
        }
        if (dateEl instanceof HTMLElement) {
          const useAccent = currentSettings.clockColor === true || currentSettings.clockColor === 'true';
          dateEl.style.fontFamily = settings.fontFamily && settings.fontFamily !== 'inherit' ? String(settings.fontFamily) : '';
          dateEl.style.color = settings.color ? String(settings.color) : (useAccent ? 'var(--brand-color)' : '');
          dateEl.style.display = settings.showDate === true ? '' : 'none';
        }
        this.applyWidgetAppearance(widgetEl, settings);
        return;
      }

      if (widgetType === 'date') {
        const valueEl = widgetEl.querySelector('.one-button-date-value');
        if (valueEl instanceof HTMLElement) {
          const useAccent = currentSettings.clockColor === true || currentSettings.clockColor === 'true';
          valueEl.style.fontFamily = settings.fontFamily && settings.fontFamily !== 'inherit' ? String(settings.fontFamily) : '';
          valueEl.style.fontSize = Number(settings.fontSize) > 0 ? `${Number(settings.fontSize)}rem` : '';
          valueEl.style.color = settings.color ? String(settings.color) : (useAccent ? 'var(--brand-color)' : '');
        }
        this.applyWidgetAppearance(widgetEl, settings);
        return;
      }

      if (widgetType === 'analog') {
        const secondHand = widgetEl.querySelector('.analog-second-hand');
        if (secondHand instanceof HTMLElement) {
          secondHand.style.display = settings.showSeconds === false ? 'none' : '';
        }
        widgetEl.classList.toggle('analog-hide-numbers', settings.showNumbers === false);
        if (settings.accentColor) {
          widgetEl.style.setProperty('--analog-accent', String(settings.accentColor));
        } else {
          widgetEl.style.removeProperty('--analog-accent');
        }
        this.applyWidgetAppearance(widgetEl, settings);
        return;
      }

      if (widgetType === 'ai') {
        const titleEl = widgetEl.querySelector('.one-button-ai-title');
        const inputEl = widgetEl.querySelector('.one-button-ai-input');
        const modelSelectEl = widgetEl.querySelector('.one-button-ai-model-select');
        const scale = Math.max(0.75, Math.min(1.6, Number(settings.fontScale) || 1));
        widgetEl.style.setProperty('--ai-font-scale', scale.toFixed(2));
        if (titleEl instanceof HTMLElement) {
          titleEl.textContent = String(settings.title || 'AI Chat');
        }
        if (inputEl instanceof HTMLTextAreaElement) {
          inputEl.placeholder = String(settings.placeholder || 'Ask something...');
        }
        if (modelSelectEl instanceof HTMLSelectElement) {
          const selectedModel = String(settings.model || '').trim();
          modelSelectEl.innerHTML = this.buildAiModelOptionsMarkup(selectedModel);
          modelSelectEl.value = selectedModel;
        }
        this.renderAiWidgetHistory(widgetEl);
        this.applyWidgetAppearance(widgetEl, settings);
        this.fitAiInputHeight(widgetEl);
        return;
      }

      if (widgetType === 'image') {
        const imageEl = widgetEl.querySelector('.one-button-image-preview');
        const emptyEl = widgetEl.querySelector('.one-button-image-empty');
        const imageUrl = String(settings.imageUrl || '').trim();
        const fit = String(settings.imageFit || 'cover').trim() || 'cover';
        const opacity = Math.max(0.2, Math.min(1, Number(settings.imageOpacity) || 1));
        const carouselEnabled = settings.carouselEnabled === true;

        const parseList = () => {
          const raw = String(settings.imageUrls || '').replace(/\r\n/g, '\n');
          const lines = raw
            .split('\n')
            .map((line) => line.split(','))
            .flat()
            .map((part) => String(part || '').trim())
            .filter(Boolean);
          const deduped = [];
          const seen = new Set();
          lines.forEach((u) => {
            const key = u;
            if (seen.has(key)) return;
            seen.add(key);
            deduped.push(u);
          });
          if (imageUrl && !seen.has(imageUrl)) deduped.unshift(imageUrl);
          return deduped;
        };

        const list = parseList();
        const chooseCurrentUrl = () => {
          if (!carouselEnabled || list.length === 0) return imageUrl;
          const idxRaw = Number(widgetEl.dataset.carouselIndex);
          const idx = Number.isFinite(idxRaw) ? Math.max(0, Math.min(list.length - 1, idxRaw)) : 0;
          widgetEl.dataset.carouselIndex = String(idx);
          return list[idx] || '';
        };
        const activeUrl = chooseCurrentUrl();

        if (imageEl instanceof HTMLImageElement) {
          imageEl.style.objectFit = ['cover', 'contain', 'fill'].includes(fit) ? fit : 'cover';
          imageEl.dataset.userOpacity = String(opacity);
          imageEl.style.opacity = String(opacity);
          if (activeUrl) {
            if (imageEl.src !== activeUrl) {
              imageEl.style.opacity = '0';
              imageEl.src = activeUrl;
              imageEl.addEventListener('load', () => {
                const nextOpacity = Math.max(0.2, Math.min(1, Number(imageEl.dataset.userOpacity) || opacity));
                imageEl.style.opacity = String(nextOpacity);
              }, { once: true });
            }
            imageEl.style.display = '';
          } else {
            imageEl.removeAttribute('src');
            imageEl.style.display = 'none';
          }
        }
        if (emptyEl instanceof HTMLElement) {
          emptyEl.style.display = activeUrl ? 'none' : '';
        }
        this.syncImageCarouselTicker(widgetEl, settings, list);
        this.applyWidgetAppearance(widgetEl, settings);
        return;
      }

      if (widgetType === 'text') {
        const contentEl = widgetEl.querySelector('.one-button-text-content');
        if (contentEl instanceof HTMLElement) {
          contentEl.textContent = String(settings.text || 'Custom Text');
          contentEl.style.fontFamily = settings.fontFamily && settings.fontFamily !== 'inherit' ? String(settings.fontFamily) : '';
          contentEl.style.fontSize = `${Math.max(0.7, Math.min(2.4, Number(settings.fontSize) || 1)).toFixed(2)}rem`;
          contentEl.style.fontWeight = String(settings.fontWeight || '600');
          contentEl.style.textAlign = ['left', 'center', 'right'].includes(String(settings.textAlign || 'center'))
            ? String(settings.textAlign)
            : 'center';
          contentEl.style.color = settings.textColor ? String(settings.textColor) : '';
        }
        this.applyWidgetAppearance(widgetEl, settings);
        return;
      }

      if (widgetType === 'notes') {
        const titleEl = widgetEl.querySelector('.one-button-notes-title');
        const editorEl = widgetEl.querySelector('.one-button-notes-editor');
        const clearBtn = widgetEl.querySelector('.one-button-notes-clear-btn');
        const scale = Math.max(0.75, Math.min(1.6, Number(settings.fontScale) || 1));
        widgetEl.style.setProperty('--notes-font-scale', scale.toFixed(2));

        const state = this.getNotesState(widgetId);
        const activeNote = state.notes.find((note) => note.id === state.activeNoteId) || state.notes[0];

        if (titleEl instanceof HTMLElement) {
          titleEl.textContent = String(activeNote?.title || settings.title || 'Notes');
        }
        if (editorEl instanceof HTMLElement) {
          const placeholder = String(settings.placeholder || 'Write a note...');
          editorEl.setAttribute('data-placeholder', placeholder);

          const nextHtmlRaw = (activeNote?.html != null && String(activeNote.html).trim() !== '')
            ? String(activeNote.html)
            : '';
          const nextText = activeNote?.text == null ? '' : String(activeNote.text);
          const nextHtml = nextHtmlRaw
            || (nextText ? `${this.escapeAiHtml(nextText).replace(/\n/g, '<br>')}` : '');

          const isFocused = document.activeElement === editorEl;
          if (!isFocused) {
            if (editorEl.innerHTML !== nextHtml) editorEl.innerHTML = nextHtml;
          }
        }
        if (clearBtn instanceof HTMLButtonElement) {
          const currentText = editorEl instanceof HTMLElement ? (editorEl.textContent || '') : String(activeNote?.text || '');
          clearBtn.disabled = !String(currentText || '').trim();
        }

        this.renderNotesHistoryList(widgetEl, state);
        this.setNotesHistoryOpen(widgetEl, widgetEl.dataset.notesHistoryOpen === 'true');
        this.applyWidgetAppearance(widgetEl, settings);
        return;
      }

      if (widgetType === 'todo') {
        const titleEl = widgetEl.querySelector('.one-button-todo-title');
        const inputEl = widgetEl.querySelector('.one-button-todo-input');
        const clearDoneBtn = widgetEl.querySelector('.one-button-todo-clear-done-btn');
        const clearAllBtn = widgetEl.querySelector('.one-button-todo-clear-all-btn');
        const items = Array.isArray(settings.items) ? settings.items : [];
        const hasCompleted = items.some((item) => item && item.done === true);
        const scale = Math.max(0.75, Math.min(1.6, Number(settings.fontScale) || 1));
        widgetEl.style.setProperty('--todo-font-scale', scale.toFixed(2));

        if (titleEl instanceof HTMLElement) {
          titleEl.textContent = String(settings.title || 'To-do');
        }
        if (inputEl instanceof HTMLInputElement) {
          inputEl.placeholder = String(settings.placeholder || 'Add a task...');
        }
        if (clearDoneBtn instanceof HTMLButtonElement) {
          clearDoneBtn.disabled = !hasCompleted;
        }
        if (clearAllBtn instanceof HTMLButtonElement) {
          clearAllBtn.disabled = items.length === 0;
        }

        this.renderTodoWidgetList(widgetEl, settings);
        this.applyWidgetAppearance(widgetEl, settings);
        return;
      }

      if (widgetType === 'timer') {
        const titleEl = widgetEl.querySelector('.one-button-timer-title');
        const resetBtn = widgetEl.querySelector('.one-button-timer-reset-btn');
        const scale = Math.max(0.75, Math.min(1.6, Number(settings.fontScale) || 1));
        widgetEl.style.setProperty('--timer-font-scale', scale.toFixed(2));

        if (titleEl instanceof HTMLElement) {
          titleEl.textContent = String(settings.title || 'Stopwatch');
        }

        this.renderTimerWidget(widgetEl, settings);
        this.syncTimerTicker(widgetEl, settings);

        if (resetBtn instanceof HTMLButtonElement) {
          const elapsedMs = this.getTimerElapsedMs(settings);
          resetBtn.disabled = elapsedMs <= 0 && settings.running !== true;
        }

        this.applyWidgetAppearance(widgetEl, settings);
        return;
      }

      if (widgetType === 'countdown') {
        const titleEl = widgetEl.querySelector('.one-button-countdown-title');
        const resetBtn = widgetEl.querySelector('.one-button-countdown-reset-btn');
        const startBtn = widgetEl.querySelector('.one-button-countdown-start-btn');
        const stopBtn = widgetEl.querySelector('.one-button-countdown-stop-btn');
        const pickerEl = widgetEl.querySelector('.one-button-countdown-picker');
        const scale = Math.max(0.75, Math.min(1.6, Number(settings.fontScale) || 1));
        widgetEl.style.setProperty('--countdown-font-scale', scale.toFixed(2));

        if (titleEl instanceof HTMLElement) {
          titleEl.textContent = String(settings.title || 'Timer');
        }

        if (pickerEl instanceof HTMLElement) {
          const running = settings.running === true;
          pickerEl.querySelectorAll('.one-button-countdown-step-btn').forEach((btn) => {
            if (btn instanceof HTMLButtonElement) btn.disabled = running || this.isEditMode;
          });
        }

        this.renderCountdownWidget(widgetEl, settings);
        this.syncCountdownTicker(widgetEl, settings);
        this.syncCountdownRingTicker(widgetEl, settings);

        if (resetBtn instanceof HTMLButtonElement) {
          const remainingMs = this.getCountdownRemainingMs(settings);
          resetBtn.disabled = remainingMs <= 0 && settings.running !== true;
        }
        if (startBtn instanceof HTMLButtonElement && settings.running !== true) {
          const remainingMs = this.getCountdownRemainingMs(settings);
          const durationMs = Math.max(0, Number(settings.durationMs) || 0);
          startBtn.disabled = settings.ringing === true || (remainingMs <= 0 && durationMs <= 0);
        }
        if (stopBtn instanceof HTMLButtonElement) {
          stopBtn.disabled = settings.ringing !== true;
        }

        this.applyWidgetAppearance(widgetEl, settings);
        return;
      }

      if (widgetType === 'alarm') {
        const scale = Math.max(0.75, Math.min(1.6, Number(settings.fontScale) || 1));
        widgetEl.style.setProperty('--alarm-font-scale', scale.toFixed(2));
        this.renderAlarmWidget(widgetEl, settings);
        this.syncAlarmTicker(widgetEl, settings);
        this.syncAlarmRingTicker(widgetEl, settings);
        this.applyWidgetAppearance(widgetEl, settings);
        return;
      }

      if (widgetType === 'calculator') {
        const titleEl = widgetEl.querySelector('.one-button-calculator-title');
        const scale = Math.max(0.75, Math.min(1.6, Number(settings.fontScale) || 1));
        widgetEl.style.setProperty('--calculator-font-scale', scale.toFixed(2));

        if (titleEl instanceof HTMLElement) {
          titleEl.textContent = String(settings.title || 'Calculator');
        }

        this.renderCalculatorWidget(widgetEl, settings);
        this.applyWidgetAppearance(widgetEl, settings);
        return;
      }

      if (widgetType === 'weather') {
        const scale = Math.max(0.7, Math.min(1.6, Number(settings.fontScale) || 1));
        const viewRaw = String(settings.view || 'summary').trim().toLowerCase();
        const view = ['summary', 'hourly', 'forecast'].includes(viewRaw)
          ? viewRaw
          : 'summary';
        widgetEl.style.setProperty('--weather-user-scale', scale.toFixed(2));
        const infoEl = widgetEl.querySelector('.weather-info, #weather-info');
        if (infoEl instanceof HTMLElement) {
          infoEl.style.color = settings.textColor ? String(settings.textColor) : '';
        }
        widgetEl.classList.toggle('weather-view-hourly', view === 'hourly');
        widgetEl.classList.toggle('weather-view-forecast', view === 'forecast');
        widgetEl.classList.toggle('weather-view-summary', view === 'summary');
        widgetEl.dataset.weatherView = view;
        widgetEl.classList.toggle('weather-fixed-detail', settings.autoDetailBySize === false);
        widgetEl.dataset.weatherDetailLevel = ['compact', 'normal', 'detailed'].includes(String(settings.detailLevel || 'normal'))
          ? String(settings.detailLevel)
          : 'normal';
        this.applyWidgetAppearance(widgetEl, settings);
        return;
      }

      if (widgetType === 'calendar') {
        const scale = Math.max(0.8, Math.min(1.35, Number(settings.fontScale) || 1));
        widgetEl.style.setProperty('--calendar-user-scale', scale.toFixed(2));
        if (settings.accentColor) {
          widgetEl.style.setProperty('--calendar-user-accent', String(settings.accentColor));
        } else {
          widgetEl.style.removeProperty('--calendar-user-accent');
        }

        const searchContainer = widgetEl.querySelector('.calendar-search-container, #calendar-search-container');
        const searchToggleBtn = widgetEl.querySelector('.calendar-search-toggle, #calendar-search-toggle');
        const isPrimaryCalendar = widgetId === ONE_BUTTON_CALENDAR_WIDGET_ID;
        if (searchContainer instanceof HTMLElement) {
          if (!isPrimaryCalendar || settings.showSearch === false) {
            searchContainer.style.display = 'none';
          }
        }
        if (searchToggleBtn instanceof HTMLElement) {
          searchToggleBtn.style.display = (!isPrimaryCalendar || settings.showSearch === false) ? 'none' : '';
        }
        this.applyWidgetAppearance(widgetEl, settings);
      }
    },

    applyLayoutToWidget(widgetEl, layout) {
      if (!widgetEl || !layout) return;
      widgetEl.style.width = `${this.unitsToPixels(layout.w)}px`;
      widgetEl.style.height = `${this.unitsToPixels(layout.h)}px`;
      widgetEl.style.left = `${layout.x}px`;
      widgetEl.style.top = `${layout.y}px`;
      widgetEl.dataset.size = `${layout.w}x${layout.h}`;
      this.applySpecialWidgetScale(widgetEl, layout);
      this.applyIconScale(widgetEl, layout);
      this.applyWidgetSettings(widgetEl);
      if (this.isWeatherWidget(widgetEl) && weatherDataCache) {
        renderWeatherSummaryForWidget(widgetEl);
      }
    },

    bindWidgetEvents(widgetEl) {
      if (!widgetEl || widgetEl.dataset.widgetBound === 'true') return;
      widgetEl.dataset.widgetBound = 'true';

      widgetEl.addEventListener('click', (event) => {
        if (!this.deleteMode) return;
        event.preventDefault();
        event.stopPropagation();
        const widgetId = String(widgetEl?.dataset?.id || '').trim();
        const widgetType = this.inferWidgetType(widgetEl);
        if (!widgetId || !widgetType) return;
        if (!this.canDeleteWidget(widgetId, widgetType)) return;
        this.deleteWidget(widgetId, widgetType);
      }, { capture: true });

      widgetEl.addEventListener('click', (event) => {
        const interactiveTarget = event.target instanceof Element
          ? event.target.closest('a, button, input, textarea, select, summary')
          : null;
        // App shortcuts are anchors themselves. In edit mode the tile must be
        // allowed to consume the click (and suppress navigation) after a drag,
        // while controls or links nested inside other widgets remain usable.
        if (interactiveTarget && interactiveTarget !== widgetEl) return;
        if (this.isEditMode || this.draggedDuringGesture) {
          event.preventDefault();
          event.stopPropagation();
        }
      });

      widgetEl.addEventListener('pointerdown', (event) => {
        if (this.deleteMode) return;
        if (!this.isEditMode || this.interaction) return;
        if (event.pointerType === 'mouse' && event.button !== 0) return;
        const interactiveTarget = event.target instanceof Element
          ? event.target.closest('a, button, input, textarea, select, summary, [contenteditable="true"]')
          : null;
        // A shortcut widget is an anchor at its root, so excluding every
        // pointer event inside an anchor made original shortcuts impossible to
        // drag. Only exclude interactive descendants, not the widget itself.
        if (interactiveTarget && interactiveTarget !== widgetEl) return;
        if (event.target instanceof Element && event.target.closest('.single-resize-handle')) return;
        if (event.target instanceof Element && event.target.closest('.single-settings-handle')) return;
        // Allow scrolling inside weather list views while in edit mode.
        if (event.target instanceof Element && event.target.closest('.weather-hourly-scroll, .weather-forecast-scroll')) return;
        this.startInteraction(event, widgetEl, 'move');
      });

      const resizeHandle = widgetEl.querySelector('.single-resize-handle');
      if (resizeHandle && resizeHandle.dataset.resizeBound !== 'true') {
        resizeHandle.dataset.resizeBound = 'true';
        resizeHandle.addEventListener('click', (event) => {
          if (this.isEditMode) {
            event.preventDefault();
            event.stopPropagation();
          }
        });
        resizeHandle.addEventListener('pointerdown', (event) => {
          if (this.deleteMode) return;
          if (!this.isEditMode || this.interaction) return;
          if (event.pointerType === 'mouse' && event.button !== 0) return;
          this.startInteraction(event, widgetEl, 'resize');
          event.stopPropagation();
        });
      }

      const settingsHandle = widgetEl.querySelector('.single-settings-handle');
      if (settingsHandle && settingsHandle.dataset.settingsBound !== 'true') {
        settingsHandle.dataset.settingsBound = 'true';
        settingsHandle.addEventListener('click', (event) => {
          event.preventDefault();
          event.stopPropagation();
          if (!this.isEditMode) return;
          this.openWidgetSettingsPanel(widgetEl);
        });
        settingsHandle.addEventListener('pointerdown', (event) => {
          if (this.deleteMode) return;
          if (this.isEditMode) {
            event.stopPropagation();
          }
        });
      }
    },

    syncWidgetLayouts(options = {}) {
      const persistLayout = options?.persistLayout !== false;
      const usesClassicResponsivePreset = localStorage.getItem('dashboard_classic_responsive_layout') === '1';
      let rect = this.getContainerRect();
      const widgets = this.getWidgets();
      if (!rect || widgets.length === 0) {
        this.syncToggleLabel();
        return;
      }

      const compactResponsiveLayouts = usesClassicResponsivePreset
        ? null
        : this.buildCompactResponsiveLayout(rect, widgets);
      const usesManagedResponsiveLayout = usesClassicResponsivePreset || !!compactResponsiveLayouts;

      // Grow the canvas before clamping positions. Otherwise the last mobile
      // widgets are pushed upward into shortcuts by the previous canvas height.
      const plannedBottom = Object.values(compactResponsiveLayouts || this.layoutById).reduce((bottom, layout) => {
        const edge = Number(layout?.y) + this.unitsToPixels(layout?.h);
        return Number.isFinite(edge) ? Math.max(bottom, edge) : bottom;
      }, rect.height);
      rect = { width: rect.width, height: Math.max(rect.height, plannedBottom + 40) };

      const placedLayouts = {};
      let hasChanges = false;
      const seen = new Set();
      const nextLayouts = persistLayout ? { ...this.layoutById } : null;

      widgets.forEach((widgetEl) => {
        const id = String(widgetEl.dataset.id || '').trim();
        if (!id) return;
        seen.add(id);

        const type = this.inferWidgetType(widgetEl);
        if (type) {
          widgetEl.dataset.canDelete = this.canDeleteWidget(id, type) ? 'true' : 'false';
        }

        const fallback = this.getDefaultLayout(widgetEl, id, rect, placedLayouts);
        let layout = compactResponsiveLayouts?.[id] || this.layoutById[id] || fallback;
        layout = this.sanitizeLayout(layout, rect);
        layout = this.enforceWidgetMinimumSize(widgetEl, layout, rect);

        // The responsive classic preset is already pixel-spaced as a complete
        // composition. Running the freeform collision resolver over it can
        // incorrectly send the compact weather pill beneath the app grid.
        const hadCollision = !usesManagedResponsiveLayout && this.hasCollision(id, layout, placedLayouts);
        if (hadCollision) {
          const resolved = this.resolveCollision(id, layout, rect, placedLayouts) || fallback;
          layout = resolved;
          if (persistLayout) {
            hasChanges = true;
            if (nextLayouts) nextLayouts[id] = layout;
          }
        }

        layout = this.enforceWidgetMinimumSize(widgetEl, layout, rect);

        if (persistLayout && !this.layoutById[id]) {
          // New widgets are auto-placed on the nearest free slot.
          hasChanges = true;
          if (nextLayouts) nextLayouts[id] = layout;
        }

        placedLayouts[id] = layout;
        this.applyLayoutToWidget(widgetEl, layout);
        this.bindWidgetEvents(widgetEl);
      });

      if (persistLayout && nextLayouts) {
        Object.keys(nextLayouts).forEach((existingId) => {
          if (!seen.has(existingId)) {
            delete nextLayouts[existingId];
            hasChanges = true;
          }
        });

        this.layoutById = nextLayouts;
        if (hasChanges) this.saveLayout();
      }
      const appBottom = Object.entries(placedLayouts).reduce((maxBottom, [id, layout]) => {
        const isApp = APPS.some((app) => String(app?.id || '').trim() === id);
        if (!isApp) return maxBottom;
        return Math.max(maxBottom, Number(layout.y) + this.unitsToPixels(layout.h));
      }, 0);
      const contentBottom = Object.values(placedLayouts).reduce(
        (maxBottom, layout) => Math.max(maxBottom, Number(layout.y) + this.unitsToPixels(layout.h)),
        0
      );
      const infoTop = Math.max(493, appBottom + 75);
      const infoSection = document.getElementById('info-section');
      const infoHeight = infoSection instanceof HTMLElement && !infoSection.hidden
        ? infoSection.offsetHeight + 40
        : 0;
      const viewportHeight = Math.max(
        Number(window.innerHeight) || 0,
        Number(document.documentElement.clientHeight) || 0
      );
      const canvasHeight = Math.max(viewportHeight, contentBottom + 40, infoTop + infoHeight);
      document.documentElement.style.setProperty('--unified-info-top', `${infoTop}px`);
      document.documentElement.style.setProperty('--dashboard-canvas-height', `${Math.ceil(canvasHeight)}px`);
      this.syncToggleLabel();
    },

    refresh(options = {}) {
      if (!ONE_BUTTON_MODE) return;
      requestAnimationFrame(() => {
        this.ensureSearchWidget();
        if (localStorage.getItem('dashboard_classic_responsive_layout') === '1') {
          this.applyClassicResponsiveLayout({ persist: false });
          this.ensureTimeWidget(ONE_BUTTON_TIME_WIDGET_ID);
          this.ensureWeatherWidget(ONE_BUTTON_WEATHER_WIDGET_ID);
        }
        this.syncWidgetLayouts(options);
      });
    },

    openAddWidgetPanel() {
      if (!widgetPickerModal) return;
      if (this.deleteMode) this.setDeleteMode(false);
      settingsPanel?.classList.remove('open');
      this.closeWidgetSettingsPanel();
      if (widgetPickerSearchInput) widgetPickerSearchInput.value = '';
      this.renderWidgetPickerOptions('');
      widgetPickerModal.classList.add('open');
      widgetPickerModal.setAttribute('aria-hidden', 'false');
      if (widgetPickerSearchInput) {
        widgetPickerSearchInput.focus();
        widgetPickerSearchInput.select();
        return;
      }
      const firstOption = widgetPickerGrid?.querySelector('.widget-picker-item:not([disabled])');
      if (firstOption instanceof HTMLElement) {
        firstOption.focus();
      }
    },

    closeAddWidgetPanel() {
      if (!widgetPickerModal) return;
      widgetPickerModal.classList.remove('open');
      widgetPickerModal.setAttribute('aria-hidden', 'true');
    },

    startInteraction(event, widgetEl, type) {
      if (!widgetEl) return;
      const widgetId = String(widgetEl.dataset.id || '').trim();
      if (!widgetId) return;

      const rect = this.getContainerRect();
      if (!rect) return;

      const startLayout = this.sanitizeLayout(this.layoutById[widgetId] || { x: 0, y: 0, w: 1, h: 1 }, rect);
      this.interaction = {
        type,
        widgetId,
        widgetEl,
        pointerId: event.pointerId,
        startPointerX: event.clientX,
        startPointerY: event.clientY,
        startLayout,
        draftLayout: { ...startLayout },
      };

      this.draggedDuringGesture = false;
      widgetEl.classList.add(type === 'resize' ? 'is-resizing' : 'is-dragging');
      widgetEl.setPointerCapture?.(event.pointerId);

      this.moveHandler = this.handlePointerMove.bind(this);
      this.upHandler = this.endInteraction.bind(this);
      window.addEventListener('pointermove', this.moveHandler, { passive: false });
      window.addEventListener('pointerup', this.upHandler, { passive: true });
      window.addEventListener('pointercancel', this.upHandler, { passive: true });

      event.preventDefault();
    },

    handlePointerMove(event) {
      const active = this.interaction;
      if (!active) return;
      if (active.pointerId !== null && event.pointerId !== active.pointerId) return;

      const rect = this.getContainerRect();
      if (!rect) return;

      const dx = event.clientX - active.startPointerX;
      const dy = event.clientY - active.startPointerY;
      if (Math.abs(dx) > 3 || Math.abs(dy) > 3) this.draggedDuringGesture = true;

      let nextLayout = active.startLayout;
      if (active.type === 'resize') {
        const sizeStepUnits = this.snapScale > 0 ? this.snapScale : 0;
        const stridePx = this.snapStridePx;
        const stepPx = sizeStepUnits > 0 ? (stridePx * sizeStepUnits) : 0;
        const deltaW = stepPx > 0 ? (Math.round(dx / stepPx) * sizeStepUnits) : (dx / stridePx);
        const deltaH = stepPx > 0 ? (Math.round(dy / stepPx) * sizeStepUnits) : (dy / stridePx);
        nextLayout = this.sanitizeLayout(
          {
            x: active.startLayout.x,
            y: active.startLayout.y,
            w: active.startLayout.w + deltaW,
            h: active.startLayout.h + deltaH,
          },
          rect,
          { snapPosition: false, snapSize: true }
        );
      } else {
        nextLayout = this.sanitizeLayout(
          {
            x: active.startLayout.x + dx,
            y: active.startLayout.y + dy,
            w: active.startLayout.w,
            h: active.startLayout.h,
          },
          rect,
          { snapPosition: true }
        );
      }

      nextLayout = this.enforceWidgetMinimumSize(active.widgetEl, nextLayout, rect);
      active.draftLayout = nextLayout;
      this.applyLayoutToWidget(active.widgetEl, nextLayout);
      event.preventDefault();
    },

    endInteraction(event) {
      const active = this.interaction;
      if (!active) return;
      if (active.pointerId !== null && event.pointerId !== active.pointerId) return;

      const rect = this.getContainerRect();
      if (active.widgetEl) active.widgetEl.classList.remove('is-dragging', 'is-resizing');

      if (this.moveHandler) window.removeEventListener('pointermove', this.moveHandler);
      if (this.upHandler) {
        window.removeEventListener('pointerup', this.upHandler);
        window.removeEventListener('pointercancel', this.upHandler);
      }
      this.moveHandler = null;
      this.upHandler = null;

      const baseLayout = rect
        ? this.sanitizeLayout(active.draftLayout || active.startLayout, rect, {
          snapPosition: true,
          snapSize: active.type === 'resize',
        })
        : active.startLayout;
      const nextLayouts = { ...this.layoutById };
      let finalLayout = baseLayout;
      if (rect) {
        finalLayout = this.enforceWidgetMinimumSize(active.widgetEl, finalLayout, rect);
      }

      if (rect && this.hasCollision(active.widgetId, finalLayout, nextLayouts)) {
        const resolved = this.resolveCollision(active.widgetId, finalLayout, rect, nextLayouts);
        if (resolved) finalLayout = resolved;
      }

      nextLayouts[active.widgetId] = finalLayout;
      if (this.draggedDuringGesture) {
        localStorage.removeItem('dashboard_classic_responsive_layout');
      }
      this.layoutById = nextLayouts;
      this.interaction = null;
      this.refresh();
      this.saveLayout();

      setTimeout(() => {
        this.draggedDuringGesture = false;
      }, 0);
    },

    syncToggleLabel() {
      if (!this.toggleBtn) return;
      this.toggleBtn.textContent = this.isEditMode ? 'Done' : 'Edit';
      this.toggleBtn.setAttribute('aria-pressed', this.isEditMode ? 'true' : 'false');
      this.toggleBtn.classList.toggle('active', this.isEditMode);
      this.syncDeleteLabel();
      this.syncSettingsEditControls();
    },

    syncSettingsEditControls() {
      const settingsEditBtn = document.getElementById('settings-edit-mode-btn');
      if (!(settingsEditBtn instanceof HTMLButtonElement)) return;
      settingsEditBtn.innerHTML = this.isEditMode
        ? '<i class="uil uil-check"></i> Finish Editing'
        : '<i class="uil uil-edit"></i> Enter Edit Mode';
      settingsEditBtn.classList.toggle('active', this.isEditMode);
    },

    syncDeleteLabel() {
      if (!this.deleteBtn) return;
      this.deleteBtn.textContent = this.deleteMode ? 'Deleting' : 'Delete';
      this.deleteBtn.setAttribute('aria-pressed', this.deleteMode ? 'true' : 'false');
      this.deleteBtn.classList.toggle('active', this.deleteMode);
    },

    setDeleteMode(enabled) {
      if (!ONE_BUTTON_MODE) return;
      const willEnable = !!enabled;
      if (willEnable && !this.isEditMode) {
        this.setEditMode(true);
      }
      this.deleteMode = willEnable;
      document.body.classList.toggle('one-button-delete', this.deleteMode);
      this.syncDeleteLabel();
    },

    setEditMode(enabled) {
      this.isEditMode = !!enabled;
      if (this.isEditMode) {
        // The responsive preset is only a starting layout. Once someone edits
        // it, their saved positions must become authoritative immediately.
        localStorage.removeItem('dashboard_classic_responsive_layout');
      }
      document.body.classList.toggle('one-button-edit', this.isEditMode);
      if (!this.isEditMode) this.closeWidgetSettingsPanel();
      if (!this.isEditMode && this.deleteMode) this.setDeleteMode(false);

      if (!this.isEditMode && this.interaction) {
        if (this.moveHandler) window.removeEventListener('pointermove', this.moveHandler);
        if (this.upHandler) {
          window.removeEventListener('pointerup', this.upHandler);
          window.removeEventListener('pointercancel', this.upHandler);
        }
        this.moveHandler = null;
        this.upHandler = null;
        this.interaction.widgetEl?.classList.remove('is-dragging', 'is-resizing');
        this.interaction = null;
        this.draggedDuringGesture = false;
        this.refresh();
      }

      this.syncToggleLabel();
    },
  };

  // ------------------------------
  // CLOUD SYNC MANAGER (Google Drive)
  // ------------------------------
  const CloudManager = {
    tokenClient: null,
    accessToken: null,
    saveFileId: null,
    saveTimeout: null,
    isRestoring: false,
    statusEl: null,
    btnEl: null,
    userCardEl: null,
    syncBtnEl: null,
    uploadBtnEl: null,
    uploadProgressEl: null,
    tokenExpiryTimer: null,

    setUploadState(state = 'idle', message = '') {
      const button = this.uploadBtnEl;
      const progress = this.uploadProgressEl;
      if (!button || !progress) return;

      const icon = button.querySelector('i');
      const title = button.querySelector('strong');
      button.classList.toggle('is-busy', state === 'busy');
      button.classList.toggle('is-success', state === 'success');
      button.classList.toggle('is-error', state === 'error');
      button.disabled = state === 'busy';
      progress.dataset.state = state;
      progress.hidden = state === 'idle';
      progress.querySelector('.cloud-upload-progress-label').textContent = message;

      if (icon) icon.className = state === 'busy'
        ? 'uil uil-spinner-alt spinning'
        : state === 'success'
          ? 'uil uil-check-circle'
          : state === 'error'
            ? 'uil uil-exclamation-circle'
            : 'uil uil-cloud-upload';
      if (title) title.textContent = state === 'busy' ? 'Uploading…' : state === 'success' ? 'Uploaded' : 'Upload';
    },

    init() {
      // Always render the initial UI state for the cloud features.
      const storedUser = localStorage.getItem('google_user_info');
      if (storedUser) {
        try {
          const user = JSON.parse(storedUser);
          this.updateUI(true, user);
        } catch (e) {
          console.error('Error parsing stored user:', e);
          this.updateUI(false); // Fallback to signed-out state
        }
      } else {
        this.updateUI(false);
      }

      // If API keys are missing, we can't initialize the cloud sync functionality.
      if (!CONFIG.GOOGLE.CLIENT_ID || !CONFIG.GOOGLE.API_KEY) return;

      // Sanitize keys (remove accidental spaces)
      CONFIG.GOOGLE.CLIENT_ID = CONFIG.GOOGLE.CLIENT_ID.trim();
      CONFIG.GOOGLE.API_KEY = CONFIG.GOOGLE.API_KEY.trim();

      // Check for stored token
      const storedToken = localStorage.getItem('google_access_token');
      const storedExpiry = Number(localStorage.getItem('google_token_expiry'));
      if (storedToken && Number.isFinite(storedExpiry) && storedExpiry > Date.now() + 30_000) {
        this.accessToken = storedToken;
        this.scheduleAuthorizationExpiry(storedExpiry);
      } else if (storedToken) {
        localStorage.removeItem('google_access_token');
        localStorage.removeItem('google_token_expiry');
      }
      if (storedUser && !this.accessToken) {
        this.markAuthorizationExpired();
      }

      // Load Google Scripts dynamically
      const scriptApi = document.createElement('script');
      scriptApi.src = "https://apis.google.com/js/api.js";
      scriptApi.onload = () => gapi.load('client', async () => {
        await this.initGapiClient();
        if (this.accessToken) {
          gapi.client.setToken({ access_token: this.accessToken });
          await this.fetchUserInfo();
          localStorage.removeItem(LOCAL_META_KEYS.CLOUD_PUSH_ON_START);
          this.log('Connected — choose Upload or Sync');
        }
      });
      document.head.appendChild(scriptApi);

      const scriptGsi = document.createElement('script');
      scriptGsi.src = "https://accounts.google.com/gsi/client";
      scriptGsi.onload = this.initGsiClient.bind(this);
      document.head.appendChild(scriptGsi);
    },

    async initGapiClient() {
      try {
        await gapi.client.init({
          apiKey: CONFIG.GOOGLE.API_KEY,
          discoveryDocs: ['https://www.googleapis.com/discovery/v1/apis/drive/v3/rest', 'https://www.googleapis.com/discovery/v1/apis/calendar/v3/rest'],
        });
      } catch (e) {
        console.error('GAPI Init Error:', e);
      }
    },

    initGsiClient() {
      this.tokenClient = google.accounts.oauth2.initTokenClient({
        client_id: CONFIG.GOOGLE.CLIENT_ID,
        scope: 'https://www.googleapis.com/auth/drive.appdata https://www.googleapis.com/auth/userinfo.profile https://www.googleapis.com/auth/userinfo.email https://www.googleapis.com/auth/calendar.events.readonly',
        callback: (resp) => {
          if (resp.error) {
            console.error('Auth Error:', resp);
            return;
          }
          this.accessToken = resp.access_token;
          
          // Save persistence
          const expiry = Date.now() + (resp.expires_in * 1000);
          localStorage.setItem('google_access_token', resp.access_token);
          localStorage.setItem('google_token_expiry', expiry);
          this.scheduleAuthorizationExpiry(expiry);

          // Set token for gapi calls so syncFromCloud works
          if (window.gapi?.client) gapi.client.setToken(resp);
          this.fetchUserInfo().then(() => {
            localStorage.removeItem(LOCAL_META_KEYS.CLOUD_PUSH_ON_START);
            this.log('Connected — choose Upload or Sync');
          });
          CalendarManager.init(); // Refresh calendar with new token
        },
      });
    },

    handleAuthClick() {
      if (!CONFIG.GOOGLE.CLIENT_ID || !CONFIG.GOOGLE.API_KEY) {
        return alert("Google API Configuration missing. Please enter your CLIENT_ID and API_KEY in the script.js file.");
      }
      if (!this.tokenClient) {
        return alert("Google Services are still loading or failed to load. Check the browser console for errors.");
      }

      if (this.accessToken) {
        this.signOut();
      } else {
        // Reuse the known Google account and existing consent where possible.
        // Google still requires this request to originate from a user click.
        let hint = '';
        try {
          hint = JSON.parse(localStorage.getItem('google_user_info') || '{}')?.email || '';
        } catch (error) {
          hint = '';
        }
        this.tokenClient.requestAccessToken({ prompt: '', ...(hint ? { hint } : {}) });
      }
    },

    markAuthorizationExpired() {
      if (this.statusEl) {
        this.statusEl.textContent = 'Google access expired — reconnect to use Calendar and Drive';
        this.statusEl.style.color = '#ffcc80';
      }
      if (this.btnEl) {
        this.btnEl.innerHTML = '<img src="https://upload.wikimedia.org/wikipedia/commons/c/c1/Google_%22G%22_logo.svg" width="18" height="18"> Reconnect Google';
        this.btnEl.style.background = '#fff';
        this.btnEl.style.color = '#1f1f1f';
        this.btnEl.style.border = 'none';
      }
    },

    scheduleAuthorizationExpiry(expiry) {
      window.clearTimeout(this.tokenExpiryTimer);
      const delay = Math.max(0, Number(expiry) - Date.now() - 30_000);
      this.tokenExpiryTimer = window.setTimeout(() => {
        this.accessToken = null;
        localStorage.removeItem('google_access_token');
        localStorage.removeItem('google_token_expiry');
        if (window.gapi?.client) gapi.client.setToken(null);
        this.markAuthorizationExpired();
        CalendarManager.renderError('Google access expired. Select Reconnect Google to continue.');
      }, Math.min(delay, 2_147_000_000));
    },

    signOut() {
      window.clearTimeout(this.tokenExpiryTimer);
      if (this.accessToken) {
        try { google.accounts.oauth2.revoke(this.accessToken); } catch(e) {}
      }
      if (window.gapi?.client) gapi.client.setToken(null);
      this.accessToken = null;
      this.saveFileId = null;
      
      localStorage.removeItem('google_access_token');
      localStorage.removeItem('google_token_expiry');
      localStorage.removeItem('google_user_info');
      
      this.updateUI(false);
      CalendarManager.renderError("Please sign in to view your calendar.");
    },

    async fetchUserInfo() {
      try {
        const res = await fetch('https://www.googleapis.com/oauth2/v3/userinfo', {
          headers: { 'Authorization': `Bearer ${this.accessToken}` }
        });
        if (!res.ok) throw new Error('Token invalid');
        const data = await res.json();
        localStorage.setItem('google_user_info', JSON.stringify(data));
        this.updateUI(true, data);
      } catch (e) {
        console.error('User Info Error:', e);
        if (!localStorage.getItem('google_user_info')) {
          this.signOut();
        }
      }
    },

    log(msg, isError = false) {
      if (this.statusEl) {
        this.statusEl.textContent = msg;
        this.statusEl.style.color = isError ? '#ff8a80' : (msg.includes('Success') || msg.includes('Saved') || msg.includes('Synced') ? '#81c784' : 'rgba(255,255,255,0.7)');
        this.statusEl.style.opacity = '1';
      }
    },

    updateUI(isSignedIn, user = null) {
      // Update Status Text
      if (this.statusEl) {
         this.statusEl.textContent = isSignedIn ? 'Account connected' : 'Sync settings across devices';
         this.statusEl.style.color = isSignedIn ? '#81c784' : '';
         this.statusEl.style.opacity = isSignedIn ? '1' : '0.6';
      }

      // Update User Card in Settings
      if (this.userCardEl) {
        if (isSignedIn && user) {
            this.userCardEl.style.display = 'flex';
            this.userCardEl.innerHTML = `
                <img src="${escapeHtml(user.picture)}" alt="" referrerpolicy="no-referrer" style="width: 38px; height: 38px; border-radius: 50%; border: 2px solid rgba(255,255,255,0.1);">
                <div style="overflow: hidden; display: flex; flex-direction: column; justify-content: center;">
                    <div style="font-weight: 600; font-size: 0.95rem; color: #fff;">${escapeHtml(user.name)}</div>
                    <div style="font-size: 0.8rem; opacity: 0.6;">${escapeHtml(user.email)}</div>
                </div>
            `;
        } else {
            this.userCardEl.style.display = 'none';
        }
      }

      // Toggle Sync Button & Detailed Status
      if (this.syncBtnEl) {
        this.syncBtnEl.style.display = isSignedIn ? 'flex' : 'none';
      }
      if (this.uploadBtnEl) {
        this.uploadBtnEl.style.display = isSignedIn ? 'flex' : 'none';
      }

      if (this.btnEl) {
        if (isSignedIn) {
          this.btnEl.innerHTML = '<i class="uil uil-signout"></i> Sign Out';
          this.btnEl.style.background = 'rgba(255, 59, 48, 0.1)';
          this.btnEl.style.color = '#ff453a';
          this.btnEl.style.border = '1px solid rgba(255, 59, 48, 0.2)';
        } else {
          this.btnEl.innerHTML = '<img src="https://upload.wikimedia.org/wikipedia/commons/c/c1/Google_%22G%22_logo.svg" width="18" height="18"> Sign in with Google';
          this.btnEl.style.background = '#fff';
          this.btnEl.style.color = '#1f1f1f';
          this.btnEl.style.border = 'none';
        }
      }
      
      // Main Page Profile Pic
      this.renderProfilePic(isSignedIn, user);
    },

    renderProfilePic(isSignedIn, user) {
        let picContainer = document.getElementById('user-profile-pic');

        if (!picContainer) {
            picContainer = document.createElement('div');
            picContainer.id = 'user-profile-pic';
            picContainer.style.cssText = 'position: fixed; top: 20px; left: 20px; z-index: 1000; display: flex; align-items: center; gap: 10px; background: rgba(0,0,0,0.3); backdrop-filter: blur(10px); padding: 5px 15px 5px 5px; border-radius: 30px; border: 1px solid rgba(255,255,255,0.1); transition: all 0.3s; cursor: pointer;';
            document.body.appendChild(picContainer);
            
            picContainer.addEventListener('mouseenter', () => picContainer.style.background = 'rgba(0,0,0,0.5)');
            picContainer.addEventListener('mouseleave', () => picContainer.style.background = 'rgba(0,0,0,0.3)');
            
            picContainer.addEventListener('click', () => {
                if (!this.accessToken) {
                    this.handleAuthClick();
                } else {
                    if (settingsPanel) {
                        settingsPanel.classList.add('open');
                        const content = settingsPanel.querySelector('.settings-panel-content');
                        if (content) content.scrollTop = content.scrollHeight;
                    }
                }
            });
        }
        
        if (isSignedIn && user) {
            picContainer.innerHTML = `
                <img src="${escapeHtml(user.picture)}" alt="" referrerpolicy="no-referrer" style="width: 32px; height: 32px; border-radius: 50%; border: 2px solid rgba(255,255,255,0.2);">
                <span style="font-size: 0.9rem; font-weight: 500; color: rgba(255,255,255,0.9);">${escapeHtml(user.name)}</span>
            `;
        } else {
            picContainer.innerHTML = `
                <div style="width: 32px; height: 32px; border-radius: 50%; border: 2px solid rgba(255,255,255,0.2); background: rgba(255,255,255,0.1); display: flex; align-items: center; justify-content: center;">
                    <i class="uil uil-user" style="font-size: 1.2rem; color: #fff;"></i>
                </div>
                <span style="font-size: 0.9rem; font-weight: 500; color: rgba(255,255,255,0.9);">Guest</span>
            `;
        }
    },

    scheduleSave() {
      if (!this.accessToken || this.isRestoring) return;
      clearTimeout(this.saveTimeout);
      this.log('Local changes ready to upload');
    },

    async uploadNow() {
      if (!this.accessToken) return alert('Sign in with Google first.');
      if (!confirm('Upload this browser\'s dashboard to Google Drive?\n\nThis replaces the dashboard currently stored in the cloud.')) return;
      this.setUploadState('busy', 'Preparing your dashboard…');
      const uploaded = await this.saveToCloud();
      this.setUploadState(uploaded ? 'success' : 'error', uploaded ? 'Upload complete' : 'Upload failed — try again');
      if (uploaded) window.setTimeout(() => this.setUploadState('idle'), 3500);
    },

    async downloadNow() {
      if (!this.accessToken) return alert('Sign in with Google first.');
      if (!confirm('Download the dashboard from Google Drive?\n\nThis replaces the dashboard currently saved in this browser. Export a backup first if needed.')) return;
      await this.syncFromCloud({ force: true });
    },

    async saveToCloud() {
      try {
        this.setUploadState('busy', 'Connecting to Google Drive…');
        if (!this.saveFileId) {
          const query = new URLSearchParams({
            q: "name = 'dashboard_save.json' and 'appDataFolder' in parents",
            spaces: 'appDataFolder',
            fields: 'files(id,name)',
          });
          const lookupController = new AbortController();
          const lookupTimeout = window.setTimeout(() => lookupController.abort(), 12_000);
          let lookupResponse;
          try {
            lookupResponse = await fetch(`https://www.googleapis.com/drive/v3/files?${query}`, {
              headers: { Authorization: `Bearer ${this.accessToken}` },
              signal: lookupController.signal,
            });
          } finally {
            window.clearTimeout(lookupTimeout);
          }
          const lookupResult = await lookupResponse.json();
          if (!lookupResponse.ok) throw { result: lookupResult };
          const existingFiles = lookupResult.files;
          if (Array.isArray(existingFiles) && existingFiles.length > 0) {
            this.saveFileId = existingFiles[0].id;
          }
        }
        const timestamp = Date.now();
        localStorage.setItem(LOCAL_META_KEYS.LAST_MODIFIED, String(timestamp));
        const globalSettings = loadStoredSettings(STORAGE_KEYS.GLOBAL_SETTINGS);
        const classicSettings = loadStoredSettings(STORAGE_KEYS.MODE_SETTINGS.classic);
        const widgetsSettings = loadStoredSettings(STORAGE_KEYS.MODE_SETTINGS.widgets);
        const classicApps = safeParseJson(localStorage.getItem(STORAGE_KEYS.MODE_APPS.classic) || 'null', []);
        const classicSites = safeParseJson(localStorage.getItem(STORAGE_KEYS.MODE_SITES.classic) || 'null', []);
        const widgetsApps = safeParseJson(localStorage.getItem(STORAGE_KEYS.MODE_APPS.widgets) || 'null', []);
        const widgetsSites = safeParseJson(localStorage.getItem(STORAGE_KEYS.MODE_SITES.widgets) || 'null', []);
        const widgetSettings = safeParseJson(localStorage.getItem(ONE_BUTTON_WIDGET_SETTINGS_KEY) || 'null', {});
        const widgetLayout = safeParseJson(localStorage.getItem(ONE_BUTTON_LAYOUT_KEY) || 'null', {});
        const designs = loadDashboardDesigns();

        const data = {
          version: 2,
          globalSettings,
          modes: {
            classic: {
              settings: classicSettings,
              apps: classicApps,
              sites: classicSites,
            },
            widgets: {
              settings: widgetsSettings,
              apps: widgetsApps,
              sites: widgetsSites,
              widgetSettings,
              widgetLayout,
              responsiveLayout: localStorage.getItem('dashboard_classic_responsive_layout') === '1',
            },
          },
          chatHistory: safeParseJson(localStorage.getItem('dashboard_chat_histories'), []),
          designs,
          timestamp,
        };
        
        const fileContent = JSON.stringify(data);
        const file = new Blob([fileContent], {type: 'application/json'});
        const metadata = {
          name: 'dashboard_save.json',
          mimeType: 'application/json'
        };

        if (!this.saveFileId) {
          metadata.parents = ['appDataFolder'];
        }

        const form = new FormData();
        form.append('metadata', new Blob([JSON.stringify(metadata)], {type: 'application/json'}));
        form.append('file', file);

        const method = this.saveFileId ? 'PATCH' : 'POST';
        const url = `https://www.googleapis.com/upload/drive/v3/files/${this.saveFileId || ''}?uploadType=multipart`;
        this.setUploadState('busy', 'Uploading dashboard…');

        const controller = new AbortController();
        const uploadTimeout = window.setTimeout(() => controller.abort(), 30_000);

        let response;
        try {
          response = await fetch(url, {
            method: method,
            headers: new Headers({ 'Authorization': 'Bearer ' + this.accessToken }),
            body: form,
            signal: controller.signal,
          });
        } finally {
          window.clearTimeout(uploadTimeout);
        }

        const val = await response.json();
        if (!response.ok) throw { result: val };

        if (!this.saveFileId && val.id) this.saveFileId = val.id;
        this.log('Upload complete');
        return true;
      } catch (e) {
        console.error('Cloud Save Error:', e);
        let msg = 'Save Failed';
        if (e.result && e.result.error) {
           msg = e.result.error.message || ('Error ' + e.result.error.code);
        }
        this.log(msg, true);
        return false;
      }
    },

    async syncFromCloud(options = {}) {
      this.log('Checking Cloud...');
      const force = !!options.force;
      
      if (this.syncBtnEl) {
        const icon = this.syncBtnEl.querySelector('i');
        if (icon) icon.classList.add('spinning');
      }
      
      try {
        if (!window.gapi?.client?.drive) await this.initGapiClient();
        if (!window.gapi?.client?.drive) throw new Error('Google Drive is unavailable. Please try again when Google services have loaded.');
        const response = await gapi.client.drive.files.list({
          q: "name = 'dashboard_save.json' and 'appDataFolder' in parents",
          spaces: 'appDataFolder',
          fields: 'files(id, name)'
        });
        const files = response.result.files;
        if (files && files.length > 0) {
          this.saveFileId = files[0].id;
          const fileRes = await gapi.client.drive.files.get({ fileId: this.saveFileId, alt: 'media' });
          this.isRestoring = true;
          
          let data = fileRes.result;
          // Handle case where result is a string (sometimes happens with alt=media)
          if (typeof data === 'string') { try { data = JSON.parse(data); } catch(e){} }

          const remoteTsRaw = data && typeof data === 'object' ? data.timestamp : null;
          const remoteTs = Number(remoteTsRaw);
          const localTs = Number(localStorage.getItem(LOCAL_META_KEYS.LAST_MODIFIED) || 0);
          const remoteHasTs = Number.isFinite(remoteTs) && remoteTs > 0;
          const localHasTs = Number.isFinite(localTs) && localTs > 0;

          if (!force && remoteHasTs && localHasTs && localTs > remoteTs) {
            this.isRestoring = false;
            this.log('Local changes are newer; skipped cloud overwrite');
            return;
          }

          applySettingsData(data);
          this.isRestoring = false;
          this.log(force ? 'Synced (forced)' : 'Synced successfully');
        } else {
          this.log('No cloud save found');
        }
      } catch (e) {
        console.error('Cloud Load Error:', e);
        let msg = e.message || 'Sync Error';
        if (e.result && e.result.error) {
            msg = e.result.error.message || ('Error ' + e.result.error.code);
        }
        this.log(msg, true);
      } finally {
        this.isRestoring = false;
        if (this.syncBtnEl) {
            const icon = this.syncBtnEl.querySelector('i');
            if (icon) icon.classList.remove('spinning');
        }
      }
    }
  };

  // ------------------------------
  // CLOCK & DATE
  // ------------------------------
  function formatTimeForDisplay(dateObj, format = '12', showSeconds = true) {
    const hour24 = dateObj.getHours();
    const min = dateObj.getMinutes().toString().padStart(2, '0');
    const sec = dateObj.getSeconds().toString().padStart(2, '0');
    if (format === '24') {
      return showSeconds
        ? `${hour24.toString().padStart(2, '0')}:${min}:${sec}`
        : `${hour24.toString().padStart(2, '0')}:${min}`;
    }
    const ampm = hour24 >= 12 ? 'PM' : 'AM';
    const hour12 = hour24 % 12 || 12;
    return showSeconds ? `${hour12}:${min}:${sec} ${ampm}` : `${hour12}:${min} ${ampm}`;
  }

  function formatDateForDisplay(dateObj, mode = 'long') {
    const longDateOptions = { weekday: "long", year: "numeric", month: "long", day: "numeric" };
    const shortDateOptions = { day: "2-digit", month: "short", year: "numeric" };
    const numericDateOptions = { day: "2-digit", month: "2-digit", year: "numeric" };
    if (mode === 'short') return dateObj.toLocaleDateString("en-GB", shortDateOptions);
    if (mode === 'numeric') return dateObj.toLocaleDateString("en-GB", numericDateOptions);
    return dateObj.toLocaleDateString("en-GB", longDateOptions);
  }

  function updateAnalogClockWidgets(dateObj) {
    document.querySelectorAll('#apps .one-button-analog-clock-widget[data-id]').forEach((widgetEl) => {
      const widgetId = String(widgetEl.dataset.id || '').trim();
      const settings = OneButtonEditor.getWidgetSettings(widgetId, 'analog');
      const hours = dateObj.getHours() % 12;
      const minutes = dateObj.getMinutes();
      const seconds = dateObj.getSeconds();
      const hourRotation = (hours + (minutes / 60)) * 30;
      const minuteRotation = (minutes + (seconds / 60)) * 6;
      const secondRotation = seconds * 6;

      widgetEl.style.setProperty('--analog-hour-rotation', `${hourRotation}deg`);
      widgetEl.style.setProperty('--analog-minute-rotation', `${minuteRotation}deg`);
      widgetEl.style.setProperty('--analog-second-rotation', `${secondRotation}deg`);

      const secondHand = widgetEl.querySelector('.analog-second-hand');
      if (secondHand instanceof HTMLElement) {
        secondHand.style.display = settings.showSeconds === false ? 'none' : '';
      }
    });
  }

  function updateTime() {
    const dateObj = new Date();
    const headerTimeEl = document.getElementById("header-time");
    const headerDateEl = document.getElementById("header-date");
    const headerFormat = currentSettings.timeFormat === '24' ? '24' : '12';

    if (headerTimeEl) headerTimeEl.textContent = formatTimeForDisplay(dateObj, headerFormat, true);
    if (headerDateEl) headerDateEl.textContent = formatDateForDisplay(dateObj, 'long');

    document.querySelectorAll('#apps .one-button-time-widget[data-id]').forEach((widgetEl) => {
      const widgetId = String(widgetEl.dataset.id || '').trim();
      const valueEl = widgetEl.querySelector('.one-button-time-value');
      if (!(valueEl instanceof HTMLElement)) return;
      const settings = OneButtonEditor.getWidgetSettings(widgetId, 'time');
      const timeFormat = settings.timeFormat === '12' || settings.timeFormat === '24'
        ? settings.timeFormat
        : headerFormat;
      const showSeconds = settings.showSeconds !== false;
      valueEl.textContent = formatTimeForDisplay(dateObj, timeFormat, showSeconds);

      const dateEl = widgetEl.querySelector('.one-button-time-date');
      if (dateEl instanceof HTMLElement) {
        if (settings.showDate === true) {
          const mode = ['long', 'short', 'numeric'].includes(String(settings.dateFormat || 'long'))
            ? String(settings.dateFormat || 'long')
            : 'long';
          dateEl.textContent = formatDateForDisplay(dateObj, mode);
          dateEl.style.display = '';
        } else {
          dateEl.style.display = 'none';
        }
      }
    });

    document.querySelectorAll('#apps .one-button-date-widget[data-id]').forEach((widgetEl) => {
      const widgetId = String(widgetEl.dataset.id || '').trim();
      const valueEl = widgetEl.querySelector('.one-button-date-value');
      if (!(valueEl instanceof HTMLElement)) return;
      const settings = OneButtonEditor.getWidgetSettings(widgetId, 'date');
      valueEl.textContent = formatDateForDisplay(dateObj, settings.dateFormat || 'long');
    });

    updateAnalogClockWidgets(dateObj);

    if (timeUpdateTimer) clearTimeout(timeUpdateTimer);
    timeUpdateTimer = setTimeout(updateTime, 1000);
  }

  // ------------------------------
  // SEARCH WITH AUTOCOMPLETE & KEYBOARD NAV
  // ------------------------------
  const performSearch = (query, sourceInput = null) => {
    if (!query) return;

    // Check if the query is a URL (starts with http/https) or a domain-like string (contains '.' and no spaces)
    const isUrlLike = query.startsWith('http://') || query.startsWith('https://') || (query.includes('.') && !query.includes(' '));

    if (isUrlLike) {
      // If it's a URL-like string but doesn't have a protocol, add https://
      const fullUrl = (query.startsWith('http://') || query.startsWith('https://')) ? query : `https://${query}`;
      window.open(fullUrl, "_blank");
    } else {
      // Otherwise, treat it as a search term
      const meta = getSearchEngineMeta(currentSettings.searchEngine);
      window.open(meta.searchUrl(query), "_blank");
    }
    if (sourceInput instanceof HTMLInputElement) {
      sourceInput.value = '';
    } else if (searchInput) {
      searchInput.value = '';
    }
  };

  const fetchSuggestions = (query) => {
    if (!query) {
      resultsContainer.style.display = 'none';
      return Promise.resolve([]);
    }

    return new Promise((resolve) => {
      // JSONP workaround for CORS to allow running from file://
      const callbackName = 'google_suggest_' + Math.random().toString(36).slice(2);
      
      const finish = (suggestions) => {
        clearTimeout(timeout);
        delete window[callbackName];
        document.getElementById(callbackName)?.remove();
        resolve(Array.isArray(suggestions) ? suggestions.filter((item) => typeof item === 'string') : []);
      };
      const timeout = setTimeout(() => finish([]), 5000);
      window[callbackName] = (data) => finish(data?.[1]);

      const script = document.createElement('script');
      script.src = `https://suggestqueries.google.com/complete/search?client=firefox&q=${encodeURIComponent(query)}&callback=${callbackName}`;
      script.id = callbackName;
      script.onerror = () => finish([]);
      document.body.appendChild(script);
    });
  };

  const displaySuggestions = (suggestions) => {
    suggestionIndex = -1;
    resultsContainer.replaceChildren();
    if (suggestions.length === 0) {
      resultsContainer.style.display = 'none';
      return;
    }

    resultsContainer.innerHTML = '';
    suggestions.slice(0, 5).forEach((suggestion, index) => { // Show max 5 suggestions
      const item = document.createElement('div');
      item.className = 'autocomplete-item';
      item.textContent = suggestion;
      item.addEventListener('click', () => {
        suggestionIndex = index;
        searchInput.value = suggestion;
        performSearch(suggestion);
        resultsContainer.style.display = 'none';
      });
      item.addEventListener('mouseenter', () => {
        suggestionIndex = index;
        updateSuggestionHighlight(resultsContainer.querySelectorAll('.autocomplete-item'));
      });
      resultsContainer.appendChild(item);
    });
    resultsContainer.style.display = 'block';
  };

  let debounceTimer;
  let suggestionRequestId = 0;
  const dismissSuggestions = () => {
    ++suggestionRequestId;
    clearTimeout(debounceTimer);
    displaySuggestions([]);
  };
  const requestSuggestions = async (query, requestId) => {
    const suggestions = await fetchSuggestions(query);
    if (requestId !== suggestionRequestId || document.activeElement !== searchInput
      || searchInput.value.trim() !== query) return;
    displaySuggestions(suggestions);
  };
  searchInput.addEventListener('input', (e) => {
    originalSearchQuery = e.target.value;
    dismissSuggestions();
    const query = e.target.value.trim();
    const requestId = suggestionRequestId;
    if (query) debounceTimer = setTimeout(() => requestSuggestions(query, requestId), 200);
  });

  searchInput.addEventListener('focus', async () => {
    originalSearchQuery = searchInput.value;
    const query = searchInput.value.trim();
    if (query) {
      await requestSuggestions(query, ++suggestionRequestId);
    }
  });

  searchInput.addEventListener("keydown", (e) => {
    const items = resultsContainer.style.display === 'none' ? [] : resultsContainer.querySelectorAll('.autocomplete-item');
    if (e.key === 'Escape') {
      dismissSuggestions();
      return;
    }
    
    if (e.key === "Enter") {
      e.preventDefault();
      if (suggestionIndex > -1 && items[suggestionIndex]) {
        items[suggestionIndex].click();
      } else {
        performSearch(searchInput.value.trim());
      }
      dismissSuggestions();
      return; // Stop further processing for Enter key
    }

    if (e.key === "Tab") {
      if (items.length > 0 && suggestionIndex > -1) {
        e.preventDefault();
        searchInput.value = items[suggestionIndex].textContent;
        resultsContainer.style.display = 'none';
      }
      return;
    }

    // Handle arrow keys only if there are suggestions
    if (items.length > 0) {
      if (e.key === "ArrowDown") {
        resultsContainer.classList.add('using-keyboard');
        e.preventDefault();
        if (suggestionIndex === items.length - 1) suggestionIndex = -1;
        else suggestionIndex++;
        updateSuggestionHighlight(items);
        searchInput.value = (suggestionIndex === -1) ? originalSearchQuery : items[suggestionIndex].textContent;
      } else if (e.key === "ArrowUp") {
        resultsContainer.classList.add('using-keyboard');
        e.preventDefault();
        if (suggestionIndex === -1) suggestionIndex = items.length - 1;
        else suggestionIndex--;
        updateSuggestionHighlight(items);
        searchInput.value = (suggestionIndex === -1) ? originalSearchQuery : items[suggestionIndex].textContent;
      }
    }
  });

  function updateSuggestionHighlight(items) {
    items.forEach((item, index) => {
      item.classList.toggle('active', index === suggestionIndex);
    });
  }

  // Hide suggestions when clicking outside
  document.addEventListener('click', (e) => {
    if (e.target !== searchInput) {
      dismissSuggestions();
    }
  });

  // ------------------------------
  // DYNAMICALLY GENERATE APPS & SITES
  // ------------------------------
  function isUsingWebsiteIcons() {
    return currentSettings.useWebsiteIcons === true || currentSettings.useWebsiteIcons === 'true';
  }

  function isImageIconValue(value) {
    const icon = String(value || '').trim();
    if (!icon) return false;
    if (/^data:image\//i.test(icon)) return true;
    if (/^blob:/i.test(icon)) return true;
    if (/^https?:\/\//i.test(icon)) return true;
    if (/^(?:\.{0,2}\/|\/).+\.(svg|png|jpe?g|gif|webp|ico)(\?.*)?$/i.test(icon)) return true;
    return false;
  }

  function isWebsiteIconValue(value) {
    const icon = String(value || '').trim().toLowerCase();
    return icon === 'favicon' || icon === 'website';
  }

  function getWebsiteFaviconUrl(url) {
    const normalized = normalizeDashboardUrl(url);
    if (!normalized) return '';
    try {
      const parsed = new URL(normalized);
      if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') return '';
      return `https://www.google.com/s2/favicons?sz=128&domain_url=${encodeURIComponent(parsed.origin)}`;
    } catch (error) {
      return '';
    }
  }

  function readIconFileAsDataUrl(file) {
    return new Promise((resolve, reject) => {
      if (!file) {
        reject(new Error('No file selected'));
        return;
      }
      const isImageType = (file.type || '').startsWith('image/');
      const isSvgByName = /\.svg$/i.test(file.name || '');
      if (!isImageType && !isSvgByName) {
        reject(new Error('Only image files are supported.'));
        return;
      }
      const reader = new FileReader();
      reader.onload = (event) => resolve(String(event?.target?.result || ''));
      reader.onerror = () => reject(new Error('Failed to read file.'));
      reader.readAsDataURL(file);
    });
  }

  function getAppIconMarkup(app, useWebsiteIcons) {
    const iconValue = String(app?.icon || '').trim();
    const forceWebsiteIcon = isWebsiteIconValue(iconValue);
    const classIcon = escapeHtml(iconValue && !isImageIconValue(iconValue) && !forceWebsiteIcon ? iconValue : 'uil-apps');
    const safeIconValue = escapeHtml(iconValue);
    const safeFaviconUrl = escapeHtml(getWebsiteFaviconUrl(app.url));

    if (isImageIconValue(iconValue)) {
      return {
        markup: `<img class="apps-favicon apps-custom-icon" src="${safeIconValue}" alt="" loading="lazy">`,
        fallback: useWebsiteIcons
          ? `<img class="apps-favicon" src="${safeFaviconUrl}" alt="" loading="lazy">`
          : `<i class="uil ${classIcon}"></i>`
      };
    }

    if (useWebsiteIcons || forceWebsiteIcon) {
      return {
        markup: `<img class="apps-favicon" src="${safeFaviconUrl}" alt="" loading="lazy">`,
        fallback: `<i class="uil ${classIcon}"></i>`
      };
    }

    return {
      markup: `<i class="uil ${classIcon}"></i>`,
      fallback: `<i class="uil ${classIcon}"></i>`
    };
  }

  function getWidgetPickerIconMarkup(iconValue, url) {
    const icon = String(iconValue || '').trim();
    if (isWebsiteIconValue(icon)) {
      const faviconUrl = getWebsiteFaviconUrl(url);
      if (faviconUrl) return `<img class="widget-picker-preview-icon" src="${escapeHtml(faviconUrl)}" alt="">`;
      return `<i class="uil uil-apps"></i>`;
    }
    if (isImageIconValue(icon)) {
      return `<img class="widget-picker-preview-icon" src="${escapeHtml(icon)}" alt="">`;
    }
    return `<i class="uil ${escapeHtml(icon || 'uil-apps')}"></i>`;
  }

  function ensureClassicAppEditModal() {
    if (document.getElementById('classic-app-edit-modal')) return;

    const modal = document.createElement('div');
    modal.id = 'classic-app-edit-modal';
    modal.setAttribute('aria-hidden', 'true');
    modal.style.cssText = 'position:fixed; inset:0; display:none; align-items:center; justify-content:center; padding:24px; background:rgba(0,0,0,0.7); backdrop-filter: blur(10px); z-index: 2000;';

    modal.innerHTML = `
      <div style="width:min(560px, 94vw); border-radius:18px; border:1px solid rgba(255,255,255,0.12); background:rgba(20,20,20,0.92); box-shadow:0 30px 90px rgba(0,0,0,0.55); overflow:hidden;">
        <div style="display:flex; align-items:center; justify-content:space-between; gap:12px; padding:16px 16px 12px; border-bottom:1px solid rgba(255,255,255,0.08);">
          <div style="min-width:0;">
            <div style="font-weight:800; font-size:1.05rem; letter-spacing:0.2px; color:#fff;">Edit App</div>
            <div style="opacity:0.7; font-size:0.85rem; margin-top:4px; color:#fff;">Name, URL, and icon only.</div>
          </div>
          <button type="button" id="classic-app-edit-close" class="settings-icon-btn" aria-label="Close edit dialog"><i class="uil uil-times"></i></button>
        </div>
        <div style="padding:16px; display:flex; flex-direction:column; gap:12px;">
          <label style="display:flex; flex-direction:column; gap:6px; color:#fff; font-size:0.9rem;">
            Name
            <input id="classic-app-edit-name" type="text" class="settings-input" placeholder="e.g. YouTube">
          </label>
          <label style="display:flex; flex-direction:column; gap:6px; color:#fff; font-size:0.9rem;">
            URL
            <input id="classic-app-edit-url" type="text" class="settings-input" placeholder="https://youtube.com">
          </label>
          <label style="display:flex; flex-direction:column; gap:6px; color:#fff; font-size:0.9rem;">
            Icon
            <input id="classic-app-edit-icon" type="text" class="settings-input" placeholder="uil-youtube, https://.../icon.png, or favicon">
          </label>
          <div style="display:flex; gap:10px; justify-content:flex-end; margin-top:6px;">
            <button type="button" id="classic-app-edit-cancel" class="settings-btn">Cancel</button>
            <button type="button" id="classic-app-edit-save" class="settings-btn"><i class="uil uil-check"></i> Save</button>
          </div>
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

  function openClassicAppEditModal(appId) {
    ensureClassicAppEditModal();
    const modal = document.getElementById('classic-app-edit-modal');
    if (!(modal instanceof HTMLElement)) return;

    const app = APPS.find((item) => String(item?.id || '').trim() === String(appId || '').trim());
    if (!app) return;

    modal.dataset.appId = String(appId || '');
    const nameInput = modal.querySelector('#classic-app-edit-name');
    const urlInput = modal.querySelector('#classic-app-edit-url');
    const iconInput = modal.querySelector('#classic-app-edit-icon');
    if (nameInput instanceof HTMLInputElement) nameInput.value = String(app.name || '');
    if (urlInput instanceof HTMLInputElement) urlInput.value = String(app.url || '');
    if (iconInput instanceof HTMLInputElement) iconInput.value = String(app.icon || '');

    const close = () => {
      modal.style.display = 'none';
      modal.setAttribute('aria-hidden', 'true');
      delete modal.dataset.appId;
    };

    const closeBtn = modal.querySelector('#classic-app-edit-close');
    const cancelBtn = modal.querySelector('#classic-app-edit-cancel');
    const saveBtn = modal.querySelector('#classic-app-edit-save');

    if (closeBtn instanceof HTMLButtonElement) closeBtn.onclick = close;
    if (cancelBtn instanceof HTMLButtonElement) cancelBtn.onclick = close;

    if (saveBtn instanceof HTMLButtonElement) {
      saveBtn.onclick = () => {
        const id = String(modal.dataset.appId || '').trim();
        const idx = APPS.findIndex((item) => String(item?.id || '').trim() === id);
        if (idx < 0) return close();

        const nextName = nameInput instanceof HTMLInputElement ? nameInput.value.trim() : '';
        const nextUrlRaw = urlInput instanceof HTMLInputElement ? urlInput.value.trim() : '';
        const nextUrl = normalizeDashboardUrl(nextUrlRaw);
        if (!nextUrl) {
          alert('Please enter a valid URL.');
          return;
        }
        const nextIcon = iconInput instanceof HTMLInputElement ? iconInput.value.trim() : '';

        APPS[idx] = { ...APPS[idx], name: nextName || APPS[idx].name, url: nextUrl, icon: nextIcon || APPS[idx].icon };
        saveLinks();
        rerenderAllLinks();
        close();
      };
    }

    modal.style.display = 'flex';
    modal.setAttribute('aria-hidden', 'false');
    if (nameInput instanceof HTMLInputElement) {
      nameInput.focus();
      nameInput.select();
    }
  }

  function ensureClassicSiteEditModal() {
    if (document.getElementById('classic-site-edit-modal')) return;

    const modal = document.createElement('div');
    modal.id = 'classic-site-edit-modal';
    modal.setAttribute('aria-hidden', 'true');
    modal.style.cssText = 'position:fixed; inset:0; display:none; align-items:center; justify-content:center; padding:24px; background:rgba(0,0,0,0.7); backdrop-filter: blur(10px); z-index: 2000;';

    modal.innerHTML = `
      <div style="width:min(560px, 94vw); border-radius:18px; border:1px solid rgba(255,255,255,0.12); background:rgba(20,20,20,0.92); box-shadow:0 30px 90px rgba(0,0,0,0.55); overflow:hidden;">
        <div style="display:flex; align-items:center; justify-content:space-between; gap:12px; padding:16px 16px 12px; border-bottom:1px solid rgba(255,255,255,0.08);">
          <div style="min-width:0;">
            <div style="font-weight:800; font-size:1.05rem; letter-spacing:0.2px; color:#fff;">Edit Website</div>
            <div style="opacity:0.7; font-size:0.85rem; margin-top:4px; color:#fff;">Name and URL only.</div>
          </div>
          <button type="button" id="classic-site-edit-close" class="settings-icon-btn" aria-label="Close edit dialog"><i class="uil uil-times"></i></button>
        </div>
        <div style="padding:16px; display:flex; flex-direction:column; gap:12px;">
          <label style="display:flex; flex-direction:column; gap:6px; color:#fff; font-size:0.9rem;">
            Name
            <input id="classic-site-edit-name" type="text" class="settings-input" placeholder="e.g. My Portfolio">
          </label>
          <label style="display:flex; flex-direction:column; gap:6px; color:#fff; font-size:0.9rem;">
            URL
            <input id="classic-site-edit-url" type="text" class="settings-input" placeholder="https://example.com">
          </label>
          <div style="display:flex; gap:10px; justify-content:flex-end; margin-top:6px;">
            <button type="button" id="classic-site-edit-cancel" class="settings-btn">Cancel</button>
            <button type="button" id="classic-site-edit-save" class="settings-btn"><i class="uil uil-check"></i> Save</button>
          </div>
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

  function openClassicSiteEditModal(siteIndex) {
    ensureClassicSiteEditModal();
    const modal = document.getElementById('classic-site-edit-modal');
    if (!(modal instanceof HTMLElement)) return;

    const idx = Number(siteIndex);
    if (!Number.isFinite(idx) || idx < 0) return;
    const site = Array.isArray(SITES) ? SITES[idx] : null;
    if (!site) return;

    modal.dataset.siteIndex = String(idx);
    const nameInput = modal.querySelector('#classic-site-edit-name');
    const urlInput = modal.querySelector('#classic-site-edit-url');
    if (nameInput instanceof HTMLInputElement) nameInput.value = String(site.name || '');
    if (urlInput instanceof HTMLInputElement) urlInput.value = String(site.url || '');

    const close = () => {
      modal.style.display = 'none';
      modal.setAttribute('aria-hidden', 'true');
      delete modal.dataset.siteIndex;
    };

    const closeBtn = modal.querySelector('#classic-site-edit-close');
    const cancelBtn = modal.querySelector('#classic-site-edit-cancel');
    const saveBtn = modal.querySelector('#classic-site-edit-save');

    if (closeBtn instanceof HTMLButtonElement) closeBtn.onclick = close;
    if (cancelBtn instanceof HTMLButtonElement) cancelBtn.onclick = close;

    if (saveBtn instanceof HTMLButtonElement) {
      saveBtn.onclick = () => {
        const siteIndex = Number(modal.dataset.siteIndex);
        if (!Number.isFinite(siteIndex) || siteIndex < 0) return;
        if (!Array.isArray(SITES) || !SITES[siteIndex]) return;

        const nextName = nameInput instanceof HTMLInputElement ? nameInput.value.trim() : '';
        const nextUrlRaw = urlInput instanceof HTMLInputElement ? urlInput.value.trim() : '';
        const nextUrl = normalizeDashboardUrl(nextUrlRaw);
        if (!nextUrl) {
          alert('Please enter a valid URL.');
          return;
        }

        SITES[siteIndex] = {
          ...SITES[siteIndex],
          name: nextName || String(SITES[siteIndex].name || '').trim() || 'Website',
          url: nextUrl,
        };
        saveLinks();
        generateSites();
        close();
      };
    }

    modal.style.display = 'flex';
    modal.setAttribute('aria-hidden', 'false');
    if (nameInput instanceof HTMLInputElement) {
      nameInput.focus();
      nameInput.select();
    }
  }

  function ensureClassicAppCreateModal() {
    if (document.getElementById('classic-app-create-modal')) return;

    const modal = document.createElement('div');
    modal.id = 'classic-app-create-modal';
    modal.setAttribute('aria-hidden', 'true');
    modal.style.cssText = 'position:fixed; inset:0; display:none; align-items:center; justify-content:center; padding:24px; background:rgba(0,0,0,0.7); backdrop-filter: blur(10px); z-index: 2000;';

    modal.innerHTML = `
      <div style="width:min(560px, 94vw); border-radius:18px; border:1px solid rgba(255,255,255,0.12); background:rgba(20,20,20,0.92); box-shadow:0 30px 90px rgba(0,0,0,0.55); overflow:hidden;">
        <div style="display:flex; align-items:center; justify-content:space-between; gap:12px; padding:16px 16px 12px; border-bottom:1px solid rgba(255,255,255,0.08);">
          <div style="min-width:0;">
            <div style="font-weight:800; font-size:1.05rem; letter-spacing:0.2px; color:#fff;">Add App</div>
            <div style="opacity:0.7; font-size:0.85rem; margin-top:4px; color:#fff;">Create a new app button.</div>
          </div>
          <button type="button" id="classic-app-create-close" class="settings-icon-btn" aria-label="Close add dialog"><i class="uil uil-times"></i></button>
        </div>
        <div style="padding:16px; display:flex; flex-direction:column; gap:12px;">
          <label style="display:flex; flex-direction:column; gap:6px; color:#fff; font-size:0.9rem;">
            Name
            <input id="classic-app-create-name" type="text" class="settings-input" placeholder="e.g. YouTube">
          </label>
          <label style="display:flex; flex-direction:column; gap:6px; color:#fff; font-size:0.9rem;">
            URL
            <input id="classic-app-create-url" type="text" class="settings-input" placeholder="https://youtube.com">
          </label>
          <label style="display:flex; flex-direction:column; gap:6px; color:#fff; font-size:0.9rem;">
            Icon
            <input id="classic-app-create-icon" type="text" class="settings-input" placeholder="uil-youtube, https://.../icon.png, or favicon">
          </label>
          <div style="display:flex; gap:10px; justify-content:flex-end; margin-top:6px;">
            <button type="button" id="classic-app-create-cancel" class="settings-btn">Cancel</button>
            <button type="button" id="classic-app-create-save" class="settings-btn"><i class="uil uil-plus" aria-hidden="true"></i> Add</button>
          </div>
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

  function openClassicAppCreateModal() {
    ensureClassicAppCreateModal();
    const modal = document.getElementById('classic-app-create-modal');
    if (!(modal instanceof HTMLElement)) return;

    const nameInput = modal.querySelector('#classic-app-create-name');
    const urlInput = modal.querySelector('#classic-app-create-url');
    const iconInput = modal.querySelector('#classic-app-create-icon');
    if (nameInput instanceof HTMLInputElement) nameInput.value = '';
    if (urlInput instanceof HTMLInputElement) urlInput.value = '';
    if (iconInput instanceof HTMLInputElement) iconInput.value = '';

    const close = () => {
      modal.style.display = 'none';
      modal.setAttribute('aria-hidden', 'true');
    };

    const closeBtn = modal.querySelector('#classic-app-create-close');
    const cancelBtn = modal.querySelector('#classic-app-create-cancel');
    const saveBtn = modal.querySelector('#classic-app-create-save');

    if (closeBtn instanceof HTMLButtonElement) closeBtn.onclick = close;
    if (cancelBtn instanceof HTMLButtonElement) cancelBtn.onclick = close;

    if (saveBtn instanceof HTMLButtonElement) {
      saveBtn.onclick = () => {
        const name = nameInput instanceof HTMLInputElement ? nameInput.value.trim() : '';
        const urlRaw = urlInput instanceof HTMLInputElement ? urlInput.value.trim() : '';
        const url = normalizeDashboardUrl(urlRaw);
        const icon = (iconInput instanceof HTMLInputElement ? iconInput.value.trim() : '') || 'uil-apps';

        if (!name || !url) {
          alert('Please fill in name and URL for the new app.');
          return;
        }

        const id = `app-${Date.now().toString(16)}-${Math.random().toString(16).slice(2, 8)}`;
        APPS.push({ id, name, url, icon });
        saveLinks();
        rerenderAllLinks();
        close();
      };
    }

    modal.style.display = 'flex';
    modal.setAttribute('aria-hidden', 'false');
    if (nameInput instanceof HTMLInputElement) {
      nameInput.focus();
      nameInput.select();
    }
  }

  function clearClassicAppsDragState() {
    if (classicAppsDrag?.ghostEl instanceof HTMLElement) classicAppsDrag.ghostEl.remove();
    if (classicAppsDrag?.indicatorEl instanceof HTMLElement) classicAppsDrag.indicatorEl.remove();
    classicAppsDrag = null;
  }

  function getClassicAppsDropTarget(clientX, clientY) {
    if (!appsLoop) return null;
    const rect = appsLoop.getBoundingClientRect();
    const cols = 4;
    const style = getComputedStyle(appsLoop);
    const colGap = Number.parseFloat(style.columnGap || style.gap || '20') || 20;
    const rowGap = Number.parseFloat(style.rowGap || style.gap || '20') || 20;
    const tileEl = appsLoop.querySelector('.apps-item');
    const tileH = tileEl instanceof HTMLElement ? tileEl.getBoundingClientRect().height : 140;

    const contentW = Math.max(1, rect.width);
    const tileW = Math.max(40, (contentW - (colGap * (cols - 1))) / cols);
    const x = clientX - rect.left;
    const y = clientY - rect.top;
    const col = Math.max(0, Math.min(cols - 1, Math.floor(x / (tileW + colGap))));
    const row = Math.max(0, Math.floor(y / (tileH + rowGap)));
    let index = (row * cols) + col;
    const maxIndex = Math.max(0, (Array.isArray(APPS) ? APPS.length : 0) - 1);
    if (!Number.isFinite(index)) index = 0;
    index = Math.max(0, Math.min(maxIndex, index));

    return {
      index,
      col,
      row,
      tileW,
      tileH,
      colGap,
      rowGap,
    };
  }

  function generateApps() {
    if (!appsLoop) return;
    appsLoop.innerHTML = '';
    const appsToRender = Array.isArray(APPS) && APPS.length
      ? APPS
      : (!ONE_BUTTON_MODE ? [ONE_BUTTON_DEFAULT_APP] : []);
    const useWebsiteIcons = isUsingWebsiteIcons();

    appsToRender.forEach(app => {
      const appLink = document.createElement('a');
      appLink.className = 'apps-item';
      appLink.href = app.url;
      appLink.title = app.url;
      appLink.target = '_blank';
      appLink.rel = 'noopener';
      // Native anchor dragging competes with the pointer-driven dashboard
      // editor, especially when the gesture starts on an icon or label.
      appLink.draggable = false;
      appLink.dataset.id = app.id;
      appLink.dataset.widgetType = 'app';
      const iconConfig = getAppIconMarkup(app, useWebsiteIcons);
      appLink.innerHTML = `
        <div class="apps-icon">${iconConfig.markup}</div>
        <div class="apps-text"><span>${escapeHtml(app.name)}</span></div>
      `;

      if (useWebsiteIcons || isImageIconValue(app.icon) || isWebsiteIconValue(app.icon)) {
        const faviconImg = appLink.querySelector('.apps-favicon');
        if (faviconImg) {
          faviconImg.addEventListener('error', () => {
            const iconWrap = appLink.querySelector('.apps-icon');
            if (iconWrap) iconWrap.innerHTML = iconConfig.fallback;
          }, { once: true });
        }
      }

      if (ONE_BUTTON_MODE) {
        const resizeHandle = document.createElement('button');
        resizeHandle.type = 'button';
        resizeHandle.className = 'single-resize-handle';
        resizeHandle.setAttribute('aria-label', `Resize ${app.name || 'widget'}`);
        resizeHandle.title = 'Drag corner to resize';
        resizeHandle.innerHTML = '<span aria-hidden="true">+</span>';
        appLink.appendChild(resizeHandle);

        const settingsHandle = document.createElement('button');
        settingsHandle.type = 'button';
        settingsHandle.className = 'single-settings-handle';
        settingsHandle.setAttribute('aria-label', `${app.name || 'Widget'} settings`);
        settingsHandle.title = 'Widget settings';
        settingsHandle.innerHTML = '<i class="uil uil-cog" aria-hidden="true"></i>';
        appLink.appendChild(settingsHandle);
      }

      const canClassicEdit = !ONE_BUTTON_MODE
        && classicAppsEditMode === true
        && Array.isArray(APPS)
        && APPS.length > 0
        && app
        && app.id != null;

      if (canClassicEdit) {
        appLink.addEventListener('click', (event) => event.preventDefault());

        const editBtn = document.createElement('button');
        editBtn.type = 'button';
        editBtn.className = 'classic-app-settings-btn';
        editBtn.title = 'Edit app';
        editBtn.setAttribute('aria-label', `Edit ${app.name || 'app'}`);
        editBtn.innerHTML = '<i class="uil uil-cog" aria-hidden="true"></i>';
        editBtn.addEventListener('click', (event) => {
          event.preventDefault();
          event.stopPropagation();
          openClassicAppEditModal(app.id);
        });
        appLink.appendChild(editBtn);

        const deleteBtn = document.createElement('button');
        deleteBtn.type = 'button';
        deleteBtn.className = 'classic-app-delete-btn';
        deleteBtn.title = `Remove ${app.name || 'app'}`;
        deleteBtn.setAttribute('aria-label', `Remove ${app.name || 'app'}`);
        deleteBtn.innerHTML = '<i class="uil uil-trash-alt" aria-hidden="true"></i>';
        deleteBtn.disabled = Array.isArray(APPS) && APPS.length <= 1;
        deleteBtn.addEventListener('click', (event) => {
          event.preventDefault();
          event.stopPropagation();
          if (!Array.isArray(APPS) || APPS.length <= 1) {
            alert('You must keep at least one app shortcut.');
            return;
          }
          const label = String(app.name || 'App').trim() || 'App';
          if (!confirm(`Remove "${label}"?`)) return;
          const idx = APPS.findIndex((it) => String(it?.id || '').trim() === String(app.id || '').trim());
          if (idx < 0) return;
          APPS.splice(idx, 1);
          saveLinks();
          generateApps();
        });
        appLink.appendChild(deleteBtn);

        appLink.addEventListener('pointerdown', (event) => {
          if (event.button !== 0) return;
          if (event.target instanceof Element && event.target.closest('.classic-app-settings-btn')) return;
          if (event.target instanceof Element && event.target.closest('.classic-app-delete-btn')) return;
          if (classicAppsDrag) return;

          event.preventDefault();

          const ghost = appLink.cloneNode(true);
          if (ghost instanceof HTMLElement) {
            ghost.classList.add('classic-app-drag-ghost');
            ghost.querySelectorAll('button').forEach((btn) => btn.remove());
            document.body.appendChild(ghost);
          }

          const indicator = document.createElement('div');
          indicator.className = 'classic-app-drop-indicator';
          appsLoop.appendChild(indicator);

          classicAppsDrag = {
            appId: String(app.id),
            pointerId: event.pointerId,
            ghostEl: ghost instanceof HTMLElement ? ghost : null,
            indicatorEl: indicator,
            lastIndex: -1,
          };

          const move = (e) => {
            if (!classicAppsDrag) return;
            if (e.cancelable) e.preventDefault();
            if (classicAppsDrag.ghostEl) {
              classicAppsDrag.ghostEl.style.left = `${e.clientX}px`;
              classicAppsDrag.ghostEl.style.top = `${e.clientY}px`;
            }

            const target = getClassicAppsDropTarget(e.clientX, e.clientY);
            if (!target || !(classicAppsDrag.indicatorEl instanceof HTMLElement)) return;
            const rect = appsLoop.getBoundingClientRect();
            const left = (target.col * (target.tileW + target.colGap));
            const top = (target.row * (target.tileH + target.rowGap));
            classicAppsDrag.indicatorEl.style.left = `${Math.max(0, left)}px`;
            classicAppsDrag.indicatorEl.style.top = `${Math.max(0, top)}px`;
            classicAppsDrag.indicatorEl.style.width = `${Math.max(20, target.tileW)}px`;
            classicAppsDrag.indicatorEl.style.height = `${Math.max(20, target.tileH)}px`;
            classicAppsDrag.lastIndex = target.index;
          };

          const finish = (e) => {
            window.removeEventListener('pointermove', move);
            window.removeEventListener('pointerup', finish);
            window.removeEventListener('pointercancel', finish);

            const dragState = classicAppsDrag;
            clearClassicAppsDragState();

            if (!dragState) return;
            const dropIndex = Number.isFinite(Number(dragState.lastIndex)) && dragState.lastIndex >= 0
              ? Number(dragState.lastIndex)
              : null;
            if (dropIndex == null) return;

            if (!Array.isArray(APPS) || APPS.length === 0) return;
            const fromIndex = APPS.findIndex((it) => String(it?.id || '').trim() === String(dragState.appId || '').trim());
            if (fromIndex < 0) return;
            const boundedTo = Math.max(0, Math.min(APPS.length - 1, dropIndex));
            if (boundedTo === fromIndex) return;

            const [moved] = APPS.splice(fromIndex, 1);
            APPS.splice(boundedTo, 0, moved);
            saveLinks();
            generateApps();
          };

          window.addEventListener('pointermove', move, { passive: false });
          window.addEventListener('pointerup', finish, { passive: false });
          window.addEventListener('pointercancel', finish, { passive: false });
          move(event);
        });
      }

      appsLoop.appendChild(appLink);
    });

    if (!ONE_BUTTON_MODE && classicAppsEditMode === true) {
      const addBtn = document.createElement('button');
      addBtn.type = 'button';
      addBtn.className = 'apps-item apps-item--add';
      addBtn.title = 'Add app';
      addBtn.setAttribute('aria-label', 'Add app');
      addBtn.innerHTML = `
        <div class="apps-icon"><i class="uil uil-plus" aria-hidden="true"></i></div>
        <div class="apps-text"><span>Add</span></div>
      `;
      addBtn.addEventListener('click', (event) => {
        event.preventDefault();
        openClassicAppCreateModal();
      });
      appsLoop.appendChild(addBtn);
    }

    if (ONE_BUTTON_MODE) {
      OneButtonEditor.refresh();
    }
  }

  function generateSites() {
    if (!sitesList) return;
    sitesList.innerHTML = '';
    if (ONE_BUTTON_MODE) return;

    const isEditMode = classicSitesEditMode === true;

    SITES.forEach(site => {
      const labelRaw = String(site?.name || '').trim();
      let label = labelRaw;
      if (!label) {
        try {
          const parsed = new URL(normalizeDashboardUrl(site?.url) || String(site?.url || ''));
          label = parsed.hostname.replace(/^www\./i, '') || 'Website';
        } catch (e) {
          label = 'Website';
        }
      }

      const fallbackLetter = (label.match(/[a-z0-9]/i)?.[0] || 'W').toUpperCase();
      const faviconUrl = getWebsiteFaviconUrl(site?.url);

      const siteLink = document.createElement('a');
      siteLink.className = 'site-item site-item--pill';
      siteLink.href = site.url;
      siteLink.title = site.url;
      siteLink.target = '_blank';
      siteLink.rel = 'noopener';
      siteLink.dataset.id = site.url;

      const iconWrap = document.createElement('div');
      iconWrap.className = 'site-icon';

      const textWrap = document.createElement('div');
      textWrap.className = 'site-text';
      const textSpan = document.createElement('span');
      textSpan.textContent = label;
      textWrap.appendChild(textSpan);

      if (faviconUrl) {
        const img = document.createElement('img');
        img.className = 'site-favicon';
        img.src = faviconUrl;
        img.alt = '';
        img.loading = 'lazy';
        img.addEventListener('error', () => {
          iconWrap.innerHTML = '';
          const letterEl = document.createElement('div');
          letterEl.className = 'site-letter';
          letterEl.textContent = fallbackLetter;
          iconWrap.appendChild(letterEl);
        }, { once: true });
        iconWrap.appendChild(img);
      } else {
        const letterEl = document.createElement('div');
        letterEl.className = 'site-letter';
        letterEl.textContent = fallbackLetter;
        iconWrap.appendChild(letterEl);
      }

      siteLink.appendChild(iconWrap);
      siteLink.appendChild(textWrap);

      if (isEditMode) {
        siteLink.addEventListener('click', (event) => {
          // Prevent navigation while editing.
          event.preventDefault();
        });

        const editBtn = document.createElement('button');
        editBtn.type = 'button';
        editBtn.className = 'site-item-edit-btn';
        editBtn.title = `Edit ${label}`;
        editBtn.setAttribute('aria-label', `Edit ${label}`);
        editBtn.innerHTML = '<i class="uil uil-pen" aria-hidden="true"></i>';
        editBtn.addEventListener('click', (event) => {
          event.preventDefault();
          event.stopPropagation();
          const idx = SITES.findIndex((s) => String(s?.url || '') === String(site?.url || ''));
          const fallbackIdx = idx >= 0 ? idx : SITES.indexOf(site);
          if (fallbackIdx < 0) return;
          openClassicSiteEditModal(fallbackIdx);
        });
        siteLink.appendChild(editBtn);

        const deleteBtn = document.createElement('button');
        deleteBtn.type = 'button';
        deleteBtn.className = 'site-item-delete-btn';
        deleteBtn.title = `Remove ${label}`;
        deleteBtn.setAttribute('aria-label', `Remove ${label}`);
        deleteBtn.innerHTML = '<i class="uil uil-trash-alt" aria-hidden="true"></i>';
        deleteBtn.addEventListener('click', (event) => {
          event.preventDefault();
          event.stopPropagation();
          const idx = SITES.findIndex((s) => String(s?.url || '') === String(site?.url || ''));
          const fallbackIdx = idx >= 0 ? idx : SITES.indexOf(site);
          if (fallbackIdx < 0) return;
          if (!confirm(`Remove "${label}"?`)) return;
          SITES.splice(fallbackIdx, 1);
          saveLinks();
          generateSites();
        });
        siteLink.appendChild(deleteBtn);
      }

      sitesList.appendChild(siteLink);
    });

    if (isEditMode) {
      const addBtn = document.createElement('button');
      addBtn.type = 'button';
      addBtn.className = 'site-item site-item-add';
      addBtn.innerHTML = `
        <div class="site-icon"><i class="uil uil-plus" aria-hidden="true"></i></div>
        <div class="site-text"><span>Add Website</span></div>
      `;
      addBtn.addEventListener('click', async () => {
        const name = prompt('Website name (optional):', '') ?? null;
        const urlRaw = prompt('Website URL (required):', 'https://') ?? null;
        if (urlRaw == null) return;
        const normalized = normalizeDashboardUrl(urlRaw);
        if (!normalized) {
          alert('Please enter a valid URL.');
          return;
        }

        const exists = SITES.some((s) => String(s?.url || '').trim() === normalized);
        if (exists) {
          alert('That website is already on your dashboard.');
          return;
        }

        let finalName = String(name || '').trim();
        if (!finalName) {
          try {
            const parsed = new URL(normalized);
            finalName = parsed.hostname.replace(/^www\./i, '') || 'Website';
          } catch (e) {
            finalName = 'Website';
          }
        }

        SITES.push({ name: finalName, url: normalized });
        saveLinks();
        generateSites();
      });
      sitesList.appendChild(addBtn);
    }
  }

  // ------------------------------
  // LINK MANAGEMENT IN SETTINGS
  // ------------------------------
  function renderLinkManagementUI() {
    const hasAppsList = appsManagementList instanceof HTMLElement;
    const hasSitesList = sitesManagementList instanceof HTMLElement;
    if (!hasAppsList && !hasSitesList) return;

    if (hasAppsList) {
      appsManagementList.innerHTML = '';
      APPS.forEach((app, index) => {
        const item = document.createElement('div');
        item.className = 'management-item';
        item.innerHTML = `
          <div class="management-item-info">
            <div class="item-name">${escapeHtml(app.name)}</div>
            <div class="item-sub">${escapeHtml(app.url)} | ${escapeHtml(app.icon)}</div>
          </div>
          <div class="management-item-actions">
            <button onclick="editLink('app', ${index})"><i class="uil uil-pen"></i></button>
            <button onclick="deleteLink('app', ${index})"><i class="uil uil-trash-alt"></i></button>
          </div>
        `;
        appsManagementList.appendChild(item);
      });
    }

    if (hasSitesList) {
      sitesManagementList.innerHTML = '';
      SITES.forEach((site, index) => {
        const item = document.createElement('div');
        item.className = 'management-item';
        item.innerHTML = `
          <div class="management-item-info">
            <div class="item-name">${escapeHtml(site.name)}</div>
            <div class="item-sub">${escapeHtml(site.url)}</div>
          </div>
          <div class="management-item-actions">
            <button onclick="editLink('site', ${index})"><i class="uil uil-pen"></i></button>
            <button onclick="deleteLink('site', ${index})"><i class="uil uil-trash-alt"></i></button>
          </div>
        `;
        sitesManagementList.appendChild(item);
      });
    }
  }

  window.deleteLink = (type, index) => {
    // Reset edit state if deleting to prevent conflicts
    editingState = { type: null, index: -1 };
    if (type === 'app') addNewAppBtn.innerHTML = '<i class="uil uil-plus"></i> Add';
    else addNewSiteBtn.innerHTML = '<i class="uil uil-plus"></i> Add';

    if (type === 'app') {
      const removed = APPS.splice(index, 1)[0];
      const removedId = String(removed?.id || '').trim();
      if (removedId && OneButtonEditor.widgetSettingsById[removedId]) {
        delete OneButtonEditor.widgetSettingsById[removedId];
        OneButtonEditor.saveWidgetSettings();
      }
    } else if (type === 'site') {
      SITES.splice(index, 1);
    }
    saveLinks();
    rerenderAllLinks();
  };

  window.editLink = (type, index) => {
    editingState = { type, index };
    if (type === 'app') {
      const app = APPS[index];
      if (app) {
        newAppNameInput.value = app.name;
        newAppUrlInput.value = app.url;
        newAppIconInput.value = app.icon;
        addNewAppBtn.innerHTML = '<i class="uil uil-check"></i> Update';
        newAppNameInput.scrollIntoView({ behavior: 'smooth', block: 'center' });
        newAppNameInput.focus();
      }
    } else if (type === 'site') {
      const site = SITES[index];
      if (site) {
        newSiteNameInput.value = site.name;
        newSiteUrlInput.value = site.url;
        addNewSiteBtn.innerHTML = '<i class="uil uil-check"></i> Update';
        newSiteNameInput.scrollIntoView({ behavior: 'smooth', block: 'center' });
        newSiteNameInput.focus();
      }
    }
  };

  function rerenderAllLinks() {
    generateApps();
    generateSites();
    renderLinkManagementUI();
  }

  if (addNewAppBtn && newAppNameInput && newAppUrlInput && newAppIconInput) addNewAppBtn.addEventListener('click', () => {
    const name = newAppNameInput.value.trim();
    const url = normalizeDashboardUrl(newAppUrlInput.value);
    const icon = newAppIconInput.value.trim() || 'uil-apps';
    if (name && url) {
      if (editingState.type === 'app' && editingState.index !== -1) {
        APPS[editingState.index] = { ...APPS[editingState.index], name, url, icon };
        editingState = { type: null, index: -1 };
        addNewAppBtn.innerHTML = '<i class="uil uil-plus"></i> Add';
      } else {
        APPS.push({ id: `app-${Date.now()}`, name, url, icon });
      }
      saveLinks();
      rerenderAllLinks();
      newAppNameInput.value = '';
      newAppUrlInput.value = '';
      newAppIconInput.value = '';
    } else {
      alert('Please fill in name and URL for the new app.');
    }
  });

  if (newAppIconUploadBtn && newAppIconFileInput) {
    newAppIconUploadBtn.addEventListener('click', () => newAppIconFileInput.click());
    newAppIconFileInput.addEventListener('change', async (event) => {
      const file = event.target?.files?.[0];
      if (!file) return;
      try {
        const dataUrl = await readIconFileAsDataUrl(file);
        if (newAppIconInput) newAppIconInput.value = dataUrl;
      } catch (error) {
        alert(error.message || 'Unable to use this icon file.');
      } finally {
        newAppIconFileInput.value = '';
      }
    });
  }

  if (newAppIconWebsiteBtn && newAppIconInput) {
    newAppIconWebsiteBtn.addEventListener('click', () => {
      newAppIconInput.value = 'favicon';
      newAppIconInput.focus();
    });
  }

  if (addNewSiteBtn && newSiteNameInput && newSiteUrlInput) addNewSiteBtn.addEventListener('click', () => {
    const name = newSiteNameInput.value.trim();
    const url = normalizeDashboardUrl(newSiteUrlInput.value);
    if (name && url) {
      if (editingState.type === 'site' && editingState.index !== -1) {
        SITES[editingState.index] = { ...SITES[editingState.index], name, url };
        editingState = { type: null, index: -1 };
        addNewSiteBtn.innerHTML = '<i class="uil uil-plus"></i> Add';
      } else {
        SITES.push({ name, url });
      }
      saveLinks();
      rerenderAllLinks();
      newSiteNameInput.value = '';
      newSiteUrlInput.value = '';
    } else {
      alert('Please fill in all fields for the new site.');
    }
  });

  function buildAppIdFromData(app, index) {
    const rawBase = `${app?.name || 'app'}-${app?.url || index}`.toLowerCase();
    const slug = rawBase
      .replace(/https?:\/\//g, '')
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '')
      .slice(0, 36);
    return `app-${slug || (index + 1)}`;
  }

  function normalizeApps(rawApps, options = {}) {
    const list = Array.isArray(rawApps) ? rawApps : [];
    const seenIds = new Set();
    const normalized = [];
    const allowEmpty = options?.allowEmpty === true;

    list.forEach((app, index) => {
      if (!app || typeof app !== 'object') return;

      const name = String(app.name || '').trim() || `App ${index + 1}`;
      const url = normalizeDashboardUrl(app.url) || ONE_BUTTON_DEFAULT_APP.url;
      const icon = String(app.icon || '').trim() || ONE_BUTTON_DEFAULT_APP.icon;
      const baseId = String(app.id || '').trim() || buildAppIdFromData({ name, url }, index);

      let uniqueId = baseId;
      let suffix = 1;
      while (seenIds.has(uniqueId)) {
        uniqueId = `${baseId}-${suffix}`;
        suffix += 1;
      }
      seenIds.add(uniqueId);

      normalized.push({ id: uniqueId, name, url, icon });
    });

    if (!allowEmpty && normalized.length === 0) {
      normalized.push({ ...ONE_BUTTON_DEFAULT_APP });
    }

    return normalized;
  }

  function normalizeSites(rawSites) {
    const list = Array.isArray(rawSites) ? rawSites : [];
    const normalized = [];

    list.forEach((site, index) => {
      if (!site || typeof site !== 'object') return;
      const name = String(site.name || '').trim() || `Site ${index + 1}`;
      const url = normalizeDashboardUrl(site.url);
      if (!url) return;
      normalized.push({ name, url });
    });

    return normalized;
  }

  function saveLinks() {
    const mode = getModeToken();
    localStorage.setItem(STORAGE_KEYS.MODE_APPS[mode], JSON.stringify(APPS));
    localStorage.setItem(STORAGE_KEYS.MODE_SITES[mode], JSON.stringify(SITES));
    CloudManager.scheduleSave();
  }

  function loadLinks() {
    let parsedApps = null;
    let parsedSites = null;
    const mode = getModeToken();

    try {
      parsedApps = JSON.parse(localStorage.getItem(STORAGE_KEYS.MODE_APPS[mode]) || 'null');
    } catch (error) {
      parsedApps = null;
    }

    try {
      parsedSites = JSON.parse(localStorage.getItem(STORAGE_KEYS.MODE_SITES[mode]) || 'null');
    } catch (error) {
      parsedSites = null;
    }

    const baseApps = parsedApps == null ? DEFAULTS.APPS : parsedApps;
    APPS = normalizeApps(baseApps, { allowEmpty: ONE_BUTTON_MODE });
    SITES = normalizeSites(parsedSites || DEFAULTS.SITES);
  }

  // ------------------------------
  // SETTINGS PANEL
  // ------------------------------

  const DASHBOARD_DESIGNS_KEY = 'dashboard_designs_v1';

  function sanitizeDashboardDesignList(list) {
    if (!Array.isArray(list)) return [];
    return list
      .filter((item) => item && typeof item === 'object' && item.id && item.name && item.data)
      .map((item) => {
        const includesRaw = item.includes && typeof item.includes === 'object' ? item.includes : {};
        return {
          id: String(item.id),
          name: String(item.name),
          createdAt: item.createdAt || new Date().toISOString(),
          updatedAt: item.updatedAt || item.createdAt || new Date().toISOString(),
          includes: {
            links: includesRaw.links !== false,
            widgets: includesRaw.widgets !== false,
          },
          data: item.data,
          preview: String(item.preview || ''),
        };
      });
  }

  function loadDashboardDesigns() {
    try {
      const raw = localStorage.getItem(DASHBOARD_DESIGNS_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return sanitizeDashboardDesignList(parsed);
    } catch (error) {
      return [];
    }
  }

  function saveDashboardDesigns(list) {
    const sanitized = sanitizeDashboardDesignList(list);
    try {
      localStorage.setItem(DASHBOARD_DESIGNS_KEY, JSON.stringify(sanitized));
    } catch (error) {
      // Likely quota exceeded. Retry without previews to reduce size.
      try {
        const trimmed = sanitized.map((d) => ({ ...d, preview: '' }));
        localStorage.setItem(DASHBOARD_DESIGNS_KEY, JSON.stringify(trimmed));
        if (typeof CloudManager !== 'undefined' && CloudManager && typeof CloudManager.scheduleSave === 'function') {
          CloudManager.scheduleSave();
        }
        return { ok: false, degraded: true, error };
      } catch (error2) {
        return { ok: false, degraded: false, error: error2 || error };
      }
    }

    if (typeof CloudManager !== 'undefined' && CloudManager && typeof CloudManager.scheduleSave === 'function') {
      CloudManager.scheduleSave();
    }
    return { ok: true, degraded: false, error: null };
  }

  function normalizeDesignMode(value) {
    return normalizeDashboardMode(value || CONFIG.DEFAULT_SETTINGS.dashboardMode);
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
      if (OneButtonEditor && typeof OneButtonEditor.getWidgetTypeById === 'function') {
        const t = String(OneButtonEditor.getWidgetTypeById(id) || '').trim();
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

    const designBrand = String(design?.data?.settings?.brandColor || currentSettings.brandColor || '#5e81ff').trim() || '#5e81ff';
    const brand = (alpha) => cssColorToRgba(designBrand, alpha);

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
    const settingsSnapshot = { ...currentSettings };
    // Never store sensitive keys or large libraries inside a design snapshot.
    delete settingsSnapshot.geminiApiKey;
    delete settingsSnapshot.customBackgrounds;

    const data = {
      settings: settingsSnapshot,
    };

    if (includeLinks) {
      data.apps = Array.isArray(APPS) ? APPS.map((app) => ({ ...app })) : [];
      data.sites = Array.isArray(SITES) ? SITES.map((site) => ({ ...site })) : [];
    }

    if (includeWidgets) {
      data.widgetSettings = OneButtonEditor?.widgetSettingsById ? JSON.parse(JSON.stringify(OneButtonEditor.widgetSettingsById)) : {};
      data.widgetLayout = OneButtonEditor?.layoutById ? JSON.parse(JSON.stringify(OneButtonEditor.layoutById)) : {};
      data.responsiveLayout = localStorage.getItem('dashboard_classic_responsive_layout') === '1';
      data.widgetLayoutMeta = OneButtonEditor
        ? { stridePx: Number(OneButtonEditor.snapStridePx) || 0, gapPx: Number(OneButtonEditor.snapGapPx) || 0 }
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
    if (!(designsListEl instanceof HTMLElement)) return;

    const designs = loadDashboardDesigns()
      .slice()
      .sort((a, b) => String(b.updatedAt || '').localeCompare(String(a.updatedAt || '')));

    if (designs.length === 0) {
      designsListEl.innerHTML = `<div class="design-empty">No designs yet. Save your current dashboard as a design above.</div>`;
      return;
    }

    const formatUpdated = (iso) => {
      const d = iso ? new Date(iso) : null;
      if (!(d instanceof Date) || Number.isNaN(d.getTime())) return 'Saved';
      return `Saved ${d.toLocaleString()}`;
    };

    designsListEl.innerHTML = '';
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
          <img src="${escapeHtml(previewUrl)}" alt="">
        </div>
        <div class="design-item-text">
          <div class="design-item-top">
            <div class="design-item-name">${escapeHtml(design.name || 'Untitled')}</div>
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
      designsListEl.appendChild(row);

      applyBtn.addEventListener('click', () => {
        const sourceMode = normalizeDashboardMode(design?.data?.settings?.dashboardMode || 'widgets');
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

        const globalExisting = loadStoredSettings(STORAGE_KEYS.GLOBAL_SETTINGS);
        const classicExistingSettings = loadStoredSettings(STORAGE_KEYS.MODE_SETTINGS.classic);
        const widgetsExistingSettings = loadStoredSettings(STORAGE_KEYS.MODE_SETTINGS.widgets);
        const classicExistingApps = safeParseJson(localStorage.getItem(STORAGE_KEYS.MODE_APPS.classic) || 'null', []);
        const classicExistingSites = safeParseJson(localStorage.getItem(STORAGE_KEYS.MODE_SITES.classic) || 'null', []);
        const widgetsExistingApps = safeParseJson(localStorage.getItem(STORAGE_KEYS.MODE_APPS.widgets) || 'null', []);
        const widgetsExistingSites = safeParseJson(localStorage.getItem(STORAGE_KEYS.MODE_SITES.widgets) || 'null', []);
        const existingWidgetSettings = safeParseJson(localStorage.getItem(ONE_BUTTON_WIDGET_SETTINGS_KEY) || 'null', {});
        const existingWidgetLayout = safeParseJson(localStorage.getItem(ONE_BUTTON_LAYOUT_KEY) || 'null', {});

        const designSettings = (design?.data?.settings && typeof design.data.settings === 'object') ? design.data.settings : {};
        const globalNext = { ...globalExisting };
        const designModeSettings = {};
        Object.entries(designSettings).forEach(([key, value]) => {
          if (GLOBAL_SETTING_KEYS.has(key)) globalNext[key] = value;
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
          modesNext.widgets.apps = convertSitesToWidgetApps(designApps, designSites);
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

        applySettingsData({ version: 2, globalSettings: globalNext, modes: modesNext });
        if (needsReload) location.reload();
      });

      renameBtn.addEventListener('click', () => {
        const nextName = prompt('Rename design:', String(design.name || ''));
        if (nextName == null) return;
        const trimmed = String(nextName).trim();
        if (!trimmed) return;
        const list = loadDashboardDesigns();
        const idx = list.findIndex((d) => d.id === design.id);
        if (idx < 0) return;
        list[idx] = { ...list[idx], name: trimmed, updatedAt: new Date().toISOString() };
        saveDashboardDesigns(list);
        renderDesignsUI();
      });

      deleteBtn.addEventListener('click', () => {
        if (!confirm(`Delete design "${design.name}"?`)) return;
        const list = loadDashboardDesigns().filter((d) => d.id !== design.id);
        saveDashboardDesigns(list);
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
    const list = Array.isArray(designs) ? designs : loadDashboardDesigns();
    const payload = {
      version: 1,
      designs: sanitizeDashboardDesignList(list),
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

    const designs = loadDashboardDesigns()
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
            <img src="${escapeHtml(previewUrl)}" alt="" style="width:100%; height:100%; object-fit:cover; display:block;">
          </div>
          <div style="min-width:0; display:flex; flex-direction:column; gap:4px;">
            <div style="font-weight:800; color:#fff; font-size:0.98rem; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${escapeHtml(design.name || 'Untitled')}</div>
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

        const existing = loadDashboardDesigns();
        const byId = new Map(existing.map((d) => [String(d.id), d]));
        const sanitizedIncoming = sanitizeDashboardDesignList(incoming);
        sanitizedIncoming.forEach((d) => {
          byId.set(String(d.id), d);
        });
        const merged = Array.from(byId.values())
          .slice()
          .sort((a, b) => String(b.updatedAt || '').localeCompare(String(a.updatedAt || '')))
          .slice(0, 25);

        saveDashboardDesigns(merged);
        if (settingsPanel?.classList?.contains('open')) {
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

  function updateSettingsBatch(patch, { save = true } = {}) {
    if (!patch || typeof patch !== 'object' || Array.isArray(patch)) return;

    const entries = Object.entries(patch);
    entries.forEach(([key, value]) => {
      currentSettings[key] = value;
    });

    entries.forEach(([key, value]) => applySetting(key, value));

    const affectsBackgroundCycle =
      Object.prototype.hasOwnProperty.call(patch, 'bgMode') ||
      Object.prototype.hasOwnProperty.call(patch, 'bgInterval') ||
      Object.prototype.hasOwnProperty.call(patch, 'background') ||
      Object.prototype.hasOwnProperty.call(patch, 'customBackgrounds');

    if (affectsBackgroundCycle) startBackgroundCycle();
    if (patch.bgMode === 'shuffle' || patch.background === 'shuffle') setRandomBackgroundImage();

    if (save) saveAllSettings();
  }

  function initSettingsSearchUI() {
    if (!(settingsPanel instanceof HTMLElement)) return;
    if (!(settingsSearchInput instanceof HTMLInputElement)) return;
    if (settingsSearchInput.dataset.bound === 'true') return;

    const searchWrapper = settingsSearchInput.closest('.settings-search');

    const applyQuery = (query) => {
      const q = String(query || '').trim().toLowerCase();
      const sections = Array.from(settingsPanel.querySelectorAll('.settings-section'));

      let visibleCount = 0;
      sections.forEach((section) => {
        const haystack = String(section.textContent || '').toLowerCase();
        const match = !q || haystack.includes(q);
        section.classList.toggle('settings-section-hidden', !match);
        if (match) visibleCount += 1;
      });

      const navItems = Array.from(settingsPanel.querySelectorAll('.settings-nav-item[data-settings-target]'));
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
      if (settingsSearchEmpty instanceof HTMLElement) {
        settingsSearchEmpty.hidden = !q || visibleCount > 0;
      }
    };

    const clear = ({ focus = true } = {}) => {
      settingsSearchInput.value = '';
      applyQuery('');
      if (focus) settingsSearchInput.focus();
    };

    settingsSearchInput.addEventListener('input', (e) => applyQuery(e.target.value));
    if (settingsSearchClearBtn instanceof HTMLButtonElement) {
      settingsSearchClearBtn.addEventListener('click', () => clear({ focus: true }));
    }

    // Initialize state
    applyQuery(settingsSearchInput.value);

    settingsSearchApplyQuery = applyQuery;
    settingsSearchClearQuery = clear;
    settingsSearchInput.dataset.bound = 'true';
  }

  function initSettingsNavUI() {
    if (!(settingsNav instanceof HTMLElement)) return;
    if (settingsNav.dataset.bound === 'true') return;
    if (!(settingsPanelContent instanceof HTMLElement)) return;

    const navItems = Array.from(settingsNav.querySelectorAll('.settings-nav-item[data-settings-target]'));
    const navTargetIds = new Set(navItems.map((btn) => String(btn.dataset.settingsTarget || '').trim()).filter(Boolean));
    const headerEl = settingsPanelContent.querySelector('.settings-panel-header');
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
      const containerRect = settingsPanelContent.getBoundingClientRect();
      const absoluteTop = sectionRect.top - containerRect.top + settingsPanelContent.scrollTop;
      const targetTop = Math.max(0, absoluteTop - headerHeight - 14);

      settingsPanelContent.scrollTo({ top: targetTop, behavior: 'smooth' });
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
        const visibleSections = Array.from(settingsPanel.querySelectorAll('.settings-section')).filter(
          (el) => el instanceof HTMLElement
            && navTargetIds.has(String(el.id || '').trim())
            && !el.classList.contains('settings-section-hidden')
            && el.offsetParent !== null
            && el.getClientRects().length > 0
        );
        if (visibleSections.length === 0) return;

        // The final section often cannot scroll far enough for its heading to
        // cross the normal marker. At the true bottom, explicitly select it.
        const remainingScroll = settingsPanelContent.scrollHeight
          - settingsPanelContent.clientHeight
          - settingsPanelContent.scrollTop;
        if (remainingScroll <= 3) {
          const finalSection = visibleSections[visibleSections.length - 1];
          if (finalSection?.id) setActive(finalSection.id);
          return;
        }

        // Pick the last section whose top is above the container's scroll marker.
        const headerHeight = headerEl instanceof HTMLElement ? headerEl.offsetHeight : 0;
        const containerRect = settingsPanelContent.getBoundingClientRect();
        const scrollTop = settingsPanelContent.scrollTop;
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

    settingsPanelContent.addEventListener('scroll', updateActiveFromScroll, { passive: true });
    window.addEventListener('resize', updateActiveFromScroll, { passive: true });

    settingsNav.dataset.bound = 'true';
    updateActiveFromScroll();
  }

  function setupSettings() {
    // Populate static options
    CONFIG.COLOR_OPTIONS.forEach(color => {
      if (!colorOptionsContainer) return;
      const swatch = document.createElement('div');
      swatch.className = 'color-option';
      swatch.style.backgroundColor = color;
      swatch.dataset.color = color;
      swatch.addEventListener('click', () => updateSetting('brandColor', color));
      colorOptionsContainer.appendChild(swatch);
    });

    // Add Custom Color Picker
    if (colorOptionsContainer) {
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
      colorInput.value = currentSettings.brandColor;
      colorInput.addEventListener('input', (e) => updateSetting('brandColor', e.target.value));
      
      customPicker.appendChild(colorInput);
      colorOptionsContainer.appendChild(customPicker);
    }

    const initialBgCount = 11;
    DEFAULTS.BACKGROUND_IMAGES.forEach((bg, index) => {
      if (!backgroundOptionsContainer) return;
      const thumb = document.createElement('div');
      thumb.className = 'background-option';
      thumb.style.backgroundImage = `url(${bg})`;
      thumb.dataset.bg = bg;
      thumb.addEventListener('click', () => {
        updateSetting('bgMode', 'static');
        updateSetting('background', bg);
      });
      
      if (index >= initialBgCount) {
        thumb.style.display = 'none';
        thumb.classList.add('hidden-bg-option');
      }
      
      backgroundOptionsContainer.appendChild(thumb);
    });

    if (DEFAULTS.BACKGROUND_IMAGES.length > initialBgCount) {
      const expandBtn = document.createElement('button');
      expandBtn.id = 'bg-expand-btn';
      expandBtn.innerHTML = `<i class="uil uil-angle-down"></i> Show ${DEFAULTS.BACKGROUND_IMAGES.length - initialBgCount} More`;
      expandBtn.style.cssText = 'grid-column: 1 / -1; padding: 12px; background: rgba(255,255,255,0.08); border: 1px solid rgba(255,255,255,0.1); color: #fff; border-radius: 8px; cursor: pointer; margin-top: 10px; font-size: 0.9rem; transition: all 0.2s;';
      expandBtn.addEventListener('mouseenter', () => expandBtn.style.background = 'rgba(255,255,255,0.15)');
      expandBtn.addEventListener('mouseleave', () => expandBtn.style.background = 'rgba(255,255,255,0.08)');
      
      let isExpanded = false;
      expandBtn.addEventListener('click', () => {
        isExpanded = !isExpanded;
        expandBtn.innerHTML = isExpanded 
          ? `<i class="uil uil-angle-up"></i> Show Less` 
          : `<i class="uil uil-angle-down"></i> Show ${DEFAULTS.BACKGROUND_IMAGES.length - initialBgCount} More`;

        document.querySelectorAll('.hidden-bg-option').forEach(el => {
          el.style.display = isExpanded ? '' : 'none';
          if (isExpanded) el.animate([{ opacity: 0, transform: 'scale(0.9)' }, { opacity: 1, transform: 'scale(1)' }], { duration: 300, easing: 'ease-out' });
        });
      });
      backgroundOptionsContainer.appendChild(expandBtn);
    }

    // Add the special shuffle card
    if (backgroundOptionsContainer) {
      const shuffleCard = document.createElement('div');
      shuffleCard.className = 'background-option shuffle-card';
      shuffleCard.dataset.bg = 'shuffle';
      shuffleCard.title = 'Shuffle Background on Refresh';
      shuffleCard.innerHTML = `<i class="uil uil-shuffle"></i>`;
      shuffleCard.addEventListener('click', () => {
        updateSetting('bgMode', 'shuffle');
        updateSetting('background', 'shuffle');
        setRandomBackgroundImage();
      });
      backgroundOptionsContainer.prepend(shuffleCard);
    }

    initSettingsSearchUI();
    initSettingsNavUI();

    if (exportDesignsBtn instanceof HTMLButtonElement && exportDesignsBtn.dataset.bound !== 'true') {
      exportDesignsBtn.addEventListener('click', openDesignExportModal);
      exportDesignsBtn.dataset.bound = 'true';
    }
    if (importDesignsInput instanceof HTMLInputElement && importDesignsInput.dataset.bound !== 'true') {
      importDesignsInput.addEventListener('change', importDesignsOnly);
      importDesignsInput.dataset.bound = 'true';
    }

    if (designSaveBtn instanceof HTMLButtonElement && designSaveBtn.dataset.bound !== 'true') {
      designSaveBtn.addEventListener('click', () => {
        const name = String(designNameInput?.value || '').trim();
        if (!name) {
          alert('Please enter a design name.');
          return;
        }

        const includeLinks = designIncludeLinksToggle ? (designIncludeLinksToggle.checked === true) : true;
        const includeWidgets = designIncludeWidgetsToggle ? (designIncludeWidgetsToggle.checked === true) : true;
        const snapshot = buildDesignSnapshot({ includeLinks, includeWidgets });
        snapshot.name = name;
        snapshot.preview = buildDesignPreviewDataUrl(snapshot);

        const list = loadDashboardDesigns();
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
        const saveResult = saveDashboardDesigns(trimmed);
        if (!saveResult?.ok) {
          alert(
            saveResult?.degraded
              ? 'Saved, but had to remove preview images to fit storage.'
              : 'Could not save this design (storage limit reached). Try turning off “Include apps & websites” and/or “Include widgets & layout”, or remove large custom backgrounds.'
          );
        }

        if (designNameInput instanceof HTMLInputElement) designNameInput.value = '';
        renderDesignsUI();
      });
      designSaveBtn.dataset.bound = 'true';
    }

    // Event Listeners
    settingsIcon.addEventListener('click', () => {
      renderLinkManagementUI();
      renderDesignsUI();
      if (settingsPanelContent) settingsPanelContent.scrollTop = 0;
      OneButtonEditor.closeWidgetSettingsPanel();
      settingsPanel.classList.add('open');
      settingsPanel.setAttribute('aria-hidden', 'false');
      if (typeof settingsSearchApplyQuery === 'function') settingsSearchApplyQuery(settingsSearchInput?.value || '');
      if (settingsSearchInput instanceof HTMLInputElement) settingsSearchInput.focus();
    });

    const closeSettings = () => {
      settingsPanel.classList.remove('open');
      settingsPanel.setAttribute('aria-hidden', 'true');

      if (typeof settingsSearchClearQuery === 'function') settingsSearchClearQuery({ focus: false });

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
      classicAppsEditMode = next === true;
      classicSitesEditMode = classicAppsEditMode === true;
      document.body.classList.toggle('classic-apps-edit', classicAppsEditMode === true);
      document.body.classList.toggle('classic-sites-edit', classicSitesEditMode === true);
      if (classicAppsEditMode !== true) clearClassicAppsDragState();
      generateApps();
      generateSites();

      if (classicAppsEditModeBtn instanceof HTMLButtonElement) {
        classicAppsEditModeBtn.innerHTML = classicAppsEditMode
          ? '<i class="uil uil-check" aria-hidden="true"></i> Exit Edit Mode'
          : '<i class="uil uil-edit" aria-hidden="true"></i> Enter Edit Mode';
        classicAppsEditModeBtn.setAttribute('aria-pressed', classicAppsEditMode ? 'true' : 'false');
      }

      const sitesEditToggle = document.getElementById('sites-edit-toggle');
      if (sitesEditToggle instanceof HTMLButtonElement) {
        sitesEditToggle.setAttribute('aria-pressed', classicAppsEditMode ? 'true' : 'false');
        const label = sitesEditToggle.querySelector('span');
        if (label) label.textContent = classicAppsEditMode ? 'done' : 'edit';
      }

      const banner = ensureClassicAppsEditBanner();
      if (banner instanceof HTMLElement) banner.style.display = classicAppsEditMode ? 'flex' : 'none';
    };

    settingsPanel.addEventListener('click', (e) => {
      if (e.target === settingsPanel) closeSettings();
    });
    if (settingsCloseBtnTop instanceof HTMLButtonElement) settingsCloseBtnTop.addEventListener('click', closeSettings);

    if (settingsPanel && settingsPanel.dataset.escapeBound !== 'true') {
      document.addEventListener('keydown', (event) => {
        if (event.key !== 'Escape') return;
        if (classicAppsEditMode === true && !settingsPanel.classList.contains('open')) {
          event.preventDefault();
          setClassicAppsEditMode(false);
          return;
        }
        if (!settingsPanel.classList.contains('open')) return;
        closeSettings();
      });
      settingsPanel.dataset.escapeBound = 'true';
    }
    bgDimSlider.addEventListener('input', (e) => updateSetting('bgDim', e.target.value));
    if (bgDimSlider) bgDimSlider.style.accentColor = 'var(--brand-color)';
    iconSizeSlider.addEventListener('input', (e) => updateSetting('iconSize', e.target.value));
    if (websiteIconToggle) websiteIconToggle.addEventListener('change', (e) => updateSetting('useWebsiteIcons', e.target.checked));

    if (searchEngineSelect instanceof HTMLSelectElement && searchEngineSelect.dataset.bound !== 'true') {
      searchEngineSelect.addEventListener('change', () => updateSetting('searchEngine', normalizeSearchEngineKey(searchEngineSelect.value)));
      searchEngineSelect.dataset.bound = 'true';
    }

    if (searchEngineSelectorToggle instanceof HTMLInputElement && searchEngineSelectorToggle.dataset.bound !== 'true') {
      searchEngineSelectorToggle.addEventListener('change', () => updateSetting('showSearchEngineSelector', searchEngineSelectorToggle.checked === true));
      searchEngineSelectorToggle.dataset.bound = 'true';
    }

    if (openaiApiKeyInput) {
      openaiApiKeyInput.addEventListener('change', (e) => updateSetting('geminiApiKey', e.target.value.trim()));
    }

    if (geminiKeyVisibilityBtn instanceof HTMLButtonElement && geminiKeyVisibilityBtn.dataset.bound !== 'true') {
      geminiKeyVisibilityBtn.addEventListener('click', () => {
        if (!(openaiApiKeyInput instanceof HTMLInputElement)) return;
        const isHidden = openaiApiKeyInput.type === 'password';
        openaiApiKeyInput.type = isHidden ? 'text' : 'password';

        const icon = geminiKeyVisibilityBtn.querySelector('i');
        if (icon instanceof HTMLElement) {
          icon.className = isHidden ? 'uil uil-eye-slash' : 'uil uil-eye';
        }
        geminiKeyVisibilityBtn.setAttribute('aria-label', isHidden ? 'Hide API key' : 'Show API key');
      });
      geminiKeyVisibilityBtn.dataset.bound = 'true';
    }
    exportSettingsBtn.addEventListener('click', exportSettings);
    if (resetDashboardBtn instanceof HTMLButtonElement && resetDashboardBtn.dataset.bound !== 'true') {
      resetDashboardBtn.addEventListener('click', resetUnifiedDashboard);
      resetDashboardBtn.dataset.bound = 'true';
    }
    if (searchCalendarLauncherToggle instanceof HTMLInputElement && searchCalendarLauncherToggle.dataset.bound !== 'true') {
      searchCalendarLauncherToggle.addEventListener('change', () => updateSetting('showCalendarSearchLauncher', searchCalendarLauncherToggle.checked === true));
      searchCalendarLauncherToggle.dataset.bound = 'true';
    }
    if (searchAiLauncherToggle instanceof HTMLInputElement && searchAiLauncherToggle.dataset.bound !== 'true') {
      searchAiLauncherToggle.addEventListener('change', () => updateSetting('showAiSearchLauncher', searchAiLauncherToggle.checked === true));
      searchAiLauncherToggle.dataset.bound = 'true';
    }
    const settingsEditModeBtn = document.getElementById('settings-edit-mode-btn');
    const hideFloatingEditToggle = document.getElementById('hide-floating-edit-toggle');
    if (settingsEditModeBtn instanceof HTMLButtonElement && settingsEditModeBtn.dataset.bound !== 'true') {
      settingsEditModeBtn.addEventListener('click', () => {
        OneButtonEditor.setEditMode(!OneButtonEditor.isEditMode);
        settingsPanel?.classList.remove('open');
      });
      settingsEditModeBtn.dataset.bound = 'true';
    }
    if (hideFloatingEditToggle instanceof HTMLInputElement && hideFloatingEditToggle.dataset.bound !== 'true') {
      hideFloatingEditToggle.addEventListener('change', () => updateSetting('hideFloatingEditButton', hideFloatingEditToggle.checked));
      hideFloatingEditToggle.dataset.bound = 'true';
    }
    OneButtonEditor.syncSettingsEditControls();
    if (deleteAllChatsBtn instanceof HTMLButtonElement) {
      deleteAllChatsBtn.addEventListener('click', () => AI_Chat.deleteAllChats());
    }
    importSettingsInput.addEventListener('change', importSettings);

    // Classic sites edit toggle (basic mode)
    const sitesEditToggle = document.getElementById('sites-edit-toggle');
    if (sitesEditToggle instanceof HTMLButtonElement && sitesEditToggle.dataset.bound !== 'true') {
      sitesEditToggle.addEventListener('click', () => {
        if (ONE_BUTTON_MODE) return;
        setClassicAppsEditMode(classicAppsEditMode !== true);
      });

      // Ensure it resets when switching modes.
      sitesEditToggle.setAttribute('aria-pressed', classicAppsEditMode ? 'true' : 'false');
      const label = sitesEditToggle.querySelector('span');
      if (label) label.textContent = classicAppsEditMode ? 'done' : 'edit';
      sitesEditToggle.dataset.bound = 'true';
    }

    // Classic apps edit mode entry (basic mode)
    if (classicAppsEditModeBtn instanceof HTMLButtonElement && classicAppsEditModeBtn.dataset.bound !== 'true') {
      classicAppsEditModeBtn.addEventListener('click', () => {
        if (ONE_BUTTON_MODE) return;
        const next = classicAppsEditMode !== true;
        if (next) closeSettings();
        setClassicAppsEditMode(next);
      });
      classicAppsEditModeBtn.dataset.bound = 'true';
    }

    const banner = ensureClassicAppsEditBanner();
    const doneBtn = banner?.querySelector?.('#classic-apps-edit-banner-done');
    if (doneBtn instanceof HTMLButtonElement && doneBtn.dataset.bound !== 'true') {
      doneBtn.addEventListener('click', () => setClassicAppsEditMode(false));
      doneBtn.dataset.bound = 'true';
    }

    // Sync initial state on load (and after mode switches/reloads).
    setClassicAppsEditMode(classicAppsEditMode === true);

    // Inject Cloud Sync UI
    if (exportSettingsBtn && exportSettingsBtn.parentNode) {
      const cloudSection = document.createElement('div');
      cloudSection.style.cssText = 'margin-bottom: 15px; background: rgba(255,255,255,0.04); padding: 20px; border-radius: 16px; border: 1px solid rgba(255,255,255,0.06); display: flex; flex-direction: column; gap: 15px;';
      cloudSection.innerHTML = `
        <div style="display:flex; justify-content:space-between; align-items:center;">
          <div style="display:flex; align-items:center; gap:12px;">
            <div style="width: 42px; height: 42px; border-radius: 12px; background: rgba(66, 133, 244, 0.1); display: flex; align-items: center; justify-content: center; color: #4285f4; border: 1px solid rgba(66, 133, 244, 0.2);">
                <img src="https://upload.wikimedia.org/wikipedia/commons/c/c1/Google_%22G%22_logo.svg" width="24" height="24">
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
      exportSettingsBtn.parentNode.insertBefore(cloudSection, exportSettingsBtn);
      CloudManager.statusEl = document.getElementById('cloud-status-text');
      CloudManager.userCardEl = document.getElementById('cloud-user-card');
      CloudManager.btnEl = document.getElementById('cloud-auth-btn');
      CloudManager.syncBtnEl = document.getElementById('cloud-sync-btn');
      CloudManager.uploadBtnEl = document.getElementById('cloud-upload-btn');
      CloudManager.uploadProgressEl = document.getElementById('cloud-upload-progress');
      
      CloudManager.btnEl.addEventListener('click', () => CloudManager.handleAuthClick());
      if (CloudManager.syncBtnEl) {
        CloudManager.syncBtnEl.addEventListener('click', () => CloudManager.downloadNow());
      }
      if (CloudManager.uploadBtnEl) {
        CloudManager.uploadBtnEl.addEventListener('click', () => CloudManager.uploadNow());
      }
      
      // Add hover effect
      CloudManager.btnEl.addEventListener('mouseenter', () => {
        CloudManager.btnEl.style.filter = 'brightness(1.2)';
      });
      CloudManager.btnEl.addEventListener('mouseleave', () => {
        CloudManager.btnEl.style.filter = 'none';
      });
    }

    // Inject Time Format Toggle + Interface Controls
    if (iconSizeSlider && iconSizeSlider.parentElement) {
      const originalSliderParent = iconSizeSlider.parentElement;
      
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
      iconSizeSlider.style.width = '100%';
      iconSizeSlider.style.accentColor = 'var(--brand-color)';
      sliderGroup.appendChild(iconSizeSlider);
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
      gridSizeSelect.value = String(OneButtonEditor.normalizeGridScale(currentSettings.gridSize ?? 0.5));
      gridSizeSelect.addEventListener('change', (e) => updateSetting('gridSize', Number(e.target.value)));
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
      labelVisibilitySelect.value = String(currentSettings.iconLabelVisibility || 'always');
      labelVisibilitySelect.addEventListener('change', (e) => updateSetting('iconLabelVisibility', e.target.value));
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
      labelColorInput.value = String(currentSettings.iconLabelColor || '#ffffff');
      labelColorInput.style.cssText = 'width: 44px; height: 28px; border: 1px solid rgba(255,255,255,0.18); background: transparent; border-radius: 8px; padding: 0; cursor: pointer;';
      labelColorInput.addEventListener('input', (e) => updateSetting('iconLabelColor', e.target.value));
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
      labelSizeSlider.value = String(Number(currentSettings.iconLabelSize) || 0.72);
      labelSizeSlider.style.width = '100%';
      labelSizeSlider.style.accentColor = 'var(--brand-color)';
      labelSizeSlider.addEventListener('input', (e) => updateSetting('iconLabelSize', Number(e.target.value)));
      labelSizeGroup.appendChild(labelSizeSlider);
      labelsRow.appendChild(labelSizeGroup);

      // Insert new elements and hide old slider parent
      originalSliderParent.insertAdjacentElement('afterend', timeFormatWrapper);
      timeFormatWrapper.insertAdjacentElement('afterend', slidersRow);
      slidersRow.insertAdjacentElement('afterend', togglesRow);
      togglesRow.insertAdjacentElement('afterend', labelsRow);
      originalSliderParent.style.display = 'none';

      document.getElementById('tf-12').addEventListener('click', () => updateSetting('timeFormat', '12'));
      document.getElementById('tf-24').addEventListener('click', () => updateSetting('timeFormat', '24'));
      document.getElementById('clock-color-toggle').addEventListener('change', (e) => updateSetting('clockColor', e.target.checked));
      document.getElementById('hide-footer-toggle').addEventListener('change', (e) => updateSetting('hideFooter', e.target.checked));
      document.getElementById('icon-label-bubble-toggle').addEventListener('change', (e) => updateSetting('iconLabelBubble', e.target.checked));
      
      applySetting('timeFormat', currentSettings.timeFormat || '12');
    }

    // Custom Background Playlist Events
    if (addBgUrlBtn) {
        addBgUrlBtn.addEventListener('click', () => {
            const url = newBgUrlInput.value.trim();
            if (url) {
                addCustomBackground(url);
                newBgUrlInput.value = '';
            }
        });
        newBgUrlInput?.addEventListener('keydown', (event) => {
            if (event.key === 'Enter') addBgUrlBtn.click();
        });
    }
    if (uploadBgBtn && bgFileInput) {
        uploadBgBtn.addEventListener('click', () => bgFileInput.click());
        bgFileInput.addEventListener('change', (e) => {
            Array.from(e.target.files).forEach(async (file) => {
                try {
                    const background = await prepareBackgroundUpload(file);
                    addCustomBackground(background);
                } catch (error) {
                    console.error('Failed to prepare background image:', error);
                    alert('That image could not be added. Please try a different PNG, JPG, or WebP file.');
                }
            });
            bgFileInput.value = ''; // Reset
        });
    }

    if (bgModeSelect) {
        bgModeSelect.addEventListener('change', (e) => {
            updateSetting('bgMode', e.target.value);
            startBackgroundCycle();
        });
    }
    if (bgIntervalSelect) {
        bgIntervalSelect.addEventListener('change', (e) => {
            updateSetting('bgInterval', e.target.value);
            startBackgroundCycle();
        });
    }

    // Re-apply settings to ensure visual state matches current configuration
    applySetting('brandColor', currentSettings.brandColor);
    if (currentSettings.bgMode === 'static') applySetting('background', currentSettings.background);
    applySetting('clockColor', currentSettings.clockColor);
    applySetting('centerApps', currentSettings.centerApps);
    applySetting('gridColumns', currentSettings.gridColumns);
    applySetting('gridSize', currentSettings.gridSize);
    applySetting('useWebsiteIcons', currentSettings.useWebsiteIcons);
    applySetting('iconLabelVisibility', currentSettings.iconLabelVisibility);
    applySetting('iconLabelBubble', currentSettings.iconLabelBubble);
    applySetting('iconLabelColor', currentSettings.iconLabelColor);
    applySetting('iconLabelSize', currentSettings.iconLabelSize);
    
    renderCustomBackgrounds();
    if (bgModeSelect) bgModeSelect.value = currentSettings.bgMode || 'static';
    if (bgIntervalSelect) bgIntervalSelect.value = currentSettings.bgInterval || 'refresh';
  }

  function readBlobAsDataUrl(blob) {
      return new Promise((resolve, reject) => {
          const reader = new FileReader();
          reader.onload = () => resolve(String(reader.result || ''));
          reader.onerror = () => reject(reader.error || new Error('Failed to read image.'));
          reader.readAsDataURL(blob);
      });
  }

  function loadBackgroundImage(file) {
      return new Promise((resolve, reject) => {
          const image = new Image();
          const objectUrl = URL.createObjectURL(file);
          image.onload = () => {
              URL.revokeObjectURL(objectUrl);
              resolve(image);
          };
          image.onerror = () => {
              URL.revokeObjectURL(objectUrl);
              reject(new Error('Unsupported image file.'));
          };
          image.src = objectUrl;
      });
  }

  async function prepareBackgroundUpload(file) {
      if (!(file instanceof Blob) || !(file.type || '').startsWith('image/')) {
          throw new Error('Only image files are supported.');
      }

      const image = await loadBackgroundImage(file);
      const maxDimension = 2560;
      const scale = Math.min(1, maxDimension / Math.max(image.naturalWidth, image.naturalHeight));
      const canvas = document.createElement('canvas');
      canvas.width = Math.max(1, Math.round(image.naturalWidth * scale));
      canvas.height = Math.max(1, Math.round(image.naturalHeight * scale));
      const context = canvas.getContext('2d');
      if (!context) throw new Error('Image processing is unavailable.');
      context.drawImage(image, 0, 0, canvas.width, canvas.height);

      const optimizedBlob = await new Promise((resolve, reject) => {
          canvas.toBlob(
              (blob) => blob ? resolve(blob) : reject(new Error('Failed to optimize image.')),
              'image/webp',
              0.86
          );
      });
      return readBlobAsDataUrl(optimizedBlob);
  }

  function addCustomBackground(url) {
      const previousBackgrounds = Array.isArray(currentSettings.customBackgrounds)
          ? currentSettings.customBackgrounds.slice()
          : [];
      const previousMode = currentSettings.bgMode;
      const previousBackground = currentSettings.background;
      const isFirstPicture = previousBackgrounds.length === 0;

      currentSettings.customBackgrounds = [...previousBackgrounds, url];
      if (isFirstPicture) {
          currentSettings.bgMode = 'static';
          currentSettings.background = url;
      }

      if (!saveAllSettings()) {
          currentSettings.customBackgrounds = previousBackgrounds;
          currentSettings.bgMode = previousMode;
          currentSettings.background = previousBackground;
          return false;
      }

      applySetting('customBackgrounds', currentSettings.customBackgrounds);
      if (isFirstPicture) {
          applySetting('bgMode', currentSettings.bgMode);
          applySetting('background', currentSettings.background);
      }
      renderCustomBackgrounds();
      return true;
  }

  function removeCustomBackground(index) {
      currentSettings.customBackgrounds.splice(index, 1);
      updateSetting('customBackgrounds', currentSettings.customBackgrounds);
      if (currentSettings.customBackgrounds.length === 0 && currentSettings.bgMode === 'cycle') {
          updateSetting('bgMode', 'static');
          startBackgroundCycle();
      }
      renderCustomBackgrounds();
  }

  function renderCustomBackgrounds() {
      if (!customBgList) return;
      customBgList.innerHTML = '';

      const list = currentSettings.customBackgrounds || [];
      const isCycle = currentSettings.bgMode === 'cycle';
      bgModeButtons.forEach((button) => {
          const mode = button.dataset.bgMode;
          button.classList.toggle('active', mode === currentSettings.bgMode || (mode === 'static' && !isCycle));
          button.disabled = mode === 'cycle' && list.length === 0;
      });
      bgIntervalRow?.classList.toggle('visible', isCycle);
      if (customBgStatus) {
          customBgStatus.textContent = list.length
              ? `${list.length} picture${list.length === 1 ? '' : 's'} added${isCycle ? ' · Slideshow is on' : ' · Select one below to use it'}`
              : 'No pictures added yet. Choose one or more pictures above to get started.';
      }
      
      list.forEach((bg, index) => {
          const thumb = document.createElement('div');
          thumb.className = 'background-option custom-bg-item';
          thumb.style.backgroundImage = `url(${bg})`;
          thumb.addEventListener('click', (e) => {
              if (e.target.closest('.custom-bg-delete')) return;
              updateSetting('bgMode', 'static');
              updateSetting('background', bg);
              startBackgroundCycle();
              renderCustomBackgrounds();
          });

          const delBtn = document.createElement('button');
          delBtn.className = 'custom-bg-delete';
          delBtn.type = 'button';
          delBtn.title = 'Remove picture';
          delBtn.setAttribute('aria-label', 'Remove picture');
          delBtn.innerHTML = '<i class="uil uil-trash-alt"></i>';
          delBtn.addEventListener('click', () => removeCustomBackground(index));
          
          thumb.appendChild(delBtn);
          customBgList.appendChild(thumb);
      });
  }

  function updateSetting(key, value) {
    currentSettings[key] = value;
    applySetting(key, value);
    saveAllSettings();
  }

  function cssColorToRgbTriplet(color) {
    const raw = String(color || '').trim();
    if (!raw) return null;

    const hexMatch = raw.match(/^#([0-9a-f]{3}|[0-9a-f]{6})$/i);
    if (hexMatch) {
      let hex = hexMatch[1].toLowerCase();
      if (hex.length === 3) {
        hex = hex.split('').map((ch) => ch + ch).join('');
      }
      const r = Number.parseInt(hex.slice(0, 2), 16);
      const g = Number.parseInt(hex.slice(2, 4), 16);
      const b = Number.parseInt(hex.slice(4, 6), 16);
      if ([r, g, b].some((n) => !Number.isFinite(n))) return null;
      return `${r},${g},${b}`;
    }

    const rgbMatch = raw.match(/^rgba?\(\s*([0-9.]+)\s*,\s*([0-9.]+)\s*,\s*([0-9.]+)(?:\s*,\s*([0-9.]+))?\s*\)$/i);
    if (rgbMatch) {
      const r = Math.max(0, Math.min(255, Number(rgbMatch[1])));
      const g = Math.max(0, Math.min(255, Number(rgbMatch[2])));
      const b = Math.max(0, Math.min(255, Number(rgbMatch[3])));
      if ([r, g, b].some((n) => !Number.isFinite(n))) return null;
      return `${Math.round(r)},${Math.round(g)},${Math.round(b)}`;
    }

    return null;
  }

  function cssColorToRgba(color, alpha = 1) {
    const triplet = cssColorToRgbTriplet(color) || '94,129,255';
    const a = Math.max(0, Math.min(1, Number(alpha)));
    return `rgba(${triplet},${a})`;
  }

  function applySetting(key, value) {
    const root = document.documentElement;
    switch (key) {
      case 'brandColor':
        root.style.setProperty('--brand-color', value);
        {
          const triplet = cssColorToRgbTriplet(value);
          if (triplet) root.style.setProperty('--brand-rgb', triplet);
        }
        let colorMatch = false;
        document.querySelectorAll('.color-option').forEach(el => {
          if (el.dataset.color) {
            const match = el.dataset.color === value;
            el.classList.toggle('active', match);
            if (match) colorMatch = true;
          }
        });
        // Highlight custom picker if no preset matches
        document.querySelectorAll('.color-option:not([data-color])').forEach(el => {
          el.classList.toggle('active', !colorMatch);
        });
        break;
      case 'background':
        // Only apply image if it's a URL, not the 'shuffle' keyword
        if (value && value !== 'shuffle') {
          document.body.style.backgroundImage = `url(${value})`;
        }
        // Highlight active background in presets
        document.querySelectorAll('.background-option').forEach(el => el.classList.toggle('active', el.dataset.bg === value));
        break;
      case 'bgDim':
        root.style.setProperty('--bg-dim', value);
        bgDimSlider.value = value;
        break;
      case 'iconSize':
        root.style.setProperty('--icon-size', `${value}rem`);
        iconSizeSlider.value = value;
        break;
      case 'dashboardMode':
        break;
      case 'useWebsiteIcons':
        if (websiteIconToggle) websiteIconToggle.checked = (value === true || value === 'true');
        generateApps();
        break;
      case 'geminiApiKey':
        openaiApiKeyInput.value = value;
        AI_Chat.init(); // Re-initialize chat if key changes
        break;
      case 'aiModel':
        if (aiModelSelect) aiModelSelect.value = value;
        break;
      case 'searchEngine':
        {
          const normalized = normalizeSearchEngineKey(value);
          if (searchEngineSelect instanceof HTMLSelectElement) {
            searchEngineSelect.value = normalized;
          }
          document.querySelectorAll('.search-wrapper').forEach((wrapper) => refreshSearchEngineUiForWrapper(wrapper));
        }
        break;
      case 'showSearchEngineSelector':
        {
          const enabled = value !== false && value !== 'false';
          if (searchEngineSelectorToggle instanceof HTMLInputElement) {
            searchEngineSelectorToggle.checked = enabled;
          }
          document.querySelectorAll('.search-wrapper').forEach((wrapper) => refreshSearchEngineUiForWrapper(wrapper));
        }
        break;
      case 'showCalendarSearchLauncher':
      case 'showAiSearchLauncher':
        syncSearchLauncherVisibility();
        break;
      case 'hideFloatingEditButton':
        {
          const hidden = value === true || value === 'true';
          document.body.classList.toggle('hide-floating-edit-button', hidden);
          const toggle = document.getElementById('hide-floating-edit-toggle');
          if (toggle instanceof HTMLInputElement) toggle.checked = hidden;
        }
        break;
      case 'timeFormat':
        updateTime();
        if (weatherDataCache) renderWeatherDetails();
        const btn12 = document.getElementById('tf-12');
        const btn24 = document.getElementById('tf-24');
        if (btn12 && btn24) {
             btn12.style.background = value === '12' ? 'rgba(255,255,255,0.2)' : 'transparent';
             btn24.style.background = value === '24' ? 'rgba(255,255,255,0.2)' : 'transparent';
        }
        break;
      case 'clockColor':
        const timeEl = document.getElementById("header-time");
        const dateEl = document.getElementById("header-date");
        const isColored = value === true || value === 'true';
        if (timeEl) timeEl.style.color = isColored ? 'var(--brand-color)' : '';
        if (dateEl) dateEl.style.color = isColored ? 'var(--brand-color)' : '';
        document.querySelectorAll('#apps .one-button-time-widget[data-id], #apps .one-button-date-widget[data-id]').forEach((widgetEl) => {
          OneButtonEditor.applyWidgetSettings(widgetEl);
        });
        
        // Also apply to "Websites I've Made" header
        const sitesTitle = document.getElementById('sites-title') || document.querySelector('#sites h2') || Array.from(document.querySelectorAll('h2')).find(h => h.textContent.includes('Websites'));
        if (sitesTitle) sitesTitle.style.color = isColored ? 'var(--brand-color)' : '';
        
        const toggle = document.getElementById('clock-color-toggle');
        if (toggle) toggle.checked = isColored;
        break;
      case 'centerApps':
        const container = document.getElementById('container');
        if (container) {
          if (value === true || value === 'true') container.classList.add('centered-layout');
          else container.classList.remove('centered-layout');
        }
        const centerToggle = document.getElementById('center-apps-toggle');
        if (centerToggle) centerToggle.checked = (value === true || value === 'true');
        break;
      case 'gridColumns':
        root.style.setProperty('--grid-columns', value);
        break;
      case 'gridSize':
        {
          const normalizedScale = OneButtonEditor.normalizeGridScale(value);
          OneButtonEditor.setGridScale(normalizedScale);
          const gridSizeSelect = document.getElementById('grid-size-select');
          if (gridSizeSelect) gridSizeSelect.value = String(normalizedScale);
        }
        break;
      case 'bgMode':
        if (bgModeSelect) bgModeSelect.value = value;
        break;
      case 'bgInterval':
        if (bgIntervalSelect) bgIntervalSelect.value = value;
        break;
      case 'iconLabelVisibility':
        {
          const normalized = String(value || 'always').trim().toLowerCase();
          const resolved = ['always', 'hover', 'hidden'].includes(normalized) ? normalized : 'always';
          document.body.classList.remove(
            'icon-label-visibility-always',
            'icon-label-visibility-hover',
            'icon-label-visibility-hidden'
          );
          document.body.classList.add(`icon-label-visibility-${resolved}`);
          const select = document.getElementById('icon-label-visibility-select');
          if (select instanceof HTMLSelectElement) select.value = resolved;
        }
        break;
      case 'iconLabelBubble':
        {
          const enabled = value === true || value === 'true';
          document.body.classList.toggle('icon-label-no-bubble', !enabled);
          const toggle = document.getElementById('icon-label-bubble-toggle');
          if (toggle instanceof HTMLInputElement) toggle.checked = enabled;
        }
        break;
      case 'iconLabelColor':
        {
          const color = String(value || '').trim();
          const isHex = /^#(?:[0-9a-f]{3}|[0-9a-f]{6})$/i.test(color);
          if (isHex) root.style.setProperty('--icon-label-color', color);
          else root.style.removeProperty('--icon-label-color');
          const input = document.getElementById('icon-label-color-input');
          if (input instanceof HTMLInputElement && isHex) input.value = color;
        }
        break;
      case 'iconLabelSize':
        {
          const numeric = Number(value);
          const clamped = Number.isFinite(numeric) ? Math.max(0.55, Math.min(1.1, numeric)) : 0.72;
          root.style.setProperty('--icon-label-font-size', `${clamped}rem`);
          const slider = document.getElementById('icon-label-size-slider');
          if (slider instanceof HTMLInputElement) slider.value = String(clamped);
        }
        break;
      case 'hideFooter': {
        const shouldHide = value === true || value === 'true';
        const infoSection = document.getElementById('info-section');
        if (infoSection instanceof HTMLElement) infoSection.hidden = shouldHide;
        const footerToggle = document.getElementById('hide-footer-toggle');
        if (footerToggle instanceof HTMLInputElement) footerToggle.checked = shouldHide;
        break;
      }
    }
  }

  function loadAllSettings() {
    const mode = getModeToken();
    const globalSaved = loadStoredSettings(STORAGE_KEYS.GLOBAL_SETTINGS);
    const modeSaved = loadStoredSettings(STORAGE_KEYS.MODE_SETTINGS[mode]);

    currentSettings = { ...CONFIG.DEFAULT_SETTINGS, ...modeSaved, ...globalSaved };

    // Validate dashboard mode
    currentSettings.dashboardMode = 'widgets';

    // Validate AI Model (reset if invalid/deprecated)
    if (!CONFIG.AI_MODELS[currentSettings.aiModel]) {
      currentSettings.aiModel = CONFIG.DEFAULT_SETTINGS.aiModel;
    }

    // Backward compatibility for old 'shuffle' setting
    if (currentSettings.background === 'shuffle' && currentSettings.bgMode === 'static') {
        currentSettings.bgMode = 'shuffle';
    }

    Object.entries(currentSettings).forEach(([key, value]) => applySetting(key, value));
    // Choose the slideshow image after applying the stored static background.
    startBackgroundCycle();
  }

  function startBackgroundCycle() {
      if (bgCycleIntervalId) clearInterval(bgCycleIntervalId);
      
      const mode = currentSettings.bgMode;
      const interval = currentSettings.bgInterval;

      if (mode === 'shuffle') {
          // Shuffle Presets
          // If we just loaded, pick one. If interval is time-based, set timer.
          if (interval === 'refresh') {
             // Already handled by initial load if we want, or we can force it here
             setRandomBackgroundImage();
          } else {
             setRandomBackgroundImage(); // Set one immediately
             bgCycleIntervalId = setInterval(setRandomBackgroundImage, Math.max(1000, parseInt(interval) || 60000));
          }
      } else if (mode === 'cycle') {
          // Cycle Custom Playlist
          const list = currentSettings.customBackgrounds;
          if (!list || list.length === 0) return;

          const pickRandomCustom = () => {
              const bg = list[Math.floor(Math.random() * list.length)];
              applySetting('background', bg);
          };

          if (interval === 'refresh') {
              pickRandomCustom();
          } else {
              pickRandomCustom();
              bgCycleIntervalId = setInterval(pickRandomCustom, Math.max(1000, parseInt(interval) || 60000));
          }
      }
      // 'static' mode does nothing here
  }

  function saveAllSettings() {
    const mode = getModeToken();
    const globalToSave = {};
    const modeToSave = {};
    Object.entries(currentSettings).forEach(([key, value]) => {
      if (GLOBAL_SETTING_KEYS.has(key)) globalToSave[key] = value;
      else modeToSave[key] = value;
    });

    globalToSave.dashboardMode = 'widgets';

    try {
      localStorage.setItem(STORAGE_KEYS.GLOBAL_SETTINGS, JSON.stringify(globalToSave));
      localStorage.setItem(STORAGE_KEYS.MODE_SETTINGS[mode], JSON.stringify(modeToSave));
      localStorage.setItem(LOCAL_META_KEYS.LAST_MODIFIED, String(Date.now()));
      CloudManager.scheduleSave();
      return true;
    } catch (error) {
      const isQuotaError = error?.name === 'QuotaExceededError' || error?.name === 'NS_ERROR_DOM_QUOTA_REACHED';
      console.error('Failed to save dashboard settings:', error);
      alert(isQuotaError
        ? 'This background is too large for browser storage. Try a smaller image or remove an existing custom background.'
        : 'Your dashboard settings could not be saved. Please try again.');
      return false;
    }
  }

  function exportSettings() {
    const globalSettings = loadStoredSettings(STORAGE_KEYS.GLOBAL_SETTINGS);
    const classicSettings = loadStoredSettings(STORAGE_KEYS.MODE_SETTINGS.classic);
    const widgetsSettings = loadStoredSettings(STORAGE_KEYS.MODE_SETTINGS.widgets);
    const classicApps = safeParseJson(localStorage.getItem(STORAGE_KEYS.MODE_APPS.classic) || 'null', []);
    const classicSites = safeParseJson(localStorage.getItem(STORAGE_KEYS.MODE_SITES.classic) || 'null', []);
    const widgetsApps = safeParseJson(localStorage.getItem(STORAGE_KEYS.MODE_APPS.widgets) || 'null', []);
    const widgetsSites = safeParseJson(localStorage.getItem(STORAGE_KEYS.MODE_SITES.widgets) || 'null', []);
    const widgetSettings = safeParseJson(localStorage.getItem(ONE_BUTTON_WIDGET_SETTINGS_KEY) || 'null', {});
    const widgetLayout = safeParseJson(localStorage.getItem(ONE_BUTTON_LAYOUT_KEY) || 'null', {});
    const designs = loadDashboardDesigns();

    const settingsToExport = {
      version: 2,
      globalSettings,
      modes: {
        classic: {
          settings: classicSettings,
          apps: classicApps,
          sites: classicSites,
        },
        widgets: {
          settings: widgetsSettings,
          apps: widgetsApps,
          sites: widgetsSites,
          widgetSettings,
          widgetLayout,
          responsiveLayout: localStorage.getItem('dashboard_classic_responsive_layout') === '1',
        },
      },
      chatHistory: safeParseJson(localStorage.getItem('dashboard_chat_histories'), []),
      designs,
      timestamp: Date.now(),
    };
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(settingsToExport, null, 2));
    const downloadAnchorNode = document.createElement('a');
    downloadAnchorNode.setAttribute("href", dataStr);
    downloadAnchorNode.setAttribute("download", "dashboard_settings.json");
    document.body.appendChild(downloadAnchorNode);
    downloadAnchorNode.click();
    downloadAnchorNode.remove();
  }

  function resetUnifiedDashboard() {
    const confirmed = confirm(
      'Reset this dashboard to its defaults?\n\nThis removes your current shortcuts, widget layout, designs, appearance settings, and local chat history. Export a backup first if you may want them later.'
    );
    if (!confirmed) return;

    const defaultApps = DEFAULTS.APPS.map((app) => ({ ...app }));
    localStorage.setItem(STORAGE_KEYS.GLOBAL_SETTINGS, JSON.stringify({ dashboardMode: 'widgets' }));
    localStorage.setItem(STORAGE_KEYS.MODE_SETTINGS.widgets, JSON.stringify({}));
    localStorage.setItem(STORAGE_KEYS.MODE_APPS.widgets, JSON.stringify(defaultApps));
    localStorage.setItem(STORAGE_KEYS.MODE_SITES.widgets, JSON.stringify([]));
    localStorage.setItem(ONE_BUTTON_LAYOUT_KEY, JSON.stringify(buildClassicDashboardWidgetLayout(defaultApps)));
    localStorage.setItem(ONE_BUTTON_WIDGET_SETTINGS_KEY, JSON.stringify(applyClassicWidgetAppearancePreset({}, defaultApps)));
    localStorage.setItem('dashboard_classic_responsive_layout', '1');
    localStorage.removeItem(DASHBOARD_DESIGNS_KEY);
    localStorage.removeItem('dashboard_chat_histories');
    localStorage.setItem('dashboard_unified_migration_v1', String(Date.now()));
    localStorage.setItem('dashboard_unified_migration_v2', String(Date.now()));
    localStorage.setItem('dashboard_unified_migration_v3', String(Date.now()));
    localStorage.setItem('dashboard_unified_migration_v4', String(Date.now()));
    localStorage.setItem('dashboard_unified_migration_v5', String(Date.now()));
    localStorage.setItem('dashboard_unified_migration_v6', String(Date.now()));
    localStorage.setItem('dashboard_unified_migration_v7', String(Date.now()));
    localStorage.setItem('dashboard_unified_migration_v8', String(Date.now()));
    localStorage.setItem(LOCAL_META_KEYS.LAST_MODIFIED, String(Date.now()));
    localStorage.setItem(LOCAL_META_KEYS.CLOUD_PUSH_ON_START, '1');
    location.reload();
  }
  
  function validateSettingsData(imported) {
    const isRecord = (value) => !!value && typeof value === 'object' && !Array.isArray(value);
    const fail = () => { throw new Error('Invalid dashboard backup. Your saved dashboard has not been changed.'); };
    if (!isRecord(imported)) fail();
    if (!['settings', 'apps', 'sites', 'globalSettings', 'modes', 'widgetSettings', 'widgetLayout', 'chatHistory', 'designs']
      .some((key) => Object.hasOwn(imported, key))) fail();
    const checkSettings = (settings) => {
      if (!isRecord(settings)) fail();
      if (Object.hasOwn(settings, 'customBackgrounds')
        && (!Array.isArray(settings.customBackgrounds) || !settings.customBackgrounds.every((item) => typeof item === 'string'))) fail();
    };
    const checkSection = (section) => {
      if (!isRecord(section)) fail();
      if (Object.hasOwn(section, 'settings')) checkSettings(section.settings);
      for (const key of ['apps', 'sites']) {
        if (Object.hasOwn(section, key) && (!Array.isArray(section[key]) || !section[key].every(isRecord))) fail();
      }
      if (Object.hasOwn(section, 'widgetSettings')
        && (!isRecord(section.widgetSettings) || !Object.values(section.widgetSettings).every(isRecord))) fail();
      if (Object.hasOwn(section, 'widgetLayout')) {
        if (!isRecord(section.widgetLayout)) fail();
        for (const layout of Object.values(section.widgetLayout)) {
          if (!isRecord(layout) || !['x', 'y', 'w', 'h'].every((key) => Number.isFinite(Number(layout[key])))
            || Number(layout.w) <= 0 || Number(layout.h) <= 0) fail();
        }
      }
    };
    checkSection(imported);
    if (Object.hasOwn(imported, 'globalSettings')) checkSettings(imported.globalSettings);
    if (Object.hasOwn(imported, 'modes')) {
      if (!isRecord(imported.modes)) fail();
      Object.values(imported.modes).forEach(checkSection);
    }
    if (Object.hasOwn(imported, 'chatHistory') && (!Array.isArray(imported.chatHistory)
      || !imported.chatHistory.every((chat) => isRecord(chat) && Array.isArray(chat.messages)
        && chat.messages.every((message) => isRecord(message) && typeof message.content === 'string')))) fail();
    if (Object.hasOwn(imported, 'designs') && !Array.isArray(imported.designs)) fail();
  }

  function applySettingsData(imported) {
    // Validate everything before the first write, and roll back a failed restore
    // (including storage quota errors) instead of leaving a half-imported save.
    validateSettingsData(imported);
    const previous = new Map(Object.keys(localStorage).filter((key) => key.startsWith('dashboard_'))
      .map((key) => [key, localStorage.getItem(key)]));
    try {
      applyValidatedSettingsData(imported);
    } catch (error) {
      // Free changed values first. Restoring a larger old value while a newer,
      // larger value is still present can otherwise hit the same quota again.
      Object.keys(localStorage).filter((key) => key.startsWith('dashboard_')
        && (!previous.has(key) || localStorage.getItem(key) !== previous.get(key)))
        .forEach((key) => localStorage.removeItem(key));
      previous.forEach((value, key) => {
        if (localStorage.getItem(key) !== value) localStorage.setItem(key, value);
      });
      throw error;
    }
  }

  function applyValidatedSettingsData(imported) {

    // v2: separated classic/widgets storage + global settings.
    if (imported.version === 2 || imported.globalSettings || imported.modes) {
      const currentModeToken = getModeToken();
      const globalNext = imported.globalSettings && typeof imported.globalSettings === 'object' ? imported.globalSettings : null;
      const importedMode = normalizeDashboardMode(
        (globalNext?.dashboardMode ?? loadStoredSettings(STORAGE_KEYS.GLOBAL_SETTINGS)?.dashboardMode ?? CONFIG.DEFAULT_SETTINGS.dashboardMode)
      );
      const desiredModeToken = 'widgets';

      if (globalNext) {
        localStorage.setItem(STORAGE_KEYS.GLOBAL_SETTINGS, JSON.stringify({ ...globalNext, dashboardMode: importedMode }));
      }

      const classic = imported.modes?.classic;
      if (classic && typeof classic === 'object') {
        if (classic.settings && typeof classic.settings === 'object') {
          localStorage.setItem(STORAGE_KEYS.MODE_SETTINGS.classic, JSON.stringify(classic.settings));
        }
        if (Array.isArray(classic.apps)) {
          localStorage.setItem(STORAGE_KEYS.MODE_APPS.classic, JSON.stringify(classic.apps));
        }
        if (Array.isArray(classic.sites)) {
          localStorage.setItem(STORAGE_KEYS.MODE_SITES.classic, JSON.stringify(classic.sites));
        }
      }

      const widgets = imported.modes?.widgets;
      if (widgets && typeof widgets === 'object') {
        if (widgets.settings && typeof widgets.settings === 'object') {
          // Center Apps belonged to the retired split layout. Unified imports
          // always use the responsive widget grid instead.
          localStorage.setItem(STORAGE_KEYS.MODE_SETTINGS.widgets, JSON.stringify({ ...widgets.settings, centerApps: true }));
        }

        const importedWidgetApps = Array.isArray(widgets.apps) ? widgets.apps
          : safeParseJson(localStorage.getItem(STORAGE_KEYS.MODE_APPS.widgets), []);
        const importedWidgetSites = Array.isArray(widgets.sites) ? widgets.sites
          : safeParseJson(localStorage.getItem(STORAGE_KEYS.MODE_SITES.widgets), []);
        const hasLegacySideWebsites = importedWidgetSites.length > 0
          || widgets.settings?.centerApps === false
          || widgets.settings?.centerApps === 'false';
        const unifiedWidgetApps = convertSitesToWidgetApps(importedWidgetApps, importedWidgetSites);
        localStorage.setItem(STORAGE_KEYS.MODE_APPS.widgets, JSON.stringify(unifiedWidgetApps));
        localStorage.setItem(STORAGE_KEYS.MODE_SITES.widgets, JSON.stringify([]));

        if (hasLegacySideWebsites) {
          // Old Center Apps = off saves kept websites in a separate side rail
          // with tiny layout entries. Convert every one into a normal shortcut
          // and rebuild the complete responsive grid.
          localStorage.setItem(ONE_BUTTON_LAYOUT_KEY, JSON.stringify(buildClassicDashboardWidgetLayout(unifiedWidgetApps)));
          localStorage.setItem(
            ONE_BUTTON_WIDGET_SETTINGS_KEY,
            JSON.stringify(applyClassicWidgetAppearancePreset(widgets.widgetSettings || {}, unifiedWidgetApps))
          );
          localStorage.setItem('dashboard_classic_responsive_layout', '1');
        } else {
          if (widgets.widgetSettings && typeof widgets.widgetSettings === 'object') {
            localStorage.setItem(ONE_BUTTON_WIDGET_SETTINGS_KEY, JSON.stringify(widgets.widgetSettings));
          }
          if (widgets.widgetLayout && typeof widgets.widgetLayout === 'object') {
            localStorage.setItem(ONE_BUTTON_LAYOUT_KEY, JSON.stringify(widgets.widgetLayout));
            if (widgets.responsiveLayout === true) localStorage.setItem('dashboard_classic_responsive_layout', '1');
            else localStorage.removeItem('dashboard_classic_responsive_layout');
          }
        }
      }

      // Older exports/cloud saves may still point at Classic. Convert that active dashboard
      // into widget shortcuts before forcing the unified mode.
      if (importedMode === 'classic') {
        const classicSettingsForMigration = loadStoredSettings(STORAGE_KEYS.MODE_SETTINGS.classic);
        const widgetsSettingsForMigration = loadStoredSettings(STORAGE_KEYS.MODE_SETTINGS.widgets);
        const classicAppsForMigration = safeParseJson(localStorage.getItem(STORAGE_KEYS.MODE_APPS.classic) || 'null', []);
        const classicSitesForMigration = safeParseJson(localStorage.getItem(STORAGE_KEYS.MODE_SITES.classic) || 'null', []);
        restoreClassicDashboardAsWidgets(
          classicSettingsForMigration,
          widgetsSettingsForMigration,
          classicAppsForMigration,
          classicSitesForMigration
        );
      }
      const unifiedGlobal = loadStoredSettings(STORAGE_KEYS.GLOBAL_SETTINGS);
      unifiedGlobal.dashboardMode = 'widgets';
      localStorage.setItem(STORAGE_KEYS.GLOBAL_SETTINGS, JSON.stringify(unifiedGlobal));

      if (imported.chatHistory) {
        localStorage.setItem('dashboard_chat_histories', JSON.stringify(imported.chatHistory));
      }

      if (Array.isArray(imported.designs)) {
        const result = saveDashboardDesigns(imported.designs);
        if (!result.ok) throw result.error || new Error('Could not restore designs.');
      }

      const importedTimestamp = Number(imported?.timestamp);
      const appliedTimestamp = (Number.isFinite(importedTimestamp) && importedTimestamp > 0) ? importedTimestamp : Date.now();
      localStorage.setItem(LOCAL_META_KEYS.LAST_MODIFIED, String(appliedTimestamp));

      if (desiredModeToken !== currentModeToken) {
        location.reload();
        return;
      }

      // Rebuild from the restored save so old widgets, timers and event handlers
      // cannot survive and write themselves back into the imported layout.
      location.reload();
      return;
    }

    // Route legacy backups through the same storage-only transaction. Rendering
    // individual settings here used to mutate/save the old layout mid-import.
    const globalNext = { ...loadStoredSettings(STORAGE_KEYS.GLOBAL_SETTINGS), dashboardMode: 'widgets' };
    const settingsNext = { ...loadStoredSettings(STORAGE_KEYS.MODE_SETTINGS.widgets) };
    Object.entries(imported.settings || {}).forEach(([key, value]) => {
      if (!Object.hasOwn(CONFIG.DEFAULT_SETTINGS, key) || key === 'dashboardMode') return;
      if (GLOBAL_SETTING_KEYS.has(key)) globalNext[key] = value;
      else settingsNext[key] = value;
    });
    const widgets = { settings: settingsNext };
    for (const key of ['apps', 'sites', 'widgetSettings', 'widgetLayout', 'responsiveLayout']) {
      if (Object.hasOwn(imported, key)) widgets[key] = imported[key];
    }
    applyValidatedSettingsData({
      version: 2, globalSettings: globalNext, modes: { widgets },
      ...(Object.hasOwn(imported, 'chatHistory') ? { chatHistory: imported.chatHistory } : {}),
      ...(Object.hasOwn(imported, 'designs') ? { designs: imported.designs } : {}),
      timestamp: imported.timestamp,
    });
  }

  function importSettings(event) {
    const file = event.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const imported = JSON.parse(e.target.result);
        applySettingsData(imported);
      } catch (err) {
        alert(err?.name === 'QuotaExceededError'
          ? 'This backup does not fit in browser storage. Your previous saved dashboard has been kept.'
          : 'Error: Invalid settings file. Your previous saved dashboard has been kept.');
      }
    };
    reader.readAsText(file);
    event.target.value = ''; // Reset file input
  }

  // ------------------------------
  // WEATHER WIDGET
  // ------------------------------
  let weatherDataCache = null;
  let weatherIsLoading = false;

  function setWeatherWidgetLoading(isLoading) {
    const next = !!isLoading;
    weatherIsLoading = next;

    const widgets = getWeatherWidgets();
    if (widgets.length === 0) return;

    widgets.forEach((widgetEl) => {
      const infoEl = getWeatherInfoElement(widgetEl);
      const errorEl = getWeatherErrorElement(widgetEl);
      if (errorEl instanceof HTMLElement) {
        errorEl.textContent = next ? '' : errorEl.textContent;
      }

      widgetEl.classList.toggle('weather-is-loading', next);

      if (!(infoEl instanceof HTMLElement)) return;

      if (next && !weatherDataCache) {
        infoEl.innerHTML = `
          <div class="weather-loading" role="status" aria-live="polite">
            <i class="uil uil-spinner-alt" aria-hidden="true"></i>
            <span>Loading weather...</span>
          </div>
        `;
      } else if (!next && !weatherDataCache && infoEl.querySelector('.weather-loading')) {
        infoEl.textContent = '';
      }

      if (!widgetEl.style.display || widgetEl.style.display === 'none') {
        widgetEl.style.display = 'flex';
      }
    });
  }

  function getWeatherWidgets() {
    const widgets = OneButtonEditor.getWidgetsByType('weather');
    if (widgets.length > 0) return widgets;
    const fallback = document.getElementById('weather-widget');
    return fallback ? [fallback] : [];
  }

  function isClassicWeatherWidget(widgetEl) {
    return !ONE_BUTTON_MODE
      && widgetEl instanceof HTMLElement
      && widgetEl.id === 'weather-widget'
      && !widgetEl.classList.contains('one-button-weather-widget');
  }

  function getWeatherInfoElement(widgetEl) {
    return widgetEl?.querySelector('.weather-info, #weather-info') || null;
  }

  function getWeatherErrorElement(widgetEl) {
    return widgetEl?.querySelector('.weather-error, #weather-error') || null;
  }

  function getWeatherWidgetSettings(widgetId = ONE_BUTTON_WEATHER_WIDGET_ID) {
    // Classic weather (top-right pill) must not share Advanced widget settings/storage.
    if (!ONE_BUTTON_MODE) {
      return {
        view: 'summary',
        temperatureUnit: 'c',
        autoDetailBySize: false,
        detailLevel: 'compact',
      };
    }
    return OneButtonEditor.getWidgetSettings(widgetId, 'weather');
  }

  function formatTemperature(valueCelsius, widgetId = '') {
    return formatWeatherTemperature(valueCelsius, widgetId);
    const numericCelsius = Number(valueCelsius);
    if (!Number.isFinite(numericCelsius)) return '-';
    const fallbackWidgetId = String(getWeatherWidgets()[0]?.dataset?.id || '').trim() || ONE_BUTTON_WEATHER_WIDGET_ID;
    const settings = getWeatherWidgetSettings(widgetId || fallbackWidgetId);
    if (settings.temperatureUnit === 'f') {
      const fahrenheit = (numericCelsius * 9 / 5) + 32;
      return `${Math.round(fahrenheit)}°F`;
    }
    return `${Math.round(Number(valueCelsius))}°C`;
  }

  function formatWeatherTemperature(valueCelsius, widgetId = '') {
    const numericCelsius = Number(valueCelsius);
    if (!Number.isFinite(numericCelsius)) return '-';
    const fallbackWidgetId = String(getWeatherWidgets()[0]?.dataset?.id || '').trim() || ONE_BUTTON_WEATHER_WIDGET_ID;
    const settings = getWeatherWidgetSettings(widgetId || fallbackWidgetId);
    if (settings.temperatureUnit === 'f') {
      const fahrenheit = (numericCelsius * 9 / 5) + 32;
      return `${Math.round(fahrenheit)}\u00B0F`;
    }
    return `${Math.round(numericCelsius)}\u00B0C`;
  }

  function getCurrentWeatherHourlySnapshot() {
    const hourly = weatherDataCache?.hourly;
    if (!hourly || !Array.isArray(hourly.time)) return null;
    const now = new Date();
    let currentHourIndex = hourly.time.findIndex((time) => new Date(time) >= now);
    if (currentHourIndex < 0) currentHourIndex = 0;
    return {
      humidity: hourly.relativehumidity_2m?.[currentHourIndex],
      feelsLike: hourly.apparent_temperature?.[currentHourIndex],
      rainChance: hourly.precipitation_probability?.[currentHourIndex],
      uvIndex: hourly.uv_index?.[currentHourIndex],
    };
  }

  function getWeatherDetailLevel(widgetEl, settings) {
    if (!settings || settings.autoDetailBySize === false) {
      const fixed = String(settings?.detailLevel || 'normal');
      return ['compact', 'normal', 'detailed'].includes(fixed) ? fixed : 'normal';
    }

    const widgetId = String(widgetEl?.dataset?.id || '').trim();
    const layout = widgetId ? OneButtonEditor.layoutById[widgetId] : null;
    let w = Math.max(1, Math.round(Number(layout?.w) || 0));
    let h = Math.max(1, Math.round(Number(layout?.h) || 0));
    const sizeToken = String(widgetEl?.dataset?.size || '').trim();
    const sizeMatch = /^(\d+)x(\d+)$/.exec(sizeToken);
    if ((!Number.isFinite(w) || w <= 0) && sizeMatch) {
      w = Math.max(1, Number(sizeMatch[1]));
    }
    if ((!Number.isFinite(h) || h <= 0) && sizeMatch) {
      h = Math.max(1, Number(sizeMatch[2]));
    }
    w = Math.max(1, w || 1);
    h = Math.max(1, h || 1);
    const area = w * h;

    if ((w >= 3 && h >= 2) || (area >= 6 && h >= 2)) return 'detailed';
    if (area >= 4) return 'normal';
    return 'compact';
  }

  function setWeatherDetailClasses(widgetEl, detailLevel) {
    if (!(widgetEl instanceof HTMLElement)) return;
    widgetEl.classList.remove('weather-detail-compact', 'weather-detail-normal', 'weather-detail-detailed');
    widgetEl.classList.add(`weather-detail-${detailLevel}`);
    widgetEl.dataset.weatherRenderDetail = detailLevel;
  }

  function renderWeatherSummaryForWidget(widgetEl) {
    if (!weatherDataCache || !(widgetEl instanceof HTMLElement)) return;
    const currentWeather = weatherDataCache?.current_weather;
    if (!currentWeather) return;
    const infoEl = getWeatherInfoElement(widgetEl);
    if (!(infoEl instanceof HTMLElement)) return;

    // Classic mode weather pill: always temp + icon, no layout/settings coupling.
    if (isClassicWeatherWidget(widgetEl)) {
      const { temperature, weathercode, is_day } = currentWeather;
      const { icon, description, color } = getWeatherDetails(weathercode, is_day);
      setWeatherDetailClasses(widgetEl, 'compact');
      infoEl.innerHTML = `
        <div class="weather-icon"><i class="uil ${icon}" style="color: ${color}"></i></div>
        <div class="weather-text">
          <div class="weather-temp">${formatWeatherTemperature(temperature, 'classic-weather')}</div>
          <div class="weather-desc">${description}</div>
        </div>
      `;
      return;
    }

    const widgetId = String(widgetEl?.dataset?.id || '').trim() || ONE_BUTTON_WEATHER_WIDGET_ID;
    const layout = widgetId ? OneButtonEditor.layoutById[widgetId] : null;
    let w = Math.max(1, Math.round(Number(layout?.w) || 0));
    let h = Math.max(1, Math.round(Number(layout?.h) || 0));
    const sizeToken = String(widgetEl?.dataset?.size || '').trim();
    const sizeMatch = /^(\d+)x(\d+)$/.exec(sizeToken);
    if ((!Number.isFinite(w) || w <= 0) && sizeMatch) {
      w = Math.max(1, Number(sizeMatch[1]));
    }
    if ((!Number.isFinite(h) || h <= 0) && sizeMatch) {
      h = Math.max(1, Number(sizeMatch[2]));
    }
    w = Math.max(1, w || 1);
    h = Math.max(1, h || 1);
    const area = w * h;

    const settings = getWeatherWidgetSettings(widgetId);
    const view = String(settings.view || 'summary').trim().toLowerCase();

    if (view === 'hourly') {
      setWeatherDetailClasses(widgetEl, 'normal');
      const hourly = weatherDataCache?.hourly;
      const times = hourly?.time;
      const temps = hourly?.temperature_2m;
      const codes = hourly?.weathercode;
      const days = hourly?.is_day;
      if (!Array.isArray(times) || !Array.isArray(temps) || !Array.isArray(codes)) {
        // fallback to summary
      } else {
        const now = new Date();
        let startIndex = times.findIndex((time) => new Date(time) >= now);
        if (startIndex < 0) startIndex = 0;

        const { temperature, weathercode, is_day } = currentWeather;
        const { icon, description, color } = getWeatherDetails(weathercode, is_day);
        const timeOpts = currentSettings.timeFormat === '24'
          ? { hour: '2-digit', minute: '2-digit', hour12: false }
          : { hour: 'numeric', minute: '2-digit', hour12: true };

        const cols = w <= 1 ? 1 : 2;
        const itemCount = Math.max(3, Math.min(10, area >= 10 ? 10 : (area >= 6 ? 8 : (area >= 4 ? 6 : 4))));
        const items = Array.from({ length: itemCount }).map((_, offset) => {
          const index = startIndex + offset;
          if (index >= times.length) return null;
          const when = new Date(times[index]);
          const label = when.toLocaleTimeString([], timeOpts).replace(/:\d{2}\s?/, (match) => match);
          const iconDetails = getWeatherDetails(Number(codes[index]), (Array.isArray(days) ? days[index] : 1) === 1);
          return {
            label,
            temp: formatWeatherTemperature(Number(temps[index]), widgetId),
            icon: iconDetails.icon,
            color: iconDetails.color,
          };
        }).filter(Boolean);

        infoEl.innerHTML = `
          <div class="weather-hourly-now">
            <div class="weather-hourly-now-main">
              <div class="weather-icon"><i class="uil ${icon}" style="color: ${color}"></i></div>
              <div class="weather-hourly-now-copy">
                <div class="weather-temp">${formatWeatherTemperature(temperature, widgetId)}</div>
                <div class="weather-desc">${description}</div>
              </div>
            </div>
          </div>
          <div class="weather-hourly-scroll">
            <div class="weather-hourly-grid" style="--weather-hourly-cols:${cols};">
              ${items.map((item) => `
                <div class="weather-hourly-item">
                  <span class="weather-hourly-time">${item.label}</span>
                  <span class="weather-hourly-temp"><i class="uil ${item.icon}" style="color: ${item.color}; margin-right: 6px;"></i>${item.temp}</span>
                </div>
              `).join('')}
            </div>
          </div>
        `;
        return;
      }
    }

    if (view === 'forecast') {
      setWeatherDetailClasses(widgetEl, 'normal');
      const daily = weatherDataCache?.daily;
      const codes = daily?.weathercode;
      const highs = daily?.temperature_2m_max;
      const lows = daily?.temperature_2m_min;
      const rainMax = daily?.precipitation_probability_max;
      const sunrise = daily?.sunrise;
      if (!Array.isArray(codes) || !Array.isArray(highs) || !Array.isArray(lows)) {
        // fallback to summary
      } else {
        const maxByArea = area >= 10 ? 5 : (area >= 7 ? 4 : 3);
        const maxByHeight = h <= 3 ? 3 : (h <= 4 ? 4 : 5);
        const maxByWidth = w <= 2 ? 3 : (w <= 3 ? 4 : 5);
        const dayCount = Math.min(maxByArea, maxByHeight, maxByWidth, 5, codes.length, highs.length, lows.length);
        const now = new Date();
        const dayLabelOpts = { weekday: 'short' };
        const tightHeader = h <= 3 || area <= 6;

        const dayRows = Array.from({ length: dayCount }).map((_, index) => {
          const date = Array.isArray(sunrise) && sunrise[index] ? new Date(sunrise[index]) : now;
          const name = index === 0 ? 'Today' : date.toLocaleDateString([], dayLabelOpts);
          const details = getWeatherDetails(Number(codes[index]), true);
          const hi = formatWeatherTemperature(Number(highs[index]), widgetId);
          const lo = formatWeatherTemperature(Number(lows[index]), widgetId);
          const rain = Array.isArray(rainMax) && Number.isFinite(Number(rainMax[index]))
            ? `${Math.round(Number(rainMax[index]))}%`
            : '';

          return `
            <div class="weather-forecast-day">
              <div class="weather-forecast-left">
                <i class="uil ${details.icon}" style="color: ${details.color}"></i>
                <div class="weather-forecast-name">${name}</div>
              </div>
              <div class="weather-forecast-temps">
                ${(!tightHeader && rain) ? `<span style="opacity:0.7;">${rain}</span>` : ''}
                <span class="weather-forecast-hi">${hi}</span>
                <span class="weather-forecast-lo">${lo}</span>
              </div>
            </div>
          `;
        }).join('');

        const { temperature, weathercode, is_day } = currentWeather;
        const { icon, description, color } = getWeatherDetails(weathercode, is_day);

        infoEl.innerHTML = `
          <div class="weather-forecast-now">
            <div class="weather-forecast-now-main">
              <div class="weather-icon"><i class="uil ${icon}" style="color: ${color}"></i></div>
              <div class="weather-forecast-now-copy">
                <div class="weather-temp">${formatWeatherTemperature(temperature, widgetId)}</div>
                ${tightHeader ? '' : `<div class="weather-desc">${description}</div>`}
              </div>
            </div>
          </div>
          <div class="weather-forecast-scroll">
            <div class="weather-forecast-days">${dayRows}</div>
          </div>
        `;
        return;
      }
    }

    const { temperature, weathercode, is_day } = currentWeather;
    const { icon, description, color } = getWeatherDetails(weathercode, is_day);

    if (settings.classicStyle === true) {
      setWeatherDetailClasses(widgetEl, 'normal');
      infoEl.innerHTML = `
        <div class="weather-icon"><i class="uil ${icon}" style="color: ${color}"></i></div>
        <div class="weather-main-copy">
          <div class="weather-temp">${formatWeatherTemperature(temperature, widgetId)}</div>
          <div class="weather-desc">${description}</div>
        </div>
      `;
      return;
    }

    bgModeButtons.forEach((button) => {
        button.addEventListener('click', () => {
            const mode = button.dataset.bgMode;
            if (mode === 'cycle' && !(currentSettings.customBackgrounds || []).length) return;
            updateSetting('bgMode', mode);
            startBackgroundCycle();
            renderCustomBackgrounds();
        });
    });

    // Basic weather widget: temperature + symbol only.
    setWeatherDetailClasses(widgetEl, 'compact');
    infoEl.innerHTML = `
      <div class="weather-temp">${formatWeatherTemperature(temperature, widgetId)}</div>
      <div class="weather-icon"><i class="uil ${icon}" style="color: ${color}"></i></div>
    `;
  }

  function renderWeatherSummaryFromCache() {
    if (!weatherDataCache || !weatherDataCache.current_weather) return;
    getWeatherWidgets().forEach((widgetEl) => {
      const infoEl = getWeatherInfoElement(widgetEl);
      const errorEl = getWeatherErrorElement(widgetEl);
      if (!(infoEl instanceof HTMLElement)) return;
      renderWeatherSummaryForWidget(widgetEl);

      if (errorEl instanceof HTMLElement) {
        errorEl.textContent = '';
      }

      widgetEl.style.display = 'flex';
      widgetEl.style.cursor = 'pointer';
      if (ONE_BUTTON_MODE && widgetEl.classList.contains('one-button-weather-widget')) {
        OneButtonEditor.applyWidgetSettings(widgetEl);
      } else {
        widgetEl.style.background = 'rgba(0, 0, 0, 0.4)';
        widgetEl.style.backdropFilter = 'blur(4px)';
        widgetEl.style.padding = '6px 12px';
        widgetEl.style.borderRadius = '10px';
        widgetEl.style.border = '1px solid rgba(255,255,255,0.1)';
      }
    });
  }

  async function getWeatherData(lat, lon) {
    const weatherWidgets = getWeatherWidgets();
    if (weatherWidgets.length === 0) return;

    try {
      setWeatherWidgetLoading(true);
      const apiUrl = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true&hourly=temperature_2m,weathercode,is_day,relativehumidity_2m,apparent_temperature,precipitation_probability,uv_index,surface_pressure,visibility&daily=weathercode,temperature_2m_max,temperature_2m_min,precipitation_probability_max,sunrise,sunset&timezone=auto`;
      const response = await fetch(apiUrl, { signal: AbortSignal.timeout(15000) });
      if (!response.ok) throw new Error(`Weather fetch failed: ${response.status}`);
      const data = await response.json();
      weatherDataCache = data;

      renderWeatherSummaryFromCache();
      setWeatherWidgetLoading(false);
    } catch (err) {
      setWeatherWidgetLoading(false);
      weatherWidgets.forEach((widgetEl) => {
        const errorEl = getWeatherErrorElement(widgetEl);
        if (errorEl instanceof HTMLElement) {
          errorEl.textContent = "Could not fetch weather data.";
        }
        widgetEl.style.display = 'flex';
      });
    }
  }

  function getWeatherDetails(code, isDay) {
    // From WMO Weather interpretation codes
    if ([0, 1].includes(code)) return { icon: isDay ? 'uil-sun' : 'uil-moon', description: 'Clear sky', color: isDay ? '#ffb74d' : '#90a4ae' };
    if ([2].includes(code)) return { icon: isDay ? 'uil-cloud-sun' : 'uil-cloud-moon', description: 'Partly cloudy', color: isDay ? '#ffd54f' : '#b0bec5' };
    if ([3].includes(code)) return { icon: 'uil-cloud', description: 'Overcast', color: '#b0bec5' };
    if ([45, 48].includes(code)) return { icon: 'uil-cloud-wind', description: 'Fog', color: '#78909c' };
    if ([51, 53, 55, 56, 57].includes(code)) return { icon: 'uil-cloud-showers', description: 'Drizzle', color: '#4fc3f7' };
    if ([61, 63, 65, 66, 67].includes(code)) return { icon: 'uil-cloud-showers-heavy', description: 'Rain', color: '#29b6f6' };
    if ([71, 73, 75, 77].includes(code)) return { icon: 'uil-snowflake', description: 'Snow', color: '#e1f5fe' };
    if ([80, 81, 82].includes(code)) return { icon: 'uil-cloud-rain', description: 'Rain showers', color: '#4fc3f7' };
    if ([85, 86].includes(code)) return { icon: 'uil-snowflake-alt', description: 'Snow showers', color: '#e1f5fe' };
    if ([95, 96, 99].includes(code)) return { icon: 'uil-thunderstorm', description: 'Thunderstorm', color: '#ba68c8' };
    return { icon: 'uil-question-circle', description: 'Unknown', color: '#ffffff' };
  }

  function createWeatherPanel() {
    let panel = document.getElementById('weather-panel');
    if (!panel) {
      panel = document.createElement('div');
      panel.id = 'weather-panel';
      
      // Inject styles for scrollbars and interactions
      const style = document.createElement('style');
      style.textContent = `
        #weather-panel::-webkit-scrollbar { width: 6px; }
        #weather-panel::-webkit-scrollbar-track { background: transparent; }
        #weather-panel::-webkit-scrollbar-thumb { background: rgba(255,255,255,0.2); border-radius: 3px; }
        #weather-panel::-webkit-scrollbar-thumb:hover { background: rgba(255,255,255,0.3); }
        .hourly-scroll::-webkit-scrollbar { height: 4px; }
        .hourly-scroll::-webkit-scrollbar-track { background: transparent; }
        .hourly-scroll::-webkit-scrollbar-thumb { background: rgba(255,255,255,0.2); border-radius: 2px; }
        .daily-row:hover { background: rgba(255,255,255,0.08) !important; transform: translateX(5px); }
        .daily-row { transition: all 0.2s ease; }
      `;
      panel.appendChild(style);

      panel.style.cssText = `
        position: fixed; top: 0; right: -450px; width: 400px; height: 100%;
        background: rgba(15, 15, 20, 0.5); backdrop-filter: blur(20px);
        -webkit-backdrop-filter: blur(20px);
        border-left: 1px solid rgba(255, 255, 255, 0.1);
        box-shadow: -10px 0 30px rgba(0,0,0,0.5); z-index: 2000;
        transition: right 0.4s cubic-bezier(0.19, 1, 0.22, 1);
        padding: 30px; overflow-y: auto;
        color: #fff; display: flex; flex-direction: column; gap: 25px;
        font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
      `;
      panel.innerHTML = `
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 10px;">
          <div>
            <h2 style="margin: 0; font-size: 1.8rem; font-weight: 600; letter-spacing: -0.5px;">Weather</h2>
            <div style="font-size: 0.9rem; opacity: 0.6; margin-top: 2px;">Local Forecast</div>
          </div>
          <button id="weather-close-btn" style="background: rgba(255,255,255,0.1); border: none; color: #fff; width: 36px; height: 36px; border-radius: 50%; display: flex; align-items: center; justify-content: center; cursor: pointer; transition: background 0.2s;"><i class="uil uil-times" style="font-size: 1.2rem;"></i></button>
        </div>
        <div id="weather-details-content" style="display: flex; flex-direction: column; gap: 25px;">Loading...</div>
      `;
      document.body.appendChild(panel);
      
      const closeBtn = document.getElementById('weather-close-btn');
      closeBtn.addEventListener('mouseenter', () => closeBtn.style.background = 'rgba(255,255,255,0.2)');
      closeBtn.addEventListener('mouseleave', () => closeBtn.style.background = 'rgba(255,255,255,0.1)');
      closeBtn.addEventListener('click', () => {
        panel.style.right = '-450px';
      });

      // Close when clicking outside
      document.addEventListener('click', (e) => {
        const clickedWeatherWidget = e.target instanceof Element
          ? e.target.closest('.one-button-weather-widget, #weather-widget')
          : null;
        if (panel.style.right === '0px' && !panel.contains(e.target) && !clickedWeatherWidget) {
          panel.style.right = '-450px';
        }
      });
    }
    return panel;
  }

  function showWeatherPanel() {
    const panel = createWeatherPanel();
    renderWeatherDetails();
    panel.scrollTop = 0;
    panel.style.right = '0px';
  }

  function renderWeatherDetails() {
    const content = document.getElementById('weather-details-content');
    if (!weatherDataCache || !content) return;
    
    const current = weatherDataCache.current_weather;
    const hourly = weatherDataCache.hourly;
    const daily = weatherDataCache.daily;
    
    const now = new Date();
    let currentHourIndex = hourly.time.findIndex(t => new Date(t) >= now);
    if (currentHourIndex === -1) currentHourIndex = 0;

    const humidity = hourly.relativehumidity_2m[currentHourIndex];
    const feelsLike = hourly.apparent_temperature[currentHourIndex];
    const precip = hourly.precipitation_probability[currentHourIndex];
    const uv = hourly.uv_index[currentHourIndex];
    const pressure = hourly.surface_pressure[currentHourIndex];
    const visibility = hourly.visibility[currentHourIndex];
    
    const timeOpts = currentSettings.timeFormat === '24' 
      ? {hour: '2-digit', minute:'2-digit', hour12: false}
      : {hour: 'numeric', minute:'2-digit', hour12: true};

    const sunriseTime = new Date(daily.sunrise[0]).toLocaleTimeString([], timeOpts);
    const sunsetTime = new Date(daily.sunset[0]).toLocaleTimeString([], timeOpts);

    let html = '';
    
    // Current
    const curDetails = getWeatherDetails(current.weathercode, current.is_day);
    html += `
      <div style="text-align: center; padding: 35px 20px; background: linear-gradient(180deg, rgba(255,255,255,0.05) 0%, rgba(255,255,255,0.01) 100%); border-radius: 24px; border: 1px solid rgba(255,255,255,0.08); position: relative; overflow: hidden; box-shadow: 0 10px 40px rgba(0,0,0,0.2);">
        <div style="position: absolute; top: -80px; right: -80px; width: 200px; height: 200px; background: ${curDetails.color}; filter: blur(100px); opacity: 0.15; border-radius: 50%;"></div>
        
        <div style="display: flex; flex-direction: column; align-items: center; gap: 5px; position: relative; z-index: 1;">
             <i class="uil ${curDetails.icon}" style="font-size: 5rem; filter: drop-shadow(0 0 30px rgba(0,0,0,0.3)); color: ${curDetails.color}; margin-bottom: 5px;"></i>
             <div style="font-size: 5rem; font-weight: 800; letter-spacing: -3px; line-height: 1; text-shadow: 0 5px 20px rgba(0,0,0,0.3);">${formatWeatherTemperature(current.temperature)}</div>
             <div style="font-size: 1.4rem; font-weight: 500; opacity: 0.9; margin-top: 5px; letter-spacing: 0.5px;">${curDetails.description}</div>
             <div style="font-size: 0.95rem; opacity: 0.6; margin-top: 5px; font-weight: 500;">Feels like ${formatWeatherTemperature(feelsLike)}</div>
        </div>
        
        <div style="margin-top: 30px; padding-top: 25px; border-top: 1px solid rgba(255,255,255,0.08); display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px;">
            <div class="weather-stat">
                <span class="stat-label">Wind</span>
                <span class="stat-value"><i class="uil uil-wind" style="color: #81c784;"></i> ${current.windspeed} <small>km/h</small></span>
            </div>
            <div class="weather-stat">
                <span class="stat-label">Humidity</span>
                <span class="stat-value"><i class="uil uil-tear" style="color: #4fc3f7;"></i> ${humidity}%</span>
            </div>
            <div class="weather-stat">
                <span class="stat-label">Rain</span>
                <span class="stat-value"><i class="uil uil-umbrella" style="color: #90a4ae;"></i> ${precip}%</span>
            </div>
            <div class="weather-stat">
                <span class="stat-label">UV Index</span>
                <span class="stat-value"><i class="uil uil-sun" style="color: #ffb74d;"></i> ${uv}</span>
            </div>
            <div class="weather-stat">
                <span class="stat-label">Visibility</span>
                <span class="stat-value"><i class="uil uil-eye" style="color: #e0e0e0;"></i> ${(visibility/1000).toFixed(1)} <small>km</small></span>
            </div>
            <div class="weather-stat">
                <span class="stat-label">Pressure</span>
                <span class="stat-value"><i class="uil uil-tachometer-fast-alt" style="color: #ba68c8;"></i> ${pressure} <small>hPa</small></span>
            </div>
        </div>
      </div>
      
      <div style="display: flex; gap: 15px; margin-top: 5px;">
        <div style="flex: 1; background: rgba(255,255,255,0.03); padding: 15px; border-radius: 16px; display: flex; align-items: center; justify-content: space-between; border: 1px solid rgba(255,255,255,0.05);">
            <div style="display: flex; flex-direction: column;">
                <span style="font-size: 0.8rem; opacity: 0.6;">Sunrise</span>
                <span style="font-size: 1.1rem; font-weight: 600;">${sunriseTime}</span>
            </div>
            <i class="uil uil-sunset" style="font-size: 1.8rem; color: #ffb74d;"></i>
        </div>
        <div style="flex: 1; background: rgba(255,255,255,0.03); padding: 15px; border-radius: 16px; display: flex; align-items: center; justify-content: space-between; border: 1px solid rgba(255,255,255,0.05);">
            <div style="display: flex; flex-direction: column;">
                <span style="font-size: 0.8rem; opacity: 0.6;">Sunset</span>
                <span style="font-size: 1.1rem; font-weight: 600;">${sunsetTime}</span>
            </div>
            <i class="uil uil-moonset" style="font-size: 1.8rem; color: #90a4ae;"></i>
        </div>
      </div>
    `;
    
    // Hourly
    html += `
        <div>
            <h3 style="margin: 0 0 20px 0; font-size: 0.9rem; font-weight: 700; opacity: 0.6; text-transform: uppercase; letter-spacing: 1.5px;">Hourly</h3>
            <div class="hourly-scroll" style="display: flex; overflow-x: auto; gap: 15px; padding-bottom: 10px; scroll-behavior: smooth;">
    `;
    
    for(let i = currentHourIndex; i < currentHourIndex + 24 && i < hourly.time.length; i++) {
      const time = new Date(hourly.time[i]);
      const temp = hourly.temperature_2m[i];
      const code = hourly.weathercode[i];
      const isDay = hourly.is_day[i];
      const precip = hourly.precipitation_probability[i];
      const details = getWeatherDetails(code, isDay);
      
      let hourDisplay;
      if (currentSettings.timeFormat === '24') {
        hourDisplay = `${time.getHours().toString().padStart(2, '0')}:00`;
      } else {
        const h = time.getHours();
        const ampm = h >= 12 ? 'PM' : 'AM';
        const h12 = h % 12 || 12;
        hourDisplay = `${h12} ${ampm}`;
      }

      html += `
        <div style="min-width: 65px; display: flex; flex-direction: column; align-items: center; gap: 12px;">
          <div style="font-size: 0.85rem; opacity: 0.5; font-weight: 500;">${hourDisplay}</div>
          <div style="background: rgba(255,255,255,0.03); width: 55px; padding: 15px 0; border-radius: 30px; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 5px; border: 1px solid rgba(255,255,255,0.05);">
              <i class="uil ${details.icon}" style="font-size: 1.5rem; color: ${details.color};"></i>
              <div style="font-weight: 700; font-size: 1.1rem;">${formatWeatherTemperature(temp)}</div>
              <div style="font-size: 0.75rem; color: #4fc3f7; font-weight: 500; display: flex; align-items: center; gap: 1px; margin-top: 2px;" title="Chance of Rain">
                <i class="uil uil-raindrops"></i> ${precip}%
              </div>
          </div>
        </div>
      `;
    }
    html += `</div></div>`;
    
    // Daily
    html += `
        <div>
            <h3 style="margin: 0 0 20px 0; font-size: 0.9rem; font-weight: 700; opacity: 0.6; text-transform: uppercase; letter-spacing: 1.5px;">Forecast</h3>
            <div style="display: flex; flex-direction: column; gap: 12px;">
    `;
    
    for(let i = 0; i < daily.time.length; i++) {
      const date = new Date(daily.time[i]);
      const max = daily.temperature_2m_max[i];
      const min = daily.temperature_2m_min[i];
      const code = daily.weathercode[i];
      const precip = daily.precipitation_probability_max[i];
      const details = getWeatherDetails(code, 1);
      const dayName = date.toLocaleDateString('en-GB', { weekday: 'long' });
      
      html += `
        <div class="daily-row" style="display: flex; justify-content: space-between; align-items: center; padding: 15px 20px; background: rgba(255,255,255,0.02); border-radius: 18px; border: 1px solid rgba(255,255,255,0.03);">
          <div style="width: 90px; font-weight: 600; font-size: 1rem;">${dayName}</div>
          <div style="flex: 1; display: flex; align-items: center; justify-content: center; gap: 10px;">
            <i class="uil ${details.icon}" style="font-size: 1.4rem; color: ${details.color};"></i>
          </div>
          <div style="width: 70px; display: flex; align-items: center; justify-content: center; gap: 4px; opacity: 0.8;" title="Chance of Rain">
            <i class="uil uil-raindrops" style="color: #4fc3f7;"></i>
            <span style="font-size: 0.9rem; font-weight: 500;">${precip}%</span>
          </div>
          <div style="width: 80px; text-align: right;">
            <span style="font-weight: 700; font-size: 1.1rem;">${formatWeatherTemperature(max)}</span> 
            <span style="opacity: 0.4; font-size: 1rem; margin-left: 8px;">${formatWeatherTemperature(min)}</span>
          </div>
        </div>
      `;
    }
    html += `</div></div>`;
    
    content.innerHTML = html;
  }

  function getLocation() {
    if (getWeatherWidgets().length === 0) return;
    setWeatherWidgetLoading(true);
    if (navigator.geolocation) {
      let finished = false;
      const showLocationError = (error) => {
        if (finished) return;
        finished = true;
        clearTimeout(locationTimeout);
        setWeatherWidgetLoading(false);
        getWeatherWidgets().forEach((widgetEl) => {
          const errorEl = getWeatherErrorElement(widgetEl);
          if (errorEl instanceof HTMLElement) {
            errorEl.textContent = error?.code === 1 ? 'Location blocked' : 'Location unavailable';
            errorEl.title = error?.code === 1
              ? 'Enable location access in your browser, then reload to see weather.'
              : 'Your location could not be found. Reload to try again.';
          }
          widgetEl.style.display = 'block';
        });
      };
      // The native timeout may not run while a permission prompt is unanswered.
      const locationTimeout = setTimeout(() => showLocationError({ code: 3 }), 12000);
      navigator.geolocation.getCurrentPosition(
        (position) => {
          clearTimeout(locationTimeout);
          finished = true;
          getWeatherData(position.coords.latitude, position.coords.longitude);
        },
        showLocationError,
        { timeout: 10000, maximumAge: 300000 }
      );
    } else {
      setWeatherWidgetLoading(false);
      getWeatherWidgets().forEach((widgetEl) => {
        const errorEl = getWeatherErrorElement(widgetEl);
        if (errorEl instanceof HTMLElement) {
          errorEl.textContent = "Geolocation is not supported by this browser.";
        }
        widgetEl.style.display = 'block';
      });
    }
  }

  if (weatherWidget && !ONE_BUTTON_MODE) {
    weatherWidget.addEventListener('click', () => {
      if (weatherDataCache) showWeatherPanel();
    });
  }

  // ------------------------------
  // RANDOM BACKGROUND
  // ------------------------------
  function setRandomBackgroundImage() {
    const randomBgUrl = DEFAULTS.BACKGROUND_IMAGES[Math.floor(Math.random() * DEFAULTS.BACKGROUND_IMAGES.length)];
    // Preload the image to prevent flickering and use the transition
    const tempImage = new Image();
    tempImage.src = randomBgUrl;
    tempImage.onload = () => {
      document.body.style.backgroundImage = `url(${randomBgUrl})`;
    };
  }

  // ------------------------------
  // DRAGGABLE GRID
  // ------------------------------
  function initDraggableGrid() {
    if (typeof window.Sortable !== 'function') {
      loadExternalScriptOnce('https://cdn.jsdelivr.net/npm/sortablejs@1.15.6/Sortable.min.js', 'Sortable')
        .then(() => initDraggableGrid())
        .catch((error) => console.warn('Drag-and-drop controls could not be loaded:', error));
      return;
    }
    if (!(appsLoop instanceof HTMLElement) || appsLoop.dataset.sortableBound === 'true') return;
    appsLoop.dataset.sortableBound = 'true';

    // Inject style for swap highlight
    if (!document.getElementById('sortable-swap-style')) {
      const style = document.createElement('style');
      style.id = 'sortable-swap-style';
      style.textContent = `.sortable-swap-highlight { box-shadow: inset 0 0 0 2px var(--brand-color, #fff); border-radius: 12px; }`;
      document.head.appendChild(style);
    }

    new window.Sortable(appsLoop, {
      animation: 150,
      swap: true,
      swapClass: 'sortable-swap-highlight',
      onEnd: (evt) => {
        const newOrder = Array.from(evt.to.children).map(item => item.dataset.id);
        
        // Reorder the APPS array based on the new DOM order
        APPS.sort((a, b) => newOrder.indexOf(a.id) - newOrder.indexOf(b.id));

        saveLinks();
      }
    });

    if (sitesList && sitesList.dataset.sortableBound !== 'true') {
      sitesList.dataset.sortableBound = 'true';
      new window.Sortable(sitesList, {
        animation: 150,
        swap: true,
        swapClass: 'sortable-swap-highlight',
        onEnd: (evt) => {
          const newOrder = Array.from(evt.to.children).map(item => item.dataset.id);
          SITES.sort((a, b) => newOrder.indexOf(a.url) - newOrder.indexOf(b.url));
          saveLinks();
        }
      });
    }
  }

  // ------------------------------
  // CALENDAR MANAGER
  // ------------------------------
  const CalendarManager = {
    currentDate: new Date(),
    selectedDate: new Date(),
    events: [],
    searchResults: [],
    view: 'month',
    searchQuery: '',
    searchTimer: null,
    eventsRequestId: 0,
    searchRequestId: 0,

    eventDate(value) {
      // Google all-day dates are local calendar dates, not UTC timestamps.
      if (/^\d{4}-\d{2}-\d{2}$/.test(value || '')) {
        const [year, month, day] = value.split('-').map(Number);
        return new Date(year, month - 1, day);
      }
      return new Date(value);
    },

    eventOverlapsDay(event, day) {
      const start = this.eventDate(event.start?.dateTime || event.start?.date);
      const end = this.eventDate(event.end?.dateTime || event.end?.date);
      const dayStart = new Date(day.getFullYear(), day.getMonth(), day.getDate());
      const dayEnd = new Date(day.getFullYear(), day.getMonth(), day.getDate() + 1);
      return start < dayEnd && (end > dayStart || (end.getTime() === start.getTime() && start >= dayStart));
    },

    getPrimaryWidget() {
      return OneButtonEditor.getCalendarPrimaryWidget();
    },

    getPrimaryContentElement() {
      const widget = this.getPrimaryWidget();
      return widget?.querySelector('.calendar-content, #calendar-content') || null;
    },

    getPrimarySearchElements() {
      const widget = this.getPrimaryWidget();
      if (!(widget instanceof HTMLElement)) return { searchToggle: null, searchContainer: null, searchInput: null };
      return {
        searchToggle: widget.querySelector('.calendar-search-toggle, #calendar-search-toggle'),
        searchContainer: widget.querySelector('.calendar-search-container, #calendar-search-container'),
        searchInput: widget.querySelector('.calendar-search-input, #calendar-search-input'),
      };
    },

    syncClones() {
      if (!ONE_BUTTON_MODE) return;
      if (typeof OneButtonEditor.syncCalendarWidgetClones === 'function') {
        OneButtonEditor.syncCalendarWidgetClones();
      }
    },
    
    init() {
      if (!this.getPrimaryWidget()) return;
      this.render();
      this.fetchEvents();
    },

    async fetchEvents() {
      const requestId = ++this.eventsRequestId;
      if (!CloudManager.accessToken) {
        this.renderError("Sign in with Google to view your calendar.");
        return;
      }

      const startOfMonth = new Date(this.currentDate.getFullYear(), this.currentDate.getMonth(), 1);
      const endOfMonth = new Date(this.currentDate.getFullYear(), this.currentDate.getMonth() + 1, 1);

      try {
        if (!window.gapi?.client?.calendar) await CloudManager.initGapiClient();
        if (!window.gapi?.client?.calendar) throw new Error('Google Calendar is unavailable.');
        const items = [];
        let pageToken;
        do {
          const response = await gapi.client.calendar.events.list({
          'calendarId': 'primary',
          'timeMin': startOfMonth.toISOString(),
          'timeMax': endOfMonth.toISOString(),
          'showDeleted': false,
          'singleEvents': true,
          'orderBy': 'startTime',
          'maxResults': 2500,
          ...(pageToken ? { pageToken } : {}),
        });
          if (requestId !== this.eventsRequestId) return;
          items.push(...(response.result.items || []));
          pageToken = response.result.nextPageToken;
        } while (pageToken);
        this.events = items;
        this.render();
      } catch (e) {
        if (requestId !== this.eventsRequestId) return;
        console.error('Calendar API Error:', e);
        if (e.status === 403 || e.result?.error?.code === 403) {
             this.renderError("Access Denied. Please Sign Out and Sign In again to grant Calendar permissions.");
        } else {
             this.renderError("Failed to load events.");
        }
      }
    },

    changeMonth(offset) {
      this.currentDate = new Date(this.currentDate.getFullYear(), this.currentDate.getMonth() + offset, 1);
      this.fetchEvents(); // Re-fetch for new month
    },

    goToToday() {
      this.currentDate = new Date();
      this.selectedDate = new Date();
      this.view = 'month';
      this.fetchEvents();
    },

    selectDate(date) {
      this.selectedDate = new Date(date);
      this.view = 'day';
      this.render();
    },

    backToMonth() {
      ++this.searchRequestId;
      clearTimeout(this.searchTimer);
      this.view = 'month';
      this.searchQuery = '';
      this.searchResults = [];
      const { searchInput } = this.getPrimarySearchElements();
      if (searchInput) searchInput.value = '';
      this.render();
    },

    renderError(msg) {
      const container = this.getPrimaryContentElement();
      if (container) {
        container.innerHTML = `<div class="calendar-empty-state"><i class="uil uil-calendar-alt" aria-hidden="true"></i><strong>Calendar unavailable</strong><span>${escapeHtml(msg)}</span></div>`;
      }
      this.syncClones();
    },

    render() {
      const container = this.getPrimaryContentElement();
      if (!container) return;

      if (!CloudManager.accessToken) {
        this.renderError("Sign in with Google to view your calendar.");
        return;
      }

      if (this.view === 'search') {
        this.renderSearchView(container);
      } else if (this.view === 'day') {
        this.renderDayView(container);
      } else {
        this.renderMonthView(container);
      }
      this.syncClones();
    },

    async performEventSearch(query) {
      const requestId = ++this.searchRequestId;
      if (!CloudManager.accessToken || !query) return;

      // Search range: 1 year back to 1 year forward
      const now = new Date();
      const timeMin = new Date(now.getFullYear() - 1, now.getMonth(), 1).toISOString();
      const timeMax = new Date(now.getFullYear() + 1, now.getMonth(), 1).toISOString();

      try {
        if (!window.gapi?.client?.calendar) await CloudManager.initGapiClient();
        if (!window.gapi?.client?.calendar) throw new Error('Google Calendar is unavailable.');
        const items = [];
        let pageToken;
        do {
          const response = await gapi.client.calendar.events.list({
          'calendarId': 'primary',
          'timeMin': timeMin,
          'timeMax': timeMax,
          'q': query,
          'showDeleted': false,
          'singleEvents': true,
          'orderBy': 'startTime',
          'maxResults': 2500,
          ...(pageToken ? { pageToken } : {}),
        });
          if (requestId !== this.searchRequestId) return;
          items.push(...(response.result.items || []));
          pageToken = response.result.nextPageToken;
        } while (pageToken);
        this.searchResults = items;
        this.render();
      } catch (e) {
        if (requestId !== this.searchRequestId) return;
        console.error('Search Error:', e);
        this.searchResults = [];
        this.renderError("Search failed.");
      }
    },

    bindSearchEvents() {
      const { searchToggle, searchContainer, searchInput } = this.getPrimarySearchElements();

      if (searchToggle && searchContainer && searchInput) {
        searchToggle.addEventListener('click', () => {
          const isHidden = searchContainer.style.display === 'none';
          searchContainer.style.display = isHidden ? 'block' : 'none';
          if (isHidden) {
            searchInput.focus();
          } else {
            this.backToMonth();
            searchContainer.style.display = 'none';
          }
        });

        searchInput.addEventListener('input', (e) => {
          ++this.searchRequestId;
          const query = e.target.value;
          this.searchQuery = query;
          
          clearTimeout(this.searchTimer);

          if (this.searchQuery.trim()) {
            this.view = 'search';
            // Show loading state
            const container = this.getPrimaryContentElement();
            if (container) container.innerHTML = `<div style="height: 100%; display: flex; align-items: center; justify-content: center; opacity: 0.6; gap: 10px;"><i class="uil uil-spinner-alt" style="animation: spin 1s linear infinite;"></i> Searching...</div>`;
            
            this.searchTimer = setTimeout(() => {
              this.performEventSearch(query);
            }, 500);
          } else {
            this.view = 'month';
            this.searchResults = [];
            this.render();
          }
        });
      }
    },

    renderDayView(container) {
      const dateOptions = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
      const dateStr = this.selectedDate.toLocaleDateString('en-GB', dateOptions);
      
      let html = `
        <div class="calendar-container">
          <div class="calendar-header">
            <button class="calendar-back-btn" onclick="CalendarManager.backToMonth()"><i class="uil uil-arrow-left"></i> Month</button>
            <div class="calendar-view-title"><span>Schedule</span><strong>${dateStr}</strong></div>
          </div>
          <div class="calendar-events-list" style="padding-right:5px;">
      `;
      
      const selectedEvents = this.events.filter((event) => this.eventOverlapsDay(event, this.selectedDate));

      if (selectedEvents.length === 0) {
          html += `<div class="calendar-empty-state"><i class="uil uil-calendar-slash"></i><strong>Nothing planned</strong><span>This day is clear.</span></div>`;
      } else {
          selectedEvents.forEach(e => {
              const startTime = e.start.dateTime ? new Date(e.start.dateTime).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'}) : 'All Day';
              const endTime = e.end.dateTime ? new Date(e.end.dateTime).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'}) : '';
              const timeStr = endTime ? `${startTime} - ${endTime}` : startTime;
              
              html += `
                <div class="calendar-event-item" style="padding:15px; margin-bottom: 10px;">
                    <div class="calendar-event-time">${escapeHtml(timeStr)}</div>
                    <div class="calendar-event-title">${escapeHtml(e.summary || 'Untitled event')}</div>
                    ${e.location ? `<div class="calendar-event-meta"><i class="uil uil-location-point"></i> ${escapeHtml(e.location)}</div>` : ''}
                    ${e.description ? `<div class="calendar-event-description">${escapeHtml(e.description)}</div>` : ''}
                </div>`;
          });
      }
      html += `</div></div>`;
      container.innerHTML = html;
    },

    renderSearchView(container) {
      let html = `
        <div class="calendar-container">
          <div class="calendar-header">
            <button class="calendar-back-btn" onclick="CalendarManager.backToMonth()"><i class="uil uil-arrow-left"></i> Month</button>
            <div class="calendar-view-title"><span>Calendar search</span><strong>Results</strong></div>
          </div>
          <div class="calendar-events-list" style="padding-right:5px;">
      `;
      
      const results = this.searchResults;

      if (results.length === 0) {
          html += `<div class="calendar-empty-state"><i class="uil uil-search"></i><strong>No matching events</strong><span>Try a different search.</span></div>`;
      } else {
          results.forEach(e => {
              const dateOpts = { month: 'short', day: 'numeric', year: 'numeric' };
              const dateStr = this.eventDate(e.start.dateTime || e.start.date).toLocaleDateString('en-GB', dateOpts);
              const startTime = e.start.dateTime ? new Date(e.start.dateTime).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'}) : 'All Day';
              
              html += `
                <div class="calendar-event-item" style="padding:15px; margin-bottom: 10px;">
                    <div style="display:flex; justify-content:space-between; margin-bottom:4px;">
                        <div class="calendar-event-time" style="font-size:0.9rem; color:var(--brand-color); font-weight:600;">${startTime}</div>
                        <div style="font-size:0.8rem; opacity:0.6;">${dateStr}</div>
                    </div>
                    <div class="calendar-event-title">${escapeHtml(e.summary || 'Untitled event')}</div>
                    ${e.location ? `<div class="calendar-event-meta"><i class="uil uil-location-point"></i> ${escapeHtml(e.location)}</div>` : ''}
                    ${e.description ? `<div class="calendar-event-description">${escapeHtml(e.description)}</div>` : ''}
                </div>`;
          });
      }
      html += `</div></div>`;
      container.innerHTML = html;
    },

    renderMonthView(container) {
      const year = this.currentDate.getFullYear();
      const month = this.currentDate.getMonth();
      
      const firstDay = new Date(year, month, 1);
      const lastDay = new Date(year, month + 1, 0);
      
      const daysInMonth = lastDay.getDate();
      const startingDay = (firstDay.getDay() + 6) % 7; // Monday-first calendar

      const monthNames = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

      let html = `
        <div class="calendar-container">
          <div class="calendar-header calendar-month-header">
            <div class="calendar-view-title"><span>Your schedule</span><strong>${monthNames[month]} <em>${year}</em></strong></div>
            <div class="calendar-month-actions">
              <button class="calendar-today-btn" onclick="CalendarManager.goToToday()">Today</button>
              <button class="calendar-nav-btn cal-prev-btn" aria-label="Previous month"><i class="uil uil-angle-left"></i></button>
              <button class="calendar-nav-btn cal-next-btn" aria-label="Next month"><i class="uil uil-angle-right"></i></button>
            </div>
          </div>
          
          <div class="calendar-grid">
            <div class="calendar-day-header">Mon</div>
            <div class="calendar-day-header">Tue</div>
            <div class="calendar-day-header">Wed</div>
            <div class="calendar-day-header">Thu</div>
            <div class="calendar-day-header">Fri</div>
            <div class="calendar-day-header">Sat</div>
            <div class="calendar-day-header">Sun</div>
      `;

      // Empty slots for previous month
      for (let i = 0; i < startingDay; i++) {
        html += `<div class="calendar-day other-month"></div>`;
      }

      // Days
      for (let day = 1; day <= daysInMonth; day++) {
        const dateStr = new Date(year, month, day).toDateString();
        const isToday = new Date().toDateString() === dateStr;
        const isSelected = this.selectedDate.toDateString() === dateStr;
        
        // Check for events
        const dayStart = new Date(year, month, day);
        const dayEvents = this.events.filter((event) => this.eventOverlapsDay(event, dayStart));
        const eventPreview = dayEvents.slice(0, 2).map((event) => `<span>${escapeHtml(event.summary || 'Untitled event')}</span>`).join('');
        const extraCount = Math.max(0, dayEvents.length - 2);

        html += `<button type="button" class="calendar-day ${isToday ? 'today' : ''} ${isSelected ? 'selected' : ''} ${dayEvents.length ? 'has-events' : ''}" onclick="CalendarManager.selectDate('${dayStart.toISOString()}')"><span class="calendar-day-number">${day}</span><span class="calendar-day-events">${eventPreview}${extraCount ? `<small>+${extraCount} more</small>` : ''}</span></button>`;
      }
      html += `</div>`;

      html += `</div>`; // Close container
      container.innerHTML = html;
      const prevBtn = container.querySelector('.cal-prev-btn');
      const nextBtn = container.querySelector('.cal-next-btn');
      if (prevBtn instanceof HTMLElement) prevBtn.onclick = () => this.changeMonth(-1);
      if (nextBtn instanceof HTMLElement) nextBtn.onclick = () => this.changeMonth(1);
    }
  };

  // ------------------------------
  // AI CHAT WIDGET
  // ------------------------------
  const AI_Chat = {
    chatHistories: [],
    currentChatIndex: 0,
    isHistoryView: false,
    isGenerating: false,
    abortController: null,
    typingTimer: null,
    typingDoneResolver: null,
    autoScrollLocked: false,

    init() {
      if (!aiChatForm) return; // Don't initialize if widget is disabled
      const alreadyBound = aiChatWidget?.dataset.aiBound === 'true';

      this.bindAutoScrollLock();

      if (!alreadyBound) {
        // Auto-resize textarea
        aiChatInput.addEventListener('input', () => {
          aiChatInput.style.height = 'auto';
          const maxHeight = 220; // Limit to approx 10 lines
          if (aiChatInput.scrollHeight > maxHeight) {
            aiChatInput.style.height = maxHeight + 'px';
            aiChatInput.style.overflowY = 'auto';
          } else {
            aiChatInput.style.height = aiChatInput.scrollHeight + 'px';
            aiChatInput.style.overflowY = 'hidden';
          }
        });

        // Handle Enter to submit, Shift+Enter for new line
        aiChatInput.addEventListener('keydown', (e) => {
          if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            if (typeof aiChatForm.requestSubmit === 'function') {
              aiChatForm.requestSubmit();
            } else {
              aiChatForm.dispatchEvent(new Event('submit', { cancelable: true, bubbles: true }));
            }
          }
        });

        aiChatForm.addEventListener('submit', (e) => {
          e.preventDefault();
          if (this.isGenerating) {
            this.stopGeneration();
            return;
          }

          const userInput = aiChatInput.value.trim();
          if (userInput) {
            this.sendMessage(userInput);
            aiChatInput.value = '';
            aiChatInput.style.height = 'auto';
            aiChatInput.style.overflowY = 'hidden';
          }
        });

        if (aiChatWidget) aiChatWidget.dataset.aiBound = 'true';
      }

      try {
        this.loadHistories();
        this.renderCurrentChat();
      } catch (e) {
        console.error('Error initializing chat history:', e);
        this.startNewChat();
      }
    },
    bindAutoScrollLock() {
      if (!(aiChatMessages instanceof HTMLElement)) return;
      if (aiChatMessages.dataset.scrollLockBound === 'true') return;

      this.autoScrollLocked = false;

      aiChatMessages.addEventListener('scroll', () => {
        this.autoScrollLocked = !isScrollNearBottom(aiChatMessages, 2);
      }, { passive: true });

      aiChatMessages.dataset.scrollLockBound = 'true';
    },
    scrollToBottom({ forceUnlock = false } = {}) {
      if (!(aiChatMessages instanceof HTMLElement)) return;
      if (forceUnlock) this.autoScrollLocked = false;
      aiChatMessages.scrollTop = aiChatMessages.scrollHeight;
    },
    stopGeneration() {
      if (this.abortController) {
        this.abortController.abort();
        this.abortController = null;
      }
      if (this.typingTimer) {
        clearTimeout(this.typingTimer);
        this.typingTimer = null;
      }
      if (typeof this.typingDoneResolver === 'function') {
        try { this.typingDoneResolver(); } catch (e) { /* ignore */ }
      }
      this.typingDoneResolver = null;
      this.isGenerating = false;
      this.updateSubmitButtonState(false);
      if (aiChatMessages) {
        const typingIndicator = aiChatMessages.querySelector('.typing-indicator');
        if (typingIndicator) typingIndicator.remove();
      }
    },
    updateSubmitButtonState(isGenerating) {
      const btn = aiChatForm?.querySelector('button[type="submit"]');
      if (!btn) return;
      btn.innerHTML = isGenerating ? '<i class="uil uil-stop-circle"></i>' : '<i class="uil uil-message"></i>';
    },
    escapeHtml(value) {
      return String(value ?? '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
    },
    formatInlineMarkdown(segment) {
      let html = this.escapeHtml(segment);
      html = html.replace(/`([^`\n]+)`/g, '<code class="chat-inline-code">$1</code>');
      html = html.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
      html = html.replace(/\*([^*\n]+)\*/g, '<em>$1</em>');
      html = html.replace(/~~([^~]+)~~/g, '<del>$1</del>');
      html = html.replace(/\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g, '<a href="$2" target="_blank" rel="noopener noreferrer">$1</a>');
      html = html.replace(/\n/g, '<br>');
      return html;
    },
    loadHistories() {
      let savedHistories;
      try {
        savedHistories = JSON.parse(localStorage.getItem('dashboard_chat_histories'));
      } catch (e) { savedHistories = []; }

      if (Array.isArray(savedHistories) && savedHistories.length > 0) {
        this.chatHistories = savedHistories;
        this.currentChatIndex = this.chatHistories.length - 1;
      } else {
        this.chatHistories = [];
        // Start with a fresh conversation
        this.startNewChat();
      }
    },
    saveHistories() {
      localStorage.setItem('dashboard_chat_histories', JSON.stringify(this.chatHistories));
      CloudManager.scheduleSave();
    },
    startNewChat() {
      const newConversation = {
        id: Date.now(),
        createdAt: new Date().toISOString(),
        messages: [{ role: 'system', content: 'You are a helpful assistant integrated into a personal dashboard.' }]
      };
      this.chatHistories.push(newConversation);
      this.currentChatIndex = this.chatHistories.length - 1;
      this.isHistoryView = false;

      const deleteAllBtn = aiChatWidget.querySelector('.delete-all-history-btn');
      if (deleteAllBtn) deleteAllBtn.classList.add('hidden');

      this.renderCurrentChat();
      this.saveHistories();
    },
    deleteChat(index) {
      this.chatHistories.splice(index, 1);
      if (this.chatHistories.length === 0) {
        this.startNewChat();
      } else if (this.currentChatIndex >= index) {
        // If we deleted the current chat or one before it, adjust the index
        this.currentChatIndex = Math.max(0, this.currentChatIndex - 1);
      }
      this.saveHistories();
      this.renderHistoryList();
    },
    deleteAllChats() {
      if (confirm('Are you sure you want to delete ALL chat histories? This cannot be undone.')) {
        this.chatHistories = [];
        this.startNewChat();
        if (this.isHistoryView) this.renderHistoryList();
      }
    },
    toggleHistoryView() {
      this.isHistoryView = !this.isHistoryView;
      if (this.isHistoryView) {
        this.renderHistoryList();
      } else {
        this.renderCurrentChat();
      }
      // Toggle visibility of the delete all button
      const deleteAllBtn = aiChatWidget.querySelector('.delete-all-history-btn');
      if (deleteAllBtn) {
        deleteAllBtn.classList.toggle('hidden', !this.isHistoryView);
      }
    },
    renderHistoryList() {
      if (!aiChatMessages) return;
      aiChatMessages.innerHTML = '';
      aiChatMessages.classList.add('ai-history-view');

      const chats = Array.isArray(this.chatHistories) ? this.chatHistories : [];
      chats.slice().reverse().forEach((chat, revIndex) => {
        const originalIndex = chats.length - 1 - revIndex;
        const firstUserMessage = Array.isArray(chat?.messages)
          ? chat.messages.find((m) => m && m.role === 'user')
          : null;
        const previewText = String(firstUserMessage?.parts?.[0]?.text || firstUserMessage?.content || '').trim() || 'New Chat';
        const createdAt = chat?.createdAt || chat?.updatedAt || Date.now();

        const item = document.createElement('div');
        item.className = `history-item${originalIndex === this.currentChatIndex ? ' active' : ''}`;

        const content = document.createElement('div');
        content.className = 'history-item-content';

        const preview = document.createElement('div');
        preview.className = 'history-item-preview';
        preview.textContent = previewText;

        const date = document.createElement('div');
        date.className = 'history-item-date';
        date.textContent = new Date(createdAt).toLocaleString();

        content.appendChild(preview);
        content.appendChild(date);

        const deleteBtn = document.createElement('button');
        deleteBtn.type = 'button';
        deleteBtn.className = 'delete-chat-btn';
        deleteBtn.title = 'Delete Chat';
        deleteBtn.innerHTML = '<i class="uil uil-trash-alt"></i>';

        content.addEventListener('click', () => this.loadChat(originalIndex));
        deleteBtn.addEventListener('click', (e) => { e.stopPropagation(); this.deleteChat(originalIndex); });

        item.appendChild(content);
        item.appendChild(deleteBtn);
        aiChatMessages.appendChild(item);
      });
    },
    loadChat(index) {
      this.currentChatIndex = index;
      this.isHistoryView = false;

      const deleteAllBtn = aiChatWidget.querySelector('.delete-all-history-btn');
      if (deleteAllBtn) deleteAllBtn.classList.add('hidden');

      this.renderCurrentChat();
    },
    renderCurrentChat() {
      if (!aiChatMessages) return;
      aiChatMessages.innerHTML = '';
      aiChatMessages.classList.remove('ai-history-view');
      const currentConversation = this.chatHistories[this.currentChatIndex];
      let hasMessages = false;
      if (currentConversation) {
        currentConversation.messages.forEach(msg => {
          if (msg.role !== 'system') {
            const text = String(msg?.parts?.[0]?.text || msg?.content || '');
            if (!text) return;
            this.addMessage(msg.role, text);
            hasMessages = true;
          }
        });
      }
      
      if (!hasMessages) {
        const emptyState = document.createElement('div');
        emptyState.className = 'ai-empty-state';
        emptyState.textContent = 'What can I help with?';
        emptyState.style.cssText = 'height: 100%; display: flex; align-items: center; justify-content: center; color: var(--text-sub, #888); font-size: 1.2rem; opacity: 0.7;';
        aiChatMessages.appendChild(emptyState);
      }
    },
    addMessage(role, content) {
      const emptyState = aiChatMessages.querySelector('.ai-empty-state');
      if (emptyState) emptyState.remove();

      const wasAtBottom = !this.autoScrollLocked && isScrollNearBottom(aiChatMessages, 2);

      const messageEl = document.createElement('div');
      messageEl.className = `chat-message ${role}`;
      messageEl.style.position = 'relative';
      
      const contentEl = document.createElement('div');
      contentEl.className = 'message-content';
      messageEl.appendChild(contentEl);

      // Add message copy button
      const actionsEl = document.createElement('div');
      actionsEl.className = 'message-actions';
      actionsEl.style.cssText = 'display: flex; justify-content: flex-end; margin-top: 5px; opacity: 0; transition: opacity 0.2s;';
      
      const copyBtn = document.createElement('button');
      copyBtn.className = 'copy-message-btn';
      copyBtn.innerHTML = '<i class="uil uil-copy"></i>';
      copyBtn.title = 'Copy Message';
      copyBtn.style.cssText = 'background: transparent; border: none; color: inherit; cursor: pointer; padding: 5px; opacity: 0.7;';
      
      copyBtn.addEventListener('click', () => {
        const text = contentEl.dataset.rawContent || contentEl.innerText;
        navigator.clipboard.writeText(text).then(() => {
          const original = copyBtn.innerHTML;
          copyBtn.innerHTML = '<i class="uil uil-check"></i>';
          setTimeout(() => copyBtn.innerHTML = original, 2000);
        });
      });
      
      actionsEl.appendChild(copyBtn);
      messageEl.appendChild(actionsEl);
      
      // Show actions on hover
      messageEl.addEventListener('mouseenter', () => actionsEl.style.opacity = '1');
      messageEl.addEventListener('mouseleave', () => actionsEl.style.opacity = '0');

      aiChatMessages.appendChild(messageEl);
      this.updateMessage(contentEl, content);
      if (wasAtBottom) this.scrollToBottom();
      
      return contentEl;
    },
    updateMessage(messageEl, content, options = {}) {
      const isStreaming = options?.isStreaming === true;
      const progressiveMarkdown = options?.progressiveMarkdown === true;
      const markdownThrottleMs = Number(options?.markdownThrottleMs || 0);
      const forceMarkdown = options?.forceMarkdown === true;
      const rawText = String(content ?? '');

      // Store raw content for copy-message button
      messageEl.dataset.rawContent = rawText;

      const hasMarked = typeof marked !== 'undefined' && typeof DOMPurify !== 'undefined';
      const wantsMarked = hasMarked && (!isStreaming || progressiveMarkdown);
      let allowMarkedNow = wantsMarked;

      if (wantsMarked && isStreaming && markdownThrottleMs > 0 && !forceMarkdown) {
        const now = (typeof performance !== 'undefined' && typeof performance.now === 'function') ? performance.now() : Date.now();
        const last = Number(messageEl.dataset.lastMarkedRenderAt || 0);
        if (Number.isFinite(last) && now - last < markdownThrottleMs) {
          allowMarkedNow = false;
        } else {
          messageEl.dataset.lastMarkedRenderAt = String(now);
        }
      }

      if (allowMarkedNow) {
        let markdownText = rawText;
        const fenceCount = (markdownText.match(/```/g) || []).length;
        if (fenceCount % 2 === 1) markdownText += '\n```';

        const dirtyHtml = marked.parse(markdownText, {
          gfm: true,
          breaks: true,
          headerIds: false,
          mangle: false,
        });

        messageEl.innerHTML = DOMPurify.sanitize(dirtyHtml, {
          ADD_ATTR: ['target', 'rel', 'class', 'align'],
          ADD_TAGS: ['table', 'thead', 'tbody', 'tfoot', 'tr', 'th', 'td', 'hr', 'blockquote', 'del'],
        });

        if (!isStreaming) {
          messageEl.querySelectorAll('a').forEach((link) => {
            if (!(link instanceof HTMLAnchorElement)) return;
            link.target = '_blank';
            link.rel = 'noopener noreferrer';
          });

          messageEl.querySelectorAll('pre').forEach((pre) => {
            if (!(pre instanceof HTMLElement)) return;
            if (pre.querySelector('.copy-code-btn')) return;
            const codeEl = pre.querySelector('code');
            if (!codeEl) return;

            const copyBtn = document.createElement('button');
            copyBtn.type = 'button';
            copyBtn.className = 'copy-code-btn';
            copyBtn.title = 'Copy code';
            copyBtn.setAttribute('aria-label', 'Copy code');
            copyBtn.innerHTML = '<i class="uil uil-copy"></i>';

            copyBtn.addEventListener('click', async () => {
              const codeText = String(codeEl.textContent || '');
              if (!codeText) return;
              try {
                await navigator.clipboard.writeText(codeText);
                const original = copyBtn.innerHTML;
                copyBtn.innerHTML = '<i class="uil uil-check"></i>';
                setTimeout(() => { copyBtn.innerHTML = original; }, 1200);
              } catch (e) {
                // ignore clipboard errors
              }
            });

            pre.insertBefore(copyBtn, pre.firstChild);
          });

          messageEl.querySelectorAll('pre code').forEach((block) => {
            try {
              if (typeof hljs !== 'undefined') hljs.highlightElement(block);
            } catch (e) {
              console.warn('Syntax highlighting error:', e);
            }
          });
        }

        return;
      }

      const parts = rawText.split(/(```[\s\S]*?```|```[\s\S]*$)/g);
      let html = '';

      parts.forEach((part) => {
        if (part.startsWith('```')) {
          let blockBody = part.slice(3);
          if (blockBody.endsWith('```')) {
            blockBody = blockBody.slice(0, -3);
          }

          let lang = 'plaintext';
          const firstLineBreak = blockBody.indexOf('\n');
          if (firstLineBreak > -1) {
            const possibleLang = blockBody.slice(0, firstLineBreak).trim();
            if (possibleLang && /^[\w+-]+$/.test(possibleLang)) {
              lang = possibleLang.toLowerCase();
              blockBody = blockBody.slice(firstLineBreak + 1);
            }
          }

          const codeHtml = this.escapeHtml(blockBody.replace(/\n$/, ''));
          html += `<pre><button type="button" class="copy-code-btn" title="Copy code" aria-label="Copy code"><i class="uil uil-copy"></i></button><code class="language-${lang}">${codeHtml}</code></pre>`;
          return;
        }

        html += this.formatInlineMarkdown(part);
      });

      messageEl.innerHTML = html;

      // Bind code-copy buttons
      messageEl.querySelectorAll('.copy-code-btn').forEach((copyBtn) => {
        if (!(copyBtn instanceof HTMLButtonElement) || copyBtn.dataset.bound === 'true') return;
        copyBtn.dataset.bound = 'true';
        copyBtn.addEventListener('click', async () => {
          const pre = copyBtn.closest('pre');
          const codeEl = pre ? pre.querySelector('code') : null;
          const codeText = String(codeEl?.textContent || '');
          if (!codeText) return;
          try {
            await navigator.clipboard.writeText(codeText);
            const original = copyBtn.innerHTML;
            copyBtn.innerHTML = '<i class="uil uil-check"></i>';
            setTimeout(() => {
              copyBtn.innerHTML = original;
            }, 1200);
          } catch (e) {
            // ignore clipboard errors
          }
        });
      });

      if (isStreaming) return;

      // Highlight code blocks after final render
      messageEl.querySelectorAll('pre code').forEach((block) => {
        try {
          if (typeof hljs !== 'undefined') hljs.highlightElement(block);
        } catch (e) {
          console.warn('Syntax highlighting error:', e);
        }
      });
    },
    async sendMessage(userInput) {
      const apiKey = currentSettings.geminiApiKey;
      if (!apiKey) {
        const errorEl = this.addMessage('error', 'Google Gemini API key is not set. Please add it in the settings.');
        const link = document.createElement('a');
        link.href = 'https://aistudio.google.com/app/api-keys';
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
        link.textContent = 'Get API Key';
        link.style.cssText = 'color: inherit; text-decoration: underline; margin-left: 5px; font-weight: bold;';
        errorEl.appendChild(link);
        return;
      }

      this.isGenerating = true;
      this.updateSubmitButtonState(true);
      this.abortController = new AbortController();
      let typingIndicator = null;

      try {
        if (!Array.isArray(this.chatHistories)) this.chatHistories = [];

        if (!this.chatHistories[this.currentChatIndex]) {
          this.startNewChat();
        }

        // Ensure messages array exists
        const currentChat = this.chatHistories[this.currentChatIndex];
        if (!currentChat.messages) currentChat.messages = [];

        this.addMessage('user', userInput);
        currentChat.messages.push({ role: 'user', parts: [{ text: userInput }] });
        this.scrollToBottom({ forceUnlock: true });

        // Show "thinking" indicator while waiting for the API response
        typingIndicator = document.createElement('div');
        typingIndicator.className = 'typing-indicator';
        typingIndicator.setAttribute('role', 'status');
        typingIndicator.setAttribute('aria-live', 'polite');
        typingIndicator.innerHTML = `<span class="typing-indicator__label">AI is thinking</span><span class="typing-indicator__dots" aria-hidden="true"><span></span><span></span><span></span></span>`;
        aiChatMessages.appendChild(typingIndicator);
        this.scrollToBottom({ forceUnlock: true });

        // Gemini uses a different role structure and doesn't have a 'system' role in the main chat.
        // We filter it out and will add it as a system instruction if needed.
        const chatHistoryForApi = this.chatHistories[this.currentChatIndex].messages
            .filter(msg => msg.role !== 'system')
            .map(msg => ({
                role: msg.role === 'assistant' ? 'model' : 'user', // Gemini uses 'model' for assistant
                parts: msg.parts || [{ text: msg.content || '' }],
            }));

        const makeRequest = async (model) => {
            return fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                signal: this.abortController.signal,
                body: JSON.stringify({ contents: chatHistoryForApi })
            });
        };

        let response = await makeRequest(currentSettings.aiModel);

        // Fallback: If the chosen model doesn't exist (404/400), try a stable one so it still works
        if (!response.ok && (response.status === 404 || response.status === 400)) {
            if (currentSettings.aiModel !== 'gemini-2.0-flash') {
                response = await makeRequest('gemini-2.0-flash');
            }
        }

        if (!response.ok) {
          const errorData = await response.json();
          throw new Error(errorData.error?.message || 'An unknown API error occurred. Check your API key and billing status.');
        }

        const data = await response.json();
        const assistantReply = data.candidates[0].content.parts[0].text;

        if (typingIndicator && aiChatMessages.contains(typingIndicator)) {
          aiChatMessages.removeChild(typingIndicator);
          typingIndicator = null;
        }

        // Create message element for typing effect
        const contentEl = this.addMessage('assistant', '');
        this.scrollToBottom({ forceUnlock: true });

        // Simulate typing with progressive markdown rendering
        let i = 0;
        const stepChars = 10;
        const stepDelayMs = 18;

        await new Promise((resolve) => {
          this.typingDoneResolver = resolve;

          const typeWriter = () => {
            if (!this.isGenerating) {
              this.typingDoneResolver = null;
              resolve();
              return;
            }

            if (i < assistantReply.length) {
              i = Math.min(assistantReply.length, i + stepChars);
              const chunk = assistantReply.slice(0, i);
              const isDone = i >= assistantReply.length;
              const shouldStickToBottom = !this.autoScrollLocked;
              this.updateMessage(contentEl, chunk, {
                isStreaming: true,
                progressiveMarkdown: true,
                markdownThrottleMs: 90,
                forceMarkdown: isDone,
              });
              if (shouldStickToBottom) this.scrollToBottom();
              if (isDone) {
                this.typingDoneResolver = null;
                resolve();
                return;
              }
              this.typingTimer = setTimeout(typeWriter, stepDelayMs);
              return;
            }

            this.typingDoneResolver = null;
            resolve();
          };

          typeWriter();
        });

        if (!this.isGenerating) return;

        // Final render (adds code-copy buttons, link targets, highlighting, etc.)
        this.updateMessage(contentEl, assistantReply, { isStreaming: false });
        this.chatHistories[this.currentChatIndex].messages.push({ role: 'assistant', parts: [{ text: assistantReply }] });
        this.saveHistories();
        this.isGenerating = false;
        this.updateSubmitButtonState(false);

      } catch (error) {
        if (typingIndicator && aiChatMessages?.contains(typingIndicator)) {
          aiChatMessages.removeChild(typingIndicator);
          typingIndicator = null;
        }
        if (error.name !== 'AbortError') {
          this.addMessage('error', `Error: ${error.message}`);
          console.error('AI Chat Error:', error);
        }
        this.isGenerating = false;
        this.updateSubmitButtonState(false);
      }
    }
  };

  // ------------------------------
  // LAYOUT MANAGEMENT
  // ------------------------------
  function renderDashboardLayout() {
    // Re-assign references to the newly created DOM elements
    appsLoop = document.getElementById('apps-loop');
    sitesList = document.getElementById('sites-list');

    if (ONE_BUTTON_MODE) {
      generateApps();
      generateSites();
      return;
    }

    // Inject the AI chat widget into the apps section and set up the toggle
    const appsSection = document.getElementById('apps');
    if (appsSection) {
      const aiChatHtml = `<div id="ai-chat-widget" class="widget hidden" data-widget-id="ai_chat"><div class="widget-header"><div class="widget-title-container"><select id="ai-model-select-widget" class="widget-title-select"></select></div><div class="widget-actions"><button class="widget-btn history-btn" title="Chat History"><i class="uil uil-history"></i></button><button class="widget-btn delete-all-history-btn hidden" title="Delete All Chats"><i class="uil uil-trash"></i></button><button class="widget-btn clear-chat-btn" title="New Chat"><i class="uil uil-plus-circle"></i></button><button class="widget-btn fullscreen-btn" title="Toggle Fullscreen"><i class="uil uil-expand-arrows-alt"></i></button></div></div><div id="ai-chat-messages"></div><form id="ai-chat-form" style="display:flex; align-items:flex-end; gap:8px;"><textarea id="ai-chat-input" class="settings-input" placeholder="Ask something..." rows="1" style="resize:none; overflow-y:hidden; min-height:42px; padding:12px; height:42px;"></textarea><button type="submit" class="settings-btn" style="height:42px; margin-bottom:0;"><i class="uil uil-message"></i></button></form></div>`;
      appsSection.insertAdjacentHTML('beforeend', aiChatHtml);
      
      // Inject Calendar Widget Placeholder
      const calendarHtml = `<div id="calendar-widget" class="widget hidden" data-widget-id="calendar"><div class="widget-header"><div class="widget-title-container"><h3 style="margin:0; font-size:1.3rem;">Calendar</h3></div><div class="widget-actions"><button class="widget-btn" id="calendar-search-toggle" title="Search Events"><i class="uil uil-search"></i></button></div></div><div id="calendar-search-container" style="display:none; margin-bottom: 10px;"><input type="text" id="calendar-search-input" class="settings-input" placeholder="Search events..." style="width:100%;"></div><div id="calendar-content" style="flex:1; display:flex; flex-direction:column; overflow:hidden; min-height:0;"></div></div>`;
      appsSection.insertAdjacentHTML('beforeend', calendarHtml);

      // Create View Toggle Buttons Container
      const toggleContainer = document.createElement('div');
      toggleContainer.style.cssText = 'display:flex; gap:10px; margin-right:10px;';
      
      // Calendar Toggle Button
      const calToggleBtn = document.createElement('button');
      calToggleBtn.id = 'calendar-toggle-btn';
      calToggleBtn.className = 'view-toggle-btn';
      calToggleBtn.title = 'Switch to Calendar';
      calToggleBtn.innerHTML = `<i class="uil uil-calendar-alt"></i>`;
      toggleContainer.appendChild(calToggleBtn);

      // AI Toggle Button
      const aiToggleBtn = document.createElement('button');
      aiToggleBtn.id = 'ai-toggle-btn';
      aiToggleBtn.className = 'view-toggle-btn';
      aiToggleBtn.title = 'Switch to AI Assistant';
      aiToggleBtn.innerHTML = `<i class="uil uil-robot"></i>`;
      toggleContainer.appendChild(aiToggleBtn);

      document.getElementById('search').prepend(toggleContainer);

      aiChatWidget = document.getElementById('ai-chat-widget');
      calendarWidget = document.getElementById('calendar-widget');
      
      if (calendarWidget) CalendarManager.bindSearchEvents();

      // View Switching Logic
      const switchView = (view) => {
          // Hide all
          appsLoop.classList.add('hidden');
          aiChatWidget.classList.add('hidden');
          calendarWidget.classList.add('hidden');
          
          // Reset buttons
          aiToggleBtn.classList.remove('active');
          calToggleBtn.classList.remove('active');
          aiToggleBtn.style.borderColor = 'rgba(255,255,255,0.18)';
          calToggleBtn.style.borderColor = 'rgba(255,255,255,0.18)';

          if (view === 'ai') {
              aiChatWidget.classList.remove('hidden');
              aiToggleBtn.style.borderColor = 'var(--brand-color)';
          } else if (view === 'calendar') {
              calendarWidget.classList.remove('hidden');
              calToggleBtn.style.borderColor = 'var(--brand-color)';
              CalendarManager.init(); // Initialize/Render when shown
          } else {
              appsLoop.classList.remove('hidden');
          }
      };

      aiToggleBtn.addEventListener('click', () => {
        const isAiVisible = !aiChatWidget.classList.contains('hidden');
        switchView(isAiVisible ? 'apps' : 'ai');
      });

      calToggleBtn.addEventListener('click', () => {
        const isCalVisible = !calendarWidget.classList.contains('hidden');
        switchView(isCalVisible ? 'apps' : 'calendar');
      });
    }

    // Assign AI chat elements now that they've been injected
    aiChatMessages = document.getElementById('ai-chat-messages');
    aiChatForm = document.getElementById('ai-chat-form');
    aiChatInput = document.getElementById('ai-chat-input');
    aiChatWidget = document.getElementById('ai-chat-widget');
    aiModelSelect = document.getElementById('ai-model-select-widget');

    // Populate the new AI Model selector inside the widget
    if (aiModelSelect) {
      Object.entries(CONFIG.AI_MODELS).forEach(([value, name]) => {
        const option = document.createElement('option');
        option.value = value;
        option.textContent = name;
        aiModelSelect.appendChild(option);
      });
      const preferredModel = String(currentSettings.aiModel || CONFIG.DEFAULT_SETTINGS.aiModel || '').trim();
      aiModelSelect.value = CONFIG.AI_MODELS[preferredModel] ? preferredModel : CONFIG.DEFAULT_SETTINGS.aiModel;
      aiModelSelect.addEventListener('change', (e) => updateSetting('aiModel', e.target.value));
    }

    // Re-render content and re-initialize features for the new layout
    generateApps();
    generateSites();
    if (appsLoop) initDraggableGrid();
    if (aiChatWidget) {
      ensureAiFormattingLibraries();
      AI_Chat.init();
      const clearBtn = aiChatWidget.querySelector('.clear-chat-btn');
      const fullscreenBtn = aiChatWidget.querySelector('.fullscreen-btn');
      const historyBtn = aiChatWidget.querySelector('.history-btn');
      const deleteAllHistoryBtn = aiChatWidget.querySelector('.delete-all-history-btn');

      clearBtn.addEventListener('click', () => AI_Chat.startNewChat());
      historyBtn.addEventListener('click', () => AI_Chat.toggleHistoryView());
      deleteAllHistoryBtn.addEventListener('click', () => AI_Chat.deleteAllChats());
      fullscreenBtn.addEventListener('click', () => {
        aiChatWidget.classList.toggle('fullscreen');
        const icon = fullscreenBtn.querySelector('i');
        if (aiChatWidget.classList.contains('fullscreen')) {
          icon.classList.replace('uil-expand-arrows-alt', 'uil-compress-arrows');
        } else {
          icon.classList.replace('uil-compress-arrows', 'uil-expand-arrows-alt');
        }
      });
    }
  }

  // Expose CalendarManager to window for onclick handlers
  window.CalendarManager = CalendarManager;

  // --- Initializations ---
  loadLinks();
  updateTime();
  // Settings must be loaded before rendering the layout that depends on them
  loadAllSettings();
  if (searchInput instanceof HTMLInputElement) {
    ensureSearchEngineSelectorUi(searchWrapper, searchInput, { hideAutocompleteOnOpen: true });
  }
  renderDashboardLayout();
  if (ONE_BUTTON_MODE) {
    try {
      OneButtonEditor.init();
      document.body.classList.remove('dashboard-layout-pending');
    } catch (e) {
      // A runtime error does not mean saved content is corrupt. Keep notes,
      // widget settings and positions intact and let the error overlay offer recovery.
      document.body.classList.remove('dashboard-layout-pending');
      throw e;
    }
  } else {
    document.body.classList.remove('dashboard-layout-pending');
  }
  const focusPrimarySearch = () => {
    const primarySearchInput = OneButtonEditor.getSearchWidget()?.querySelector('.searchbox') || searchInput;
    if (!(primarySearchInput instanceof HTMLInputElement) || primarySearchInput.disabled) return;
    primarySearchInput.focus({ preventScroll: true });
    const inputLength = primarySearchInput.value.length;
    primarySearchInput.setSelectionRange(inputLength, inputLength);
  };
  const restoreSearchFocusWhenPageIsIdle = () => {
    const activeEl = document.activeElement;
    const noControlHasFocus = !activeEl || activeEl === document.body || activeEl === document.documentElement;
    const overlayIsOpen = !!document.querySelector(
      '#settings-panel.open, #widget-picker-modal.open, #widget-settings-modal.open, .one-button-widget.fullscreen'
    );
    if (noControlHasFocus && !overlayIsOpen) focusPrimarySearch();
  };

  // Bind visible controls before the page accepts its first interaction.
  setupSettings();
  updateTime();
  focusPrimarySearch();
  requestAnimationFrame(focusPrimarySearch);
  window.addEventListener('pageshow', restoreSearchFocusWhenPageIsIdle);
  window.addEventListener('focus', restoreSearchFocusWhenPageIsIdle);
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible') restoreSearchFocusWhenPageIsIdle();
  });

  // Weather and account sync are useful but do not need to
  // delay the first keystroke on a newly opened tab.
  const finishSecondaryStartup = () => {
    getLocation();
    CloudManager.init();
    requestAnimationFrame(restoreSearchFocusWhenPageIsIdle);
  };
  setTimeout(finishSecondaryStartup, 650);
  } catch (e) {
    try {
      const details = e?.stack || e?.message || String(e || 'Unknown error');
      if (typeof window.__dashboardShowErrorOverlay === 'function') window.__dashboardShowErrorOverlay(details);
    } catch (overlayError) {
      // ignore
    }
    throw e;
  }
});
