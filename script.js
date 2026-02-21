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
    background: 'shuffle', // Default to shuffle mode
    bgDim: 0.55,
    iconSize: 3,
    useWebsiteIcons: false,
    geminiApiKey: '',
    aiModel: 'gemini-3-flash-preview',
    dashboardMode: 'classic', // widgets (new) or classic (old)
    // Layout is now simpler, AI chat is nested within Apps
    layout: [],
    timeFormat: '12',
    clockColor: false,
    centerApps: true,
    gridColumns: 4,
    gridSize: 1,
    customBackgrounds: [],
    bgMode: 'static', // static, shuffle, cycle
    bgInterval: 'refresh', // refresh, or ms value
    hideFooter: true,
    iconLabelVisibility: 'always', // always | hover | hidden
    iconLabelBubble: true,
    iconLabelColor: '#ffffff',
    iconLabelSize: 0.72
  },
  // Google Cloud Configuration
  GOOGLE: {
    CLIENT_ID: '660239609424-15b3r6pt9mjejffj9roao9l44as08bk1.apps.googleusercontent.com', // Enter your Client ID here (e.g., "123...apps.googleusercontent.com")
    API_KEY: ''    // Enter your API Key here
  }
};

// =================================================================================
// MAIN SCRIPT
// =================================================================================
document.addEventListener('DOMContentLoaded', () => {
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

  const settingsIcon = document.getElementById('settings-icon');
  const settingsPanel = document.getElementById('settings-panel');
  const settingsCloseBtn = document.getElementById('settings-close-btn');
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
  const dashboardModeSelect = document.getElementById('dashboard-mode-select');

  const bgDimSlider = document.getElementById('bg-dim-slider');
  const iconSizeSlider = document.getElementById('icon-size-slider');
  const websiteIconToggle = document.getElementById('website-icon-toggle');
  const openaiApiKeyInput = document.getElementById('openai-api-key');
  const exportSettingsBtn = document.getElementById('export-settings-btn');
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

  let persistedSettings = {};
  try {
    persistedSettings = JSON.parse(localStorage.getItem('dashboard_settings') || '{}') || {};
  } catch (e) {
    persistedSettings = {};
  }

  let ONE_BUTTON_MODE = normalizeDashboardMode(persistedSettings.dashboardMode || CONFIG.DEFAULT_SETTINGS.dashboardMode) !== 'classic';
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
    pickerBound: false,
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
    timerTickersById: {},
    countdownTickersById: {},

    normalizeGridScale(value) {
      const numeric = Number(value);
      if (!Number.isFinite(numeric)) return 1;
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
        this.refresh();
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
      this.ensureSearchWidget();
      this.ensureSavedUtilityWidgets();
      this.refresh();
      this.initialized = true;

      if (!this.resizeBound) {
        window.addEventListener('resize', () => this.refresh());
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
        return String(settings.title || 'Timer').trim() || 'Timer';
      }
      if (widgetType === 'countdown') {
        const settings = this.getWidgetSettings(widgetId, 'countdown');
        return String(settings.title || 'Countdown').trim() || 'Countdown';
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
            title: 'Timer',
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
            title: 'Countdown',
            fontScale: 1,
            durationMs: 5 * 60 * 1000,
            remainingMs: 5 * 60 * 1000,
            running: false,
            endsAt: 0,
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

      if (type === 'search' && id === ONE_BUTTON_SEARCH_WIDGET_ID) return false;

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
      } else {
        const widgetEl = this.getWidgetById(id);
        widgetEl?.remove();
      }

      if (this.layoutById?.[id]) {
        delete this.layoutById[id];
        this.saveLayout();
      }
      if (this.widgetSettingsById?.[id]) {
        delete this.widgetSettingsById[id];
        this.saveWidgetSettings();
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
              <option value="custom">Custom Icon</option>
            </select>
          </div>
          <div class="widget-settings-group">
            <label>Icon Class / Image URL</label>
            <input type="text" class="settings-input" data-setting="customIcon" placeholder="uil-youtube or https://.../icon.png">
            <div class="widget-settings-inline">
              <button type="button" class="settings-btn" id="widget-settings-icon-upload-btn">Upload Icon</button>
              <input type="file" id="widget-settings-icon-file" accept="image/*,.svg" style="display:none;">
            </div>
            <p class="widget-settings-note widget-settings-app-target">Target: ${this.escapeAiHtml(app?.name || 'App shortcut')}</p>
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
                <input type="file" id="widget-settings-image-file" accept="image/*,.svg" style="display:none;">
              </div>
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
              <input type="text" class="settings-input" data-setting="title" placeholder="Timer">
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
              <input type="text" class="settings-input" data-setting="title" placeholder="Countdown">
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

      const imageUploadBtn = document.getElementById('widget-settings-image-upload-btn');
      const imageUploadInput = document.getElementById('widget-settings-image-file');
      if (imageUploadBtn && imageUploadInput && widgetType === 'image') {
        imageUploadBtn.addEventListener('click', () => imageUploadInput.click());
        imageUploadInput.addEventListener('change', async (event) => {
          const file = event.target?.files?.[0];
          if (!file) return;
          try {
            const dataUrl = await readIconFileAsDataUrl(file);
            const imageUrlInput = widgetSettingsBody.querySelector('[data-setting="imageUrl"]');
            if (imageUrlInput instanceof HTMLInputElement) {
              imageUrlInput.value = dataUrl;
            }
            this.setWidgetSettings(widgetId, { imageUrl: dataUrl }, widgetType);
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
        timeWidgetEl.innerHTML = '<div class="one-button-time-value">--:--:--</div>';
        appsSection.appendChild(timeWidgetEl);
      } else if (timeWidgetEl.parentElement !== appsSection) {
        appsSection.appendChild(timeWidgetEl);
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
      const globalModel = String(currentSettings.aiModel || CONFIG.DEFAULT_SETTINGS.aiModel || 'gemini-2.0-flash').trim();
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
          <div class="one-button-ai-title">AI Chat</div>
          <div class="one-button-ai-toolbar">
            <select class="one-button-ai-model-select settings-input" aria-label="Select AI model">
              ${this.buildAiModelOptionsMarkup('')}
            </select>
            <button type="button" class="one-button-ai-history-btn" title="Chat history">
              <i class="uil uil-history"></i>
            </button>
            <button type="button" class="one-button-ai-new-btn" title="New chat">
              <i class="uil uil-plus"></i>
            </button>
            <button type="button" class="one-button-ai-clear-btn" title="Clear current chat">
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
        ADD_ATTR: ['target', 'rel', 'class', 'align'],
        ADD_TAGS: ['table', 'thead', 'tbody', 'tfoot', 'tr', 'th', 'td', 'hr', 'blockquote', 'del'],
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
      return String(currentSettings.aiModel || CONFIG.DEFAULT_SETTINGS.aiModel || 'gemini-2.0-flash').trim();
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
        emptyEl.textContent = 'Ask anything to start a chat.';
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

      messagesEl.scrollTop = messagesEl.scrollHeight;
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

        if (messagesEl instanceof HTMLElement) {
          const typingRow = document.createElement('article');
          typingRow.className = 'one-button-ai-msg is-assistant is-typing';
          const typingBubble = document.createElement('div');
          typingBubble.className = 'one-button-ai-msg-bubble';
          typingBubble.textContent = '';
          typingRow.appendChild(typingBubble);
          messagesEl.appendChild(typingRow);
          messagesEl.scrollTop = messagesEl.scrollHeight;

          let cursor = 0;
          const step = Math.max(1, Math.min(14, Math.ceil(assistantText.length / 120)));
          while (cursor < assistantText.length && this.aiTypingTokens[widgetId] === typingToken) {
            cursor = Math.min(assistantText.length, cursor + step);
            typingBubble.textContent = assistantText.slice(0, cursor);
            messagesEl.scrollTop = messagesEl.scrollHeight;
            await new Promise((resolve) => setTimeout(resolve, typingSpeed));
          }
          typingRow.remove();
        }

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
        this.renderAiWidgetHistory(widgetEl);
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
        const anyFullscreen = document.querySelector('#apps .one-button-ai-widget.fullscreen');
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
          const fullscreenEl = document.querySelector('#apps .one-button-ai-widget.fullscreen');
          if (!(fullscreenEl instanceof HTMLElement)) return;
          fullscreenEl.classList.remove('fullscreen');
          syncFullscreenIcon(fullscreenEl);
          syncFullscreenBodyClass();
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
      if (!(editorEl instanceof HTMLElement)) return;

      let saveTimer = null;
      const commit = () => {
        if (saveTimer) window.clearTimeout(saveTimer);
        saveTimer = null;
        const html = editorEl.innerHTML;
        const text = editorEl.textContent || '';
        this.setWidgetSettings(widgetId, { html, text }, 'notes');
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
          this.setWidgetSettings(widgetId, { html: '', text: '' }, 'notes');
          editorEl.focus();
        });
      }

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
          <div class="one-button-timer-title">Timer</div>
          <div class="one-button-timer-actions">
            <button type="button" class="one-button-timer-reset-btn" title="Reset" aria-label="Reset timer">
              <i class="uil uil-refresh" aria-hidden="true"></i>
            </button>
          </div>
        </div>
        <div class="one-button-timer-display" aria-live="polite">00:00:00</div>
        <form class="one-button-timer-set-form" autocomplete="off">
          <input type="text" class="one-button-timer-input" inputmode="numeric" placeholder="0:00" aria-label="Set elapsed (MM:SS or HH:MM:SS)">
          <button type="submit" class="one-button-timer-set-btn" aria-label="Set elapsed time">
            <i class="uil uil-check" aria-hidden="true"></i>
          </button>
        </form>
        <div class="one-button-timer-controls">
          <button type="button" class="one-button-timer-start-btn" aria-label="Start timer">
            <i class="uil uil-play" aria-hidden="true"></i>
            <span>Start</span>
          </button>
          <button type="button" class="one-button-timer-reset2-btn" aria-label="Reset timer">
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
        displayEl.textContent = this.formatHms(elapsedMs, { showHours: true });
      }

      const running = settings?.running === true;
      if (startBtn instanceof HTMLButtonElement) {
        startBtn.setAttribute('aria-label', running ? 'Pause timer' : 'Start timer');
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
        }, 250);
      }
    },

    bindTimerWidgetEvents(widgetEl) {
      if (!(widgetEl instanceof HTMLElement) || widgetEl.dataset.timerBound === 'true') return;
      const widgetId = String(widgetEl.dataset.id || '').trim();
      if (!widgetId) return;

      const startBtn = widgetEl.querySelector('.one-button-timer-start-btn');
      const resetBtn = widgetEl.querySelector('.one-button-timer-reset-btn');
      const resetBtn2 = widgetEl.querySelector('.one-button-timer-reset2-btn');
      const formEl = widgetEl.querySelector('.one-button-timer-set-form');
      const inputEl = widgetEl.querySelector('.one-button-timer-input');
      const setBtn = widgetEl.querySelector('.one-button-timer-set-btn');

      const commitElapsed = () => {
        if (!(inputEl instanceof HTMLInputElement)) return false;
        const nextMs = this.parseDurationInputToMs(inputEl.value);
        if (!Number.isFinite(Number(nextMs)) || nextMs == null) return false;
        const elapsedMs = Math.max(0, Number(nextMs) || 0);

        const settings = this.getWidgetSettings(widgetId, 'timer');
        if (settings.running === true) {
          this.setWidgetSettings(widgetId, { elapsedMs, startedAt: Date.now() }, 'timer');
        } else {
          this.setWidgetSettings(widgetId, { elapsedMs, startedAt: 0 }, 'timer');
        }
        return true;
      };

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

      if (formEl instanceof HTMLFormElement) {
        formEl.addEventListener('submit', (event) => {
          event.preventDefault();
          event.stopPropagation();
          if (this.isEditMode) return;
          commitElapsed();
        });
      }

      if (setBtn instanceof HTMLButtonElement) {
        setBtn.addEventListener('click', (event) => {
          event.preventDefault();
          event.stopPropagation();
          if (this.isEditMode) return;
          commitElapsed();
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

      if (resetBtn2 instanceof HTMLButtonElement) {
        resetBtn2.addEventListener('click', (event) => {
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

      if (!timerWidgetEl.querySelector('.one-button-timer-display')) {
        timerWidgetEl.innerHTML = this.buildTimerWidgetMarkup();
      }

      timerWidgetEl.classList.add('one-button-widget', 'one-button-timer-widget');
      timerWidgetEl.dataset.widgetType = 'timer';
      timerWidgetEl.dataset.id = widgetId;

      if (!timerWidgetEl.querySelector('.single-resize-handle')) {
        timerWidgetEl.appendChild(this.buildResizeHandle('Resize timer widget'));
      }
      if (!timerWidgetEl.querySelector('.single-settings-handle')) {
        timerWidgetEl.appendChild(this.buildSettingsHandle('Timer widget settings'));
      }

      this.bindTimerWidgetEvents(timerWidgetEl);
      return timerWidgetEl;
    },

    buildCountdownWidgetMarkup() {
      return `
        <div class="one-button-countdown-header">
          <div class="one-button-countdown-title">Countdown</div>
          <div class="one-button-countdown-actions">
            <button type="button" class="one-button-countdown-reset-btn" title="Reset" aria-label="Reset countdown">
              <i class="uil uil-refresh" aria-hidden="true"></i>
            </button>
          </div>
        </div>
        <div class="one-button-countdown-display" aria-live="polite">05:00</div>
        <form class="one-button-countdown-set-form" autocomplete="off">
          <input type="text" class="one-button-countdown-input" inputmode="numeric" placeholder="5:00" aria-label="Set duration (MM:SS or HH:MM:SS)">
          <button type="submit" class="one-button-countdown-set-btn" aria-label="Set duration">
            <i class="uil uil-check" aria-hidden="true"></i>
          </button>
        </form>
        <div class="one-button-countdown-controls">
          <button type="button" class="one-button-countdown-start-btn" aria-label="Start countdown">
            <i class="uil uil-play" aria-hidden="true"></i>
            <span>Start</span>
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

      const remainingMs = this.getCountdownRemainingMs(settings);
      if (displayEl instanceof HTMLElement) {
        const showHours = remainingMs >= 60 * 60 * 1000;
        displayEl.textContent = this.formatHms(remainingMs, { showHours });
      }

      const running = settings?.running === true;
      if (startBtn instanceof HTMLButtonElement) {
        startBtn.setAttribute('aria-label', running ? 'Pause countdown' : 'Start countdown');
      }
      if (startIcon instanceof HTMLElement) {
        startIcon.className = `uil ${running ? 'uil-pause' : 'uil-play'}`;
      }
      if (startLabel instanceof HTMLElement) {
        startLabel.textContent = running ? 'Pause' : 'Start';
      }

      widgetEl.classList.toggle('countdown-finished', remainingMs <= 0 && !running);

      if (running && remainingMs <= 0) {
        const widgetId = String(widgetEl.dataset.id || '').trim();
        if (widgetId) {
          this.setWidgetSettings(widgetId, { running: false, endsAt: 0, remainingMs: 0 }, 'countdown');
        }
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
        }, 250);
      }
    },

    bindCountdownWidgetEvents(widgetEl) {
      if (!(widgetEl instanceof HTMLElement) || widgetEl.dataset.countdownBound === 'true') return;
      const widgetId = String(widgetEl.dataset.id || '').trim();
      if (!widgetId) return;

      const formEl = widgetEl.querySelector('.one-button-countdown-set-form');
      const inputEl = widgetEl.querySelector('.one-button-countdown-input');
      const setBtn = widgetEl.querySelector('.one-button-countdown-set-btn');
      const startBtn = widgetEl.querySelector('.one-button-countdown-start-btn');
      const resetBtn = widgetEl.querySelector('.one-button-countdown-reset-btn');

      const commitDuration = () => {
        const nextMs = inputEl instanceof HTMLInputElement ? this.parseDurationInputToMs(inputEl.value) : null;
        if (!Number.isFinite(Number(nextMs)) || nextMs == null) return false;
        const durationMs = Math.max(0, Number(nextMs) || 0);
        this.setWidgetSettings(widgetId, { durationMs, remainingMs: durationMs, running: false, endsAt: 0 }, 'countdown');
        return true;
      };

      if (formEl instanceof HTMLFormElement) {
        formEl.addEventListener('submit', (event) => {
          event.preventDefault();
          event.stopPropagation();
          if (this.isEditMode) return;
          commitDuration();
        });
      }

      if (setBtn instanceof HTMLButtonElement) {
        setBtn.addEventListener('click', (event) => {
          event.preventDefault();
          event.stopPropagation();
          if (this.isEditMode) return;
          commitDuration();
        });
      }

      if (startBtn instanceof HTMLButtonElement) {
        startBtn.addEventListener('click', (event) => {
          event.preventDefault();
          event.stopPropagation();
          if (this.isEditMode) return;

          const settings = this.getWidgetSettings(widgetId, 'countdown');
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
          this.setWidgetSettings(widgetId, { running: false, endsAt: 0, remainingMs: durationMs }, 'countdown');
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

      if (!countdownWidgetEl.querySelector('.one-button-countdown-display')) {
        countdownWidgetEl.innerHTML = this.buildCountdownWidgetMarkup();
      }

      countdownWidgetEl.classList.add('one-button-widget', 'one-button-countdown-widget');
      countdownWidgetEl.dataset.widgetType = 'countdown';
      countdownWidgetEl.dataset.id = widgetId;

      if (!countdownWidgetEl.querySelector('.single-resize-handle')) {
        countdownWidgetEl.appendChild(this.buildResizeHandle('Resize countdown widget'));
      }
      if (!countdownWidgetEl.querySelector('.single-settings-handle')) {
        countdownWidgetEl.appendChild(this.buildSettingsHandle('Countdown widget settings'));
      }

      this.bindCountdownWidgetEvents(countdownWidgetEl);
      return countdownWidgetEl;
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
            this.ensureSearchWidget(this.buildUtilityWidgetId('search'));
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
        name: 'Timer',
        icon: 'uil-stopwatch',
        subtitle: `${timerCount} on dashboard - Add another`,
        category: 'Productivity',
      });
      options.push({
        type: 'countdown',
        name: 'Countdown',
        icon: 'uil-hourglass',
        subtitle: `${countdownCount} on dashboard - Add another`,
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

      const maxW = this.getMaxUnitsForSpace(rect.width);
      const maxH = this.getMaxUnitsForSpace(rect.height);
      const sizeStepUnits = this.snapScale > 0 ? this.snapScale : 0;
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
      return a.x < bRight && aRight > b.x && a.y < bBottom && aBottom > b.y;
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
        const scaleUnits = Math.max(1, Math.sqrt(layout.w * layout.h));
        const scale = Math.max(0.9, Math.min(1.6, 0.78 + (scaleUnits * 0.18)));
        widgetEl.style.setProperty('--todo-scale', scale.toFixed(2));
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

      if (widgetType === 'app') {
        const app = APPS.find((item) => String(item?.id || '').trim() === widgetId)
          || (widgetId === ONE_BUTTON_DEFAULT_APP.id ? ONE_BUTTON_DEFAULT_APP : null);
        if (!app) return;
        let iconValue = String(app.icon || '').trim();
        let useWebsiteIcon = isUsingWebsiteIcons();

        if (settings.iconSource === 'website') {
          useWebsiteIcon = true;
        } else if (settings.iconSource === 'custom') {
          useWebsiteIcon = false;
          iconValue = String(settings.customIcon || '').trim() || iconValue;
        }

        const iconConfig = getAppIconMarkup({ ...app, icon: iconValue }, useWebsiteIcon);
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
        }
        this.applyWidgetAppearance(widgetEl, settings);
        return;
      }

      if (widgetType === 'time') {
        const valueEl = widgetEl.querySelector('.one-button-time-value');
        if (valueEl instanceof HTMLElement) {
          const useAccent = currentSettings.clockColor === true || currentSettings.clockColor === 'true';
          valueEl.style.fontFamily = settings.fontFamily && settings.fontFamily !== 'inherit' ? String(settings.fontFamily) : '';
          valueEl.style.fontSize = Number(settings.fontSize) > 0 ? `${Number(settings.fontSize)}rem` : '';
          valueEl.style.color = settings.color ? String(settings.color) : (useAccent ? 'var(--brand-color)' : '');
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

        if (imageEl instanceof HTMLImageElement) {
          imageEl.style.objectFit = ['cover', 'contain', 'fill'].includes(fit) ? fit : 'cover';
          imageEl.style.opacity = String(opacity);
          if (imageUrl) {
            imageEl.src = imageUrl;
            imageEl.style.display = '';
          } else {
            imageEl.removeAttribute('src');
            imageEl.style.display = 'none';
          }
        }
        if (emptyEl instanceof HTMLElement) {
          emptyEl.style.display = imageUrl ? 'none' : '';
        }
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

        if (titleEl instanceof HTMLElement) {
          titleEl.textContent = String(settings.title || 'Notes');
        }
        if (editorEl instanceof HTMLElement) {
          const placeholder = String(settings.placeholder || 'Write a note...');
          editorEl.setAttribute('data-placeholder', placeholder);

          const nextHtmlRaw = (settings.html != null && String(settings.html).trim() !== '')
            ? String(settings.html)
            : '';
          const nextText = settings.text == null ? '' : String(settings.text);
          const nextHtml = nextHtmlRaw
            || (nextText ? `${this.escapeAiHtml(nextText).replace(/\n/g, '<br>')}` : '');

          const isFocused = document.activeElement === editorEl;
          if (!isFocused) {
            if (editorEl.innerHTML !== nextHtml) editorEl.innerHTML = nextHtml;
          }
        }
        if (clearBtn instanceof HTMLButtonElement) {
          const currentText = editorEl instanceof HTMLElement ? (editorEl.textContent || '') : String(settings.text || '');
          clearBtn.disabled = !String(currentText || '').trim();
        }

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
        const inputEl = widgetEl.querySelector('.one-button-timer-input');
        const scale = Math.max(0.75, Math.min(1.6, Number(settings.fontScale) || 1));
        widgetEl.style.setProperty('--timer-font-scale', scale.toFixed(2));

        if (titleEl instanceof HTMLElement) {
          titleEl.textContent = String(settings.title || 'Timer');
        }

        if (inputEl instanceof HTMLInputElement && document.activeElement !== inputEl) {
          const elapsedMs = Math.max(0, Number(settings.elapsedMs) || 0);
          inputEl.value = this.formatDurationForInput(elapsedMs);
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
        const inputEl = widgetEl.querySelector('.one-button-countdown-input');
        const resetBtn = widgetEl.querySelector('.one-button-countdown-reset-btn');
        const scale = Math.max(0.75, Math.min(1.6, Number(settings.fontScale) || 1));
        widgetEl.style.setProperty('--countdown-font-scale', scale.toFixed(2));

        if (titleEl instanceof HTMLElement) {
          titleEl.textContent = String(settings.title || 'Countdown');
        }

        if (inputEl instanceof HTMLInputElement && document.activeElement !== inputEl) {
          const durationMs = Math.max(0, Number(settings.durationMs) || 0);
          inputEl.value = this.formatDurationForInput(durationMs);
        }

        this.renderCountdownWidget(widgetEl, settings);
        this.syncCountdownTicker(widgetEl, settings);

        if (resetBtn instanceof HTMLButtonElement) {
          const remainingMs = this.getCountdownRemainingMs(settings);
          resetBtn.disabled = remainingMs <= 0 && settings.running !== true;
        }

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
        if (this.isEditMode || this.draggedDuringGesture) {
          event.preventDefault();
          event.stopPropagation();
        }
      });

      widgetEl.addEventListener('pointerdown', (event) => {
        if (this.deleteMode) return;
        if (!this.isEditMode || this.interaction) return;
        if (event.pointerType === 'mouse' && event.button !== 0) return;
        if (event.target instanceof Element && event.target.closest('.single-resize-handle')) return;
        if (event.target instanceof Element && event.target.closest('.single-settings-handle')) return;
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

    syncWidgetLayouts() {
      const rect = this.getContainerRect();
      const widgets = this.getWidgets();
      if (!rect || widgets.length === 0) {
        this.syncToggleLabel();
        return;
      }

      const placedLayouts = {};
      let hasChanges = false;

      widgets.forEach((widgetEl) => {
        const id = String(widgetEl.dataset.id || '').trim();
        if (!id) return;

        const type = this.inferWidgetType(widgetEl);
        if (type) {
          widgetEl.dataset.canDelete = this.canDeleteWidget(id, type) ? 'true' : 'false';
        }

        const fallback = this.getDefaultLayout(widgetEl, id, rect, placedLayouts);
        let layout = this.layoutById[id] || fallback;
        layout = this.sanitizeLayout(layout, rect);
        layout = this.enforceWidgetMinimumSize(widgetEl, layout, rect);

        if (this.hasCollision(id, layout, placedLayouts)) {
          const resolved = this.resolveCollision(id, layout, rect, placedLayouts) || fallback;
          layout = resolved;
          hasChanges = true;
        }

        layout = this.enforceWidgetMinimumSize(widgetEl, layout, rect);

        if (!this.layoutById[id]) {
          // New widgets are auto-placed on the nearest free slot.
          hasChanges = true;
        }

        placedLayouts[id] = layout;
        this.applyLayoutToWidget(widgetEl, layout);
        this.bindWidgetEvents(widgetEl);
      });

      if (Object.keys(this.layoutById).length !== Object.keys(placedLayouts).length) {
        hasChanges = true;
      }

      this.layoutById = placedLayouts;
      if (hasChanges) this.saveLayout();
      this.syncToggleLabel();
    },

    refresh() {
      if (!ONE_BUTTON_MODE) return;
      requestAnimationFrame(() => {
        this.ensureSearchWidget();
        this.syncWidgetLayouts();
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
          { snapPosition: false }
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
        ? this.sanitizeLayout(active.draftLayout || active.startLayout, rect, { snapPosition: true })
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
      if (storedToken) {
        this.accessToken = storedToken;
      }

      // Load Google Scripts dynamically
      const scriptApi = document.createElement('script');
      scriptApi.src = "https://apis.google.com/js/api.js";
      scriptApi.onload = () => gapi.load('client', async () => {
        await this.initGapiClient();
        if (this.accessToken) {
            gapi.client.setToken({ access_token: this.accessToken });
            await this.fetchUserInfo();
            this.syncFromCloud();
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

          // Set token for gapi calls so syncFromCloud works
          if (gapi.client) gapi.client.setToken(resp);
          this.fetchUserInfo().then(() => this.syncFromCloud());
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

      if (this.accessToken || localStorage.getItem('google_user_info')) {
        this.signOut();
      } else {
        // Sign In
        this.tokenClient.requestAccessToken({});
      }
    },

    signOut() {
      if (this.accessToken) {
        try { google.accounts.oauth2.revoke(this.accessToken); } catch(e) {}
      }
      if (gapi.client) gapi.client.setToken(null);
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
                <img src="${user.picture}" style="width: 38px; height: 38px; border-radius: 50%; border: 2px solid rgba(255,255,255,0.1);">
                <div style="overflow: hidden; display: flex; flex-direction: column; justify-content: center;">
                    <div style="font-weight: 600; font-size: 0.95rem; color: #fff;">${user.name}</div>
                    <div style="font-size: 0.8rem; opacity: 0.6;">${user.email}</div>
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
                <img src="${user.picture}" style="width: 32px; height: 32px; border-radius: 50%; border: 2px solid rgba(255,255,255,0.2);">
                <span style="font-size: 0.9rem; font-weight: 500; color: rgba(255,255,255,0.9);">${user.name}</span>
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
      this.log('Syncing changes...');
      clearTimeout(this.saveTimeout);
      this.saveTimeout = setTimeout(() => this.saveToCloud(), 2000); // Debounce 2s
    },

    async saveToCloud() {
      try {
        const data = {
          settings: currentSettings,
          apps: APPS,
          sites: SITES,
          chatHistory: AI_Chat.chatHistories,
          widgetSettings: OneButtonEditor.widgetSettingsById,
          widgetLayout: OneButtonEditor.layoutById,
          timestamp: Date.now()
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

        const response = await fetch(url, {
          method: method,
          headers: new Headers({ 'Authorization': 'Bearer ' + this.accessToken }),
          body: form
        });

        const val = await response.json();
        if (!response.ok) throw { result: val };

        if (!this.saveFileId && val.id) this.saveFileId = val.id;
        this.log('Saved to Cloud');
      } catch (e) {
        console.error('Cloud Save Error:', e);
        let msg = 'Save Failed';
        if (e.result && e.result.error) {
           msg = e.result.error.message || ('Error ' + e.result.error.code);
        }
        this.log(msg, true);
      }
    },

    async syncFromCloud() {
      this.log('Checking Cloud...');
      
      if (this.syncBtnEl) {
        const icon = this.syncBtnEl.querySelector('i');
        if (icon) icon.classList.add('spinning');
      }
      
      // Ensure GAPI client is ready before making requests
      if (!gapi.client || !gapi.client.drive) {
        await this.initGapiClient();
      }

      try {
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
          
          applySettingsData(data);
          this.isRestoring = false;
          this.log('Synced successfully');
        } else {
          this.log('No cloud save found');
        }
      } catch (e) {
        console.error('Cloud Load Error:', e);
        let msg = 'Sync Error';
        if (e.result && e.result.error) {
            msg = e.result.error.message || ('Error ' + e.result.error.code);
        }
        this.log(msg, true);
      } finally {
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
      window.open(`https://www.google.com/search?q=${encodeURIComponent(query)}`, "_blank");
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
    const classIcon = iconValue && !isImageIconValue(iconValue) && !forceWebsiteIcon ? iconValue : 'uil-apps';

    if (isImageIconValue(iconValue)) {
      return {
        markup: `<img class="apps-favicon apps-custom-icon" src="${iconValue}" alt="" loading="lazy">`,
        fallback: useWebsiteIcons
          ? `<img class="apps-favicon" src="${getWebsiteFaviconUrl(app.url)}" alt="" loading="lazy">`
          : `<i class="uil ${classIcon}"></i>`
      };
    }

    if (useWebsiteIcons || forceWebsiteIcon) {
      return {
        markup: `<img class="apps-favicon" src="${getWebsiteFaviconUrl(app.url)}" alt="" loading="lazy">`,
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
      if (faviconUrl) return `<img class="widget-picker-preview-icon" src="${faviconUrl}" alt="">`;
      return `<i class="uil uil-apps"></i>`;
    }
    if (isImageIconValue(icon)) {
      return `<img class="widget-picker-preview-icon" src="${icon}" alt="">`;
    }
    return `<i class="uil ${icon || 'uil-apps'}"></i>`;
  }

  function generateApps() {
    if (!appsLoop) return;
    appsLoop.innerHTML = '';
    const appsToRender = Array.isArray(APPS) && APPS.length ? APPS : [ONE_BUTTON_DEFAULT_APP];
    const useWebsiteIcons = isUsingWebsiteIcons();

    appsToRender.forEach(app => {
      const appLink = document.createElement('a');
      appLink.className = 'apps-item';
      appLink.href = app.url;
      appLink.title = app.url;
      appLink.target = '_blank';
      appLink.rel = 'noopener';
      appLink.dataset.id = app.id;
      appLink.dataset.widgetType = 'app';
      const iconConfig = getAppIconMarkup(app, useWebsiteIcons);
      appLink.innerHTML = `
        <div class="apps-icon">${iconConfig.markup}</div>
        <div class="apps-text"><span>${app.name}</span></div>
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

      appsLoop.appendChild(appLink);
    });

    if (ONE_BUTTON_MODE) {
      OneButtonEditor.refresh();
    }
  }

  function generateSites() {
    if (!sitesList) return;
    sitesList.innerHTML = '';
    if (ONE_BUTTON_MODE) return;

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
      siteLink.className = 'site-item';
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
      sitesList.appendChild(siteLink);
    });
  }

  // ------------------------------
  // LINK MANAGEMENT IN SETTINGS
  // ------------------------------
  function renderLinkManagementUI() {
    appsManagementList.innerHTML = '';
    APPS.forEach((app, index) => {
      const item = document.createElement('div');
      item.className = 'management-item';
      item.innerHTML = `
        <div class="management-item-info">
          <div class="item-name">${app.name}</div>
          <div class="item-sub">${app.url} | ${app.icon}</div>
        </div>
        <div class="management-item-actions">
          <button onclick="editLink('app', ${index})"><i class="uil uil-pen"></i></button>
          <button onclick="deleteLink('app', ${index})"><i class="uil uil-trash-alt"></i></button>
        </div>
      `;
      appsManagementList.appendChild(item);
    });

    sitesManagementList.innerHTML = '';
    SITES.forEach((site, index) => {
      const item = document.createElement('div');
      item.className = 'management-item';
      item.innerHTML = `
        <div class="management-item-info">
          <div class="item-name">${site.name}</div>
          <div class="item-sub">${site.url}</div>
        </div>
        <div class="management-item-actions">
          <button onclick="editLink('site', ${index})"><i class="uil uil-pen"></i></button>
          <button onclick="deleteLink('site', ${index})"><i class="uil uil-trash-alt"></i></button>
        </div>
      `;
      sitesManagementList.appendChild(item);
    });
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

  addNewAppBtn.addEventListener('click', () => {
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

  addNewSiteBtn.addEventListener('click', () => {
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

  function normalizeApps(rawApps) {
    const list = Array.isArray(rawApps) ? rawApps : [];
    const seenIds = new Set();
    const normalized = [];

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

    if (normalized.length === 0) {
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
    localStorage.setItem('dashboard_apps', JSON.stringify(APPS));
    localStorage.setItem('dashboard_sites', JSON.stringify(SITES));
    CloudManager.scheduleSave();
  }

  function loadLinks() {
    let parsedApps = null;
    let parsedSites = null;

    try {
      parsedApps = JSON.parse(localStorage.getItem('dashboard_apps') || 'null');
    } catch (error) {
      parsedApps = null;
    }

    try {
      parsedSites = JSON.parse(localStorage.getItem('dashboard_sites') || 'null');
    } catch (error) {
      parsedSites = null;
    }

    APPS = normalizeApps(parsedApps || DEFAULTS.APPS);
    SITES = normalizeSites(parsedSites || DEFAULTS.SITES);

    if (ONE_BUTTON_MODE && APPS.length === 0) {
      APPS = [{ ...ONE_BUTTON_DEFAULT_APP }];
    }
  }

  // ------------------------------
  // SETTINGS PANEL
  // ------------------------------

  function setupSettings() {
    if (dashboardModeSelect && dashboardModeSelect.dataset.bound !== 'true') {
      dashboardModeSelect.addEventListener('change', () => {
        const currentMode = normalizeDashboardMode(currentSettings.dashboardMode || CONFIG.DEFAULT_SETTINGS.dashboardMode);
        const nextMode = normalizeDashboardMode(dashboardModeSelect.value);
        if (nextMode === currentMode) return;

        if (!confirm('Switch dashboard layout? This will reload the page.')) {
          dashboardModeSelect.value = currentMode;
          return;
        }

        currentSettings.dashboardMode = nextMode;
        saveAllSettings();
        location.reload();
      });
      dashboardModeSelect.dataset.bound = 'true';
    }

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
    if (!backgroundOptionsContainer) return;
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

    // Event Listeners
    settingsIcon.addEventListener('click', () => {
      renderLinkManagementUI();
      settingsPanel.scrollTop = 0;
      OneButtonEditor.closeWidgetSettingsPanel();
      settingsPanel.classList.add('open');
    });

    const closeSettings = () => {
      settingsPanel.classList.remove('open');
      const expandBtn = document.getElementById('bg-expand-btn');
      if (expandBtn && expandBtn.innerHTML.includes('Show Less')) {
        expandBtn.click();
      }
    };

    settingsPanel.addEventListener('click', (e) => {
      if (e.target === settingsPanel) closeSettings();
    });
    settingsCloseBtn.addEventListener('click', closeSettings);
    bgDimSlider.addEventListener('input', (e) => updateSetting('bgDim', e.target.value));
    if (bgDimSlider) bgDimSlider.style.accentColor = 'var(--brand-color)';
    iconSizeSlider.addEventListener('input', (e) => updateSetting('iconSize', e.target.value));
    if (websiteIconToggle) websiteIconToggle.addEventListener('change', (e) => updateSetting('useWebsiteIcons', e.target.checked));
    openaiApiKeyInput.addEventListener('change', (e) => updateSetting('geminiApiKey', e.target.value.trim()));
    exportSettingsBtn.addEventListener('click', exportSettings);
    deleteAllChatsBtn.addEventListener('click', () => AI_Chat.deleteAllChats());
    importSettingsInput.addEventListener('change', importSettings);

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
          <button id="cloud-sync-btn" style="display:none; background: rgba(255,255,255,0.1); border: 1px solid rgba(255,255,255,0.1); color: #fff; width: 36px; height: 36px; border-radius: 10px; align-items: center; justify-content: center; cursor: pointer; transition: all 0.2s;" title="Sync Now">
            <i class="uil uil-sync"></i>
          </button>
        </div>
        
        <div id="cloud-user-card" style="display:none; background: rgba(255,255,255,0.05); padding: 12px; border-radius: 12px; align-items: center; gap: 12px; border: 1px solid rgba(255,255,255,0.05);">
            <!-- Injected via JS -->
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
      
      CloudManager.btnEl.addEventListener('click', () => CloudManager.handleAuthClick());
      if (CloudManager.syncBtnEl) {
        CloudManager.syncBtnEl.addEventListener('click', () => CloudManager.syncFromCloud());
        CloudManager.syncBtnEl.addEventListener('mouseenter', () => CloudManager.syncBtnEl.style.background = 'rgba(255,255,255,0.2)');
        CloudManager.syncBtnEl.addEventListener('mouseleave', () => CloudManager.syncBtnEl.style.background = 'rgba(255,255,255,0.1)');
      }
      
      // Add hover effect
      CloudManager.btnEl.addEventListener('mouseenter', () => {
        CloudManager.btnEl.style.filter = 'brightness(1.2)';
      });
      CloudManager.btnEl.addEventListener('mouseleave', () => {
        CloudManager.btnEl.style.filter = 'none';
      });
    }

    // Inject Time Format Toggle
    if (iconSizeSlider && iconSizeSlider.parentElement) {
      const originalSliderParent = iconSizeSlider.parentElement;
      
      // 1. Time Format Section (Separate)
      const timeFormatWrapper = document.createElement('div');
      timeFormatWrapper.style.marginTop = '15px';
      timeFormatWrapper.innerHTML = `
        <div>
            <label style="display:block; margin-bottom:8px; font-size:0.9rem;">Time Format</label>
            <div style="display:flex; background:rgba(255,255,255,0.1); border-radius:6px; padding:4px;">
                <button id="tf-12" style="flex:1; border:none; background:transparent; color:#fff; padding:6px; cursor:pointer; border-radius:4px; transition: background 0.2s;">12h</button>
                <button id="tf-24" style="flex:1; border:none; background:transparent; color:#fff; padding:6px; cursor:pointer; border-radius:4px; transition: background 0.2s;">24h</button>
            </div>
        </div>
      `;

      // 2. Row 1: Sliders (Icon Size | Grid Cols | Grid Size)
      const slidersRow = document.createElement('div');
      slidersRow.style.cssText = 'display: flex; align-items: center; justify-content: space-between; gap: 20px; margin-top: 15px; background: rgba(255,255,255,0.04); padding: 20px; border-radius: 16px; border: 1px solid rgba(255,255,255,0.06);';

      // Icon Size
      const sliderGroup = document.createElement('div');
      sliderGroup.style.cssText = 'display: flex; flex-direction: column; flex: 1; min-width: 100px;';
      sliderGroup.innerHTML = '<label style="font-size: 0.85rem; margin-bottom: 10px; opacity: 0.9; font-weight: 500;">Icon Size</label>';
      iconSizeSlider.style.width = '100%';
      iconSizeSlider.style.accentColor = 'var(--brand-color)';
      sliderGroup.appendChild(iconSizeSlider);
      slidersRow.appendChild(sliderGroup);

      // Separator
      const sep1 = document.createElement('div');
      sep1.style.cssText = 'width: 1px; height: 35px; background: rgba(255,255,255,0.1);';
      slidersRow.appendChild(sep1);

      // Grid Columns
      const gridGroup = document.createElement('div');
      gridGroup.style.cssText = 'display: flex; flex-direction: column; flex: 1; min-width: 100px;';
      gridGroup.innerHTML = '<label style="font-size: 0.85rem; margin-bottom: 10px; opacity: 0.9; font-weight: 500;">Grid Cols</label>';
      const gridSlider = document.createElement('input');
      gridSlider.type = 'range';
      gridSlider.min = '2';
      gridSlider.max = '10';
      gridSlider.step = '1';
      gridSlider.value = currentSettings.gridColumns || 4;
      gridSlider.style.width = '100%';
      gridSlider.style.accentColor = 'var(--brand-color)';
      gridSlider.addEventListener('input', (e) => updateSetting('gridColumns', e.target.value));
      gridGroup.appendChild(gridSlider);
      slidersRow.appendChild(gridGroup);

      // Separator
      const sepGrid = document.createElement('div');
      sepGrid.style.cssText = 'width: 1px; height: 35px; background: rgba(255,255,255,0.1);';
      slidersRow.appendChild(sepGrid);

      // Grid Size
      const gridSizeGroup = document.createElement('div');
      gridSizeGroup.style.cssText = 'display: flex; flex-direction: column; flex: 1; min-width: 100px;';
      gridSizeGroup.innerHTML = '<label style="font-size: 0.85rem; margin-bottom: 10px; opacity: 0.9; font-weight: 500;">Grid Size</label>';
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
      gridSizeSelect.value = String(OneButtonEditor.normalizeGridScale(currentSettings.gridSize ?? 1));
      gridSizeSelect.addEventListener('change', (e) => updateSetting('gridSize', Number(e.target.value)));
      gridSizeGroup.appendChild(gridSizeSelect);
      slidersRow.appendChild(gridSizeGroup);

      // 3. Row 2: Toggles & Actions (Chats | Center Apps | Color Clock)
      const togglesRow = document.createElement('div');
      togglesRow.style.cssText = 'display: flex; align-items: center; justify-content: space-evenly; gap: 10px; margin-top: 10px; background: rgba(255,255,255,0.04); padding: 20px; border-radius: 16px; border: 1px solid rgba(255,255,255,0.06);';

      // Delete Chats
      if (deleteAllChatsBtn) {
        const deleteGroup = document.createElement('div');
        deleteGroup.style.cssText = 'display: flex; flex-direction: column; align-items: center; gap: 8px;';
        deleteGroup.innerHTML = '<label style="font-size: 0.85rem; opacity: 0.9; font-weight: 500;">Chats</label>';
        deleteAllChatsBtn.innerHTML = '<i class="uil uil-trash-alt"></i> Clear';
        deleteAllChatsBtn.style.cssText = 'background: rgba(255, 59, 48, 0.1); color: #ff453a; border: 1px solid rgba(255, 59, 48, 0.2); padding: 6px 12px; border-radius: 8px; cursor: pointer; display: flex; align-items: center; gap: 6px; font-size: 0.8rem; font-weight: 600; transition: all 0.2s;';
        deleteAllChatsBtn.title = 'Delete All Chats';
        deleteAllChatsBtn.onmouseover = () => deleteAllChatsBtn.style.background = 'rgba(255, 59, 48, 0.2)';
        deleteAllChatsBtn.onmouseout = () => deleteAllChatsBtn.style.background = 'rgba(255, 59, 48, 0.1)';
        deleteGroup.appendChild(deleteAllChatsBtn);
        togglesRow.appendChild(deleteGroup);
        
        // Separator 2
        const sep2 = document.createElement('div');
        sep2.style.cssText = 'width: 1px; height: 35px; background: rgba(255,255,255,0.1);';
        togglesRow.appendChild(sep2);
      }

      // Center Apps Toggle
      const centerAppsGroup = document.createElement('div');
      centerAppsGroup.style.cssText = 'display: flex; flex-direction: column; align-items: center; gap: 8px;';
      centerAppsGroup.innerHTML = `
        <label style="font-size: 0.85rem; opacity: 0.9; font-weight: 500;">Center Apps</label>
        <label class="switch" style="position: relative; display: inline-block; width: 44px; height: 24px;">
            <input type="checkbox" id="center-apps-toggle" style="opacity: 0; width: 0; height: 0;">
            <span class="slider round" style="position: absolute; cursor: pointer; top: 0; left: 0; right: 0; bottom: 0; background-color: rgba(255,255,255,0.15); transition: .3s; border-radius: 24px;"></span>
        </label>
      `;
      togglesRow.appendChild(centerAppsGroup);

      // Separator 3
      const sep3 = document.createElement('div');
      sep3.style.cssText = 'width: 1px; height: 35px; background: rgba(255,255,255,0.1);';
      togglesRow.appendChild(sep3);

      // Color Clock
      const clockGroup = document.createElement('div');
      clockGroup.style.cssText = 'display: flex; flex-direction: column; align-items: center; gap: 8px;';
      clockGroup.innerHTML = `
        <label style="font-size: 0.85rem; opacity: 0.9; font-weight: 500;">Color Clock</label>
        <label class="switch" style="position: relative; display: inline-block; width: 44px; height: 24px;">
            <input type="checkbox" id="clock-color-toggle" style="opacity: 0; width: 0; height: 0;">
            <span class="slider round" style="position: absolute; cursor: pointer; top: 0; left: 0; right: 0; bottom: 0; background-color: rgba(255,255,255,0.15); transition: .3s; border-radius: 24px;"></span>
        </label>
        <style>
        #clock-color-toggle:checked + .slider,
        #center-apps-toggle:checked + .slider,
        #hide-footer-toggle:checked + .slider,
        #icon-label-bubble-toggle:checked + .slider { background-color: var(--brand-color); }
        #clock-color-toggle:checked + .slider:before,
        #center-apps-toggle:checked + .slider:before,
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
    <label style="font-size: 0.85rem; opacity: 0.9; font-weight: 500;">Hide Info</label>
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
      document.getElementById('center-apps-toggle').addEventListener('change', (e) => updateSetting('centerApps', e.target.checked));
      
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
    }
    if (uploadBgBtn && bgFileInput) {
        uploadBgBtn.addEventListener('click', () => bgFileInput.click());
        bgFileInput.addEventListener('change', (e) => {
            Array.from(e.target.files).forEach(file => {
                const reader = new FileReader();
                reader.onload = (evt) => addCustomBackground(evt.target.result);
                reader.readAsDataURL(file);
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

  function addCustomBackground(url) {
      if (!currentSettings.customBackgrounds) currentSettings.customBackgrounds = [];
      currentSettings.customBackgrounds.push(url);
      updateSetting('customBackgrounds', currentSettings.customBackgrounds);
      renderCustomBackgrounds();
  }

  function removeCustomBackground(index) {
      currentSettings.customBackgrounds.splice(index, 1);
      updateSetting('customBackgrounds', currentSettings.customBackgrounds);
      renderCustomBackgrounds();
  }

  function renderCustomBackgrounds() {
      if (!customBgList) return;
      customBgList.innerHTML = '';

      const list = currentSettings.customBackgrounds || [];
      
      list.forEach((bg, index) => {
          const thumb = document.createElement('div');
          thumb.className = 'background-option custom-bg-item';
          thumb.style.backgroundImage = `url(${bg})`;
          thumb.addEventListener('click', (e) => {
              if (e.target.closest('.custom-bg-delete')) return;
              updateSetting('bgMode', 'static');
              updateSetting('background', bg);
          });

          const delBtn = document.createElement('button');
          delBtn.className = 'custom-bg-delete';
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

  function applySetting(key, value) {
    const root = document.documentElement;
    switch (key) {
      case 'brandColor':
        root.style.setProperty('--brand-color', value);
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
          const img = new Image();
          img.src = value;
          img.onload = () => document.body.style.backgroundImage = `url(${value})`;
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
        if (dashboardModeSelect) dashboardModeSelect.value = normalizeDashboardMode(value);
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
  case 'hideFooter':
    let footer = document.querySelector('footer') || document.getElementById('footer');
    if (!footer) {
        const matches = Array.from(document.querySelectorAll('div, section')).filter(el => 
            el.textContent.includes('Jacob Dashboard') && 
            el.textContent.includes('Privacy Policy')
        );
        if (matches.length > 0) {
            matches.sort((a, b) => a.textContent.length - b.textContent.length);
            footer = matches[0];
        }
    }
    if (footer) footer.style.display = (value === true || value === 'true') ? 'none' : '';
    const footerToggle = document.getElementById('hide-footer-toggle');
    if (footerToggle) footerToggle.checked = (value === true || value === 'true');
    break;
    }
  }

  function loadAllSettings() {
    const saved = JSON.parse(localStorage.getItem('dashboard_settings')) || {};
    currentSettings = { ...CONFIG.DEFAULT_SETTINGS, ...saved };

    // Validate dashboard mode
    currentSettings.dashboardMode = normalizeDashboardMode(currentSettings.dashboardMode);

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
    localStorage.setItem('dashboard_settings', JSON.stringify(currentSettings));
    CloudManager.scheduleSave();
  }

  function exportSettings() {
    const settingsToExport = {
      settings: currentSettings,
      apps: APPS,
      sites: SITES,
      chatHistory: AI_Chat.chatHistories,
      widgetSettings: OneButtonEditor.widgetSettingsById,
      widgetLayout: OneButtonEditor.layoutById
    };
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(settingsToExport, null, 2));
    const downloadAnchorNode = document.createElement('a');
    downloadAnchorNode.setAttribute("href", dataStr);
    downloadAnchorNode.setAttribute("download", "dashboard_settings.json");
    document.body.appendChild(downloadAnchorNode);
    downloadAnchorNode.click();
    downloadAnchorNode.remove();
  }
  
  function applySettingsData(imported) {
    if (!imported) return;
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
    rerenderAllLinks();
    OneButtonEditor.refresh();
    updateTime();
    if (weatherDataCache) renderWeatherSummaryFromCache();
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
        alert('Error: Invalid settings file.');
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

  function getWeatherInfoElement(widgetEl) {
    return widgetEl?.querySelector('.weather-info, #weather-info') || null;
  }

  function getWeatherErrorElement(widgetEl) {
    return widgetEl?.querySelector('.weather-error, #weather-error') || null;
  }

  function getWeatherWidgetSettings(widgetId = ONE_BUTTON_WEATHER_WIDGET_ID) {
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
        const dayCount = Math.min(area >= 8 ? 5 : 4, codes.length, highs.length, lows.length);
        const now = new Date();
        const dayLabelOpts = { weekday: 'short' };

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
                ${rain ? `<span style="opacity:0.7;">${rain}</span>` : ''}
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
                <div class="weather-desc">${description}</div>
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

    const detailLevel = getWeatherDetailLevel(widgetEl, settings);
    setWeatherDetailClasses(widgetEl, detailLevel);
    const { temperature, weathercode, is_day } = currentWeather;
    const { icon, description, color } = getWeatherDetails(weathercode, is_day);
    const hourlySnapshot = getCurrentWeatherHourlySnapshot();

    if (detailLevel === 'compact') {
      infoEl.innerHTML = `
        <div class="weather-icon"><i class="uil ${icon}" style="color: ${color}"></i></div>
        <div class="weather-temp">${formatWeatherTemperature(temperature, widgetId)}</div>
      `;
      return;
    }

    if (detailLevel === 'detailed') {
      const humidity = Number.isFinite(Number(hourlySnapshot?.humidity)) ? `${Math.round(Number(hourlySnapshot.humidity))}%` : '-';
      const feelsLike = Number.isFinite(Number(hourlySnapshot?.feelsLike)) ? formatWeatherTemperature(Number(hourlySnapshot.feelsLike), widgetId) : '-';
      const rainChance = Number.isFinite(Number(hourlySnapshot?.rainChance)) ? `${Math.round(Number(hourlySnapshot.rainChance))}%` : '-';
      const uvIndex = Number.isFinite(Number(hourlySnapshot?.uvIndex)) ? `${Number(hourlySnapshot.uvIndex).toFixed(1)}` : '-';

      infoEl.innerHTML = `
        <div class="weather-main-row">
          <div class="weather-icon"><i class="uil ${icon}" style="color: ${color}"></i></div>
          <div class="weather-main-copy">
            <div class="weather-temp">${formatWeatherTemperature(temperature, widgetId)}</div>
            <div class="weather-desc">${description}</div>
          </div>
        </div>
        <div class="weather-extra-row">
          <span>Feels ${feelsLike}</span>
          <span>Humidity ${humidity}</span>
          <span>Rain ${rainChance}</span>
          <span>UV ${uvIndex}</span>
        </div>
      `;
      return;
    }

    infoEl.innerHTML = `
      <div class="weather-icon"><i class="uil ${icon}" style="color: ${color}"></i></div>
      <div class="weather-main-copy">
        <div class="weather-temp">${formatWeatherTemperature(temperature, widgetId)}</div>
        <div class="weather-desc">${description}</div>
      </div>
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
        widgetEl.style.padding = '5px 12px';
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
    // Inject style for swap highlight
    if (!document.getElementById('sortable-swap-style')) {
      const style = document.createElement('style');
      style.id = 'sortable-swap-style';
      style.textContent = `.sortable-swap-highlight { box-shadow: inset 0 0 0 2px var(--brand-color, #fff); border-radius: 12px; }`;
      document.head.appendChild(style);
    }

    new Sortable(appsLoop, {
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

    if (sitesList) {
      new Sortable(sitesList, {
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
        container.innerHTML = `<div style="text-align:center; padding:20px; opacity:0.7;">${msg}</div>`;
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
            <button class="calendar-nav-btn" onclick="CalendarManager.backToMonth()" style="border-radius: 8px; padding: 5px 10px; font-size: 0.9rem; background: rgba(255,255,255,0.1);"><i class="uil uil-arrow-left"></i> Back</button>
            <div style="font-weight:700; font-size:1rem; text-align:right;">${dateStr}</div>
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
          html += `<div style="height: 100%; display: flex; align-items: center; justify-content: center; opacity: 0.5; font-size: 1.1rem; flex-direction: column; gap: 10px;"><i class="uil uil-calendar-slash" style="font-size: 2rem;"></i> No events</div>`;
      } else {
          selectedEvents.forEach(e => {
              const startTime = e.start.dateTime ? new Date(e.start.dateTime).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'}) : 'All Day';
              const endTime = e.end.dateTime ? new Date(e.end.dateTime).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'}) : '';
              const timeStr = endTime ? `${startTime} - ${endTime}` : startTime;
              
              html += `
                <div class="calendar-event-item" style="padding:15px; margin-bottom: 10px;">
                    <div class="calendar-event-time" style="font-size:0.9rem; color:var(--brand-color); margin-bottom:4px; font-weight:600;">${timeStr}</div>
                    <div class="calendar-event-title" style="font-size:1.1rem; margin-bottom: 4px;">${e.summary}</div>
                    ${e.location ? `<div style="font-size:0.85rem; opacity:0.7; display:flex; align-items:center; gap:5px;"><i class="uil uil-location-point"></i> ${e.location}</div>` : ''}
                    ${e.description ? `<div style="font-size:0.85rem; opacity:0.6; margin-top:6px; line-height: 1.4;">${e.description}</div>` : ''}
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
            <button class="calendar-nav-btn" onclick="CalendarManager.backToMonth()" style="border-radius: 8px; padding: 5px 10px; font-size: 0.9rem; background: rgba(255,255,255,0.1);"><i class="uil uil-arrow-left"></i> Back</button>
            <div style="font-weight:700; font-size:1rem; text-align:right;">Search Results</div>
          </div>
          <div class="calendar-events-list" style="padding-right:5px;">
      `;
      
      const results = this.searchResults;

      if (results.length === 0) {
          html += `<div style="height: 100%; display: flex; align-items: center; justify-content: center; opacity: 0.5; font-size: 1.1rem; flex-direction: column; gap: 10px;"><i class="uil uil-search" style="font-size: 2rem;"></i> No events found</div>`;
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
                    <div class="calendar-event-title" style="font-size:1.1rem; margin-bottom: 4px;">${e.summary}</div>
                    ${e.location ? `<div style="font-size:0.85rem; opacity:0.7; display:flex; align-items:center; gap:5px;"><i class="uil uil-location-point"></i> ${e.location}</div>` : ''}
                    ${e.description ? `<div style="font-size:0.85rem; opacity:0.6; margin-top:6px; line-height: 1.4;">${e.description}</div>` : ''}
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
      const startingDay = firstDay.getDay(); // 0 = Sunday

      const monthNames = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

      let html = `
        <div class="calendar-container">
          <div class="calendar-header">
            <button class="calendar-nav-btn cal-prev-btn"><i class="uil uil-angle-left"></i></button>
            <div style="font-weight:700; font-size:1.1rem;">${monthNames[month]} ${year}</div>
            <button class="calendar-nav-btn cal-next-btn"><i class="uil uil-angle-right"></i></button>
          </div>
          
          <div class="calendar-grid">
            <div class="calendar-day-header">Sun</div>
            <div class="calendar-day-header">Mon</div>
            <div class="calendar-day-header">Tue</div>
            <div class="calendar-day-header">Wed</div>
            <div class="calendar-day-header">Thu</div>
            <div class="calendar-day-header">Fri</div>
            <div class="calendar-day-header">Sat</div>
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
        const hasEvents = this.events.some(e => {
            const eventDate = new Date(e.start.dateTime || e.start.date);
            return eventDate >= dayStart && eventDate < dayEnd;
        });

        html += `<div class="calendar-day ${isToday ? 'today' : ''} ${isSelected ? 'selected' : ''} ${hasEvents ? 'has-events' : ''}" onclick="CalendarManager.selectDate('${dayStart.toISOString()}')">${day}</div>`;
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

    init() {
      if (!aiChatForm) return; // Don't initialize if widget is disabled
      const alreadyBound = aiChatWidget?.dataset.aiBound === 'true';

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
    stopGeneration() {
      if (this.abortController) {
        this.abortController.abort();
        this.abortController = null;
      }
      if (this.typingTimer) {
        clearTimeout(this.typingTimer);
        this.typingTimer = null;
      }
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
      aiChatMessages.scrollTop = aiChatMessages.scrollHeight;
      
      return contentEl;
    },
    updateMessage(messageEl, content, options = {}) {
      const isStreaming = options?.isStreaming === true;
      const rawText = String(content ?? '');

      // Store raw content for copy-message button
      messageEl.dataset.rawContent = rawText;

      const canUseMarkdown = !isStreaming && typeof marked !== 'undefined' && typeof DOMPurify !== 'undefined';
      if (canUseMarkdown) {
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

        // Show typing indicator
        typingIndicator = document.createElement('div');
        typingIndicator.className = 'typing-indicator';
        typingIndicator.textContent = 'Assistant is typing...';
        aiChatMessages.appendChild(typingIndicator);
        aiChatMessages.scrollTop = aiChatMessages.scrollHeight;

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

        // Create message element for typing effect
        const contentEl = this.addMessage('assistant', '');

        // Simulate typing
        let i = 0;
        const typeWriter = () => {
          if (!this.isGenerating) return;
          if (i < assistantReply.length) {
            const chunk = assistantReply.slice(0, i + 3); // Type 3 chars at a time
            i += 3;
            this.updateMessage(contentEl, chunk, { isStreaming: true });
            aiChatMessages.scrollTop = aiChatMessages.scrollHeight;
            this.typingTimer = setTimeout(typeWriter, 10);
          } else {
            this.updateMessage(contentEl, assistantReply, { isStreaming: false });
            this.chatHistories[this.currentChatIndex].messages.push({ role: 'assistant', parts: [{ text: assistantReply }] });
            this.saveHistories();
            this.isGenerating = false;
            this.updateSubmitButtonState(false);
          }
        };
        typeWriter();

      } catch (error) {
        if (error.name !== 'AbortError') {
          this.addMessage('error', `Error: ${error.message}`);
          console.error('AI Chat Error:', error);
        }
        this.isGenerating = false;
        this.updateSubmitButtonState(false);
      } finally {
        // This will always run, ensuring the indicator is removed.
        if (typingIndicator && aiChatMessages.contains(typingIndicator)) {
          aiChatMessages.removeChild(typingIndicator);
        }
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
  renderDashboardLayout();
  if (ONE_BUTTON_MODE) OneButtonEditor.init();
  getLocation();
  setupSettings();
  CloudManager.init();

  // Focus the search bar on load (disabled in one-button mode)
  if (!ONE_BUTTON_MODE && searchInput) searchInput.focus();
});
