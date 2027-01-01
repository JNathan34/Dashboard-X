import {legacyPlexLogo,namedAppIcon} from './features/local-icon.js';
import {defaultApps} from './features/first-apps.js';
import {cacheLaunch} from './features/launch-cache.js';
import {
  setupCards, cardType, definition, cardDefaults, toolContent, protectedType, localIcon,
  pagesKey, validWorkspace, migratePages, convertPages,
  toggleExpanded, editText, notify, confirmAction,
  createDashboardStore, writeTransaction, localStorage, migrateStorage,
  bindLocalEvents, localEvents
} from './features/shared.js';
import {createPicker} from './features/picker.js';
import {findTools,lookupWebSuggestions,suggestible} from './features/find.js';
import {recoverDashboard} from './features/recovery.js';
import {historyPanel,historyView,offerUndo} from './features/history.js';
import {groupName} from './features/groups.js';
import {bindCalendarNavigation,drawCalendar} from './features/calendar-view.js';
import {taskTools, bindTasks, bindCalendarTasks, renderTasks, datedTasks} from './features/tasks.js';
import { pictureFrame, pictureSources, showPictures, stopPictures } from './features/pictures.js';
import { describeBackup, reviewBackup } from './features/restore.js';
import { bindCalculator } from './features/calculator.js';
import { createTimeTools } from './features/time-tools.js';
import DOMPurify from 'dompurify';
import { createWeather } from './features/weather.js';
import { createLauncher, decorateApp, matchesCatalog } from './features/launcher.js';

// =================================================================================
// CONFIGURATION
// =================================================================================

let APPS = [];
let SITES = [];

const DEFAULTS = {
  APPS: defaultApps,
  SITES: [
    // Default sites removed
  ],
  BACKGROUND_IMAGES: [
    "./assets/alpine.webp",
    "./assets/aurora.webp",
    "./assets/dunes.webp",
    "./assets/scene-the-night-is-coming.webp",
    "./assets/scene-tufa-at-night.webp",
    "./assets/scene-bonzai-rock-sunset.webp",
    "./assets/scene-golden-gate-afternoon.webp",
    "./assets/scene-horseshoe-bend-sunset.webp",
    "./assets/scene-sierra-heavens.webp",
    "./assets/scene-lone-pine-sunset.webp",
    "./assets/scene-ripples.webp",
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
  COLOR_OPTIONS: ['#b7d8ff', '#ffcfaf', '#e2c7ff', '#f7f7fa', '#5e81ff', '#e57373', '#81c784', '#ffb74d', '#ba68c8', '#4dd0e1', '#009688', '#e91e63', '#673ab7', '#3f51b5', '#cddc39', '#607d8b', '#ff5722', '#795548', '#9e9e9e'],
  AI_MODELS: {
    'gemini-3.8-flash': 'Gemini 3.8 Flash',
    'gemini-3-pro-preview': 'Gemini 3 Pro Preview',
    'gemini-3-flash-preview': 'Gemini 3 Flash Preview',
    'gemini-2.5-pro': 'Gemini 2.5 Pro',
    'gemini-2.5-flash': 'Gemini 2.5 Flash',
    'gemini-2.5-flash-lite': 'Gemini 2.5 Flash Lite',
    'gemini-2.0-flash': 'Gemini 2.0 Flash',
    'gemini-2.0-flash-lite': 'Gemini 2.0 Flash Lite'
  },
  DEFAULT_SETTINGS: {
    brandColor: '#b7d8ff',
    background: "./assets/alpine.webp",
    bgDim: 0.1,
    webSuggestions: true,
    brandTiles: true,
    homeAppRows: 0,
    openNewTab: true,
    compactDock: false,
    panelStyle: 'glass',
    reduceMotion: false,
    iconSize: 3,
    useWebsiteIcons: false,
    geminiApiKey: '',
    aiModel: 'gemini-3.8-flash',
    dashboardMode: 'widgets', // Unified dashboard; legacy mode data remains supported for migration/import.
    // Layout is now simpler, AI chat is nested within Apps
    layout: [],
    timeFormat: '12',
    clockColor: false,
    centerApps: true,
    gridColumns: 4,
    gridSize: 1,
    profileDisplay: 'name',
    customBackgrounds: [],
    bgMode: 'static', // static, shuffle, cycle
    bgInterval: 'refresh', // refresh, or ms value
    hideFooter: true,
    iconLabelVisibility: 'always', // always | hover | hidden
    iconLabelBubble: false,
    iconLabelColor: '#ffffff',
    iconLabelSize: 0.94,
    searchEngine: 'google', // google | bing | duckduckgo
    showSearchEngineSelector: true,
    showCalendarSearchLauncher: false,
    showAiSearchLauncher: false,
    hideFloatingEditButton: false,
  },
  // Google Cloud Configuration
  GOOGLE: {
    CLIENT_ID: document.querySelector('meta[name=google-client]')?.content || '660239609424-15b3r6pt9mjejffj9roao9l44as08bk1.apps.googleusercontent.com',
    DRIVE_FILE: document.querySelector('meta[name=dashboard-drive-file]')?.content || 'dashboard_save.json',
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
// RUNTIME ERROR OVERLAY
// =================================================================================
let recoveryDownload;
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
        <button type="button" id="fatal-error-close" aria-label="Close" style="width:40px; height:40px; border-radius:12px; border:1px solid rgba(255,255,255,0.12); background:rgba(255,255,255,0.06); color:#fff; cursor:pointer;">✕</button>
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
        <button type="button" id="fatal-error-backup" style="padding:10px 12px; border-radius:12px; border:1px solid rgba(255,255,255,0.14); background:rgba(229, 115, 115, 0.18); color:#fff; cursor:pointer;">Download dashboard backup</button>
        <button type="button" id="fatal-error-reload" style="padding:10px 12px; border-radius:12px; border:1px solid rgba(255,255,255,0.14); background:rgba(var(--brand-rgb),0.18); color:#fff; cursor:pointer;">Reload</button>
      `;

      card.appendChild(header);
      card.appendChild(pre);
      card.appendChild(actions);
      wrap.appendChild(card);
      host.appendChild(wrap);

      const close = () => {shown=false;wrap.remove();};
      wrap.querySelector('#fatal-error-close')?.addEventListener('click', close);
      wrap.addEventListener('click', (event) => { if (event.target === wrap) close(); });
      wrap.querySelector('#fatal-error-reload')?.addEventListener('click', () => location.reload());
      const download=wrap.querySelector('#fatal-error-backup');
      download.hidden=!recoveryDownload;
      download.onclick=()=>recoveryDownload?.();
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
// The main module runs after parsing. A host may inject other deferred
// scripts that keep DOMContentLoaded pending even when our UI is ready.
function startDashboard() {
  // Never measure widgets or migrate positions with a missing stylesheet.
  if (getComputedStyle(document.documentElement).getPropertyValue('--dashboard-styles').trim() !== 'ready') {
    document.querySelector('link[rel="stylesheet"]')?.addEventListener('load',startDashboard,{once:true});
    return;
  }
  try {
  // --- DOM Elements ---
  let searchInput = document.getElementById("main-search");
  const primarySearchWidget = document.getElementById('search');
  const resultsContainer = document.getElementById("autocomplete-results");

  resultsContainer?.addEventListener('pointermove',()=>resultsContainer.classList.remove('using-keyboard'));

  // Only the engine control belongs to the input wrapper. Suggestions span
  // the whole search bar, including the calendar and chat actions.
  const searchWrapper = document.createElement('div');
  searchWrapper.className = 'search-wrapper';
  if (searchInput && searchInput.parentNode) {
    searchInput.parentNode.insertBefore(searchWrapper, searchInput);
    searchWrapper.appendChild(searchInput);
  }

  const SEARCH_ENGINES = Object.freeze({
    google: {
      key: 'google',
      label: 'Google',
      iconUrl: './assets/google-icon.svg',
      searchUrl: (q) => `https://www.google.com/search?q=${encodeURIComponent(q)}`,
    },
    bing: {
      key: 'bing',
      label: 'Bing',
      iconUrl: './assets/bing.svg',
      searchUrl: (q) => `https://www.bing.com/search?q=${encodeURIComponent(q)}`,
    },
    duckduckgo: {
      key: 'duckduckgo',
      label: 'DuckDuckGo',
      iconUrl: './assets/duckduckgo.svg',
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
    if (/^Search\s+(Google|Bing|DuckDuckGo)\.\.\.$/i.test(ph)) return true;
    if (/^Search\s+with\s+(Google|Bing|DuckDuckGo)\s+or\s+enter\s+address$/i.test(ph)) return true;
    return false;
  };

  const buildDefaultSearchPlaceholder = (engineKey) => {
    const meta = getSearchEngineMeta(engineKey);
    return `Search ${meta.label} or enter a URL`;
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
      if (shouldAutoUpdateSearchPlaceholder(inputEl) || inputEl.dataset.defaultPrompt === inputEl.placeholder) {
        const tiny=inputEl.closest('.small-search');
        inputEl.placeholder = inputEl.dataset.defaultPrompt = tiny ? 'Search' : buildDefaultSearchPlaceholder(meta.key);
        inputEl.setAttribute('aria-label', 'Search with ' + meta.label);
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

        if (hideAutocompleteOnOpen) dismissSuggestions();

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

  const bgDimSlider = document.getElementById('bg-dim-slider');
  const iconSizeSlider = document.getElementById('icon-size-slider');
  const websiteIconToggle = document.getElementById('website-icon-toggle');
  const openaiApiKeyInput = document.getElementById('openai-api-key');
  const geminiKeyVisibilityBtn = document.getElementById('gemini-key-visibility-btn');
  const exportSettingsBtn = document.getElementById('export-settings-btn');
  const resetDashboardBtn = document.getElementById('reset-dashboard-btn');
  const importSettingsInput = document.getElementById('import-settings-input');

  let appsLoop;
  let currentSettings = {};
  let initialSettingsLoaded = false;
  let settingsSearchApplyQuery = null;
  let settingsSearchClearQuery = null;
  let suggestionIndex = -1;
  let originalSearchQuery = '';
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

  // Optional features share live state and load independently of first paint.
  function reportFeatureError(name, error) {
    console.error(`${name} could not load`, error);
    let status = document.getElementById('feature-load-status');
    if (!status) {
      status = document.createElement('div');
      status.id = 'feature-load-status';
      status.setAttribute('role', 'status');
      document.body.appendChild(status);
    }
    status.textContent = `${name} could not load. Check your connection, then `;
    const reload = document.createElement('button');
    reload.type = 'button';
    reload.textContent = 'Reload';
    reload.addEventListener('click', () => location.reload());
    status.appendChild(reload);
  }

  function createDeferredManager(label, importer, exportName, initialState, methods) {
    const manager = { ...initialState };
    let pending;
    const ensureLoaded = () => pending ||= importer().then(module => {
      const implementation = module.createFeature(featureRuntime)[exportName];
      // Retain existing DOM references and authorization state.
      Object.entries(implementation).forEach(([key, value]) => {
        if (typeof value === 'function') manager[key] = value;
      });
      return manager;
    }).catch(error => { pending = null; throw error; });
    methods.forEach(name => {
      manager[name] = (...args) => {
        if (name === 'scheduleSave' && !manager.accessToken) return;
        return ensureLoaded().then(() => manager[name](...args)).catch(error => reportFeatureError(label, error));
      };
    });
    manager.ensureLoaded = ensureLoaded;
    return manager;
  }

  const editorFeatureLoads = new Map();
  function loadEditorFeature(name) {
    if (editorFeatureLoads.has(name)) return editorFeatureLoads.get(name);
    const importer = name === 'ai' ? () => import('./features/ai.js') : () => import('./features/widget-settings.js');
    const pending = importer().then(module => {
      Object.assign(OneButtonEditor, module.createFeature(featureRuntime).methods);
      if (name === 'ai') {
        OneButtonEditor.getWidgetsByType('ai').forEach(el => OneButtonEditor.applyWidgetSettings(el));
      }
    }).catch(error => { editorFeatureLoads.delete(name); throw error; });
    editorFeatureLoads.set(name, pending);
    return pending;
  }

  let settingsReady;
  let settingsApi;
  function ensureSettingsReady() {
    return settingsReady ||= import('./features/settings.js').then(module => {
      settingsApi = module.createSettings(featureRuntime);
      return settingsApi.setupSettings();
    }).catch(error => { settingsReady = null; throw error; });
  }

  function openSettings() {
    settingsIcon.setAttribute('aria-busy', 'true');
    return ensureSettingsReady().then(open => {
      document.getElementById('feature-load-status')?.remove();
      return open();
    }).catch(error => reportFeatureError('Settings', error))
      .finally(() => settingsIcon.removeAttribute('aria-busy'));
  }

  const loadExternalScriptOnce = (src, globalName) => {
    if (globalName && typeof window[globalName] !== 'undefined' && (globalName !== 'google' || window.google.accounts?.oauth2)) {
      return Promise.resolve(window[globalName]);
    }
    if (externalScriptLoads.has(src)) return externalScriptLoads.get(src);

    const loadPromise = new Promise((resolve, reject) => {
      const scriptEl = document.createElement('script');
      scriptEl.src = src;
      scriptEl.async = true;
      const fail=()=>{
        clearTimeout(timer);
        scriptEl.remove();
        reject(new Error('Could not load the online service.'));
      };
      const timer=setTimeout(fail,12000);
      scriptEl.addEventListener('load', () => {
        clearTimeout(timer);
        if (globalName==='google' && !window.google?.accounts?.oauth2?.initTokenClient) return fail();
        resolve(globalName?window[globalName]:true);
      },{once:true});
      scriptEl.addEventListener('error',fail,{once:true});
      document.head.appendChild(scriptEl);
    }).catch((error) => {
      externalScriptLoads.delete(src);
      throw error;
    });

    externalScriptLoads.set(src, loadPromise);
    return loadPromise;
  };

  // Formatting code is packaged with the deferred AI module for offline history.
  const ensureAiFormattingLibraries = () => loadEditorFeature('ai')
    .catch(error => reportFeatureError('AI formatting',error));

  function cleanNote(html) {
    return DOMPurify.sanitize(html, {
      ALLOWED_TAGS: ['b','strong','i','em','u','br','div','p','ol','ul','li','s','del','code','pre','blockquote'],
      ALLOWED_ATTR: [], ALLOW_DATA_ATTR:false, ALLOW_ARIA_ATTR:false,
    });
  }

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
      showSeconds: false,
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
        iconScale: 1,
        showBorder: true,
        transparency: 0.65,
        ...(settings[id] || {}),
      };
    });
    return settings;
  };

  // Old side rails used tiny positions that don't suit normal shortcuts.
  // Replace those positions only. A layout entry is also a widget's identity:
  // omitting it would silently hide a user's extra notes, timers or pictures.
  function migratedWidgetState(apps, savedLayout, savedSettings) {
    const layout = buildClassicDashboardWidgetLayout(apps);
    const appearance = applyClassicWidgetAppearancePreset(savedSettings,apps);
    for (const [id,box] of Object.entries(savedLayout || {})) {
      if (id.startsWith('widget-') && box && typeof box === 'object') layout[id] = box;
    }
    for (const [id,prefs] of Object.entries(savedSettings || {})) {
      if (!id.startsWith('widget-') || !prefs || typeof prefs !== 'object') continue;
      appearance[id] = {...appearance[id],...prefs};
      if (prefs.removed === true) delete layout[id];
      else if (!layout[id] && (prefs.notes?.length || prefs.items?.length || prefs.text || prefs.imageUrl || prefs.imageUrls)) {
        layout[id] = {x:20,y:440,w:4,h:3};
      }
    }
    return {layout,appearance};
  }

  const starterLayout = apps => {
    const layout=buildClassicDashboardWidgetLayout(apps);
    delete layout['widget-weather'];
    return layout;
  };

  const restoreClassicDashboardAsWidgets = (classicSettings, widgetSettings, classicApps, classicSites, fresh = false) => {
    const unifiedApps = convertSitesToWidgetApps(classicApps, classicSites);
    localStorage.setItem(STORAGE_KEYS.MODE_SETTINGS.widgets, JSON.stringify({ ...widgetSettings, ...classicSettings, centerApps: true }));
    localStorage.setItem(STORAGE_KEYS.MODE_APPS.widgets, JSON.stringify(unifiedApps));
    localStorage.setItem(STORAGE_KEYS.MODE_SITES.widgets, JSON.stringify([]));
    const {layout,appearance} = migratedWidgetState(unifiedApps,
      fresh ? starterLayout(unifiedApps) : safeParseJson(localStorage.getItem('dashboard_single_button_layout'),{}),
      safeParseJson(localStorage.getItem('dashboard_single_widget_settings'),{}));
    if (fresh) delete layout['widget-weather'];
    localStorage.setItem('dashboard_single_button_layout', JSON.stringify(layout));
    localStorage.setItem('dashboard_single_widget_settings', JSON.stringify(appearance));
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
    // Reject control characters before passing a stored or imported URL to a browser.
    // eslint-disable-next-line no-control-regex
    if (!raw || /[\u0000-\u001f]/.test(raw) || /^(?:javascript|vbscript|data|blob):/i.test(raw)) return '';
    if (raw.startsWith('//')) return normalizeDashboardUrl('https:' + raw);
    if (/^(?:#|\.{1,2}\/|\/)/.test(raw)) return raw;
    if (/^[a-zA-Z]:[\\/]/.test(raw)) return raw;
    if (/^(?:mailto|tel|sms|about|chrome|edge|brave|opera|vivaldi|file):/i.test(raw)) return raw;
    if (/^[a-z][\w+.-]*:\/\//i.test(raw) && !/^https?:/i.test(raw)) return raw;
    if (/\s|%20/i.test(raw.replace(/^https?:\/\//i,'').split(/[/?#]/)[0])) return '';
    if (/^https?:\/\//i.test(raw)) {
      try { return new URL(raw).hostname ? raw : ''; } catch { return ''; }
    }

    const isLocalhost = /^(?:localhost|127\.0\.0\.1|\[::1\])(?::\d+)?(?:\/|$)/i.test(raw);
    const isIpAddress = /^(?:\d{1,3}\.){3}\d{1,3}(?::\d+)?(?:\/|$)/.test(raw);
    const scheme = (isLocalhost || isIpAddress) ? 'http' : 'https';
    const url = `${scheme}://${raw}`;
    try { return new URL(url).hostname ? url : ''; } catch { return ''; }
  };

  const migrateToUnifiedDashboard = () => {
    const globalSettings = loadStoredSettings(STORAGE_KEYS.GLOBAL_SETTINGS);
    // Completed migrations do not need to re-read old layouts and images or
    // rewrite nine timestamps every time a new tab opens.
    const existingSites = safeParseJson(localStorage.getItem(STORAGE_KEYS.MODE_SITES.widgets) || 'null', []);
    if (localStorage.getItem('dashboard_unified_migration_v9')
      && globalSettings.dashboardMode === 'widgets' && existingSites.length === 0
      && localStorage.getItem(STORAGE_KEYS.MODE_APPS.widgets) !== null) return;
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

    // Older releases repeatedly regenerated layouts when two lists of links
    // matched. A saved position, a removed search or a personal card wins over
    // those migrations. A shared set of URLs says nothing about the layout.
    const hasCustomLayout = Object.keys(savedWidgetLayout).some(id=>id!=='widget-search')
      || Object.keys(savedWidgetAppearance).some(id=>id!=='widget-search')
      || savedWidgetAppearance['widget-search']?.removed === true;
    const classicAvailable = !!(classicApps.length || classicSites.length);
    const widgetsAvailable = !!(widgetApps.length || widgetSites.length);
    const recoverClassic = classicAvailable && (previousMode==='classic' || (!widgetsAvailable && !hasCustomLayout));
    const fresh = !hadPersistedDashboardData || (!localStorage.getItem('dashboard_unified_migration_v9')
      && !hasCustomLayout && !widgetsAvailable && !classicAvailable);
    if (fresh) {
      restoreClassicDashboardAsWidgets({}, widgetSettings, DEFAULTS.APPS, [], true);
    } else if (recoverClassic) {
      restoreClassicDashboardAsWidgets(classicSettings,widgetSettings,classicApps,classicSites);
    } else {
      const unifiedApps = convertSitesToWidgetApps(widgetApps, widgetSites);
      localStorage.setItem(STORAGE_KEYS.MODE_APPS.widgets, JSON.stringify(unifiedApps));
      localStorage.setItem(STORAGE_KEYS.MODE_SITES.widgets,'[]');
      if (!hasCustomLayout && !widgetSettings.homeLayout && widgetsAvailable) {
        localStorage.setItem('dashboard_single_button_layout',JSON.stringify(starterLayout(unifiedApps)));
        localStorage.setItem('dashboard_classic_responsive_layout','1');
      }
    }

    globalSettings.dashboardMode = 'widgets';
    localStorage.setItem(STORAGE_KEYS.GLOBAL_SETTINGS, JSON.stringify(globalSettings));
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

  migrateStorage(()=>{
    const issues=recoverDashboard(localStorage,normalizeDashboardUrl,validateSettingsData);
    migrateSeparatedStorageIfNeeded();
    migratePages(localStorage,convertSitesToWidgetApps,issues);
    if (!localStorage.getItem(pagesKey)) migrateToUnifiedDashboard();
    return issues;
  });

  const ONE_BUTTON_MODE = true;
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
  const dashboardStore = createDashboardStore({
    keys: [STORAGE_KEYS.GLOBAL_SETTINGS, STORAGE_KEYS.MODE_SETTINGS.widgets,
      STORAGE_KEYS.MODE_APPS.widgets, STORAGE_KEYS.MODE_SITES.widgets,
      ONE_BUTTON_WIDGET_SETTINGS_KEY, ONE_BUTTON_LAYOUT_KEY, pagesKey, 'dashboard_designs_v1', 'dashboard_chat_histories'],
    modifiedKey:LOCAL_META_KEYS.LAST_MODIFIED,
    download:exportSettings,
    onSave:changed => { if (changed) CloudManager.scheduleSave(); cacheLaunch(OneButtonEditor,localStorage); },
  });

  recoveryDownload=exportSettings;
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
    settingsBound: false,
    aiFullscreenEscapeBound: false,
    interaction: null,
    layoutById: {},
    widgetSettingsById: {},
    activeSettingsWidgetId: null,
    initialized: false,
    snapScale: 1,
    snapUnitPx: SNAP_UNIT_PX,
    snapGapPx: SNAP_GAP_PX,
    snapStridePx: SNAP_STRIDE_PX,
    moveStepPx: SNAP_STRIDE_PX,
    aiTypingTokens: {},
    aiRequests: new Map(),
    ...createTimeTools(),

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
      document.documentElement.style.setProperty('--board-step',String(normalizedScale||1));
      document.documentElement.style.setProperty('--grid-opacity',String(Math.min(.46,normalizedScale)));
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
      this.setGridScale(currentSettings.gridSize ?? 1);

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
          this.setDeleteMode(willEnable);
        });
        this.deleteBtn.dataset.bound = 'true';
      }

      this.picker ||= createPicker(this);
      this.bindWidgetSettingsEvents();
      this.loadLayout();
      this.loadWidgetSettings();
      this.cards=setupCards(this,{cloud:CloudManager,linkTarget,normalizeDashboardUrl,calendar:CalendarManager,settings:currentSettings});
      this.server=this.cards.server;
      this.launcher = createLauncher({
        editor: this, getApps: () => APPS, saveLinks, generateApps, openSettings,
        refreshCalendar:()=>CalendarManager.render(),
        normalizeDashboardUrl, settings: currentSettings, updateSetting, updateTime,
        dismissSuggestions, getLocation, store:dashboardStore, exportSettings,
        onlinePhotos:DEFAULTS.BACKGROUND_IMAGES.filter(bg=>bg.startsWith(`https://`)),
        saveAll:data=>dashboardStore.commit({[pagesKey]:data,[ONE_BUTTON_WIDGET_SETTINGS_KEY]:this.widgetSettingsById,
          [ONE_BUTTON_LAYOUT_KEY]:this.layoutById,[STORAGE_KEYS.MODE_APPS.widgets]:APPS}),
      });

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
        if (this.layoutById[ONE_BUTTON_WEATHER_WIDGET_ID]) this.ensureWeatherWidget(ONE_BUTTON_WEATHER_WIDGET_ID);
      }
      // Apply the complete saved/responsive layout synchronously so the first
      // visible frame is already correct.
      this.syncWidgetLayouts({ persistLayout: false });
      this.initialized = true;

      if (!this.resizeBound) {
        // refresh already coalesces work into a single frame. Waiting another
        // frame here briefly exposes the last orientation's canvas on phones.
        const fit=()=>this.refresh({persistLayout:false});
        window.addEventListener('resize',fit);
        // Restore the live display after a monitor change while a tab was
        // suspended or in the browser's back/forward cache.
        window.addEventListener('pageshow',e=>{if (e.persisted) fit();});
        document.addEventListener('visibilitychange',()=>{
          const grid=this.launcher?.workspace.g;
          if (!document.hidden && (grid?.width!==innerWidth || grid?.height!==innerHeight)) fit();
        });
        // Firefox and Chromium can switch screen density before a resize.
        // Re-arm the query at each new ratio. Grid units always use CSS px.
        const watchDensity=()=>{
          const dpr=window.devicePixelRatio;
          if (!dpr) return;
          matchMedia('(resolution: '+dpr+'dppx)').addEventListener('change',()=>{
            fit();
            watchDensity();
          },{once:true});
        };
        watchDensity();
        this.resizeBound = true;
      }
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
      return [...appWidgets, ...utilityWidgets.filter(el => el.dataset.launcherOverlay !== 'true')];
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
      const registered=cardType(id);
      if (registered) return registered;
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

    savedAssistantId() {
      // Launcher history can belong to another imported page, even when
      // neither page has an AI card or a mounted chat window.
      return Object.keys(this.widgetSettingsById).find(id=>
        this.getUtilityWidgetTypeFromId(id)==='ai' && !this.layoutById[id] &&
        !this.isWidgetRemoved(id) && this.launcher.workspace.owns(id));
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
      const baseId = definition(widgetType)?'widget-'+widgetType:Object.hasOwn(baseByType,widgetType)?baseByType[widgetType]:'';
      if (!baseId) return '';

      const exists = (candidateId) => (
        !!this.getWidgetById(candidateId)
        || !!this.layoutById[candidateId]
        || (widgetType==='ai' && !!this.widgetSettingsById[candidateId] && !this.isWidgetRemoved(candidateId))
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
      return this.getWidgets().find(widget => widget.dataset.id === widgetId)
        || [...document.querySelectorAll('[data-launcher-overlay]')].find(widget => widget.dataset.id === widgetId) || null;
    },

    getWidgetLabel(widgetId, widgetType = '') {
      if (definition(widgetType)) return String(this.widgetSettingsById[widgetId]?.title||'').trim() || definition(widgetType)[1];
      if (widgetType === 'app') {
        const app = appById?.get(widgetId)
          || APPS.find(item=>item.id===widgetId)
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
      if (definition(widgetType)) return cardDefaults(widgetType);
      switch (widgetType) {
        case 'app':
          return {
            openTarget: 'default',
            iconSource: 'default',
            libraryIcon: 'art-star',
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
            description: '',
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

        let migrated = false, legacyIcons = false;
        Object.entries(this.widgetSettingsById).forEach(([id,settings]) => {
          if (!settings || typeof settings !== 'object') return;
          // Old exports also saved the starter appearance on edited shortcuts.
          const app=appById?.get(id) || APPS.find(item=>item.id===id);
          // Also repair already-restored boards whose starter preset is gone.
          if (app && settings.iconSource==='custom' && namedAppIcon(app.name)==='mark-plex' && legacyPlexLogo(settings.customIcon)) {
            Object.assign(settings,{iconSource:'library',libraryIcon:'mark-plex'});
            migrated=true;
          }
          if (app && settings.classicStyle===true && settings.showBorder===true &&
              settings.transparency===.65 && settings.iconScale===.82) {
            delete settings.classicStyle;
            settings.iconScale=1;
            migrated=true;
            legacyIcons=true;
            if (!settings.labelText && settings.labelSizeMode==='custom' && settings.labelSize===1.05 && settings.labelBubble==='off') {
              delete settings.labelBubble;
              delete settings.labelSize;
              delete settings.labelSizeMode;
            }
            const source=settings.iconSource || 'default';
            const oldLogo=source==='custom' && /^https?:\/\/(?:cdn\.worldvectorlogo\.com|cdn\.iconscout\.com|www\.myqnap\.org|www\.zimaspace\.com|encrypted-tbn\d+\.gstatic\.com|api\.appbox\.co|tautulli\.com)\//i.test(settings.customIcon);
            if (source==='website' || source==='default' || oldLogo) {
              const local=namedAppIcon(app.name);
              if (local) Object.assign(settings,{iconSource:'library',libraryIcon:local});
              else if (matchesCatalog(app)) settings.iconSource='default';
              else if (source==='default' && isUsingWebsiteIcons()) settings.iconSource='website';
            }
          }
          if (!Object.prototype.hasOwnProperty.call(settings, 'showBackground')) return;
          if (settings.showBackground === false) {
            settings.transparency = 1;
          }
          delete settings.showBackground;
          migrated = true;
        });
        if (legacyIcons && isUsingWebsiteIcons()) {
          currentSettings.useWebsiteIcons=false;
          const key=STORAGE_KEYS.MODE_SETTINGS.widgets;
          dashboardStore.commit({[key]:{...loadStoredSettings(key),useWebsiteIcons:false},
            [ONE_BUTTON_WIDGET_SETTINGS_KEY]:this.widgetSettingsById});
        } else if (migrated) this.saveWidgetSettings();
      } catch (error) {
        this.widgetSettingsById = {};
      }
    },

    saveWidgetSettings() {
      return dashboardStore.commit({[ONE_BUTTON_WIDGET_SETTINGS_KEY]:this.widgetSettingsById});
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

    setWidgetSettings(widgetId, patch, widgetType = '', {typing=false} = {}) {
      if (!widgetId || !patch || typeof patch !== 'object') return;
      const type = widgetType || this.getWidgetTypeById(widgetId);
      const previous = this.getWidgetSettings(widgetId, type);
      const next = { ...previous, ...patch };
      if (type === 'time' && Object.hasOwn(patch,'fontSize') && !patch.classicStyle) next.useCustomTimeSize = true;
      if (type === 'search' && (Object.hasOwn(patch,'showBorder') || Object.hasOwn(patch,'transparency')) && !patch.classicStyle) next.customSurface = true;
      delete next.showBackground;
      this.widgetSettingsById[widgetId] = next;
      if (typing) dashboardStore.saveTyping(ONE_BUTTON_WIDGET_SETTINGS_KEY,this.widgetSettingsById);
      else this.saveWidgetSettings();

      const widgetEl = this.getWidgetById(widgetId);
      if (widgetEl) this.applyWidgetSettings(widgetEl);

      if (type === 'todo') CalendarManager.render();
      if (type === 'time' || type === 'date') {
        updateTime();
      }
      if (type === 'calendar') {
        const widgetEl = this.getWidgetById(widgetId) || this.getCalendarPrimaryWidget();
        const searchContainer = widgetEl?.querySelector('.calendar-search-container, #calendar-search-container');
        const searchToggleBtn = widgetEl?.querySelector('.calendar-search-toggle, #calendar-search-toggle');
        if (searchContainer instanceof HTMLElement && (next.showSearch === false)) {
          searchContainer.style.display = 'none';
        }
        if (searchToggleBtn instanceof HTMLElement) {
          searchToggleBtn.style.display = (next.showSearch === false) ? 'none' : '';
        }
      }
    },

    clearWidgetSettings(widgetId) {
      if (!widgetId) return;
      const type = this.getWidgetTypeById(widgetId);
      const saved = this.widgetSettingsById[widgetId] || {};
      // Restore appearance without erasing the contents of the widget.
      const keep = {
        ...toolContent,
        ai:['chatHistory','conversations','activeConversationId'],
        notes:['notes','activeNoteId','text','html'],
        todo:['items'], text:['text'], image:['imageUrl','imageUrls','carouselEnabled','description'],
        calculator:['expression','result'], timer:['elapsedMs','running','startedAt'],
        countdown:['durationMs','remainingMs','running','endsAt','ringing','ringStartedAt'],
        alarm:['time','enabled','ringing','ringStartedAt','lastFiredKey']
      };
      const preserved = Object.fromEntries((keep[type] || []).filter(key => Object.hasOwn(saved,key)).map(key=>[key,saved[key]]));
      const standard = applyClassicWidgetAppearancePreset({},APPS)[widgetId] || {};
      delete this.widgetSettingsById[widgetId];
      this.setWidgetSettings(widgetId, {...standard,...preserved},type);
      this.syncWidgetLayouts({persistLayout:false});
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
      if (this.launcher?.workspace?.active && this.launcher.workspace.map[id]?.locked) {
        notify('Unlock this card to remove it.');
        return false;
      }

      this.launcher?.beforeDelete(id, type);
      this.cards?.destroy(this.getWidgetById(id));
      if (type === 'ai') this.cancelAiTyping(id);
      if (['timer','countdown','alarm'].includes(type)) this.releaseTimeTool(id);
      if (type==='weather') this.getWidgetById(id)?.querySelector('.hour-strip')?.stopWatching?.();
      if (type==='image') stopPictures(this.getWidgetById(id));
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
      if (type === 'todo') CalendarManager.render();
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
        if (event.key === 'Escape' && !document.querySelector('dialog[open]') && widgetSettingsModal?.classList.contains('open')) {
          this.closeWidgetSettingsPanel();
        }
      });

      this.settingsBound = true;
    },

    openWidgetSettingsPanel(...args) { return loadEditorFeature('widget-settings').then(() => this.openWidgetSettingsPanel(...args)).catch(error => reportFeatureError('widget-settings', error)); },

    closeWidgetSettingsPanel() {
      if (!widgetSettingsModal) return;
      widgetSettingsModal.classList.remove('open');
      widgetSettingsModal.setAttribute('aria-hidden', 'true');
      this.activeSettingsWidgetId = null;
      document.getElementById('shortcut-preview')?.remove();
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
            <p class="widget-settings-note">Move right for a clearer background.</p>
          </div>
        </div>
      `;
    },

    renderWidgetSettingsPanel(...args) { return loadEditorFeature('widget-settings').then(() => this.renderWidgetSettingsPanel(...args)).catch(error => reportFeatureError('widget-settings', error)); },

    bindWidgetSettingsFormEvents(...args) { return loadEditorFeature('widget-settings').then(() => this.bindWidgetSettingsFormEvents(...args)).catch(error => reportFeatureError('widget-settings', error)); },

    bindSearchInput(searchWidgetEl) {
      const input=searchWidgetEl.querySelector('.searchbox');
      if (!input) return;
      const wrapper=input.closest('.search-wrapper');
      ensureSearchEngineSelectorUi(wrapper,input,{hideAutocompleteOnOpen:true});
      bindSuggestions(input);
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
        searchWidget = primarySearchWidget;
      }
      if (!searchWidget) {
        searchWidget = document.createElement('section');
        searchWidget.className = 'searchbar one-button-search-widget one-button-widget';
        searchWidget.innerHTML = `
          <label class="visually-hidden">Search Google</label>
          <div class="search-wrapper">
            <input type="text" class="searchbox" role="combobox" aria-expanded="false" aria-autocomplete="list" aria-controls="autocomplete-results" aria-label="Search with Google" enterkeyhint="search" placeholder="Search Google..." autocomplete="off">
          </div>
        `;
        appsSection.appendChild(searchWidget);
      } else if (searchWidget.parentElement !== appsSection) {
        appsSection.appendChild(searchWidget);
      }

      if (widgetId === ONE_BUTTON_SEARCH_WIDGET_ID) {
        const heading = appsSection.querySelector('.apps-heading');
        if (heading && searchWidget.nextElementSibling !== heading) appsSection.insertBefore(searchWidget,heading);
      }
      if (widgetId === ONE_BUTTON_SEARCH_WIDGET_ID && !searchWidget.id) {
        searchWidget.id = 'search';
      }

      searchWidget.classList.add('one-button-search-widget', 'one-button-widget');
      searchWidget.dataset.widgetType = 'search';
      searchWidget.dataset.id = widgetId;

      if (!searchWidget.querySelector('.classic-search-launchers')) {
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
          this.cards.launch('calendar',event.currentTarget);
        });
        launchers.querySelector('.classic-ai-launcher')?.addEventListener('click', (event) => {
          event.preventDefault();
          event.stopPropagation();
          this.cards.launch('ai',event.currentTarget);
        });
      }
      syncSearchLauncherVisibility();

      if (!searchWidget.querySelector('.single-resize-handle')) {
        searchWidget.appendChild(this.buildResizeHandle('Resize search bar'));
      }
      if (!searchWidget.querySelector('.single-settings-handle')) {
        searchWidget.appendChild(this.buildSettingsHandle('Search widget settings'));
      }
      this.bindSearchInput(searchWidget);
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

      if (widgetId === ONE_BUTTON_TIME_WIDGET_ID && appsSection.firstElementChild !== timeWidgetEl) {
        appsSection.prepend(timeWidgetEl);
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

    aiProfile() {
      return CONFIG.AI_ACTIVE||{id:'gemini',name:'Google Gemini',scope:'gemini',models:CONFIG.AI_MODELS,model:currentSettings.aiModel};
    },

    aiWidgetModel(settings) {
      if ((settings.modelProvider||'gemini')!==this.aiProfile().scope) return '';
      return typeof settings.model==='string' && /^[\w][\w./:@+-]{0,159}$/.test(settings.model)?settings.model:'';
    },

    buildAiModelOptionsMarkup(selectedModel = '') {
      const profile=this.aiProfile();
      const selected=String(selectedModel).trim();
      const models={...profile.models};
      if (selected && !Object.hasOwn(models,selected)) models[selected]=selected;
      const globalLabel=models[profile.model]||profile.model||'Choose model';
      const modelOptions = Object.entries(models)
        .map(([value, label]) => `<option value="${escapeHtml(value)}"${selected === value ? ' selected' : ''}>${escapeHtml(label)}</option>`)
        .join('');
      return `
        <option value=""${selected === '' ? ' selected' : ''}>Default · ${escapeHtml(globalLabel)}</option>
        ${modelOptions}
        <option value="@configure">AI settings…</option>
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
            <button type="button" class="chat-download" hidden title="Download chat" aria-label="Download chat as Markdown"><i class="uil uil-download-alt"></i></button>
            <button type="button" class="one-button-ai-clear-btn" title="Clear current chat" aria-label="Clear current chat">
              <i class="uil uil-trash-alt"></i>
            </button>
            <button type="button" class="one-button-ai-fullscreen-btn" title="Toggle fullscreen" aria-label="Toggle fullscreen">
              <i class="uil uil-expand-arrows-alt"></i>
            </button>
          </div>
        </div>
        ${historyPanel('ai')}
        <div class="one-button-ai-messages" role="log" aria-live="polite"></div>
        <button type="button" class="chat-latest" aria-label="Jump to latest message" hidden><i class="uil uil-arrow-down"></i></button>
        <div class="chat-preview" hidden></div>
        <form class="one-button-ai-form">
          <input class="chat-file" type="file" accept="image/jpeg,image/png,image/webp" hidden>
          <button type="button" class="chat-attach" title="Attach image" aria-label="Attach image"><i class="uil uil-paperclip"></i></button>
          <textarea class="one-button-ai-input settings-input" rows="1" aria-label="Message" placeholder="Ask something..."></textarea>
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

    normalizeAiMessages(messages) {
      const normalized = Array.isArray(messages)
        ? messages
          .filter((item) => item && typeof item === 'object')
          .map((item) => ({
            role: String(item.role || '').trim() === 'user' ? 'user' : 'assistant',
            content: String(item.content || '').trim(),
            ...(typeof item.scope==='string'&&/^[a-z0-9-]{1,64}$/.test(item.scope)?{scope:item.scope}:{}),
            ...(item.hasImage===true && item.role==='user' ? {hasImage:true} : {}),
            ...(item.role==='assistant' && Array.isArray(item.versions) && item.versions.includes(item.content)
              ? {versions:[...new Set(item.versions.filter(v=>typeof v==='string' && v.trim()))]} : {}),
          }))
          .filter((item) => item.content)
        : [];
      return normalized;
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
        titleMode:conversation?.titleMode==='custom'?'custom':'auto',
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
      this.aiRequests?.get(widgetId)?.abort();
      this.aiTypingTokens[widgetId] = `cancel-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    },

    getAiSelectedModel(widgetId) {
      return this.aiWidgetModel(this.getWidgetSettings(widgetId,'ai'))||this.aiProfile().model;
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

    saveNotesState(widgetId, state, options) {
      if (!widgetId || !state || !Array.isArray(state.notes) || state.notes.length === 0) return;
      this.setWidgetSettings(widgetId, {
        notes: state.notes,
        activeNoteId: state.activeNoteId || state.notes[0].id,
        html: '',
        text: '',
      }, 'notes', options);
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
      state.notes = [...state.notes, note];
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

    setNotesHistoryOpen(widgetEl,isOpen,state) {
      historyView(widgetEl,'notes',isOpen,()=>state || this.getNotesState(widgetEl.dataset.id));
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
      state.conversations = [...state.conversations, conversation];
      state.activeConversationId = conversation.id;
      this.saveAiConversationState(widgetId, state);
      return conversation;
    },

    undoAiRemoval(widgetId,message,deleted,active) {
      const widget=this.getWidgetById(widgetId);
      if (!widget || !deleted.length) return;
      offerUndo(widget,message,()=>{
        if (!widget.isConnected) return;
        const state=this.getAiConversationState(widgetId);
        const restored=deleted.map(chat=>{
          const existing=state.conversations.find(item=>item.id===chat.id);
          if (!existing) return chat;
          if (existing.messages.length || existing.titleMode==='custom') return {...chat,id:chat.id+'-restored-'+Date.now()};
          state.conversations.splice(state.conversations.indexOf(existing),1);
          return chat;
        });
        state.conversations=state.conversations.filter(item=>!item.id.endsWith('-fresh') || item.messages.length || item.titleMode==='custom');
        state.conversations.push(...restored);
        const previous=restored[deleted.findIndex(chat=>chat.id===active)];
        if (previous && !widget.classList.contains('ai-widget-loading')) state.activeConversationId=previous.id;
        this.saveAiConversationState(widgetId,state);
        this.renderAiWidgetHistory(widget);
        if (!widget.querySelector('.history-browser[open]')) notify('Chat restored');
      });
    },

    clearAiActiveConversation(widgetId) {
      if (!widgetId) return;
      const state = this.getAiConversationState(widgetId);
      const activeConversation = state.conversations.find((conversation) => conversation.id === state.activeConversationId);
      if (!activeConversation || !activeConversation.messages.length) return;
      this.clearChatDrafts?.(this.getWidgetById(widgetId),[activeConversation.id]);
      this.undoAiRemoval(widgetId,'Chat cleared',[{...activeConversation}],state.activeConversationId);
      this.cancelAiTyping(widgetId);
      activeConversation.messages = [];
      activeConversation.updatedAt = new Date().toISOString();
      activeConversation.title = 'New Chat';
      activeConversation.titleMode='auto';
      this.saveAiConversationState(widgetId, state);
    },

    clearAiAllHistory(widgetId) {
      if (!widgetId) return;
      const state=this.getAiConversationState(widgetId);
      this.setAiHistoryOpen(this.getWidgetById(widgetId),false);
      this.clearChatDrafts?.(this.getWidgetById(widgetId),state.conversations.map(c=>c.id));
      this.undoAiRemoval(widgetId,'Chats cleared',state.conversations,state.activeConversationId);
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
      this.clearChatDrafts?.(this.getWidgetById(widgetId),[targetId]);
      this.undoAiRemoval(widgetId,'Chat deleted',state.conversations.filter(c=>c.id===targetId),state.activeConversationId);
      if (targetId===state.activeConversationId) this.cancelAiTyping(widgetId);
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
      if (conversation.titleMode!=='custom') conversation.title = this.buildAiConversationPreview(conversation);
      this.saveAiConversationState(widgetId, state);
    },

    setAiHistoryOpen(widgetEl,isOpen,state) {
      historyView(widgetEl,'ai',isOpen,()=>state || this.getAiConversationState(widgetEl.dataset.id));
    },

    renderAiWidgetHistory() {
      // Detailed chat UI and Markdown live in the optional AI module. The
      // loader populates every mounted chat after the first successful load.
      return loadEditorFeature('ai').catch(error=>reportFeatureError('AI chat',error));
    },

    sendAiWidgetPrompt(...args) { return loadEditorFeature('ai').then(() => this.sendAiWidgetPrompt(...args)).catch(error => reportFeatureError('ai', error)); },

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
          inputEl.focus();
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
        clearHistoryBtn.addEventListener('click', async (event) => {
          event.preventDefault();
          event.stopPropagation();
          if (!await confirmAction('Clear all chats?', 'This removes every conversation saved in this widget.', 'Clear chats',{danger:true})) return;
          this.clearAiAllHistory(widgetId);
          this.setAiHistoryOpen(widgetEl, false);
          this.renderAiWidgetHistory(widgetEl);
        });
      }

      if (historyListEl instanceof HTMLElement) {
        historyListEl.addEventListener('click', (event) => {
          const rename=event.target.closest('[data-conversation-rename-id]');
          if (rename) {
            const key=rename.dataset.conversationRenameId;
            const item=this.getAiConversationState(widgetId).conversations.find(entry=>entry.id===key);
            if (item) editText('Rename chat',item.title,title=>{
              const state=this.getAiConversationState(widgetId);
              const latest=state.conversations.find(entry=>entry.id===key);
              if (!latest) return;
              latest.title=title;
              latest.titleMode='custom';
              this.saveAiConversationState(widgetId,state);
              this.setAiHistoryOpen(widgetEl,true,state);
            });
            return;
          }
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
          if (modelSelectEl.value==='@configure') {
            modelSelectEl.value=this.aiWidgetModel(this.getWidgetSettings(widgetId,'ai'));
            if (widgetEl.classList.contains('fullscreen')) widgetEl.querySelector('.one-button-ai-fullscreen-btn')?.click();
            openSettings().then(()=>document.querySelector('[data-settings-target="settings-ai-section"]')?.click());
            return;
          }
          this.setWidgetSettings(widgetId, {model:modelSelectEl.value,modelProvider:this.aiProfile().scope}, 'ai');
        });
      }

      if (fullscreenBtn instanceof HTMLButtonElement) {
        fullscreenBtn.addEventListener('click', (event) => {
          event.preventDefault();
          event.stopPropagation();

          toggleExpanded(widgetEl,fullscreenBtn);
          this.fitAiInputHeight(widgetEl);
          const messagesEl = widgetEl.querySelector('.one-button-ai-messages');
          if (messagesEl instanceof HTMLElement) {
            messagesEl.scrollTop = messagesEl.scrollHeight;
          }

        });
      }

      inputEl.addEventListener('input', () => this.fitAiInputHeight(widgetEl));
      inputEl.addEventListener('keydown', (event) => {
        if (event.key === 'Enter' && !event.shiftKey && !event.isComposing) {
          event.preventDefault();
          formEl.requestSubmit();
        }
      });

      formEl.addEventListener('submit', (event) => {
        event.preventDefault();
        if (this.isEditMode) return;
        if (this.aiRequests.has(widgetId)) {
          this.aiRequests.get(widgetId).abort();
          return;
        }
        if (widgetEl.querySelector('.one-button-ai-send').disabled) return;
        const prompt = inputEl.value.trim();
        if (!prompt && !this.getChatImage?.(widgetEl)) return;
        this.sendAiWidgetPrompt(widgetEl, prompt||'Describe this image.');
      });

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
        const selectedModel=this.aiWidgetModel(settings);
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
      this.renderAiWidgetHistory(aiWidgetEl);
      this.fitAiInputHeight(aiWidgetEl);
      return aiWidgetEl;
    },

    ensureImageWidget(widgetId = ONE_BUTTON_IMAGE_WIDGET_ID) {
      const appsSection = document.getElementById('apps');
      if (!appsSection) return null;

      let imageWidgetEl = this.getWidgetById(widgetId);
      if (!imageWidgetEl) {
        imageWidgetEl = document.createElement('section');
        imageWidgetEl.className = 'widget one-button-widget one-button-image-widget';
        imageWidgetEl.innerHTML = pictureFrame;
        appsSection.appendChild(imageWidgetEl);
      } else if (imageWidgetEl.parentElement !== appsSection) {
        appsSection.appendChild(imageWidgetEl);
      }

      if (!imageWidgetEl.querySelector('.one-button-image-frame')) {
        imageWidgetEl.innerHTML = pictureFrame;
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
      imageWidgetEl.querySelector('.one-button-image-empty').onclick = () => {
        if (!this.isEditMode) this.openWidgetSettingsPanel(imageWidgetEl);
      };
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
            <button type="button" class="expand-widget" title="Expand" aria-label="Expand">
              <i class="uil uil-expand-arrows-alt" aria-hidden="true"></i>
            </button>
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
        ${historyPanel('notes')}
        <div class="one-button-notes-editor" aria-label="Note" contenteditable="true" role="textbox" aria-multiline="true" data-placeholder="Write a note..."></div>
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

      const commit = () => {
        const html = cleanNote(editorEl.innerHTML);
        const text = editorEl.innerText || '';
        const state = this.getNotesState(widgetId);
        const idx = state.notes.findIndex((note) => note.id === state.activeNoteId);
        if (idx < 0) return;
        if (state.notes[idx].html === html && state.notes[idx].text === text) return;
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
        this.saveNotesState(widgetId, state, {typing:true});
      };

      editorEl.addEventListener('paste', event => {
        event.preventDefault();
        if (this.isEditMode) return;
        const rich = event.clipboardData?.getData('text/html');
        if (rich) document.execCommand('insertHTML',false,cleanNote(rich));
        else document.execCommand('insertText',false,event.clipboardData?.getData('text/plain') || '');
      });
      editorEl.addEventListener('drop', event => event.preventDefault());
      editorEl.addEventListener('input', () => {
        if (!this.isEditMode) commit();
      });
      editorEl.addEventListener('blur', () => {
        if (!this.isEditMode) commit();
        dashboardStore.flush();
      });

      const format = command => {
        if (this.isEditMode) return;
        editorEl.focus();
        document.execCommand('styleWithCSS',false,false);
        document.execCommand(command,false,null);
        commit();
      };
      editorEl.addEventListener('keydown', event => {
        if (!(event.ctrlKey || event.metaKey) || event.altKey || event.isComposing) return;
        const command = {b:'bold', i:'italic', u:'underline'}[event.key.toLowerCase()];
        if (!command) return;
        event.preventDefault();
        format(command);
      });
      // Keep the selected text while clicking a formatting tool.
      toolbar?.addEventListener('mousedown', event => event.preventDefault());
      toolbar?.addEventListener('click', event => {
        const button = event.target.closest('[data-notes-cmd]');
        if (!button) return;
        event.preventDefault();
        event.stopPropagation();
        format(button.dataset.notesCmd);
      });

      const allowRestore = (message,notes,activeId) => {
        offerUndo(widgetEl,message,()=>{
          if (!widgetEl.isConnected) return;
          const current = this.getNotesState(widgetId);
          const restored = notes.map(note=>{
            const index = current.notes.findIndex(item=>item.id === note.id);
            if (index < 0) return note;
            const existing = current.notes[index];
            if (!existing.text && !existing.html) {
              current.notes.splice(index,1);
              return note;
            }
            return {...note,id:note.id+'-restored-'+Date.now()};
          });
          current.notes = current.notes.filter(n=>n.text || n.html || n.titleMode === 'custom' || !n.id.endsWith('-fresh'));
          current.notes.push(...restored);
          current.activeNoteId = restored[notes.findIndex(n=>n.id===activeId)]?.id || current.activeNoteId;
          this.saveNotesState(widgetId,current);
          notify('Restored');
        });
      };

      if (clearBtn instanceof HTMLButtonElement) {
        clearBtn.addEventListener('click', (event) => {
          event.preventDefault();
          event.stopPropagation();
          if (this.isEditMode) return;
          editorEl.innerHTML = '';
          const state = this.getNotesState(widgetId);
          const idx = state.notes.findIndex((note) => note.id === state.activeNoteId);
          if (idx >= 0) {
            allowRestore('Note cleared',[state.notes[idx]],state.activeNoteId);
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

      const renderAndOpenHistory = open => this.setNotesHistoryOpen(widgetEl,open);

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
            editText('Rename note', String(current?.title || ''), title => {
              this.renameNotesItem(widgetId, noteId, title);
              renderAndOpenHistory(true);
            });
            return;
          }

          const deleteBtn = target.closest('[data-note-delete-id]');
          if (deleteBtn instanceof HTMLButtonElement) {
            event.preventDefault();
            event.stopPropagation();
            if (this.isEditMode) return;
            const noteId = String(deleteBtn.dataset.noteDeleteId || '').trim();
            if (!noteId) return;
            const prior = this.getNotesState(widgetId);
            allowRestore('Note deleted',prior.notes.filter(n=>n.id===noteId),prior.activeNoteId);
            this.deleteNotesItem(widgetId, noteId);
            renderAndOpenHistory(true);
          }
        });
      }

      if (clearAllBtn instanceof HTMLButtonElement) {
        clearAllBtn.addEventListener('click', async (event) => {
          event.preventDefault();
          event.stopPropagation();
          if (this.isEditMode) return;
          if (!await confirmAction('Clear all notes?', 'This removes every note in this widget.', 'Clear notes',{danger:true})) return;
          const prior = this.getNotesState(widgetId);
          this.setNotesHistoryOpen(widgetEl, false);
          allowRestore('Notes cleared',prior.notes,prior.activeNoteId);
          const fresh = this.normalizeNotesItem({ id: `note-${Date.now()}-fresh`, titleMode: 'auto', title: '', html: '', text: '' });
          this.saveNotesState(widgetId, { notes: [fresh], activeNoteId: fresh.id });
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
            <button type="button" class="expand-widget" title="Expand" aria-label="Expand">
              <i class="uil uil-expand-arrows-alt" aria-hidden="true"></i>
            </button>
            <button type="button" class="one-button-todo-clear-done-btn" title="Clear completed" aria-label="Clear completed">
              <i class="uil uil-check-circle" aria-hidden="true"></i>
            </button>
            <button type="button" class="one-button-todo-clear-all-btn" title="Clear all" aria-label="Clear all">
              <i class="uil uil-trash-alt" aria-hidden="true"></i>
            </button>
          </div>
        </div>
        ${taskTools}
        <div class="one-button-todo-list" role="list"></div>
        <form class="one-button-todo-form">
          <input type="text" class="one-button-todo-input" placeholder="Add a task..." aria-label="New task" autocomplete="off">
          <button type="button" class="task-date" aria-label="Add task with due date" title="Add task with due date"><i class="uil uil-calendar-alt"></i></button>
          <button type="submit" class="one-button-todo-add-btn" aria-label="Add task">
            <i class="uil uil-plus" aria-hidden="true"></i>
          </button>
        </form>
      `.trim();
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

      bindTasks(todoWidgetEl,this);
      if (this.initialized) CalendarManager.render();
      return todoWidgetEl;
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
          const label = {'⌫':'Backspace', 'C':'Clear', '*':'Multiply', '/':'Divide', '+':'Add', '-':'Subtract', '=':'Equals'}[key] || key;
          const display = {'*':'×', '/':'÷', '-':'−'}[key] || key;
          const safeKey = this.escapeAiHtml(key);
          return `<button type="button" class="one-button-calculator-key ${cls}" data-calc-key="${safeKey}" aria-label="${label}">${display}</button>`;
        }).join('')
      )).join('');

      return `
        <div class="one-button-calculator-header">
          <div class="one-button-calculator-title">Calculator</div>
        </div>
        <div class="one-button-calculator-display">
          <input type="text" class="one-button-calculator-input" maxlength="512" inputmode="decimal" spellcheck="false" autocomplete="off" placeholder="0" aria-label="Calculator expression">
          <div class="one-button-calculator-result" aria-live="polite"></div>
        </div>
        <div class="one-button-calculator-keys" role="group" aria-label="Calculator keypad">
          ${buttons}
        </div>
      `.trim();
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

      bindCalculator(this,calculatorWidgetEl);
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
        weatherWidgetEl.tabIndex = 0;
        weatherWidgetEl.setAttribute('aria-label', 'Open weather');
        weatherWidgetEl.addEventListener('keydown', e => {
          if (e.target === weatherWidgetEl && ['Enter',' '].includes(e.key)) {
            e.preventDefault();
            weatherWidgetEl.click();
          }
        });
        weatherWidgetEl.addEventListener('click', () => {
          if (this.isEditMode || this.draggedDuringGesture) return;
          weather.open(weatherWidgetEl);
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
            <h3 style="margin:0; font-size:1.1rem;">Calendar</h3>
          </div>
          <div class="widget-actions">
            <button class="widget-btn" type="button" title="New dashboard event" data-local-event=""><i class="uil uil-plus"></i></button>
            <button class="widget-btn calendar-mode-toggle" type="button" aria-pressed="false" title="Show agenda" aria-label="Show agenda"><i class="uil uil-list"></i></button>
            <button class="widget-btn calendar-search-toggle"${toggleId} title="Search Events"><i class="uil uil-search"></i></button>
            <button type="button" class="widget-btn calendar-fullscreen-btn" title="Toggle full screen" aria-label="Toggle full screen"><i class="uil uil-expand-arrows-alt"></i></button>
          </div>
        </div>
        <div class="calendar-search-container"${searchContainerId} style="display:none; margin-bottom: 10px;">
          <input type="text" class="settings-input calendar-search-input"${searchInputId} placeholder="Find events and tasks" aria-label="Search events and tasks" style="width:100%;">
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

      calendarWidgetEl.classList.add('one-button-widget');
      calendarWidgetEl.classList.add('one-button-calendar-widget');
      calendarWidgetEl.classList.remove('hidden');
      calendarWidgetEl.dataset.widgetType = 'calendar';
      calendarWidgetEl.dataset.id = widgetId;
      calendarWidgetEl.dataset.calendarPrimary = isPrimary ? 'true' : 'false';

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
          toggleExpanded(calendarWidgetEl,calendarFullscreenBtn);
        });
      }

      if (!calendarWidgetEl.querySelector('.single-resize-handle')) {
        calendarWidgetEl.appendChild(this.buildResizeHandle('Resize calendar widget'));
      }
      if (!calendarWidgetEl.querySelector('.single-settings-handle')) {
        calendarWidgetEl.appendChild(this.buildSettingsHandle('Calendar widget settings'));
      }

      if (calendarWidgetEl.dataset.searchBound !== 'true') {
        CalendarManager.bindSearchEvents(calendarWidgetEl);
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

      for (const id of Object.keys(this.layoutById)) {
        this.ensureUtilityWidget(this.getUtilityWidgetTypeFromId(id),id);
      }
    },

    ensureUtilityWidget(type,id) {
      if (definition(type)) return this.cards.ensure(type,id);
      const factory = {
        search:this.ensureSearchWidget, time:this.ensureTimeWidget, date:this.ensureDateWidget,
        analog:this.ensureAnalogClockWidget, ai:this.ensureAiChatWidget, image:this.ensureImageWidget,
        text:this.ensureTextWidget, notes:this.ensureNotesWidget, todo:this.ensureTodoWidget,
        timer:this.ensureTimerWidget, countdown:this.ensureCountdownWidget, alarm:this.ensureAlarmWidget,
        calculator:this.ensureCalculatorWidget, weather:this.ensureWeatherWidget, calendar:this.ensureCalendarWidget,
      };
      if (id && Object.hasOwn(factory,type)) return factory[type].call(this,id);
    },

    addUtilityWidget(option) {
      const error=this.addUtilityWidgets([option]);
      if (error) {
        this.closeAddWidgetPanel();
        notify(error);
      }
    },

    addUtilityWidgets(options) {
      const requests=options.map(option=>{
        const weatherView={'weather-hourly':'hourly','weather-forecast':'forecast'}[option];
        const type=weatherView?'weather':option==='clock'?'time':option;
        return {type,weatherView};
      });
      if (requests.some(({type})=>protectedType(type) && !this.server.unlocked)) return 'Unlock server widgets first.';
      const space=this.launcher.workspace;
      const placement=space.planAdd(requests.map(({type})=>type));
      if (!placement) return requests.length===1
        ? 'No room for this widget. Resize a card or choose another page.'
        : 'These widgets won’t all fit. Select fewer or free up space on this page.';
      const widgets=[];
      for (const {type,weatherView} of requests) {
        const overlay=this.getWidgetsByType(type).find(el=>el.dataset.launcherOverlay==='true' && space.owns(el.dataset.id));
        const id=overlay?.dataset.id || (type==='ai' && this.savedAssistantId()) || this.buildUtilityWidgetId(type);
        if (this.isWidgetRemoved(id)) {
          delete this.widgetSettingsById[id].removed;
          this.saveWidgetSettings();
        }
        if (overlay) {
          delete overlay.dataset.launcherOverlay;
          overlay.classList.remove('launcher-collapsed');
        }
        const widget=overlay||this.ensureUtilityWidget(type,id);
        widgets.push(widget);
        if (weatherView) this.setWidgetSettings(id,{view:weatherView},'weather');
      }
      space.register(widgets.map(widget=>widget.dataset.id),requests[0].type,placement);
      this.closeAddWidgetPanel();
      this.syncWidgetLayouts();
      this.launcher.reveal(widgets[0]);
      if (requests.some(({type})=>type==='weather')) getLocation();
      if (widgets.length===1 && ['image','text','countdate','world','page-link'].includes(requests[0].type)) {
        this.openWidgetSettingsPanel(widgets[0]);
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

    addAppWidgets(templates,placement) {
      const ids=[];
      for (const {name,url,icon,group,libraryIcon} of templates) {
        const id=this.buildUniqueAppId(name,url);
        APPS.push({id,name,url,icon,...(group?{group:groupName(group)}:{})});
        if (libraryIcon) this.widgetSettingsById[id]={...this.getWidgetSettings(id,'app'),iconSource:'library',libraryIcon};
        ids.push(id);
      }
      this.launcher.workspace.register(ids,'app',placement);
      rerenderAllLinks();
      this.closeAddWidgetPanel();
    },

    addNewAppShortcutWidget() {
      this.closeAddWidgetPanel(true);
      this.launcher.openShortcut();
    },

    unitsToPixels(units) {
      const numeric = Number(units);
      const normalized = Number.isFinite(numeric) ? Math.max(1, numeric) : 1;
      // unit = stride - gap, so: width = w*stride - gap (works for fractional w too)
      return (normalized * this.snapStridePx) - this.snapGapPx;
    },

    getMaxUnitsForSpace(spacePx) {
      const safeSpace = Math.max(this.snapUnitPx, Math.floor(spacePx || 0));
      return Math.max(1, (safeSpace + this.snapGapPx) / this.snapStridePx);
    },

    getIconSizeRem(wUnits, hUnits) {
      const w = Math.max(1, Number(wUnits) || 1);
      const h = Math.max(1, Number(hUnits) || 1);
      const scaleUnits = Math.sqrt(w * h);
      const rem = 2.55 + ((scaleUnits - 1) * 1.1);
      return Math.max(1.4, Math.min(7.2, rem * (Number(currentSettings.iconSize) || 3) / 3));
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

      if (widgetType==='calculator') return {w:3,h:4};
      if (['timer','alarm','countdown'].includes(widgetType)) return {w:3,h:3};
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

    // Compute the occupied rectangles once per placement. For existing layouts
    // with no collisions, resizing the viewport requires no grid search at all.
    findClosestAvailableLayout(rect, w, h, sourceLayouts, excludeId, centerX, centerY) {
      const width = this.unitsToPixels(w), height = this.unitsToPixels(h);
      const occupied = Object.entries(sourceLayouts).filter(([id]) => id !== excludeId)
        .map(([,box])=>({x:box.x,y:box.y,right:box.x+this.unitsToPixels(box.w),bottom:box.y+this.unitsToPixels(box.h)}));
      const step = this.moveStepPx || this.snapStridePx;
      let best = null;
      let nearest = Infinity;
      const wantedX = centerX - width/2, wantedY = centerY - height/2;
      for (let y=0; y <= rect.height-height; y+=step) {
        const dy = (wantedY-y)**2;
        if (dy >= nearest) continue;
        const row = occupied.filter(box=>y<box.bottom-3 && y+height>box.y+3);
        for (let x=0; x <= rect.width-width; x+=step) {
          const distance = dy + (wantedX-x)**2;
          if (distance >= nearest || row.some(box=>x<box.right-3 && x+width>box.x+3)) continue;
          best = {x,y,w,h};
          nearest = distance;
        }
      }
      return best;
    },

    getDefaultLayout(widgetEl, widgetId, rect, sourceLayouts = this.layoutById) {
      const type = this.inferWidgetType(widgetEl);
      const [width,height] = ({
        app:[2,1.25], search:[7,1], time:[4,2], date:[4,2], analog:[3,3],
        ai:[4,4], image:[3,3], text:[3,2], notes:[4,3], todo:[4,4], timer:[3,3],
        countdown:[3,3], alarm:[3,3], calculator:[3,4], weather:[4,3], calendar:[5,4],
      })[type] || [2,2];
      const w = Math.min(this.getMaxUnitsForSpace(rect.width),width);
      const h = Math.min(this.getMaxUnitsForSpace(rect.height),height);
      return this.findClosestAvailableLayout(rect,w,h,sourceLayouts,widgetId,rect.width/2,rect.height/2)
        || this.placeBelow(w,h,sourceLayouts);
    },

    placeBelow(w,h,sourceLayouts) {
      const bottom = Object.values(sourceLayouts).reduce((end,box) =>
        Math.max(end,box.y + this.unitsToPixels(box.h)), 0);
      return {x:0, y:bottom + this.snapGapPx, w, h};
    },

    resolveCollision(widgetId, desiredLayout, rect, sourceLayouts = this.layoutById) {
      const {x,y,w,h} = this.sanitizeLayout(desiredLayout,rect);
      return this.findClosestAvailableLayout(rect,w,h,sourceLayouts,widgetId,
        x+this.unitsToPixels(w)/2, y+this.unitsToPixels(h)/2);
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
      return dashboardStore.commit({[ONE_BUTTON_LAYOUT_KEY]:this.layoutById});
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
        const filter = 'blur(max(1px,calc(var(--blur,18px) * '+opacity.toFixed(3)+')))';
        widgetEl.style.backdropFilter = filter;
        widgetEl.style.webkitBackdropFilter = filter;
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
      widgetEl.classList.toggle('classic-dashboard-style', widgetType !== 'app' && settings.classicStyle === true);
      if (definition(widgetType)) {
        this.applyWidgetAppearance(widgetEl,settings);
        this.cards.apply(widgetEl,settings);
        return;
      }

      if (widgetType === 'app') {
        const app = appById?.get(widgetId)
          || APPS.find(item=>item.id===widgetId)
          || (widgetId === ONE_BUTTON_DEFAULT_APP.id ? ONE_BUTTON_DEFAULT_APP : null);
        if (!app) return;
        widgetEl.target=linkTarget(widgetId);
        let iconValue = String(app.icon || '').trim();
        let useWebsiteIcon = isUsingWebsiteIcons();
        const iconSource = String(settings.iconSource || 'default').trim().toLowerCase();

        if (iconSource === 'website') {
          useWebsiteIcon = true;
        } else if (iconSource === 'custom') {
          useWebsiteIcon = false;
          iconValue = String(settings.customIcon || '').trim() || iconValue;
        } else if (iconSource === 'text' || iconSource === 'standard' || iconSource === 'library') {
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
        if (iconSource==='default' && !useWebsiteIcon && ['uil-search','uil-globe','initials','uil-apps','uil-play-circle'].includes(iconValue)) {
          const local=namedAppIcon(app.name);
          if (local) iconConfig={markup:localIcon(local),fallback:iconConfig.markup};
          else if (iconValue==='uil-search') iconConfig=getAppIconMarkup({...app,icon:'initials'},false);
        }
        if (iconSource === 'library') {
          iconConfig = {markup:localIcon(settings.libraryIcon),fallback:localIcon('art-star')};
        }
        if (iconSource === 'text') {
          const raw = String(settings.iconText || '').trim();
          const chosen = raw || getAutoText();
          const safe = this.escapeAiHtml(Array.from(chosen).slice(0, 4).join(''));
          iconConfig = {
            markup: `<span class="apps-text-icon${Array.from(chosen).length > 2 ? ' long' : ''}" aria-hidden="true">${safe}</span>`,
            fallback: `<span class="apps-text-icon${Array.from(chosen).length > 2 ? ' long' : ''}" aria-hidden="true">${safe}</span>`,
          };
        }
        const iconWrap = widgetEl.querySelector('.apps-icon');
        decorateApp(widgetEl, app, settings, useWebsiteIcon || currentSettings.brandTiles === false);
        if (iconWrap && widgetEl.dataset.brand) {
          iconWrap.replaceChildren();
        } else if (iconWrap) {
          iconWrap.innerHTML = iconConfig.markup;
          const img = iconWrap.querySelector('img.apps-favicon');
          if (img) {
            img.addEventListener('error', () => {
              iconWrap.innerHTML = iconConfig.fallback;
              if (this.activeSettingsWidgetId===widgetId) this.updateShortcutPreview(widgetEl);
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
        if (this.activeSettingsWidgetId===widgetId) this.updateShortcutPreview(widgetEl);
        return;
      }

      if (widgetType === 'search') {
        widgetEl.classList.toggle('glass-search', !settings.customSurface);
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
          if (settings.fontSize > 0 && (settings.useCustomTimeSize || !settings.classicStyle || Number(settings.fontSize) !== 5)) {
            valueEl.style.setProperty('--clock-size', Math.min(8,settings.fontSize)+'rem');
          } else valueEl.style.removeProperty('--clock-size');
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
          const selectedModel=this.aiWidgetModel(settings);
          modelSelectEl.innerHTML = this.buildAiModelOptionsMarkup(selectedModel);
          modelSelectEl.value = selectedModel;
          modelSelectEl.title=this.aiProfile().name;
        }
        if (!this.aiRequests.has(widgetId)) this.renderAiWidgetHistory(widgetEl);
        this.applyWidgetAppearance(widgetEl, settings);
        this.fitAiInputHeight(widgetEl);
        return;
      }

      if (widgetType === 'image') {
        showPictures(widgetEl,settings);
        this.applyWidgetAppearance(widgetEl, settings);
        return;
      }

      if (widgetType === 'text') {
        const contentEl = widgetEl.querySelector('.one-button-text-content');
        if (contentEl instanceof HTMLElement) {
          contentEl.textContent = String(settings.text || 'Custom Text');
          contentEl.style.fontFamily = settings.fontFamily && settings.fontFamily !== 'inherit' ? String(settings.fontFamily) : '';
          contentEl.style.fontSize = `${Math.max(0.7, Math.min(2.4, Number(settings.fontSize) || 1)).toFixed(2)}rem`;
          contentEl.style.setProperty('--text-size',contentEl.style.fontSize);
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
          titleEl.textContent = String(settings.title && settings.title !== 'Notes' ? settings.title
            : activeNote?.titleMode==='custom' && activeNote.title ? activeNote.title : 'Notes');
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
            if (editorEl.innerHTML !== nextHtml) editorEl.innerHTML = cleanNote(nextHtml);
          }
        }
        if (clearBtn instanceof HTMLButtonElement) {
          const currentText = editorEl instanceof HTMLElement ? (editorEl.textContent || '') : String(activeNote?.text || '');
          clearBtn.disabled = !String(currentText || '').trim();
        }

        this.setNotesHistoryOpen(widgetEl, widgetEl.dataset.notesHistoryOpen === 'true',state);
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

        renderTasks(widgetEl,settings);
        this.applyWidgetAppearance(widgetEl, settings);
        return;
      }

      if (['timer','countdown','alarm'].includes(widgetType)) {
        this.renderTimeTool(widgetEl,settings);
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
        weather.renderWidget(widgetEl);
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
        if (searchContainer instanceof HTMLElement) {
          if (settings.showSearch === false) {
            searchContainer.style.display = 'none';
          }
        }
        if (searchToggleBtn instanceof HTMLElement) {
          searchToggleBtn.style.display = (settings.showSearch === false) ? 'none' : '';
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
      if (widgetEl.dataset.widgetType==='search') {
        const tiny=this.unitsToPixels(layout.w)<370;
        const field=widgetEl.querySelector('.searchbox');
        if (field && field.dataset.defaultPrompt===field.placeholder) {
          field.placeholder=field.dataset.defaultPrompt=tiny?'Search':buildDefaultSearchPlaceholder(currentSettings.searchEngine);
        }
        widgetEl.classList.toggle('small-search',tiny);
        widgetEl.style.setProperty('--saved-x',layout.x+'px');
      }
      if (['todo','notes','calendar','ai'].includes(widgetEl.dataset.widgetType)) {
        const type=widgetEl.dataset.widgetType;
        const [w,h,icon,title]={
          todo:[225,148,'check-square','To-do'], notes:[222,110,'notes','Notes'],
          calendar:[260,294,'calendar-alt','Calendar'], ai:[270,205,'robot','AI chat'],
        }[type];
        const mini=this.unitsToPixels(layout.w)<w || this.unitsToPixels(layout.h)<h;
        widgetEl.classList.toggle('mini-widget',mini);
        if (mini && !widgetEl.querySelector('.mini-widget-open')) {
          const open=document.createElement('button');
          open.type='button';
          open.className='mini-widget-open';
          open.setAttribute('aria-label','Open '+title);
          open.innerHTML='<i class="uil uil-'+icon+'" aria-hidden="true"></i><span>'+title+'</span>';
          widgetEl.append(open);
          if (this.isEditMode) {
            open.inert=true;
            open.dataset.inertForEditing='';
          }
        }
      }
      widgetEl.dataset.size = `${layout.w}x${layout.h}`;
      this.applySpecialWidgetScale(widgetEl, layout);
      this.applyIconScale(widgetEl, layout);
      if (widgetEl.dataset.widgetBound !== 'true') this.applyWidgetSettings(widgetEl);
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
      if (this.launcher?.sync()) {
        this.cards?.sync();
        if (resultsContainer?.style.display==='block') placeSuggestions();
        return;
      }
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

      // Fill new slots only after placing saved cards, including when a new
      // shortcut appears first in DOM order. Do not displace existing cards.
      widgets.sort((a,b)=>Number(!!this.layoutById[b.dataset.id])-Number(!!this.layoutById[a.dataset.id]));
      widgets.forEach((widgetEl) => {
        const id = String(widgetEl.dataset.id || '').trim();
        if (!id) return;
        seen.add(id);

        const type = this.inferWidgetType(widgetEl);
        if (type) {
          widgetEl.dataset.canDelete = this.canDeleteWidget(id, type) ? 'true' : 'false';
        }

        let layout = compactResponsiveLayouts?.[id] || this.layoutById[id]
          || this.getDefaultLayout(widgetEl, id, rect, placedLayouts);
        if (!this.layoutById[id] && !compactResponsiveLayouts) rect.height = Math.max(rect.height,layout.y+this.unitsToPixels(layout.h)+this.snapGapPx);
        layout = this.sanitizeLayout(layout, rect);
        layout = this.enforceWidgetMinimumSize(widgetEl, layout, rect);

        // The responsive classic preset is already pixel-spaced as a complete
        // composition. Running the freeform collision resolver over it can
        // incorrectly send the compact weather pill beneath the app grid.
        const hadCollision = !usesManagedResponsiveLayout && this.hasCollision(id, layout, placedLayouts);
        if (hadCollision) {
          layout = this.resolveCollision(id, layout, rect, placedLayouts) || this.placeBelow(layout.w,layout.h,placedLayouts);
          rect.height = Math.max(rect.height,layout.y+this.unitsToPixels(layout.h)+this.snapGapPx);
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
      const contentBottom = Object.values(placedLayouts).reduce(
        (maxBottom, layout) => Math.max(maxBottom, Number(layout.y) + this.unitsToPixels(layout.h)),
        0
      );
      const infoTop = Math.max(493, contentBottom + 75);
      const infoSection = document.getElementById('info-section');
      const infoHeight = infoSection instanceof HTMLElement && !infoSection.hidden
        ? infoSection.offsetHeight + 40
        : 0;
      const viewportHeight = Math.max(
        Number(window.innerHeight) || 0,
        Number(document.documentElement.clientHeight) || 0
      );
      const canvasHeight = Math.max(viewportHeight - (this.getContainer?.()?.offsetTop || 0), contentBottom + 40, infoHeight ? infoTop + infoHeight : 0);
      document.documentElement.style.setProperty('--unified-info-top', `${infoTop}px`);
      document.documentElement.style.setProperty('--dashboard-canvas-height', `${Math.ceil(canvasHeight)}px`);
      this.cards?.sync();
      this.syncToggleLabel();
    },

    refresh(options = {}) {
      if (!ONE_BUTTON_MODE) return;
      this.persistNextLayout ||= options.persistLayout !== false;
      if (this.pendingLayout) return;
      this.pendingLayout = requestAnimationFrame(() => {
        this.pendingLayout = 0;
        const persistLayout = this.persistNextLayout;
        this.persistNextLayout = false;
        this.syncWidgetLayouts({persistLayout});
      });
    },

    openAddWidgetPanel() {
      if (!widgetPickerModal) return;
      if (this.deleteMode) this.setDeleteMode(false);
      settingsPanel?.classList.remove('open');
      this.closeWidgetSettingsPanel();
      this.launcher.workspace.prepareAdd();
      this.picker.prepare();
      widgetPickerModal.classList.add('open');
      widgetPickerModal.setAttribute('aria-hidden', 'false');

    },

    closeAddWidgetPanel(keepPosition=false) {
      if (keepPosition!==true) this.launcher?.workspace.cancelAdd();
      if (!widgetPickerModal) return;
      widgetPickerModal.classList.remove('open');
      widgetPickerModal.setAttribute('aria-hidden', 'true');
    },

    startInteraction(event, widgetEl, type) {
      if (this.launcher?.startInteraction(event, widgetEl, type)) return;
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

      if (event.type === 'pointercancel' || !this.draggedDuringGesture) {
        this.interaction = null;
        this.draggedDuringGesture = false;
        this.refresh({persistLayout:false});
        return;
      }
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
        finalLayout = resolved || active.startLayout;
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
      const keepFocus=document.activeElement===this.toggleBtn;
      this.isEditMode = !!enabled;
      this.launcher?.setEditing(this.isEditMode);
      for (const widget of this.getWidgets()) {
        const notes = widget.querySelector('.one-button-notes-editor');
        if (notes) notes.contentEditable = String(!this.isEditMode);
      }
      document.body.classList.toggle('one-button-edit', this.isEditMode);
      this.launcher?.workspace?.edit(this.isEditMode);
      if (keepFocus) this.toggleBtn.focus({preventScroll:true});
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
  const CloudManager = createDeferredManager('Google account', () => import('./features/cloud.js'), 'CloudManager', {tokenClient: null,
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
    tokenExpiryTimer: null}, ["setUploadState","init","initGsiClient","handleAuthClick","markAuthorizationExpired","scheduleAuthorizationExpiry","signOut","fetchUserInfo","log","updateUI","renderProfilePic","scheduleSave","uploadNow","downloadNow","saveToCloud","syncFromCloud"]);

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

  let lastDisplayDay;
  function updateTime() {
    const dateObj = new Date();
    const day=dateObj.toDateString();
    if (lastDisplayDay && lastDisplayDay !== day) {
      for (const widget of OneButtonEditor.getWidgetsByType('todo')) renderTasks(widget,OneButtonEditor.getWidgetSettings(widget.dataset.id,'todo'));
      if (CalendarManager.selectedDate.toDateString()===lastDisplayDay && CalendarManager.view==='month'
        && CalendarManager.currentDate.getMonth()===CalendarManager.selectedDate.getMonth()) CalendarManager.goToToday();
      else CalendarManager.render();
      CalendarManager.syncAgenda();
    }
    lastDisplayDay=day;
    let ticksEverySecond = !!document.querySelector('.one-button-analog-clock-widget');
    const headerFormat = currentSettings.timeFormat === '24' ? '24' : '12';

    document.querySelectorAll('#apps .one-button-time-widget[data-id]').forEach((widgetEl) => {
      const widgetId = String(widgetEl.dataset.id || '').trim();
      const valueEl = widgetEl.querySelector('.one-button-time-value');
      if (!(valueEl instanceof HTMLElement)) return;
      const settings = OneButtonEditor.getWidgetSettings(widgetId, 'time');
      const timeFormat = settings.timeFormat === '12' || settings.timeFormat === '24'
        ? settings.timeFormat
        : headerFormat;
      const showSeconds = settings.showSeconds !== false;
      ticksEverySecond ||= showSeconds;
      const formatted = formatTimeForDisplay(dateObj, timeFormat, showSeconds);
      const suffix = formatted.match(/ (AM|PM)$/i)?.[1];
      if (valueEl.dataset.time !== formatted) {
        valueEl.dataset.time = formatted;
        valueEl.textContent = suffix ? formatted.slice(0, -3) : formatted;
        if (suffix) {
          const span = document.createElement('span');
          span.textContent = ' ' + suffix;
          valueEl.append(span);
        }
      }
      widgetEl.classList.toggle('with-seconds', showSeconds);

      const dateEl = widgetEl.querySelector('.one-button-time-date');
      if (dateEl instanceof HTMLElement) {
        if (settings.showDate === true) {
          const mode = ['long', 'short', 'numeric'].includes(String(settings.dateFormat || 'long'))
            ? String(settings.dateFormat || 'long')
            : 'long';
          const label = formatDateForDisplay(dateObj, mode);
          if (dateEl.textContent !== label) {
            dateEl.textContent = label;
            dateEl.dataset.short = dateObj.toLocaleDateString('en-GB',{day:'numeric',month:'short'});
            dateEl.title = label;
          }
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
      const text = formatDateForDisplay(dateObj, settings.dateFormat || 'long');
      if (valueEl.textContent !== text) {
        valueEl.textContent = text;
        valueEl.dataset.short = dateObj.toLocaleDateString('en-GB',{day:'numeric',month:'short'});
        valueEl.title = text;
      }
    });

    updateAnalogClockWidgets(dateObj);

    if (timeUpdateTimer) clearTimeout(timeUpdateTimer);
    const period = ticksEverySecond ? 1000 : 60000;
    if (!document.hidden) timeUpdateTimer = setTimeout(updateTime, period + 10 - (Date.now() % period));
  }

  // ------------------------------
  // SEARCH WITH AUTOCOMPLETE & KEYBOARD NAV
  // ------------------------------
  function linkTarget(id) {
    const value=id && OneButtonEditor.widgetSettingsById?.[id]?.openTarget;
    return value==='new'?'_blank':value==='current'||currentSettings.openNewTab===false?'_self':'_blank';
  }
  function openDestination(url,id) {
    if (linkTarget(id)==='_self') location.assign(url);
    else window.open(url,'_blank','noopener');
  }
  const performSearch = (query, sourceInput = null) => {
    if (!query) return;

    // Keep decimals, dotted search phrases and invalid addresses as searches.
    const text = query.trim();
    if (!text) return;
    let url;
    if (/^https?:\/\//i.test(text) || /^(?:localhost|\[::1\]|(?:\d{1,3}\.){3}\d{1,3}|(?:[\p{L}\d-]+\.)+[\p{L}]{2,})(?::\d+)?(?:[/?#]\S*)?$/iu.test(text)) {
      try { url = new URL(normalizeDashboardUrl(text)); } catch {}
    }
    openDestination(url?.href || getSearchEngineMeta(currentSettings.searchEngine).searchUrl(text));
    if (sourceInput instanceof HTMLInputElement) {
      sourceInput.value = '';
    } else if (searchInput) {
      searchInput.value = '';
    }
  };

  const fetchSuggestions = (query,signal) => currentSettings.webSuggestions && currentSettings.searchEngine==='google'
    ? lookupWebSuggestions(query,signal)
    : Promise.resolve([]);

  const displaySuggestions = (suggestions) => {
    suggestionIndex = -1;
    resultsContainer.replaceChildren();
    resultsContainer.classList?.remove('using-keyboard');
    searchInput.setAttribute?.('aria-expanded',String(suggestions.length > 0));
    searchInput.removeAttribute?.('aria-activedescendant');
    if (suggestions.length === 0) {
      resultsContainer.style.display = 'none';
      return;
    }

    suggestions.slice(0,5).forEach((suggestion,index)=>{
      const item=document.createElement('div');
      const local=typeof suggestion==='object';
      const name=local ? suggestion.name : suggestion;
      item.className='autocomplete-item';
      item.id='suggestion-'+index;
      item.setAttribute?.('role','option');
      item.setAttribute?.('aria-selected','false');
      if (local) {
        item.className+=suggestion.run?' tool-result':' local-result';
        const icon=document.createElement('i');
        icon.className='uil '+(suggestion.icon || 'uil-apps');
        icon.setAttribute('aria-hidden','true');
        const label=document.createElement('span');
        label.textContent=name;
        item.append(icon,label);
        item.dataset.detail=suggestion.detail || 'App';
        if (suggestion.duplicate) item.classList.add('same-label');
        item.title=name+' · '+item.dataset.detail;
        item.setAttribute('aria-label',item.title);
      } else {
        item.className+=' web-result';
        item.textContent=name;
      }
      item.addEventListener('mousedown',event=>event.preventDefault());
      // Moving or redrawing results under a stationary pointer must not
      // choose a different destination when the user presses Enter.
      item.addEventListener('click',()=>{
        searchInput.value='';
        dismissSuggestions();
        if (!local) performSearch(suggestion);
        else if (suggestion.run) suggestion.run();
        else openDestination(suggestion.url,suggestion.appId);
      });
      resultsContainer.appendChild(item);
    });
    resultsContainer.style.display = 'block';
    placeSuggestions();
  };

  function placeSuggestions() {
    const card=resultsContainer.parentElement;
    if (!card || resultsContainer.style.display!=='block') return;
    const box=card.getBoundingClientRect();
    const scale=box.height/card.offsetHeight || 1;
    const below=innerHeight-box.bottom;
    const above=below<(resultsContainer.scrollHeight+20)*scale && box.top>below;
    resultsContainer.classList.toggle('above-search',above);
    resultsContainer.style.maxHeight=Math.max(0,Math.min(340,(above?box.top:below)/scale-20))+'px';
  }
  let debounceTimer, suggestionController;
  let suggestionRequestId = 0;
  const dismissSuggestions = () => {
    ++suggestionRequestId;
    suggestionController?.abort();
    clearTimeout(debounceTimer);
    displaySuggestions([]);
  };
  const localMatches = query => {
    if (!query || typeof APPS === 'undefined') return [];
    const needle = query.toLowerCase();
    const found=[];
    for (const app of APPS) {
      if (OneButtonEditor.launcher && !OneButtonEditor.launcher.workspace.owns(app.id)) continue;
      const label=OneButtonEditor.widgetSettingsById[app.id]?.labelText || app.name;
      const names=[String(label).toLowerCase(),app.name.toLowerCase()];
      const domain=app.url.replace(/^https?:\/\/(www\.)?/i,'').toLowerCase();
      const rank=names.includes(needle)?0:names.some(name=>name.startsWith(needle))?1:
        domain.startsWith(needle)?2:names.some(name=>name.includes(needle))?3:app.group?.toLowerCase().includes(needle)?4:-1;
      if (rank>=0) found.push({name:String(label),url:app.url,appId:app.id,rank});
    }
    const apps=found.sort((a,b)=>a.rank-b.rank).slice(0,3);
    for (const result of apps) {
      try {
        const url=new URL(result.url);
        if (!/^https?:$/.test(url.protocol)) continue;
        const sameName=apps.some(other=>other!==result && other.name===result.name);
        const host=url.host.replace(/^www\./i,'');
        const path=url.pathname.length>34?'…'+url.pathname.slice(-33):url.pathname;
        if (sameName) result.duplicate=true;
        result.detail=host+(sameName && url.pathname!=='/' ? path : '');
      } catch { /* Local and relative links may not have a hostname. */ }
    }
    return [...apps,...findTools(OneButtonEditor,needle,searchInput)].slice(0,4);
  };
  const requestSuggestions = async (query, requestId) => {
    suggestionController?.abort();
    suggestionController = new AbortController();
    const suggestions = await fetchSuggestions(query,suggestionController.signal);
    if (requestId !== suggestionRequestId || suggestionIndex>=0 || document.activeElement !== searchInput
      || searchInput.value.trim() !== query) return;
    const local=localMatches(query);
    const seen=new Set(local.map(item=>item.name.toLowerCase()));
    displaySuggestions([...local,...suggestions.filter(text=>{
      const key=text.trim().toLowerCase();
      if (!key || seen.has(key)) return false;
      seen.add(key);
      return true;
    })]);
  };
  // Only one input can own focus. Move the single listbox to that card,
  // aborting any pending results from the previous page first.
  const boundSearches=new WeakSet();
  function bindSuggestions(field) {
    if (!field || boundSearches.has(field)) return;
    boundSearches.add(field);
    function activate() {
      if (field===searchInput && resultsContainer.parentElement===field.closest('.one-button-search-widget')) return;
      dismissSuggestions();
      searchInput=field;
      field.closest('.one-button-search-widget')?.append(resultsContainer);
      originalSearchQuery=field.value;
    }
    function suggest() {
      activate();
      originalSearchQuery=field.value;
      dismissSuggestions();
      const query=field.value.trim();
      if (!query) return;
      const matches=localMatches(query);
      displaySuggestions(matches);
      if (currentSettings.searchEngine!=='google' || !suggestible(query)) return;
      const id=suggestionRequestId;
      if (currentSettings.webSuggestions) {
        debounceTimer=setTimeout(()=>requestSuggestions(query,id),160);
      }
    }
    field.addEventListener('input',event=>{
      if (event.isComposing) dismissSuggestions();
      else suggest();
    });
    field.addEventListener('compositionend',suggest);
    field.addEventListener('focus',suggest);

    field.addEventListener("keydown", (e) => {
      if (e.isComposing) return;
      activate();
      const items = resultsContainer.style.display === 'none' ? [] : resultsContainer.querySelectorAll('.autocomplete-item');
      if (e.key === 'Escape') {
        if (suggestionIndex >= 0) searchInput.value = originalSearchQuery;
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
        if (!e.shiftKey && items.length > 0 && suggestionIndex > -1) {
          e.preventDefault();
          searchInput.value = items[suggestionIndex].textContent;
          dismissSuggestions();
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
        item.setAttribute('aria-selected',String(index === suggestionIndex));
        if (index === suggestionIndex) {
          searchInput.setAttribute('aria-activedescendant',item.id);
          item.scrollIntoView({block:'nearest'});
        } else if (suggestionIndex === -1) searchInput.removeAttribute('aria-activedescendant');
      });
    }

    field.addEventListener('blur', () => {
      setTimeout(() => { if (field===searchInput && document.activeElement !== field) dismissSuggestions(); },140);
    });
  }
  bindSuggestions(searchInput);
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
      // Never pass a local address or an IP literal to the external favicon service.
      const host = parsed.hostname;
      if (!host.includes('.') || host.includes(':') || /^[\d.]+$/.test(host)
        || /\.(?:localhost|local|home|internal|lan|test|invalid|arpa)$/i.test(host)) return '';
      return `https://www.google.com/s2/favicons?sz=128&domain_url=${encodeURIComponent(parsed.origin)}`;
    } catch (error) {
      return '';
    }
  }

  function getAppIconMarkup(app, useWebsiteIcons) {
    const iconValue = String(app?.icon || '').trim();
    const forceWebsiteIcon = isWebsiteIconValue(iconValue);
    const classIcon = escapeHtml(iconValue && !isImageIconValue(iconValue) && !forceWebsiteIcon ? iconValue : 'uil-apps');
    const safeIconValue = escapeHtml(iconValue);
    const safeFaviconUrl = useWebsiteIcons || forceWebsiteIcon ? escapeHtml(getWebsiteFaviconUrl(app.url)) : "";

    if (isImageIconValue(iconValue)) {
      return {
        markup: `<img class="apps-favicon apps-custom-icon" src="${safeIconValue}" alt="" loading="lazy">`,
        fallback: useWebsiteIcons && safeFaviconUrl
          ? `<img class="apps-favicon" src="${safeFaviconUrl}" alt="" loading="lazy">`
          : `<i class="uil ${classIcon}"></i>`
      };
    }

    if ((!useWebsiteIcons && iconValue === 'initials') || ((useWebsiteIcons || forceWebsiteIcon) && !safeFaviconUrl)) {
      const markup = '<span class="apps-text-icon" aria-hidden="true">'+escapeHtml(Array.from(app.name || '?').slice(0,2).join('').toUpperCase())+'</span>';
      return {markup,fallback:markup};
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

  let appById;
  function generateApps() {
    if (!appsLoop) return;
    // Adopt early anchors in place, so a pointer already pressed on a
    // shortcut still releases on the same element when startup finishes.
    const early=new Map([...appsLoop.querySelectorAll('.instant-link')].map(el=>[el.dataset.id,el]));
    if (!early.size) appsLoop.replaceChildren();
    const appsToRender = Array.isArray(APPS) && APPS.length
      ? APPS
      : (!ONE_BUTTON_MODE ? [ONE_BUTTON_DEFAULT_APP] : []);
    const fragment = document.createDocumentFragment();
    appById = new Map(appsToRender.map(app=>[app.id,app]));
    appsToRender.forEach(app => {
      const existing=early.get(app.id);
      const appLink=existing || document.createElement('a');
      if (existing) {
        appLink.removeAttribute('style');
        existing.before(fragment);
        early.delete(app.id);
      }
      appLink.className = 'apps-item';
      appLink.href = app.url;
      appLink.title = app.url;
      // Filtering must work before the screen containing this link has
      // ever been painted. Set the accessible name for every link now.
      appLink.setAttribute('aria-label',app.name||app.url);
      appLink.target = linkTarget(app.id);
      if (app.group) appLink.dataset.group=app.group;
      appLink.rel = 'noopener';
      // Native anchor dragging competes with the pointer-driven dashboard
      // editor, especially when the gesture starts on an icon or label.
      appLink.draggable = false;
      appLink.dataset.id = app.id;
      appLink.dataset.widgetType = 'app';
      // The widget preferences choose the final icon before the first paint.
      appLink.innerHTML = '<div class="apps-icon"></div><div class="apps-text"><span></span></div>';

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

      if (!existing) fragment.appendChild(appLink);
    });
    for (const obsolete of early.values()) obsolete.remove();
    appsLoop.append(fragment);
    // Apply groups, labels and edit controls before newly created links become interactive.
    if (OneButtonEditor.initialized) OneButtonEditor.syncWidgetLayouts();
  }

  function rerenderAllLinks() {
    generateApps();
  }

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
      const url = normalizeDashboardUrl(app.url);
      if (!url) return;
      const icon = String(app.icon || '').trim() || 'initials';
      const requestedId = String(app.id || '').trim();
      const baseId = requestedId && !/^(?:widget-|__proto__$|constructor$|prototype$)/.test(requestedId)
        ? requestedId : buildAppIdFromData({ name, url }, index);

      let uniqueId = baseId;
      let suffix = 1;
      while (seenIds.has(uniqueId)) {
        uniqueId = `${baseId}-${suffix}`;
        suffix += 1;
      }
      seenIds.add(uniqueId);

      const group=groupName(app.group);
      normalized.push({ id: uniqueId, name, url, icon, ...(group ? {group} : {}) });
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
    return dashboardStore.commit({[STORAGE_KEYS.MODE_APPS[mode]]: APPS, [STORAGE_KEYS.MODE_SITES[mode]]: SITES});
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
          data: JSON.parse(JSON.stringify(item.data,portableSetting)),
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
          CloudManager.scheduleSave(true);
        }
        return { ok: true, degraded: true, error };
      } catch (error2) {
        return { ok: false, degraded: false, error: error2 || error };
      }
    }

    if (typeof CloudManager !== 'undefined' && CloudManager && typeof CloudManager.scheduleSave === 'function') {
      CloudManager.scheduleSave(true);
    }
    return { ok: true, degraded: false, error: null };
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

    if (affectsBackgroundCycle) {
      startBackgroundCycle();
      renderCustomBackgrounds();
    }
    if ('bgMode' in patch || 'brandColor' in patch || 'bgDim' in patch) syncThemeSelection();

    if (save) saveAllSettings();
  }

  // Keep wallpaper browsing out of startup's network queue. The full-size URL
  // stays on the card for selection; only its preview is resized.
  const setSettingsPreview = (thumb, background) => {
    let preview = background;
    try {
      const url = new URL(background);
      if (url.hostname === 'images.unsplash.com') {
        url.searchParams.set('w', '360');
        url.searchParams.set('q', '60');
        preview = url.href;
      }
    } catch (error) { /* Local/data backgrounds retain their original URL. */ }
    const image = document.createElement('img');
    image.alt = '';
    image.loading = 'lazy';
    image.decoding = 'async';
    image.width = 360;
    image.height = 203;
    image.className = 'background-preview';
    image.addEventListener('error', () => { image.hidden = true; }, { once: true });
    if (settingsPanel.classList.contains('open')) image.src = preview;
    else image.dataset.previewSrc = preview;
    thumb.appendChild(image);
  };

  function syncThemeSelection() {
    const scene=document.body.dataset.boardScene;
    const selectedBackground=scene?.startsWith('online-')?DEFAULTS.BACKGROUND_IMAGES.filter(bg=>bg.startsWith('https://'))[Number(scene.slice(7))]
      :scene?'./assets/'+scene+'.webp':currentSettings.bgMode==='shuffle'?'shuffle'
      :currentSettings.bgMode==='static'?currentSettings.background:null;
    for (const el of document.querySelectorAll('.background-grid .background-option[data-bg]')) {
      const on=el.dataset.bg===selectedBackground;
      el.classList.toggle('active',on);
      el.setAttribute('aria-pressed',String(on));
    }
    for (const option of document.querySelectorAll('.built-in-theme')) {
      const selected = selectedBackground === option.dataset.bg
        && currentSettings.brandColor === option.dataset.accent && Number(currentSettings.bgDim) === Number(option.dataset.dim);
      option.setAttribute('aria-pressed',String(selected));
    }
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

  async function prepareBackgroundUpload(file, target='wallpaper') {
    if (!(file instanceof Blob) || (!file.type.startsWith('image/') && !/\.(?:png|jpe?g|webp|avif|gif|svg)$/i.test(file.name || ''))) {
      throw new Error('Only image files are supported.');
    }
    const source = !file.type && /\.svg$/i.test(file.name) ? new Blob([file],{type:'image/svg+xml'}) : file;
    const image = await loadBackgroundImage(source);
    const maxSide = {wallpaper:2560, photo:1920, icon:320}[target];
    const budget = {wallpaper:640, photo:340, icon:72}[target]*1024;
    if (!image.naturalWidth || !image.naturalHeight) throw Error('Empty image.');
    // Preserve compact icons and small animations. Avoid serializing full-size
    // camera images or embedding the same picture twice in a carousel.
    if ((source.type==='image/gif' || (target==='icon' && source.type==='image/svg+xml')) && source.size<=budget) {
      return readBlobAsDataUrl(source);
    }
    let scale = Math.min(1,maxSide/Math.max(image.naturalWidth,image.naturalHeight));
    const canvas = document.createElement('canvas');
    const context = canvas.getContext('2d');
    if (!context) throw new Error('Image processing is unavailable.');
    const encode = (type,quality) => new Promise((resolve,reject) => {
      canvas.toBlob(blob=>blob ? resolve(blob) : reject(new Error('Image encoding failed.')),type,quality);
    });
    for (let attempt=0; attempt<5; attempt++) {
      canvas.width = Math.max(1,Math.round(image.naturalWidth*scale));
      canvas.height = Math.max(1,Math.round(image.naturalHeight*scale));
      context.drawImage(image,0,0,canvas.width,canvas.height);
      let result = await encode('image/webp',attempt ? .8 : .88);
      if (result.type !== 'image/webp' && target !== 'icon' && result.size > budget) {
        result = await encode('image/jpeg',.83);
      }
      if (result.size <= budget) return readBlobAsDataUrl(result);
      scale *= Math.min(.88,Math.sqrt(budget/result.size)*.95);
    }
    throw new Error('This image is too large to keep in browser storage.');
  }

  function addCustomBackground(url) {
      const previousBackgrounds = Array.isArray(currentSettings.customBackgrounds)
          ? currentSettings.customBackgrounds.slice()
          : [];
      const previousMode = currentSettings.bgMode;
      const previousBackground = currentSettings.background;
      if (previousBackgrounds.includes(url)) {
        notify('Already in your playlist');
        return false;
      }
      const isFirstPicture = previousBackgrounds.length === 0;

      currentSettings.customBackgrounds = [...previousBackgrounds, url];
      if (isFirstPicture) {
          currentSettings.bgMode = 'static';
          currentSettings.background = url;
      }

      if (!saveAllSettings({tentative:true})) {
          notify('Could not save this wallpaper. Check browser storage or try a smaller image.');
          currentSettings.customBackgrounds = previousBackgrounds;
          currentSettings.bgMode = previousMode;
          currentSettings.background = previousBackground;
          return false;
      }

      startBackgroundCycle();
      applySetting('customBackgrounds', currentSettings.customBackgrounds);
      if (isFirstPicture) {
          applySetting('bgMode', currentSettings.bgMode);
          applySetting('background', currentSettings.background);
      }
      renderCustomBackgrounds();
      return true;
  }

  function removeCustomBackground(index) {
    const previous = currentSettings.customBackgrounds;
    const list = previous.filter((_,i)=>i!==index);
    const patch = {customBackgrounds:list};
    if (previous[index] === currentSettings.background || !list.length && currentSettings.bgMode === 'cycle') {
      patch.background = list[0] || CONFIG.DEFAULT_SETTINGS.background;
    }
    if (!list.length && currentSettings.bgMode === 'cycle') patch.bgMode = 'static';
    const prior = {background:currentSettings.background,bgMode:currentSettings.bgMode};
    updateSettingsBatch(patch);
    notify('Picture removed','Undo',()=>{
      const restored = [...currentSettings.customBackgrounds];
      if (!restored.includes(previous[index])) restored.splice(index,0,previous[index]);
      updateSettingsBatch({...prior,customBackgrounds:restored});
      notify('Picture restored');
    });
  }

  function renderCustomBackgrounds() {
      if (!customBgList) return;
      customBgList.innerHTML = '';

      const list = currentSettings.customBackgrounds || [];
      const isCycle = currentSettings.bgMode === 'cycle';
      bgModeButtons.forEach((button) => {
          const mode = button.dataset.bgMode;
          button.classList.toggle('active', mode === currentSettings.bgMode);
          button.setAttribute('aria-pressed',String(mode === currentSettings.bgMode));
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
          const use = document.createElement('button');
          use.type = 'button';
          use.className = 'use-picture';
          use.setAttribute('aria-label', 'Use picture ' + (index+1));
          use.setAttribute('aria-pressed', String(currentSettings.background === bg && !isCycle));
          thumb.classList.toggle('active', currentSettings.background === bg && !isCycle);
          setSettingsPreview(use, bg);
          use.addEventListener('click', () => updateSettingsBatch({bgMode:'static',background:bg}));
          thumb.append(use);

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
    if (key==='webSuggestions') {
      currentSettings.webSuggestionsChosen=true;
      dismissSuggestions();
    }
    updateSettingsBatch({[key]:value});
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

  // Use the chosen colour on solid buttons. Icons and thin outlines sit on
  // dark glass, where deep colours need a lighter shade of the same hue.
  function applyAccent(root, value) {
    const rgb = (cssColorToRgbTriplet(value) || '183,216,255').split(',').map(Number);
    const lightness = channels => {
      const [r,g,b] = channels.map(c => c <= 10 ? c/3294.6 : ((c/255+.055)/1.055)**2.4);
      return .2126*r + .7152*g + .0722*b;
    };
    const hex = '#' + rgb.map(c=>c.toString(16).padStart(2,'0')).join('');
    const l = lightness(rgb);
    let tint = rgb;
    for (let i=1; i<=20 && lightness(tint)<.38; ++i) {
      tint = rgb.map(c=>Math.round(c + (255-c)*i/20));
    }
    root.style.setProperty('--accent-fill',hex);
    root.style.setProperty('--accent-ink', l < .18 ? '#fff' : (l < .24 ? '#000' : '#111827'));
    root.style.setProperty('--brand-color', l < .38 ? 'rgb('+tint.join(',')+')' : hex);
    root.style.setProperty('--brand-rgb',tint.join(','));
    let matched = false;
    document.querySelectorAll('.color-option[data-color]').forEach(el=>{
      const active = el.dataset.color === hex;
      el.classList.toggle('active',active);
      el.setAttribute('aria-pressed',String(active));
      matched ||= active;
    });
    const picker = document.querySelector('.color-option input[type=color]');
    if (picker) {
      picker.value = hex;
      picker.parentElement.classList.toggle('active',!matched);
    }
  }

  function applySetting(key, value) {
    const root = document.documentElement;
    switch (key) {
      case 'brandColor':
        applyAccent(root,value);
        break;
      case 'background':
        // Only apply image if it's a URL, not the 'shuffle' keyword
        if (value && value !== 'shuffle') {
          setWallpaper(value);
        }
        syncThemeSelection();
        break;
      case 'bgDim':
        root.style.setProperty('--bg-dim', value);
        bgDimSlider.value = value;
        break;
      case 'iconSize':
        root.style.setProperty('--brand-scale', (Number(value) || 3)/3);
        root.style.setProperty('--icon-size', `${value}rem`);
        iconSizeSlider.value = value;
        if (initialSettingsLoaded) OneButtonEditor.refresh({persistLayout:false});
        break;
      case 'dashboardMode':
        break;
      case 'homeAppRows':
        if (initialSettingsLoaded) OneButtonEditor.refresh({persistLayout:false});
        break;
      case 'openNewTab':
        if (document.getElementById('open-target-copy')) document.getElementById('open-target-copy').textContent=value===false
          ?'Shortcuts and searches replace this tab. Turn on to keep the dashboard open.'
          :'Shortcuts and searches open in a new tab. Turn off to use the current tab.';
        if (initialSettingsLoaded) document.querySelectorAll('#apps-loop .apps-item,.tool-widget a[data-target],.live-widget a[data-target]').forEach(tile=>tile.target=linkTarget(tile.dataset.id));
        break;
      case 'brandTiles':
        if (initialSettingsLoaded) generateApps();
        break;
      case 'panelStyle':
        document.body.dataset.panels=['solid','system'].includes(value)?value:'glass';
        break;
      case 'profileDisplay': {
        const profile=document.getElementById('user-profile-pic');
        profile.hidden=value==='hidden';
        profile.dataset.display=value==='photo'?'photo':'name';
        break;
      }
      case 'compactDock':
        document.body.classList.toggle('compact-dock',value===true);
        break;
      case 'reduceMotion':
        document.body.classList.toggle('reduce-motion',value === true);
        break;
      case 'useWebsiteIcons':
        if (websiteIconToggle) websiteIconToggle.checked = (value === true || value === 'true');
        if (initialSettingsLoaded) generateApps();
        break;
      case 'aiModel':
        OneButtonEditor.getWidgetsByType('ai').forEach(el => OneButtonEditor.applyWidgetSettings(el));
        break;
      case 'webSuggestions': {
        const toggle=document.getElementById('web-suggestions');
        if (toggle) toggle.checked=value===true;
        break;
      }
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
      case 'timeFormat': {
        updateTime();
        weather.render();
        const btn12 = document.getElementById('tf-12');
        const btn24 = document.getElementById('tf-24');
        if (btn12 && btn24) {
          btn12.setAttribute('aria-pressed',String(value === '12'));
          btn24.setAttribute('aria-pressed',String(value === '24'));
          btn12.style.background = value === '12' ? 'rgba(255,255,255,0.2)' : 'transparent';
          btn24.style.background = value === '24' ? 'rgba(255,255,255,0.2)' : 'transparent';
        }
        break;
      }
      case 'clockColor': {
        document.querySelectorAll('#apps .one-button-time-widget[data-id], #apps .one-button-date-widget[data-id]').forEach((widgetEl) => {
          OneButtonEditor.applyWidgetSettings(widgetEl);
        });

        const isColored = value === true || value === 'true';
        const toggle = document.getElementById('clock-color-toggle');
        if (toggle) toggle.checked = isColored;
        break;
      }
      case 'centerApps': {
        const container = document.getElementById('container');
        if (container) {
          if (value === true || value === 'true') container.classList.add('centered-layout');
          else container.classList.remove('centered-layout');
        }
        const centerToggle = document.getElementById('center-apps-toggle');
        if (centerToggle) centerToggle.checked = (value === true || value === 'true');
        break;
      }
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

    // Older dashboards saved the old off default even when the switch was untouched.
    if (!currentSettings.webSuggestionsChosen) currentSettings.webSuggestions = CONFIG.DEFAULT_SETTINGS.webSuggestions;

    // Validate dashboard mode
    currentSettings.dashboardMode = 'widgets';

    // A refreshed model list may contain models newer than the bundled list.
    if (!Object.hasOwn(CONFIG.AI_MODELS,currentSettings.aiModel)) {
      if (/^gemini-[\w.-]+$/.test(currentSettings.aiModel)) CONFIG.AI_MODELS[currentSettings.aiModel] = currentSettings.aiModel;
      else currentSettings.aiModel = CONFIG.DEFAULT_SETTINGS.aiModel;
    }

    // Backward compatibility for old 'shuffle' setting
    if (currentSettings.background === 'shuffle' && currentSettings.bgMode === 'static') {
        currentSettings.bgMode = 'shuffle';
    }

    Object.entries(currentSettings).forEach(([key, value]) => applySetting(key, value));
    // Choose the slideshow image after applying the stored static background.
    startBackgroundCycle();
    initialSettingsLoaded = true;
  }

  function startBackgroundCycle() {
    if (bgCycleIntervalId) clearInterval(bgCycleIntervalId);
    bgCycleIntervalId = null;
    const {bgMode, bgInterval, customBackgrounds:list} = currentSettings;
    const shuffle = bgMode === 'shuffle';
    if (!shuffle && (bgMode !== 'cycle' || !Array.isArray(list) || !list.length)) return;
    let previous;
    const change = () => {
      if (shuffle) return setRandomBackgroundImage();
      const alternatives = list.filter(item=>item !== previous);
      const choices = alternatives.length ? alternatives : list;
      previous = choices[Math.floor(Math.random()*choices.length)];
      applySetting('background',previous);
    };
    change();
    if (bgInterval !== 'refresh') {
      bgCycleIntervalId = setInterval(change,Math.max(1000,Number(bgInterval) || 60000));
    }
  }

  function saveAllSettings(options) {
    const mode = getModeToken();
    const globalToSave = {};
    const modeToSave = {};
    Object.entries(currentSettings).forEach(([key, value]) => {
      if (GLOBAL_SETTING_KEYS.has(key)) globalToSave[key] = value;
      else modeToSave[key] = value;
    });

    globalToSave.dashboardMode = 'widgets';
    return dashboardStore.commit({
      [STORAGE_KEYS.GLOBAL_SETTINGS]:globalToSave,
      [STORAGE_KEYS.MODE_SETTINGS[mode]]:modeToSave,
    },options);
  }

  function backupSnapshot() {
    const globalSettings = safeParseJson(dashboardStore.get(STORAGE_KEYS.GLOBAL_SETTINGS), {});
    const classicSettings = loadStoredSettings(STORAGE_KEYS.MODE_SETTINGS.classic);
    const widgetsSettings = safeParseJson(dashboardStore.get(STORAGE_KEYS.MODE_SETTINGS.widgets), {});
    const classicApps = safeParseJson(dashboardStore.get(STORAGE_KEYS.MODE_APPS.classic) || 'null', []);
    const classicSites = safeParseJson(dashboardStore.get(STORAGE_KEYS.MODE_SITES.classic) || 'null', []);
    const widgetsApps = safeParseJson(dashboardStore.get(STORAGE_KEYS.MODE_APPS.widgets) || 'null', []);
    const widgetsSites = safeParseJson(dashboardStore.get(STORAGE_KEYS.MODE_SITES.widgets) || 'null', []);
    const widgetSettings = safeParseJson(dashboardStore.get(ONE_BUTTON_WIDGET_SETTINGS_KEY) || 'null', {});
    const widgetLayout = safeParseJson(dashboardStore.get(ONE_BUTTON_LAYOUT_KEY) || 'null', {});
    const designs = loadDashboardDesigns();

    return {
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
          responsiveLayout: dashboardStore.get('dashboard_classic_responsive_layout') === '1',
        },
      },
      chatHistory: safeParseJson(dashboardStore.get('dashboard_chat_histories'), []),
      designs,
      workspace: safeParseJson(dashboardStore.get(pagesKey),null) || undefined,
      timestamp: Date.now(),
    };
  }

  const backupFile=data=>new Blob([JSON.stringify(data,portableSetting,2)],{type:'application/json'});
  const inventory=document.getElementById('backup-inventory');
  inventory.ontoggle=()=>{
    if (!inventory.open) return;
    const data=backupSnapshot();
    describeBackup(data,inventory.querySelector('dl'),backupFile(data).size);
  };

  function exportSettings() {
    const dataStr = URL.createObjectURL(backupFile(backupSnapshot()));
    setTimeout(() => URL.revokeObjectURL(dataStr),30000);
    const downloadAnchorNode = document.createElement('a');
    downloadAnchorNode.setAttribute("href", dataStr);
    downloadAnchorNode.setAttribute("download", "dashboard_settings.json");
    document.body.appendChild(downloadAnchorNode);
    downloadAnchorNode.click();
    downloadAnchorNode.remove();
  }

  async function resetUnifiedDashboard() {
    if (localStorage.temporary===true) return notify('This is a temporary session. Your saved dashboard is unchanged.');
    if (dashboardStore.unsaved) return notify('Save pending edits before resetting.');
    const confirmed = await confirmAction('Reset your dashboard?',
      'This removes your pages, layouts, apps, widgets, notes, tasks, local events, photos, designs, settings, weather location, AI keys and chats, including older dashboard saves in this browser. Your Drive backup stays unchanged. Automatic sync pauses on this browser.',
      'Reset dashboard',{danger:true,download:exportSettings});
    if (!confirmed) return;

    const defaultApps = DEFAULTS.APPS.map((app) => ({ ...app }));
    try {
      writeTransaction(localStorage,[
        // Exports still include classic-mode collections for compatibility.
        // A confirmed reset must not let those older copies reappear.
        [STORAGE_KEYS.LEGACY_SETTINGS,null], [STORAGE_KEYS.LEGACY_APPS,null], [STORAGE_KEYS.LEGACY_SITES,null],
        [STORAGE_KEYS.MODE_SETTINGS.classic,null], [STORAGE_KEYS.MODE_APPS.classic,null], [STORAGE_KEYS.MODE_SITES.classic,null],
        [LOCAL_META_KEYS.CLOUD_PUSH_ON_START,null], ['google_auto_sync','off'],
        [pagesKey,null], ['dashboard_launch_geometry_v1',null], ['dashboard_pages_v1',null], ['dashboard_last_page',null], ['dashboard_server_widget_access_v1',null],
        [DASHBOARD_DESIGNS_KEY,null], ['dashboard_chat_histories',null], ['dashboard_ai_profiles_v1',null], ['google_ai_sync_v1',null],
        [STORAGE_KEYS.GLOBAL_SETTINGS,JSON.stringify({dashboardMode:'widgets'})],
        [STORAGE_KEYS.MODE_SETTINGS.widgets,'{}'],
        [STORAGE_KEYS.MODE_APPS.widgets,JSON.stringify(defaultApps)],
        [STORAGE_KEYS.MODE_SITES.widgets,'[]'],
        [ONE_BUTTON_LAYOUT_KEY,JSON.stringify(starterLayout(defaultApps))],
        [ONE_BUTTON_WIDGET_SETTINGS_KEY,JSON.stringify(applyClassicWidgetAppearancePreset({},defaultApps))],
        ['dashboard_classic_responsive_layout','1'], ['dashboard_weather_city',null], ['dashboard_weather_mode','off'],
        [LOCAL_META_KEYS.LAST_MODIFIED,String(Date.now())],
      ]);
    } catch {
      notify('Could not reset your dashboard. Check browser storage and try again.');
      return;
    }
    try {sessionStorage.removeItem('dashboard_ai_tab_v1');} catch {}
    await weather.forget();
    location.reload();
  }

  function validateSettingsData(imported) {
    const isRecord = (value) => !!value && typeof value === 'object' && !Array.isArray(value);
    const fail = () => { throw new Error('Invalid dashboard backup. Your saved dashboard has not been changed.'); };
    if (!isRecord(imported)) fail();
    if (imported.version!=null && ![1,2,3].includes(imported.version)) fail();
    const isEntry = value => isRecord(value) && typeof value.url==='string' && !!normalizeDashboardUrl(value.url);
    const checkWidget = value => {
      if (!isRecord(value)) fail();
      for (const field of ['notes','items','conversations','chatHistory']) {
        if (value[field]!=null && (!Array.isArray(value[field]) || !value[field].every(isRecord))) fail();
      }
      for (const conversation of value.conversations||[]) {
        if (!Array.isArray(conversation.messages) || !conversation.messages.every(isRecord)) fail();
      }
    };
    if (!['settings', 'apps', 'sites', 'globalSettings', 'modes', 'widgetSettings', 'widgetLayout', 'chatHistory', 'designs']
      .some((key) => Object.hasOwn(imported, key))) fail();
    const checkSettings = (settings) => {
      if (!isRecord(settings)) fail();
      if (Object.hasOwn(settings,'calendarEvents') && (!Array.isArray(settings.calendarEvents) ||
        !settings.calendarEvents.every(event=>isRecord(event) && typeof event.summary==='string'
          && typeof event.id==='string' && isRecord(event.start) && isRecord(event.end)
          && Number.isFinite(Date.parse(event.start.dateTime || event.start.date))
          && Number.isFinite(Date.parse(event.end.dateTime || event.end.date))))) fail();
      if (Object.hasOwn(settings, 'customBackgrounds')
        && (!Array.isArray(settings.customBackgrounds) || !settings.customBackgrounds.every((item) => typeof item === 'string'))) fail();
    };
    const checkSection = (section) => {
      if (!isRecord(section)) fail();
      if (Object.hasOwn(section, 'settings')) checkSettings(section.settings);
      for (const key of ['apps', 'sites']) {
        if (Object.hasOwn(section, key) && (!Array.isArray(section[key]) || !section[key].every(isEntry))) fail();
      }
      if (Object.hasOwn(section, 'widgetSettings')) {
        if (!isRecord(section.widgetSettings)) fail();
        Object.values(section.widgetSettings).forEach(checkWidget);
      }
      if (Object.hasOwn(section, 'widgetLayout')) {
        if (!isRecord(section.widgetLayout)) fail();
        for (const layout of Object.values(section.widgetLayout)) {
          if (!isRecord(layout) || !['x', 'y', 'w', 'h'].every((key) => Number.isFinite(Number(layout[key])))
            || Number(layout.w) <= 0 || Number(layout.h) <= 0) fail();
        }
      }
    };
    checkSection(imported);
    if (imported.workspace!=null && !validWorkspace(imported.workspace)) fail();
    if (imported.pages!=null) {
      if (!isRecord(imported.pages) || !Array.isArray(imported.pages.pages) || !imported.pages.pages.length) fail();
      for (const page of imported.pages.pages) checkSection(page?.state);
    }
    if (Object.hasOwn(imported, 'globalSettings')) checkSettings(imported.globalSettings);
    if (Object.hasOwn(imported, 'modes')) {
      if (!isRecord(imported.modes) || !['widgets','classic'].some(mode=>Object.hasOwn(imported.modes,mode))) fail();
      Object.values(imported.modes).forEach(checkSection);
    }
    if (Object.hasOwn(imported, 'chatHistory') && (!Array.isArray(imported.chatHistory)
      || !imported.chatHistory.every((chat) => isRecord(chat) && Array.isArray(chat.messages)
        && chat.messages.every((message) => isRecord(message) && typeof message.content === 'string')))) fail();
    if (Object.hasOwn(imported, 'designs')) {
      if (!Array.isArray(imported.designs)) fail();
      for (const design of imported.designs) {
        if (!isRecord(design) || !design.id || !design.name) fail();
        checkSection(design.data);
        if (design.data.workspace!=null && !validWorkspace(design.data.workspace)) fail();
      }
    }
  }

  function portableSetting(key, value) {
    return ['geminiApiKey','openaiApiKey','dashboard_ai_profiles_v1','dashboard_ai_tab_v1','aiProfiles','aiApiKey','apiKey','serverWidgetAccess','dashboard_server_widget_access_v1','google_session_id','google_access_token','google_token_expiry','google_user_info','google_access_scopes','google_calendar_enabled','dashboard_private_enabled','dashboard_server_link','__proto__','prototype','constructor'].includes(key) ? undefined : value;
  }

  function applySettingsData(imported) {
    // Validate everything before the first write, and roll back a failed restore
    // (including storage quota errors) instead of leaving a half-imported save.
    validateSettingsData(imported);
    if (localStorage.temporary===true) throw new Error('Storage unavailable');
    const previous = new Map(Object.keys(localStorage).filter((key) => key.startsWith('dashboard_'))
      .map((key) => [key, localStorage.getItem(key)]));
    try {
      const clean = JSON.parse(JSON.stringify(imported, portableSetting));
      const localKey = loadStoredSettings(STORAGE_KEYS.GLOBAL_SETTINGS).geminiApiKey;
      if (clean.globalSettings && localKey) clean.globalSettings.geminiApiKey = localKey;
      if (clean.pages && !clean.workspace) {
        const merged=convertPages(clean.pages,convertSitesToWidgetApps);
        const {workspace,...cards}=merged;
        clean.workspace=workspace;
        clean.modes??={};
        clean.modes.widgets={...clean.modes.widgets,...cards};
        if (clean.globalSettings) clean.globalSettings.dashboardMode='widgets';
        clean.version=2;
      }
      applyValidatedSettingsData(clean);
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
      const importedMode = imported.modes?.classic && !imported.modes.widgets ? 'classic' : normalizeDashboardMode(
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
      if (imported.workspace) {
        localStorage.setItem('dashboard_workspace_v1',JSON.stringify(imported.workspace));
        localStorage.removeItem('dashboard_pages_v1');
        localStorage.removeItem('dashboard_last_page');
      } else if (widgets?.widgetLayout && imported.version && !imported.keepPages) {
        localStorage.removeItem('dashboard_workspace_v1');
        localStorage.removeItem('dashboard_pages_v1');
      }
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
        const hasLegacySideWebsites = !imported.workspace && (importedWidgetSites.length > 0
          || widgets.settings?.centerApps === false
          || widgets.settings?.centerApps === 'false');
        const unifiedWidgetApps = convertSitesToWidgetApps(importedWidgetApps, importedWidgetSites);
        localStorage.setItem(STORAGE_KEYS.MODE_APPS.widgets, JSON.stringify(unifiedWidgetApps));
        localStorage.setItem(STORAGE_KEYS.MODE_SITES.widgets, JSON.stringify([]));

        if (hasLegacySideWebsites) {
          const {layout,appearance} = migratedWidgetState(unifiedWidgetApps,
            widgets.widgetLayout || safeParseJson(localStorage.getItem(ONE_BUTTON_LAYOUT_KEY),{}),
            widgets.widgetSettings || safeParseJson(localStorage.getItem(ONE_BUTTON_WIDGET_SETTINGS_KEY),{}));
          localStorage.setItem(ONE_BUTTON_LAYOUT_KEY,JSON.stringify(layout));
          localStorage.setItem(ONE_BUTTON_WIDGET_SETTINGS_KEY,JSON.stringify(appearance));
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
    if (localStorage.temporary===true) {
      event.target.value='';
      notify('Enable browser storage or make room before restoring a backup.');
      return;
    }
    const file=event.target.files[0];
    event.target.value='';
    if (!file) return;
    if (dashboardStore.unsaved) return notify('Save pending changes before restoring a backup.');
    file.text().then(content=>{
      const imported=JSON.parse(content);
      validateSettingsData(imported);
      reviewBackup(imported,file.name,{download:exportSettings,restore:applySettingsData});
    }).catch(()=>notify('Invalid dashboard backup. Your current dashboard is unchanged.'));
  }

  // ------------------------------
  // WEATHER WIDGET
  // ------------------------------
  const weather = createWeather(OneButtonEditor,()=>currentSettings.timeFormat);
  const getLocation = () => weather.refresh();

  // ------------------------------
  // RANDOM BACKGROUND
  // ------------------------------
  function setWallpaper(value) {
    const url = String(value || '');
    if (!url || url === 'shuffle') return;
    const image = new Image();
    let requested;
    try {
      const source = new URL(url,location.href);
      if (!['https:','http:','data:','blob:','file:'].includes(source.protocol)) throw Error();
      requested = source.href;
    } catch { requested = new URL('./assets/alpine.webp',location.href).href; }
    document.body.dataset.wallpaper = url.match(/^\.\/assets\/(aurora|alpine|dunes)\.webp$/)?.[1] || 'custom';
    document.body.style.backgroundImage = 'url('+JSON.stringify(requested)+')';
    image.onerror = () => {
      if (!document.body.style.backgroundImage.includes(requested)) return;
      document.body.style.backgroundImage = 'url("./assets/alpine.webp")';
      if (initialSettingsLoaded) notify('Wallpaper unavailable. Showing Alpine dusk.');
    };
    image.src = requested;
  }

  function setRandomBackgroundImage() {
    const choices = DEFAULTS.BACKGROUND_IMAGES.filter(url => navigator.onLine || url.startsWith('./assets/'));
    applySetting('background',choices[Math.floor(Math.random()*choices.length)]);
  }

  // ------------------------------
  // DRAGGABLE GRID
  // ------------------------------
  // CALENDAR MANAGER
  // ------------------------------
  const CalendarManager = {
    currentDate: new Date(),
    selectedDate: new Date(),
    events: [],
    searchResults: [],
    combinedEvents(search = false,remoteItems = null) {
      const query=this.searchQuery.trim().toLocaleLowerCase();
      const workspace=OneButtonEditor.launcher?.workspace;
      const tasks=datedTasks(OneButtonEditor.layoutById,OneButtonEditor.widgetSettingsById)
        .filter(task=>!workspace || workspace.owns(task.taskWidget));
      const local = [...localEvents(currentSettings).map(event=>({...event,dashboardEvent:true,taskWidget:null})),...tasks]
        .filter(event => !search || [event.summary,event.location,event.description,event.listTitle].some(value=>String(value||'').toLocaleLowerCase().includes(query)));
      const remote = (remoteItems || (search ? this.searchResults : this.events)).map(event => ({...event,dashboardEvent:false,taskWidget:null}));
      const start = e => this.eventDate(e.start.dateTime || e.start.date);
      return [...local,...remote].filter(event=>event.start && event.end).sort((a,b) => start(a) - start(b));
    },
    agendaItems:[],
    agendaRequestId:0,
    async syncAgenda() {
      if (!document.querySelector('#apps [data-widget-type=agenda]')) return;
      if (!CloudManager.accessToken || CloudManager.allows?.('calendar')===false) {
        this.agendaItems=[];this.renderAgenda();return;
      }
      const id=++this.agendaRequestId;
      const today=new Date();
      try {
        const items=await this.googleEvents({
          timeMin:new Date(today.getFullYear(),today.getMonth(),today.getDate()).toISOString(),
          timeMax:new Date(today.getFullYear(),today.getMonth(),today.getDate()+91).toISOString()
        },()=>id===this.agendaRequestId);
        if (items && id===this.agendaRequestId) {
          this.agendaItems=items;
          this.agendaError=false;
          this.renderAgenda();
        }
      } catch(error) {
        if (id!==this.agendaRequestId) return;
        if (error.status===401) return CloudManager.markAuthorizationExpired();
        if (error.status===403) CloudManager.handleDenied?.('calendar',error);
        this.agendaItems=[];this.agendaError=true;this.renderAgenda();
      }
    },
    renderAgenda() {
      document.querySelectorAll('#apps [data-widget-type=agenda]').forEach(el=>el.refreshTool?.());
    },
    disconnect() {
      this.agendaRequestId++;
      this.agendaItems=[];
      this.agendaError=false;
      this.eventsRequestId++;
      this.events = [];
      this.backToMonth();
    },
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

    searchElements(widget) {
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
      this.syncAgenda();
      if (!this.getPrimaryWidget()) return;
      this.fetchEvents();
    },

    async googleEvents(params,stillCurrent) {
      const items=[];
      const seen=new Set();
      let pageToken;
      do {
        const response=await CloudManager.requestGoogle('calendar/v3/calendars/primary/events',{
          ...params,showDeleted:false,singleEvents:true,orderBy:'startTime',maxResults:2500,
          ...(pageToken ? {pageToken} : {}),
        });
        if (!stillCurrent()) return;
        items.push(...(response.items || []));
        pageToken=response.nextPageToken;
        if (pageToken && seen.has(pageToken)) throw new Error('Repeated calendar page.');
        seen.add(pageToken);
      } while (pageToken);
      return items;
    },

    async fetchEvents() {
      const requestId = ++this.eventsRequestId;
      this.events = [];
      this.render();
      if (!CloudManager.accessToken || CloudManager.allows?.('calendar')===false) return;
      const startOfMonth = new Date(this.currentDate.getFullYear(), this.currentDate.getMonth(), 1);
      const endOfMonth = new Date(this.currentDate.getFullYear(), this.currentDate.getMonth() + 1, 1);

      try {
        const items=await this.googleEvents({
          timeMin:startOfMonth.toISOString(),timeMax:endOfMonth.toISOString(),
        },()=>requestId===this.eventsRequestId);
        if (!items || requestId!==this.eventsRequestId) return;
        this.events = items;
        this.render();
      } catch (e) {
        if (requestId !== this.eventsRequestId) return;
        if (e.status === 401 || e.result?.error?.code === 401) return CloudManager.markAuthorizationExpired();
        if (e.status === 403 || e.result?.error?.code === 403) {
             CloudManager.handleDenied?.('calendar',e);
             this.renderError("Check Calendar access in Settings → Account & backup.");
        } else {
             this.renderError("Failed to load events.");
        }
      }
    },

    changeMonth(offset) {
      this.currentDate = new Date(this.currentDate.getFullYear(), this.currentDate.getMonth() + offset, 1);
      this.selectedDate = new Date(this.currentDate);
      this.fetchEvents();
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

    backToMonth(view = 'month') {
      ++this.searchRequestId;
      clearTimeout(this.searchTimer);
      this.view = view;
      this.searchQuery = '';
      this.searchResults = [];
      for (const widget of OneButtonEditor.getWidgetsByType('calendar')) {
        const {searchInput,searchContainer}=this.searchElements(widget);
        if (searchContainer) searchContainer.style.display='none';
        if (searchInput) searchInput.value='';
      }
      this.render();
    },

    renderError(msg) {
      const container = this.getPrimaryContentElement();
      if (container) {
        this.render();
        const warning = document.createElement('small');
        warning.textContent = 'Google Calendar · ' + msg;
        container.append(warning);
      }
      this.syncClones();
    },

    render() {
      drawCalendar(this,currentSettings.timeFormat);
      this.renderAgenda();
    },

    async performEventSearch(query) {
      const requestId = ++this.searchRequestId;
      if (!query) return;
      if (!CloudManager.accessToken || CloudManager.allows?.('calendar')===false) {
        this.searchResults = [];
        this.render();
        return;
      }

      // Search range: 1 year back to 1 year forward
      const now = new Date();
      const timeMin = new Date(now.getFullYear() - 1, now.getMonth(), 1).toISOString();
      const timeMax = new Date(now.getFullYear() + 1, now.getMonth(), 1).toISOString();

      try {
        const items=await this.googleEvents({timeMin,timeMax,q:query},()=>requestId===this.searchRequestId);
        if (!items || requestId!==this.searchRequestId) return;
        this.searchResults = items;
        this.render();
      } catch (e) {
        if (requestId !== this.searchRequestId) return;
        if (e.status === 401 || e.result?.error?.code === 401) return CloudManager.markAuthorizationExpired();
        this.searchResults = [];
        if (e.status===403) {
          CloudManager.handleDenied?.('calendar',e);
          this.renderError('Check Calendar access in Settings → Account & backup.');
        } else this.renderError("Search failed.");
      }
    },

    bindSearchEvents(widget) {
      const { searchToggle, searchContainer, searchInput } = this.searchElements(widget);

      if (searchToggle && searchContainer && searchInput) {
        searchToggle.addEventListener('click', () => {
          const isHidden = searchContainer.style.display === 'none';
          searchContainer.style.display = isHidden ? 'block' : 'none';
          if (isHidden) {
            searchInput.value=this.searchQuery;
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
          for (const other of OneButtonEditor.getWidgetsByType('calendar')) {
            const input=other.querySelector('.calendar-search-input');
            if (input && input!==searchInput) input.value=query;
          }
          clearTimeout(this.searchTimer);

          if (this.searchQuery.trim()) {
            this.view = 'search';
            this.searchResults = [];
            this.render();
            if (CloudManager.accessToken && CloudManager.allows?.('calendar')!==false) {
              this.searchTimer = setTimeout(() => this.performEventSearch(query.trim()),300);
            }
          } else {
            this.view = 'month';
            this.searchResults = [];
            this.render();
          }
        });
      }
    },

  };

  // ------------------------------
  // DASHBOARD RENDERING
  // ------------------------------
  function renderDashboardLayout() {
    appsLoop = document.getElementById('apps-loop');
    generateApps();
  }

  const featureRuntime = {
    groupName, pictureSources,
    get normalizeDashboardMode() { return normalizeDashboardMode; },
    get cssColorToRgba() { return cssColorToRgba; },
    get SITES() { return SITES; },
    get designsListEl() { return designsListEl; },
    get GLOBAL_SETTING_KEYS() { return GLOBAL_SETTING_KEYS; },
    get convertSitesToWidgetApps() { return convertSitesToWidgetApps; },
    get sanitizeDashboardDesignList() { return sanitizeDashboardDesignList; },

    get openSettings() { return openSettings; },
    get loadExternalScriptOnce() { return loadExternalScriptOnce; },
    get APPS() { return APPS; },
    get CONFIG() { return CONFIG; },
    get CalendarManager() { return CalendarManager; },
    get CloudManager() { return CloudManager; },
    get DEFAULTS() { return DEFAULTS; },
    get dashboardStore() { return dashboardStore; },
    get LOCAL_META_KEYS() { return LOCAL_META_KEYS; },
    get ONE_BUTTON_CALENDAR_WIDGET_ID() { return ONE_BUTTON_CALENDAR_WIDGET_ID; },
    get ONE_BUTTON_DEFAULT_APP() { return ONE_BUTTON_DEFAULT_APP; },
    get ONE_BUTTON_LAYOUT_KEY() { return ONE_BUTTON_LAYOUT_KEY; },
    get ONE_BUTTON_MODE() { return ONE_BUTTON_MODE; },
    get ONE_BUTTON_WIDGET_SETTINGS_KEY() { return ONE_BUTTON_WIDGET_SETTINGS_KEY; },
    get OneButtonEditor() { return OneButtonEditor; },
    get STORAGE_KEYS() { return STORAGE_KEYS; },
    get addBgUrlBtn() { return addBgUrlBtn; },
    get addCustomBackground() { return addCustomBackground; },
    get applySetting() { return applySetting; },
    get portableSetting() { return portableSetting; },
    get backupSnapshot() { return backupSnapshot; },
    get applySettingsData() { return applySettingsData; },
    get backgroundOptionsContainer() { return backgroundOptionsContainer; },
    get bgDimSlider() { return bgDimSlider; },
    get bgFileInput() { return bgFileInput; },
    get bgIntervalSelect() { return bgIntervalSelect; },
    get bgModeButtons() { return bgModeButtons; },
    get bgModeSelect() { return bgModeSelect; },
    get buildDesignPreviewDataUrl() { return settingsApi.buildDesignPreviewDataUrl; },
    get buildDesignSnapshot() { return settingsApi.buildDesignSnapshot; },
    get colorOptionsContainer() { return colorOptionsContainer; },
    get DOMPurify() { return DOMPurify; },
    get currentSettings() { return currentSettings; },
    get designIncludeLinksToggle() { return designIncludeLinksToggle; },
    get designIncludeWidgetsToggle() { return designIncludeWidgetsToggle; },
    get designNameInput() { return designNameInput; },
    get designSaveBtn() { return designSaveBtn; },
    get escapeHtml() { return escapeHtml; },
    get exportDesignsBtn() { return exportDesignsBtn; },
    get exportSettings() { return exportSettings; },
    get reviewBackup() { return reviewBackup; },
    get validateSettingsData() { return validateSettingsData; },
    get exportSettingsBtn() { return exportSettingsBtn; },
    get geminiKeyVisibilityBtn() { return geminiKeyVisibilityBtn; },
    get generateApps() { return generateApps; },
    get iconSizeSlider() { return iconSizeSlider; },
    get importDesignsInput() { return importDesignsInput; },
    get importDesignsOnly() { return settingsApi.importDesignsOnly; },
    get importSettings() { return importSettings; },
    get importSettingsInput() { return importSettingsInput; },
    get isScrollNearBottom() { return isScrollNearBottom; },
    get loadDashboardDesigns() { return loadDashboardDesigns; },
    get loadStoredSettings() { return loadStoredSettings; },
    get newBgUrlInput() { return newBgUrlInput; },
    get normalizeDashboardUrl() { return normalizeDashboardUrl; },
    get normalizeSearchEngineKey() { return normalizeSearchEngineKey; },
    get openDesignExportModal() { return settingsApi.openDesignExportModal; },
    get openaiApiKeyInput() { return openaiApiKeyInput; },
    get prepareBackgroundUpload() { return prepareBackgroundUpload; },
    get renderCustomBackgrounds() { return renderCustomBackgrounds; },
    get renderDesignsUI() { return settingsApi.renderDesignsUI; },
    get rerenderAllLinks() { return rerenderAllLinks; },
    get resetDashboardBtn() { return resetDashboardBtn; },
    get resetUnifiedDashboard() { return resetUnifiedDashboard; },
    get safeParseJson() { return safeParseJson; },
    get saveDashboardDesigns() { return saveDashboardDesigns; },
    get saveLinks() { return saveLinks; },
    get searchAiLauncherToggle() { return searchAiLauncherToggle; },
    get searchCalendarLauncherToggle() { return searchCalendarLauncherToggle; },
    get searchEngineSelect() { return searchEngineSelect; },
    get searchEngineSelectorToggle() { return searchEngineSelectorToggle; },
    get setRandomBackgroundImage() { return setRandomBackgroundImage; },
    get syncThemeSelection() { return syncThemeSelection; },
    get setSettingsPreview() { return setSettingsPreview; },
    get settingsCloseBtnTop() { return settingsCloseBtnTop; },
    get settingsIcon() { return settingsIcon; },
    get settingsNav() { return settingsNav; },
    get settingsPanel() { return settingsPanel; },
    get settingsPanelContent() { return settingsPanelContent; },
    get settingsSearchApplyQuery() { return settingsSearchApplyQuery; },
    set settingsSearchApplyQuery(value) { settingsSearchApplyQuery = value; },
    get settingsSearchClearBtn() { return settingsSearchClearBtn; },
    get settingsSearchClearQuery() { return settingsSearchClearQuery; },
    set settingsSearchClearQuery(value) { settingsSearchClearQuery = value; },
    get settingsSearchEmpty() { return settingsSearchEmpty; },
    get settingsSearchInput() { return settingsSearchInput; },
    get startBackgroundCycle() { return startBackgroundCycle; },
    get updateSettingsBatch() { return updateSettingsBatch; },
    get updateSetting() { return updateSetting; },
    get uploadBgBtn() { return uploadBgBtn; },
    get websiteIconToggle() { return websiteIconToggle; },
    get widgetSettingsBody() { return widgetSettingsBody; },
    get widgetSettingsModal() { return widgetSettingsModal; },
    get widgetSettingsTitle() { return widgetSettingsTitle; }
  };

  // --- Initializations ---
  loadLinks();
  // Settings must be loaded before rendering the layout that depends on them
  loadAllSettings();
  if (searchInput instanceof HTMLInputElement) {
    ensureSearchEngineSelectorUi(searchWrapper, searchInput, { hideAutocompleteOnOpen: true });
  }
  renderDashboardLayout();
  if (ONE_BUTTON_MODE) {
    try {
      OneButtonEditor.init();
      dashboardStore.follow(ONE_BUTTON_WIDGET_SETTINGS_KEY,()=>({
        items:OneButtonEditor.widgetSettingsById,
        ids:[...document.querySelectorAll('.time-tool[data-id],.tool-widget[data-widget-type=focus]')].map(el=>el.dataset.id),
        refresh(id) {
          const widget=OneButtonEditor.getWidgetById(id);
          if (widget) OneButtonEditor.applyWidgetSettings(widget);
        }
      }));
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
  bindLocalEvents(CalendarManager,currentSettings,saveAllSettings);
  bindCalendarTasks(OneButtonEditor);
  bindCalendarNavigation(CalendarManager,OneButtonEditor);
  const focusPrimarySearch = () => {
    const primarySearchInput = [...document.querySelectorAll('#apps .searchbox')].find(input=>input.offsetWidth);
    if (!(primarySearchInput instanceof HTMLInputElement) || primarySearchInput.disabled
      || !primarySearchInput.offsetWidth || matchMedia('(pointer: coarse)').matches || OneButtonEditor.isEditMode) return;
    primarySearchInput.focus({ preventScroll: true });
    const inputLength = primarySearchInput.value.length;
    primarySearchInput.setSelectionRange(inputLength, inputLength);
  };
  const restoreSearchFocusWhenPageIsIdle = () => {
    const activeEl = document.activeElement;
    const noControlHasFocus = !activeEl || activeEl === document.body || activeEl === document.documentElement;
    const overlayIsOpen = !!document.querySelector(
      'dialog[open], #settings-panel.open, #widget-picker-modal.open, #widget-settings-modal.open, .one-button-widget.fullscreen'
    );
    if (noControlHasFocus && !overlayIsOpen) focusPrimarySearch();
  };

  // Bind visible controls before the page accepts its first interaction.
  settingsIcon.addEventListener('click', openSettings);
  updateTime();
  restoreSearchFocusWhenPageIsIdle();
  requestAnimationFrame(restoreSearchFocusWhenPageIsIdle);
  window.addEventListener('pageshow', restoreSearchFocusWhenPageIsIdle);
  window.addEventListener('focus', restoreSearchFocusWhenPageIsIdle);
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible') {
      updateTime();
      restoreSearchFocusWhenPageIsIdle();
    }
  });

  performance.mark('dashboard-interactive');
  window.dispatchEvent(new Event('dashboard-ready'));

  // Weather and account sync are useful but do not need to
  // delay the first keystroke on a newly opened tab.
  const finishSecondaryStartup = () => {
    if (OneButtonEditor.getWidgetsByType('weather').length) getLocation();
    if (localStorage.getItem('google_session_id') || localStorage.getItem('google_user_info') || localStorage.getItem('google_access_token')) CloudManager.init();
    requestAnimationFrame(restoreSearchFocusWhenPageIsIdle);
  };
  requestAnimationFrame(() => {
    if ('requestIdleCallback' in window) requestIdleCallback(finishSecondaryStartup, { timeout: 1500 });
    else setTimeout(finishSecondaryStartup, 100);
  });
  } catch (e) {
    try {
      const details = e?.stack || e?.message || String(e || 'Unknown error');
      if (typeof window.__dashboardShowErrorOverlay === 'function') window.__dashboardShowErrorOverlay(details);
    } catch (overlayError) {
      // ignore
    }
    throw e;
  }
}

// Let the browser paint native shortcuts before measuring and binding the grid.
// Empty boards and background tabs can initialise immediately.
if (!document.hidden && document.querySelector('a.instant-link')) setTimeout(startDashboard, 0);
else startDashboard();
