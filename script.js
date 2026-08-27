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
    PROJECT_ID: 'storied-parser-454911-g9',
    CLIENT_ID: '722844829298-i0gt29s1ekjj2hdfejhcunom131vhp3c.apps.googleusercontent.com',
    API_KEY: '',
    SAVE_FILE_NAME: 'dashboardpro_save.json',
  },
  SERVER_WIDGET_ACCESS: {
    // SHA-256 of the admin code. The readable code is never stored in the app or Google Drive.
    CODE_SHA256: '1fd015041c73ae26931da6605402590e7901127c6f0d6c8b19d20dd0fd4d03b2',
  },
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
  LAST_SYNCED: 'dashboard_cloud_last_synced',
  CLOUD_PUSH_ON_START: 'dashboard_cloud_push_on_start',
  WIDGETS_BOOT_FAILED: 'dashboard_widgets_boot_failed',
  SERVER_WIDGET_ACCESS: 'dashboard_server_widget_access_v1',
});
const DASHBOARD_BACKUP_SCHEMA_VERSION = 3;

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
  'gridColumns',
  'gridSize',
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
  const designsListEl = document.getElementById('designs-list');
  const exportDesignsBtn = document.getElementById('export-designs-btn');
  const importDesignsInput = document.getElementById('import-designs-input');
  const widgetPickerModal = document.getElementById('widget-picker-modal');
  const widgetPickerGrid = document.getElementById('widget-picker-grid');
  const widgetPickerCloseBtn = document.getElementById('widget-picker-close-btn');
  const widgetPickerSearchInput = document.getElementById('widget-picker-search');
  const widgetPickerResultCount = document.getElementById('widget-picker-result-count');
  const widgetSettingsModal = document.getElementById('widget-settings-modal');
  const widgetSettingsCloseBtn = document.getElementById('widget-settings-close-btn');
  const widgetSettingsTitle = document.getElementById('widget-settings-title');
  const widgetSettingsIcon = document.getElementById('widget-settings-icon');
  const widgetSettingsSubtitle = document.getElementById('widget-settings-subtitle');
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
  const newPageNameInput = document.getElementById('new-page-name');
  const addPageBtn = document.getElementById('add-page-btn');
  const dashboardPagesList = document.getElementById('dashboard-pages-list');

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
      return (parsed == null ? fallback : parsed);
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
    document.querySelectorAll('[data-search-launcher-setting="showCalendarSearchLauncher"]').forEach((input) => {
      if (input instanceof HTMLInputElement) input.checked = showCalendar;
    });
    document.querySelectorAll('[data-search-launcher-setting="showAiSearchLauncher"]').forEach((input) => {
      if (input instanceof HTMLInputElement) input.checked = showAi;
    });
  }

  const buildClassicDashboardWidgetLayout = (apps, availableWidth = window.innerWidth) => {
    const stride = 89;
    const viewportWidth = Math.max(360, Number(availableWidth) || Number(window.innerWidth) || 1280);
    const layout = {};
    const rawGridScale = Number(currentSettings.gridSize ?? CONFIG.DEFAULT_SETTINGS.gridSize ?? 0.5);
    const gridScale = !Number.isFinite(rawGridScale) || rawGridScale <= 0
      ? 0
      : (rawGridScale <= 0.1 ? 0.1 : rawGridScale <= 0.2 ? 0.2 : rawGridScale <= 0.5 ? 0.5 : 1);
    const gridStep = gridScale > 0 ? stride * gridScale : 0;
    const snapPixels = (pixels) => gridStep > 0 ? Math.round(pixels / gridStep) * gridStep : pixels;
    const unitsForPixels = (pixels) => {
      const rawUnits = Math.max(stride, pixels) / stride;
      return gridScale > 0
        ? Math.max(1, Math.round(rawUnits / gridScale) * gridScale)
        : Math.max(1, rawUnits);
    };
    const place = (id, x, y, widthPx, heightPx) => {
      layout[id] = {
        x: Math.max(0, snapPixels(x)),
        y: Math.max(0, snapPixels(y)),
        w: Number(unitsForPixels(widthPx).toFixed(4)),
        h: Number(unitsForPixels(heightPx).toFixed(4)),
      };
    };

    const isCompact = viewportWidth < 1100;
    const clockWidth = Math.min(620, viewportWidth * 0.82);
    place('widget-time', (viewportWidth - clockWidth) / 2, isCompact ? 0 : 20, clockWidth, 110);

    const searchWidth = isCompact
      ? Math.max(300, viewportWidth * 0.78)
      : Math.min(1240, Math.max(300, viewportWidth * 0.72));
    place('widget-search', (viewportWidth - searchWidth) / 2, isCompact ? 198 : 144, searchWidth, 77);

    const weatherWidth = Math.min(180, Math.max(150, viewportWidth * 0.24));
    const weatherX = isCompact ? (viewportWidth - weatherWidth) / 2 : Math.max(12, viewportWidth - weatherWidth - 20);
    // Keep a full grid unit between the compact weather and search widgets.
    // Their layout boxes are 77px tall even though the classic weather pill
    // is visually shorter, so an overlap here causes collision resolution to
    // move the weather widget away from its intended position.
    place('widget-weather', weatherX, isCompact ? 120 : 20, weatherWidth, 77);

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
    const firstY = isCompact ? 309 : 239;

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

  const buildDefaultDashboardWidgetLayout = (apps, availableWidth = window.innerWidth) => {
    const visibleWidgetIds = new Set((Array.isArray(apps) ? apps : [])
      .map((app) => String(app?.id || '').trim())
      .filter(Boolean));
    visibleWidgetIds.add('widget-search');
    visibleWidgetIds.add('widget-time');
    visibleWidgetIds.add('widget-weather');
    const layout = buildClassicDashboardWidgetLayout(apps, availableWidth);

    Object.keys(layout).forEach((widgetId) => {
      if (!visibleWidgetIds.has(widgetId)) delete layout[widgetId];
    });

    return layout;
  };

  const seedDefaultDashboardWidgets = () => {
    const defaultApps = DEFAULTS.APPS.map((app) => ({ ...app }));
    const widgetSettings = applyClassicWidgetAppearancePreset({}, defaultApps);

    // Other utility and server widgets remain available in the picker, but a
    // new/reset DashboardPro starts with five shortcuts, search, clock, and weather.
    ['widget-date'].forEach((widgetId) => {
      widgetSettings[widgetId] = {
        ...(widgetSettings[widgetId] || {}),
        removed: true,
      };
    });
    ['widget-search', 'widget-time', 'widget-weather'].forEach((widgetId) => {
      widgetSettings[widgetId] = {
        ...(widgetSettings[widgetId] || {}),
        removed: false,
      };
    });

    localStorage.setItem(STORAGE_KEYS.MODE_SETTINGS.widgets, JSON.stringify({ centerApps: true }));
    localStorage.setItem(STORAGE_KEYS.MODE_APPS.widgets, JSON.stringify(defaultApps));
    localStorage.setItem(STORAGE_KEYS.MODE_SITES.widgets, JSON.stringify([]));
    localStorage.setItem('dashboard_single_button_layout', JSON.stringify(buildDefaultDashboardWidgetLayout(defaultApps)));
    localStorage.setItem('dashboard_single_widget_settings', JSON.stringify(widgetSettings));
    [
      'dashboard_server_widgets_seeded_v1',
      'dashboard_temperature_widgets_seeded_v1',
      'dashboard_power_widgets_seeded_v1',
      'dashboard_server_content_widgets_seeded_v4',
    ].forEach((seedKey) => localStorage.setItem(seedKey, '1'));
    localStorage.removeItem('dashboard_classic_responsive_layout');
    return defaultApps;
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
      // A fresh browser has no intentional empty state. Seed DashboardPro's
      // shortcuts, search, clock, and weather before migration can create [].
      seedDefaultDashboardWidgets();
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
  const ONE_BUTTON_CALENDAR_LAUNCHER_WIDGET_ID = 'widget-calendar-launcher';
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
  const ONE_BUTTON_CPU_WIDGET_ID = 'widget-cpu';
  const ONE_BUTTON_GPU_WIDGET_ID = 'widget-gpu';
  const ONE_BUTTON_RAM_WIDGET_ID = 'widget-ram';
  const ONE_BUTTON_NETWORK_WIDGET_ID = 'widget-network';
  const ONE_BUTTON_STORAGE_WIDGET_ID = 'widget-storage';
  const ONE_BUTTON_POWER_WIDGET_ID = 'widget-power';
  const ONE_BUTTON_VRAM_WIDGET_ID = 'widget-vram';
  const ONE_BUTTON_CPU_TEMP_WIDGET_ID = 'widget-cpu-temp';
  const ONE_BUTTON_CORE_TEMP_WIDGET_ID = 'widget-core-temp';
  const ONE_BUTTON_GPU_TEMP_WIDGET_ID = 'widget-gpu-temp';
  const ONE_BUTTON_NVME_TEMP_WIDGET_ID = 'widget-nvme-temp';
  const ONE_BUTTON_FILEFLOWS_WIDGET_ID = 'widget-fileflows-queue';
  const ONE_BUTTON_PLEX_RECENT_WIDGET_ID = 'widget-plex-recent';
  const ONE_BUTTON_OVERSEERR_WIDGET_ID = 'widget-overseerr-requests';
  const ONE_BUTTON_PROCESSES_WIDGET_ID = 'widget-top-processes';
  const ONE_BUTTON_PAGE_PREVIOUS_WIDGET_ID = 'widget-page-previous';
  const ONE_BUTTON_PAGE_NEXT_WIDGET_ID = 'widget-page-next';
  const TEMPERATURE_WIDGET_TYPES = new Set(['cpu-temp', 'core-temp', 'gpu-temp', 'nvme-temp']);
  const SERVER_WIDGET_TYPES = new Set([
    'cpu',
    'gpu',
    'ram',
    'network',
    'storage',
    'power',
    'vram',
    ...TEMPERATURE_WIDGET_TYPES,
  ]);
  const SERVER_CONTENT_WIDGET_TYPES = new Set([
    'fileflows-queue',
    'plex-recent',
    'overseerr-requests',
    'top-processes',
  ]);
  const ALL_SERVER_WIDGET_TYPES = new Set([
    ...SERVER_WIDGET_TYPES,
    ...SERVER_CONTENT_WIDGET_TYPES,
  ]);
  const SERVER_WIDGET_SEED_KEY = 'dashboard_server_widgets_seeded_v1';
  const TEMPERATURE_WIDGET_SEED_KEY = 'dashboard_temperature_widgets_seeded_v1';
  const POWER_WIDGET_SEED_KEY = 'dashboard_power_widgets_seeded_v1';
  const SERVER_CONTENT_WIDGET_SEED_KEY = 'dashboard_server_content_widgets_seeded_v4';
  const LEGACY_SERVER_CONTENT_WIDGET_SEED_KEYS = [
    'dashboard_server_content_widgets_seeded_v1',
    'dashboard_server_content_widgets_seeded_v2',
    'dashboard_server_content_widgets_seeded_v3',
  ];
  const ONE_BUTTON_LAYOUT_KEY = 'dashboard_single_button_layout';
  const ONE_BUTTON_WIDGET_SETTINGS_KEY = 'dashboard_single_widget_settings';
  const DASHBOARD_PAGES_KEY = 'dashboard_pages_v1';

  const DashboardPages = {
    state: null,
    initialized: false,
    transitionActive: false,
    activeTransition: null,

    clone(value, fallback) {
      try {
        return JSON.parse(JSON.stringify(value));
      } catch (error) {
        return fallback;
      }
    },

    makePageId() {
      return `page-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
    },

    sanitizeName(value, fallback = 'Untitled page') {
      const normalized = String(value || '').replace(/\s+/g, ' ').trim().slice(0, 40);
      return normalized || fallback;
    },

    readCurrentPageState() {
      const apps = safeParseJson(localStorage.getItem(STORAGE_KEYS.MODE_APPS.widgets) || 'null', []);
      const sites = safeParseJson(localStorage.getItem(STORAGE_KEYS.MODE_SITES.widgets) || 'null', []);
      const widgetSettings = safeParseJson(localStorage.getItem(ONE_BUTTON_WIDGET_SETTINGS_KEY) || 'null', {});
      const widgetLayout = safeParseJson(localStorage.getItem(ONE_BUTTON_LAYOUT_KEY) || 'null', {});
      return {
        apps: Array.isArray(apps) ? this.clone(apps, []) : [],
        sites: Array.isArray(sites) ? this.clone(sites, []) : [],
        widgetSettings: widgetSettings && typeof widgetSettings === 'object' && !Array.isArray(widgetSettings)
          ? this.clone(widgetSettings, {})
          : {},
        widgetLayout: widgetLayout && typeof widgetLayout === 'object' && !Array.isArray(widgetLayout)
          ? this.clone(widgetLayout, {})
          : {},
        classicResponsiveLayout: localStorage.getItem('dashboard_classic_responsive_layout') === '1',
      };
    },

    makeBlankPageState() {
      return {
        apps: [],
        sites: [],
        widgetSettings: {
          [ONE_BUTTON_SEARCH_WIDGET_ID]: { removed: true },
        },
        widgetLayout: {},
        classicResponsiveLayout: false,
      };
    },

    sanitizePage(rawPage, index = 0) {
      const rawState = rawPage?.state && typeof rawPage.state === 'object' ? rawPage.state : {};
      const now = new Date().toISOString();
      return {
        id: String(rawPage?.id || '').trim() || this.makePageId(),
        name: this.sanitizeName(rawPage?.name, `Page ${index + 1}`),
        createdAt: String(rawPage?.createdAt || now),
        updatedAt: String(rawPage?.updatedAt || rawPage?.createdAt || now),
        state: {
          apps: Array.isArray(rawState.apps) ? this.clone(rawState.apps, []) : [],
          sites: Array.isArray(rawState.sites) ? this.clone(rawState.sites, []) : [],
          widgetSettings: rawState.widgetSettings && typeof rawState.widgetSettings === 'object' && !Array.isArray(rawState.widgetSettings)
            ? this.clone(rawState.widgetSettings, {})
            : {},
          widgetLayout: rawState.widgetLayout && typeof rawState.widgetLayout === 'object' && !Array.isArray(rawState.widgetLayout)
            ? this.clone(rawState.widgetLayout, {})
            : {},
          classicResponsiveLayout: rawState.classicResponsiveLayout === true,
        },
      };
    },

    sanitizeState(rawState) {
      const rawPages = Array.isArray(rawState?.pages) ? rawState.pages : [];
      const usedIds = new Set();
      const pages = rawPages.map((page, index) => {
        const sanitized = this.sanitizePage(page, index);
        let id = sanitized.id;
        while (usedIds.has(id)) id = this.makePageId();
        usedIds.add(id);
        return { ...sanitized, id };
      });

      if (pages.length === 0) {
        const now = new Date().toISOString();
        pages.push({
          id: this.makePageId(),
          name: 'Page 1',
          createdAt: now,
          updatedAt: now,
          state: this.readCurrentPageState(),
        });
      }

      const requestedActiveId = String(rawState?.activePageId || '').trim();
      const activePageId = pages.some((page) => page.id === requestedActiveId)
        ? requestedActiveId
        : pages[0].id;

      return { version: 1, activePageId, pages };
    },

    loadStoredState() {
      const stored = safeParseJson(localStorage.getItem(DASHBOARD_PAGES_KEY) || 'null', null);
      return this.sanitizeState(stored);
    },

    persist() {
      if (!this.state) return;
      localStorage.setItem(DASHBOARD_PAGES_KEY, JSON.stringify(this.state));
    },

    getPages() {
      return Array.isArray(this.state?.pages) ? this.state.pages : [];
    },

    getActivePage() {
      const pages = this.getPages();
      return pages.find((page) => page.id === this.state?.activePageId) || pages[0] || null;
    },

    getPageById(pageId) {
      const id = String(pageId || '').trim();
      return this.getPages().find((page) => page.id === id) || null;
    },

    getPageCount() {
      return this.getPages().length;
    },

    replacePageState(pageId, rawPageState, options = {}) {
      if (!this.initialized || !this.state) return false;
      const targetPage = this.getPageById(pageId);
      if (!targetPage) return false;

      this.captureActivePage({ persist: false });
      const sanitized = this.sanitizePage({
        id: targetPage.id,
        name: targetPage.name,
        createdAt: targetPage.createdAt,
        updatedAt: new Date().toISOString(),
        state: rawPageState,
      });
      targetPage.state = sanitized.state;
      targetPage.updatedAt = sanitized.updatedAt;
      this.persist();

      const shouldOpen = options.open !== false;
      if (targetPage.id === this.state.activePageId) {
        this.applyActivePageToStorage();
        this.refreshRuntime();
        localStorage.setItem(LOCAL_META_KEYS.LAST_MODIFIED, String(Date.now()));
        CloudManager.scheduleSave();
      } else if (shouldOpen) {
        this.switchTo(targetPage.id);
      } else {
        this.renderSettings();
        CloudManager.scheduleSave();
      }
      return true;
    },

    getAdjacentPage(direction = 1) {
      const pages = this.getPages();
      if (pages.length < 2) return null;
      const currentIndex = Math.max(0, pages.findIndex((page) => page.id === this.state?.activePageId));
      const offset = direction < 0 ? -1 : 1;
      const nextIndex = (currentIndex + offset + pages.length) % pages.length;
      return pages[nextIndex] || null;
    },

    writePageStateToStorage(pageState) {
      const state = pageState && typeof pageState === 'object' ? pageState : this.makeBlankPageState();
      localStorage.setItem(STORAGE_KEYS.MODE_APPS.widgets, JSON.stringify(Array.isArray(state.apps) ? state.apps : []));
      localStorage.setItem(STORAGE_KEYS.MODE_SITES.widgets, JSON.stringify(Array.isArray(state.sites) ? state.sites : []));
      localStorage.setItem(
        ONE_BUTTON_WIDGET_SETTINGS_KEY,
        JSON.stringify(state.widgetSettings && typeof state.widgetSettings === 'object' && !Array.isArray(state.widgetSettings) ? state.widgetSettings : {})
      );
      localStorage.setItem(
        ONE_BUTTON_LAYOUT_KEY,
        JSON.stringify(state.widgetLayout && typeof state.widgetLayout === 'object' && !Array.isArray(state.widgetLayout) ? state.widgetLayout : {})
      );
      if (state.classicResponsiveLayout === true) {
        localStorage.setItem('dashboard_classic_responsive_layout', '1');
      } else {
        localStorage.removeItem('dashboard_classic_responsive_layout');
      }
    },

    applyActivePageToStorage() {
      const activePage = this.getActivePage();
      if (!activePage) return;
      this.writePageStateToStorage(activePage.state);
    },

    captureActivePage(options = {}) {
      if (!this.initialized || !this.state) return false;
      const activePage = this.getActivePage();
      if (!activePage) return false;

      const nextState = this.readCurrentPageState();
      const changed = JSON.stringify(activePage.state) !== JSON.stringify(nextState);
      if (!changed) return false;

      activePage.state = nextState;
      activePage.updatedAt = new Date().toISOString();
      if (options.persist !== false) this.persist();
      return true;
    },

    exportState() {
      this.captureActivePage();
      return this.clone(this.state, null);
    },

    importState(rawState) {
      this.state = this.sanitizeState(rawState);
      this.initialized = true;
      this.persist();
      this.applyActivePageToStorage();
      this.syncDocumentState();
    },

    init() {
      this.state = this.loadStoredState();
      this.initialized = true;
      this.persist();
      this.applyActivePageToStorage();
      this.syncDocumentState();
    },

    syncDocumentState() {
      const activePage = this.getActivePage();
      document.body.dataset.dashboardPageId = activePage?.id || '';
      document.body.dataset.dashboardPageCount = String(this.getPageCount());
      document.title = activePage?.name && activePage.name !== 'Page 1'
        ? `${activePage.name} - Dashboard Pro`
        : 'Dashboard';
    },

    refreshRuntime(options = {}) {
      if (!this.initialized || !ONE_BUTTON_MODE) return;
      const useLegacyMotion = options.pageTransition !== true && options.skipMotion !== true;
      if (useLegacyMotion) document.body.classList.add('dashboard-page-changing');
      OneButtonEditor.closeWidgetSettingsPanel();
      OneButtonEditor.closeAddWidgetPanel();
      OneButtonEditor.clearRenderedPageWidgets();
      loadLinks();
      OneButtonEditor.loadLayout();
      OneButtonEditor.alignAllPagesToGrid();
      OneButtonEditor.loadWidgetSettings();
      generateApps();
      generateSites();
      OneButtonEditor.ensureSavedUtilityWidgets();
      OneButtonEditor.ensurePageNavigationWidgets();
      OneButtonEditor.refresh();
      renderLinkManagementUI();
      updateTime();
      if (weatherDataCache) renderWeatherSummaryFromCache();
      this.syncDocumentState();
      this.renderSettings();
      if (settingsPanel?.classList?.contains('open')) renderDesignsUI();
      if (useLegacyMotion) {
        requestAnimationFrame(() => requestAnimationFrame(() => document.body.classList.remove('dashboard-page-changing')));
      }
    },

    getTransitionDirection(targetPageId, requestedDirection = 0) {
      if (Number(requestedDirection) < 0) return -1;
      if (Number(requestedDirection) > 0) return 1;
      const pages = this.getPages();
      const currentIndex = pages.findIndex((page) => page.id === this.state?.activePageId);
      const targetIndex = pages.findIndex((page) => page.id === targetPageId);
      if (currentIndex < 0 || targetIndex < 0 || currentIndex === targetIndex) return 1;
      return targetIndex > currentIndex ? 1 : -1;
    },

    focusPageNavigation(direction) {
      requestAnimationFrame(() => {
        const directionId = direction < 0 ? ONE_BUTTON_PAGE_PREVIOUS_WIDGET_ID : ONE_BUTTON_PAGE_NEXT_WIDGET_ID;
        OneButtonEditor.getWidgetById(directionId)?.focus({ preventScroll: true });
      });
    },

    finishPageTransition(direction, shouldFocusNavigation = false) {
      document.documentElement.classList.remove('dashboard-page-carousel-active');
      delete document.documentElement.dataset.pageCarouselDirection;
      delete document.body.dataset.dashboardPageDirection;
      document.body.classList.remove('dashboard-page-changing');
      this.transitionActive = false;
      this.activeTransition = null;
      if (shouldFocusNavigation) this.focusPageNavigation(direction);
    },

    switchTo(pageId, options = {}) {
      if (!this.initialized || !this.state) return false;
      if (this.transitionActive) return false;
      const target = this.getPages().find((page) => page.id === String(pageId || '').trim());
      if (!target || target.id === this.state.activePageId) return false;

      const direction = this.getTransitionDirection(target.id, options.direction);
      const reduceMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches === true;
      const canUsePageTransition = (
        options.animate !== false
        && !reduceMotion
        && typeof document.startViewTransition === 'function'
      );

      this.captureActivePage({ persist: false });
      let applied = false;
      const applyPage = () => {
        if (applied) return;
        applied = true;
        this.state.activePageId = target.id;
        this.persist();
        this.applyActivePageToStorage();
        this.refreshRuntime({ pageTransition: canUsePageTransition, skipMotion: reduceMotion });
        localStorage.setItem(LOCAL_META_KEYS.LAST_MODIFIED, String(Date.now()));
        CloudManager.scheduleSave();
      };

      document.body.dataset.dashboardPageDirection = direction < 0 ? 'previous' : 'next';

      if (!canUsePageTransition) {
        this.transitionActive = !reduceMotion;
        applyPage();
        window.setTimeout(
          () => this.finishPageTransition(direction, options.focusNavigation === true),
          reduceMotion ? 0 : 300
        );
        return true;
      }

      this.transitionActive = true;
      document.documentElement.classList.add('dashboard-page-carousel-active');
      document.documentElement.dataset.pageCarouselDirection = direction < 0 ? 'previous' : 'next';

      try {
        const transition = document.startViewTransition(() => applyPage());
        this.activeTransition = transition;
        const finish = () => this.finishPageTransition(direction, options.focusNavigation === true);
        transition.finished.then(finish, finish);
      } catch (error) {
        applyPage();
        this.finishPageTransition(direction, options.focusNavigation === true);
      }
      return true;
    },

    navigate(direction) {
      const target = this.getAdjacentPage(direction);
      if (!target) return false;
      return this.switchTo(target.id, { focusNavigation: true, direction });
    },

    addPage(name) {
      if (!this.initialized || !this.state) return;
      this.captureActivePage({ persist: false });
      const pages = this.getPages();
      const now = new Date().toISOString();
      const newPage = {
        id: this.makePageId(),
        name: this.sanitizeName(name, `Page ${pages.length + 1}`),
        createdAt: now,
        updatedAt: now,
        state: this.makeBlankPageState(),
      };
      pages.push(newPage);
      this.persist();
      this.switchTo(newPage.id);
    },

    renamePage(pageId) {
      const page = this.getPages().find((item) => item.id === pageId);
      if (!page) return;
      const requested = prompt('Rename this page:', page.name);
      if (requested == null) return;
      const nextName = this.sanitizeName(requested, page.name);
      if (nextName === page.name) return;
      page.name = nextName;
      page.updatedAt = new Date().toISOString();
      this.persist();
      this.syncDocumentState();
      this.renderSettings();
      OneButtonEditor.ensurePageNavigationWidgets();
      CloudManager.scheduleSave();
    },

    movePage(pageId, offset) {
      const pages = this.getPages();
      const fromIndex = pages.findIndex((page) => page.id === pageId);
      const toIndex = fromIndex + Number(offset || 0);
      if (fromIndex < 0 || toIndex < 0 || toIndex >= pages.length) return;
      const [page] = pages.splice(fromIndex, 1);
      pages.splice(toIndex, 0, page);
      this.persist();
      this.renderSettings();
      OneButtonEditor.ensurePageNavigationWidgets();
      CloudManager.scheduleSave();
    },

    deletePage(pageId) {
      const pages = this.getPages();
      if (pages.length <= 1) return;
      const index = pages.findIndex((page) => page.id === pageId);
      if (index < 0) return;
      const page = pages[index];
      if (!confirm(`Delete the page "${page.name}"?\n\nIts widgets and layout will be removed. This cannot be undone.`)) return;

      const wasActive = page.id === this.state.activePageId;
      pages.splice(index, 1);
      if (wasActive) {
        const replacement = pages[Math.min(index, pages.length - 1)] || pages[0];
        this.state.activePageId = replacement.id;
        this.persist();
        this.applyActivePageToStorage();
        this.refreshRuntime();
      } else {
        this.persist();
        this.renderSettings();
        OneButtonEditor.ensurePageNavigationWidgets();
        OneButtonEditor.refresh();
      }
      CloudManager.scheduleSave();
    },

    getPageWidgetCount(page) {
      const state = page?.state || {};
      const ids = new Set(Array.isArray(state.apps) ? state.apps.map((app) => String(app?.id || '')).filter(Boolean) : []);
      Object.keys(state.widgetLayout || {}).forEach((id) => {
        if (id !== ONE_BUTTON_PAGE_PREVIOUS_WIDGET_ID && id !== ONE_BUTTON_PAGE_NEXT_WIDGET_ID) ids.add(id);
      });
      return ids.size;
    },

    renderSettings() {
      if (!(dashboardPagesList instanceof HTMLElement)) return;
      dashboardPagesList.replaceChildren();
      const pages = this.getPages();
      const activePageId = this.state?.activePageId;

      pages.forEach((page, index) => {
        const row = document.createElement('div');
        row.className = `settings-page-row${page.id === activePageId ? ' is-current' : ''}`;

        const summary = document.createElement('div');
        summary.className = 'settings-page-summary';
        const number = document.createElement('span');
        number.className = 'settings-page-number';
        number.textContent = String(index + 1);
        const copy = document.createElement('span');
        copy.className = 'settings-page-copy';
        const title = document.createElement('strong');
        title.textContent = page.name;
        const detail = document.createElement('small');
        const count = this.getPageWidgetCount(page);
        detail.textContent = page.id === activePageId
          ? `Current page · ${count} item${count === 1 ? '' : 's'}`
          : `${count} item${count === 1 ? '' : 's'}`;
        copy.append(title, detail);
        summary.append(number, copy);

        const actions = document.createElement('div');
        actions.className = 'settings-page-actions';
        const makeAction = (label, icon, onClick, className = '') => {
          const button = document.createElement('button');
          button.type = 'button';
          button.className = `settings-page-action ${className}`.trim();
          button.title = label;
          button.setAttribute('aria-label', label);
          button.innerHTML = icon ? `<i class="uil ${icon}" aria-hidden="true"></i>` : label;
          button.addEventListener('click', onClick);
          return button;
        };

        const openBtn = makeAction(page.id === activePageId ? 'Current' : 'Open', '', () => this.switchTo(page.id), 'settings-page-open');
        openBtn.disabled = page.id === activePageId;
        openBtn.textContent = page.id === activePageId ? 'Current' : 'Open';
        const leftBtn = makeAction('Move page left', 'uil-arrow-up', () => this.movePage(page.id, -1));
        leftBtn.disabled = index === 0;
        const rightBtn = makeAction('Move page right', 'uil-arrow-down', () => this.movePage(page.id, 1));
        rightBtn.disabled = index === pages.length - 1;
        const renameBtn = makeAction('Rename page', 'uil-pen', () => this.renamePage(page.id));
        const deleteBtn = makeAction('Delete page', 'uil-trash-alt', () => this.deletePage(page.id), 'is-danger');
        deleteBtn.disabled = pages.length <= 1;
        actions.append(openBtn, leftBtn, rightBtn, renameBtn, deleteBtn);

        row.append(summary, actions);
        dashboardPagesList.appendChild(row);
      });
    },
  };

  const migrateSeededDefaultProfile = () => {
    const migrationKey = 'dashboard_default_profile_widgets_v3';
    if (localStorage.getItem(migrationKey) === '1') return;

    const savedApps = safeParseJson(localStorage.getItem(STORAGE_KEYS.MODE_APPS.widgets) || 'null', []);
    const savedSites = safeParseJson(localStorage.getItem(STORAGE_KEYS.MODE_SITES.widgets) || 'null', []);
    const apps = Array.isArray(savedApps) ? savedApps : [];
    const sites = Array.isArray(savedSites) ? savedSites : [];
    const layout = safeParseJson(localStorage.getItem(ONE_BUTTON_LAYOUT_KEY) || 'null', {});
    const widgetSettings = safeParseJson(localStorage.getItem(ONE_BUTTON_WIDGET_SETTINGS_KEY) || 'null', {});
    const defaultAppIds = new Set(DEFAULTS.APPS.map((app) => app.id));
    const hasDefaultAppsOnly = apps.length === DEFAULTS.APPS.length
      && apps.every((app) => defaultAppIds.has(String(app?.id || '')))
      && DEFAULTS.APPS.every((defaultApp) => apps.some((app) => (
        app.id === defaultApp.id
        && normalizeDashboardUrl(app.url) === normalizeDashboardUrl(defaultApp.url)
      )));

    const seededWidgetIds = [
      ONE_BUTTON_SEARCH_WIDGET_ID,
      ONE_BUTTON_TIME_WIDGET_ID,
      ONE_BUTTON_DATE_WIDGET_ID,
      ONE_BUTTON_WEATHER_WIDGET_ID,
      ONE_BUTTON_CPU_WIDGET_ID,
      ONE_BUTTON_GPU_WIDGET_ID,
      ONE_BUTTON_RAM_WIDGET_ID,
      ONE_BUTTON_NETWORK_WIDGET_ID,
      ONE_BUTTON_STORAGE_WIDGET_ID,
      ONE_BUTTON_POWER_WIDGET_ID,
      ONE_BUTTON_VRAM_WIDGET_ID,
      ONE_BUTTON_CPU_TEMP_WIDGET_ID,
      ONE_BUTTON_CORE_TEMP_WIDGET_ID,
      ONE_BUTTON_GPU_TEMP_WIDGET_ID,
      ONE_BUTTON_NVME_TEMP_WIDGET_ID,
      ONE_BUTTON_FILEFLOWS_WIDGET_ID,
      ONE_BUTTON_PLEX_RECENT_WIDGET_ID,
      ONE_BUTTON_OVERSEERR_WIDGET_ID,
      ONE_BUTTON_PROCESSES_WIDGET_ID,
    ];
    const knownDefaultIds = new Set([...defaultAppIds, ...seededWidgetIds]);
    const visibleDefaultIds = new Set([
      ...defaultAppIds,
      ONE_BUTTON_SEARCH_WIDGET_ID,
      ONE_BUTTON_TIME_WIDGET_ID,
      ONE_BUTTON_WEATHER_WIDGET_ID,
    ]);
    const hasOnlySeededWidgetData = [
      ...Object.keys(layout),
      ...Object.keys(widgetSettings),
    ].every((widgetId) => knownDefaultIds.has(widgetId));
    const wasAutoSeeded = [
      SERVER_WIDGET_SEED_KEY,
      TEMPERATURE_WIDGET_SEED_KEY,
      POWER_WIDGET_SEED_KEY,
      SERVER_CONTENT_WIDGET_SEED_KEY,
    ].some((seedKey) => localStorage.getItem(seedKey) === '1');

    if (hasDefaultAppsOnly && sites.length === 0 && hasOnlySeededWidgetData && wasAutoSeeded) {
      Object.keys(layout).forEach((widgetId) => delete layout[widgetId]);
      Object.assign(layout, buildDefaultDashboardWidgetLayout(DEFAULTS.APPS));
      seededWidgetIds.forEach((widgetId) => {
        widgetSettings[widgetId] = {
          ...(widgetSettings[widgetId] || {}),
          removed: !visibleDefaultIds.has(widgetId),
        };
      });
      localStorage.setItem(ONE_BUTTON_LAYOUT_KEY, JSON.stringify(layout));
      localStorage.setItem(ONE_BUTTON_WIDGET_SETTINGS_KEY, JSON.stringify(widgetSettings));
      localStorage.removeItem('dashboard_classic_responsive_layout');
    }

    localStorage.setItem(migrationKey, '1');
  };

  migrateSeededDefaultProfile();

  const ServerMetricsManager = {
    refreshMs: 2000,
    timerId: 0,
    inFlight: false,
    latest: null,
    failed: false,
    historyByType: {
      cpu: [],
      gpu: [],
      ram: [],
      network: [],
      networkUpload: [],
      storage: [],
      power: [],
      vram: [],
      'cpu-temp': [],
      'core-temp': [],
      'gpu-temp': [],
      'nvme-temp': [],
    },

    start() {
      if (!ServerWidgetAccess.isUnlocked()) return;
      if (this.timerId) return;
      this.refresh();
      this.timerId = window.setInterval(() => this.refresh(), this.refreshMs);
    },

    stop() {
      if (!this.timerId) return;
      window.clearInterval(this.timerId);
      this.timerId = 0;
    },

    formatNumber(value, digits = 0) {
      const numeric = Number(value);
      if (!Number.isFinite(numeric)) return '—';
      return numeric.toLocaleString(undefined, {
        minimumFractionDigits: digits,
        maximumFractionDigits: digits,
      });
    },

    formatStorage(gb) {
      const numeric = Number(gb);
      if (!Number.isFinite(numeric)) return '—';
      if (numeric >= 1024) return `${this.formatNumber(numeric / 1024, 1)} TB`;
      return `${this.formatNumber(numeric, 0)} GB`;
    },

    formatMemory(mb) {
      const numeric = Number(mb);
      if (!Number.isFinite(numeric)) return '—';
      if (numeric >= 1024) {
        const gb = numeric / 1024;
        return `${this.formatNumber(gb, Number.isInteger(gb) ? 0 : 1)} GB`;
      }
      return `${this.formatNumber(numeric, 0)} MB`;
    },

    getPowerSources(data, selectedSourceIds = []) {
      const allSources = Array.isArray(data?.power?.sources) ? data.power.sources : [];
      const selectedIds = Array.isArray(selectedSourceIds)
        ? selectedSourceIds.map((id) => String(id || '').trim()).filter(Boolean)
        : [];
      return selectedIds.length > 0
        ? allSources.filter((source) => selectedIds.includes(String(source?.id || '').trim()))
        : allSources;
    },

    getPowerSeries(data, selectedSourceIds = []) {
      const sources = this.getPowerSources(data, selectedSourceIds);
      const seriesLength = Math.max(0, ...sources.map((source) => Array.isArray(source?.series) ? source.series.length : 0));
      return Array.from({ length: seriesLength }, (_, index) => sources.reduce((total, source) => {
        const series = Array.isArray(source?.series) ? source.series : [];
        const sourceOffset = seriesLength - series.length;
        return total + (index >= sourceOffset ? Number(series[index - sourceOffset]) || 0 : 0);
      }, 0));
    },

    getPowerSummary(data, selectedSourceIds = []) {
      const sources = this.getPowerSources(data, selectedSourceIds);
      const watts = sources.reduce((total, source) => total + (Number(source?.watts) || 0), 0);
      return {
        watts,
        sources,
        label: sources.length === 1 ? String(sources[0]?.name || '1 source') : `${sources.length} sources`,
      };
    },

    getStorageDrives(data, selectedDriveNames = []) {
      const allDrives = Array.isArray(data?.storage) ? data.storage : [];
      const selectedNames = Array.isArray(selectedDriveNames)
        ? selectedDriveNames.map((name) => String(name || '').trim()).filter(Boolean)
        : [];
      return selectedNames.length > 0
        ? allDrives.filter((drive) => selectedNames.includes(String(drive?.name || '').trim()))
        : allDrives;
    },

    getStorageSummary(data, selectedDriveNames = []) {
      const drives = this.getStorageDrives(data, selectedDriveNames);
      const used = drives.reduce((sum, drive) => sum + (Number(drive?.used) || 0), 0);
      const total = drives.reduce((sum, drive) => sum + (Number(drive?.total) || 0), 0);
      return {
        used,
        total,
        percent: total > 0 ? (used / total) * 100 : 0,
        drives: drives.length,
        label: drives.length === 1 ? String(drives[0]?.name || '1 drive') : `${drives.length} drives`,
      };
    },

    getStorageColor(percent) {
      const value = Math.max(0, Math.min(100, Number(percent) || 0));
      if (value >= 90) return '#ef5f5f';
      if (value >= 75) return '#e9a23b';
      return '#55c98b';
    },

    getTemperatureColor(type, temperature) {
      const value = Number(temperature);
      if (!Number.isFinite(value)) return '#f5f5f5';
      const thresholdsByType = {
        'cpu-temp': { warm: 65, hot: 80 },
        'core-temp': { warm: 65, hot: 80 },
        'gpu-temp': { warm: 70, hot: 83 },
        'nvme-temp': { warm: 55, hot: 70 },
      };
      const thresholds = thresholdsByType[type] || { warm: 65, hot: 80 };
      if (value >= thresholds.hot) return '#ef5f5f';
      if (value >= thresholds.warm) return '#e9a23b';
      return '#55c98b';
    },

    renderStorageBreakdown(widgetEl) {
      const listEl = widgetEl.querySelector('.server-storage-list');
      if (!(listEl instanceof HTMLElement)) return;
      const isSeparate = widgetEl.dataset.storageLayout === 'separate';
      widgetEl.classList.toggle('server-storage-separate', isSeparate);
      if (!isSeparate || !this.latest) {
        listEl.replaceChildren();
        return;
      }

      const selectedNames = String(widgetEl.dataset.storageDrives || '')
        .split('|')
        .map((name) => name.trim())
        .filter(Boolean);
      const drives = this.getStorageDrives(this.latest, selectedNames);
      const useCapacityColors = widgetEl.dataset.storageAutoColor === 'true';
      const manualAccent = String(widgetEl.dataset.metricAccent || '#f5f5f5');
      const fragment = document.createDocumentFragment();

      drives.forEach((drive) => {
        const used = Number(drive?.used) || 0;
        const total = Number(drive?.total) || 0;
        const percent = total > 0 ? Math.max(0, Math.min(100, (used / total) * 100)) : 0;
        const row = document.createElement('div');
        row.className = 'server-storage-row';
        row.style.setProperty('--storage-row-accent', useCapacityColors ? this.getStorageColor(percent) : manualAccent);

        const heading = document.createElement('div');
        heading.className = 'server-storage-row-heading';
        const name = document.createElement('span');
        name.className = 'server-storage-row-name';
        name.textContent = String(drive?.name || 'Drive');
        const value = document.createElement('strong');
        value.className = 'server-storage-row-value';
        value.textContent = `${this.formatNumber(percent, 0)}%`;
        heading.append(name, value);

        const meter = document.createElement('div');
        meter.className = 'server-storage-row-meter';
        meter.setAttribute('role', 'meter');
        meter.setAttribute('aria-label', `${name.textContent} storage used ${this.formatNumber(percent, 0)} percent`);
        meter.setAttribute('aria-valuemin', '0');
        meter.setAttribute('aria-valuemax', '100');
        meter.setAttribute('aria-valuenow', percent.toFixed(1));
        const fill = document.createElement('span');
        fill.style.width = `${percent.toFixed(1)}%`;
        meter.append(fill);

        const detail = document.createElement('span');
        detail.className = 'server-storage-row-detail';
        detail.textContent = `${this.formatStorage(used)} / ${this.formatStorage(total)}`;
        row.append(heading, meter, detail);
        fragment.append(row);
      });

      listEl.replaceChildren(fragment);
    },

    renderPowerBreakdown(widgetEl) {
      const listEl = widgetEl.querySelector('.server-storage-list');
      if (!(listEl instanceof HTMLElement)) return;
      const displayStyle = String(widgetEl.dataset.metricStyle || 'bar');
      const supportsSeparateRows = displayStyle === 'bar' || displayStyle === 'numbers';
      const isSeparate = widgetEl.dataset.powerLayout === 'separate' && supportsSeparateRows;
      widgetEl.classList.toggle('server-power-separate', isSeparate);
      if (!isSeparate || !this.latest) {
        listEl.replaceChildren();
        return;
      }

      const selectedIds = String(widgetEl.dataset.powerSources || '')
        .split('|')
        .map((id) => id.trim())
        .filter(Boolean);
      const sources = this.getPowerSources(this.latest, selectedIds);
      const totalWatts = sources.reduce((total, source) => total + (Number(source?.watts) || 0), 0);
      const manualAccent = String(widgetEl.dataset.metricAccent || '#f5f5f5');
      const fragment = document.createDocumentFragment();

      sources.forEach((source) => {
        const watts = Math.max(0, Number(source?.watts) || 0);
        const share = totalWatts > 0 ? (watts / totalWatts) * 100 : 0;
        const row = document.createElement('div');
        row.className = 'server-storage-row';
        row.style.setProperty('--storage-row-accent', manualAccent);

        const heading = document.createElement('div');
        heading.className = 'server-storage-row-heading';
        const name = document.createElement('span');
        name.className = 'server-storage-row-name';
        name.textContent = String(source?.name || 'Power source');
        const value = document.createElement('strong');
        value.className = 'server-storage-row-value';
        value.textContent = `${this.formatNumber(watts, 1)} W`;
        heading.append(name, value);

        const meter = document.createElement('div');
        meter.className = 'server-storage-row-meter';
        meter.setAttribute('role', 'meter');
        meter.setAttribute('aria-label', `${name.textContent} is drawing ${this.formatNumber(watts, 1)} watts`);
        meter.setAttribute('aria-valuemin', '0');
        meter.setAttribute('aria-valuemax', '100');
        meter.setAttribute('aria-valuenow', share.toFixed(1));
        const fill = document.createElement('span');
        fill.style.width = `${share.toFixed(1)}%`;
        meter.append(fill);

        const detail = document.createElement('span');
        detail.className = 'server-storage-row-detail';
        detail.textContent = `${this.formatNumber(share, 0)}% of selected power draw`;
        row.append(heading, meter, detail);
        fragment.append(row);
      });

      listEl.replaceChildren(fragment);
    },

    getMetric(type, data, widgetEl = null) {
      if (type === 'cpu') {
        return {
          value: this.formatNumber(data?.cpu?.percent, 0),
          unit: '%',
          progress: Number(data?.cpu?.percent) || 0,
          chartValue: Number(data?.cpu?.percent) || 0,
          detail: 'Processor load',
        };
      }
      if (type === 'gpu') {
        if (data?.gpu?.available) {
          const temperature = Number(data?.gpu?.temperature);
          return {
            value: this.formatNumber(data?.gpu?.percent, 0),
            unit: '%',
            progress: Number(data?.gpu?.percent) || 0,
            chartValue: Number(data?.gpu?.percent) || 0,
            detail: Number.isFinite(temperature)
              ? `${data?.gpu?.name || 'GPU'} · ${this.formatNumber(temperature, 0)}°C`
              : (data?.gpu?.name || 'GPU load'),
          };
        }
        return {
          value: '—',
          unit: '%',
          progress: 0,
          chartValue: 0,
          detail: 'GPU utilisation sensor unavailable',
        };
      }
      if (type === 'ram') {
        return {
          value: this.formatNumber(data?.ram?.percent, 0),
          unit: '%',
          progress: Number(data?.ram?.percent) || 0,
          chartValue: Number(data?.ram?.percent) || 0,
          detail: `${this.formatNumber(data?.ram?.usedGb, 1)} / ${this.formatNumber(data?.ram?.totalGb, 1)} GB`,
        };
      }
      if (type === 'vram') {
        const usedMb = Number(data?.gpu?.vramUsedMb);
        const totalMb = Number(data?.gpu?.vramTotalMb);
        const percent = Number(data?.gpu?.vramPercent);
        const available = data?.gpu?.available && Number.isFinite(totalMb) && totalMb > 0;
        return {
          value: available ? this.formatNumber(percent, 0) : '—',
          unit: '%',
          progress: available ? percent : 0,
          chartValue: available ? percent : 0,
          detail: available
            ? `${this.formatMemory(usedMb)} / ${this.formatMemory(totalMb)}`
            : 'GPU memory sensor unavailable',
        };
      }
      if (type === 'power') {
        const selectedSources = widgetEl instanceof HTMLElement
          ? String(widgetEl.dataset.powerSources || '').split('|').map((id) => id.trim()).filter(Boolean)
          : [];
        const power = this.getPowerSummary(data, selectedSources);
        const powerSeries = this.getPowerSeries(data, selectedSources);
        const recentPeak = Math.max(power.watts, ...powerSeries, 0);
        return {
          value: power.sources.length > 0 ? this.formatNumber(power.watts, 1) : '—',
          unit: 'W',
          progress: recentPeak > 0 ? (power.watts / recentPeak) * 100 : null,
          chartValue: power.sources.length > 0 ? power.watts : Number.NaN,
          detail: power.sources.length > 0 ? `${power.label} · Live power draw` : 'Power sensors unavailable',
        };
      }
      if (TEMPERATURE_WIDGET_TYPES.has(type)) {
        const temperatureByType = {
          'cpu-temp': data?.temperatures?.cpu,
          'core-temp': data?.temperatures?.cores,
          'gpu-temp': data?.gpu?.temperature || data?.temperatures?.gpu,
          'nvme-temp': data?.temperatures?.nvme,
        };
        const detailByType = {
          'cpu-temp': 'CPU package sensor',
          'core-temp': 'Average CPU core temperature',
          'gpu-temp': `${data?.gpu?.name || 'GPU'} thermal sensor`,
          'nvme-temp': 'NVMe drive sensor',
        };
        const temperature = Number(temperatureByType[type]);
        const available = Number.isFinite(temperature) && temperature > 0;
        return {
          value: available ? this.formatNumber(temperature, 0) : '—',
          unit: '°C',
          progress: available ? temperature : null,
          chartValue: available ? temperature : Number.NaN,
          detail: available ? detailByType[type] : `${detailByType[type]} unavailable`,
        };
      }
      if (type === 'network') {
        const networkMode = widgetEl instanceof HTMLElement
          ? String(widgetEl.dataset.networkMode || 'both')
          : 'both';
        const isUploadOnly = networkMode === 'upload';
        const currentValue = isUploadOnly ? data?.network?.upMbps : data?.network?.downMbps;
        return {
          value: this.formatNumber(currentValue, 1),
          unit: 'Mb/s',
          progress: null,
          chartValue: Number(currentValue) || 0,
          detail: networkMode === 'both'
            ? 'Current download and upload throughput'
            : (isUploadOnly ? '↑ Upload throughput' : '↓ Download throughput'),
        };
      }
      if (type === 'storage') {
        const selectedDrives = widgetEl instanceof HTMLElement
          ? String(widgetEl.dataset.storageDrives || '').split('|').map((name) => name.trim()).filter(Boolean)
          : [];
        const storage = this.getStorageSummary(data, selectedDrives);
        return {
          value: this.formatNumber(storage.percent, 0),
          unit: '%',
          progress: storage.percent,
          chartValue: storage.percent,
          detail: `${storage.label} · ${this.formatStorage(storage.used)} / ${this.formatStorage(storage.total)}`,
        };
      }
      return null;
    },

    recordHistory() {
      if (!this.latest) return;
      SERVER_WIDGET_TYPES.forEach((type) => {
        const metric = this.getMetric(type, this.latest);
        const value = Number(metric?.chartValue);
        if (!Number.isFinite(value)) return;
        const history = this.historyByType[type] || (this.historyByType[type] = []);
        history.push(value);
        if (history.length > 60) history.splice(0, history.length - 60);
      });
      const uploadValue = Number(this.latest?.network?.upMbps);
      if (Number.isFinite(uploadValue)) {
        const uploadHistory = this.historyByType.networkUpload;
        uploadHistory.push(uploadValue);
        if (uploadHistory.length > 60) uploadHistory.splice(0, uploadHistory.length - 60);
      }
    },

    getSeries(type, widgetEl = null, networkDirection = '') {
      const selectedNetworkDirection = networkDirection
        || (widgetEl instanceof HTMLElement && widgetEl.dataset.networkMode === 'upload' ? 'upload' : 'download');
      const sourceByType = {
        cpu: this.latest?.cpu?.series,
        gpu: this.latest?.gpu?.series,
        ram: this.latest?.ram?.series,
        vram: this.latest?.gpu?.vramSeries,
        power: this.getPowerSeries(
          this.latest,
          widgetEl instanceof HTMLElement
            ? String(widgetEl.dataset.powerSources || '').split('|').map((id) => id.trim()).filter(Boolean)
            : [],
        ),
        network: selectedNetworkDirection === 'upload'
          ? this.latest?.network?.upSeries
          : this.latest?.network?.downSeries,
        'cpu-temp': this.latest?.temperatures?.cpuSeries,
        'core-temp': this.latest?.temperatures?.coreSeries,
        'gpu-temp': this.latest?.temperatures?.gpuSeries,
        'nvme-temp': this.latest?.temperatures?.nvmeSeries,
      };
      const source = Array.isArray(sourceByType[type]) && sourceByType[type].length > 1
        ? sourceByType[type]
        : (type === 'network' && selectedNetworkDirection === 'upload'
          ? this.historyByType.networkUpload
          : this.historyByType[type]);
      return (Array.isArray(source) ? source : [])
        .map(Number)
        .filter(Number.isFinite)
        .slice(-60);
    },

    renderSparkline(widgetEl, type) {
      const lineEl = widgetEl.querySelector('.server-metric-graph-line');
      const secondaryLineEl = widgetEl.querySelector('.server-metric-graph-line-secondary');
      const fillEl = widgetEl.querySelector('.server-metric-graph-fill');
      if (!(lineEl instanceof SVGElement) || !(fillEl instanceof SVGElement)) return;
      const networkMode = type === 'network' ? String(widgetEl.dataset.networkMode || 'both') : '';
      const primaryDirection = networkMode === 'upload' ? 'upload' : 'download';
      const series = this.getSeries(type, widgetEl, primaryDirection);
      const secondarySeries = type === 'network' && networkMode === 'both'
        ? this.getSeries(type, widgetEl, 'upload')
        : [];
      if (series.length < 2) {
        lineEl.setAttribute('points', '');
        if (secondaryLineEl instanceof SVGElement) secondaryLineEl.setAttribute('points', '');
        fillEl.setAttribute('d', '');
        return;
      }

      const width = 180;
      const height = 62;
      const isPercent = type !== 'network' && type !== 'power';
      const scaleSeries = secondarySeries.length > 1 ? [...series, ...secondarySeries] : series;
      let min = isPercent ? 0 : Math.min(...scaleSeries);
      let max = isPercent ? 100 : Math.max(...scaleSeries, 1);
      if (isPercent && type !== 'storage') {
        const seriesMin = Math.min(...series);
        const seriesMax = Math.max(...series);
        const padding = Math.max(4, (seriesMax - seriesMin) * 0.28);
        min = Math.max(0, seriesMin - padding);
        max = Math.min(100, seriesMax + padding);
        if (max - min < 12) {
          const midpoint = (max + min) / 2;
          min = Math.max(0, midpoint - 6);
          max = Math.min(100, midpoint + 6);
        }
      }
      const range = Math.max(1, max - min);
      const buildPoints = (values) => values.map((value, index) => {
        const x = (index / (values.length - 1)) * width;
        const y = height - (((value - min) / range) * (height - 8)) - 4;
        return [Number(x.toFixed(2)), Number(y.toFixed(2))];
      });
      const points = buildPoints(series);
      const pointString = points.map(([x, y]) => `${x},${y}`).join(' ');
      lineEl.setAttribute('points', pointString);
      if (secondaryLineEl instanceof SVGElement) {
        const secondaryPointString = secondarySeries.length > 1
          ? buildPoints(secondarySeries).map(([x, y]) => `${x},${y}`).join(' ')
          : '';
        secondaryLineEl.setAttribute('points', secondaryPointString);
      }
      fillEl.setAttribute('d', `M 0 ${height} L ${pointString.replaceAll(' ', ' L ')} L ${width} ${height} Z`);
    },

    renderWidget(widgetEl) {
      if (!(widgetEl instanceof HTMLElement)) return;
      const type = String(widgetEl.dataset.widgetType || '');
      const valueEl = widgetEl.querySelector('.server-metric-value');
      const unitEl = widgetEl.querySelector('.server-metric-unit');
      const detailEl = widgetEl.querySelector('.server-metric-detail');
      const statusEl = widgetEl.querySelector('.server-metric-status');
      const progressEl = widgetEl.querySelector('.server-metric-progress');
      const progressFillEl = widgetEl.querySelector('.server-metric-progress-fill');

      if (!this.latest) {
        if (valueEl) valueEl.textContent = '—';
        if (unitEl) unitEl.textContent = '';
        if (detailEl) detailEl.textContent = this.failed ? 'Server unavailable' : 'Connecting…';
        if (statusEl) statusEl.textContent = this.failed ? 'Offline' : 'Live';
        widgetEl.classList.toggle('server-metric-offline', this.failed);
        return;
      }

      const metric = this.getMetric(type, this.latest, widgetEl);
      if (!metric) return;
      if (valueEl) valueEl.textContent = metric.value;
      if (unitEl) unitEl.textContent = metric.unit;
      if (detailEl) detailEl.textContent = metric.detail;
      if (statusEl) statusEl.textContent = 'Live';
      widgetEl.classList.remove('server-metric-offline');
      if (type === 'network') {
        const downValueEl = widgetEl.querySelector('[data-network-value="download"]');
        const upValueEl = widgetEl.querySelector('[data-network-value="upload"]');
        if (downValueEl) downValueEl.textContent = this.formatNumber(this.latest?.network?.downMbps, 1);
        if (upValueEl) upValueEl.textContent = this.formatNumber(this.latest?.network?.upMbps, 1);
      }
      const componentTemperature = type === 'cpu'
        ? Number(this.latest?.temperatures?.cpu)
        : (type === 'gpu'
          ? Number(this.latest?.gpu?.temperature || this.latest?.temperatures?.gpu)
          : Number.NaN);
      const gaugeTemperatureEl = widgetEl.querySelector('.server-metric-gauge-temperature');
      if (gaugeTemperatureEl instanceof HTMLElement) {
        gaugeTemperatureEl.textContent = Number.isFinite(componentTemperature) && componentTemperature > 0
          ? `${this.formatNumber(componentTemperature, 1)}°C`
          : '—';
      }
      const gaugeVramEl = widgetEl.querySelector('.server-metric-gauge-vram');
      if (gaugeVramEl instanceof HTMLElement) {
        const vramUsedMb = Number(this.latest?.gpu?.vramUsedMb);
        const vramTotalMb = Number(this.latest?.gpu?.vramTotalMb);
        gaugeVramEl.textContent = Number.isFinite(vramTotalMb) && vramTotalMb > 0
          ? `${this.formatMemory(vramUsedMb)} / ${this.formatMemory(vramTotalMb)}`
          : '—';
      }
      this.renderSparkline(widgetEl, type);
      if (type === 'storage') this.renderStorageBreakdown(widgetEl);
      if (type === 'power') this.renderPowerBreakdown(widgetEl);

      if (progressEl instanceof HTMLElement && progressFillEl instanceof HTMLElement) {
        const hasProgress = Number.isFinite(Number(metric.progress));
        progressEl.hidden = !hasProgress;
        if (hasProgress) {
          const percent = Math.max(0, Math.min(100, Number(metric.progress)));
          progressFillEl.style.width = `${percent.toFixed(1)}%`;
          progressEl.setAttribute('aria-label', TEMPERATURE_WIDGET_TYPES.has(type)
            ? `${this.formatNumber(percent, 0)} degrees Celsius`
            : (type === 'power'
              ? `Power draw is ${metric.value} watts, ${this.formatNumber(percent, 0)} percent of the recent peak`
              : (type === 'vram'
                ? `GPU memory usage ${this.formatNumber(percent, 0)} percent`
                : `${type} usage ${this.formatNumber(percent, 0)} percent`)));
        }
      }

      const series = this.getSeries(type, widgetEl);
      const recentPeak = Math.max(...series, 0);
      const gaugePercent = Number.isFinite(Number(metric.progress))
        ? Math.max(0, Math.min(100, Number(metric.progress)))
        : (recentPeak > 0 ? Math.max(0, Math.min(100, (Number(metric.chartValue) / recentPeak) * 100)) : 0);
      widgetEl.style.setProperty('--server-metric-progress', gaugePercent.toFixed(1));
      const gaugeEl = widgetEl.querySelector('.server-metric-gauge');
      if (gaugeEl instanceof HTMLElement) {
        const networkDirection = widgetEl.dataset.networkMode === 'upload' ? 'upload' : 'download';
        let gaugeLabel = type === 'network'
          ? `Current ${networkDirection} rate is ${metric.value} ${metric.unit}`
          : (type === 'power'
            ? `Current power draw is ${metric.value} watts`
            : (type === 'vram'
              ? `GPU memory usage is ${metric.value} percent, ${metric.detail}`
              : (TEMPERATURE_WIDGET_TYPES.has(type)
                ? `${metric.value} degrees Celsius`
                : `${type} usage ${this.formatNumber(gaugePercent, 0)} percent`)));
        if (
          widgetEl.dataset.gaugeTemperature === 'true'
          && Number.isFinite(componentTemperature)
          && componentTemperature > 0
        ) {
          gaugeLabel += `, temperature ${this.formatNumber(componentTemperature, 1)} degrees Celsius`;
        }
        if (widgetEl.dataset.gaugeVram === 'true' && type === 'gpu') {
          gaugeLabel += `, GPU memory ${gaugeVramEl?.textContent || 'unavailable'}`;
        }
        gaugeEl.setAttribute('aria-label', gaugeLabel);
      }
      const gaugeValueEl = widgetEl.querySelector('.server-metric-gauge-value');
      if (gaugeValueEl instanceof SVGCircleElement) {
        gaugeValueEl.style.strokeDasharray = `${(gaugePercent * 0.75).toFixed(2)} 100`;
      }

      if (
        type === 'storage'
        && widgetEl.dataset.storageAutoColor === 'true'
        && widgetEl.dataset.storageLayout !== 'separate'
      ) {
        widgetEl.style.setProperty('--server-metric-visual-accent', this.getStorageColor(gaugePercent));
      }
      if (TEMPERATURE_WIDGET_TYPES.has(type)) {
        const useAutomaticColor = widgetEl.dataset.temperatureAutoColor === 'true';
        const temperature = Number(metric.chartValue);
        const manualAccent = String(widgetEl.dataset.metricAccent || '#f5f5f5');
        widgetEl.style.setProperty(
          '--server-metric-visual-accent',
          useAutomaticColor && Number.isFinite(temperature)
            ? this.getTemperatureColor(type, temperature)
            : manualAccent,
        );
      }
    },

    renderAll() {
      document.querySelectorAll('#apps .one-button-server-widget').forEach((widgetEl) => this.renderWidget(widgetEl));
      document.querySelectorAll('#apps .one-button-server-content-widget').forEach((widgetEl) => OneButtonEditor.renderServerContentWidget(widgetEl));
    },

    async refresh() {
      if (!ServerWidgetAccess.isUnlocked()) return;
      if (this.inFlight || document.visibilityState === 'hidden') return;
      this.inFlight = true;
      try {
        const response = await fetch('/api/dashboard', { cache: 'no-store' });
        if (!response.ok) throw new Error(`Dashboard API returned ${response.status}`);
        this.latest = await response.json();
        this.failed = false;
        this.recordHistory();
      } catch (error) {
        this.failed = true;
        console.warn('Server metrics are temporarily unavailable.', error);
      } finally {
        this.inFlight = false;
        this.renderAll();
      }
    },
  };

  function sha256Fallback(value) {
    const roundConstants = [
      0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 0x3956c25b, 0x59f111f1, 0x923f82a4, 0xab1c5ed5,
      0xd807aa98, 0x12835b01, 0x243185be, 0x550c7dc3, 0x72be5d74, 0x80deb1fe, 0x9bdc06a7, 0xc19bf174,
      0xe49b69c1, 0xefbe4786, 0x0fc19dc6, 0x240ca1cc, 0x2de92c6f, 0x4a7484aa, 0x5cb0a9dc, 0x76f988da,
      0x983e5152, 0xa831c66d, 0xb00327c8, 0xbf597fc7, 0xc6e00bf3, 0xd5a79147, 0x06ca6351, 0x14292967,
      0x27b70a85, 0x2e1b2138, 0x4d2c6dfc, 0x53380d13, 0x650a7354, 0x766a0abb, 0x81c2c92e, 0x92722c85,
      0xa2bfe8a1, 0xa81a664b, 0xc24b8b70, 0xc76c51a3, 0xd192e819, 0xd6990624, 0xf40e3585, 0x106aa070,
      0x19a4c116, 0x1e376c08, 0x2748774c, 0x34b0bcb5, 0x391c0cb3, 0x4ed8aa4a, 0x5b9cca4f, 0x682e6ff3,
      0x748f82ee, 0x78a5636f, 0x84c87814, 0x8cc70208, 0x90befffa, 0xa4506ceb, 0xbef9a3f7, 0xc67178f2,
    ];
    const text = String(value || '');
    const bytes = typeof TextEncoder === 'function'
      ? new TextEncoder().encode(text)
      : Uint8Array.from(unescape(encodeURIComponent(text)), (character) => character.charCodeAt(0));
    const bitLength = bytes.length * 8;
    const paddedLength = Math.ceil((bytes.length + 9) / 64) * 64;
    const padded = new Uint8Array(paddedLength);
    padded.set(bytes);
    padded[bytes.length] = 0x80;
    const view = new DataView(padded.buffer);
    view.setUint32(paddedLength - 8, Math.floor(bitLength / 0x100000000), false);
    view.setUint32(paddedLength - 4, bitLength >>> 0, false);

    let h0 = 0x6a09e667;
    let h1 = 0xbb67ae85;
    let h2 = 0x3c6ef372;
    let h3 = 0xa54ff53a;
    let h4 = 0x510e527f;
    let h5 = 0x9b05688c;
    let h6 = 0x1f83d9ab;
    let h7 = 0x5be0cd19;
    const words = new Uint32Array(64);
    const rotateRight = (word, bits) => (word >>> bits) | (word << (32 - bits));

    for (let offset = 0; offset < paddedLength; offset += 64) {
      for (let index = 0; index < 16; index += 1) {
        words[index] = view.getUint32(offset + (index * 4), false);
      }
      for (let index = 16; index < 64; index += 1) {
        const s0 = rotateRight(words[index - 15], 7) ^ rotateRight(words[index - 15], 18) ^ (words[index - 15] >>> 3);
        const s1 = rotateRight(words[index - 2], 17) ^ rotateRight(words[index - 2], 19) ^ (words[index - 2] >>> 10);
        words[index] = (words[index - 16] + s0 + words[index - 7] + s1) >>> 0;
      }

      let a = h0;
      let b = h1;
      let c = h2;
      let d = h3;
      let e = h4;
      let f = h5;
      let g = h6;
      let h = h7;

      for (let index = 0; index < 64; index += 1) {
        const sigma1 = rotateRight(e, 6) ^ rotateRight(e, 11) ^ rotateRight(e, 25);
        const choice = (e & f) ^ (~e & g);
        const temp1 = (h + sigma1 + choice + roundConstants[index] + words[index]) >>> 0;
        const sigma0 = rotateRight(a, 2) ^ rotateRight(a, 13) ^ rotateRight(a, 22);
        const majority = (a & b) ^ (a & c) ^ (b & c);
        const temp2 = (sigma0 + majority) >>> 0;
        h = g;
        g = f;
        f = e;
        e = (d + temp1) >>> 0;
        d = c;
        c = b;
        b = a;
        a = (temp1 + temp2) >>> 0;
      }

      h0 = (h0 + a) >>> 0;
      h1 = (h1 + b) >>> 0;
      h2 = (h2 + c) >>> 0;
      h3 = (h3 + d) >>> 0;
      h4 = (h4 + e) >>> 0;
      h5 = (h5 + f) >>> 0;
      h6 = (h6 + g) >>> 0;
      h7 = (h7 + h) >>> 0;
    }

    return [h0, h1, h2, h3, h4, h5, h6, h7]
      .map((word) => word.toString(16).padStart(8, '0'))
      .join('');
  }

  const ServerWidgetAccess = {
    receiptVersion: 1,
    accessPromptResolver: null,

    isProtectedType(widgetType) {
      return ALL_SERVER_WIDGET_TYPES.has(String(widgetType || '').trim());
    },

    getStoredReceipt() {
      return safeParseJson(localStorage.getItem(LOCAL_META_KEYS.SERVER_WIDGET_ACCESS) || 'null', null);
    },

    isValidReceipt(receipt) {
      return receipt?.version === this.receiptVersion
        && receipt?.unlocked === true
        && String(receipt?.verifier || '') === CONFIG.SERVER_WIDGET_ACCESS.CODE_SHA256;
    },

    isUnlocked() {
      return this.isValidReceipt(this.getStoredReceipt());
    },

    canUse(widgetType) {
      return !this.isProtectedType(widgetType) || this.isUnlocked();
    },

    async hashCode(value) {
      const candidate = String(value || '').trim();
      if (globalThis.crypto?.subtle && typeof TextEncoder === 'function') {
        try {
          const bytes = new TextEncoder().encode(candidate);
          const digest = await globalThis.crypto.subtle.digest('SHA-256', bytes);
          return Array.from(new Uint8Array(digest), (byte) => byte.toString(16).padStart(2, '0')).join('');
        } catch (error) {
          console.warn('Browser SHA-256 was unavailable; using the local compatibility verifier.', error);
        }
      }
      return sha256Fallback(candidate);
    },

    storeReceipt() {
      localStorage.setItem(LOCAL_META_KEYS.SERVER_WIDGET_ACCESS, JSON.stringify({
        version: this.receiptVersion,
        unlocked: true,
        verifier: CONFIG.SERVER_WIDGET_ACCESS.CODE_SHA256,
      }));
    },

    exportCloudState() {
      return this.isUnlocked() ? {
        version: this.receiptVersion,
        unlocked: true,
        verifier: CONFIG.SERVER_WIDGET_ACCESS.CODE_SHA256,
      } : {
        version: this.receiptVersion,
        unlocked: false,
      };
    },

    importCloudState(cloudState) {
      if (cloudState?.version === this.receiptVersion && cloudState?.unlocked === false) {
        localStorage.removeItem(LOCAL_META_KEYS.SERVER_WIDGET_ACCESS);
        this.applyState();
        return false;
      }

      if (this.isValidReceipt(cloudState)) {
        this.storeReceipt();
        this.applyState();
        return false;
      }

      // Keep a valid local unlock if this is an older cloud save, then add the
      // receipt to Drive on the next automatic upload.
      if (this.isUnlocked()) {
        localStorage.setItem(LOCAL_META_KEYS.CLOUD_PUSH_ON_START, '1');
        this.applyState();
        return true;
      }

      localStorage.removeItem(LOCAL_META_KEYS.SERVER_WIDGET_ACCESS);
      this.applyState();
      return false;
    },

    async unlock(code) {
      const candidate = String(code || '').trim();
      if (!candidate) return { ok: false, message: 'Enter the admin code.' };

      const verifier = await this.hashCode(candidate);
      if (verifier !== CONFIG.SERVER_WIDGET_ACCESS.CODE_SHA256) {
        return { ok: false, message: 'That admin code is not correct.' };
      }

      this.storeReceipt();
      localStorage.setItem(LOCAL_META_KEYS.LAST_MODIFIED, String(Date.now()));
      this.applyState();
      if (CloudManager.accessToken) CloudManager.scheduleSave();
      else localStorage.setItem(LOCAL_META_KEYS.CLOUD_PUSH_ON_START, '1');
      return { ok: true };
    },

    closeAccessPrompt(granted = false) {
      const modal = document.getElementById('server-widget-access-modal');
      const input = document.getElementById('server-widget-access-code');
      if (modal instanceof HTMLElement) {
        modal.classList.remove('open');
        modal.setAttribute('aria-hidden', 'true');
      }
      if (input instanceof HTMLInputElement) input.value = '';
      const resolve = this.accessPromptResolver;
      this.accessPromptResolver = null;
      if (typeof resolve === 'function') resolve(!!granted);
    },

    bindAccessPrompt() {
      const modal = document.getElementById('server-widget-access-modal');
      const form = modal?.querySelector('.server-widget-access-panel');
      const input = document.getElementById('server-widget-access-code');
      const submitBtn = document.getElementById('server-widget-access-submit');
      const cancelBtn = document.getElementById('server-widget-access-cancel');
      const visibilityBtn = document.getElementById('server-widget-access-visibility');
      const status = document.getElementById('server-widget-access-status');
      if (!(modal instanceof HTMLElement) || !(form instanceof HTMLFormElement) || !(input instanceof HTMLInputElement) || !(submitBtn instanceof HTMLButtonElement)) return;
      if (form.dataset.bound === 'true') return;

      form.addEventListener('submit', async (event) => {
        event.preventDefault();
        const originalHtml = submitBtn.innerHTML;
        submitBtn.disabled = true;
        input.disabled = true;
        submitBtn.innerHTML = '<i class="uil uil-spinner-alt spinning" aria-hidden="true"></i> Checking access';
        if (status instanceof HTMLElement) {
          status.textContent = 'Checking the admin code...';
          status.classList.remove('is-error', 'is-success');
        }

        try {
          const result = await this.unlock(input.value);
          if (!result.ok) {
            if (status instanceof HTMLElement) {
              status.textContent = result.message;
              status.classList.add('is-error');
            }
            input.focus();
            input.select();
            return;
          }
          if (status instanceof HTMLElement) {
            status.textContent = 'Admin access is on. Loading the server widgets...';
            status.classList.add('is-success');
          }
          this.closeAccessPrompt(true);
        } catch (error) {
          if (status instanceof HTMLElement) {
            status.textContent = error?.message || 'The admin code could not be checked.';
            status.classList.add('is-error');
          }
        } finally {
          submitBtn.disabled = false;
          input.disabled = false;
          submitBtn.innerHTML = originalHtml;
        }
      });

      cancelBtn?.addEventListener('click', () => this.closeAccessPrompt(false));
      visibilityBtn?.addEventListener('click', () => {
        const showCode = input.type === 'password';
        input.type = showCode ? 'text' : 'password';
        const icon = visibilityBtn.querySelector('i');
        if (icon instanceof HTMLElement) icon.className = showCode ? 'uil uil-eye-slash' : 'uil uil-eye';
        visibilityBtn.setAttribute('aria-label', showCode ? 'Hide admin code' : 'Show admin code');
      });
      modal.addEventListener('click', (event) => {
        if (event.target === modal) this.closeAccessPrompt(false);
      });
      document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && modal.classList.contains('open')) this.closeAccessPrompt(false);
      });
      form.dataset.bound = 'true';
    },

    requestAccess(message = '') {
      if (this.isUnlocked()) return Promise.resolve(true);
      const modal = document.getElementById('server-widget-access-modal');
      const input = document.getElementById('server-widget-access-code');
      const messageEl = document.getElementById('server-widget-access-message');
      const status = document.getElementById('server-widget-access-status');
      if (!(modal instanceof HTMLElement) || !(input instanceof HTMLInputElement)) return Promise.resolve(false);

      this.bindAccessPrompt();
      if (typeof this.accessPromptResolver === 'function') this.accessPromptResolver(false);
      if (messageEl instanceof HTMLElement) {
        messageEl.textContent = message || 'This action uses private server-based widgets. Turn on admin access to continue.';
      }
      if (status instanceof HTMLElement) {
        status.textContent = 'Enter the code to continue, or cancel to leave your current page unchanged.';
        status.classList.remove('is-error', 'is-success');
      }
      input.value = '';
      input.type = 'password';
      modal.classList.add('open');
      modal.setAttribute('aria-hidden', 'false');
      window.requestAnimationFrame(() => input.focus());

      return new Promise((resolve) => {
        this.accessPromptResolver = resolve;
      });
    },

    lock({ syncToCloud = true } = {}) {
      localStorage.removeItem(LOCAL_META_KEYS.SERVER_WIDGET_ACCESS);
      localStorage.setItem(LOCAL_META_KEYS.LAST_MODIFIED, String(Date.now()));
      this.applyState();
      if (!syncToCloud) return;
      if (CloudManager.accessToken) CloudManager.scheduleSave();
      else localStorage.setItem(LOCAL_META_KEYS.CLOUD_PUSH_ON_START, '1');
    },

    applyState() {
      const unlocked = this.isUnlocked();
      document.body.classList.toggle('server-widgets-unlocked', unlocked);

      if (unlocked) {
        if (OneButtonEditor.initialized) {
          OneButtonEditor.ensureSavedUtilityWidgets();
          OneButtonEditor.refresh({ persistLayout: false });
        }
      } else {
        const activeWidget = OneButtonEditor.activeSettingsWidgetId
          ? OneButtonEditor.getWidgetById(OneButtonEditor.activeSettingsWidgetId)
          : null;
        if (activeWidget && this.isProtectedType(OneButtonEditor.inferWidgetType(activeWidget))) {
          OneButtonEditor.closeWidgetSettingsPanel();
        }
        document.querySelectorAll('#apps .one-button-server-widget, #apps .one-button-server-content-widget').forEach((widgetEl) => widgetEl.remove());
        ServerMetricsManager.stop();
        if (OneButtonEditor.initialized) OneButtonEditor.refresh({ persistLayout: false });
      }

      if (widgetPickerModal?.classList.contains('open')) {
        OneButtonEditor.renderWidgetPickerOptions(widgetPickerSearchInput?.value || '');
      }
      this.renderSettings();
    },

    renderSettings(message = '', isError = false) {
      const card = document.getElementById('server-access-card');
      const lockedPanel = document.getElementById('server-access-locked');
      const unlockedPanel = document.getElementById('server-access-unlocked');
      const status = document.getElementById('server-access-status');
      const unlocked = this.isUnlocked();

      if (card instanceof HTMLElement) card.dataset.state = unlocked ? 'unlocked' : 'locked';
      if (lockedPanel instanceof HTMLElement) lockedPanel.hidden = unlocked;
      if (unlockedPanel instanceof HTMLElement) unlockedPanel.hidden = !unlocked;
      if (status instanceof HTMLElement) {
        status.textContent = message || (unlocked
          ? (CloudManager.accessToken ? 'Access is unlocked and included in Google Drive sync.' : 'Access is unlocked on this browser. Connect Google Drive to sync it.')
          : 'Server widgets are hidden until the correct code is entered.');
        status.classList.toggle('is-error', !!isError);
        status.classList.toggle('is-success', unlocked && !isError);
      }
    },

    bindSettings() {
      const input = document.getElementById('server-admin-code');
      const unlockBtn = document.getElementById('server-access-unlock-btn');
      const visibilityBtn = document.getElementById('server-code-visibility-btn');
      const lockBtn = document.getElementById('server-access-lock-btn');
      if (!(input instanceof HTMLInputElement) || !(unlockBtn instanceof HTMLButtonElement)) return;

      if (unlockBtn.dataset.bound !== 'true') {
        const submit = async () => {
          const originalHtml = unlockBtn.innerHTML;
          unlockBtn.disabled = true;
          input.disabled = true;
          unlockBtn.innerHTML = '<i class="uil uil-spinner-alt spinning" aria-hidden="true"></i> Checking';
          try {
            const result = await this.unlock(input.value);
            if (!result.ok) {
              this.renderSettings(result.message, true);
              input.focus();
              input.select();
              return;
            }
            input.value = '';
            this.renderSettings('Server widgets are unlocked. The access receipt will sync with Google Drive.', false);
          } catch (error) {
            this.renderSettings(error?.message || 'The admin code could not be checked.', true);
          } finally {
            unlockBtn.disabled = false;
            input.disabled = false;
            unlockBtn.innerHTML = originalHtml;
          }
        };

        unlockBtn.addEventListener('click', submit);
        input.addEventListener('keydown', (event) => {
          if (event.key !== 'Enter') return;
          event.preventDefault();
          submit();
        });
        unlockBtn.dataset.bound = 'true';
      }

      if (visibilityBtn instanceof HTMLButtonElement && visibilityBtn.dataset.bound !== 'true') {
        visibilityBtn.addEventListener('click', () => {
          const isHidden = input.type === 'password';
          input.type = isHidden ? 'text' : 'password';
          const icon = visibilityBtn.querySelector('i');
          if (icon instanceof HTMLElement) icon.className = isHidden ? 'uil uil-eye-slash' : 'uil uil-eye';
          visibilityBtn.setAttribute('aria-label', isHidden ? 'Hide admin code' : 'Show admin code');
        });
        visibilityBtn.dataset.bound = 'true';
      }

      if (lockBtn instanceof HTMLButtonElement && lockBtn.dataset.bound !== 'true') {
        lockBtn.addEventListener('click', () => {
          if (!confirm('Lock server widgets again? They will disappear from the dashboard, but their saved layouts and settings will be kept.')) return;
          this.lock();
          input.focus();
        });
        lockBtn.dataset.bound = 'true';
      }

      this.renderSettings();
    },
  };

  document.body.classList.toggle('one-button-mode', ONE_BUTTON_MODE);
  document.documentElement.style.setProperty('--snap-unit', `${SNAP_UNIT_PX}px`);
  document.documentElement.style.setProperty('--snap-gap', `${SNAP_GAP_PX}px`);
  document.documentElement.style.setProperty('--snap-stride', `${SNAP_STRIDE_PX}px`);
  document.documentElement.style.setProperty('--snap-move-step', `${SNAP_STRIDE_PX}px`);
  document.documentElement.style.setProperty('--snap-grid-line-opacity', '0.16');

  const WIDGET_PICKER_PREVIEW_PATHS = Object.freeze({
    cpu: 'widget-previews/cpu.png?v=1',
    gpu: 'widget-previews/gpu.png?v=1',
    ram: 'widget-previews/ram.png?v=1',
    network: 'widget-previews/network.png?v=1',
    storage: 'widget-previews/storage.png?v=1',
    power: 'widget-previews/power.png?v=1',
    vram: 'widget-previews/vram.png?v=1',
    'cpu-temp': 'widget-previews/cpu-temp.png?v=1',
    'core-temp': 'widget-previews/core-temp.png?v=1',
    'gpu-temp': 'widget-previews/gpu-temp.png?v=1',
    'nvme-temp': 'widget-previews/nvme-temp.png?v=1',
    'fileflows-queue': 'widget-previews/fileflows-queue.png?v=1',
    'top-processes': 'widget-previews/top-processes.png?v=1',
    'plex-recent': 'widget-previews/plex-recent.png?v=1',
    'overseerr-requests': 'widget-previews/overseerr-requests.png?v=1',
    ai: 'widget-previews/ai.png?v=1',
    notes: 'widget-previews/notes.png?v=1',
    todo: 'widget-previews/todo.png?v=1',
    timer: 'widget-previews/timer.png?v=1',
    countdown: 'widget-previews/countdown.png?v=1',
    alarm: 'widget-previews/alarm.png?v=2',
    calculator: 'widget-previews/calculator.png?v=1',
    weather: 'widget-previews/weather.png?v=1',
    'weather-hourly': 'widget-previews/weather-hourly.png?v=2',
    'weather-forecast': 'widget-previews/weather-forecast.png?v=1',
    calendar: 'widget-previews/calendar.png?v=1',
    image: 'widget-previews/image.png?v=1',
    text: 'widget-previews/text.png?v=1',
    shortcut: 'widget-previews/shortcut.png?v=2',
    search: 'widget-previews/search.png?v=1',
    time: 'widget-previews/time.png?v=1',
    date: 'widget-previews/date.png?v=1',
    analog: 'widget-previews/analog.png?v=1',
  });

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
    serverContentFullscreenEscapeBound: false,
    overlayDismissBound: false,
    interaction: null,
    alignmentGuideLayer: null,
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
    alarmToneSessionsById: {},
    imageCarouselTickersById: {},
    alarmAudioCtx: null,
    alarmAudioUnlockBound: false,

    normalizeGridScale(value) {
      const numeric = Number(value);
      if (!Number.isFinite(numeric)) return 0.5;
      if (numeric <= 0) return 0;
      if (numeric <= 0.1) return 0.1;
      if (numeric <= 0.2) return 0.2;
      if (numeric <= 0.5) return 0.5;
      return 1;
    },

    snapLayoutToGrid(layout) {
      if (!layout || typeof layout !== 'object') return layout;
      if (!(this.snapScale > 0) || !(this.moveStepPx > 0)) return { ...layout };

      const roundPixel = (value) => Number((Math.round((Number(value) || 0) / this.moveStepPx) * this.moveStepPx).toFixed(4));
      const roundUnit = (value) => Number((Math.max(1, Math.round((Number(value) || 1) / this.snapScale) * this.snapScale)).toFixed(4));
      return {
        ...layout,
        x: Math.max(0, roundPixel(layout.x)),
        y: Math.max(0, roundPixel(layout.y)),
        w: roundUnit(layout.w),
        h: roundUnit(layout.h),
      };
    },

    snapLayoutMapToGrid(layouts) {
      if (!layouts || typeof layouts !== 'object' || Array.isArray(layouts)) {
        return { layouts: {}, changed: false };
      }

      let changed = false;
      const snappedLayouts = {};
      Object.entries(layouts).forEach(([widgetId, layout]) => {
        if (!widgetId || !layout || typeof layout !== 'object') return;
        const snapped = this.snapLayoutToGrid(layout);
        snappedLayouts[widgetId] = snapped;
        if (['x', 'y', 'w', 'h'].some((key) => Math.abs((Number(layout[key]) || 0) - (Number(snapped[key]) || 0)) > 0.0001)) {
          changed = true;
        }
      });
      return { layouts: snappedLayouts, changed };
    },

    alignAllPagesToGrid() {
      if (!(this.snapScale > 0)) return false;

      const currentResult = this.snapLayoutMapToGrid(this.layoutById);
      this.layoutById = currentResult.layouts;
      localStorage.setItem(ONE_BUTTON_LAYOUT_KEY, JSON.stringify(this.layoutById));

      let changed = currentResult.changed;
      if (DashboardPages.initialized && DashboardPages.state) {
        const activePage = DashboardPages.getActivePage();
        DashboardPages.getPages().forEach((page) => {
          if (!page?.state) return;
          if (page === activePage) {
            const activeLayoutChanged = JSON.stringify(page.state.widgetLayout || {}) !== JSON.stringify(this.layoutById);
            page.state.widgetLayout = DashboardPages.clone(this.layoutById, {});
            changed = changed || activeLayoutChanged;
            return;
          }

          const pageResult = this.snapLayoutMapToGrid(page.state.widgetLayout);
          if (pageResult.changed) {
            page.state.widgetLayout = pageResult.layouts;
            changed = true;
          }
        });
        if (changed) DashboardPages.persist();
      }
      return changed;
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
      document.documentElement.style.setProperty('--snap-grid-line-opacity', normalizedScale === 0 ? '0' : '0.16');

      if (ONE_BUTTON_MODE && this.initialized && typeof this.refresh === 'function') {
        this.alignAllPagesToGrid();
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
      this.bindAlarmAudioUnlock();
      this.loadLayout();
      this.repairAlarmLayouts();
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
      this.ensurePrimarySearchLauncherWidgets();
      this.ensureSavedUtilityWidgets();
      this.ensurePageNavigationWidgets();
      this.seedServerWidgets();
      this.seedTemperatureWidgets();
      this.seedPowerWidgets();
      this.seedServerContentWidgets();
      if (localStorage.getItem('dashboard_classic_responsive_layout') === '1') {
        this.ensureTimeWidget(ONE_BUTTON_TIME_WIDGET_ID);
        this.ensureWeatherWidget(ONE_BUTTON_WEATHER_WIDGET_ID);
      }
      this.alignAllPagesToGrid();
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

    ensureAlignmentGuideLayer() {
      const container = this.getContainer();
      if (!(container instanceof HTMLElement)) return null;
      let layer = document.getElementById('widget-alignment-guides');
      if (!(layer instanceof HTMLElement)) {
        layer = document.createElement('div');
        layer.id = 'widget-alignment-guides';
        layer.className = 'widget-alignment-guides';
        layer.setAttribute('aria-hidden', 'true');
        container.appendChild(layer);
      } else if (layer.parentElement !== container) {
        container.appendChild(layer);
      }
      this.alignmentGuideLayer = layer;
      return layer;
    },

    hideAlignmentGuides() {
      const layer = this.alignmentGuideLayer || document.getElementById('widget-alignment-guides');
      if (!(layer instanceof HTMLElement)) return;
      layer.classList.remove('is-visible');
      layer.replaceChildren();
    },

    getLayoutBounds(layout) {
      const left = Number(layout?.x) || 0;
      const top = Number(layout?.y) || 0;
      const width = this.unitsToPixels(layout?.w || 1);
      const height = this.unitsToPixels(layout?.h || 1);
      return {
        left,
        centerX: left + (width / 2),
        right: left + width,
        top,
        centerY: top + (height / 2),
        bottom: top + height,
        width,
        height,
      };
    },

    getInteractionOutlineBounds(layout, rect) {
      const layoutBounds = this.getLayoutBounds(layout);
      const widgetEl = this.interaction?.widgetEl;
      if (!(widgetEl instanceof HTMLElement) || !this.isSearchWidget(widgetEl) || !rect) {
        return layoutBounds;
      }

      const hitbox = widgetEl.querySelector('.search-widget-drag-hitbox');
      if (!(hitbox instanceof HTMLElement)) return layoutBounds;

      const hitboxRect = hitbox.getBoundingClientRect();
      if (hitboxRect.width <= 0 || hitboxRect.height <= 0) return layoutBounds;

      const left = hitboxRect.left - rect.left;
      const top = hitboxRect.top - rect.top;
      const width = hitboxRect.width;
      const height = hitboxRect.height;
      return {
        left,
        centerX: left + (width / 2),
        right: left + width,
        top,
        centerY: top + (height / 2),
        bottom: top + height,
        width,
        height,
      };
    },

    rangesOverlap(firstStart, firstEnd, secondStart, secondEnd, minimum = 1) {
      return Math.min(firstEnd, secondEnd) - Math.max(firstStart, secondStart) >= minimum;
    },

    boundsOverlap(first, second, minimum = 1) {
      return this.rangesOverlap(first.left, first.right, second.left, second.right, minimum)
        && this.rangesOverlap(first.top, first.bottom, second.top, second.bottom, minimum);
    },

    renderAlignmentGuides(layout, rect, smartGuides = [], interactionType = 'move') {
      if (!layout || !rect || !this.interaction) {
        this.hideAlignmentGuides();
        return;
      }
      const layer = this.ensureAlignmentGuideLayer();
      if (!layer) return;

      const bounds = this.getLayoutBounds(layout);
      const outlineBounds = this.getInteractionOutlineBounds(layout, rect);
      const guideSpecs = [
        { orientation: 'vertical', position: bounds.left, kind: 'edge' },
        { orientation: 'vertical', position: bounds.centerX, kind: 'self-center' },
        { orientation: 'vertical', position: bounds.right, kind: 'edge' },
        { orientation: 'horizontal', position: bounds.top, kind: 'edge' },
        { orientation: 'horizontal', position: bounds.centerY, kind: 'self-center' },
        { orientation: 'horizontal', position: bounds.bottom, kind: 'edge' },
        ...(Array.isArray(smartGuides) ? smartGuides : []),
      ];
      const unique = new Map();
      guideSpecs.forEach((guide) => {
        if (guide?.kind === 'spacing') return;
        const position = Number(guide?.position);
        if (!Number.isFinite(position)) return;
        const orientation = guide.orientation === 'horizontal' ? 'horizontal' : 'vertical';
        const key = `${orientation}:${Math.round(position * 2) / 2}`;
        const existing = unique.get(key);
        const rank = { edge: 0, 'self-center': 1, match: 2, 'page-center': 3 };
        if (!existing || (rank[guide.kind] || 0) > (rank[existing.kind] || 0)) {
          unique.set(key, { ...guide, orientation, position });
        } else if (existing.kind === guide.kind && (guide.kind === 'match' || guide.kind === 'page-center')) {
          existing.start = Math.min(Number(existing.start) || 0, Number(guide.start) || 0);
          existing.end = Math.max(Number(existing.end) || 0, Number(guide.end) || 0);
        }
      });

      const elements = Array.from(unique.values()).map((guide) => {
        const line = document.createElement('span');
        line.className = `widget-alignment-guide widget-alignment-guide--${guide.orientation}`;
        if (guide.kind === 'self-center') line.classList.add('is-self-center');
        if (guide.kind === 'match') line.classList.add('is-match');
        if (guide.kind === 'page-center') line.classList.add('is-page-center');
        const hasSegment = Number.isFinite(Number(guide.start)) && Number.isFinite(Number(guide.end));
        if (hasSegment && guide.kind !== 'page-center') {
          const start = Math.max(0, Number(guide.start));
          const end = Math.max(start + 1, Number(guide.end));
          line.classList.add('is-segment');
          if (guide.orientation === 'vertical') {
            line.style.top = `${start}px`;
            line.style.bottom = 'auto';
            line.style.height = `${end - start}px`;
          } else {
            line.style.left = `${start}px`;
            line.style.right = 'auto';
            line.style.width = `${end - start}px`;
          }
        }
        if (guide.orientation === 'vertical') line.style.left = `${guide.position}px`;
        else line.style.top = `${guide.position}px`;
        if (guide.label) {
          const label = document.createElement('span');
          label.className = 'widget-alignment-guide-label';
          label.textContent = guide.label;
          line.appendChild(label);
        }
        return line;
      });

      guideSpecs.filter((guide) => guide?.kind === 'spacing').forEach((guide) => {
        const start = Number(guide.start);
        const end = Number(guide.end);
        const crossPosition = Number(guide.crossPosition);
        if (!Number.isFinite(start) || !Number.isFinite(end) || !Number.isFinite(crossPosition) || end <= start) return;
        const spacing = document.createElement('span');
        spacing.className = `widget-spacing-guide widget-spacing-guide--${guide.orientation === 'vertical' ? 'vertical' : 'horizontal'}`;
        if (guide.orientation === 'vertical') {
          spacing.style.top = `${start}px`;
          spacing.style.left = `${crossPosition}px`;
          spacing.style.height = `${end - start}px`;
        } else {
          spacing.style.left = `${start}px`;
          spacing.style.top = `${crossPosition}px`;
          spacing.style.width = `${end - start}px`;
        }
        if (guide.label) {
          const label = document.createElement('span');
          label.className = 'widget-spacing-guide-label';
          label.textContent = guide.label;
          spacing.appendChild(label);
        }
        elements.push(spacing);
      });

      const outline = document.createElement('span');
      outline.className = 'widget-drag-bounds';
      outline.style.left = `${outlineBounds.left}px`;
      outline.style.top = `${outlineBounds.top}px`;
      outline.style.width = `${outlineBounds.width}px`;
      outline.style.height = `${outlineBounds.height}px`;
      elements.push(outline);

      const readout = document.createElement('span');
      readout.className = 'widget-alignment-readout';
      const isResize = interactionType === 'resize';
      readout.textContent = isResize
        ? `W ${Number(layout.w).toFixed(2).replace(/\.00$/, '')}  ·  H ${Number(layout.h).toFixed(2).replace(/\.00$/, '')}`
        : `X ${Math.round(bounds.left)}  ·  Y ${Math.round(bounds.top)}`;
      readout.style.left = `${Math.max(44, Math.min(rect.width - 44, outlineBounds.centerX))}px`;
      if (outlineBounds.top >= 42) {
        readout.style.top = `${outlineBounds.top - 10}px`;
      } else {
        readout.classList.add('is-below');
        readout.style.top = `${outlineBounds.bottom + 10}px`;
      }
      elements.push(readout);

      layer.replaceChildren(...elements);
      layer.classList.add('is-visible');
    },

    getSmartAlignedLayout(layout, rect, widgetId, interactionType = 'move', options = {}) {
      if (!layout || !rect || interactionType !== 'move' || options.disabled === true) {
        return { layout, guides: [] };
      }

      const original = this.getLayoutBounds(layout);
      const tolerance = Math.max(8, Math.min(14, (Number(this.moveStepPx) || 36) * 0.28));
      const centerTolerance = Math.max(tolerance, Math.min(24, (Number(this.moveStepPx) || 36) * 0.55));
      const spacingTolerance = Math.max(tolerance, 18);
      const pageCenterX = rect.width / 2;
      const pageCenterY = rect.height / 2;
      const visibleIds = new Set(this.getWidgets()
        .map((widgetEl) => String(widgetEl?.dataset?.id || '').trim())
        .filter((id) => id && id !== widgetId));
      const otherBounds = Array.from(visibleIds).map((otherId) => {
        const other = this.layoutById?.[otherId];
        return other && typeof other === 'object' ? { id: otherId, ...this.getLayoutBounds(other) } : null;
      }).filter(Boolean);

      const xCandidates = [];
      const yCandidates = [];
      const addCandidate = (collection, candidate, maxDistance) => {
        const distance = Math.abs(Number(candidate?.offset));
        if (!Number.isFinite(distance) || distance > maxDistance) return;
        collection.push({ ...candidate, distance });
      };

      addCandidate(xCandidates, {
        offset: pageCenterX - original.centerX,
        priority: 0,
        kind: 'page-center',
        anchor: 'centerX',
      }, centerTolerance);
      addCandidate(yCandidates, {
        offset: pageCenterY - original.centerY,
        priority: 0,
        kind: 'page-center',
        anchor: 'centerY',
      }, centerTolerance);

      const xAnchors = [
        ['left', 'Left aligned'],
        ['centerX', 'Centres aligned'],
        ['right', 'Right aligned'],
      ];
      const yAnchors = [
        ['top', 'Tops aligned'],
        ['centerY', 'Middles aligned'],
        ['bottom', 'Bottoms aligned'],
      ];
      otherBounds.forEach((other) => {
        xAnchors.forEach(([anchor, label]) => addCandidate(xCandidates, {
          offset: other[anchor] - original[anchor],
          priority: 1,
          kind: 'match',
          anchor,
          label,
          other,
        }, tolerance));
        yAnchors.forEach(([anchor, label]) => addCandidate(yCandidates, {
          offset: other[anchor] - original[anchor],
          priority: 1,
          kind: 'match',
          anchor,
          label,
          other,
        }, tolerance));
      });

      const leftNeighbors = otherBounds.filter((other) => other.right <= original.left + spacingTolerance
        && this.rangesOverlap(original.top, original.bottom, other.top, other.bottom, 1));
      const rightNeighbors = otherBounds.filter((other) => other.left >= original.right - spacingTolerance
        && this.rangesOverlap(original.top, original.bottom, other.top, other.bottom, 1));
      leftNeighbors.forEach((left) => rightNeighbors.forEach((right) => {
        const available = right.left - left.right - original.width;
        if (available < 0) return;
        const gap = available / 2;
        const desiredLeft = left.right + gap;
        const proposed = {
          ...original,
          left: desiredLeft,
          centerX: desiredLeft + (original.width / 2),
          right: desiredLeft + original.width,
        };
        if (otherBounds.some((other) => this.boundsOverlap(proposed, other))) return;
        addCandidate(xCandidates, {
          offset: desiredLeft - original.left,
          priority: 2,
          kind: 'spacing',
          gap,
          before: left,
          after: right,
        }, spacingTolerance);
      }));

      const topNeighbors = otherBounds.filter((other) => other.bottom <= original.top + spacingTolerance
        && this.rangesOverlap(original.left, original.right, other.left, other.right, 1));
      const bottomNeighbors = otherBounds.filter((other) => other.top >= original.bottom - spacingTolerance
        && this.rangesOverlap(original.left, original.right, other.left, other.right, 1));
      topNeighbors.forEach((top) => bottomNeighbors.forEach((bottom) => {
        const available = bottom.top - top.bottom - original.height;
        if (available < 0) return;
        const gap = available / 2;
        const desiredTop = top.bottom + gap;
        const proposed = {
          ...original,
          top: desiredTop,
          centerY: desiredTop + (original.height / 2),
          bottom: desiredTop + original.height,
        };
        if (otherBounds.some((other) => this.boundsOverlap(proposed, other))) return;
        addCandidate(yCandidates, {
          offset: desiredTop - original.top,
          priority: 2,
          kind: 'spacing',
          gap,
          before: top,
          after: bottom,
        }, spacingTolerance);
      }));

      const chooseCandidate = (collection) => collection.sort((first, second) =>
        (first.priority - second.priority) || (first.distance - second.distance)
      )[0] || null;
      const xWinner = chooseCandidate(xCandidates);
      const yWinner = chooseCandidate(yCandidates);
      const xOffset = xWinner?.offset || 0;
      const yOffset = yWinner?.offset || 0;

      const aligned = this.sanitizeLayout(
        { ...layout, x: layout.x + xOffset, y: layout.y + yOffset },
        rect,
        { snapPosition: false, snapSize: false }
      );
      const alignedBounds = this.getLayoutBounds(aligned);
      const guides = [];
      const extentPadding = 34;

      if (xWinner?.kind === 'page-center') {
        guides.push({ orientation: 'vertical', position: pageCenterX, kind: 'page-center', label: 'Page centre' });
      } else if (xWinner?.kind === 'spacing') {
        const label = `${Math.round(xWinner.gap)} px`;
        guides.push(
          { orientation: 'horizontal', start: xWinner.before.right, end: alignedBounds.left, crossPosition: alignedBounds.centerY, kind: 'spacing', label },
          { orientation: 'horizontal', start: alignedBounds.right, end: xWinner.after.left, crossPosition: alignedBounds.centerY, kind: 'spacing' }
        );
      } else if (xWinner) {
        otherBounds.forEach((other) => {
          const anchor = xWinner.anchor;
          if (!anchor || Math.abs(alignedBounds[anchor] - other[anchor]) > 0.75) return;
          guides.push({
            orientation: 'vertical',
            position: other[anchor],
            start: Math.max(0, Math.min(alignedBounds.top, other.top) - extentPadding),
            end: Math.min(rect.height, Math.max(alignedBounds.bottom, other.bottom) + extentPadding),
            kind: 'match',
            label: xWinner.label,
          });
        });
      }

      if (yWinner?.kind === 'page-center') {
        guides.push({ orientation: 'horizontal', position: pageCenterY, kind: 'page-center', label: 'Page middle' });
      } else if (yWinner?.kind === 'spacing') {
        const label = `${Math.round(yWinner.gap)} px`;
        guides.push(
          { orientation: 'vertical', start: yWinner.before.bottom, end: alignedBounds.top, crossPosition: alignedBounds.centerX, kind: 'spacing', label },
          { orientation: 'vertical', start: alignedBounds.bottom, end: yWinner.after.top, crossPosition: alignedBounds.centerX, kind: 'spacing' }
        );
      } else if (yWinner) {
        otherBounds.forEach((other) => {
          const anchor = yWinner.anchor;
          if (!anchor || Math.abs(alignedBounds[anchor] - other[anchor]) > 0.75) return;
          guides.push({
            orientation: 'horizontal',
            position: other[anchor],
            start: Math.max(0, Math.min(alignedBounds.left, other.left) - extentPadding),
            end: Math.min(rect.width, Math.max(alignedBounds.right, other.right) + extentPadding),
            kind: 'match',
            label: yWinner.label,
          });
        });
      }

      return { layout: aligned, guides };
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
      return this.getWidgetById(ONE_BUTTON_CALENDAR_WIDGET_ID) || document.getElementById('calendar-widget');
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
          w: Number((widthPx / this.snapStridePx).toFixed(4)),
          h: Number((heightPx / this.snapStridePx).toFixed(4)),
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

    isPageNavigationWidget(widgetEl) {
      const widgetType = String(widgetEl?.dataset?.widgetType || '');
      return widgetType === 'page-previous' || widgetType === 'page-next';
    },

    isPageNavigationWidgetId(widgetId) {
      const id = String(widgetId || '').trim();
      return id === ONE_BUTTON_PAGE_PREVIOUS_WIDGET_ID || id === ONE_BUTTON_PAGE_NEXT_WIDGET_ID;
    },

    isServerMetricWidget(widgetEl) {
      return SERVER_WIDGET_TYPES.has(String(widgetEl?.dataset?.widgetType || ''));
    },

    isServerContentWidget(widgetEl) {
      return SERVER_CONTENT_WIDGET_TYPES.has(String(widgetEl?.dataset?.widgetType || ''));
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
      if (id === ONE_BUTTON_AI_LAUNCHER_WIDGET_ID || id.startsWith(`${ONE_BUTTON_AI_LAUNCHER_WIDGET_ID}-`)) return 'ai-launcher';
      if (id === ONE_BUTTON_CALENDAR_LAUNCHER_WIDGET_ID || id.startsWith(`${ONE_BUTTON_CALENDAR_LAUNCHER_WIDGET_ID}-`)) return 'calendar-launcher';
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
      if (id === ONE_BUTTON_CPU_TEMP_WIDGET_ID || id.startsWith(`${ONE_BUTTON_CPU_TEMP_WIDGET_ID}-`)) return 'cpu-temp';
      if (id === ONE_BUTTON_CORE_TEMP_WIDGET_ID || id.startsWith(`${ONE_BUTTON_CORE_TEMP_WIDGET_ID}-`)) return 'core-temp';
      if (id === ONE_BUTTON_GPU_TEMP_WIDGET_ID || id.startsWith(`${ONE_BUTTON_GPU_TEMP_WIDGET_ID}-`)) return 'gpu-temp';
      if (id === ONE_BUTTON_NVME_TEMP_WIDGET_ID || id.startsWith(`${ONE_BUTTON_NVME_TEMP_WIDGET_ID}-`)) return 'nvme-temp';
      if (id === ONE_BUTTON_CPU_WIDGET_ID || id.startsWith(`${ONE_BUTTON_CPU_WIDGET_ID}-`)) return 'cpu';
      if (id === ONE_BUTTON_GPU_WIDGET_ID || id.startsWith(`${ONE_BUTTON_GPU_WIDGET_ID}-`)) return 'gpu';
      if (id === ONE_BUTTON_RAM_WIDGET_ID || id.startsWith(`${ONE_BUTTON_RAM_WIDGET_ID}-`)) return 'ram';
      if (id === ONE_BUTTON_NETWORK_WIDGET_ID || id.startsWith(`${ONE_BUTTON_NETWORK_WIDGET_ID}-`)) return 'network';
      if (id === ONE_BUTTON_STORAGE_WIDGET_ID || id.startsWith(`${ONE_BUTTON_STORAGE_WIDGET_ID}-`)) return 'storage';
      if (id === ONE_BUTTON_POWER_WIDGET_ID || id.startsWith(`${ONE_BUTTON_POWER_WIDGET_ID}-`)) return 'power';
      if (id === ONE_BUTTON_VRAM_WIDGET_ID || id.startsWith(`${ONE_BUTTON_VRAM_WIDGET_ID}-`)) return 'vram';
      if (id === ONE_BUTTON_FILEFLOWS_WIDGET_ID || id.startsWith(`${ONE_BUTTON_FILEFLOWS_WIDGET_ID}-`)) return 'fileflows-queue';
      if (id === ONE_BUTTON_PLEX_RECENT_WIDGET_ID || id.startsWith(`${ONE_BUTTON_PLEX_RECENT_WIDGET_ID}-`)) return 'plex-recent';
      if (id === ONE_BUTTON_OVERSEERR_WIDGET_ID || id.startsWith(`${ONE_BUTTON_OVERSEERR_WIDGET_ID}-`)) return 'overseerr-requests';
      if (id === ONE_BUTTON_PROCESSES_WIDGET_ID || id.startsWith(`${ONE_BUTTON_PROCESSES_WIDGET_ID}-`)) return 'top-processes';
      if (id === ONE_BUTTON_PAGE_PREVIOUS_WIDGET_ID) return 'page-previous';
      if (id === ONE_BUTTON_PAGE_NEXT_WIDGET_ID) return 'page-next';
      return '';
    },

    buildUtilityWidgetId(widgetType) {
      const baseByType = {
        search: ONE_BUTTON_SEARCH_WIDGET_ID,
        time: ONE_BUTTON_TIME_WIDGET_ID,
        date: ONE_BUTTON_DATE_WIDGET_ID,
        analog: ONE_BUTTON_ANALOG_WIDGET_ID,
        'ai-launcher': ONE_BUTTON_AI_LAUNCHER_WIDGET_ID,
        'calendar-launcher': ONE_BUTTON_CALENDAR_LAUNCHER_WIDGET_ID,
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
        cpu: ONE_BUTTON_CPU_WIDGET_ID,
        gpu: ONE_BUTTON_GPU_WIDGET_ID,
        ram: ONE_BUTTON_RAM_WIDGET_ID,
        network: ONE_BUTTON_NETWORK_WIDGET_ID,
        storage: ONE_BUTTON_STORAGE_WIDGET_ID,
        power: ONE_BUTTON_POWER_WIDGET_ID,
        vram: ONE_BUTTON_VRAM_WIDGET_ID,
        'cpu-temp': ONE_BUTTON_CPU_TEMP_WIDGET_ID,
        'core-temp': ONE_BUTTON_CORE_TEMP_WIDGET_ID,
        'gpu-temp': ONE_BUTTON_GPU_TEMP_WIDGET_ID,
        'nvme-temp': ONE_BUTTON_NVME_TEMP_WIDGET_ID,
        'fileflows-queue': ONE_BUTTON_FILEFLOWS_WIDGET_ID,
        'plex-recent': ONE_BUTTON_PLEX_RECENT_WIDGET_ID,
        'overseerr-requests': ONE_BUTTON_OVERSEERR_WIDGET_ID,
        'top-processes': ONE_BUTTON_PROCESSES_WIDGET_ID,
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
      if (widgetType === 'ai-launcher') return 'AI Button';
      if (widgetType === 'calendar-launcher') return 'Calendar Button';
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
      if (widgetType === 'page-previous') return 'Previous Page';
      if (widgetType === 'page-next') return 'Next Page';
      if (SERVER_WIDGET_TYPES.has(widgetType)) {
        const defaultLabels = {
          cpu: 'CPU Usage',
          gpu: 'GPU Usage',
          ram: 'Memory Usage',
          network: 'Network Usage',
          storage: 'Storage Usage',
          power: 'Power Usage',
          vram: 'GPU Memory',
          'cpu-temp': 'CPU Temperature',
          'core-temp': 'Core Temperature',
          'gpu-temp': 'GPU Temperature',
          'nvme-temp': 'NVMe Temperature',
        };
        const settings = this.getWidgetSettings(widgetId, widgetType);
        return String(settings.customTitle || '').trim() || defaultLabels[widgetType] || 'System Metric';
      }
      if (SERVER_CONTENT_WIDGET_TYPES.has(widgetType)) {
        const defaultLabels = {
          'fileflows-queue': 'FileFlows Queue',
          'plex-recent': 'Recently Added',
          'overseerr-requests': 'Media Requests',
          'top-processes': 'Top Processes',
        };
        const settings = this.getWidgetSettings(widgetId, widgetType);
        return String(settings.customTitle || '').trim() || defaultLabels[widgetType] || 'Server Widget';
      }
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
            ringStartedAt: 0,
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
        case 'ai-launcher':
        case 'calendar-launcher':
          return {
            showBackground: true,
            showBorder: true,
            transparency: 0.65,
          };
        case 'page-previous':
        case 'page-next':
          return {
            showBorder: true,
            transparency: 0.68,
          };
        case 'cpu':
        case 'gpu':
          return {
            customTitle: '',
            showMetricDetails: true,
            accentColor: '#f5f5f5',
            displayStyle: 'bar',
            showGaugeTemperature: false,
            showGaugeVram: false,
            showBackground: true,
            showBorder: true,
            transparency: 0.65,
          };
        case 'ram':
        case 'vram':
          return {
            customTitle: '',
            showMetricDetails: true,
            accentColor: '#f5f5f5',
            displayStyle: 'bar',
            showBackground: true,
            showBorder: true,
            transparency: 0.65,
          };
        case 'cpu-temp':
        case 'core-temp':
        case 'gpu-temp':
        case 'nvme-temp':
          return {
            customTitle: '',
            showMetricDetails: true,
            accentColor: '#f5f5f5',
            displayStyle: 'bar',
            autoTemperatureColor: true,
            showBackground: true,
            showBorder: true,
            transparency: 0.65,
          };
        case 'network':
          return {
            customTitle: '',
            showMetricDetails: true,
            accentColor: '#f5f5f5',
            displayStyle: 'bar',
            networkMode: 'both',
            networkDownloadColor: '#f5f5f5',
            networkUploadColor: '#a8a8b3',
            showBackground: true,
            showBorder: true,
            transparency: 0.65,
          };
        case 'storage':
          return {
            customTitle: '',
            showMetricDetails: true,
            accentColor: '#f5f5f5',
            displayStyle: 'bar',
            storageDrives: [],
            storageLayout: 'combined',
            autoCapacityColor: true,
            showBackground: true,
            showBorder: true,
            transparency: 0.65,
          };
        case 'power':
          return {
            customTitle: '',
            showMetricDetails: true,
            accentColor: '#f5f5f5',
            displayStyle: 'bar',
            powerSources: [],
            powerLayout: 'combined',
            showBackground: true,
            showBorder: true,
            transparency: 0.65,
          };
        case 'fileflows-queue':
          return {
            customTitle: '',
            itemCount: 4,
            showBackground: true,
            showBorder: true,
            transparency: 0.65,
          };
        case 'plex-recent':
          return {
            customTitle: '',
            itemCount: 6,
            plexMediaType: 'both',
            showBackground: true,
            showBorder: true,
            transparency: 0.65,
          };
        case 'overseerr-requests':
          return {
            customTitle: '',
            itemCount: 5,
            requestFilter: 'all',
            showRequestActions: true,
            showBackground: true,
            showBorder: true,
            transparency: 0.65,
          };
        case 'top-processes':
          return {
            customTitle: '',
            itemCount: 12,
            processSortKey: 'cpu',
            processSortDirection: 'desc',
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

      if (type === 'page-previous' || type === 'page-next') return false;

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
      if (type === 'countdown' || type === 'alarm') this.stopRepeatingAlarmTonesForWidget(id);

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
      } else if (
        (type === 'search' && id === ONE_BUTTON_SEARCH_WIDGET_ID)
        || (type === 'ai-launcher' && id === ONE_BUTTON_AI_LAUNCHER_WIDGET_ID)
        || (type === 'calendar-launcher' && id === ONE_BUTTON_CALENDAR_LAUNCHER_WIDGET_ID)
      ) {
        // Built-in widgets are recreated during page startup, so remember when
        // the user deliberately removes one from this page.
        const widgetEl = this.getWidgetById(id)
          || (type === 'search' ? document.getElementById('search') : null);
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
        const keepRemovedFlag = (
          (type === 'search' && id === ONE_BUTTON_SEARCH_WIDGET_ID)
          || (type === 'ai-launcher' && id === ONE_BUTTON_AI_LAUNCHER_WIDGET_ID)
          || (type === 'calendar-launcher' && id === ONE_BUTTON_CALENDAR_LAUNCHER_WIDGET_ID)
        );
        if (!keepRemovedFlag) {
          delete this.widgetSettingsById[id];
          this.saveWidgetSettings();
        }
      }

      this.closeWidgetSettingsPanel();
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
      this.setWidgetSettingsModalMode('settings');
      this.activeSettingsWidgetId = widgetId;
      this.renderWidgetSettingsPanel(widgetId, widgetType);
      widgetSettingsModal.classList.add('open');
      widgetSettingsModal.setAttribute('aria-hidden', 'false');
    },

    setWidgetSettingsModalMode(mode = 'settings') {
      if (!widgetSettingsModal) return;
      const isWebsiteLinkCreation = mode === 'website-link-create';
      widgetSettingsModal.dataset.mode = isWebsiteLinkCreation ? 'website-link-create' : 'settings';
      const eyebrow = widgetSettingsModal.querySelector('.widget-settings-eyebrow');
      const autosave = widgetSettingsModal.querySelector('.widget-settings-autosave');
      if (eyebrow instanceof HTMLElement) {
        eyebrow.textContent = isWebsiteLinkCreation ? 'Add widget' : 'Widget settings';
      }
      if (autosave instanceof HTMLElement) autosave.hidden = isWebsiteLinkCreation;
    },

    openWebsiteLinkCreationPanel() {
      if (!widgetSettingsModal || !widgetSettingsBody || !widgetSettingsTitle) return;
      if (this.deleteMode) this.setDeleteMode(false);
      settingsPanel?.classList.remove('open');
      this.closeAddWidgetPanel();
      this.activeSettingsWidgetId = null;
      this.setWidgetSettingsModalMode('website-link-create');

      widgetSettingsTitle.textContent = 'Website Link';
      if (widgetSettingsSubtitle) widgetSettingsSubtitle.textContent = 'Enter its name and web address. You can customise everything else later.';
      if (widgetSettingsIcon) widgetSettingsIcon.innerHTML = '<i class="uil uil-link" aria-hidden="true"></i>';
      widgetSettingsBody.innerHTML = `
        <form id="website-link-create-form" class="website-link-create-form" novalidate>
          <section class="widget-settings-section">
            <div class="widget-settings-section-heading">
              <span class="widget-settings-section-icon"><i class="uil uil-link-alt" aria-hidden="true"></i></span>
              <div>
                <h4>Website details</h4>
                <p>Only these two details are needed to add the link.</p>
              </div>
            </div>
            <div class="widget-settings-section-content">
              <div class="widget-settings-grid">
                <div class="widget-settings-group" style="grid-column: 1 / -1;">
                  <label for="website-link-name">Name</label>
                  <input id="website-link-name" type="text" class="settings-input" maxlength="80" placeholder="For example YouTube" autocomplete="off" required>
                </div>
                <div class="widget-settings-group" style="grid-column: 1 / -1;">
                  <label for="website-link-url">URL</label>
                  <input id="website-link-url" type="text" class="settings-input" maxlength="2048" placeholder="youtube.com" inputmode="url" autocomplete="url" spellcheck="false" required>
                  <p class="widget-settings-note">You can enter youtube.com or the full https:// address.</p>
                </div>
              </div>
              <p id="website-link-create-error" class="website-link-create-error" role="alert" aria-live="polite"></p>
              <div class="website-link-create-actions">
                <button type="button" class="settings-btn" id="website-link-create-cancel">Cancel</button>
                <button type="submit" class="settings-btn primary" id="website-link-create-submit"><i class="uil uil-plus" aria-hidden="true"></i> Add Website Link</button>
              </div>
            </div>
          </section>
        </form>
      `;

      const form = widgetSettingsBody.querySelector('#website-link-create-form');
      const nameInput = widgetSettingsBody.querySelector('#website-link-name');
      const urlInput = widgetSettingsBody.querySelector('#website-link-url');
      const errorMessage = widgetSettingsBody.querySelector('#website-link-create-error');
      const cancelButton = widgetSettingsBody.querySelector('#website-link-create-cancel');
      const showError = (message, target) => {
        if (errorMessage instanceof HTMLElement) errorMessage.textContent = message;
        if (target instanceof HTMLInputElement) {
          target.setAttribute('aria-invalid', 'true');
          target.focus();
        }
      };
      [nameInput, urlInput].forEach((input) => {
        if (!(input instanceof HTMLInputElement)) return;
        input.addEventListener('input', () => {
          input.removeAttribute('aria-invalid');
          if (errorMessage instanceof HTMLElement) errorMessage.textContent = '';
        });
      });
      if (cancelButton instanceof HTMLButtonElement) {
        cancelButton.addEventListener('click', () => this.closeWidgetSettingsPanel());
      }
      if (form instanceof HTMLFormElement) {
        form.addEventListener('submit', (event) => {
          event.preventDefault();
          const name = nameInput instanceof HTMLInputElement ? nameInput.value.trim() : '';
          if (!name) {
            showError('Enter a name for this website link.', nameInput);
            return;
          }
          const normalizedUrl = normalizeDashboardUrl(urlInput instanceof HTMLInputElement ? urlInput.value : '');
          if (!normalizedUrl) {
            showError('Enter a valid website address.', urlInput);
            return;
          }

          const id = this.buildUniqueAppId(name, normalizedUrl);
          APPS.push({ id, name, url: normalizedUrl, icon: 'favicon' });
          saveLinks();
          rerenderAllLinks();
          this.closeWidgetSettingsPanel();
        });
      }

      widgetSettingsModal.classList.add('open');
      widgetSettingsModal.setAttribute('aria-hidden', 'false');
      window.setTimeout(() => {
        if (nameInput instanceof HTMLInputElement) nameInput.focus();
      }, 0);
    },

    closeWidgetSettingsPanel() {
      if (!widgetSettingsModal) return;
      widgetSettingsModal.classList.remove('open');
      widgetSettingsModal.setAttribute('aria-hidden', 'true');
      this.activeSettingsWidgetId = null;
    },

    getWidgetSettingsPresentation(widgetType) {
      if (SERVER_WIDGET_TYPES.has(widgetType)) {
        const meta = this.getServerMetricMeta(widgetType);
        return {
          icon: meta?.icon || 'uil-chart-line',
          sectionIcon: 'uil-eye',
          sectionTitle: 'What this widget shows',
          sectionHelp: 'Choose the reading, layout and details you want to see.',
          subtitle: 'Changes apply to this server widget only.',
        };
      }

      if (SERVER_CONTENT_WIDGET_TYPES.has(widgetType)) {
        const meta = this.getServerContentMeta(widgetType);
        return {
          icon: meta?.icon || 'uil-server',
          sectionIcon: 'uil-list-ul',
          sectionTitle: 'Content',
          sectionHelp: 'Choose which server items appear in this widget.',
          subtitle: 'Changes apply to this server widget only.',
        };
      }

      const presentations = {
        app: ['uil-link', 'uil-link-alt', 'Website link details', 'Choose its name, destination and icon.', 'Changes apply to this website link only.'],
        search: ['uil-search', 'uil-search', 'Search behaviour', 'Choose what appears inside this search bar and beside it.', 'Quick-button choices apply to every search bar.'],
        time: ['uil-clock', 'uil-clock', 'Clock display', 'Choose the time, date and details you want to see.', 'Changes apply to this clock only.'],
        date: ['uil-calendar-alt', 'uil-calendar-alt', 'Date display', 'Choose how the date should be shown.', 'Changes apply to this date widget only.'],
        analog: ['uil-clock', 'uil-clock-three', 'Clock face', 'Choose what appears on this clock face.', 'Changes apply to this clock only.'],
        ai: ['uil-robot', 'uil-comment-alt-dots', 'Chat behaviour', 'Choose the wording, model and response feel.', 'Changes apply to this AI widget only.'],
        image: ['uil-image', 'uil-images', 'Images', 'Choose the image or slideshow you want to display.', 'Changes apply to this image widget only.'],
        text: ['uil-align-center', 'uil-text', 'Text', 'Write the message shown in this widget.', 'Changes apply to this text widget only.'],
        notes: ['uil-notes', 'uil-pen', 'Notes', 'Choose the title and writing prompt.', 'Changes apply to this notes widget only.'],
        todo: ['uil-check-square', 'uil-list-ui-alt', 'To-do list', 'Choose how tasks are named and displayed.', 'Changes apply to this to-do widget only.'],
        timer: ['uil-stopwatch', 'uil-stopwatch', 'Stopwatch', 'Choose the name shown above the stopwatch.', 'Changes apply to this stopwatch only.'],
        countdown: ['uil-hourglass', 'uil-hourglass', 'Timer', 'Choose the name shown above the timer.', 'Changes apply to this timer only.'],
        alarm: ['uil-bell', 'uil-bell', 'Alarm', 'Choose the name shown above the alarm.', 'Changes apply to this alarm widget only.'],
        calculator: ['uil-calculator', 'uil-calculator-alt', 'Calculator', 'Choose the name shown above the calculator.', 'Changes apply to this calculator only.'],
        weather: ['uil-cloud-sun', 'uil-cloud-sun', 'Forecast', 'Choose the forecast layout and temperature unit.', 'Changes apply to this weather widget only.'],
        calendar: ['uil-calendar-alt', 'uil-calendar-alt', 'Calendar display', 'Choose how your calendar is shown.', 'Changes apply to this calendar widget only.'],
        'page-previous': ['uil-angle-left-b', 'uil-arrow-left', 'Navigation arrow', 'This arrow takes you to the previous dashboard page.', 'Changes apply to this arrow only.'],
        'page-next': ['uil-angle-right-b', 'uil-arrow-right', 'Navigation arrow', 'This arrow takes you to the next dashboard page.', 'Changes apply to this arrow only.'],
      };
      const [icon, sectionIcon, sectionTitle, sectionHelp, subtitle] = presentations[widgetType]
        || ['uil-cog', 'uil-sliders-v-alt', 'Main settings', 'Choose how this widget should work.', 'Changes apply to this widget only.'];
      return { icon, sectionIcon, sectionTitle, sectionHelp, subtitle };
    },

    getWidgetSettingsControlCopy(key) {
      const copy = {
        customTitle: ['Widget name', 'Optional. Leave this blank to keep the original name.'],
        title: ['Widget name', 'The name shown at the top of the widget.'],
        placeholder: ['Input hint', 'The faint example text shown before you type.'],
        iconSource: ['Icon', 'Choose where the shortcut icon comes from.'],
        customIcon: ['Custom icon', 'Paste an image address or upload an icon.'],
        iconText: ['Letters or emoji', 'Leave blank to make this automatically from the shortcut name.'],
        iconScale: ['Icon size', 'Make the shortcut icon smaller or larger.'],
        labelText: ['Label wording', 'Leave blank to use the shortcut name.'],
        labelVisibility: ['When to show the label', 'Use the dashboard-wide choice or override it here.'],
        labelBubble: ['Label background', 'Choose whether the label sits inside a small bubble.'],
        labelSizeMode: ['Label size', 'Use the dashboard size or choose a custom size below.'],
        labelColorMode: ['Label colour', 'Use the dashboard colour or choose one below.'],
        timeFormat: ['Clock format', 'Choose a 12-hour or 24-hour clock.'],
        dateFormat: ['Date style', 'Choose how much of the date is shown.'],
        fontFamily: ['Text style', 'Choose the typeface used inside this widget.'],
        fontSize: ['Text size', 'Make the text smaller or larger.'],
        fontScale: ['Content size', 'Make everything inside the widget smaller or larger.'],
        fontWeight: ['Text weight', 'Choose how light or bold the text looks.'],
        textAlign: ['Text position', 'Place the text on the left, centre or right.'],
        color: ['Text colour', 'Changes the text colour in this widget only.'],
        textColor: ['Text colour', 'Changes the text colour in this widget only.'],
        accentColor: ['Accent colour', 'Changes highlights, charts and icons in this widget only.'],
        model: ['AI model', 'Use the dashboard model or choose one for this chat.'],
        typingSpeed: ['Reply animation speed', 'Controls how quickly an answer appears on screen.'],
        imageUrl: ['Image', 'Paste an image address or upload from this device.'],
        carouselEnabled: ['Slideshow', 'Cycle through several images automatically.'],
        carouselIntervalSec: ['Time between images', 'Choose how long each image stays on screen.'],
        carouselShuffle: ['Shuffle images', 'Show the slideshow images in a random order.'],
        imageUrls: ['Slideshow images', 'Put one image address on each line.'],
        imageFit: ['How the image fits', 'Fill the widget, show the whole image, or stretch it.'],
        imageOpacity: ['Image visibility', 'Lower this to make the image more see-through.'],
        text: ['Text to display', 'Write exactly what you want this widget to show.'],
        showCompleted: ['Completed tasks', 'Keep finished tasks visible in the list.'],
        showEngineSelector: ['Search-engine menu', 'Lets you switch between Google, Bing and DuckDuckGo in the search bar.'],
        itemCount: ['Number of items', 'Choose how many live items appear at once.'],
        plexMediaType: ['Media to include', 'Show films, TV programmes, or both.'],
        requestFilter: ['Requests to show first', 'Choose the filter used when this widget opens.'],
        showRequestActions: ['Approve and decline buttons', 'Show controls on pending requests. You will still be asked to confirm.'],
        showMetricDetails: ['Extra details', 'Show a smaller line of useful information below the main reading.'],
        displayStyle: ['Layout', 'Choose a bar, recent graph, circular meter, or numbers only.'],
        networkMode: ['Traffic to show', 'Show downloads, uploads, or both.'],
        networkDownloadColor: ['Download colour', 'Colour used for downloaded traffic.'],
        networkUploadColor: ['Upload colour', 'Colour used for uploaded traffic.'],
        autoTemperatureColor: ['Temperature warning colours', 'Automatically changes from green to orange and red as heat rises.'],
        showGaugeTemperature: ['Temperature below the gauge', 'Adds the live temperature beneath the circular usage meter.'],
        showGaugeVram: ['GPU memory below the gauge', 'Adds used and total GPU memory beneath the circular meter.'],
        storageLayout: ['When several drives are selected', 'Combine them into one total or show a separate row for each drive.'],
        autoCapacityColor: ['Storage warning colours', 'Automatically changes from green to orange and red as drives fill up.'],
        powerLayout: ['When several power sources are selected', 'Combine them into one total or show a separate row for each source.'],
        temperatureUnit: ['Temperature unit', 'Show temperatures in Celsius or Fahrenheit.'],
        view: ['Forecast layout', 'Choose a summary, hourly view, or multi-day forecast.'],
        autoDetailBySize: ['Adjust details automatically', 'Shows more information when the widget has enough room.'],
        detailLevel: ['Amount of detail', 'Used only when automatic details are turned off.'],
        showSearch: ['Calendar search', 'Show a search button inside the calendar.'],
        showBorder: ['Widget outline', 'Adds a subtle line around the edge of the widget.'],
        transparency: ['Background transparency', 'Move left for a solid background or right for a see-through background.'],
      };
      const entry = copy[key];
      return entry ? { label: entry[0], help: entry[1] } : null;
    },

    getWidgetAdvancedSettingKeys(widgetType) {
      const byType = {
        app: ['iconScale', 'labelText', 'labelVisibility', 'labelBubble', 'labelSizeMode', 'labelColorMode'],
        time: ['fontFamily', 'fontSize', 'color'],
        date: ['fontFamily', 'fontSize', 'color'],
        analog: ['accentColor'],
        ai: ['fontScale', 'typingSpeed'],
        image: ['carouselShuffle', 'imageFit', 'imageOpacity'],
        text: ['fontFamily', 'fontSize', 'fontWeight', 'textAlign', 'textColor'],
        notes: ['fontScale'],
        todo: ['fontScale'],
        timer: ['fontScale'],
        countdown: ['fontScale'],
        alarm: ['fontScale'],
        calculator: ['fontScale'],
        search: ['fontSize', 'textColor'],
        cpu: ['accentColor', 'showGaugeTemperature'],
        gpu: ['accentColor', 'showGaugeTemperature', 'showGaugeVram'],
        ram: ['accentColor'],
        vram: ['accentColor'],
        network: ['accentColor', 'networkDownloadColor', 'networkUploadColor'],
        storage: ['accentColor', 'autoCapacityColor'],
        power: ['accentColor'],
        'cpu-temp': ['accentColor', 'autoTemperatureColor'],
        'core-temp': ['accentColor', 'autoTemperatureColor'],
        'gpu-temp': ['accentColor', 'autoTemperatureColor'],
        'nvme-temp': ['accentColor', 'autoTemperatureColor'],
        weather: ['fontScale', 'textColor', 'autoDetailBySize', 'detailLevel'],
        calendar: ['fontScale', 'accentColor'],
      };
      return new Set(byType[widgetType] || []);
    },

    prepareWidgetSettingsStructure(widgetType) {
      if (!widgetSettingsBody) return;
      const presentation = this.getWidgetSettingsPresentation(widgetType);
      const advancedKeys = this.getWidgetAdvancedSettingKeys(widgetType);
      const groups = Array.from(widgetSettingsBody.querySelectorAll('.widget-settings-group'));

      groups.forEach((group) => {
        const settingControl = group.querySelector('[data-setting]');
        const key = String(settingControl?.getAttribute('data-setting') || '').trim();
        if (key) group.dataset.settingKey = key;
        const controlCopy = this.getWidgetSettingsControlCopy(key);
        if (!controlCopy) return;

        const directLabel = Array.from(group.children).find((child) => (
          child instanceof HTMLLabelElement && !child.classList.contains('widget-settings-check')
        ));
        if (directLabel) directLabel.textContent = controlCopy.label;

        let note = Array.from(group.children).find((child) => child.classList?.contains('widget-settings-note'));
        if (!(note instanceof HTMLElement)) {
          note = document.createElement('p');
          note.className = 'widget-settings-note';
          group.appendChild(note);
        }
        note.textContent = controlCopy.help;
      });

      const advancedGroups = groups.filter((group) => advancedKeys.has(String(group.dataset.settingKey || '')));
      if (advancedGroups.length > 0) {
        const advanced = document.createElement('details');
        advanced.className = 'widget-settings-more';
        advanced.innerHTML = `
          <summary>
            <span class="widget-settings-more-icon"><i class="uil uil-sliders-v-alt" aria-hidden="true"></i></span>
            <span class="widget-settings-more-copy"><strong>More options</strong><small>Text size, colours and finer details</small></span>
            <i class="uil uil-angle-down widget-settings-more-arrow" aria-hidden="true"></i>
          </summary>
          <div class="widget-settings-grid widget-settings-more-grid"></div>
        `;
        const advancedGrid = advanced.querySelector('.widget-settings-more-grid');
        advancedGroups.forEach((group) => advancedGrid?.appendChild(group));
        widgetSettingsBody.appendChild(advanced);
      }

      Array.from(widgetSettingsBody.querySelectorAll('.widget-settings-grid')).forEach((grid) => {
        if (!grid.querySelector('.widget-settings-group')) grid.remove();
      });
      Array.from(widgetSettingsBody.querySelectorAll('.widget-settings-divider')).forEach((divider) => divider.remove());

      const contents = document.createDocumentFragment();
      while (widgetSettingsBody.firstChild) contents.appendChild(widgetSettingsBody.firstChild);
      const section = document.createElement('section');
      section.className = 'widget-settings-section widget-settings-main-section';
      section.innerHTML = `
        <div class="widget-settings-section-heading">
          <span class="widget-settings-section-icon"><i class="uil ${presentation.sectionIcon}" aria-hidden="true"></i></span>
          <div><h4>${presentation.sectionTitle}</h4><p>${presentation.sectionHelp}</p></div>
        </div>
        <div class="widget-settings-section-content"></div>
      `;
      section.querySelector('.widget-settings-section-content')?.appendChild(contents);
      widgetSettingsBody.appendChild(section);
    },

    formatWidgetSettingsRangeValue(input, widgetType) {
      const key = String(input?.getAttribute('data-setting') || '');
      const value = Number(input?.value);
      if (!Number.isFinite(value)) return '';
      if (key === 'transparency') return `${Math.round(value * 100)}% see-through`;
      if (key === 'imageOpacity') return `${Math.round(value * 100)}% visible`;
      if (['fontScale', 'iconScale', 'labelSize'].includes(key)) return `${Math.round(value * 100)}%`;
      if (key === 'fontSize') {
        if (widgetType === 'time' || widgetType === 'date') return value <= 0 ? 'Automatic' : `${value.toFixed(1)} rem`;
        return `${Math.round(value * 100)}%`;
      }
      if (key === 'typingSpeed') return `${Math.round(value)} ms`;
      if (key === 'carouselIntervalSec') return `${Math.round(value)} seconds`;
      return String(value);
    },

    decorateWidgetSettingsControls(widgetType) {
      if (!widgetSettingsBody) return;

      Array.from(widgetSettingsBody.querySelectorAll('.widget-settings-check')).forEach((check) => {
        const input = check.querySelector('input[type="checkbox"]');
        if (!(input instanceof HTMLInputElement)) return;
        check.classList.add('widget-settings-switch');
        const group = check.closest('.widget-settings-group');
        const groupLabel = Array.from(group?.children || []).find((child) => (
          child instanceof HTMLLabelElement && child !== check
        ));
        const switchCopy = check.querySelector('span:not(.widget-settings-switch-state)');
        if (groupLabel instanceof HTMLElement && switchCopy instanceof HTMLElement) {
          switchCopy.textContent = groupLabel.textContent || switchCopy.textContent;
          groupLabel.classList.add('widget-settings-switch-heading');
        }
        const state = document.createElement('span');
        state.className = 'widget-settings-switch-state';
        const syncState = () => {
          state.textContent = input.checked ? 'On' : 'Off';
          check.classList.toggle('is-on', input.checked);
        };
        check.appendChild(state);
        input.addEventListener('change', syncState);
        syncState();
      });

      Array.from(widgetSettingsBody.querySelectorAll('input[type="range"]')).forEach((input) => {
        if (!(input instanceof HTMLInputElement) || input.closest('.widget-settings-range')) return;
        const range = document.createElement('div');
        range.className = 'widget-settings-range';
        input.parentNode?.insertBefore(range, input);
        range.appendChild(input);
        const output = document.createElement('output');
        output.className = 'widget-settings-range-value';
        range.appendChild(output);
        const syncValue = () => {
          output.value = this.formatWidgetSettingsRangeValue(input, widgetType);
          output.textContent = output.value;
        };
        input.addEventListener('input', syncValue);
        syncValue();
      });
    },

    buildCommonAppearanceSettingsMarkup() {
      return `
        <section class="widget-settings-section widget-settings-appearance-section">
          <div class="widget-settings-section-heading">
            <span class="widget-settings-section-icon"><i class="uil uil-palette" aria-hidden="true"></i></span>
            <div><h4>Appearance</h4><p>Change the frame and background of this widget.</p></div>
          </div>
          <div class="widget-settings-section-content">
            <div class="widget-settings-grid">
              <div class="widget-settings-group">
                <label>Widget outline</label>
                <label class="widget-settings-check">
                  <input type="checkbox" data-setting="showBorder">
                  <span>Widget outline</span>
                </label>
                <p class="widget-settings-note">Adds a subtle line around the edge of the widget.</p>
              </div>
              <div class="widget-settings-group">
                <label>Background transparency</label>
                <input type="range" min="0" max="1" step="0.05" data-setting="transparency">
                <p class="widget-settings-note">Move left for solid or right for see-through.</p>
              </div>
            </div>
          </div>
        </section>
      `;
    },

    renderWidgetSettingsPanel(widgetId, widgetType) {
      if (!widgetSettingsBody || !widgetSettingsTitle) return;
      const label = this.getWidgetLabel(widgetId, widgetType);
      const settings = this.getWidgetSettings(widgetId, widgetType);
      const liveStorageDriveNames = Array.isArray(ServerMetricsManager.latest?.storage)
        ? ServerMetricsManager.latest.storage.map((drive) => String(drive?.name || '').trim()).filter(Boolean)
        : [];
      const storageDriveNames = liveStorageDriveNames.length > 0
        ? [...new Set(liveStorageDriveNames)]
        : ['8TB HDD', '2TB HDD 1', '2TB HDD 2', '2TB HDD 3', 'ZimaOS-HD'];
      const savedStorageDrives = Array.isArray(settings.storageDrives)
        ? settings.storageDrives.map((name) => String(name || '').trim()).filter(Boolean)
        : [];
      const storageDriveOptions = storageDriveNames.map((name) => `
        <label class="storage-drive-option">
          <input type="checkbox" data-storage-drive="${this.escapeAiHtml(name)}" ${savedStorageDrives.length === 0 || savedStorageDrives.includes(name) ? 'checked' : ''}>
          <span>${this.escapeAiHtml(name)}</span>
        </label>
      `).join('');
      const livePowerSources = Array.isArray(ServerMetricsManager.latest?.power?.sources)
        ? ServerMetricsManager.latest.power.sources
          .map((source) => ({
            id: String(source?.id || '').trim(),
            name: String(source?.name || '').trim(),
          }))
          .filter((source) => source.id && source.name)
        : [];
      const powerSources = livePowerSources.length > 0
        ? livePowerSources
        : [
          { id: 'cpu-package', name: 'CPU Package' },
          { id: 'gpu', name: 'GPU' },
        ];
      const savedPowerSources = Array.isArray(settings.powerSources)
        ? settings.powerSources.map((id) => String(id || '').trim()).filter(Boolean)
        : [];
      const powerSourceOptions = powerSources.map((source) => `
        <label class="storage-drive-option">
          <input type="checkbox" data-power-source="${this.escapeAiHtml(source.id)}" ${savedPowerSources.length === 0 || savedPowerSources.includes(source.id) ? 'checked' : ''}>
          <span>${this.escapeAiHtml(source.name)}</span>
        </label>
      `).join('');
      const requestFilterOptions = this.getRequestFilterChoices()
        .map((filter) => `<option value="${filter.id}">${filter.label}</option>`)
        .join('');
      const aiModelOptions = Object.entries(CONFIG.AI_MODELS)
        .map(([value, name]) => `<option value="${value}">${name}</option>`)
        .join('');
      const globalAiModelName = CONFIG.AI_MODELS[currentSettings.aiModel] || currentSettings.aiModel || 'Default';
      const presentation = this.getWidgetSettingsPresentation(widgetType);
      widgetSettingsTitle.textContent = label;
      if (widgetSettingsSubtitle) widgetSettingsSubtitle.textContent = presentation.subtitle;
      if (widgetSettingsIcon) {
        widgetSettingsIcon.innerHTML = `<i class="uil ${presentation.icon}" aria-hidden="true"></i>`;
      }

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
            <p class="widget-settings-note widget-settings-app-target">Target: ${this.escapeAiHtml(app?.name || 'Website Link')}</p>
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
            <div class="widget-settings-group" style="grid-column: 1 / -1;">
              <p class="widget-settings-note">The AI and calendar buttons are now separate widgets. Move, resize, customise or remove them independently from the dashboard editor.</p>
            </div>
          </div>
        `;
      } else if (widgetType === 'ai-launcher' || widgetType === 'calendar-launcher') {
        const destination = widgetType === 'ai-launcher' ? 'AI assistant' : 'Google Calendar';
        widgetSettingsBody.innerHTML = `
          <div class="widget-settings-grid">
            <div class="widget-settings-group" style="grid-column: 1 / -1;">
              <label>${destination} button</label>
              <p class="widget-settings-note">This is a standalone dashboard button. Clicking it opens ${destination} in a full-screen panel.</p>
            </div>
          </div>
        `;
      } else if (SERVER_CONTENT_WIDGET_TYPES.has(widgetType)) {
        widgetSettingsBody.innerHTML = `
          <div class="widget-settings-grid">
            <div class="widget-settings-group" style="grid-column: 1 / -1;">
              <label>Widget Name</label>
              <input type="text" class="settings-input" data-setting="customTitle" placeholder="${this.escapeAiHtml(this.getServerContentMeta(widgetType)?.label || 'Server Widget')}">
              <p class="widget-settings-note">Leave blank to use the original name.</p>
            </div>
            ${widgetType === 'overseerr-requests' ? '' : `
            <div class="widget-settings-group">
              <label>Items Shown</label>
              <input type="number" class="settings-input" min="1" max="${this.getServerContentItemLimit(widgetType)}" step="1" data-setting="itemCount">
              <p class="widget-settings-note">Choose between 1 and ${this.getServerContentItemLimit(widgetType)} live items.</p>
            </div>
            `}
            ${widgetType === 'plex-recent' ? `
            <div class="widget-settings-group">
              <label>Media Type</label>
              <select class="settings-input" data-setting="plexMediaType">
                <option value="both">Movies and shows</option>
                <option value="movies">Movies only</option>
                <option value="shows">Shows only</option>
              </select>
              <p class="widget-settings-note">Choose what appears in the recently added feed.</p>
            </div>
            ` : ''}
            ${widgetType === 'overseerr-requests' ? `
            <div class="widget-settings-group">
              <label>Default Filter</label>
              <select class="settings-input" data-setting="requestFilter">
                ${requestFilterOptions}
              </select>
              <p class="widget-settings-note">The same filter can also be changed directly on the widget.</p>
            </div>
            <div class="widget-settings-group" style="grid-column: 1 / -1;">
              <label>Request Controls</label>
              <label class="widget-settings-check">
                <input type="checkbox" data-setting="showRequestActions">
                <span>Show Approve and Decline buttons</span>
              </label>
              <p class="widget-settings-note">Controls appear on pending requests and ask for confirmation before changing anything.</p>
            </div>
            ` : ''}
          </div>
        `;
      } else if (SERVER_WIDGET_TYPES.has(widgetType)) {
        widgetSettingsBody.innerHTML = `
          <div class="widget-settings-grid">
            <div class="widget-settings-group" style="grid-column: 1 / -1;">
              <label>Widget Name</label>
              <input type="text" class="settings-input" data-setting="customTitle" placeholder="${this.escapeAiHtml(this.getServerMetricMeta(widgetType)?.label || 'System Metric')}">
              <p class="widget-settings-note">Leave blank to use the original name.</p>
            </div>
            <div class="widget-settings-group" style="grid-column: 1 / -1;">
              <label>Extra Information</label>
              <label class="widget-settings-check">
                <input type="checkbox" data-setting="showMetricDetails">
                <span>Show details below the main value</span>
              </label>
            </div>
            <div class="widget-settings-group">
              <label>Display Style</label>
              <select class="settings-input" data-setting="displayStyle">
                <option value="bar">Bar</option>
                <option value="graph">Graph</option>
                <option value="gauge">Circular Gauge</option>
                <option value="numbers">Numbers Only</option>
              </select>
              <p class="widget-settings-note">Choose a bar, recent activity graph, circular meter, or a clean numbers-only view.</p>
            </div>
            <div class="widget-settings-group">
              <label>Widget Colour</label>
              <input type="color" class="settings-input widget-color-input" data-setting="accentColor">
              <p class="widget-settings-note">Changes the icon, chart and usage indicator for this widget only.</p>
            </div>
            ${widgetType === 'network' ? `
            <div class="widget-settings-group" style="grid-column: 1 / -1;">
              <label>Numbers and Graph Lines</label>
              <select class="settings-input" data-setting="networkMode">
                <option value="both">Show download and upload</option>
                <option value="download">Show download only</option>
                <option value="upload">Show upload only</option>
              </select>
              <p class="widget-settings-note">This controls both the visible readings and the lines in Graph mode.</p>
            </div>
            <div class="widget-settings-group">
              <label>Download Line</label>
              <input type="color" class="settings-input widget-color-input" data-setting="networkDownloadColor">
              <p class="widget-settings-note">Colour for downloaded traffic.</p>
            </div>
            <div class="widget-settings-group">
              <label>Upload Line</label>
              <input type="color" class="settings-input widget-color-input" data-setting="networkUploadColor">
              <p class="widget-settings-note">Colour for uploaded traffic.</p>
            </div>
            ` : ''}
            ${TEMPERATURE_WIDGET_TYPES.has(widgetType) ? `
            <div class="widget-settings-group" style="grid-column: 1 / -1;">
              <label>Temperature Colours</label>
              <label class="widget-settings-check">
                <input type="checkbox" data-setting="autoTemperatureColor">
                <span>Automatic green, orange and red</span>
              </label>
              <p class="widget-settings-note">Changes only the bar, graph or gauge. Orange/red starts at 65/80°C for CPU, 70/83°C for GPU, and 55/70°C for NVMe.</p>
            </div>
            ` : ''}
            ${widgetType === 'cpu' || widgetType === 'gpu' ? `
            <div class="widget-settings-group" style="grid-column: 1 / -1;">
              <label>Gauge Temperature</label>
              <label class="widget-settings-check">
                <input type="checkbox" data-setting="showGaugeTemperature">
                <span>Show component name and temperature</span>
              </label>
              <p class="widget-settings-note">In Circular Gauge mode, shows ${widgetType === 'cpu' ? 'CPU' : 'GPU'} beneath the usage number and its live temperature below the gauge.</p>
            </div>
            ` : ''}
            ${widgetType === 'gpu' ? `
            <div class="widget-settings-group" style="grid-column: 1 / -1;">
              <label>Gauge GPU Memory</label>
              <label class="widget-settings-check">
                <input type="checkbox" data-setting="showGaugeVram">
                <span>Show VRAM used and total below the gauge</span>
              </label>
              <p class="widget-settings-note">In Circular Gauge mode, adds a live reading such as 578 MB / 2 GB beneath GPU usage.</p>
            </div>
            ` : ''}
            ${widgetType === 'storage' ? `
            <div class="widget-settings-group storage-drive-settings" style="grid-column: 1 / -1;">
              <label>Drives to Show</label>
              <div class="storage-drive-multiselect" role="group" aria-label="Drives included in this storage widget">
                ${storageDriveOptions}
              </div>
              <p class="widget-settings-note">Select one drive or combine several. At least one drive must remain selected.</p>
            </div>
            <div class="widget-settings-group" style="grid-column: 1 / -1;">
              <label>Multiple Drive Display</label>
              <select class="settings-input" data-setting="storageLayout">
                <option value="combined">Combined into one total</option>
                <option value="separate">Separate drive rows</option>
              </select>
              <p class="widget-settings-note">Separate mode gives every selected drive its own percentage and capacity bar.</p>
            </div>
            <div class="widget-settings-group" style="grid-column: 1 / -1;">
              <label>Capacity Colours</label>
              <label class="widget-settings-check">
                <input type="checkbox" data-setting="autoCapacityColor">
                <span>Automatic green, orange and red</span>
              </label>
              <p class="widget-settings-note">Green below 75% used, orange from 75–90%, and red above 90%.</p>
            </div>
            ` : ''}
            ${widgetType === 'power' ? `
            <div class="widget-settings-group storage-drive-settings" style="grid-column: 1 / -1;">
              <label>Power Sources</label>
              <div class="storage-drive-multiselect" role="group" aria-label="Power sources included in this wattage widget">
                ${powerSourceOptions}
              </div>
              <p class="widget-settings-note">Choose CPU Package, GPU, or both. At least one source must remain selected.</p>
            </div>
            <div class="widget-settings-group" style="grid-column: 1 / -1;">
              <label>Multiple Source Display</label>
              <select class="settings-input" data-setting="powerLayout">
                <option value="combined">Combined into one total</option>
                <option value="separate">Separate source rows</option>
              </select>
              <p class="widget-settings-note">Separate rows are used in Bar and Numbers Only. Graph and Circular Gauge combine the selected sources into one live total.</p>
            </div>
            ` : ''}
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
      } else if (widgetType === 'page-previous' || widgetType === 'page-next') {
        widgetSettingsBody.innerHTML = `
          <div class="widget-settings-empty-state">
            <i class="uil ${widgetType === 'page-previous' ? 'uil-arrow-left' : 'uil-arrow-right'}" aria-hidden="true"></i>
            <div>
              <strong>No content settings needed</strong>
              <p>This arrow automatically links to the ${widgetType === 'page-previous' ? 'previous' : 'next'} dashboard page. You can still change its appearance below.</p>
            </div>
          </div>
        `;
      } else {
        widgetSettingsBody.innerHTML = '<div class="widget-settings-empty-state"><i class="uil uil-check-circle" aria-hidden="true"></i><div><strong>Nothing else to set up</strong><p>This widget is ready to use. You can still change its appearance below.</p></div></div>';
      }

      this.prepareWidgetSettingsStructure(widgetType);
      widgetSettingsBody.insertAdjacentHTML('beforeend', this.buildCommonAppearanceSettingsMarkup());
      widgetSettingsBody.insertAdjacentHTML('beforeend', `
        <details class="widget-settings-danger-zone">
          <summary>
            <span class="widget-settings-danger-icon"><i class="uil uil-setting" aria-hidden="true"></i></span>
            <span><strong>Reset or remove</strong><small>Restore this widget or take it off the page</small></span>
            <i class="uil uil-angle-down widget-settings-more-arrow" aria-hidden="true"></i>
          </summary>
          <div class="widget-settings-actions">
            <button type="button" class="settings-btn widget-settings-reset-btn" id="widget-settings-reset-btn"><i class="uil uil-redo" aria-hidden="true"></i> Restore default settings</button>
            ${this.canDeleteWidget(widgetId, widgetType)
              ? `<button type="button" class="settings-btn danger-btn widget-settings-delete-btn" id="widget-settings-delete-btn"><i class="uil uil-trash-alt" aria-hidden="true"></i> Remove widget</button>`
              : ''}
          </div>
        </details>
      `);

      this.bindWidgetSettingsFormEvents(widgetId, widgetType, settings);
      this.decorateWidgetSettingsControls(widgetType);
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
          if (key === 'customTitle' && widgetSettingsTitle) {
            widgetSettingsTitle.textContent = this.getWidgetLabel(widgetId, widgetType);
          }
        });
      });

      if (widgetType === 'search') {
        const launcherInputs = Array.from(widgetSettingsBody.querySelectorAll('[data-search-launcher-setting]'))
          .filter((input) => input instanceof HTMLInputElement);
        launcherInputs.forEach((input) => {
          const key = String(input.dataset.searchLauncherSetting || '').trim();
          if (!key) return;
          input.checked = currentSettings[key] !== false && currentSettings[key] !== 'false';
          input.addEventListener('change', () => updateSetting(key, input.checked === true));
        });
      }

      if (widgetType === 'storage') {
        const driveInputs = Array.from(widgetSettingsBody.querySelectorAll('[data-storage-drive]'))
          .filter((input) => input instanceof HTMLInputElement);
        const storageLayoutGroup = widgetSettingsBody.querySelector('[data-setting="storageLayout"]')?.closest('.widget-settings-group');
        const syncStorageLayoutVisibility = () => {
          const selectedCount = driveInputs.filter((input) => input.checked).length;
          if (storageLayoutGroup instanceof HTMLElement) storageLayoutGroup.style.display = selectedCount > 1 ? '' : 'none';
        };
        driveInputs.forEach((driveInput) => {
          driveInput.addEventListener('change', () => {
            const selected = driveInputs
              .filter((input) => input.checked)
              .map((input) => String(input.dataset.storageDrive || '').trim())
              .filter(Boolean);
            if (selected.length === 0) {
              driveInput.checked = true;
              return;
            }
            this.setWidgetSettings(widgetId, {
              storageDrives: selected.length === driveInputs.length ? [] : selected,
            }, widgetType);
            syncStorageLayoutVisibility();
          });
        });
        syncStorageLayoutVisibility();
      }

      if (widgetType === 'power') {
        const sourceInputs = Array.from(widgetSettingsBody.querySelectorAll('[data-power-source]'))
          .filter((input) => input instanceof HTMLInputElement);
        const powerLayoutGroup = widgetSettingsBody.querySelector('[data-setting="powerLayout"]')?.closest('.widget-settings-group');
        const syncPowerLayoutVisibility = () => {
          const selectedCount = sourceInputs.filter((input) => input.checked).length;
          if (powerLayoutGroup instanceof HTMLElement) powerLayoutGroup.style.display = selectedCount > 1 ? '' : 'none';
        };
        sourceInputs.forEach((sourceInput) => {
          sourceInput.addEventListener('change', () => {
            const selected = sourceInputs
              .filter((input) => input.checked)
              .map((input) => String(input.dataset.powerSource || '').trim())
              .filter(Boolean);
            if (selected.length === 0) {
              sourceInput.checked = true;
              return;
            }
            this.setWidgetSettings(widgetId, {
              powerSources: selected.length === sourceInputs.length ? [] : selected,
            }, widgetType);
            syncPowerLayoutVisibility();
          });
        });
        syncPowerLayoutVisibility();
      }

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
            const nextName = String(currentApp?.name || '').trim() || 'Website Link';
            if (widgetSettingsTitle) widgetSettingsTitle.textContent = nextName;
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
              const nextName = nameInput.value.trim() || 'Website Link';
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
        const carouselGroups = [
          widgetSettingsBody.querySelector('[data-setting="carouselIntervalSec"]')?.closest('.widget-settings-group'),
          widgetSettingsBody.querySelector('[data-setting="carouselShuffle"]')?.closest('.widget-settings-group'),
          widgetSettingsBody.querySelector('[data-image-carousel]'),
        ].filter((group) => group instanceof HTMLElement);
        const syncCarouselUi = () => {
          const enabled = carouselToggle instanceof HTMLInputElement ? carouselToggle.checked === true : false;
          carouselGroups.forEach((group) => { group.style.display = enabled ? '' : 'none'; });
        };
        if (carouselToggle instanceof HTMLInputElement) {
          carouselToggle.addEventListener('change', syncCarouselUi);
        }
        syncCarouselUi();
      }

      if (widgetType === 'time') {
        const showDateInput = widgetSettingsBody.querySelector('[data-setting="showDate"]');
        const dateFormatGroup = widgetSettingsBody.querySelector('[data-setting="dateFormat"]')?.closest('.widget-settings-group');
        const syncDateFormatVisibility = () => {
          const showDate = showDateInput instanceof HTMLInputElement && showDateInput.checked;
          if (dateFormatGroup instanceof HTMLElement) dateFormatGroup.style.display = showDate ? '' : 'none';
        };
        showDateInput?.addEventListener('change', syncDateFormatVisibility);
        syncDateFormatVisibility();
      }

      if (SERVER_WIDGET_TYPES.has(widgetType)) {
        const styleInput = widgetSettingsBody.querySelector('[data-setting="displayStyle"]');
        const gaugeOnlyGroups = [
          widgetSettingsBody.querySelector('[data-setting="showGaugeTemperature"]')?.closest('.widget-settings-group'),
          widgetSettingsBody.querySelector('[data-setting="showGaugeVram"]')?.closest('.widget-settings-group'),
        ].filter((group) => group instanceof HTMLElement);
        if (styleInput instanceof HTMLSelectElement && gaugeOnlyGroups.length > 0) {
          const syncGaugeOnlyVisibility = () => {
            const isGauge = styleInput.value === 'gauge';
            gaugeOnlyGroups.forEach((group) => { group.style.display = isGauge ? '' : 'none'; });
          };
          styleInput.addEventListener('change', syncGaugeOnlyVisibility);
          syncGaugeOnlyVisibility();
        }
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
          const autoDetailGroup = autoDetailInput.closest('.widget-settings-group');
          const fixedDetailGroup = fixedDetailInput.closest('.widget-settings-group');
          const syncDetailControlState = () => {
            const view = viewSelect instanceof HTMLSelectElement ? String(viewSelect.value || 'summary') : 'summary';
            const isSummary = view === 'summary';
            autoDetailInput.disabled = !isSummary;
            const usingAutoDetail = autoDetailInput.checked;
            fixedDetailInput.disabled = !isSummary || usingAutoDetail;
            if (autoDetailGroup instanceof HTMLElement) autoDetailGroup.style.display = isSummary ? '' : 'none';
            if (fixedDetailGroup instanceof HTMLElement) fixedDetailGroup.style.display = isSummary && !usingAutoDetail ? '' : 'none';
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

    openDashboardLauncher(widgetType, launcherButton) {
      const isCalendarLauncher = widgetType === 'calendar-launcher';
      const existingWidget = isCalendarLauncher
        ? this.getCalendarWidget()
        : this.getWidgetsByType('ai')[0];
      const destinationType = isCalendarLauncher ? 'calendar' : 'ai';
      const destinationId = existingWidget?.dataset?.id || this.buildUtilityWidgetId(destinationType);
      const widgetEl = destinationId
        ? (isCalendarLauncher
          ? this.ensureCalendarWidget(destinationId)
          : this.ensureAiChatWidget(destinationId))
        : null;
      if (!(widgetEl instanceof HTMLElement)) return;

      const competingSelector = isCalendarLauncher
        ? '#apps .one-button-ai-widget.fullscreen, #apps .server-process-fullscreen.fullscreen'
        : '#apps .one-button-calendar-widget.fullscreen, #apps .server-process-fullscreen.fullscreen';
      document.querySelectorAll(competingSelector).forEach((competingWidget) => {
        competingWidget.classList.remove('fullscreen');
        const icon = competingWidget.querySelector(
          isCalendarLauncher
            ? '.one-button-ai-fullscreen-btn i, .server-process-fullscreen-btn i'
            : '.calendar-fullscreen-btn i, .server-process-fullscreen-btn i'
        );
        icon?.classList.remove('uil-compress-arrows');
        icon?.classList.add('uil-expand-arrows-alt');
        this.syncServerProcessFullscreenButton(competingWidget);
        if (competingWidget.classList.contains('server-process-fullscreen')) {
          const bodyEl = competingWidget.querySelector('.server-content-body');
          if (bodyEl instanceof HTMLElement) delete bodyEl.dataset.signature;
          this.renderServerContentWidget(competingWidget);
        }
      });

      widgetEl.classList.remove('launcher-collapsed');
      widgetEl.dataset.launcherOverlay = 'true';
      widgetEl.classList.add('fullscreen');
      document.body.classList.add('ai-chat-fullscreen');

      if (isCalendarLauncher) {
        const icon = widgetEl.querySelector('.calendar-fullscreen-btn i');
        icon?.classList.remove('uil-expand-arrows-alt');
        icon?.classList.add('uil-compress-arrows');
      } else {
        const icon = widgetEl.querySelector('.one-button-ai-fullscreen-btn i');
        icon?.classList.remove('uil-expand-arrows-alt');
        icon?.classList.add('uil-compress-arrows');
        widgetEl.querySelector('.one-button-ai-input')?.focus();
      }

      const pressedSelector = isCalendarLauncher ? '.classic-calendar-launcher' : '.classic-ai-launcher';
      document.querySelectorAll(pressedSelector).forEach((button) => button.setAttribute('aria-pressed', 'true'));
      if (launcherButton instanceof HTMLButtonElement) launcherButton.setAttribute('aria-pressed', 'true');
    },

    ensureDashboardLauncherWidget(widgetType, widgetId = '') {
      if (widgetType !== 'ai-launcher' && widgetType !== 'calendar-launcher') return null;
      const appsSection = document.getElementById('apps');
      if (!appsSection) return null;

      const isAiLauncher = widgetType === 'ai-launcher';
      const primaryId = isAiLauncher ? ONE_BUTTON_AI_LAUNCHER_WIDGET_ID : ONE_BUTTON_CALENDAR_LAUNCHER_WIDGET_ID;
      const resolvedId = widgetId || primaryId;
      if (resolvedId === primaryId && this.isWidgetRemoved(resolvedId)) {
        this.getWidgetById(resolvedId)?.remove();
        return null;
      }

      let widgetEl = this.getWidgetById(resolvedId);
      if (!widgetEl) {
        widgetEl = document.createElement('div');
        appsSection.appendChild(widgetEl);
      } else if (widgetEl.parentElement !== appsSection) {
        appsSection.appendChild(widgetEl);
      }

      const launcherClass = isAiLauncher ? 'classic-ai-launcher' : 'classic-calendar-launcher';
      const iconClass = isAiLauncher ? 'uil-robot' : 'uil-calendar-alt';
      const label = isAiLauncher ? 'Open AI assistant' : 'Open Google Calendar';
      widgetEl.className = `one-button-widget one-button-launcher-widget ${isAiLauncher ? 'one-button-ai-launcher-widget' : 'one-button-calendar-launcher-widget'}`;
      widgetEl.dataset.widgetType = widgetType;
      widgetEl.dataset.id = resolvedId;

      let actionButton = widgetEl.querySelector('.dashboard-launcher-action');
      if (!(actionButton instanceof HTMLButtonElement)) {
        actionButton = document.createElement('button');
        actionButton.type = 'button';
        actionButton.className = `dashboard-launcher-action view-toggle-btn ${launcherClass}`;
        actionButton.innerHTML = `<i class="uil ${iconClass}" aria-hidden="true"></i>`;
        widgetEl.prepend(actionButton);
      }
      actionButton.classList.add(launcherClass);
      actionButton.setAttribute('aria-label', label);
      actionButton.setAttribute('aria-pressed', 'false');
      actionButton.title = label;
      if (actionButton.dataset.launcherBound !== 'true') {
        actionButton.addEventListener('click', (event) => {
          event.preventDefault();
          event.stopPropagation();
          if (this.isEditMode || this.deleteMode || this.draggedDuringGesture) return;
          this.openDashboardLauncher(widgetType, actionButton);
        });
        actionButton.dataset.launcherBound = 'true';
      }

      if (!widgetEl.querySelector('.single-resize-handle')) {
        widgetEl.appendChild(this.buildResizeHandle(`Resize ${label.toLowerCase()} button`));
      }
      if (!widgetEl.querySelector('.single-settings-handle')) {
        widgetEl.appendChild(this.buildSettingsHandle(`${label} button settings`));
      }
      return widgetEl;
    },

    ensurePrimarySearchLauncherWidgets() {
      const showAi = currentSettings.showAiSearchLauncher !== false
        && currentSettings.showAiSearchLauncher !== 'false';
      const showCalendar = currentSettings.showCalendarSearchLauncher !== false
        && currentSettings.showCalendarSearchLauncher !== 'false';

      // Create the nearest button first so migrated dashboards keep the old
      // Calendar, AI, Search order without either button sharing the search hitbox.
      if (showAi) this.ensureDashboardLauncherWidget('ai-launcher', ONE_BUTTON_AI_LAUNCHER_WIDGET_ID);
      if (showCalendar) this.ensureDashboardLauncherWidget('calendar-launcher', ONE_BUTTON_CALENDAR_LAUNCHER_WIDGET_ID);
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

      // Legacy quick buttons used to enlarge the search widget's invisible
      // selection area. Remove them and keep a drag surface exactly over the
      // visible search bar instead.
      searchWidget.querySelectorAll('.classic-search-launchers').forEach((launchers) => launchers.remove());
      if (!searchWidget.querySelector('.search-widget-drag-hitbox')) {
        const dragHitbox = document.createElement('div');
        dragHitbox.className = 'search-widget-drag-hitbox';
        dragHitbox.setAttribute('aria-hidden', 'true');
        searchWidget.appendChild(dragHitbox);
      }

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
        const fullscreenEl = document.querySelector('#apps .one-button-ai-widget.fullscreen, #apps .one-button-calendar-widget.fullscreen, #apps .server-process-fullscreen.fullscreen');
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
        this.syncServerProcessFullscreenButton(fullscreenEl);
        if (fullscreenEl.classList.contains('server-process-fullscreen')) {
          const bodyEl = fullscreenEl.querySelector('.server-content-body');
          if (bodyEl instanceof HTMLElement) delete bodyEl.dataset.signature;
          this.renderServerContentWidget(fullscreenEl);
        }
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
        const anyFullscreen = document.querySelector('#apps .one-button-ai-widget.fullscreen, #apps .one-button-calendar-widget.fullscreen, #apps .server-process-fullscreen.fullscreen');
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
          document.querySelectorAll('#apps .one-button-ai-widget.fullscreen, #apps .one-button-calendar-widget.fullscreen, #apps .server-process-fullscreen.fullscreen').forEach((otherEl) => {
            if (otherEl === widgetEl) return;
            otherEl.classList.remove('fullscreen');
            syncFullscreenIcon(otherEl);
            const otherIcon = otherEl.querySelector('.calendar-fullscreen-btn i, .server-process-fullscreen-btn i');
            otherIcon?.classList.remove('uil-compress-arrows');
            otherIcon?.classList.add('uil-expand-arrows-alt');
            this.syncServerProcessFullscreenButton(otherEl);
            if (otherEl.classList.contains('server-process-fullscreen')) {
              const bodyEl = otherEl.querySelector('.server-content-body');
              if (bodyEl instanceof HTMLElement) delete bodyEl.dataset.signature;
              this.renderServerContentWidget(otherEl);
            }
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
      if (this.alarmAudioCtx && this.alarmAudioCtx.state !== 'closed') return this.alarmAudioCtx;
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return null;
      try {
        this.alarmAudioCtx = new Ctx();
        return this.alarmAudioCtx;
      } catch {
        return null;
      }
    },

    async unlockAlarmAudio() {
      const ctx = this.getAlarmAudioContext();
      if (!ctx) return null;
      if (ctx.state === 'suspended') {
        try {
          await ctx.resume();
        } catch {
          return null;
        }
      }
      return ctx.state === 'running' ? ctx : null;
    },

    bindAlarmAudioUnlock() {
      if (this.alarmAudioUnlockBound) return;
      const armSound = () => {
        this.unlockAlarmAudio();
      };
      window.addEventListener('pointerdown', armSound, { capture: true, passive: true });
      window.addEventListener('keydown', armSound, { capture: true });
      this.alarmAudioUnlockBound = true;
    },

    async playBeepSequence(options = {}) {
      const ctx = await this.unlockAlarmAudio();
      if (!ctx) return false;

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
      return true;
    },

    stopRepeatingAlarmTone(toneKey) {
      const key = String(toneKey || '').trim();
      if (!key) return;
      const session = this.alarmToneSessionsById[key];
      if (!session) return;

      session.cancelled = true;
      delete this.alarmToneSessionsById[key];
      const ctx = session.ctx;
      const now = ctx && Number.isFinite(ctx.currentTime) ? ctx.currentTime : 0;

      if (session.gain?.gain) {
        try {
          session.gain.gain.cancelScheduledValues(now);
          session.gain.gain.setValueAtTime(Math.max(0.0001, Number(session.gain.gain.value) || 0.0001), now);
          session.gain.gain.linearRampToValueAtTime(0.0001, now + 0.025);
        } catch {}
      }
      if (session.oscillator) {
        try { session.oscillator.stop(now + 0.035); } catch {}
      }
    },

    stopRepeatingAlarmTonesForWidget(widgetId) {
      const suffix = `:${String(widgetId || '').trim()}`;
      if (suffix === ':') return;
      Object.keys(this.alarmToneSessionsById).forEach((toneKey) => {
        if (toneKey.endsWith(suffix)) this.stopRepeatingAlarmTone(toneKey);
      });
    },

    stopAllRepeatingAlarmTones() {
      Object.keys(this.alarmToneSessionsById).forEach((toneKey) => this.stopRepeatingAlarmTone(toneKey));
    },

    async startRepeatingAlarmTone(toneKey, options = {}) {
      const key = String(toneKey || '').trim();
      if (!key) return false;
      if (this.alarmToneSessionsById[key]) return true;

      const session = {
        cancelled: false,
        ctx: null,
        oscillator: null,
        gain: null,
      };
      this.alarmToneSessionsById[key] = session;

      const ctx = await this.unlockAlarmAudio();
      if (!ctx || session.cancelled || this.alarmToneSessionsById[key] !== session) {
        if (this.alarmToneSessionsById[key] === session) delete this.alarmToneSessionsById[key];
        return false;
      }

      const frequency = Math.max(100, Math.min(2400, Number(options.frequency) || 880));
      const beepMs = Math.max(40, Math.min(800, Number(options.beepMs) || 170));
      const gapMs = Math.max(30, Math.min(1200, Number(options.gapMs) || 90));
      const volume = Math.max(0.02, Math.min(1, Number(options.volume) || 0.09));
      const durationMs = Math.max(1000, Math.min(5 * 60 * 1000, Number(options.durationMs) || (5 * 60 * 1000)));
      const typeRaw = String(options.type || 'sine').trim().toLowerCase();
      const type = ['sine', 'square', 'triangle', 'sawtooth'].includes(typeRaw) ? typeRaw : 'sine';
      const beepSec = beepMs / 1000;
      const strideSec = (beepMs + gapMs) / 1000;
      const startAt = ctx.currentTime + 0.02;
      const finishAt = startAt + (durationMs / 1000);

      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.0001, ctx.currentTime);
      gain.connect(ctx.destination);

      const oscillator = ctx.createOscillator();
      oscillator.type = type;
      oscillator.frequency.setValueAtTime(frequency, startAt);
      oscillator.connect(gain);

      // Schedule the complete ring in the audio clock. Unlike setInterval,
      // this keeps the pulses evenly spaced when Firefox throttles page timers.
      for (let pulseAt = startAt; pulseAt < finishAt; pulseAt += strideSec) {
        const pulseEnd = Math.min(pulseAt + beepSec, finishAt);
        const attackEnd = Math.min(pulseAt + 0.012, pulseEnd);
        const releaseAt = Math.max(attackEnd, pulseEnd - 0.03);
        gain.gain.setValueAtTime(0.0001, pulseAt);
        gain.gain.linearRampToValueAtTime(volume, attackEnd);
        gain.gain.setValueAtTime(volume, releaseAt);
        gain.gain.linearRampToValueAtTime(0.0001, pulseEnd);
      }

      session.ctx = ctx;
      session.oscillator = oscillator;
      session.gain = gain;
      oscillator.onended = () => {
        try { oscillator.disconnect(); } catch {}
        try { gain.disconnect(); } catch {}
        if (this.alarmToneSessionsById[key] === session) delete this.alarmToneSessionsById[key];
      };
      oscillator.start(startAt);
      oscillator.stop(finishAt + 0.02);
      return true;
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
        displayEl.textContent = settings?.ringing === true
          ? 'Time’s up!'
          : this.formatHms(remainingMs, { showHours: true });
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
      const toneKey = `countdown:${widgetId}`;

      if (!ringing) {
        if (existing) window.clearInterval(existing);
        delete this.countdownRingTickersById[widgetId];
        this.stopRepeatingAlarmTone(toneKey);
        return;
      }

      if (ringing && !existing) {
        const ringOnce = () => {
          const el = this.getWidgetById(widgetId);
          if (!(el instanceof HTMLElement)) {
            const current = this.countdownRingTickersById[widgetId];
            if (current) window.clearInterval(current);
            delete this.countdownRingTickersById[widgetId];
            this.stopRepeatingAlarmTone(toneKey);
            return;
          }

          const currentSettings = this.getWidgetSettings(widgetId, 'countdown');
          if (currentSettings.ringing !== true) return;

          const startedAt = Number(currentSettings.ringStartedAt) || 0;
          const nowMs = Date.now();
          if (startedAt > 0 && (nowMs - startedAt) >= (5 * 60 * 1000)) {
            this.stopRepeatingAlarmTone(toneKey);
            this.setWidgetSettings(widgetId, { ringing: false }, 'countdown');
            return;
          }

          const elapsedMs = startedAt > 0 ? Math.max(0, nowMs - startedAt) : 0;
          this.startRepeatingAlarmTone(toneKey, {
            frequency: 1040,
            beepMs: 180,
            gapMs: 90,
            volume: 0.42,
            type: 'square',
            durationMs: Math.max(1000, (5 * 60 * 1000) - elapsedMs),
          });
          if (typeof navigator.vibrate === 'function') navigator.vibrate([180, 90, 180, 90, 260]);
        };
        ringOnce();
        this.countdownRingTickersById[widgetId] = window.setInterval(ringOnce, 1900);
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
          <div class="one-button-alarm-state" aria-hidden="true">Off</div>
        </div>
        <div class="one-button-alarm-body">
          <div class="one-button-alarm-row">
            <div class="one-button-alarm-time-picker" role="group" aria-label="Alarm time">
              <select class="one-button-alarm-time-select one-button-alarm-hour" aria-label="Alarm hour"></select>
              <span class="one-button-alarm-time-separator" aria-hidden="true">:</span>
              <select class="one-button-alarm-time-select one-button-alarm-minute" aria-label="Alarm minute"></select>
              <select class="one-button-alarm-time-select one-button-alarm-period" aria-label="AM or PM">
                <option value="AM">AM</option>
                <option value="PM">PM</option>
              </select>
            </div>
            <label class="one-button-alarm-enable">
              <input type="checkbox" class="one-button-alarm-enable-input" aria-label="Enable alarm">
              <span class="one-button-alarm-enable-pill" aria-hidden="true"></span>
              <span class="one-button-alarm-enable-text">Off</span>
            </label>
          </div>
          <div class="one-button-alarm-status" aria-live="polite">Choose a time, then switch the alarm on.</div>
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

    getAlarmTimeFormat() {
      return currentSettings.timeFormat === '24' ? '24' : '12';
    },

    formatAlarmTime(text, format = this.getAlarmTimeFormat()) {
      const parsed = this.parseHm(text);
      if (!parsed) return '';
      const minute = String(parsed.m).padStart(2, '0');
      if (format === '24') return `${String(parsed.h).padStart(2, '0')}:${minute}`;
      const period = parsed.h >= 12 ? 'PM' : 'AM';
      const hour = parsed.h % 12 || 12;
      return `${hour}:${minute} ${period}`;
    },

    syncAlarmTimePicker(widgetEl, settings) {
      const picker = widgetEl?.querySelector?.('.one-button-alarm-time-picker');
      const hourSelect = picker?.querySelector?.('.one-button-alarm-hour');
      const minuteSelect = picker?.querySelector?.('.one-button-alarm-minute');
      const periodSelect = picker?.querySelector?.('.one-button-alarm-period');
      if (!(picker instanceof HTMLElement)
        || !(hourSelect instanceof HTMLSelectElement)
        || !(minuteSelect instanceof HTMLSelectElement)
        || !(periodSelect instanceof HTMLSelectElement)) return;

      const format = this.getAlarmTimeFormat();
      if (picker.dataset.timeFormat !== format) {
        const hours = format === '24'
          ? Array.from({ length: 24 }, (_, hour) => hour)
          : Array.from({ length: 12 }, (_, index) => index + 1);
        hourSelect.innerHTML = hours
          .map((hour) => `<option value="${hour}">${format === '24' ? String(hour).padStart(2, '0') : hour}</option>`)
          .join('');
        minuteSelect.innerHTML = Array.from({ length: 60 }, (_, minute) => (
          `<option value="${minute}">${String(minute).padStart(2, '0')}</option>`
        )).join('');
        periodSelect.hidden = format === '24';
        hourSelect.setAttribute('aria-label', format === '24' ? 'Alarm hour, 24-hour time' : 'Alarm hour, 12-hour time');
        picker.dataset.timeFormat = format;
      }

      const parsed = this.parseHm(settings?.time) || { h: 7, m: 0 };
      if (document.activeElement !== hourSelect) {
        hourSelect.value = String(format === '24' ? parsed.h : (parsed.h % 12 || 12));
      }
      if (document.activeElement !== minuteSelect) minuteSelect.value = String(parsed.m);
      if (document.activeElement !== periodSelect) periodSelect.value = parsed.h >= 12 ? 'PM' : 'AM';
      widgetEl.dataset.alarmTimeFormat = format;
    },

    readAlarmTimePicker(widgetEl) {
      const picker = widgetEl?.querySelector?.('.one-button-alarm-time-picker');
      const hourSelect = picker?.querySelector?.('.one-button-alarm-hour');
      const minuteSelect = picker?.querySelector?.('.one-button-alarm-minute');
      const periodSelect = picker?.querySelector?.('.one-button-alarm-period');
      if (!(picker instanceof HTMLElement)
        || !(hourSelect instanceof HTMLSelectElement)
        || !(minuteSelect instanceof HTMLSelectElement)
        || !(periodSelect instanceof HTMLSelectElement)) return null;

      const format = picker.dataset.timeFormat === '24' ? '24' : '12';
      let hour = Number(hourSelect.value);
      const minute = Number(minuteSelect.value);
      if (!Number.isInteger(hour) || !Number.isInteger(minute) || minute < 0 || minute > 59) return null;
      if (format === '12') {
        if (hour < 1 || hour > 12) return null;
        hour = hour % 12;
        if (periodSelect.value === 'PM') hour += 12;
      } else if (hour < 0 || hour > 23) {
        return null;
      }
      return `${String(hour).padStart(2, '0')}:${String(minute).padStart(2, '0')}`;
    },

    renderAlarmWidget(widgetEl, settings) {
      if (!(widgetEl instanceof HTMLElement)) return;
      const titleEl = widgetEl.querySelector('.one-button-alarm-title');
      const enableInput = widgetEl.querySelector('.one-button-alarm-enable-input');
      const enableTextEl = widgetEl.querySelector('.one-button-alarm-enable-text');
      const stateEl = widgetEl.querySelector('.one-button-alarm-state');
      const statusEl = widgetEl.querySelector('.one-button-alarm-status');
      const stopBtn = widgetEl.querySelector('.one-button-alarm-stop-btn');

      if (titleEl instanceof HTMLElement) {
        titleEl.textContent = String(settings.title || 'Alarm');
      }

      this.syncAlarmTimePicker(widgetEl, settings);
      if (enableInput instanceof HTMLInputElement) {
        enableInput.checked = settings.enabled === true;
      }

      const ringing = settings.ringing === true;
      widgetEl.classList.toggle('alarm-ringing', ringing);

      if (enableTextEl instanceof HTMLElement) {
        enableTextEl.textContent = ringing ? 'Ringing' : (settings.enabled === true ? 'On' : 'Off');
      }
      if (stateEl instanceof HTMLElement) {
        stateEl.textContent = ringing ? 'Ringing' : (settings.enabled === true ? 'On' : 'Off');
        stateEl.classList.toggle('is-on', settings.enabled === true && !ringing);
        stateEl.classList.toggle('is-ringing', ringing);
      }

      if (stopBtn instanceof HTMLButtonElement) {
        stopBtn.disabled = !ringing;
      }

      if (statusEl instanceof HTMLElement) {
        if (ringing) {
          statusEl.textContent = 'Time is up — press Stop to silence the alarm.';
        } else if (settings.enabled === true) {
          const formattedTime = this.formatAlarmTime(settings.time);
          statusEl.textContent = formattedTime ? `Set for ${formattedTime} every day.` : 'Alarm is on.';
        } else {
          statusEl.textContent = 'Choose a time, then switch the alarm on.';
        }
      }
    },

    syncAlarmRingTicker(widgetEl, settings) {
      if (!(widgetEl instanceof HTMLElement)) return;
      const widgetId = String(widgetEl.dataset.id || '').trim();
      if (!widgetId) return;

      const ringing = settings?.ringing === true;
      const existing = this.alarmRingTickersById[widgetId];
      const toneKey = `alarm:${widgetId}`;

      if (!ringing) {
        if (existing) window.clearInterval(existing);
        delete this.alarmRingTickersById[widgetId];
        this.stopRepeatingAlarmTone(toneKey);
        return;
      }

      if (ringing && !existing) {
        const ringOnce = () => {
          const el = this.getWidgetById(widgetId);
          if (!(el instanceof HTMLElement)) {
            const current = this.alarmRingTickersById[widgetId];
            if (current) window.clearInterval(current);
            delete this.alarmRingTickersById[widgetId];
            this.stopRepeatingAlarmTone(toneKey);
            return;
          }
          const currentSettings = this.getWidgetSettings(widgetId, 'alarm');
          if (currentSettings.ringing !== true) return;

          const startedAt = Number(currentSettings.ringStartedAt) || 0;
          if (startedAt > 0 && (Date.now() - startedAt) >= (5 * 60 * 1000)) {
            this.stopRepeatingAlarmTone(toneKey);
            this.setWidgetSettings(widgetId, { ringing: false, ringStartedAt: 0 }, 'alarm');
            return;
          }

          const elapsedMs = startedAt > 0 ? Math.max(0, Date.now() - startedAt) : 0;
          this.startRepeatingAlarmTone(toneKey, {
            frequency: 880,
            beepMs: 170,
            gapMs: 90,
            volume: 0.38,
            type: 'triangle',
            durationMs: Math.max(1000, (5 * 60 * 1000) - elapsedMs),
          });
          if (typeof navigator.vibrate === 'function') navigator.vibrate([170, 90, 170, 90, 250]);
        };
        ringOnce();
        this.alarmRingTickersById[widgetId] = window.setInterval(ringOnce, 2400);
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

          this.setWidgetSettings(widgetId, {
            ringing: true,
            ringStartedAt: Date.now(),
            lastFiredKey: fireKey,
          }, 'alarm');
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

      const timeControls = Array.from(widgetEl.querySelectorAll('.one-button-alarm-time-select'));
      const enableInput = widgetEl.querySelector('.one-button-alarm-enable-input');
      const testBtn = widgetEl.querySelector('.one-button-alarm-test-btn');
      const stopBtn = widgetEl.querySelector('.one-button-alarm-stop-btn');

      timeControls.forEach((timeControl) => {
        if (!(timeControl instanceof HTMLSelectElement)) return;
        timeControl.addEventListener('change', (event) => {
          event.preventDefault();
          event.stopPropagation();
          if (this.isEditMode) return;
          const next = this.readAlarmTimePicker(widgetEl);
          if (!next) return;
          this.setWidgetSettings(widgetId, { time: next, ringing: false, ringStartedAt: 0 }, 'alarm');
        });
      });

      if (enableInput instanceof HTMLInputElement) {
        enableInput.addEventListener('change', (event) => {
          event.preventDefault();
          event.stopPropagation();
          if (this.isEditMode) return;
          const enabled = enableInput.checked === true;
          if (enabled) this.unlockAlarmAudio();
          this.setWidgetSettings(widgetId, { enabled, ringing: false, ringStartedAt: 0 }, 'alarm');
        });
      }

      if (testBtn instanceof HTMLButtonElement) {
        testBtn.addEventListener('click', (event) => {
          event.preventDefault();
          event.stopPropagation();
          if (this.isEditMode) return;
          this.unlockAlarmAudio();
          this.playBeepSequence({ count: 4, frequency: 880, beepMs: 160, gapMs: 90, volume: 0.34, type: 'triangle' });
        });
      }

      if (stopBtn instanceof HTMLButtonElement) {
        stopBtn.addEventListener('click', (event) => {
          event.preventDefault();
          event.stopPropagation();
          if (this.isEditMode) return;
          this.setWidgetSettings(widgetId, { ringing: false, ringStartedAt: 0 }, 'alarm');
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

      if (!alarmWidgetEl.querySelector('.one-button-alarm-time-picker')) {
        alarmWidgetEl.innerHTML = this.buildAlarmWidgetMarkup();
        delete alarmWidgetEl.dataset.alarmBound;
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
        if (!widgetId || widgetId === ONE_BUTTON_CALENDAR_WIDGET_ID) return;
        const contentEl = widgetEl.querySelector('.calendar-content, #calendar-content');
        if (contentEl instanceof HTMLElement) {
          contentEl.innerHTML = markup;
        }
      });
    },

    ensureCalendarWidget(widgetId = ONE_BUTTON_CALENDAR_WIDGET_ID) {
      const appsSection = document.getElementById('apps');
      if (!appsSection) return null;

      const isPrimary = widgetId === ONE_BUTTON_CALENDAR_WIDGET_ID;
      let calendarWidgetEl = this.getWidgetById(widgetId);
      if (!calendarWidgetEl && isPrimary) {
        calendarWidgetEl = document.getElementById('calendar-widget');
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
          document.querySelectorAll('#apps .one-button-ai-widget.fullscreen, #apps .one-button-calendar-widget.fullscreen, #apps .server-process-fullscreen.fullscreen').forEach((otherWidget) => {
            if (otherWidget === calendarWidgetEl) return;
            otherWidget.classList.remove('fullscreen');
            const otherIcon = otherWidget.querySelector('.one-button-ai-fullscreen-btn i, .server-process-fullscreen-btn i');
            otherIcon?.classList.remove('uil-compress-arrows');
            otherIcon?.classList.add('uil-expand-arrows-alt');
            this.syncServerProcessFullscreenButton(otherWidget);
            if (otherWidget.classList.contains('server-process-fullscreen')) {
              const bodyEl = otherWidget.querySelector('.server-content-body');
              if (bodyEl instanceof HTMLElement) delete bodyEl.dataset.signature;
              this.renderServerContentWidget(otherWidget);
            }
          });
          calendarWidgetEl.classList.toggle('fullscreen', willEnable);
          if (!willEnable && calendarWidgetEl.dataset.launcherOverlay === 'true') {
            calendarWidgetEl.classList.add('launcher-collapsed');
          }
          const icon = calendarFullscreenBtn.querySelector('i');
          icon?.classList.toggle('uil-compress-arrows', willEnable);
          icon?.classList.toggle('uil-expand-arrows-alt', !willEnable);
          document.body.classList.toggle('ai-chat-fullscreen', !!document.querySelector('#apps .one-button-ai-widget.fullscreen, #apps .one-button-calendar-widget.fullscreen, #apps .server-process-fullscreen.fullscreen'));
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

    getServerMetricMeta(widgetType) {
      const metaByType = {
        cpu: { label: 'CPU', icon: 'uil-processor' },
        gpu: { label: 'GPU', icon: 'uil-desktop', customIcon: 'gpu-card' },
        ram: { label: 'Memory', icon: 'uil-server-alt' },
        network: { label: 'Network', icon: 'uil-exchange' },
        storage: { label: 'Storage', icon: 'uil-hdd' },
        power: { label: 'Wattage', icon: 'uil-bolt-alt' },
        vram: { label: 'GPU Memory', gaugeLabel: 'VRAM', icon: 'uil-database-alt' },
        'cpu-temp': { label: 'CPU Temperature', icon: 'uil-temperature-half' },
        'core-temp': { label: 'Core Temperature', icon: 'uil-processor' },
        'gpu-temp': { label: 'GPU Temperature', icon: 'uil-desktop', customIcon: 'gpu-card' },
        'nvme-temp': { label: 'NVMe Temperature', icon: 'uil-hdd' },
      };
      return metaByType[widgetType] || null;
    },

    getServerContentMeta(widgetType) {
      const metaByType = {
        'fileflows-queue': {
          label: 'FileFlows Queue',
          kicker: 'Video optimisation',
          icon: 'uil-film',
          url: 'https://fileflow.plexpoint.uk',
        },
        'plex-recent': {
          label: 'Recently Added',
          kicker: 'Plex library',
          icon: 'uil-play-circle',
          url: 'https://plex.plexpoint.uk/web',
        },
        'overseerr-requests': {
          label: 'Media Requests',
          kicker: 'Overseerr',
          icon: 'uil-ticket',
          url: 'https://request.plexpoint.uk',
        },
        'top-processes': {
          label: 'Top Processes',
          kicker: 'Live containers',
          icon: 'uil-chart-bar',
          url: 'http://192.168.0.151:19999',
        },
      };
      return metaByType[widgetType] || null;
    },

    getServerContentItemLimit(widgetType) {
      if (widgetType === 'plex-recent' || widgetType === 'overseerr-requests') return 50;
      if (widgetType === 'top-processes') return 30;
      return 8;
    },

    getRequestFilterChoices() {
      return [
        { id: 'all', label: 'All' },
        { id: 'pending', label: 'Pending' },
        { id: 'approved', label: 'Approved' },
        { id: 'completed', label: 'Completed' },
        { id: 'processing', label: 'Processing' },
        { id: 'failed', label: 'Failed' },
        { id: 'available', label: 'Available' },
        { id: 'unavailable', label: 'Unavailable' },
        { id: 'deleted', label: 'Deleted' },
      ];
    },

    requestMatchesFilter(item, filter) {
      const selected = String(filter || 'all').trim().toLowerCase();
      if (selected === 'all') return true;

      const requestStatus = Number(item?.requestStatus);
      const mediaStatus = Number(item?.mediaStatus);
      if (Number.isFinite(requestStatus) && Number.isFinite(mediaStatus)) {
        const unavailableMediaStatuses = [1, 2, 3, 4];
        if (selected === 'pending') return requestStatus === 1;
        if (selected === 'approved') return requestStatus === 2;
        if (selected === 'completed') return requestStatus === 5;
        if (selected === 'processing') return requestStatus === 2 && unavailableMediaStatuses.includes(mediaStatus);
        if (selected === 'failed') return requestStatus === 4;
        if (selected === 'available') return requestStatus === 5 && mediaStatus === 5;
        if (selected === 'unavailable') return [1, 2].includes(requestStatus) && unavailableMediaStatuses.includes(mediaStatus);
        if (selected === 'deleted') return requestStatus === 5 && mediaStatus === 6;
      }

      const tone = String(item?.tone || '').trim().toLowerCase();
      const status = String(item?.status || '').trim().toLowerCase();
      if (selected === 'pending') return tone === 'pending';
      if (selected === 'approved') return ['approved', 'processing', 'partial', 'available'].includes(tone);
      if (selected === 'completed') return tone === 'partial' || tone === 'available' || status.includes('complete');
      if (selected === 'processing') return tone === 'processing';
      if (selected === 'failed') return tone === 'failed' || status.includes('fail');
      if (selected === 'available') return tone === 'available';
      if (selected === 'unavailable') return ['pending', 'approved', 'processing', 'partial'].includes(tone) || status.includes('unavailable');
      if (selected === 'deleted') return tone === 'deleted' || status.includes('deleted');
      return true;
    },

    buildServerContentWidgetMarkup(widgetType) {
      const meta = this.getServerContentMeta(widgetType);
      if (!meta) return '';
      const requestFilterOptions = widgetType === 'overseerr-requests'
        ? this.getRequestFilterChoices().map((filter) => `<option value="${filter.id}">${filter.label}</option>`).join('')
        : '';
      const summaryMarkup = widgetType === 'overseerr-requests'
        ? `
          <div class="server-content-summary-row">
            <p class="server-content-summary" aria-live="polite">Connecting...</p>
            <label class="server-request-filter-select">
              <span class="sr-only">Filter media requests</span>
              <select data-request-filter aria-label="Filter media requests">${requestFilterOptions}</select>
              <i class="uil uil-angle-down" aria-hidden="true"></i>
            </label>
          </div>
        `
        : '<p class="server-content-summary" aria-live="polite">Connecting...</p>';
      const headerAction = widgetType === 'top-processes'
        ? `
            <button type="button" class="server-content-open server-process-fullscreen-btn" title="Open full screen" aria-label="Open Top Processes full screen" aria-pressed="false">
              <i class="uil uil-expand-arrows-alt" aria-hidden="true"></i>
            </button>
          `
        : `
            <a class="server-content-open" href="${meta.url}" target="_blank" rel="noopener noreferrer" aria-label="Open ${meta.label}">
              <i class="uil uil-external-link-alt" aria-hidden="true"></i>
            </a>
          `;
      return `
        <div class="server-content-shell">
          <div class="server-content-heading">
            <span class="server-content-icon" aria-hidden="true"><i class="uil ${meta.icon}"></i></span>
            <div class="server-content-heading-copy">
              <strong class="server-content-title">${meta.label}</strong>
              <span class="server-content-kicker">${meta.kicker}</span>
            </div>
            ${headerAction}
          </div>
          ${summaryMarkup}
          <div class="server-content-body" aria-live="polite">
            <div class="server-content-empty">Connecting to the server...</div>
          </div>
        </div>
      `;
    },

    getSafeServerContentUrl(value) {
      const raw = String(value || '').trim();
      if (!raw) return '';
      try {
        const parsed = new URL(raw, window.location.origin);
        return ['http:', 'https:'].includes(parsed.protocol) ? parsed.href : '';
      } catch {
        return '';
      }
    },

    formatServerContentTime(value) {
      const timestamp = new Date(value).getTime();
      if (!Number.isFinite(timestamp)) return '';
      const minutes = Math.max(0, Math.round((Date.now() - timestamp) / 60000));
      if (minutes < 1) return 'Just now';
      if (minutes < 60) return `${minutes} min ago`;
      const hours = Math.round(minutes / 60);
      if (hours < 24) return `${hours} hr ago`;
      const days = Math.round(hours / 24);
      if (days < 8) return `${days} day${days === 1 ? '' : 's'} ago`;
      return new Date(timestamp).toLocaleDateString(undefined, { day: 'numeric', month: 'short' });
    },

    formatServerRate(value, unit) {
      if (value == null || !Number.isFinite(Number(value))) return '—';
      return `${ServerMetricsManager.formatNumber(Number(value), Number(value) >= 10 ? 1 : 2)} ${unit}`;
    },

    getServerProcessSort(settings = {}) {
      const allowedKeys = new Set(['name', 'cpu', 'ram', 'gpu', 'network', 'disk']);
      const key = allowedKeys.has(String(settings.processSortKey || '').toLowerCase())
        ? String(settings.processSortKey).toLowerCase()
        : 'cpu';
      const direction = ['asc', 'desc'].includes(String(settings.processSortDirection || '').toLowerCase())
        ? String(settings.processSortDirection).toLowerCase()
        : (key === 'name' ? 'asc' : 'desc');
      return { key, direction };
    },

    getServerProcessSortValue(item, key) {
      if (key === 'name') return String(item?.name || '').trim().toLocaleLowerCase();
      const values = {
        cpu: item?.cpu,
        ram: item?.ramMb,
        gpu: item?.gpuPercent,
      };
      if (Object.prototype.hasOwnProperty.call(values, key)) {
        const value = Number(values[key]);
        return Number.isFinite(value) ? value : Number.NaN;
      }
      if (key === 'network') {
        const parts = [item?.networkDownMbps, item?.networkUpMbps]
          .map(Number)
          .filter(Number.isFinite);
        return parts.length > 0 ? parts.reduce((total, value) => total + Math.max(0, value), 0) : Number.NaN;
      }
      if (key === 'disk') {
        const parts = [item?.diskReadMbps, item?.diskWriteMbps]
          .map(Number)
          .filter(Number.isFinite);
        return parts.length > 0 ? parts.reduce((total, value) => total + Math.max(0, value), 0) : Number.NaN;
      }
      return Number.NaN;
    },

    sortServerProcesses(processes, key, direction) {
      const multiplier = direction === 'asc' ? 1 : -1;
      return (Array.isArray(processes) ? processes : []).slice().sort((left, right) => {
        const leftValue = this.getServerProcessSortValue(left, key);
        const rightValue = this.getServerProcessSortValue(right, key);
        if (key === 'name') {
          const comparison = String(leftValue).localeCompare(String(rightValue), undefined, { sensitivity: 'base', numeric: true });
          return comparison !== 0 ? comparison * multiplier : 0;
        }
        const leftValid = Number.isFinite(leftValue);
        const rightValid = Number.isFinite(rightValue);
        if (leftValid !== rightValid) return leftValid ? -1 : 1;
        if (leftValid && rightValid && leftValue !== rightValue) return (leftValue - rightValue) * multiplier;
        return String(left?.name || '').localeCompare(String(right?.name || ''), undefined, { sensitivity: 'base', numeric: true });
      });
    },

    buildServerProcessSortButton(key, label, activeKey, direction) {
      const isActive = key === activeKey;
      const nextDirection = isActive
        ? (direction === 'desc' ? 'ascending' : 'descending')
        : (key === 'name' ? 'ascending' : 'descending');
      const currentDirection = key === 'name'
        ? (direction === 'desc' ? 'Z to A' : 'A to Z')
        : (direction === 'desc' ? 'highest first' : 'lowest first');
      const ariaLabel = isActive
        ? `${label}, sorted ${currentDirection}. Activate to sort ${nextDirection}.`
        : `Sort processes by ${label} ${nextDirection}.`;
      const iconClass = isActive
        ? (direction === 'desc' ? 'uil-angle-down' : 'uil-angle-up')
        : 'uil-sort';
      return `
        <button type="button" class="server-process-sort" data-process-sort="${key}" data-active="${isActive ? 'true' : 'false'}" aria-pressed="${isActive ? 'true' : 'false'}" aria-label="${this.escapeAiHtml(ariaLabel)}" title="${this.escapeAiHtml(ariaLabel)}">
          <span>${this.escapeAiHtml(label)}</span><i class="uil ${iconClass}" aria-hidden="true"></i>
        </button>
      `;
    },

    async handleMediaRequestAction(button) {
      if (!(button instanceof HTMLButtonElement)) return;
      const requestId = String(button.dataset.requestId || '').trim();
      const action = String(button.dataset.requestAction || '').trim().toLowerCase();
      if (!/^\d+$/.test(requestId) || !['approve', 'decline'].includes(action)) return;
      const title = String(button.dataset.requestTitle || 'this request');
      if (!window.confirm(`${action === 'approve' ? 'Approve' : 'Decline'} ${title}?`)) return;
      const row = button.closest('.server-request-row');
      const buttons = Array.from(row?.querySelectorAll('[data-request-action]') || [])
        .filter((item) => item instanceof HTMLButtonElement);
      buttons.forEach((item) => { item.disabled = true; });
      if (row instanceof HTMLElement) row.classList.add('is-working');
      try {
        const response = await fetch(`/api/media-request/${encodeURIComponent(requestId)}/${action}`, {
          method: 'POST',
          headers: { accept: 'application/json' },
        });
        if (!response.ok) throw new Error(`Request service returned ${response.status}`);
        if (row instanceof HTMLElement) row.classList.add('is-complete');
        await ServerMetricsManager.refresh();
      } catch (error) {
        console.warn('Unable to update the media request.', error);
        window.alert('That request could not be updated. Please try again.');
        buttons.forEach((item) => { item.disabled = false; });
        if (row instanceof HTMLElement) row.classList.remove('is-working');
      }
    },

    buildServerContentArtwork(item, fallbackIcon = 'uil-film') {
      const poster = this.getSafeServerContentUrl(item?.poster);
      const title = this.escapeAiHtml(item?.title || 'Media artwork');
      return `
        <span class="server-content-artwork ${poster ? 'has-image' : ''}" aria-hidden="true">
          ${poster ? `<img src="${this.escapeAiHtml(poster)}" alt="" loading="lazy">` : ''}
          <i class="uil ${fallbackIcon}"></i>
          <span>${this.escapeAiHtml(String(item?.title || '?').trim().slice(0, 1).toUpperCase() || '?')}</span>
        </span>
        <span class="sr-only">${title}</span>
      `;
    },

    renderServerContentWidget(widgetEl) {
      if (!(widgetEl instanceof HTMLElement)) return;
      const type = String(widgetEl.dataset.widgetType || '');
      const meta = this.getServerContentMeta(type);
      if (!meta) return;
      const widgetId = String(widgetEl.dataset.id || '');
      const settings = this.getWidgetSettings(widgetId, type);
      const itemLimit = this.getServerContentItemLimit(type);
      const configuredItemCount = Math.max(1, Math.min(itemLimit, Math.round(Number(settings.itemCount) || 4)));
      const itemCount = type === 'top-processes' && widgetEl.classList.contains('fullscreen')
        ? itemLimit
        : configuredItemCount;
      const data = ServerMetricsManager.latest;
      const bodyEl = widgetEl.querySelector('.server-content-body');
      const summaryEl = widgetEl.querySelector('.server-content-summary');
      if (!(bodyEl instanceof HTMLElement) || !(summaryEl instanceof HTMLElement)) return;

      const requestFilterSelect = widgetEl.querySelector('[data-request-filter]');
      if (requestFilterSelect instanceof HTMLSelectElement) {
        const filterChoices = this.getRequestFilterChoices();
        const allowedFilters = new Set(filterChoices.map((filter) => filter.id));
        const selectedFilter = allowedFilters.has(String(settings.requestFilter || '').toLowerCase())
          ? String(settings.requestFilter).toLowerCase()
          : 'all';
        requestFilterSelect.value = selectedFilter;
        if (requestFilterSelect.dataset.filterBound !== 'true') {
          requestFilterSelect.addEventListener('change', () => {
            this.setWidgetSettings(widgetId, { requestFilter: requestFilterSelect.value || 'all' }, type);
          });
          requestFilterSelect.dataset.filterBound = 'true';
        }
      }

      if (!data) {
        summaryEl.textContent = ServerMetricsManager.failed ? 'Server unavailable' : 'Connecting...';
        if (bodyEl.dataset.signature !== 'waiting') {
          bodyEl.dataset.signature = 'waiting';
          bodyEl.innerHTML = `<div class="server-content-empty">${ServerMetricsManager.failed ? 'Unable to load this feed.' : 'Connecting to the server...'}</div>`;
        }
        return;
      }

      let items = [];
      let markup = '';
      let summary = '';
      if (type === 'fileflows-queue') {
        items = Array.isArray(data.fileflows?.files) ? data.fileflows.files.slice(0, itemCount) : [];
        const active = Number(data.fileflows?.active) || 0;
        const queued = Number(data.fileflows?.queued) || 0;
        summary = `${active.toLocaleString()} active - ${queued.toLocaleString()} waiting`;
        markup = items.map((item) => {
          const title = this.escapeAiHtml(item?.title || item?.name || 'Untitled video');
          const library = this.escapeAiHtml(item?.library || 'Media library');
          const size = Number(item?.sizeGb);
          const progress = Number.isFinite(Number(item?.progress)) ? Math.max(0, Math.min(100, Number(item.progress))) : null;
          const progressLabel = progress == null ? 'Calculating…' : `${ServerMetricsManager.formatNumber(progress, 1)}%`;
          const detail = `${library}${Number.isFinite(size) && size > 0 ? ` - ${size.toFixed(size >= 10 ? 0 : 1)} GB` : ''}`;
          return `
            <div class="server-content-row server-queue-row">
              ${this.buildServerContentArtwork(item)}
              <span class="server-content-row-copy">
                <strong>${title}</strong>
                <small>${detail}</small>
                <span class="server-queue-progress-line">
                  <span class="server-queue-progress" role="progressbar" aria-label="${this.escapeAiHtml(title)} progress" aria-valuemin="0" aria-valuemax="100" ${progress == null ? '' : `aria-valuenow="${progress.toFixed(1)}"`}>
                    <span style="width:${progress == null ? 0 : progress.toFixed(1)}%"></span>
                  </span>
                  <strong>${this.escapeAiHtml(progressLabel)}</strong>
                </span>
              </span>
            </div>
          `;
        }).join('');
      } else if (type === 'plex-recent') {
        const mediaType = ['movies', 'shows', 'both'].includes(String(settings.plexMediaType || ''))
          ? String(settings.plexMediaType)
          : 'both';
        const recent = Array.isArray(data.plex?.recentlyAdded) ? data.plex.recentlyAdded : [];
        items = recent.filter((item) => (
          mediaType === 'both'
          || (mediaType === 'movies' && item?.type === 'movie')
          || (mediaType === 'shows' && item?.type === 'episode')
        )).slice(0, itemCount);
        const mediaLabel = mediaType === 'movies' ? 'movies' : (mediaType === 'shows' ? 'episodes' : 'additions');
        summary = data.plex?.available ? `${items.length} newest ${mediaLabel}` : 'Plex is unavailable';
        markup = `<div class="server-media-grid">${items.map((item) => {
          const url = this.getSafeServerContentUrl(item?.url) || meta.url;
          return `
            <a class="server-media-card" href="${this.escapeAiHtml(url)}" target="_blank" rel="noopener noreferrer">
              ${this.buildServerContentArtwork(item, 'uil-play-circle')}
              <span class="server-media-card-copy">
                <strong>${this.escapeAiHtml(item?.title || 'Untitled')}</strong>
                <small>${this.escapeAiHtml(item?.subtitle || this.formatServerContentTime(item?.addedAt))}</small>
              </span>
            </a>
          `;
        }).join('')}</div>`;
      } else if (type === 'overseerr-requests') {
        const filterChoices = this.getRequestFilterChoices();
        const allowedFilters = new Set(filterChoices.map((filter) => filter.id));
        const requestFilter = allowedFilters.has(String(settings.requestFilter || '').toLowerCase())
          ? String(settings.requestFilter).toLowerCase()
          : 'all';
        const requests = Array.isArray(data.overseerr?.requests) ? data.overseerr.requests : [];
        items = requests.filter((item) => this.requestMatchesFilter(item, requestFilter));
        const total = Number(data.overseerr?.total) || items.length;
        const filterLabel = filterChoices.find((filter) => filter.id === requestFilter)?.label || 'All';
        summary = data.overseerr?.available
          ? `${items.length.toLocaleString()} shown · ${filterLabel} · ${total.toLocaleString()} total requests`
          : 'Overseerr is unavailable';
        const requestRows = items.map((item) => {
          const url = this.getSafeServerContentUrl(item?.url) || meta.url;
          const tone = ['pending', 'declined', 'failed', 'deleted', 'available', 'partial', 'processing', 'approved'].includes(String(item?.tone || '')) ? item.tone : 'approved';
          const showActions = settings.showRequestActions !== false && tone === 'pending';
          const title = this.escapeAiHtml(item?.title || 'Untitled request');
          return `
            <div class="server-content-row server-request-row">
              <a class="server-request-link" href="${this.escapeAiHtml(url)}" target="_blank" rel="noopener noreferrer" aria-label="Open ${title}">
                ${this.buildServerContentArtwork(item)}
              </a>
              <span class="server-content-row-copy">
                <a href="${this.escapeAiHtml(url)}" target="_blank" rel="noopener noreferrer"><strong>${title}</strong></a>
                <small>${this.escapeAiHtml(`Requested by ${item?.requestedBy || 'Plex user'}`)}</small>
                ${showActions ? `
                <span class="server-request-actions">
                  <button type="button" class="server-request-action is-approve" data-request-action="approve" data-request-id="${this.escapeAiHtml(item?.id)}" data-request-title="${title}">Approve</button>
                  <button type="button" class="server-request-action is-decline" data-request-action="decline" data-request-id="${this.escapeAiHtml(item?.id)}" data-request-title="${title}">Decline</button>
                </span>
                ` : ''}
              </span>
              <span class="server-request-meta">
                <span class="server-request-status is-${tone}">${this.escapeAiHtml(item?.status || 'Approved')}</span>
                <small>${this.escapeAiHtml(this.formatServerContentTime(item?.createdAt))}</small>
              </span>
            </div>
          `;
        }).join('');
        markup = `
          <div class="server-request-list">
            ${requestRows || `<div class="server-content-empty">No ${this.escapeAiHtml(filterLabel.toLowerCase())} requests to show.</div>`}
          </div>
        `;
      } else if (type === 'top-processes') {
        const processSort = this.getServerProcessSort(settings);
        const sortLabels = { name: 'program', cpu: 'CPU', ram: 'RAM', gpu: 'GPU', network: 'network', disk: 'disk' };
        const sortedProcesses = this.sortServerProcesses(data.processes, processSort.key, processSort.direction);
        items = sortedProcesses.slice(0, itemCount);
        const orderLabel = processSort.key === 'name'
          ? (processSort.direction === 'desc' ? 'Z to A' : 'A to Z')
          : (processSort.direction === 'desc' ? 'highest first' : 'lowest first');
        summary = items.length > 0
          ? `${items.length} live programs · ${sortLabels[processSort.key]} ${orderLabel}`
          : 'No active programs found';
        const processRows = items.map((item) => {
          const url = this.getSafeServerContentUrl(item?.url);
          const tagName = url ? 'a' : 'div';
          const linkAttrs = url ? ` href="${this.escapeAiHtml(url)}" target="_blank" rel="noopener noreferrer"` : '';
          const icon = this.getSafeServerContentUrl(item?.icon);
          const gpu = item?.gpuPercent != null && Number.isFinite(Number(item.gpuPercent))
            ? `${ServerMetricsManager.formatNumber(item.gpuPercent, 1)}%`
            : '—';
          const networkDown = this.formatServerRate(item?.networkDownMbps, 'Mb/s');
          const networkUp = this.formatServerRate(item?.networkUpMbps, 'Mb/s');
          const diskRead = this.formatServerRate(item?.diskReadMbps, 'MB/s');
          const diskWrite = this.formatServerRate(item?.diskWriteMbps, 'MB/s');
          return `
            <${tagName} class="server-process-row"${linkAttrs}>
              <span class="server-process-name">
                <span class="server-process-icon" aria-hidden="true">
                  ${icon ? `<img src="${this.escapeAiHtml(icon)}" alt="" loading="lazy">` : `<i class="uil uil-cube"></i>`}
                </span>
                <span class="server-content-row-copy">
                  <strong>${this.escapeAiHtml(item?.name || 'Process')}</strong>
                  <small>${this.escapeAiHtml(item?.category || 'Server')}</small>
                </span>
              </span>
              <strong class="server-process-value">${this.escapeAiHtml(ServerMetricsManager.formatNumber(item?.cpu, 1))}%</strong>
              <span class="server-process-value">${this.escapeAiHtml(ServerMetricsManager.formatMemory(item?.ramMb))}</span>
              <span class="server-process-value">${this.escapeAiHtml(gpu)}</span>
              <span class="server-process-value server-process-pair" title="Download / Upload"><span>↓ ${this.escapeAiHtml(networkDown)}</span><span>↑ ${this.escapeAiHtml(networkUp)}</span></span>
              <span class="server-process-value server-process-pair" title="Read / Write"><span>R ${this.escapeAiHtml(diskRead)}</span><span>W ${this.escapeAiHtml(diskWrite)}</span></span>
            </${tagName}>
          `;
        }).join('');
        markup = `
          <div class="server-process-table">
            <div class="server-process-head" role="row">
              ${this.buildServerProcessSortButton('name', 'Program', processSort.key, processSort.direction)}
              ${this.buildServerProcessSortButton('cpu', 'CPU', processSort.key, processSort.direction)}
              ${this.buildServerProcessSortButton('ram', 'RAM', processSort.key, processSort.direction)}
              ${this.buildServerProcessSortButton('gpu', 'GPU', processSort.key, processSort.direction)}
              ${this.buildServerProcessSortButton('network', 'Network', processSort.key, processSort.direction)}
              ${this.buildServerProcessSortButton('disk', 'Disk', processSort.key, processSort.direction)}
            </div>
            ${processRows}
          </div>
        `;
      }

      summaryEl.textContent = summary;
      const signature = JSON.stringify({
        type,
        itemCount,
        requestFilter: settings.requestFilter,
        processSortKey: settings.processSortKey,
        processSortDirection: settings.processSortDirection,
        fullscreen: widgetEl.classList.contains('fullscreen'),
        items,
      });
      if (bodyEl.dataset.signature === signature) return;
      bodyEl.dataset.signature = signature;
      bodyEl.innerHTML = type === 'overseerr-requests' || items.length > 0
        ? markup
        : '<div class="server-content-empty">Nothing to show right now.</div>';
      bodyEl.querySelectorAll('img').forEach((image) => {
        image.addEventListener('error', () => image.classList.add('is-broken'), { once: true });
      });
      bodyEl.querySelectorAll('[data-request-action]').forEach((button) => {
        button.addEventListener('click', (event) => {
          event.preventDefault();
          event.stopPropagation();
          this.handleMediaRequestAction(button);
        });
      });
    },

    syncServerProcessFullscreenButton(widgetEl) {
      if (!(widgetEl instanceof HTMLElement)) return;
      const button = widgetEl.querySelector('.server-process-fullscreen-btn');
      if (!(button instanceof HTMLButtonElement)) return;
      const isFullscreen = widgetEl.classList.contains('fullscreen');
      button.setAttribute('aria-pressed', isFullscreen ? 'true' : 'false');
      button.setAttribute('aria-label', isFullscreen ? 'Close Top Processes full screen' : 'Open Top Processes full screen');
      button.setAttribute('title', isFullscreen ? 'Close full screen' : 'Open full screen');
      const icon = button.querySelector('i');
      icon?.classList.toggle('uil-compress-arrows', isFullscreen);
      icon?.classList.toggle('uil-expand-arrows-alt', !isFullscreen);
    },

    bindServerContentWidgetEvents(widgetEl) {
      if (!(widgetEl instanceof HTMLElement) || widgetEl.dataset.serverContentBound === 'true') return;
      const widgetType = String(widgetEl.dataset.widgetType || '');
      const fullscreenButton = widgetEl.querySelector('.server-process-fullscreen-btn');
      if (widgetType === 'top-processes' && fullscreenButton instanceof HTMLButtonElement) {
        fullscreenButton.addEventListener('click', (event) => {
          event.preventDefault();
          event.stopPropagation();
          const willEnable = !widgetEl.classList.contains('fullscreen');

          document.querySelectorAll('#apps .one-button-ai-widget.fullscreen, #apps .one-button-calendar-widget.fullscreen, #apps .server-process-fullscreen.fullscreen').forEach((otherWidget) => {
            if (!(otherWidget instanceof HTMLElement) || otherWidget === widgetEl) return;
            otherWidget.classList.remove('fullscreen');
            const otherIcon = otherWidget.querySelector('.one-button-ai-fullscreen-btn i, .calendar-fullscreen-btn i, .server-process-fullscreen-btn i');
            otherIcon?.classList.remove('uil-compress-arrows');
            otherIcon?.classList.add('uil-expand-arrows-alt');
            const otherProcessButton = otherWidget.querySelector('.server-process-fullscreen-btn');
            if (otherProcessButton instanceof HTMLButtonElement) otherProcessButton.setAttribute('aria-pressed', 'false');
          });

          widgetEl.classList.toggle('fullscreen', willEnable);
          this.syncServerProcessFullscreenButton(widgetEl);
          document.body.classList.toggle('ai-chat-fullscreen', !!document.querySelector('#apps .one-button-ai-widget.fullscreen, #apps .one-button-calendar-widget.fullscreen, #apps .server-process-fullscreen.fullscreen'));
          const bodyEl = widgetEl.querySelector('.server-content-body');
          if (bodyEl instanceof HTMLElement) delete bodyEl.dataset.signature;
          this.renderServerContentWidget(widgetEl);
        });
      }

      if (widgetType === 'top-processes') {
        widgetEl.addEventListener('click', (event) => {
          const sortButton = event.target instanceof Element
            ? event.target.closest('[data-process-sort]')
            : null;
          if (!(sortButton instanceof HTMLButtonElement)) return;
          event.preventDefault();
          event.stopPropagation();

          const sortKey = String(sortButton.dataset.processSort || '').toLowerCase();
          if (!['name', 'cpu', 'ram', 'gpu', 'network', 'disk'].includes(sortKey)) return;
          const widgetId = String(widgetEl.dataset.id || '');
          if (!widgetId) return;
          const settings = this.getWidgetSettings(widgetId, widgetType);
          const currentSort = this.getServerProcessSort(settings);
          const nextDirection = currentSort.key === sortKey
            ? (currentSort.direction === 'desc' ? 'asc' : 'desc')
            : (sortKey === 'name' ? 'asc' : 'desc');
          this.setWidgetSettings(widgetId, {
            processSortKey: sortKey,
            processSortDirection: nextDirection,
          }, widgetType);
        });
      }

      if (!this.serverContentFullscreenEscapeBound) {
        window.addEventListener('keydown', (event) => {
          if (event.key !== 'Escape') return;
          const processWidget = document.querySelector('#apps .server-process-fullscreen.fullscreen');
          if (!(processWidget instanceof HTMLElement)) return;
          processWidget.classList.remove('fullscreen');
          this.syncServerProcessFullscreenButton(processWidget);
          document.body.classList.toggle('ai-chat-fullscreen', !!document.querySelector('#apps .one-button-ai-widget.fullscreen, #apps .one-button-calendar-widget.fullscreen, #apps .server-process-fullscreen.fullscreen'));
          const bodyEl = processWidget.querySelector('.server-content-body');
          if (bodyEl instanceof HTMLElement) delete bodyEl.dataset.signature;
          this.renderServerContentWidget(processWidget);
        });
        this.serverContentFullscreenEscapeBound = true;
      }

      widgetEl.dataset.serverContentBound = 'true';
    },

    buildServerMetricWidgetMarkup(widgetType) {
      const meta = this.getServerMetricMeta(widgetType);
      if (!meta) return '';
      const iconMarkup = meta.customIcon === 'memory-module'
        ? '<span class="server-memory-glyph"><span></span></span>'
        : meta.customIcon === 'gpu-card'
          ? '<span class="server-gpu-glyph"><span class="server-gpu-fan"></span><span class="server-gpu-vents"></span></span>'
          : `<i class="uil ${meta.icon}"></i>`;
      return `
        <div class="server-metric-shell">
          <div class="server-metric-heading">
            <span class="server-metric-icon" aria-hidden="true">${iconMarkup}</span>
            <span class="server-metric-title">${meta.label}</span>
          </div>
          <div class="server-storage-list" aria-live="polite"></div>
          <div class="server-metric-visual">
            <div class="server-metric-reading" role="status" aria-live="polite">
              <strong class="server-metric-value">—</strong>
              <span class="server-metric-unit"></span>
            </div>
            <div class="server-network-pair" role="status" aria-live="polite">
              <div class="server-network-channel server-network-download">
                <span class="server-network-label">↓ Download</span>
                <span class="server-network-reading"><strong data-network-value="download">—</strong><small>Mb/s</small></span>
              </div>
              <div class="server-network-channel server-network-upload">
                <span class="server-network-label">↑ Upload</span>
                <span class="server-network-reading"><strong data-network-value="upload">—</strong><small>Mb/s</small></span>
              </div>
            </div>
            <div class="server-metric-graph" aria-hidden="true">
              <svg viewBox="0 0 180 62" preserveAspectRatio="none" focusable="false">
                <path class="server-metric-graph-fill"></path>
                <polyline class="server-metric-graph-line" fill="none" vector-effect="non-scaling-stroke"></polyline>
                <polyline class="server-metric-graph-line-secondary" fill="none" vector-effect="non-scaling-stroke"></polyline>
              </svg>
            </div>
            <div class="server-metric-gauge" role="meter" aria-valuemin="0" aria-valuemax="100">
              <svg viewBox="0 0 120 120" focusable="false" aria-hidden="true">
                <circle class="server-metric-gauge-track" cx="60" cy="60" r="42" pathLength="100"></circle>
                <circle class="server-metric-gauge-value" cx="60" cy="60" r="42" pathLength="100"></circle>
              </svg>
              <span class="server-metric-gauge-component">${meta.gaugeLabel || meta.label}</span>
              <span class="server-metric-gauge-temperature">—</span>
              <span class="server-metric-gauge-vram">—</span>
            </div>
          </div>
          <div class="server-metric-progress" role="meter" aria-valuemin="0" aria-valuemax="100">
            <span class="server-metric-progress-fill"></span>
          </div>
          <p class="server-metric-detail">Connecting…</p>
        </div>
      `;
    },

    ensureServerMetricWidget(widgetType, widgetId = '') {
      if (!ServerWidgetAccess.isUnlocked()) return null;
      if (!SERVER_WIDGET_TYPES.has(widgetType)) return null;
      const appsSection = document.getElementById('apps');
      if (!appsSection) return null;

      const resolvedId = widgetId || this.buildUtilityWidgetId(widgetType);
      if (!resolvedId) return null;
      let widgetEl = this.getWidgetById(resolvedId);
      if (!widgetEl) {
        widgetEl = document.createElement('div');
        widgetEl.className = 'widget one-button-widget one-button-server-widget';
        widgetEl.innerHTML = this.buildServerMetricWidgetMarkup(widgetType);
        appsSection.appendChild(widgetEl);
      } else if (widgetEl.parentElement !== appsSection) {
        appsSection.appendChild(widgetEl);
      }

      if (!widgetEl.querySelector('.server-metric-shell')) {
        widgetEl.innerHTML = this.buildServerMetricWidgetMarkup(widgetType);
      }
      widgetEl.classList.add('one-button-widget', 'one-button-server-widget');
      widgetEl.dataset.widgetType = widgetType;
      widgetEl.dataset.id = resolvedId;

      if (!widgetEl.querySelector('.single-resize-handle')) {
        widgetEl.appendChild(this.buildResizeHandle(`Resize ${widgetType} widget`));
      }
      if (!widgetEl.querySelector('.single-settings-handle')) {
        widgetEl.appendChild(this.buildSettingsHandle(`${this.getWidgetLabel(resolvedId, widgetType)} settings`));
      }

      ServerMetricsManager.start();
      ServerMetricsManager.renderWidget(widgetEl);
      return widgetEl;
    },

    ensureServerContentWidget(widgetType, widgetId = '') {
      if (!ServerWidgetAccess.isUnlocked()) return null;
      if (!SERVER_CONTENT_WIDGET_TYPES.has(widgetType)) return null;
      const appsSection = document.getElementById('apps');
      if (!appsSection) return null;

      const resolvedId = widgetId || this.buildUtilityWidgetId(widgetType);
      if (!resolvedId) return null;
      let widgetEl = this.getWidgetById(resolvedId);
      if (!widgetEl) {
        widgetEl = document.createElement('div');
        widgetEl.className = 'widget one-button-widget one-button-server-content-widget';
        widgetEl.innerHTML = this.buildServerContentWidgetMarkup(widgetType);
        appsSection.appendChild(widgetEl);
      } else if (widgetEl.parentElement !== appsSection) {
        appsSection.appendChild(widgetEl);
      }

      if (!widgetEl.querySelector('.server-content-shell') || (widgetType === 'top-processes' && !widgetEl.querySelector('.server-process-fullscreen-btn'))) {
        widgetEl.innerHTML = this.buildServerContentWidgetMarkup(widgetType);
      }
      widgetEl.classList.add('one-button-widget', 'one-button-server-content-widget');
      widgetEl.classList.toggle('server-process-fullscreen', widgetType === 'top-processes');
      widgetEl.dataset.widgetType = widgetType;
      widgetEl.dataset.id = resolvedId;

      if (!widgetEl.querySelector('.single-resize-handle')) {
        widgetEl.appendChild(this.buildResizeHandle(`Resize ${this.getServerContentMeta(widgetType)?.label || widgetType} widget`));
      }
      if (!widgetEl.querySelector('.single-settings-handle')) {
        widgetEl.appendChild(this.buildSettingsHandle(`${this.getWidgetLabel(resolvedId, widgetType)} settings`));
      }

      ServerMetricsManager.start();
      this.bindFullscreenClickAway();
      this.bindServerContentWidgetEvents(widgetEl);
      this.syncServerProcessFullscreenButton(widgetEl);
      this.renderServerContentWidget(widgetEl);
      return widgetEl;
    },

    seedServerWidgets() {
      if (!ServerWidgetAccess.isUnlocked()) return;
      if (localStorage.getItem(SERVER_WIDGET_SEED_KEY) === '1') return;
      [
        ['cpu', ONE_BUTTON_CPU_WIDGET_ID],
        ['gpu', ONE_BUTTON_GPU_WIDGET_ID],
        ['ram', ONE_BUTTON_RAM_WIDGET_ID],
        ['network', ONE_BUTTON_NETWORK_WIDGET_ID],
        ['storage', ONE_BUTTON_STORAGE_WIDGET_ID],
      ].forEach(([widgetType, widgetId]) => this.ensureServerMetricWidget(widgetType, widgetId));
      localStorage.setItem(SERVER_WIDGET_SEED_KEY, '1');
    },

    seedTemperatureWidgets() {
      if (!ServerWidgetAccess.isUnlocked()) return;
      if (localStorage.getItem(TEMPERATURE_WIDGET_SEED_KEY) === '1') return;
      [
        ['cpu-temp', ONE_BUTTON_CPU_TEMP_WIDGET_ID],
        ['core-temp', ONE_BUTTON_CORE_TEMP_WIDGET_ID],
        ['gpu-temp', ONE_BUTTON_GPU_TEMP_WIDGET_ID],
        ['nvme-temp', ONE_BUTTON_NVME_TEMP_WIDGET_ID],
      ].forEach(([widgetType, widgetId]) => this.ensureServerMetricWidget(widgetType, widgetId));
      localStorage.setItem(TEMPERATURE_WIDGET_SEED_KEY, '1');
    },

    seedPowerWidgets() {
      if (!ServerWidgetAccess.isUnlocked()) return;
      if (localStorage.getItem(POWER_WIDGET_SEED_KEY) === '1') return;
      [
        ['power', ONE_BUTTON_POWER_WIDGET_ID],
        ['vram', ONE_BUTTON_VRAM_WIDGET_ID],
      ].forEach(([widgetType, widgetId]) => this.ensureServerMetricWidget(widgetType, widgetId));
      localStorage.setItem(POWER_WIDGET_SEED_KEY, '1');
    },

    seedServerContentWidgets() {
      if (!ServerWidgetAccess.isUnlocked()) return;
      if (localStorage.getItem(SERVER_CONTENT_WIDGET_SEED_KEY) === '1') return;
      const widgets = [
        ['fileflows-queue', ONE_BUTTON_FILEFLOWS_WIDGET_ID],
        ['plex-recent', ONE_BUTTON_PLEX_RECENT_WIDGET_ID],
        ['overseerr-requests', ONE_BUTTON_OVERSEERR_WIDGET_ID],
        ['top-processes', ONE_BUTTON_PROCESSES_WIDGET_ID],
      ];
      const widgetIds = new Set(widgets.map(([, widgetId]) => widgetId));
      const isPlacementUpgrade = LEGACY_SERVER_CONTENT_WIDGET_SEED_KEYS.some((key) => localStorage.getItem(key) === '1');
      if (isPlacementUpgrade) widgets.forEach(([, widgetId]) => delete this.layoutById[widgetId]);
      widgets.forEach(([widgetType, widgetId]) => this.ensureServerContentWidget(widgetType, widgetId));

      const rect = this.getContainerRect();
      if (rect && widgets.some(([, widgetId]) => !this.layoutById[widgetId])) {
        const existingBottom = Object.entries(this.layoutById).reduce((bottom, [id, layout]) => {
          if (widgetIds.has(id)) return bottom;
          return Math.max(bottom, (Number(layout?.y) || 0) + this.unitsToPixels(layout?.h || 1));
        }, 0);
        const startY = Math.ceil((existingBottom + this.snapGapPx) / this.snapStridePx) * this.snapStridePx;
        const wideWidth = this.unitsToPixels(4);
        const compactWidth = this.unitsToPixels(3);
        const rowHeight = this.unitsToPixels(3);
        const twoColumnWidth = (wideWidth * 2) + this.snapGapPx;
        const useTwoColumns = rect.width >= twoColumnWidth;
        const startX = useTwoColumns
          ? Math.max(0, Math.floor(((rect.width - twoColumnWidth) / 2) / this.snapStridePx) * this.snapStridePx)
          : Math.max(0, Math.floor(((rect.width - wideWidth) / 2) / this.snapStridePx) * this.snapStridePx);
        const secondX = startX + wideWidth + this.snapGapPx;
        const secondRowY = startY + rowHeight + this.snapGapPx;
        const placements = useTwoColumns
          ? {
            [ONE_BUTTON_FILEFLOWS_WIDGET_ID]: { x: startX, y: startY, w: 4, h: 3 },
            [ONE_BUTTON_PLEX_RECENT_WIDGET_ID]: { x: secondX, y: startY, w: 4, h: 3 },
            [ONE_BUTTON_OVERSEERR_WIDGET_ID]: { x: startX, y: secondRowY, w: 4, h: 3 },
            [ONE_BUTTON_PROCESSES_WIDGET_ID]: { x: secondX, y: secondRowY, w: 3, h: 3 },
          }
          : {
            [ONE_BUTTON_FILEFLOWS_WIDGET_ID]: { x: startX, y: startY, w: 4, h: 3 },
            [ONE_BUTTON_PLEX_RECENT_WIDGET_ID]: { x: startX, y: secondRowY, w: 4, h: 3 },
            [ONE_BUTTON_OVERSEERR_WIDGET_ID]: { x: startX, y: secondRowY + rowHeight + this.snapGapPx, w: 4, h: 3 },
            [ONE_BUTTON_PROCESSES_WIDGET_ID]: { x: startX, y: secondRowY + ((rowHeight + this.snapGapPx) * 2), w: 3, h: 3 },
          };
        Object.entries(placements).forEach(([widgetId, layout]) => {
          if (!this.layoutById[widgetId]) this.layoutById[widgetId] = layout;
        });
        const requiredBottom = Math.max(...Object.values(placements).map((layout) => layout.y + this.unitsToPixels(layout.h))) + this.snapGapPx;
        const appsSection = document.getElementById('apps');
        if (appsSection instanceof HTMLElement) appsSection.style.minHeight = `${Math.ceil(requiredBottom)}px`;
        this.saveLayout();
      }
      localStorage.setItem(SERVER_CONTENT_WIDGET_SEED_KEY, '1');
    },

    clearRenderedPageWidgets() {
      this.hideAlignmentGuides();
      this.stopAllRepeatingAlarmTones();
      [
        'timerTickersById',
        'countdownTickersById',
        'countdownRingTickersById',
        'alarmTickersById',
        'alarmRingTickersById',
        'imageCarouselTickersById',
      ].forEach((mapName) => {
        const tickerMap = this[mapName] || {};
        Object.values(tickerMap).forEach((tickerId) => window.clearInterval(tickerId));
        this[mapName] = {};
      });
      document.querySelectorAll('#apps .one-button-widget[data-id]').forEach((widgetEl) => widgetEl.remove());
      document.body.classList.remove('ai-chat-fullscreen');
    },

    ensurePageNavigationWidget(direction) {
      const isPrevious = direction < 0;
      const widgetId = isPrevious ? ONE_BUTTON_PAGE_PREVIOUS_WIDGET_ID : ONE_BUTTON_PAGE_NEXT_WIDGET_ID;
      const widgetType = isPrevious ? 'page-previous' : 'page-next';
      const appsSection = document.getElementById('apps');
      if (!(appsSection instanceof HTMLElement)) return null;

      let widgetEl = this.getWidgetById(widgetId);
      if (!widgetEl) {
        widgetEl = document.createElement('section');
        widgetEl.className = 'widget one-button-widget one-button-page-navigation-widget';
        widgetEl.tabIndex = 0;
        widgetEl.innerHTML = `
          <span class="page-navigation-content">
            <i class="uil ${isPrevious ? 'uil-angle-left-b' : 'uil-angle-right-b'}" aria-hidden="true"></i>
            <span class="page-navigation-label"></span>
          </span>
        `;
        widgetEl.appendChild(this.buildResizeHandle(`Resize ${isPrevious ? 'previous' : 'next'} page arrow`));
        appsSection.appendChild(widgetEl);
      } else if (widgetEl.parentElement !== appsSection) {
        appsSection.appendChild(widgetEl);
      }

      widgetEl.classList.add('one-button-widget', 'one-button-page-navigation-widget');
      widgetEl.classList.toggle('page-navigation-previous', isPrevious);
      widgetEl.classList.toggle('page-navigation-next', !isPrevious);
      widgetEl.dataset.widgetType = widgetType;
      widgetEl.dataset.id = widgetId;
      widgetEl.setAttribute('role', 'button');

      const targetPage = DashboardPages.getAdjacentPage(isPrevious ? -1 : 1);
      const targetName = targetPage?.name || (isPrevious ? 'previous page' : 'next page');
      const actionLabel = `${isPrevious ? 'Go to previous page' : 'Go to next page'}: ${targetName}`;
      widgetEl.setAttribute('aria-label', actionLabel);
      widgetEl.title = actionLabel;
      const labelEl = widgetEl.querySelector('.page-navigation-label');
      if (labelEl) labelEl.textContent = targetName;

      if (widgetEl.dataset.pageNavigationBound !== 'true') {
        widgetEl.addEventListener('click', (event) => {
          if (this.isEditMode || this.deleteMode || this.draggedDuringGesture) return;
          event.preventDefault();
          DashboardPages.navigate(isPrevious ? -1 : 1);
        });
        widgetEl.addEventListener('keydown', (event) => {
          if (this.isEditMode || this.deleteMode) return;
          if (event.key !== 'Enter' && event.key !== ' ') return;
          event.preventDefault();
          DashboardPages.navigate(isPrevious ? -1 : 1);
        });
        widgetEl.dataset.pageNavigationBound = 'true';
      }
      return widgetEl;
    },

    ensurePageNavigationWidgets() {
      const hasMultiplePages = DashboardPages.getPageCount() > 1;
      if (!hasMultiplePages) {
        this.getWidgetById(ONE_BUTTON_PAGE_PREVIOUS_WIDGET_ID)?.remove();
        this.getWidgetById(ONE_BUTTON_PAGE_NEXT_WIDGET_ID)?.remove();
        return;
      }
      this.ensurePageNavigationWidget(-1);
      this.ensurePageNavigationWidget(1);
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
        if (widgetType === 'ai-launcher' || widgetType === 'calendar-launcher') {
          this.ensureDashboardLauncherWidget(widgetType, widgetId);
        }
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
        if (ServerWidgetAccess.isUnlocked() && SERVER_WIDGET_TYPES.has(widgetType)) this.ensureServerMetricWidget(widgetType, widgetId);
        if (ServerWidgetAccess.isUnlocked() && SERVER_CONTENT_WIDGET_TYPES.has(widgetType)) this.ensureServerContentWidget(widgetType, widgetId);
        if (widgetType === 'page-previous') this.ensurePageNavigationWidget(-1);
        if (widgetType === 'page-next') this.ensurePageNavigationWidget(1);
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
          if (!ServerWidgetAccess.canUse(widgetType)) return;
          if (widgetType === 'shortcut') {
            this.openWebsiteLinkCreationPanel();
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
          } else if (widgetType === 'ai-launcher' || widgetType === 'calendar-launcher') {
            const widgetId = this.buildUtilityWidgetId(widgetType);
            const primaryId = widgetType === 'ai-launcher'
              ? ONE_BUTTON_AI_LAUNCHER_WIDGET_ID
              : ONE_BUTTON_CALENDAR_LAUNCHER_WIDGET_ID;
            if (widgetId === primaryId && this.isWidgetRemoved(widgetId)) {
              const prev = (this.widgetSettingsById?.[widgetId] && typeof this.widgetSettingsById[widgetId] === 'object')
                ? this.widgetSettingsById[widgetId]
                : {};
              delete prev.removed;
              this.widgetSettingsById[widgetId] = { ...prev };
              this.saveWidgetSettings();
            }
            this.ensureDashboardLauncherWidget(widgetType, widgetId);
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
          } else if (SERVER_WIDGET_TYPES.has(widgetType)) {
            this.ensureServerMetricWidget(widgetType, this.buildUtilityWidgetId(widgetType));
            this.refresh();
            this.closeAddWidgetPanel();
          } else if (SERVER_CONTENT_WIDGET_TYPES.has(widgetType)) {
            this.ensureServerContentWidget(widgetType, this.buildUtilityWidgetId(widgetType));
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
      const aiLauncherCount = this.getWidgetsByType('ai-launcher').length;
      const calendarLauncherCount = this.getWidgetsByType('calendar-launcher').length;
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
      const cpuCount = this.getWidgetsByType('cpu').length;
      const gpuCount = this.getWidgetsByType('gpu').length;
      const ramCount = this.getWidgetsByType('ram').length;
      const networkCount = this.getWidgetsByType('network').length;
      const storageCount = this.getWidgetsByType('storage').length;
      const powerCount = this.getWidgetsByType('power').length;
      const vramCount = this.getWidgetsByType('vram').length;
      const cpuTempCount = this.getWidgetsByType('cpu-temp').length;
      const coreTempCount = this.getWidgetsByType('core-temp').length;
      const gpuTempCount = this.getWidgetsByType('gpu-temp').length;
      const nvmeTempCount = this.getWidgetsByType('nvme-temp').length;
      const fileFlowsCount = this.getWidgetsByType('fileflows-queue').length;
      const plexRecentCount = this.getWidgetsByType('plex-recent').length;
      const overseerrCount = this.getWidgetsByType('overseerr-requests').length;
      const processesCount = this.getWidgetsByType('top-processes').length;

      options.push({
        type: 'cpu',
        name: 'CPU Usage',
        icon: 'uil-processor',
        subtitle: `${cpuCount} on dashboard - Live server load`,
        category: 'Server',
      });
      options.push({
        type: 'gpu',
        name: 'GPU Usage',
        icon: 'uil-desktop',
        subtitle: `${gpuCount} on dashboard - Live GPU or NVENC slots`,
        category: 'Server',
      });
      options.push({
        type: 'ram',
        name: 'Memory Usage',
        icon: 'uil-server-alt',
        subtitle: `${ramCount} on dashboard - Live RAM usage`,
        category: 'Server',
      });
      options.push({
        type: 'network',
        name: 'Network Usage',
        icon: 'uil-exchange',
        subtitle: `${networkCount} on dashboard - Live upload and download`,
        category: 'Server',
      });
      options.push({
        type: 'storage',
        name: 'Storage Usage',
        icon: 'uil-hdd',
        subtitle: `${storageCount} on dashboard - All server drives`,
        category: 'Server',
      });
      options.push({
        type: 'power',
        name: 'Wattage',
        icon: 'uil-bolt-alt',
        subtitle: `${powerCount} on dashboard - CPU and GPU power draw`,
        category: 'Server',
      });
      options.push({
        type: 'vram',
        name: 'GPU Memory',
        icon: 'uil-database-alt',
        subtitle: `${vramCount} on dashboard - Live VRAM usage`,
        category: 'Server',
      });
      options.push({
        type: 'cpu-temp',
        name: 'CPU Temperature',
        icon: 'uil-temperature-half',
        subtitle: `${cpuTempCount} on dashboard - CPU package sensor`,
        category: 'Server',
      });
      options.push({
        type: 'core-temp',
        name: 'Core Temperature',
        icon: 'uil-processor',
        subtitle: `${coreTempCount} on dashboard - Average CPU cores`,
        category: 'Server',
      });
      options.push({
        type: 'gpu-temp',
        name: 'GPU Temperature',
        icon: 'uil-temperature-half',
        subtitle: `${gpuTempCount} on dashboard - NVIDIA thermal sensor`,
        category: 'Server',
      });
      options.push({
        type: 'nvme-temp',
        name: 'NVMe Temperature',
        icon: 'uil-hdd',
        subtitle: `${nvmeTempCount} on dashboard - System drive sensor`,
        category: 'Server',
      });
      options.push({
        type: 'fileflows-queue',
        name: 'FileFlows Queue',
        icon: 'uil-film',
        subtitle: `${fileFlowsCount} on dashboard - Active jobs and poster previews`,
        category: 'Server',
      });
      options.push({
        type: 'top-processes',
        name: 'Top Processes',
        icon: 'uil-chart-bar',
        subtitle: `${processesCount} on dashboard - Sort by CPU, GPU, RAM, network or disk`,
        category: 'Server',
      });
      options.push({
        type: 'plex-recent',
        name: 'Plex Recently Added',
        icon: 'uil-play-circle',
        subtitle: `${plexRecentCount} on dashboard - Latest films and shows`,
        category: 'Media',
      });
      options.push({
        type: 'overseerr-requests',
        name: 'Overseerr Requests',
        icon: 'uil-ticket',
        subtitle: `${overseerrCount} on dashboard - Latest media requests`,
        category: 'Media',
      });

      options.push({
        type: 'ai',
        name: 'AI Chat',
        icon: 'uil-robot',
        subtitle: `${aiCount} on dashboard - Add another`,
        category: 'Productivity',
      });
      options.push({
        type: 'ai-launcher',
        name: 'AI Button',
        icon: 'uil-robot',
        subtitle: `${aiLauncherCount} on dashboard - Opens AI full screen`,
        category: 'Utility',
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
        type: 'calendar-launcher',
        name: 'Calendar Button',
        icon: 'uil-calendar-alt',
        subtitle: `${calendarLauncherCount} on dashboard - Opens Calendar full screen`,
        category: 'Utility',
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
        name: 'Website Link',
        icon: 'uil-link',
        subtitle: 'Add a name and website address',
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

      return ServerWidgetAccess.isUnlocked()
        ? options
        : options.filter((option) => !ServerWidgetAccess.isProtectedType(option.type));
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

      if (widgetPickerResultCount instanceof HTMLElement) {
        widgetPickerResultCount.textContent = needle
          ? `${filtered.length} of ${options.length} widgets`
          : `${options.length} widgets`;
      }

      const groups = new Map();
      filtered.forEach((option) => {
        const category = String(option?.category || 'Other').trim() || 'Other';
        if (!groups.has(category)) groups.set(category, []);
        groups.get(category).push(option);
      });

      const orderedCategories = ['Server', 'Productivity', 'Information', 'Media', 'Utility', 'System'];
      const remainingCategories = Array.from(groups.keys())
        .filter((category) => !orderedCategories.includes(category))
        .sort((a, b) => a.localeCompare(b));
      const categoriesToRender = [...orderedCategories, ...remainingCategories];

      const renderCategory = (category) => {
        const options = groups.get(category) || [];
        if (options.length === 0) return;

        const label = document.createElement('div');
        label.className = 'widget-picker-category-label';
        label.innerHTML = `<span>${escapeHtml(category)}</span><small>${options.length}</small>`;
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

          const subtitleParts = String(option.subtitle || '').split(' - ');
          const availability = String(subtitleParts.shift() || '').replace('on dashboard', 'on this page');
          const description = subtitleParts.join(' - ') || availability;
          const showAvailability = subtitleParts.length > 0;
          const previewPath = WIDGET_PICKER_PREVIEW_PATHS[option.type] || '';

          btn.innerHTML = `
            <span class="widget-picker-preview" aria-hidden="true">
              ${previewPath ? `<img src="${escapeHtml(previewPath)}" alt="" loading="lazy" decoding="async">` : ''}
              <span class="widget-picker-preview-fallback">${getWidgetPickerIconMarkup(option.icon, option.url)}</span>
            </span>
            <span class="widget-picker-card-body">
              <span class="widget-picker-card-title-row">
                <span class="widget-picker-card-icon">${getWidgetPickerIconMarkup(option.icon, option.url)}</span>
                <strong>${escapeHtml(option.name)}</strong>
                <span class="widget-picker-add-label"><i class="uil uil-plus" aria-hidden="true"></i> Add</span>
              </span>
              <span class="widget-picker-description">${escapeHtml(description)}</span>
              ${showAvailability ? `<span class="widget-picker-availability">${escapeHtml(availability)}</span>` : ''}
            </span>
          `;
          const previewImage = btn.querySelector('.widget-picker-preview img');
          if (previewImage instanceof HTMLImageElement) {
            previewImage.addEventListener('error', () => btn.classList.add('widget-picker-preview-missing'), { once: true });
          } else {
            btn.classList.add('widget-picker-preview-missing');
          }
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
          ? { w: 3, h: 2 }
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
      // Positions and dimensions use the same stride so every outer widget
      // edge can land on one shared square grid.
      return normalized * this.snapStridePx;
    },

    getUniversalCanvasExtents(activeLayouts = this.layoutById) {
      let contentBottom = 0;
      let appBottom = 0;
      const activePageId = DashboardPages.getActivePage()?.id || '';
      const pages = DashboardPages.getPages();

      const visitPage = (layouts, apps) => {
        if (!layouts || typeof layouts !== 'object' || Array.isArray(layouts)) return;
        const appIds = new Set((Array.isArray(apps) ? apps : [])
          .map((app) => String(app?.id || '').trim())
          .filter(Boolean));

        Object.entries(layouts).forEach(([widgetId, layout]) => {
          if (!layout || typeof layout !== 'object') return;
          const y = Math.max(0, Number(layout.y) || 0);
          const bottom = y + this.unitsToPixels(layout.h || 1);
          if (!Number.isFinite(bottom)) return;
          contentBottom = Math.max(contentBottom, bottom);
          if (appIds.has(widgetId)) appBottom = Math.max(appBottom, bottom);
        });
      };

      if (pages.length === 0) {
        visitPage(activeLayouts, APPS);
      } else {
        pages.forEach((page) => {
          const isActive = page.id === activePageId;
          const layouts = isActive
            ? { ...(this.layoutById || {}), ...(activeLayouts || {}) }
            : page?.state?.widgetLayout;
          const apps = isActive ? APPS : page?.state?.apps;
          visitPage(layouts, apps);
        });
      }

      return { contentBottom, appBottom };
    },

    getMaxUnitsForSpace(spacePx) {
      const safeSpace = Math.max(this.snapUnitPx, Math.floor(spacePx || 0));
      return Math.max(1, Math.floor(safeSpace / this.snapStridePx));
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
      const shouldSnapPosition = options?.snapPosition === undefined
        ? this.snapScale > 0
        : options.snapPosition === true;
      const shouldSnapSize = options?.snapSize === undefined
        ? this.snapScale > 0
        : options.snapSize === true;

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
      const boundedMaxX = (shouldSnapPosition && moveStep > 0) ? Math.floor(maxX / moveStep) * moveStep : maxX;
      const boundedMaxY = (shouldSnapPosition && moveStep > 0) ? Math.floor(maxY / moveStep) * moveStep : maxY;

      return {
        x: Math.max(0, Math.min(boundedMaxX, snappedX)),
        y: Math.max(0, Math.min(boundedMaxY, snappedY)),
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
        if (view === 'hourly') return { w: 2, h: 2 };
        if (view === 'forecast') return { w: 2, h: 2 };
      }

      if (widgetType === 'vram') {
        const settings = this.getWidgetSettings(widgetId, widgetType);
        const displayStyle = String(settings.displayStyle || 'bar');
        if (displayStyle === 'bar' || displayStyle === 'numbers') {
          return { w: 1.5, h: 1.5 };
        }
      }

      if (widgetType === 'timer' || widgetType === 'countdown' || widgetType === 'alarm') return { w: 2, h: 2 };

      if (SERVER_WIDGET_TYPES.has(widgetType)) return { w: 2, h: 2 };
      if (SERVER_CONTENT_WIDGET_TYPES.has(widgetType)) {
        return widgetType === 'top-processes' ? { w: 3, h: 3 } : { w: 4, h: 3 };
      }

      return null;
    },

    enforceWidgetMinimumSize(widgetEl, layout, rect) {
      if (!rect || !layout || !(widgetEl instanceof HTMLElement)) return layout;
      const min = this.getWidgetMinimumUnits(widgetEl);
      if (!min) return layout;

      const maxW = this.getMaxUnitsForSpace(rect.width);
      const maxH = this.getMaxUnitsForSpace(rect.height);
      const minW = Math.max(1, Math.min(maxW, Number(min.w) || 1));
      const minH = Math.max(1, Math.min(maxH, Number(min.h) || 1));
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
      const movingNavigationArrow = this.isPageNavigationWidgetId(widgetId);
      return Object.entries(sourceLayouts).some(([id, other]) => {
        if (id === widgetId) return false;
        // Page arrows are floating controls rather than content tiles. Keeping
        // them out of collision resolution lets each arrow cross and move past
        // the other without one being pushed into the position it just left.
        if (movingNavigationArrow || this.isPageNavigationWidgetId(id)) return false;
        return this.areLayoutsOverlapping(candidateLayout, other);
      });
    },

    getLayoutOverlapArea(first, second) {
      if (!first || !second) return 0;
      const firstBounds = this.getLayoutBounds(first);
      const secondBounds = this.getLayoutBounds(second);
      const width = Math.max(0, Math.min(firstBounds.right, secondBounds.right) - Math.max(firstBounds.left, secondBounds.left));
      const height = Math.max(0, Math.min(firstBounds.bottom, secondBounds.bottom) - Math.max(firstBounds.top, secondBounds.top));
      return width * height;
    },

    findSwapCandidate(widgetId, desiredLayout, sourceLayouts = this.layoutById) {
      if (!widgetId || !desiredLayout || this.isPageNavigationWidgetId(widgetId)) return null;
      const desiredBounds = this.getLayoutBounds(desiredLayout);
      const desiredArea = Math.max(1, desiredBounds.width * desiredBounds.height);
      let best = null;

      Object.entries(sourceLayouts).forEach(([otherId, otherLayout]) => {
        if (otherId === widgetId || !otherLayout || this.isPageNavigationWidgetId(otherId)) return;
        const sameWidth = Math.abs((Number(otherLayout.w) || 0) - (Number(desiredLayout.w) || 0)) < 0.0001;
        const sameHeight = Math.abs((Number(otherLayout.h) || 0) - (Number(desiredLayout.h) || 0)) < 0.0001;
        if (!sameWidth || !sameHeight) return;

        const otherBounds = this.getLayoutBounds(otherLayout);
        const centerInside = desiredBounds.centerX >= otherBounds.left
          && desiredBounds.centerX <= otherBounds.right
          && desiredBounds.centerY >= otherBounds.top
          && desiredBounds.centerY <= otherBounds.bottom;
        const overlapArea = this.getLayoutOverlapArea(desiredLayout, otherLayout);
        const overlapRatio = overlapArea / desiredArea;
        if (!centerInside && overlapRatio < 0.5) return;
        if (!best || overlapArea > best.overlapArea) {
          best = { widgetId: otherId, layout: { ...otherLayout }, overlapArea };
        }
      });

      return best;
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
      if (widgetEl?.dataset?.widgetType === 'page-previous' || widgetEl?.dataset?.widgetType === 'page-next') {
        const isPrevious = widgetEl.dataset.widgetType === 'page-previous';
        const widthPx = this.unitsToPixels(1);
        const edgePadding = Math.min(24, Math.max(8, rect.width * 0.02));
        const preferred = {
          x: isPrevious ? edgePadding : Math.max(0, rect.width - widthPx - edgePadding),
          y: Math.max(edgePadding, (Math.min(rect.height, window.innerHeight || rect.height) - widthPx) / 2),
          w: 1,
          h: 1,
        };
        return this.sanitizeLayout(preferred, rect);
      }

      if (widgetEl?.dataset?.widgetType === 'ai-launcher' || widgetEl?.dataset?.widgetType === 'calendar-launcher') {
        const isCalendarLauncher = widgetEl.dataset.widgetType === 'calendar-launcher';
        const searchLayout = sourceLayouts?.[ONE_BUTTON_SEARCH_WIDGET_ID]
          || this.layoutById?.[ONE_BUTTON_SEARCH_WIDGET_ID];
        const hasAiButton = !!(
          sourceLayouts?.[ONE_BUTTON_AI_LAUNCHER_WIDGET_ID]
          || this.layoutById?.[ONE_BUTTON_AI_LAUNCHER_WIDGET_ID]
          || this.getWidgetById(ONE_BUTTON_AI_LAUNCHER_WIDGET_ID)
        );
        const slotOffset = isCalendarLauncher && hasAiButton ? 2 : 1;
        const searchX = Number(searchLayout?.x);
        const searchY = Number(searchLayout?.y);
        const preferredX = Math.max(0, (Number.isFinite(searchX) ? searchX : (rect.width / 2)) - (this.snapStridePx * slotOffset));
        const preferredY = Math.max(0, Number.isFinite(searchY) ? searchY : (rect.height / 2));
        const preferredLayout = this.sanitizeLayout({ x: preferredX, y: preferredY, w: 1, h: 1 }, rect);
        if (!this.hasCollision(widgetId, preferredLayout, sourceLayouts)) return preferredLayout;
        return this.findClosestAvailableLayout(
          rect,
          1,
          1,
          sourceLayouts,
          widgetId,
          preferredX + (this.unitsToPixels(1) / 2),
          preferredY + (this.unitsToPixels(1) / 2)
        ) || this.findFirstAvailableLayout(rect, 1, 1, sourceLayouts, widgetId)
          || preferredLayout;
      }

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

      if (this.isServerMetricWidget(widgetEl)) {
        const maxCols = this.getMaxUnitsForSpace(rect.width);
        const maxRows = this.getMaxUnitsForSpace(rect.height);
        const defaultW = Math.max(2, Math.min(maxCols, 2));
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

      if (this.isServerContentWidget(widgetEl)) {
        const maxCols = this.getMaxUnitsForSpace(rect.width);
        const maxRows = this.getMaxUnitsForSpace(rect.height);
        const widgetType = String(widgetEl.dataset.widgetType || '');
        const preferredW = widgetType === 'top-processes' ? 3 : 4;
        const defaultW = Math.max(2, Math.min(maxCols, preferredW));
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

      if (this.isAlarmWidget(widgetEl)) {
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

    repairAlarmLayouts() {
      let changed = false;
      Object.entries(this.layoutById).forEach(([widgetId, layout]) => {
        if (this.getUtilityWidgetTypeFromId(widgetId) !== 'alarm' || !layout || typeof layout !== 'object') return;
        const width = Math.max(2, Number(layout.w) || 1);
        const height = Math.max(2, Number(layout.h) || 1);
        if (width === Number(layout.w) && height === Number(layout.h)) return;
        this.layoutById[widgetId] = { ...layout, w: width, h: height };
        changed = true;
      });
      if (changed) this.saveLayout();
      return changed;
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
        widgetEl.classList.toggle('timer-compact', heightPx < 190 || widthPx < 190 || h <= 2 || w <= 2);
      } else if (this.isCountdownWidget(widgetEl)) {
        const widthPx = this.unitsToPixels(layout.w);
        const heightPx = this.unitsToPixels(layout.h);
        const minSidePx = Math.min(widthPx, heightPx);
        const scale = Math.max(0.7, Math.min(1.35, minSidePx / 200));
        widgetEl.style.setProperty('--countdown-scale', scale.toFixed(3));

        const w = Math.max(1, Math.round(Number(layout.w) || 1));
        const h = Math.max(1, Math.round(Number(layout.h) || 1));
        widgetEl.classList.toggle('countdown-compact', heightPx < 260 || widthPx < 200 || h <= 3 || w <= 2);
      } else if (this.isAlarmWidget(widgetEl)) {
        const widthPx = this.unitsToPixels(layout.w);
        const heightPx = this.unitsToPixels(layout.h);
        const minSidePx = Math.min(widthPx, heightPx);
        const scale = Math.max(0.7, Math.min(1.35, minSidePx / 210));
        widgetEl.style.setProperty('--alarm-scale', scale.toFixed(3));

        const w = Math.max(1, Math.round(Number(layout.w) || 1));
        const h = Math.max(1, Math.round(Number(layout.h) || 1));
        widgetEl.classList.toggle('alarm-compact', heightPx < 190 || widthPx < 200 || h <= 2 || w <= 2);
        widgetEl.classList.toggle('alarm-narrow', widthPx < 200 || w <= 2);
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

      if (widgetType === 'page-previous' || widgetType === 'page-next') {
        const targetPage = DashboardPages.getAdjacentPage(widgetType === 'page-previous' ? -1 : 1);
        const targetName = targetPage?.name || (widgetType === 'page-previous' ? 'Previous page' : 'Next page');
        const labelEl = widgetEl.querySelector('.page-navigation-label');
        if (labelEl) labelEl.textContent = targetName;
        const actionLabel = `${widgetType === 'page-previous' ? 'Go to previous page' : 'Go to next page'}: ${targetName}`;
        widgetEl.setAttribute('aria-label', actionLabel);
        widgetEl.title = actionLabel;
        this.applyWidgetAppearance(widgetEl, settings);
        return;
      }

      if (this.isServerContentWidget(widgetEl)) {
        const contentMeta = this.getServerContentMeta(widgetType);
        const customTitle = String(settings.customTitle || '').trim();
        const resolvedTitle = customTitle || contentMeta?.label || 'Server Widget';
        const titleEl = widgetEl.querySelector('.server-content-title');
        if (titleEl) titleEl.textContent = resolvedTitle;
        const settingsHandle = widgetEl.querySelector('.single-settings-handle');
        if (settingsHandle instanceof HTMLElement) {
          settingsHandle.setAttribute('aria-label', `${resolvedTitle} widget settings`);
          settingsHandle.setAttribute('title', `${resolvedTitle} widget settings`);
        }
        widgetEl.dataset.itemCount = String(Math.max(1, Math.min(this.getServerContentItemLimit(widgetType), Math.round(Number(settings.itemCount) || 4))));
        this.applyWidgetAppearance(widgetEl, settings);
        const bodyEl = widgetEl.querySelector('.server-content-body');
        if (bodyEl instanceof HTMLElement) delete bodyEl.dataset.signature;
        this.renderServerContentWidget(widgetEl);
        return;
      }

      if (this.isServerMetricWidget(widgetEl)) {
        const metricMeta = this.getServerMetricMeta(widgetType);
        const customTitle = String(settings.customTitle || '').trim();
        const resolvedTitle = customTitle || metricMeta?.label || 'System Metric';
        const metricTitleEl = widgetEl.querySelector('.server-metric-title');
        if (metricTitleEl) metricTitleEl.textContent = resolvedTitle;
        widgetEl.classList.toggle('server-metric-details-hidden', settings.showMetricDetails === false);
        const settingsHandle = widgetEl.querySelector('.single-settings-handle');
        if (settingsHandle instanceof HTMLElement) {
          settingsHandle.setAttribute('aria-label', `${resolvedTitle} widget settings`);
          settingsHandle.setAttribute('title', `${resolvedTitle} widget settings`);
        }
        const accentColor = /^#[0-9a-f]{6}$/i.test(String(settings.accentColor || ''))
          ? String(settings.accentColor)
          : '#f5f5f5';
        const displayStyle = ['bar', 'graph', 'gauge', 'numbers'].includes(String(settings.displayStyle || ''))
          ? String(settings.displayStyle)
          : 'bar';
        widgetEl.style.setProperty('--server-metric-accent', accentColor);
        widgetEl.style.setProperty('--server-metric-visual-accent', accentColor);
        widgetEl.dataset.metricAccent = accentColor;
        widgetEl.dataset.metricStyle = displayStyle;
        if (widgetType === 'network') {
          const networkDownloadColor = /^#[0-9a-f]{6}$/i.test(String(settings.networkDownloadColor || ''))
            ? String(settings.networkDownloadColor)
            : accentColor;
          const networkUploadColor = /^#[0-9a-f]{6}$/i.test(String(settings.networkUploadColor || ''))
            ? String(settings.networkUploadColor)
            : '#a8a8b3';
          widgetEl.style.setProperty('--server-network-download-color', networkDownloadColor);
          widgetEl.style.setProperty('--server-network-upload-color', networkUploadColor);
          widgetEl.dataset.networkMode = ['download', 'upload', 'both'].includes(String(settings.networkMode || ''))
            ? String(settings.networkMode)
            : 'both';
        } else {
          widgetEl.style.removeProperty('--server-network-download-color');
          widgetEl.style.removeProperty('--server-network-upload-color');
          delete widgetEl.dataset.networkMode;
        }
        if (widgetType === 'storage') {
          const storageDrives = Array.isArray(settings.storageDrives)
            ? settings.storageDrives.map((name) => String(name || '').trim()).filter(Boolean)
            : [];
          widgetEl.dataset.storageDrives = storageDrives.join('|');
          widgetEl.dataset.storageAutoColor = settings.autoCapacityColor !== false ? 'true' : 'false';
          widgetEl.dataset.storageLayout = settings.storageLayout === 'separate' ? 'separate' : 'combined';
          widgetEl.classList.toggle('server-storage-separate', widgetEl.dataset.storageLayout === 'separate');
        } else {
          delete widgetEl.dataset.storageDrives;
          delete widgetEl.dataset.storageAutoColor;
          delete widgetEl.dataset.storageLayout;
          widgetEl.classList.remove('server-storage-separate');
        }
        if (widgetType === 'power') {
          const powerSources = Array.isArray(settings.powerSources)
            ? settings.powerSources.map((id) => String(id || '').trim()).filter(Boolean)
            : [];
          widgetEl.dataset.powerSources = powerSources.join('|');
          widgetEl.dataset.powerLayout = settings.powerLayout === 'separate' ? 'separate' : 'combined';
          widgetEl.classList.toggle('server-power-separate', widgetEl.dataset.powerLayout === 'separate');
        } else {
          delete widgetEl.dataset.powerSources;
          delete widgetEl.dataset.powerLayout;
          widgetEl.classList.remove('server-power-separate');
        }
        if (widgetType === 'cpu' || widgetType === 'gpu') {
          widgetEl.dataset.gaugeTemperature = settings.showGaugeTemperature === true ? 'true' : 'false';
        } else {
          delete widgetEl.dataset.gaugeTemperature;
        }
        if (widgetType === 'gpu') {
          widgetEl.dataset.gaugeVram = settings.showGaugeVram === true ? 'true' : 'false';
        } else {
          delete widgetEl.dataset.gaugeVram;
        }
        if (TEMPERATURE_WIDGET_TYPES.has(widgetType)) {
          widgetEl.dataset.temperatureAutoColor = settings.autoTemperatureColor !== false ? 'true' : 'false';
        } else {
          delete widgetEl.dataset.temperatureAutoColor;
        }
        this.applyWidgetAppearance(widgetEl, settings);
        ServerMetricsManager.renderWidget(widgetEl);
        return;
      }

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

      if (widgetType === 'ai-launcher' || widgetType === 'calendar-launcher') {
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
          this.applyWidgetAppearance(input, settings);
        }
        // The grid cell remains responsible for collision/layout, while the
        // visible bar is the only pointer and appearance boundary.
        widgetEl.style.background = 'transparent';
        widgetEl.style.border = 'none';
        widgetEl.style.backdropFilter = 'none';
        widgetEl.style.webkitBackdropFilter = 'none';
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
      const savedContentBottom = this.getUniversalCanvasExtents(this.layoutById).contentBottom;
      const savedViewportHeight = Math.max(
        Number(window.innerHeight) || 0,
        Number(document.documentElement.clientHeight) || 0
      );
      document.documentElement.style.setProperty(
        '--dashboard-canvas-height',
        `${Math.ceil(Math.max(savedViewportHeight, savedContentBottom + 40))}px`
      );
      const rect = this.getContainerRect();
      const widgets = this.getWidgets();
      if (!rect || widgets.length === 0) {
        this.syncToggleLabel();
        return;
      }

      const compactResponsiveLayouts = usesClassicResponsivePreset
        ? null
        : this.buildCompactResponsiveLayout(rect, widgets);
      const usesManagedResponsiveLayout = usesClassicResponsivePreset || !!compactResponsiveLayouts;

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
        // Saved positions are user-owned. Collision handling happens when the
        // moved/resized widget is dropped, so a later refresh must never repair
        // an old overlap by relocating every widget that follows it. Only a
        // genuinely new widget needs automatic collision-free placement here.
        const hasSavedLayout = !!this.layoutById[id];
        const hadCollision = !usesManagedResponsiveLayout
          && !hasSavedLayout
          && this.hasCollision(id, layout, placedLayouts);
        if (hadCollision) {
          const resolved = this.resolveCollision(id, layout, rect, placedLayouts) || fallback;
          layout = resolved;
          if (persistLayout) {
            hasChanges = true;
            if (nextLayouts) nextLayouts[id] = layout;
          }
        }

        layout = this.enforceWidgetMinimumSize(widgetEl, layout, rect);

        const savedLayout = this.layoutById[id];
        const alarmNeededRepair = this.isAlarmWidget(widgetEl)
          && savedLayout
          && (Number(savedLayout.w) < 2 || Number(savedLayout.h) < 2);
        if (persistLayout && alarmNeededRepair && nextLayouts) {
          hasChanges = true;
          nextLayouts[id] = layout;
        }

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
      const universalExtents = this.getUniversalCanvasExtents(placedLayouts);
      const sharedAppBottom = Math.max(appBottom, universalExtents.appBottom);
      const sharedContentBottom = Math.max(contentBottom, universalExtents.contentBottom);
      const infoTop = Math.max(493, sharedContentBottom + 75);
      const infoSection = document.getElementById('info-section');
      const infoHeight = infoSection instanceof HTMLElement && !infoSection.hidden
        ? infoSection.offsetHeight + 40
        : 0;
      const viewportHeight = Math.max(
        Number(window.innerHeight) || 0,
        Number(document.documentElement.clientHeight) || 0
      );
      const canvasHeight = Math.max(viewportHeight, sharedContentBottom + 40, infoTop + infoHeight);
      document.documentElement.style.setProperty('--unified-info-top', `${infoTop}px`);
      document.documentElement.style.setProperty('--dashboard-canvas-height', `${Math.ceil(canvasHeight)}px`);
      this.syncToggleLabel();
    },

    refresh(options = {}) {
      if (!ONE_BUTTON_MODE) return;
      requestAnimationFrame(() => {
        this.ensureSearchWidget();
        this.ensurePrimarySearchLauncherWidgets();
        this.ensurePageNavigationWidgets();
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

      let rect = this.getContainerRect();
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
        smartAligned: false,
        freeMove: false,
      };

      this.draggedDuringGesture = false;
      widgetEl.classList.add(type === 'resize' ? 'is-resizing' : 'is-dragging');
      widgetEl.setPointerCapture?.(event.pointerId);
      this.renderAlignmentGuides(startLayout, rect, [], type);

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

      let rect = this.getContainerRect();
      if (!rect) return;

      const dx = event.clientX - active.startPointerX;
      const dy = event.clientY - active.startPointerY;
      if (Math.abs(dx) > 3 || Math.abs(dy) > 3) this.draggedDuringGesture = true;
      const freeMove = active.type === 'move' && event.altKey === true;

      // Expand before clamping so moving or resizing at the bottom creates safe
      // canvas space instead of forcing the widget into an occupied row.
      const startHeight = this.unitsToPixels(active.startLayout.h);
      const rawBottom = active.type === 'resize'
        ? active.startLayout.y + startHeight + Math.max(0, dy)
        : active.startLayout.y + startHeight + dy;
      if (rawBottom + 40 > rect.height) {
        document.documentElement.style.setProperty('--dashboard-canvas-height', `${Math.ceil(rawBottom + 40)}px`);
        rect = this.getContainerRect() || rect;
      }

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
          { snapPosition: !freeMove }
        );
      }

      nextLayout = this.enforceWidgetMinimumSize(active.widgetEl, nextLayout, rect);
      const aligned = this.getSmartAlignedLayout(nextLayout, rect, active.widgetId, active.type, { disabled: freeMove });
      nextLayout = aligned.layout;
      active.draftLayout = nextLayout;
      active.freeMove = freeMove;
      active.smartAligned = aligned.guides.some((guide) => ['match', 'page-center', 'spacing'].includes(guide?.kind));
      active.widgetEl.classList.toggle('is-smart-aligned', active.smartAligned);
      this.applyLayoutToWidget(active.widgetEl, nextLayout);
      this.renderAlignmentGuides(nextLayout, rect, aligned.guides, active.type);
      event.preventDefault();
    },

    endInteraction(event) {
      const active = this.interaction;
      if (!active) return;
      if (active.pointerId !== null && event.pointerId !== active.pointerId) return;

      const rect = this.getContainerRect();
      if (active.widgetEl) active.widgetEl.classList.remove('is-dragging', 'is-resizing', 'is-smart-aligned');
      this.hideAlignmentGuides();

      if (this.moveHandler) window.removeEventListener('pointermove', this.moveHandler);
      if (this.upHandler) {
        window.removeEventListener('pointerup', this.upHandler);
        window.removeEventListener('pointercancel', this.upHandler);
      }
      this.moveHandler = null;
      this.upHandler = null;

      const baseLayout = rect
        ? this.sanitizeLayout(active.draftLayout || active.startLayout, rect, {
          // Smart guides can align to a centre or another widget that is not on
          // the selected grid. The final position still returns to the shared
          // grid unless the user explicitly holds Alt for free movement.
          snapPosition: !active.freeMove,
          snapSize: active.type === 'resize',
        })
        : active.startLayout;
      const nextLayouts = { ...this.layoutById };
      let finalLayout = baseLayout;
      if (rect) {
        finalLayout = this.enforceWidgetMinimumSize(active.widgetEl, finalLayout, rect);
      }

      // Existing widgets are anchored. If a drop overlaps one of them, only
      // redirect the widget being moved instead of swapping or pushing others.
      if (rect && this.hasCollision(active.widgetId, finalLayout, nextLayouts)) {
        const resolved = this.resolveCollision(active.widgetId, finalLayout, rect, nextLayouts);
        if (resolved) finalLayout = resolved;
      }

      nextLayouts[active.widgetId] = finalLayout;
      const classicPresetOwnsWidget = active.widgetId === ONE_BUTTON_SEARCH_WIDGET_ID
        || active.widgetId === ONE_BUTTON_TIME_WIDGET_ID
        || active.widgetId === ONE_BUTTON_WEATHER_WIDGET_ID
        || APPS.some((app) => String(app?.id || '').trim() === active.widgetId);
      if (this.draggedDuringGesture && classicPresetOwnsWidget) {
        // Only widgets whose coordinates are regenerated by the classic preset
        // need to leave preset mode. Server/content/utility widgets can move
        // freely without changing how every other saved widget is laid out.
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
        ? '<i class="uil uil-check"></i> Finish editing dashboard'
        : '<i class="uil uil-edit"></i> Edit dashboard layout';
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
      const previousEditMode = this.isEditMode;
      this.isEditMode = !!enabled;
      let refreshed = false;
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
        this.hideAlignmentGuides();
        this.draggedDuringGesture = false;
        this.refresh();
        refreshed = true;
      }

      if (previousEditMode !== this.isEditMode && !refreshed) {
        this.refresh({ persistLayout: false });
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
    saveDelayMs: 900,
    pendingSave: false,
    isSaving: false,
    initialSyncInProgress: false,
    automaticSyncReady: false,
    localChangeTrackingReady: false,
    lifecycleSyncBound: false,
    isRestoring: false,
    statusEl: null,
    btnEl: null,
    userCardEl: null,
    syncBtnEl: null,
    uploadBtnEl: null,
    uploadProgressEl: null,
    syncStateEl: null,
    syncStateTitleEl: null,
    syncStateDetailEl: null,
    tokenExpiryTimer: null,

    armLocalChangeTracking() {
      this.localChangeTrackingReady = true;
    },

    readTimestamp(key) {
      const value = Number(localStorage.getItem(key) || 0);
      return Number.isFinite(value) && value > 0 ? value : 0;
    },

    getRemoteTimestamp(data, fileMeta = null) {
      const payloadTimestamp = Number(data?.timestamp);
      if (Number.isFinite(payloadTimestamp) && payloadTimestamp > 0) return payloadTimestamp;
      const driveTimestamp = Date.parse(String(fileMeta?.modifiedTime || ''));
      return Number.isFinite(driveTimestamp) && driveTimestamp > 0 ? driveTimestamp : 0;
    },

    compareTimestamps(localTimestamp, remoteTimestamp) {
      const local = Number(localTimestamp) || 0;
      const remote = Number(remoteTimestamp) || 0;
      if (local > 0 && remote > 0) {
        if (local === remote) return 'in-sync';
        return local > remote ? 'local-newer' : 'cloud-newer';
      }
      if (local > 0) return 'local-newer';
      if (remote > 0) return 'cloud-newer';
      return 'cloud-newer';
    },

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
      this.syncStateEl = document.getElementById('settings-sync-state');
      this.syncStateTitleEl = document.getElementById('settings-sync-state-title');
      this.syncStateDetailEl = document.getElementById('settings-sync-state-detail');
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
      this.bindAutomaticSyncLifecycle();

      // Load Google Scripts dynamically
      const scriptApi = document.createElement('script');
      scriptApi.src = "https://apis.google.com/js/api.js";
      scriptApi.onload = () => gapi.load('client', async () => {
        await this.initGapiClient();
        if (this.accessToken) {
          gapi.client.setToken({ access_token: this.accessToken });
          await this.fetchUserInfo();
          await this.startAutomaticSync();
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
          discoveryDocs: ['https://www.googleapis.com/discovery/v1/apis/calendar/v3/rest'],
        });
      } catch (e) {
        console.error('GAPI Init Error:', e);
      }
    },

    initGsiClient() {
      this.tokenClient = google.accounts.oauth2.initTokenClient({
        client_id: CONFIG.GOOGLE.CLIENT_ID,
        scope: 'https://www.googleapis.com/auth/drive.appdata https://www.googleapis.com/auth/userinfo.profile https://www.googleapis.com/auth/userinfo.email https://www.googleapis.com/auth/calendar.events.readonly',
        callback: async (resp) => {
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
          if (gapi.client) gapi.client.setToken(resp);
          await this.fetchUserInfo();
          await this.startAutomaticSync();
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
        this.statusEl.textContent = 'Google access expired — reconnect to resume Calendar and cloud sync';
        this.statusEl.style.color = '#ffcc80';
      }
      if (this.btnEl) {
        this.btnEl.innerHTML = '<img src="https://upload.wikimedia.org/wikipedia/commons/c/c1/Google_%22G%22_logo.svg" width="18" height="18"> Reconnect Google Drive';
        this.btnEl.style.background = '#fff';
        this.btnEl.style.color = '#1f1f1f';
        this.btnEl.style.border = 'none';
      }
      this.syncStateEl?.classList.remove('is-connected');
      this.syncStateEl?.classList.add('needs-attention');
      if (this.syncStateTitleEl) this.syncStateTitleEl.textContent = 'Reconnect Google Drive';
      if (this.syncStateDetailEl) this.syncStateDetailEl.textContent = 'Cloud sync is paused';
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
      if (gapi.client) gapi.client.setToken(null);
      this.accessToken = null;
      this.saveFileId = null;
      
      localStorage.removeItem('google_access_token');
      localStorage.removeItem('google_token_expiry');
      localStorage.removeItem('google_user_info');
      ServerWidgetAccess.lock({ syncToCloud: false });
      
      this.updateUI(false);
      CalendarManager.renderError("Please sign in to view your calendar.");
    },

    async fetchUserInfo() {
      try {
        const res = await fetch('https://www.googleapis.com/oauth2/v3/userinfo', {
          headers: { 'Authorization': `Bearer ${this.accessToken}` }
        });
        if (!res.ok) {
          const error = new Error('Google authorization is no longer valid.');
          error.status = res.status;
          throw error;
        }
        const data = await res.json();
        localStorage.setItem('google_user_info', JSON.stringify(data));
        this.updateUI(true, data);
      } catch (e) {
        console.error('User Info Error:', e);
        if (Number(e?.status) === 401) {
          this.clearAuthorizationForReconnect();
          return;
        }
        if (!localStorage.getItem('google_user_info')) {
          this.signOut();
        }
      }
    },

    clearAuthorizationForReconnect() {
      window.clearTimeout(this.tokenExpiryTimer);
      this.accessToken = null;
      this.saveFileId = null;
      this.automaticSyncReady = false;
      localStorage.removeItem('google_access_token');
      localStorage.removeItem('google_token_expiry');
      if (window.gapi?.client) gapi.client.setToken(null);
      this.markAuthorizationExpired();
    },

    isDriveAuthorizationError(error) {
      const code = Number(error?.status || error?.result?.error?.code || 0);
      if (code === 401) return true;
      if (code !== 403) return false;
      const reason = String(error?.result?.error?.errors?.[0]?.reason || '').toLowerCase();
      const message = String(error?.result?.error?.message || error?.message || '').toLowerCase();
      return reason.includes('insufficient') || message.includes('insufficient authentication') || message.includes('insufficient permission');
    },

    describeDriveError(error, fallback = 'Google Drive request failed') {
      if (error?.name === 'AbortError') return 'Google Drive took too long to respond';
      return String(error?.result?.error?.message || error?.message || fallback);
    },

    async driveJsonRequest(url, options = {}, timeoutMs = 20_000) {
      if (!this.accessToken) {
        const error = new Error('Reconnect Google Drive to continue.');
        error.status = 401;
        throw error;
      }

      const controller = new AbortController();
      const timeout = window.setTimeout(() => controller.abort(), timeoutMs);
      const headers = new Headers(options.headers || {});
      headers.set('Authorization', `Bearer ${this.accessToken}`);

      try {
        const response = await fetch(url, {
          ...options,
          headers,
          signal: controller.signal,
        });
        const responseText = await response.text();
        let result = null;
        if (responseText) {
          try {
            result = JSON.parse(responseText);
          } catch (error) {
            const invalidResponse = new Error('Google Drive returned an unreadable response.');
            invalidResponse.status = response.status;
            throw invalidResponse;
          }
        }
        if (!response.ok) {
          const requestError = new Error(result?.error?.message || `Google Drive error ${response.status}`);
          requestError.status = response.status;
          requestError.result = result;
          throw requestError;
        }
        return result;
      } finally {
        window.clearTimeout(timeout);
      }
    },

    log(msg, isError = false) {
      if (this.statusEl) {
        this.statusEl.textContent = msg;
        this.statusEl.style.color = isError ? '#ff8a80' : (msg.includes('Success') || msg.includes('Saved') || msg.includes('Synced') ? '#81c784' : 'rgba(255,255,255,0.7)');
        this.statusEl.style.opacity = '1';
      }
      if (this.syncStateDetailEl && this.accessToken) {
        this.syncStateDetailEl.textContent = msg;
      }
      this.syncStateEl?.classList.toggle('needs-attention', !!isError);
    },

    updateUI(isSignedIn, user = null) {
      if (this.syncStateEl) {
        this.syncStateEl.classList.toggle('is-connected', !!isSignedIn);
        this.syncStateEl.classList.remove('needs-attention');
      }
      if (this.syncStateTitleEl) this.syncStateTitleEl.textContent = isSignedIn ? 'Cloud sync on' : 'Local mode';
      if (this.syncStateDetailEl) this.syncStateDetailEl.textContent = isSignedIn ? 'Newest copy wins automatically' : 'Sign in under Cloud & data';
      // Update Status Text
      if (this.statusEl) {
         this.statusEl.textContent = isSignedIn ? 'Automatic cloud sync is on' : 'Not connected — changes stay on this device';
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
          this.btnEl.innerHTML = '<i class="uil uil-signout"></i> Disconnect Google Drive';
          this.btnEl.style.background = 'rgba(255, 59, 48, 0.1)';
          this.btnEl.style.color = '#ff453a';
          this.btnEl.style.border = '1px solid rgba(255, 59, 48, 0.2)';
        } else {
          this.btnEl.innerHTML = '<img src="https://upload.wikimedia.org/wikipedia/commons/c/c1/Google_%22G%22_logo.svg" width="18" height="18"> Connect Google Drive';
          this.btnEl.style.background = '#fff';
          this.btnEl.style.color = '#1f1f1f';
          this.btnEl.style.border = 'none';
        }
      }
      
      // Main Page Profile Pic
      this.renderProfilePic(isSignedIn, user);
      ServerWidgetAccess.renderSettings();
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
      // Startup repairs and layout normalization are not user edits. Change
      // tracking is armed only after the first dashboard render has finished.
      if (!this.localChangeTrackingReady) return;
      if (this.isRestoring) return;
      DashboardPages.captureActivePage();
      this.pendingSave = true;
      localStorage.setItem(LOCAL_META_KEYS.LAST_MODIFIED, String(Date.now()));

      if (!this.accessToken) return;
      window.clearTimeout(this.saveTimeout);
      this.saveTimeout = null;

      if (this.initialSyncInProgress || !this.automaticSyncReady || this.isSaving) {
        this.log('Change queued for automatic upload');
        return;
      }

      this.log('Saving changes automatically…');
      this.saveTimeout = window.setTimeout(() => {
        this.saveTimeout = null;
        this.flushScheduledSave();
      }, this.saveDelayMs);
    },

    bindAutomaticSyncLifecycle() {
      if (this.lifecycleSyncBound) return;
      this.lifecycleSyncBound = true;

      document.addEventListener('visibilitychange', () => {
        if (document.visibilityState !== 'hidden' || !this.pendingSave) return;
        window.clearTimeout(this.saveTimeout);
        this.saveTimeout = null;
        this.flushScheduledSave();
      });

      window.addEventListener('pageshow', (event) => {
        if (event.persisted && this.accessToken) this.startAutomaticSync();
      });
    },

    async flushScheduledSave() {
      if (!this.pendingSave || !this.accessToken || this.isRestoring || this.initialSyncInProgress || this.isSaving) return;
      this.pendingSave = false;
      const uploaded = await this.saveToCloud();
      this.setUploadState(uploaded ? 'success' : 'error', uploaded ? 'Changes saved automatically' : 'Automatic upload failed — try again');
      if (uploaded) {
        window.setTimeout(() => this.setUploadState('idle'), 2500);
      } else {
        this.pendingSave = true;
      }
    },

    async startAutomaticSync() {
      if (!this.accessToken || this.initialSyncInProgress) return;
      this.initialSyncInProgress = true;
      this.automaticSyncReady = false;
      window.clearTimeout(this.saveTimeout);
      this.saveTimeout = null;
      let automaticSyncError = false;
      let automaticSyncErrorMessage = '';
      let automaticSyncSummary = 'Cloud and this device are up to date';

      try {
        const result = await this.reconcileNewestCopy();
        if (result?.error) {
          automaticSyncError = true;
          automaticSyncErrorMessage = result.errorMessage || 'Automatic cloud sync needs attention';
        } else if (result?.message) {
          automaticSyncSummary = result.message;
        }
      } finally {
        this.initialSyncInProgress = false;
        this.automaticSyncReady = !!this.accessToken;
        if (this.accessToken) {
          this.log(automaticSyncError ? automaticSyncErrorMessage : automaticSyncSummary, automaticSyncError);
        } else {
          this.markAuthorizationExpired();
        }
        if (this.pendingSave) this.scheduleSave();
      }
    },

    async reconcileNewestCopy() {
      this.log('Comparing this device with Google Drive…');
      const result = await this.syncFromCloud({ force: false });
      if (result?.error) return result;

      if (result?.found === false || result?.reason === 'local-newer') {
        this.pendingSave = false;
        this.log(result.found === false ? 'Creating the first cloud save…' : 'This device is newer — updating Google Drive…');
        const uploaded = await this.saveToCloud();
        if (!uploaded) {
          return {
            ...result,
            error: true,
            errorMessage: this.accessToken
              ? 'Could not update Google Drive - select Save this device to retry'
              : 'Reconnect Google Drive to resume cloud sync',
          };
        }
        return {
          ...result,
          applied: true,
          reason: result.found === false ? 'cloud-created' : 'local-uploaded',
          message: result.found === false
            ? 'First cloud save created from this device'
            : 'This device was newer — Google Drive updated',
        };
      }

      localStorage.removeItem(LOCAL_META_KEYS.CLOUD_PUSH_ON_START);
      return {
        ...result,
        message: result.reason === 'cloud-newer'
          ? 'Google Drive was newer — this device updated'
          : 'Cloud and this device are up to date',
      };
    },

    async uploadNow() {
      if (!this.accessToken) return alert('Connect Google Drive first.');
      if (!confirm('Save this device\'s dashboard to the cloud now?\n\nThis replaces the dashboard copy currently stored in Google Drive.')) return;
      localStorage.setItem(LOCAL_META_KEYS.LAST_MODIFIED, String(Date.now()));
      this.setUploadState('busy', 'Preparing your dashboard…');
      const uploaded = await this.saveToCloud();
      this.setUploadState(uploaded ? 'success' : 'error', uploaded ? 'Upload complete' : 'Upload failed — try again');
      if (uploaded) window.setTimeout(() => this.setUploadState('idle'), 3500);
    },

    async downloadNow() {
      if (!this.accessToken) return alert('Connect Google Drive first.');
      this.setUploadState('busy', 'Comparing both copies…');
      const result = await this.reconcileNewestCopy();
      const succeeded = !result?.error;
      this.setUploadState(succeeded ? 'success' : 'error', succeeded
        ? (result?.message || 'Newest copy selected')
        : (result?.errorMessage || 'Sync failed — try again'));
      if (succeeded) window.setTimeout(() => this.setUploadState('idle'), 3500);
    },

    async saveToCloud() {
      if (this.isSaving) {
        this.pendingSave = true;
        return true;
      }
      this.isSaving = true;
      try {
        DashboardPages.captureActivePage();
        this.setUploadState('busy', 'Connecting to Google Drive…');
        if (!this.saveFileId) {
          const query = new URLSearchParams({
            q: `name = '${CONFIG.GOOGLE.SAVE_FILE_NAME}' and 'appDataFolder' in parents and trashed = false`,
            spaces: 'appDataFolder',
            fields: 'files(id,name,modifiedTime)',
            orderBy: 'modifiedTime desc',
            pageSize: '1',
          });
          const lookupResult = await this.driveJsonRequest(
            `https://www.googleapis.com/drive/v3/files?${query}`,
            {},
            12_000
          );
          const existingFiles = lookupResult.files;
          if (Array.isArray(existingFiles) && existingFiles.length > 0) {
            this.saveFileId = existingFiles[0].id;
          }
        }
        let timestamp = this.readTimestamp(LOCAL_META_KEYS.LAST_MODIFIED);
        if (!timestamp) {
          timestamp = Date.now();
          localStorage.setItem(LOCAL_META_KEYS.LAST_MODIFIED, String(timestamp));
        }
        const data = buildDashboardBackupData(timestamp);
        
        const fileContent = JSON.stringify(data);
        const metadata = {
          name: CONFIG.GOOGLE.SAVE_FILE_NAME,
          mimeType: 'application/json'
        };

        if (!this.saveFileId) {
          metadata.parents = ['appDataFolder'];
        }

        const boundary = `dashboard_pro_${Date.now().toString(16)}_${Math.random().toString(16).slice(2)}`;
        const multipartBody = new Blob([
          `--${boundary}\r\n`,
          'Content-Type: application/json; charset=UTF-8\r\n\r\n',
          JSON.stringify(metadata),
          '\r\n',
          `--${boundary}\r\n`,
          'Content-Type: application/json\r\n\r\n',
          fileContent,
          '\r\n',
          `--${boundary}--\r\n`,
        ], { type: `multipart/related; boundary=${boundary}` });
        const method = this.saveFileId ? 'PATCH' : 'POST';
        const resourcePath = this.saveFileId
          ? `files/${encodeURIComponent(this.saveFileId)}`
          : 'files';
        const url = `https://www.googleapis.com/upload/drive/v3/${resourcePath}?uploadType=multipart`;
        this.setUploadState('busy', 'Uploading dashboard…');

        const val = await this.driveJsonRequest(url, {
          method,
          headers: { 'Content-Type': `multipart/related; boundary=${boundary}` },
          body: multipartBody,
        }, 30_000);

        if (!this.saveFileId && val.id) this.saveFileId = val.id;
        localStorage.setItem(LOCAL_META_KEYS.LAST_SYNCED, String(timestamp));
        localStorage.removeItem(LOCAL_META_KEYS.CLOUD_PUSH_ON_START);
        this.log('Upload complete');
        return true;
      } catch (e) {
        console.error('Cloud Save Error:', e);
        const authorizationError = this.isDriveAuthorizationError(e);
        const msg = authorizationError
          ? 'Reconnect Google Drive to resume cloud sync'
          : this.describeDriveError(e, 'Save failed');
        if (authorizationError) this.clearAuthorizationForReconnect();
        this.log(msg, true);
        return false;
      } finally {
        this.isSaving = false;
        if (this.pendingSave && this.accessToken && this.automaticSyncReady && !this.initialSyncInProgress) {
          this.scheduleSave();
        }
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
        const query = new URLSearchParams({
          q: `name = '${CONFIG.GOOGLE.SAVE_FILE_NAME}' and 'appDataFolder' in parents and trashed = false`,
          spaces: 'appDataFolder',
          fields: 'files(id,name,modifiedTime)',
          orderBy: 'modifiedTime desc',
          pageSize: '1',
        });
        const listResult = await this.driveJsonRequest(
          `https://www.googleapis.com/drive/v3/files?${query}`,
          {},
          15_000
        );
        const files = listResult?.files;
        if (files && files.length > 0) {
          const cloudFile = files[0];
          this.saveFileId = cloudFile.id;
          const data = await this.driveJsonRequest(
            `https://www.googleapis.com/drive/v3/files/${encodeURIComponent(this.saveFileId)}?alt=media`,
            {},
            20_000
          );
          this.isRestoring = true;

          if (!data || typeof data !== 'object' || Array.isArray(data)) {
            throw new Error('The cloud dashboard file is not valid.');
          }

          const remoteTs = this.getRemoteTimestamp(data, cloudFile);
          const localTs = this.readTimestamp(LOCAL_META_KEYS.LAST_MODIFIED);
          const decision = force ? 'cloud-newer' : this.compareTimestamps(localTs, remoteTs);

          if (decision === 'local-newer') {
            this.isRestoring = false;
            this.log('This device is newer; cloud restore skipped');
            return {
              found: true,
              applied: false,
              reason: 'local-newer',
              localTimestamp: localTs,
              remoteTimestamp: remoteTs,
            };
          }

          if (decision === 'in-sync') {
            this.pendingSave = false;
            this.isRestoring = false;
            if (remoteTs > 0) localStorage.setItem(LOCAL_META_KEYS.LAST_SYNCED, String(remoteTs));
            localStorage.removeItem(LOCAL_META_KEYS.CLOUD_PUSH_ON_START);
            this.log('Cloud and this device are up to date');
            return {
              found: true,
              applied: false,
              reason: 'in-sync',
              localTimestamp: localTs,
              remoteTimestamp: remoteTs,
            };
          }

          // Older dashboard backups did not contain their own timestamp. Use
          // Drive's modifiedTime so applying one does not pretend it changed now.
          const cloudData = Number.isFinite(Number(data.timestamp)) && Number(data.timestamp) > 0
            ? data
            : { ...data, timestamp: remoteTs };
          const shouldUploadServerAccess = ServerWidgetAccess.importCloudState(cloudData.serverWidgetAccess);
          applySettingsData(cloudData, { source: 'cloud' });
          this.pendingSave = shouldUploadServerAccess;
          if (remoteTs > 0) localStorage.setItem(LOCAL_META_KEYS.LAST_SYNCED, String(remoteTs));
          localStorage.removeItem(LOCAL_META_KEYS.CLOUD_PUSH_ON_START);
          this.isRestoring = false;
          this.log(force ? 'Cloud copy restored' : 'Google Drive was newer; this device updated');
          return {
            found: true,
            applied: true,
            reason: 'cloud-newer',
            localTimestamp: localTs,
            remoteTimestamp: remoteTs,
          };
        } else {
          this.log('No cloud save found');
          return { found: false, applied: false };
        }
      } catch (e) {
        console.error('Cloud Load Error:', e);
        const authorizationError = this.isDriveAuthorizationError(e);
        const msg = authorizationError
          ? 'Reconnect Google Drive to resume cloud sync'
          : this.describeDriveError(e, 'Cloud sync failed');
        if (authorizationError) this.clearAuthorizationForReconnect();
        this.log(msg, true);
        return {
          found: false,
          applied: false,
          error: true,
          authorizationExpired: authorizationError,
          errorMessage: msg,
        };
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
      
      window[callbackName] = (data) => {
        delete window[callbackName];
        document.body.removeChild(document.getElementById(callbackName));
        resolve(data[1] || []);
      };

      const script = document.createElement('script');
      script.src = `https://suggestqueries.google.com/complete/search?client=firefox&q=${encodeURIComponent(query)}&callback=${callbackName}`;
      script.id = callbackName;
      script.onerror = () => {
        delete window[callbackName];
        if (document.getElementById(callbackName)) document.body.removeChild(document.getElementById(callbackName));
        resolve([]);
      };
      document.body.appendChild(script);
    });
  };

  const displaySuggestions = (suggestions) => {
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
  searchInput.addEventListener('input', (e) => {
    originalSearchQuery = e.target.value;
    clearTimeout(debounceTimer);
    debounceTimer = setTimeout(async () => {
      const query = e.target.value.trim();
      const suggestions = await fetchSuggestions(query);
      displaySuggestions(suggestions);
      suggestionIndex = -1;
    }, 200);
  });

  searchInput.addEventListener('focus', async () => {
    originalSearchQuery = searchInput.value;
    const query = searchInput.value.trim();
    if (query) {
      const suggestions = await fetchSuggestions(query);
      displaySuggestions(suggestions);
    }
  });

  searchInput.addEventListener("keydown", (e) => {
    const items = resultsContainer.querySelectorAll('.autocomplete-item');
    
    if (e.key === "Enter") {
      e.preventDefault();
      if (suggestionIndex > -1) {
        items[suggestionIndex].click();
      } else {
        performSearch(searchInput.value.trim());
      }
      resultsContainer.style.display = 'none';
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
      resultsContainer.style.display = 'none';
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

  function resolvePlexPointServiceUrl(name, value) {
    const normalizedName = String(name || '').trim().toLowerCase().replace(/[^a-z0-9]+/g, ' ');
    const namedUrls = [
      { pattern: /\bfile\s*flows?\b/, url: 'https://fileflow.plexpoint.uk' },
      { pattern: /\bfirefox\b/, url: 'https://firefox.plexpoint.uk' },
      { pattern: /\b(?:docker|portainer)\b/, url: 'https://docker.plexpoint.uk' },
      { pattern: /^plex$|\bplex media\b/, url: 'https://plex.plexpoint.uk' },
      { pattern: /\bimmich\b/, url: 'https://immich.plexpoint.uk' },
      { pattern: /\bminecraft\b|\bcrafty\b/, url: 'https://minecraft.plexpoint.uk' },
      { pattern: /\bwizarr\b/, url: 'https://wizarr.plexpoint.uk' },
      { pattern: /\btautulli\b/, url: 'https://tautulli.plexpoint.uk' },
      { pattern: /\bradarr\b/, url: 'https://radarr.plexpoint.uk' },
      { pattern: /\bsonarr\b/, url: 'https://sonarr.plexpoint.uk' },
      { pattern: /\bprowlarr\b/, url: 'https://prowlarr.plexpoint.uk' },
      { pattern: /\bjelly(?:fin)?\b/, url: 'https://jelly.plexpoint.uk' },
      { pattern: /\b(?:qbittorrent|torrent)\b/, url: 'https://torrent.plexpoint.uk' },
      { pattern: /\bcloudflare\b|\bcloudflared\b/, url: 'https://cloudflare.plexpoint.uk' },
      { pattern: /\b(?:zima\s*os|plexpoint dashboard|server dashboard)\b/, url: 'https://dash.plexpoint.uk' },
      { pattern: /\b(?:overseerr|seerr|media requests?|request)\b/, url: 'https://request.plexpoint.uk' },
      { pattern: /\b(?:open webui|custom ai|local ai)\b/, url: 'https://ai.plexpoint.uk' },
      { pattern: /\bnextcloud\b/, url: 'https://nextcloud.plexpoint.uk' },
      { pattern: /\bskyblock\b/, url: 'https://skyblock.plexpoint.uk' },
      { pattern: /\bchill\b/, url: 'https://chill.plexpoint.uk' },
      { pattern: /\bbedrock\b/, url: 'https://bedrock.plexpoint.uk' },
      { pattern: /\b(?:vr|virtual reality)\b/, url: 'https://vr.plexpoint.uk' },
      { pattern: /\b(?:convertx|convert)\b/, url: 'https://convert.plexpoint.uk' },
      { pattern: /\b(?:romm|emulator)\b/, url: 'https://emulator.plexpoint.uk' },
      { pattern: /\bcreate\b/, url: 'https://create.plexpoint.uk' },
    ];
    const named = namedUrls.find((entry) => entry.pattern.test(normalizedName));
    if (named) return named.url;

    try {
      const parsed = new URL(normalizeDashboardUrl(value));
      if (!['192.168.0.151', '10.247.0.1', 'localhost'].includes(parsed.hostname)) return value;
      const byPort = {
        5800: 'https://firefox.plexpoint.uk', 9000: 'https://docker.plexpoint.uk', 32400: 'https://plex.plexpoint.uk',
        2283: 'https://immich.plexpoint.uk', 8111: 'https://minecraft.plexpoint.uk', 5690: 'https://wizarr.plexpoint.uk',
        8181: 'https://tautulli.plexpoint.uk', 7878: 'https://radarr.plexpoint.uk', 8989: 'https://sonarr.plexpoint.uk',
        9696: 'https://prowlarr.plexpoint.uk', 8097: 'https://jelly.plexpoint.uk', 8080: 'https://torrent.plexpoint.uk',
        14333: 'https://cloudflare.plexpoint.uk', 100: 'https://dash.plexpoint.uk', 5055: 'https://request.plexpoint.uk',
        25581: 'https://create.plexpoint.uk', 3050: 'https://ai.plexpoint.uk', 10081: 'https://nextcloud.plexpoint.uk',
        25566: 'https://skyblock.plexpoint.uk', 25578: 'https://chill.plexpoint.uk', 19132: 'https://bedrock.plexpoint.uk',
        25580: 'https://vr.plexpoint.uk', 3000: 'https://convert.plexpoint.uk', 8285: 'https://emulator.plexpoint.uk',
        19200: 'https://fileflow.plexpoint.uk',
      };
      return byPort[parsed.port] || value;
    } catch {
      return value;
    }
  }

  function normalizeApps(rawApps, options = {}) {
    const list = Array.isArray(rawApps) ? rawApps : [];
    const seenIds = new Set();
    const normalized = [];
    const allowEmpty = options?.allowEmpty === true;

    list.forEach((app, index) => {
      if (!app || typeof app !== 'object') return;

      const name = String(app.name || '').trim() || `App ${index + 1}`;
      const url = normalizeDashboardUrl(resolvePlexPointServiceUrl(name, app.url)) || ONE_BUTTON_DEFAULT_APP.url;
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
      const url = normalizeDashboardUrl(resolvePlexPointServiceUrl(name, site.url));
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
    localStorage.setItem(STORAGE_KEYS.MODE_APPS[mode], JSON.stringify(APPS));
    localStorage.setItem(STORAGE_KEYS.MODE_SITES[mode], JSON.stringify(SITES));
  }

  // ------------------------------
  // SETTINGS PANEL
  // ------------------------------

  const DASHBOARD_DESIGNS_KEY = 'dashboard_designs_v1';
  const DASHBOARD_PREVIEW_MAX_LENGTH = 900000;

  function sanitizeDashboardPreview(value) {
    const preview = String(value || '').trim();
    if (!preview || preview.length > DASHBOARD_PREVIEW_MAX_LENGTH) return '';
    return /^data:image\/(?:png|jpe?g|webp|avif);base64,[a-z0-9+/=]+$/i.test(preview) ? preview : '';
  }

  function sanitizeDashboardDesignList(list) {
    if (!Array.isArray(list)) return [];
    return list
      .filter((item) => item && typeof item === 'object' && item.id && item.name && item.data)
      .map((item) => {
        const includesRaw = item.includes && typeof item.includes === 'object' ? item.includes : {};
        return {
          id: String(item.id),
          name: String(item.name),
          scope: item.scope === 'page' ? 'page' : 'legacy-page',
          sourcePageName: String(item.sourcePageName || item?.data?.pageName || ''),
          createdAt: item.createdAt || new Date().toISOString(),
          updatedAt: item.updatedAt || item.createdAt || new Date().toISOString(),
          includes: {
            links: includesRaw.links !== false,
            widgets: includesRaw.widgets !== false,
          },
          data: item.data,
          preview: sanitizeDashboardPreview(item.preview),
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

  function getDesignModeBadge(design) {
    return { text: 'Page', className: 'design-badge--advanced' };
  }

  function getProtectedWidgetTypesFromPageState(rawState) {
    const state = rawState?.state && typeof rawState.state === 'object' ? rawState.state : rawState;
    if (!state || typeof state !== 'object') return new Set();
    const layout = state.widgetLayout && typeof state.widgetLayout === 'object' && !Array.isArray(state.widgetLayout)
      ? state.widgetLayout
      : {};
    const settings = state.widgetSettings && typeof state.widgetSettings === 'object' && !Array.isArray(state.widgetSettings)
      ? state.widgetSettings
      : {};
    const widgetIds = new Set([...Object.keys(layout), ...Object.keys(settings)]);
    const protectedTypes = new Set();

    widgetIds.forEach((widgetId) => {
      const inferredType = OneButtonEditor.getUtilityWidgetTypeFromId(widgetId);
      if (ServerWidgetAccess.isProtectedType(inferredType)) protectedTypes.add(inferredType);
      const widgetSettings = settings[widgetId];
      if (!widgetSettings || typeof widgetSettings !== 'object') return;
      [widgetSettings.widgetType, widgetSettings.type].forEach((candidateType) => {
        if (ServerWidgetAccess.isProtectedType(candidateType)) protectedTypes.add(String(candidateType).trim());
      });
    });
    return protectedTypes;
  }

  function getProtectedWidgetTypesFromDesign(design) {
    return getProtectedWidgetTypesFromPageState(design?.data);
  }

  function getProtectedWidgetTypesFromImport(imported) {
    const protectedTypes = new Set();
    const addState = (state) => {
      getProtectedWidgetTypesFromPageState(state).forEach((type) => protectedTypes.add(type));
    };
    const addDesign = (design) => {
      getProtectedWidgetTypesFromDesign(design).forEach((type) => protectedTypes.add(type));
    };

    if (Array.isArray(imported)) imported.forEach(addDesign);
    if (Array.isArray(imported?.designs)) imported.designs.forEach(addDesign);
    if (Array.isArray(imported?.pages?.pages)) imported.pages.pages.forEach((page) => addState(page?.state));
    if (imported?.modes?.widgets && typeof imported.modes.widgets === 'object') addState(imported.modes.widgets);
    if (imported?.widgetLayout || imported?.widgetSettings) addState(imported);
    return protectedTypes;
  }

  function buildDesignPreviewContent(design, { compact = false } = {}) {
    const preview = sanitizeDashboardPreview(design?.preview);
    if (preview) {
      return `<img class="design-preview-image" src="${preview}" alt="Screenshot of ${escapeHtml(design?.name || 'saved page')}">`;
    }

    return `
      <div class="design-preview-empty" role="img" aria-label="No screenshot saved for this preset">
        <i class="uil uil-camera" aria-hidden="true"></i>
        <span>${compact ? 'No screenshot' : 'Apply once to add screenshot'}</span>
      </div>
    `;
  }

  function waitForDashboardPreviewAssets() {
    const waitForImages = Promise.allSettled(
      Array.from(document.querySelectorAll('#apps img, #user-profile-pic img'))
        .filter((image) => image instanceof HTMLImageElement && !image.complete)
        .map((image) => new Promise((resolve) => {
          image.addEventListener('load', resolve, { once: true });
          image.addEventListener('error', resolve, { once: true });
        }))
    );
    const timeout = new Promise((resolve) => window.setTimeout(resolve, 1800));
    const fontsReady = document.fonts?.ready instanceof Promise ? document.fonts.ready.catch(() => undefined) : Promise.resolve();
    return Promise.all([fontsReady, Promise.race([waitForImages, timeout])]);
  }

  async function loadDashboardPreviewBackground() {
    const styles = getComputedStyle(document.body);
    const backgroundImage = String(styles.backgroundImage || '');
    const sourceMatch = backgroundImage.match(/url\((?:"([^"]*)"|'([^']*)'|([^)]*))\)/i);
    const source = String(sourceMatch?.[1] || sourceMatch?.[2] || sourceMatch?.[3] || '').trim();
    if (!source) return null;

    try {
      const response = await fetch(source, { mode: 'cors', credentials: 'omit', cache: 'force-cache' });
      if (!response.ok) return null;
      const blob = await response.blob();

      if (typeof window.createImageBitmap === 'function') {
        const image = await window.createImageBitmap(blob);
        return { image, release: () => image.close?.() };
      }

      const objectUrl = URL.createObjectURL(blob);
      const image = await new Promise((resolve, reject) => {
        const candidate = new Image();
        candidate.onload = () => resolve(candidate);
        candidate.onerror = reject;
        candidate.src = objectUrl;
      });
      return { image, release: () => URL.revokeObjectURL(objectUrl) };
    } catch (error) {
      return null;
    }
  }

  function drawDashboardPreviewBackground(context, canvas, background) {
    context.fillStyle = '#000000';
    context.fillRect(0, 0, canvas.width, canvas.height);

    const image = background?.image;
    const imageWidth = Number(image?.naturalWidth || image?.width || 0);
    const imageHeight = Number(image?.naturalHeight || image?.height || 0);
    if (image && imageWidth > 0 && imageHeight > 0) {
      const coverScale = Math.max(canvas.width / imageWidth, canvas.height / imageHeight);
      const sourceWidth = canvas.width / coverScale;
      const sourceHeight = canvas.height / coverScale;
      const sourceX = Math.max(0, (imageWidth - sourceWidth) / 2);
      const sourceY = Math.max(0, (imageHeight - sourceHeight) / 2);
      context.drawImage(
        image,
        sourceX,
        sourceY,
        sourceWidth,
        sourceHeight,
        0,
        0,
        canvas.width,
        canvas.height
      );
    }

    const dimValue = Number.parseFloat(getComputedStyle(document.body).getPropertyValue('--bg-dim'));
    const dim = Number.isFinite(dimValue) ? Math.min(1, Math.max(0, dimValue)) : 0.55;
    context.fillStyle = `rgba(0,0,0,${dim})`;
    context.fillRect(0, 0, canvas.width, canvas.height);
  }

  async function captureDashboardPreview() {
    if (typeof window.html2canvas !== 'function') {
      throw new Error('Page screenshot support did not load.');
    }

    await waitForDashboardPreviewAssets();
    await new Promise((resolve) => window.requestAnimationFrame(() => window.requestAnimationFrame(resolve)));

    const viewportWidth = Math.max(320, document.documentElement.clientWidth || window.innerWidth || 1280);
    const viewportHeight = Math.max(320, document.documentElement.clientHeight || window.innerHeight || 720);
    const scale = Math.min(1, 640 / viewportWidth, 360 / viewportHeight);
    const hiddenSelectors = [
      '#settings-panel',
      '#settings-icon',
      '#widget-picker-modal',
      '#widget-settings-modal',
      '#single-button-add-btn',
      '#single-button-delete-btn',
      '#single-button-edit-btn',
      '#classic-apps-edit-banner',
      '#design-export-modal',
      '.single-settings-handle',
      '.single-resize-handle',
    ].join(',');

    const background = await loadDashboardPreviewBackground();
    const captureOptions = {
      backgroundColor: null,
      width: viewportWidth,
      height: viewportHeight,
      windowWidth: viewportWidth,
      windowHeight: viewportHeight,
      scrollX: 0,
      scrollY: 0,
      scale,
      useCORS: true,
      allowTaint: false,
      imageTimeout: 3000,
      logging: false,
      removeContainer: true,
      ignoreElements: (element) => element instanceof Element && !!element.closest(hiddenSelectors),
      onclone: (clonedDocument) => {
        clonedDocument.documentElement.style.overflow = 'hidden';
        clonedDocument.body.style.overflow = 'hidden';
        clonedDocument.body.classList.remove('one-button-edit', 'one-button-delete', 'classic-apps-edit', 'classic-sites-edit');
        clonedDocument.body.classList.add('preset-screenshot-mode');
        const captureStyles = clonedDocument.createElement('style');
        captureStyles.textContent = `
          html, body { background: transparent !important; background-image: none !important; }
          body::before { display: none !important; }
        `;
        clonedDocument.head.appendChild(captureStyles);
      },
    };
    let pageCanvas;
    try {
      pageCanvas = await window.html2canvas(document.body, captureOptions);
    } catch (primaryError) {
      console.warn('Standard page screenshot failed; retrying with browser rendering.', primaryError);
      try {
        pageCanvas = await window.html2canvas(document.body, {
          ...captureOptions,
          foreignObjectRendering: true,
        });
      } catch (fallbackError) {
        background?.release?.();
        const screenshotError = fallbackError instanceof Error
          ? fallbackError
          : new Error(String(fallbackError || 'Page screenshot failed.'));
        screenshotError.cause = primaryError;
        throw screenshotError;
      }
    }

    const canvas = document.createElement('canvas');
    canvas.width = pageCanvas.width;
    canvas.height = pageCanvas.height;
    const context = canvas.getContext('2d');
    if (!context) {
      background?.release?.();
      throw new Error('The page screenshot canvas could not be created.');
    }

    drawDashboardPreviewBackground(context, canvas, background);
    background?.release?.();
    context.drawImage(pageCanvas, 0, 0);

    let preview = canvas.toDataURL('image/webp', 0.72);
    if (!preview.startsWith('data:image/webp;base64,')) {
      preview = canvas.toDataURL('image/jpeg', 0.76);
    }
    preview = sanitizeDashboardPreview(preview);
    if (!preview) throw new Error('The page screenshot was too large to save.');
    return preview;
  }

  function buildPagePresetFromState(pageName, rawPageState, presetName = '') {
    const nowIso = new Date().toISOString();
    const sanitizedPage = DashboardPages.sanitizePage({
      name: pageName || 'Page',
      state: rawPageState,
    });
    const pageState = sanitizedPage.state;
    const data = {
      pageName: DashboardPages.sanitizeName(pageName, 'Page'),
      apps: DashboardPages.clone(pageState.apps, []),
      sites: DashboardPages.clone(pageState.sites, []),
      widgetSettings: DashboardPages.clone(pageState.widgetSettings, {}),
      widgetLayout: DashboardPages.clone(pageState.widgetLayout, {}),
      classicResponsiveLayout: pageState.classicResponsiveLayout === true,
      widgetLayoutMeta: OneButtonEditor
        ? { stridePx: Number(OneButtonEditor.snapStridePx) || 0, gapPx: Number(OneButtonEditor.snapGapPx) || 0 }
        : { stridePx: 0, gapPx: 0 },
    };

    return {
      id: `design-${Date.now().toString(16)}-${Math.random().toString(16).slice(2, 8)}`,
      name: String(presetName || ''),
      scope: 'page',
      sourcePageName: data.pageName,
      createdAt: nowIso,
      updatedAt: nowIso,
      includes: { links: true, widgets: true },
      data,
      preview: '',
    };
  }

  function buildDesignSnapshot() {
    DashboardPages.captureActivePage();
    const activePage = DashboardPages.getActivePage();
    return buildPagePresetFromState(
      activePage?.name || 'Page',
      activePage?.state || DashboardPages.readCurrentPageState()
    );
  }

  function buildPageStateFromDesign(design, targetPage) {
    const targetState = DashboardPages.clone(targetPage?.state, DashboardPages.makeBlankPageState());
    const data = design?.data && typeof design.data === 'object' ? design.data : {};
    const includesLinks = design?.includes?.links !== false;
    const includesWidgets = design?.includes?.widgets !== false;
    const sourceMode = normalizeDashboardMode(data?.settings?.dashboardMode || 'widgets');

    if (includesLinks) {
      const sourceApps = Array.isArray(data.apps) ? DashboardPages.clone(data.apps, []) : [];
      const sourceSites = Array.isArray(data.sites) ? DashboardPages.clone(data.sites, []) : [];
      if (sourceMode === 'classic') {
        targetState.apps = convertSitesToWidgetApps(sourceApps, sourceSites);
        targetState.sites = [];
      } else {
        targetState.apps = sourceApps;
        targetState.sites = sourceSites;
      }
    }

    if (includesWidgets) {
      if (sourceMode === 'classic') {
        const classicApps = Array.isArray(targetState.apps) ? targetState.apps : [];
        targetState.widgetSettings = applyClassicWidgetAppearancePreset(data.widgetSettings || {}, classicApps);
        targetState.widgetLayout = buildClassicDashboardWidgetLayout(classicApps);
        targetState.classicResponsiveLayout = true;
      } else {
        targetState.widgetSettings = data.widgetSettings && typeof data.widgetSettings === 'object' && !Array.isArray(data.widgetSettings)
          ? DashboardPages.clone(data.widgetSettings, {})
          : {};
        targetState.widgetLayout = data.widgetLayout && typeof data.widgetLayout === 'object' && !Array.isArray(data.widgetLayout)
          ? DashboardPages.clone(data.widgetLayout, {})
          : {};
        targetState.classicResponsiveLayout = data.classicResponsiveLayout === true;
      }
    }

    return DashboardPages.sanitizePage({ name: targetPage?.name || 'Page', state: targetState }).state;
  }

  let presetPreviewBackfillRunning = false;
  const presetPreviewBackfillAttempted = new Set();

  function stablePresetState(value) {
    if (Array.isArray(value)) return value.map(stablePresetState);
    if (!value || typeof value !== 'object') return value;
    return Object.keys(value)
      .sort()
      .reduce((result, key) => {
        result[key] = stablePresetState(value[key]);
        return result;
      }, {});
  }

  function scheduleMatchingPresetScreenshotBackfill(designs) {
    if (presetPreviewBackfillRunning) return;
    const activePage = DashboardPages.getActivePage();
    if (!activePage) return;

    const currentState = DashboardPages.sanitizePage({
      name: activePage.name,
      state: DashboardPages.readCurrentPageState(),
    }).state;
    const currentStateKey = JSON.stringify(stablePresetState(currentState));
    const matchingIds = (Array.isArray(designs) ? designs : [])
      .filter((design) => !sanitizeDashboardPreview(design?.preview))
      .filter((design) => !presetPreviewBackfillAttempted.has(design.id))
      .filter((design) => {
        const presetState = buildPageStateFromDesign(design, {
          name: activePage.name,
          state: DashboardPages.makeBlankPageState(),
        });
        return JSON.stringify(stablePresetState(presetState)) === currentStateKey;
      })
      .map((design) => design.id);

    if (matchingIds.length === 0) return;
    matchingIds.forEach((id) => presetPreviewBackfillAttempted.add(id));
    presetPreviewBackfillRunning = true;
    window.setTimeout(async () => {
      try {
        const preview = await captureDashboardPreview();
        const matchingIdSet = new Set(matchingIds);
        const list = loadDashboardDesigns().map((design) => (
          matchingIdSet.has(design.id) && !sanitizeDashboardPreview(design.preview)
            ? { ...design, preview }
            : design
        ));
        saveDashboardDesigns(list);
      } catch (error) {
        console.warn('Could not add a screenshot to the matching older preset.', error);
      } finally {
        presetPreviewBackfillRunning = false;
        if (settingsPanel?.classList?.contains('open')) renderDesignsUI();
      }
    }, 0);
  }

  function buildPagePresetsFromDashboardBackup(imported, filename = '') {
    const fallbackName = String(filename || 'Imported dashboard').replace(/\.json$/i, '').trim() || 'Imported dashboard';
    const importedPages = Array.isArray(imported?.pages?.pages) ? imported.pages.pages : [];
    if (importedPages.length > 0) {
      return importedPages.map((page, index) => {
        const pageName = DashboardPages.sanitizeName(page?.name, `Page ${index + 1}`);
        return buildPagePresetFromState(pageName, page?.state || {}, `${fallbackName} - ${pageName}`);
      });
    }

    if (imported?.version === 2 || imported?.globalSettings || imported?.modes) {
      const sourceMode = normalizeDashboardMode(imported?.globalSettings?.dashboardMode || 'widgets');
      const source = sourceMode === 'classic' ? imported?.modes?.classic : imported?.modes?.widgets;
      if (!source || typeof source !== 'object') return [];
      const sourceApps = Array.isArray(source.apps) ? source.apps : [];
      const sourceSites = Array.isArray(source.sites) ? source.sites : [];
      const apps = sourceMode === 'classic'
        ? convertSitesToWidgetApps(sourceApps, sourceSites)
        : DashboardPages.clone(sourceApps, []);
      const state = {
        apps,
        sites: sourceMode === 'classic' ? [] : DashboardPages.clone(sourceSites, []),
        widgetSettings: sourceMode === 'classic'
          ? applyClassicWidgetAppearancePreset(source.widgetSettings || {}, apps)
          : DashboardPages.clone(source.widgetSettings || {}, {}),
        widgetLayout: sourceMode === 'classic'
          ? buildClassicDashboardWidgetLayout(apps)
          : DashboardPages.clone(source.widgetLayout || {}, {}),
        classicResponsiveLayout: sourceMode === 'classic',
      };
      return [buildPagePresetFromState('Imported page', state, fallbackName)];
    }

    if (imported?.settings || imported?.apps || imported?.sites || imported?.widgetLayout || imported?.widgetSettings) {
      const sourceMode = normalizeDashboardMode(imported?.settings?.dashboardMode || 'widgets');
      const sourceApps = Array.isArray(imported.apps) ? imported.apps : [];
      const sourceSites = Array.isArray(imported.sites) ? imported.sites : [];
      const apps = sourceMode === 'classic'
        ? convertSitesToWidgetApps(sourceApps, sourceSites)
        : DashboardPages.clone(sourceApps, []);
      const state = {
        apps,
        sites: sourceMode === 'classic' ? [] : DashboardPages.clone(sourceSites, []),
        widgetSettings: sourceMode === 'classic'
          ? applyClassicWidgetAppearancePreset(imported.widgetSettings || {}, apps)
          : DashboardPages.clone(imported.widgetSettings || {}, {}),
        widgetLayout: sourceMode === 'classic'
          ? buildClassicDashboardWidgetLayout(apps)
          : DashboardPages.clone(imported.widgetLayout || {}, {}),
        classicResponsiveLayout: sourceMode === 'classic',
      };
      return [buildPagePresetFromState('Imported page', state, fallbackName)];
    }

    return [];
  }

  function renderDesignsUI() {
    if (!(designsListEl instanceof HTMLElement)) return;

    const designs = loadDashboardDesigns()
      .slice()
      .sort((a, b) => String(b.updatedAt || '').localeCompare(String(a.updatedAt || '')));

    if (designs.length === 0) {
      designsListEl.innerHTML = `<div class="design-empty">No page presets saved yet. Name the current page above, then select Save page preset.</div>`;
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
      const sourcePageName = DashboardPages.sanitizeName(
        design?.sourcePageName || design?.data?.pageName,
        'Imported page'
      );
      const presetApps = Array.isArray(design?.data?.apps) ? design.data.apps : [];
      const presetLayout = design?.data?.widgetLayout && typeof design.data.widgetLayout === 'object'
        ? design.data.widgetLayout
        : {};
      const presetItemIds = new Set([
        ...presetApps.map((app) => String(app?.id || '')).filter(Boolean),
        ...Object.keys(presetLayout),
      ]);
      presetItemIds.delete(ONE_BUTTON_PAGE_PREVIOUS_WIDGET_ID);
      presetItemIds.delete(ONE_BUTTON_PAGE_NEXT_WIDGET_ID);
      const itemCount = presetItemIds.size;
      left.innerHTML = `
        <div class="design-preview">
          ${buildDesignPreviewContent(design)}
        </div>
        <div class="design-item-text">
          <div class="design-item-top">
            <div class="design-item-name">${escapeHtml(design.name || 'Untitled')}</div>
            <span class="design-badge ${badge.className}">${badge.text}</span>
          </div>
          <div class="design-item-meta">${escapeHtml(formatUpdated(design.updatedAt))} &bull; From ${escapeHtml(sourcePageName)} &bull; ${itemCount} ${itemCount === 1 ? 'item' : 'items'}</div>
        </div>
      `;

      const actions = document.createElement('div');
      actions.className = 'design-item-actions';

      const targetPageSelect = document.createElement('select');
      targetPageSelect.className = 'settings-input design-target-page-select';
      targetPageSelect.setAttribute('aria-label', `Choose a page for ${String(design.name || 'this preset')}`);
      const activePageId = DashboardPages.getActivePage()?.id || '';
      DashboardPages.getPages().forEach((page) => {
        const option = document.createElement('option');
        option.value = page.id;
        option.textContent = page.id === activePageId ? `${page.name} (current)` : page.name;
        option.selected = page.id === activePageId;
        targetPageSelect.appendChild(option);
      });

      const applyBtn = document.createElement('button');
      applyBtn.type = 'button';
      applyBtn.className = 'settings-btn design-apply-btn';
      applyBtn.innerHTML = '<i class="uil uil-check"></i> Apply to page';

      const renameBtn = document.createElement('button');
      renameBtn.type = 'button';
      renameBtn.className = 'settings-btn design-icon-btn design-rename-btn';
      renameBtn.innerHTML = '<i class="uil uil-edit"></i>';
      renameBtn.title = 'Rename preset';
      renameBtn.setAttribute('aria-label', 'Rename preset');

      const deleteBtn = document.createElement('button');
      deleteBtn.type = 'button';
      deleteBtn.className = 'settings-btn danger-btn design-delete-btn';
      deleteBtn.innerHTML = '<i class="uil uil-trash-alt"></i>';
      deleteBtn.title = 'Delete preset';
      deleteBtn.setAttribute('aria-label', 'Delete preset');

      actions.appendChild(targetPageSelect);
      actions.appendChild(applyBtn);
      actions.appendChild(renameBtn);
      actions.appendChild(deleteBtn);

      row.appendChild(left);
      row.appendChild(actions);
      designsListEl.appendChild(row);

      applyBtn.addEventListener('click', async () => {
        const targetPage = DashboardPages.getPageById(targetPageSelect.value);
        if (!targetPage) {
          alert('Choose a dashboard page first.');
          return;
        }
        const protectedTypes = getProtectedWidgetTypesFromDesign(design);
        if (protectedTypes.size > 0) {
          const hasAccess = await ServerWidgetAccess.requestAccess(
            'This page preset contains private server-based widgets. Turn on admin access to apply it and load those widgets normally.'
          );
          if (!hasAccess) return;
        }
        const ok = confirm(
          `Apply preset "${design.name}" to "${targetPage.name}"?\n\n` +
          'Only that page will be replaced. Your other pages and dashboard-wide appearance will stay unchanged.'
        );
        if (!ok) return;

        const nextPageState = buildPageStateFromDesign(design, targetPage);
        DashboardPages.replacePageState(targetPage.id, nextPageState, { open: true });
        applyBtn.disabled = true;
        applyBtn.innerHTML = '<i class="uil uil-camera"></i> Taking screenshot...';

        try {
          const preview = await captureDashboardPreview();
          const list = loadDashboardDesigns();
          const idx = list.findIndex((item) => item.id === design.id);
          if (idx >= 0) {
            list[idx] = { ...list[idx], preview };
            saveDashboardDesigns(list);
          }
          renderDesignsUI();
        } catch (error) {
          console.warn('Could not refresh the preset screenshot after applying it.', error);
          applyBtn.disabled = false;
          applyBtn.innerHTML = '<i class="uil uil-check-circle"></i> Applied';
          window.setTimeout(() => {
            applyBtn.innerHTML = '<i class="uil uil-check"></i> Apply to page';
          }, 1600);
        }
      });

      renameBtn.addEventListener('click', () => {
        const nextName = prompt('Rename preset:', String(design.name || ''));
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
        if (!confirm(`Delete preset "${design.name}"?`)) return;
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
      version: 2,
      kind: 'dashboard-page-presets',
      designs: sanitizeDashboardDesignList(list),
      timestamp: Date.now(),
    };
    downloadJson("dashboard_page_presets.json", payload);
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
            <div style="font-weight:800; font-size:1.05rem; letter-spacing:0.2px; color:#fff;">Download page presets</div>
            <div style="opacity:0.7; font-size:0.85rem; margin-top:4px; color:#fff;">Choose which saved pages to include in the file.</div>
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
          <button type="button" id="design-export-go" class="settings-btn"><i class="uil uil-download-alt" aria-hidden="true"></i> Download selected pages</button>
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
      listEl.innerHTML = '<div style="padding:10px 12px; border-radius:12px; border:1px dashed rgba(255,255,255,0.18); color:rgba(255,255,255,0.70); background:rgba(255,255,255,0.04);">No presets have been saved yet.</div>';
    } else {
      designs.forEach((design) => {
        const row = document.createElement('label');
        row.style.cssText = 'display:flex; align-items:center; gap:12px; padding:10px 12px; border-radius:14px; border:1px solid rgba(255,255,255,0.10); background:rgba(255,255,255,0.03); cursor:pointer;';

        row.innerHTML = `
          <input type="checkbox" data-design-export-check="${escapeHtml(design.id)}" checked style="width:18px; height:18px; accent-color: var(--brand-color);">
          <div style="width:96px; height:54px; border-radius:12px; overflow:hidden; border:1px solid rgba(255,255,255,0.10); background:rgba(0,0,0,0.25); flex:0 0 auto;">
            ${buildDesignPreviewContent(design, { compact: true })}
          </div>
          <div style="min-width:0; display:flex; flex-direction:column; gap:4px;">
            <div style="font-weight:800; color:#fff; font-size:0.98rem; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${String(design.name || 'Untitled')}</div>
            <div style="opacity:0.65; color:#fff; font-size:0.82rem;">${getDesignModeBadge(design).text} preset</div>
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
          alert('Select at least one preset to download.');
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
    reader.onload = async (e) => {
      try {
        const imported = JSON.parse(e.target.result);
        const incoming = Array.isArray(imported) ? imported : (Array.isArray(imported?.designs) ? imported.designs : null);
        let sanitizedIncoming = Array.isArray(incoming)
          ? sanitizeDashboardDesignList(incoming)
          : buildPagePresetsFromDashboardBackup(imported, file.name);

        if (sanitizedIncoming.length === 0) {
          alert('This file does not contain any dashboard pages or page presets.');
          return;
        }

        const protectedTypes = new Set();
        sanitizedIncoming.forEach((design) => {
          getProtectedWidgetTypesFromDesign(design).forEach((type) => protectedTypes.add(type));
        });
        if (protectedTypes.size > 0) {
          const hasAccess = await ServerWidgetAccess.requestAccess(
            'This import contains private server-based widgets. Turn on admin access to import and use them. Nothing will be changed if you cancel.'
          );
          if (!hasAccess) return;
        }

        const existing = loadDashboardDesigns();
        const byId = new Map(existing.map((d) => [String(d.id), d]));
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
        alert(
          `Imported ${sanitizedIncoming.length} page preset(s). ` +
          'Choose a target page beside a preset, then select Apply to page.'
        );
      } catch (err) {
        alert('This is not a valid dashboard or page presets file.');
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
      settingsPanel.classList.toggle('is-searching', !!q);

      let visibleCount = 0;
      sections.forEach((section) => {
        const haystack = [
          section.dataset.settingsTitle,
          section.dataset.settingsDescription,
          section.textContent,
        ].filter(Boolean).join(' ').toLowerCase();
        const match = !q || haystack.includes(q);
        section.classList.toggle('settings-section-hidden', !match);
        if (match) visibleCount += 1;
      });

      const navItems = Array.from(settingsPanel.querySelectorAll('.settings-nav-item[data-settings-target]'));
      navItems.forEach((btn) => {
        const target = String(btn.dataset.settingsTarget || '').trim();
        const section = target ? document.getElementById(target) : null;
        const hidden = !(section instanceof HTMLElement) || section.classList.contains('settings-section-hidden');
        btn.hidden = !!q && hidden;
      });

      if (searchWrapper instanceof HTMLElement) {
        searchWrapper.dataset.hasQuery = q ? 'true' : 'false';
      }
      if (settingsSearchEmpty instanceof HTMLElement) {
        settingsSearchEmpty.hidden = !q || visibleCount > 0;
      }
      settingsPanel.dispatchEvent(new CustomEvent('settingsquerychange', {
        detail: { query: q, visibleCount },
      }));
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
    const sections = Array.from(settingsPanel.querySelectorAll('.settings-section'));
    const settingsMain = settingsPanel.querySelector('.settings-main');
    const pageTitle = document.getElementById('settings-page-title');
    const pageDescription = document.getElementById('settings-page-description');
    const pageIcon = document.getElementById('settings-page-icon');

    const updatePageHeader = (section) => {
      if (!(section instanceof HTMLElement)) return;
      if (pageTitle) pageTitle.textContent = section.dataset.settingsTitle || 'Settings';
      if (pageDescription) pageDescription.textContent = section.dataset.settingsDescription || '';
      if (pageIcon) {
        const icon = document.createElement('i');
        icon.className = `uil ${section.dataset.settingsIcon || 'uil-sliders-v-alt'}`;
        pageIcon.replaceChildren(icon);
      }
    };

    const setActive = (activeId) => {
      navItems.forEach((btn) => {
        const isActive = String(btn.dataset.settingsTarget || '') === activeId;
        btn.classList.toggle('is-active', isActive);
        if (isActive) btn.setAttribute('aria-current', 'true');
        else btn.removeAttribute('aria-current');
      });
      sections.forEach((section) => {
        section.classList.toggle('is-active', section.id === activeId);
      });
      settingsNav.dataset.activeId = activeId;
      updatePageHeader(document.getElementById(activeId));
      if (settingsMain instanceof HTMLElement) settingsMain.scrollTop = 0;
    };

    navItems.forEach((btn) => {
      btn.addEventListener('click', () => {
        const sectionId = String(btn.dataset.settingsTarget || '').trim();
        if (!sectionId) return;
        if (settingsSearchInput?.value && typeof settingsSearchClearQuery === 'function') {
          settingsSearchClearQuery({ focus: false });
        }
        setActive(sectionId);
      });
    });

    settingsPanel.addEventListener('settingsquerychange', (event) => {
      const query = String(event.detail?.query || '');
      if (query) {
        if (pageTitle) pageTitle.textContent = 'Search results';
        if (pageDescription) {
          const count = Number(event.detail?.visibleCount || 0);
          pageDescription.textContent = count === 1 ? '1 settings category matches your search.' : `${count} settings categories match your search.`;
        }
        if (pageIcon) pageIcon.innerHTML = '<i class="uil uil-search"></i>';
      } else {
        setActive(settingsNav.dataset.activeId || navItems[0]?.dataset.settingsTarget || '');
      }
    });

    settingsNav.dataset.bound = 'true';
    setActive(navItems[0]?.dataset.settingsTarget || '');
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
      customPicker.title = 'Choose any custom highlight colour';
      
      const colorInput = document.createElement('input');
      colorInput.type = 'color';
      colorInput.setAttribute('aria-label', 'Choose a custom dashboard highlight colour');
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
      shuffleCard.title = 'Use a different built-in wallpaper whenever the dashboard opens';
      shuffleCard.setAttribute('aria-label', 'Use a random built-in wallpaper whenever the dashboard opens');
      shuffleCard.innerHTML = `<i class="uil uil-shuffle"></i><span class="shuffle-card-label">Random</span>`;
      shuffleCard.addEventListener('click', () => {
        updateSetting('bgMode', 'shuffle');
        updateSetting('background', 'shuffle');
        setRandomBackgroundImage();
      });
      backgroundOptionsContainer.prepend(shuffleCard);
    }

    initSettingsSearchUI();
    initSettingsNavUI();
    ServerWidgetAccess.bindSettings();
    DashboardPages.renderSettings();

    if (addPageBtn instanceof HTMLButtonElement && addPageBtn.dataset.bound !== 'true') {
      const addRequestedPage = () => {
        const requestedName = newPageNameInput instanceof HTMLInputElement ? newPageNameInput.value : '';
        DashboardPages.addPage(requestedName);
        if (newPageNameInput instanceof HTMLInputElement) newPageNameInput.value = '';
      };
      addPageBtn.addEventListener('click', addRequestedPage);
      if (newPageNameInput instanceof HTMLInputElement) {
        newPageNameInput.addEventListener('keydown', (event) => {
          if (event.key !== 'Enter') return;
          event.preventDefault();
          addRequestedPage();
        });
      }
      addPageBtn.dataset.bound = 'true';
    }

    if (exportDesignsBtn instanceof HTMLButtonElement && exportDesignsBtn.dataset.bound !== 'true') {
      exportDesignsBtn.addEventListener('click', openDesignExportModal);
      exportDesignsBtn.dataset.bound = 'true';
    }
    if (importDesignsInput instanceof HTMLInputElement && importDesignsInput.dataset.bound !== 'true') {
      importDesignsInput.addEventListener('change', importDesignsOnly);
      importDesignsInput.dataset.bound = 'true';
    }

    if (designSaveBtn instanceof HTMLButtonElement && designSaveBtn.dataset.bound !== 'true') {
      designSaveBtn.addEventListener('click', async () => {
        const name = String(designNameInput?.value || '').trim();
        if (!name) {
          alert('Enter a name for this preset first.');
          return;
        }

        const list = loadDashboardDesigns();
        const existingIdx = list.findIndex((d) => String(d.name || '').trim().toLowerCase() === name.toLowerCase());
        if (existingIdx >= 0) {
          const activePageName = DashboardPages.getActivePage()?.name || 'current page';
          const ok = confirm(`Replace the existing page preset "${list[existingIdx].name}" with "${activePageName}"?`);
          if (!ok) return;
        }

        const originalButtonHtml = designSaveBtn.innerHTML;
        designSaveBtn.disabled = true;
        designSaveBtn.innerHTML = '<i class="uil uil-camera"></i> Taking screenshot...';

        try {
          const snapshot = buildDesignSnapshot();
          snapshot.name = name;
          snapshot.preview = await captureDashboardPreview();

          if (existingIdx >= 0) {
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
                ? 'The preset was saved, but browser storage was too full to keep its screenshot.'
                : 'Could not save this page preset because browser storage is full. Remove an older preset or any large widget images, then try again.'
            );
          }

          if (designNameInput instanceof HTMLInputElement) designNameInput.value = '';
          renderDesignsUI();
        } catch (error) {
          console.warn('Could not capture the preset screenshot.', error);
          alert('I could not take a screenshot of this page. Wait for the dashboard to finish loading, then try saving the preset again.');
        } finally {
          designSaveBtn.disabled = false;
          designSaveBtn.innerHTML = originalButtonHtml;
        }
      });
      designSaveBtn.dataset.bound = 'true';
    }

    // Event Listeners
    settingsIcon.addEventListener('click', () => {
      renderLinkManagementUI();
      renderDesignsUI();
      DashboardPages.renderSettings();
      if (settingsPanelContent) settingsPanelContent.scrollTop = 0;
      const settingsMain = settingsPanel?.querySelector?.('.settings-main');
      if (settingsMain instanceof HTMLElement) settingsMain.scrollTop = 0;
      OneButtonEditor.closeWidgetSettingsPanel();
      ServerWidgetAccess.renderSettings();
      settingsPanel.classList.add('open');
      settingsPanel.setAttribute('aria-hidden', 'false');
      if (typeof settingsSearchApplyQuery === 'function') settingsSearchApplyQuery(settingsSearchInput?.value || '');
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
      cloudSection.className = 'settings-cloud-card';
      cloudSection.style.cssText = 'margin-bottom: 15px; background: rgba(255,255,255,0.04); padding: 20px; border-radius: 16px; border: 1px solid rgba(255,255,255,0.06); display: flex; flex-direction: column; gap: 15px;';
      cloudSection.innerHTML = `
        <div style="display:flex; justify-content:space-between; align-items:center;">
          <div style="display:flex; align-items:center; gap:12px;">
            <div style="width: 42px; height: 42px; border-radius: 12px; background: rgba(66, 133, 244, 0.1); display: flex; align-items: center; justify-content: center; color: #4285f4; border: 1px solid rgba(66, 133, 244, 0.2);">
                <img src="https://upload.wikimedia.org/wikipedia/commons/c/c1/Google_%22G%22_logo.svg" width="24" height="24">
            </div>
            <div>
                <div style="font-weight:600; font-size: 1rem; color: #fff;">Automatic Google Drive sync</div>
                <div id="cloud-status-text" style="font-size: 0.8rem; opacity: 0.6;">Not connected — changes stay on this device</div>
            </div>
          </div>
        </div>

        <div class="cloud-automatic-note"><i class="uil uil-sync" aria-hidden="true"></i><span><strong>Normally, you do not need to press anything.</strong><small>After sign-in, the dashboard compares this device with Google Drive and uses whichever copy was changed most recently.</small></span></div>
        
        <div id="cloud-user-card" style="display:none; background: rgba(255,255,255,0.05); padding: 12px; border-radius: 12px; align-items: center; gap: 12px; border: 1px solid rgba(255,255,255,0.05);">
            <!-- Injected via JS -->
        </div>

        <div class="cloud-manual-actions">
          <button id="cloud-upload-btn" class="settings-btn cloud-action-btn" type="button" style="display:none;">
            <i class="uil uil-cloud-upload" aria-hidden="true"></i>
            <span><strong>Save this device to the cloud now</strong><small>Immediately upload this browser's current dashboard.</small></span>
          </button>
          <button id="cloud-sync-btn" class="settings-btn cloud-action-btn" type="button" style="display:none;">
            <i class="uil uil-sync" aria-hidden="true"></i>
            <span><strong>Check and use the newest copy</strong><small>Compare both last-modified times, then update the older copy.</small></span>
          </button>
        </div>
        <div id="cloud-upload-progress" class="cloud-upload-progress" data-state="idle" hidden role="status" aria-live="polite">
          <div class="cloud-upload-progress-track"><span></span></div>
          <span class="cloud-upload-progress-label"></span>
        </div>
        
        <button id="cloud-auth-btn" style="width:100%; padding:12px; background: #fff; color: #1f1f1f; border: none; border-radius: 8px; font-weight:600; cursor:pointer; display:flex; align-items:center; justify-content:center; gap:10px; transition: all 0.2s; font-size: 0.9rem;">
            <img src="https://upload.wikimedia.org/wikipedia/commons/c/c1/Google_%22G%22_logo.svg" width="18" height="18"> 
            <span>Connect Google Drive</span>
        </button>
        <style>
            .uil-sync.spinning { animation: spin 1s linear infinite; }
            @keyframes spin { 100% { transform: rotate(360deg); } }
        </style>
      `;
      const backupActions = exportSettingsBtn.parentNode;
      const backupLabel = backupActions.previousElementSibling?.classList?.contains('settings-field-label')
        ? backupActions.previousElementSibling
        : backupActions;
      backupActions.parentNode.insertBefore(cloudSection, backupLabel);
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
      const legacyIconHeading = iconSizeSlider.previousElementSibling;
      const legacyIconSubtitle = iconSizeSlider.nextElementSibling;
      
      // 1. Time Format Section (Separate)
      const timeFormatWrapper = document.createElement('div');
      timeFormatWrapper.className = 'settings-control-card settings-time-format-card';
      timeFormatWrapper.style.marginTop = '15px';
      timeFormatWrapper.innerHTML = `
        <div>
            <label class="settings-control-heading">How should the clock write the time?</label>
            <div class="settings-control-help">This changes the large clock and other times shown around the dashboard.</div>
            <div style="display:flex; background:rgba(255,255,255,0.1); border-radius:6px; padding:4px;">
                <button id="tf-12" style="flex:1; border:none; background:transparent; color:#fff; padding:8px; cursor:pointer; border-radius:4px; transition: background 0.2s;">12-hour <small>(7:30 PM)</small></button>
                <button id="tf-24" style="flex:1; border:none; background:transparent; color:#fff; padding:8px; cursor:pointer; border-radius:4px; transition: background 0.2s;">24-hour <small>(19:30)</small></button>
            </div>
        </div>
      `;

      // 2. Row 1: Controls (Icon Size | Grid Size)
      const slidersRow = document.createElement('div');
      slidersRow.className = 'settings-control-card settings-control-row';
      slidersRow.style.cssText = 'display: flex; align-items: center; justify-content: space-between; gap: 20px; margin-top: 15px; background: rgba(255,255,255,0.04); padding: 20px; border-radius: 16px; border: 1px solid rgba(255,255,255,0.06);';

      // Icon Size
      const sliderGroup = document.createElement('div');
      sliderGroup.style.cssText = 'display: flex; flex-direction: column; flex: 1; min-width: 100px;';
      sliderGroup.innerHTML = '<label class="settings-control-heading">Shortcut logo size</label><div class="settings-control-help">Makes the logo inside each website tile smaller or larger.</div>';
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
      gridSizeGroup.innerHTML = '<label class="settings-control-heading">Widget grid size</label><div class="settings-control-help">Every widget edge uses this single square grid. Changing it realigns widgets across every dashboard page.</div>';
      const gridSizeSelect = document.createElement('select');
      gridSizeSelect.id = 'grid-size-select';
      gridSizeSelect.className = 'settings-input';
      gridSizeSelect.innerHTML = `
        <option value="1">Large steps — easiest to line up</option>
        <option value="0.5">Medium steps — recommended</option>
        <option value="0.2">Small steps — more precise</option>
        <option value="0.1">Tiny steps — very precise</option>
        <option value="0">Free movement — no snapping</option>
      `;
      gridSizeSelect.value = String(OneButtonEditor.normalizeGridScale(currentSettings.gridSize ?? 0.5));
      gridSizeSelect.addEventListener('change', (e) => updateSetting('gridSize', Number(e.target.value)));
      gridSizeGroup.appendChild(gridSizeSelect);
      slidersRow.appendChild(gridSizeGroup);

      // 3. Row 2: dashboard visibility and clock appearance
      const togglesRow = document.createElement('div');
      togglesRow.className = 'settings-control-card settings-control-row';
      togglesRow.style.cssText = 'display: flex; align-items: center; justify-content: space-evenly; gap: 10px; margin-top: 10px; background: rgba(255,255,255,0.04); padding: 20px; border-radius: 16px; border: 1px solid rgba(255,255,255,0.06);';

      // Color Clock
      const clockGroup = document.createElement('div');
      clockGroup.style.cssText = 'display: flex; flex-direction: column; align-items: center; gap: 8px; flex:1; text-align:center;';
      clockGroup.innerHTML = `
        <label class="settings-control-heading">Use the highlight colour for the clock</label>
        <div class="settings-control-help">Off keeps the clock text white. On uses the colour chosen on the Colours page.</div>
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
      footerGroup.style.cssText = 'display: flex; flex-direction: column; align-items: center; gap: 8px; flex:1; text-align:center;';
      footerGroup.innerHTML = `
    <label class="settings-control-heading">Hide the information section at the bottom</label>
    <div class="settings-control-help">Removes the Dashboard Pro description shown below your widgets.</div>
    <label class="switch" style="position: relative; display: inline-block; width: 44px; height: 24px;">
        <input type="checkbox" id="hide-footer-toggle" style="opacity: 0; width: 0; height: 0;">
        <span class="slider round" style="position: absolute; cursor: pointer; top: 0; left: 0; right: 0; bottom: 0; background-color: rgba(255,255,255,0.15); transition: .3s; border-radius: 24px;"></span>
    </label>
  `;
  togglesRow.appendChild(footerGroup);

      // 4. Row 3: Icon label styling
      const labelsRow = document.createElement('div');
      labelsRow.className = 'settings-control-card settings-control-row';
      labelsRow.style.cssText = 'display: flex; align-items: center; justify-content: space-evenly; gap: 12px; margin-top: 10px; background: rgba(255,255,255,0.04); padding: 20px; border-radius: 16px; border: 1px solid rgba(255,255,255,0.06); flex-wrap: wrap;';

      // Label visibility
      const labelVisibilityGroup = document.createElement('div');
      labelVisibilityGroup.style.cssText = 'display: flex; flex-direction: column; flex: 1; min-width: 140px; gap: 8px;';
      labelVisibilityGroup.innerHTML = '<label class="settings-control-heading">When should shortcut names appear?</label><div class="settings-control-help">Controls names such as YouTube, Amazon and Gmail beneath their logos.</div>';
      const labelVisibilitySelect = document.createElement('select');
      labelVisibilitySelect.id = 'icon-label-visibility-select';
      labelVisibilitySelect.className = 'settings-input';
      labelVisibilitySelect.innerHTML = `
        <option value="always">Always show names</option>
        <option value="hover">Only show names when hovering</option>
        <option value="hidden">Never show names</option>
      `;
      labelVisibilitySelect.value = String(currentSettings.iconLabelVisibility || 'always');
      labelVisibilitySelect.addEventListener('change', (e) => updateSetting('iconLabelVisibility', e.target.value));
      labelVisibilityGroup.appendChild(labelVisibilitySelect);
      labelsRow.appendChild(labelVisibilityGroup);

      // Bubble toggle
      const bubbleGroup = document.createElement('div');
      bubbleGroup.style.cssText = 'display: flex; flex-direction: column; align-items: center; gap: 8px; min-width: 150px; text-align:center;';
      bubbleGroup.innerHTML = `
        <label class="settings-control-heading">Background behind shortcut names</label>
        <div class="settings-control-help">Adds a dark shape behind each name so it is easier to read.</div>
        <label class="switch" style="position: relative; display: inline-block; width: 44px; height: 24px;">
            <input type="checkbox" id="icon-label-bubble-toggle" style="opacity: 0; width: 0; height: 0;">
            <span class="slider round" style="position: absolute; cursor: pointer; top: 0; left: 0; right: 0; bottom: 0; background-color: rgba(255,255,255,0.15); transition: .3s; border-radius: 24px;"></span>
        </label>
      `;
      labelsRow.appendChild(bubbleGroup);

      // Text color
      const labelColorGroup = document.createElement('div');
      labelColorGroup.style.cssText = 'display: flex; flex-direction: column; align-items: center; gap: 8px; min-width: 140px; text-align:center;';
      labelColorGroup.innerHTML = '<label class="settings-control-heading">Shortcut name colour</label><div class="settings-control-help">Changes the colour of names beneath shortcut logos.</div>';
      const labelColorInput = document.createElement('input');
      labelColorInput.type = 'color';
      labelColorInput.id = 'icon-label-color-input';
      labelColorInput.setAttribute('aria-label', 'Shortcut name colour');
      labelColorInput.value = String(currentSettings.iconLabelColor || '#ffffff');
      labelColorInput.style.cssText = 'width: 44px; height: 28px; border: 1px solid rgba(255,255,255,0.18); background: transparent; border-radius: 8px; padding: 0; cursor: pointer;';
      labelColorInput.addEventListener('input', (e) => updateSetting('iconLabelColor', e.target.value));
      labelColorGroup.appendChild(labelColorInput);
      labelsRow.appendChild(labelColorGroup);

      // Text size
      const labelSizeGroup = document.createElement('div');
      labelSizeGroup.style.cssText = 'display: flex; flex-direction: column; flex: 1; min-width: 140px; gap: 8px;';
      labelSizeGroup.innerHTML = '<label class="settings-control-heading">Shortcut name size</label><div class="settings-control-help">Makes names beneath shortcut logos smaller or larger.</div>';
      const labelSizeSlider = document.createElement('input');
      labelSizeSlider.type = 'range';
      labelSizeSlider.id = 'icon-label-size-slider';
      labelSizeSlider.setAttribute('aria-label', 'Shortcut name size');
      labelSizeSlider.min = '0.55';
      labelSizeSlider.max = '1.1';
      labelSizeSlider.step = '0.01';
      labelSizeSlider.value = String(Number(currentSettings.iconLabelSize) || 0.72);
      labelSizeSlider.style.width = '100%';
      labelSizeSlider.style.accentColor = 'var(--brand-color)';
      labelSizeSlider.addEventListener('input', (e) => updateSetting('iconLabelSize', Number(e.target.value)));
      labelSizeGroup.appendChild(labelSizeSlider);
      labelsRow.appendChild(labelSizeGroup);

      // Keep every generated display control inside the Display settings page.
      // The old heading/description are replaced by the clearer grouped card.
      if (legacyIconHeading instanceof HTMLElement) legacyIconHeading.hidden = true;
      if (legacyIconSubtitle instanceof HTMLElement) legacyIconSubtitle.hidden = true;
      originalSliderParent.append(timeFormatWrapper, slidersRow, togglesRow, labelsRow);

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
    applySetting('background', currentSettings.background);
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
        document.querySelectorAll('#apps .one-button-alarm-widget[data-id]').forEach((alarmWidgetEl) => {
          OneButtonEditor.applyWidgetSettings(alarmWidgetEl);
        });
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

    startBackgroundCycle();

    Object.entries(currentSettings).forEach(([key, value]) => applySetting(key, value));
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
             if (!document.body.style.backgroundImage) setRandomBackgroundImage();
          } else {
             setRandomBackgroundImage(); // Set one immediately
             bgCycleIntervalId = setInterval(setRandomBackgroundImage, parseInt(interval));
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
              bgCycleIntervalId = setInterval(pickRandomCustom, parseInt(interval));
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

  function buildDashboardBackupData(timestamp = Date.now()) {
    DashboardPages.captureActivePage();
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
    const pages = DashboardPages.exportState();

    return {
      version: DASHBOARD_BACKUP_SCHEMA_VERSION,
      type: 'dashboard-backup',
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
        },
      },
      chatHistory: AI_Chat.chatHistories,
      designs,
      pages,
      serverWidgetAccess: ServerWidgetAccess.exportCloudState(),
      timestamp,
    };
  }

  function exportSettings() {
    const settingsToExport = buildDashboardBackupData();
    const backupBlob = new Blob([JSON.stringify(settingsToExport, null, 2)], { type: 'application/json' });
    const downloadUrl = URL.createObjectURL(backupBlob);
    const downloadAnchorNode = document.createElement('a');
    downloadAnchorNode.setAttribute('href', downloadUrl);
    downloadAnchorNode.setAttribute('download', 'dashboard_settings.json');
    document.body.appendChild(downloadAnchorNode);
    downloadAnchorNode.click();
    downloadAnchorNode.remove();
    window.setTimeout(() => URL.revokeObjectURL(downloadUrl), 0);
  }

  function resetUnifiedDashboard() {
    const confirmed = confirm(
      'Reset everything and return to the default dashboard?\n\nThis removes all pages, shortcuts, widget layouts, presets, appearance settings, and local chat history from this browser. Download a backup file first if you may want them later.'
    );
    if (!confirmed) return;

    localStorage.setItem(STORAGE_KEYS.GLOBAL_SETTINGS, JSON.stringify({ dashboardMode: 'widgets' }));
    localStorage.removeItem(DASHBOARD_PAGES_KEY);
    seedDefaultDashboardWidgets();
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
  
  function getAppliedSettingsTimestamp(imported, source) {
    const importedTimestamp = Number(imported?.timestamp);
    if (source === 'cloud' && Number.isFinite(importedTimestamp) && importedTimestamp > 0) {
      return importedTimestamp;
    }
    return Date.now();
  }

  function applySettingsData(imported, options = {}) {
    if (!imported) return;
    const source = options.source === 'cloud' ? 'cloud' : 'file';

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

        const importedWidgetApps = Array.isArray(widgets.apps) ? widgets.apps : [];
        const importedWidgetSites = Array.isArray(widgets.sites) ? widgets.sites : [];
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

      if (imported.pages && typeof imported.pages === 'object') {
        DashboardPages.importState(imported.pages);
      } else {
        // Older backups and presets contain one dashboard only. Apply that
        // dashboard to the currently open page without removing other pages.
        DashboardPages.captureActivePage();
      }

      if (imported.chatHistory) {
        AI_Chat.chatHistories = imported.chatHistory;
        AI_Chat.saveHistories();
        AI_Chat.currentChatIndex = Math.max(0, AI_Chat.chatHistories.length - 1);
        if (!AI_Chat.isHistoryView) AI_Chat.renderCurrentChat();
      }

      if (Array.isArray(imported.designs)) {
        saveDashboardDesigns(imported.designs);
        if (settingsPanel?.classList?.contains('open')) {
          renderDesignsUI();
        }
      }

      const appliedTimestamp = getAppliedSettingsTimestamp(imported, source);
      localStorage.setItem(LOCAL_META_KEYS.LAST_MODIFIED, String(appliedTimestamp));

      if (desiredModeToken !== currentModeToken) {
        location.reload();
        return;
      }

      // Re-load current mode data from storage into memory/UI.
      if (ONE_BUTTON_MODE) OneButtonEditor.clearRenderedPageWidgets();
      loadLinks();
      loadAllSettings();
      if (ONE_BUTTON_MODE) {
        OneButtonEditor.loadLayout();
        OneButtonEditor.alignAllPagesToGrid();
        OneButtonEditor.loadWidgetSettings();
        OneButtonEditor.ensureSavedUtilityWidgets();
      }
      rerenderAllLinks();
      OneButtonEditor.refresh();
      DashboardPages.syncDocumentState();
      DashboardPages.renderSettings();
      updateTime();
      if (weatherDataCache) renderWeatherSummaryFromCache();
      return;
    }

    const appliedTimestamp = getAppliedSettingsTimestamp(imported, source);
    localStorage.setItem(LOCAL_META_KEYS.LAST_MODIFIED, String(appliedTimestamp));

    if (imported.settings) {
      Object.keys(CONFIG.DEFAULT_SETTINGS).forEach(key => {
        if (imported.settings[key] !== undefined) updateSetting(key, imported.settings[key]);
      });
    }
    if (imported.apps) APPS = imported.apps;
    if (imported.sites) SITES = imported.sites;
    if (imported.chatHistory) {
      AI_Chat.chatHistories = imported.chatHistory;
      AI_Chat.saveHistories();
      // Reset to the latest chat
      AI_Chat.currentChatIndex = Math.max(0, AI_Chat.chatHistories.length - 1);
      if (!AI_Chat.isHistoryView) AI_Chat.renderCurrentChat();
    }
    if (imported.widgetSettings && typeof imported.widgetSettings === 'object') {
      OneButtonEditor.widgetSettingsById = imported.widgetSettings;
      OneButtonEditor.saveWidgetSettings();
    }
    if (imported.widgetLayout && typeof imported.widgetLayout === 'object' && !Array.isArray(imported.widgetLayout)) {
      const nextLayouts = {};
      Object.entries(imported.widgetLayout).forEach(([id, layout]) => {
        if (!id || !layout || typeof layout !== 'object') return;
        nextLayouts[id] = {
          x: Number(layout.x) || 0,
          y: Number(layout.y) || 0,
          w: Math.max(1, Math.round(Number(layout.w) || 1)),
          h: Math.max(1, Math.round(Number(layout.h) || 1)),
        };
      });
      OneButtonEditor.layoutById = nextLayouts;
      OneButtonEditor.saveLayout();
      if (ONE_BUTTON_MODE) {
        OneButtonEditor.ensureSavedUtilityWidgets();
      }
    }
    saveLinks();
    // Legacy single-page backups predate DashboardPages. Capture their newly
    // restored storage values so changing pages cannot immediately undo them.
    DashboardPages.captureActivePage();
    rerenderAllLinks();
    OneButtonEditor.refresh();
    updateTime();
    if (weatherDataCache) renderWeatherSummaryFromCache();
  }

  function validateDashboardBackup(imported) {
    if (!imported || typeof imported !== 'object' || Array.isArray(imported)) {
      throw new Error('This file is not a dashboard backup.');
    }

    const isUnifiedBackup = imported.type === 'dashboard-backup'
      || (imported.globalSettings && typeof imported.globalSettings === 'object')
      || (imported.modes && typeof imported.modes === 'object')
      || (imported.pages && typeof imported.pages === 'object');
    const isLegacyBackup = (imported.settings && typeof imported.settings === 'object')
      || Array.isArray(imported.apps)
      || Array.isArray(imported.sites)
      || (imported.widgetSettings && typeof imported.widgetSettings === 'object')
      || (imported.widgetLayout && typeof imported.widgetLayout === 'object');

    if (!isUnifiedBackup && !isLegacyBackup) {
      throw new Error('This JSON file does not contain dashboard settings.');
    }
  }

  function describeImportedPages(imported) {
    const pageCount = Array.isArray(imported?.pages?.pages) ? imported.pages.pages.length : 0;
    if (pageCount === 1) return 'Restored 1 page.';
    if (pageCount > 1) return `Restored ${pageCount} pages.`;
    return 'This older backup was restored onto the current page.';
  }

  function importSettings(event) {
    const file = event.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = async (e) => {
      try {
        const imported = JSON.parse(e.target.result);
        validateDashboardBackup(imported);

        // A valid receipt restores admin access without exposing or asking for
        // the original code. Missing/locked receipts never revoke local access.
        if (ServerWidgetAccess.isValidReceipt(imported.serverWidgetAccess)) {
          ServerWidgetAccess.importCloudState(imported.serverWidgetAccess);
        }

        const protectedTypes = getProtectedWidgetTypesFromImport(imported);
        if (protectedTypes.size > 0) {
          const hasAccess = await ServerWidgetAccess.requestAccess(
            'This dashboard backup contains private server-based widgets. Turn on admin access before importing it. Nothing will be changed if you cancel.'
          );
          if (!hasAccess) return;
        }
        applySettingsData(imported, { source: 'file' });
        localStorage.setItem(LOCAL_META_KEYS.CLOUD_PUSH_ON_START, '1');
        CloudManager.scheduleSave();
        alert(`Dashboard backup imported successfully.\n\n${describeImportedPages(imported)}`);
      } catch (err) {
        console.error('Dashboard import failed:', err);
        const message = err instanceof SyntaxError
          ? 'This file is not valid JSON.'
          : (err?.message || 'The dashboard backup could not be imported.');
        alert(`Import failed: ${message}`);
      } finally {
        event.target.value = '';
      }
    };
    reader.onerror = () => {
      event.target.value = '';
      alert('Import failed: The selected file could not be read.');
    };
    reader.readAsText(file);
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

    scheduleMatchingPresetScreenshotBackfill(designs);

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
      const response = await fetch(apiUrl);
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
    setWeatherWidgetLoading(true);
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          getWeatherData(position.coords.latitude, position.coords.longitude);
        },
        () => {
          setWeatherWidgetLoading(false);
          getWeatherWidgets().forEach((widgetEl) => {
            const errorEl = getWeatherErrorElement(widgetEl);
            if (errorEl instanceof HTMLElement) {
              errorEl.textContent = "Location access denied. Enable to see weather.";
            }
            widgetEl.style.display = 'block';
          });
        }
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
      if (!CloudManager.accessToken) {
        this.renderError("Sign in with Google to view your calendar.");
        return;
      }

      // Ensure GAPI client is ready
      if (!gapi.client || !gapi.client.calendar) {
        await CloudManager.initGapiClient();
      }

      const startOfMonth = new Date(this.currentDate.getFullYear(), this.currentDate.getMonth(), 1);
      const endOfMonth = new Date(this.currentDate.getFullYear(), this.currentDate.getMonth() + 1, 0, 23, 59, 59);

      try {
        const response = await gapi.client.calendar.events.list({
          'calendarId': 'primary',
          'timeMin': startOfMonth.toISOString(),
          'timeMax': endOfMonth.toISOString(),
          'showDeleted': false,
          'singleEvents': true,
          'orderBy': 'startTime'
        });

        this.events = response.result.items;
        this.render();
      } catch (e) {
        console.error('Calendar API Error:', e);
        if (e.status === 403 || e.result?.error?.code === 403) {
             this.renderError("Access Denied. Please Sign Out and Sign In again to grant Calendar permissions.");
        } else {
             this.renderError("Failed to load events.");
        }
      }
    },

    changeMonth(offset) {
      this.currentDate.setMonth(this.currentDate.getMonth() + offset);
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
      if (!CloudManager.accessToken || !query) return;

      // Search range: 1 year back to 1 year forward
      const now = new Date();
      const timeMin = new Date(now.getFullYear() - 1, now.getMonth(), 1).toISOString();
      const timeMax = new Date(now.getFullYear() + 1, now.getMonth(), 1).toISOString();

      try {
        const response = await gapi.client.calendar.events.list({
          'calendarId': 'primary',
          'timeMin': timeMin,
          'timeMax': timeMax,
          'q': query,
          'showDeleted': false,
          'singleEvents': true,
          'orderBy': 'startTime'
        });
        this.searchResults = response.result.items || [];
        this.render();
      } catch (e) {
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
      
      const selectedEvents = this.events.filter(e => {
          const eventDate = new Date(e.start.dateTime || e.start.date);
          const selStart = new Date(this.selectedDate.getFullYear(), this.selectedDate.getMonth(), this.selectedDate.getDate());
          const selEnd = new Date(this.selectedDate.getFullYear(), this.selectedDate.getMonth(), this.selectedDate.getDate() + 1);
          return eventDate >= selStart && eventDate < selEnd;
      });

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
              const dateStr = new Date(e.start.dateTime || e.start.date).toLocaleDateString('en-GB', dateOpts);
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
        const dayEnd = new Date(year, month, day + 1);
        const dayEvents = this.events.filter(e => {
            const eventDate = new Date(e.start.dateTime || e.start.date);
            return eventDate >= dayStart && eventDate < dayEnd;
        });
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

  const fallbackToClassicAfterWidgetsBootFailure = (error) => {
    try {
      if (sessionStorage.getItem(LOCAL_META_KEYS.WIDGETS_BOOT_FAILED) === '1') {
        throw error;
      }
      sessionStorage.setItem(LOCAL_META_KEYS.WIDGETS_BOOT_FAILED, '1');

      // Preserve shortcuts and settings; only reset the editable canvas state that failed.
      localStorage.removeItem(ONE_BUTTON_LAYOUT_KEY);
      localStorage.removeItem(ONE_BUTTON_WIDGET_SETTINGS_KEY);
      DashboardPages.captureActivePage();
      alert('The editable layout could not be loaded, so its positions were reset. Your shortcuts and dashboard settings are still safe.');
      location.reload();
    } catch (e) {
      throw error;
    }
  };

  // --- Initializations ---
  DashboardPages.init();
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
      fallbackToClassicAfterWidgetsBootFailure(e);
    }
  } else {
    document.body.classList.remove('dashboard-layout-pending');
  }
  CloudManager.armLocalChangeTracking();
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

  focusPrimarySearch();
  requestAnimationFrame(focusPrimarySearch);
  window.addEventListener('pageshow', restoreSearchFocusWhenPageIsIdle);
  window.addEventListener('focus', restoreSearchFocusWhenPageIsIdle);
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible') restoreSearchFocusWhenPageIsIdle();
  });

  // Weather, settings controls, and account sync are useful but do not need to
  // delay the first keystroke on a newly opened tab.
  const finishSecondaryStartup = () => {
    getLocation();
    setupSettings();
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
