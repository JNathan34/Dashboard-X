const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');

// Exercise the real functions after extracting optional features into modules.
const source = ['script.js', 'features/cloud.js', 'features/ai.js', 'features/widget-settings.js', 'features/settings.js']
  .map(file => fs.readFileSync(path.join(__dirname, '..', file), 'utf8')).join('\n').replace(/\r\n/g, '\n').replace(/\bruntime\./g, '');
const worker = fs.readFileSync(path.join(__dirname, '..', 'sw.js'), 'utf8');
const between = (start, end) => source.slice(source.indexOf(start), source.indexOf(end, source.indexOf(start)));
const method = (name, from = 0) => {
  const match = new RegExp(`^    (?:async )?${name}\\(`, 'm').exec(source.slice(from));
  assert.ok(match, `Missing method ${name}`);
  const start = from + match.index;
  const closing = /\n {4}\}(?:,|\n)/u.exec(source.slice(start));
  const end = start + closing.index + '\n    }'.length;
  return `({${source.slice(start, end)}}).${name}`;
};
const storage = (seed = {}) => Object.defineProperties({ ...seed }, {
  getItem: { value(key) { return this[key] ?? null; } },
  setItem: { value(key, value) { this[key] = String(value); }, configurable: true },
  removeItem: { value(key) { delete this[key]; } },
});
const context = (extra = {}) => vm.createContext({ console, URL, Date, AbortController, setTimeout, clearTimeout, ...extra });
const plain = (value) => JSON.parse(JSON.stringify(value));

test('stored settings with the wrong JSON shape cannot crash migration', () => {
  const ctx = context();
  vm.runInContext(between('  const safeParseJson =', '  const loadStoredSettings =') + '\nthis.parse = safeParseJson;', ctx);
  for (const raw of ['{}', '42', '"text"', 'true', 'null', '{broken']) {
    assert.deepEqual(plain(ctx.parse(raw, [])), []);
  }
  for (const raw of ['[]', '42', '"text"', 'false']) assert.deepEqual(plain(ctx.parse(raw, {})), {});
  assert.deepEqual(plain(ctx.parse('[{"id":"saved"}]', [])), [{ id: 'saved' }]);
});

function importContext(seed = {}) {
  const ctx = context({
    localStorage: storage(seed), reloads: 0,
    getModeToken: () => 'widgets', normalizeDashboardMode: (mode) => mode || 'widgets',
    CONFIG: { DEFAULT_SETTINGS: { dashboardMode: 'widgets', brandColor: 'red' } },
    GLOBAL_SETTING_KEYS: new Set(['brandColor']),
    STORAGE_KEYS: { GLOBAL_SETTINGS: 'dashboard_settings_global', MODE_SETTINGS: { widgets: 'dashboard_settings_widgets', classic: 'dashboard_settings_classic' }, MODE_APPS: { widgets: 'dashboard_apps_widgets', classic: 'dashboard_apps_classic' }, MODE_SITES: { widgets: 'dashboard_sites_widgets', classic: 'dashboard_sites_classic' } },
    ONE_BUTTON_LAYOUT_KEY: 'dashboard_single_button_layout', ONE_BUTTON_WIDGET_SETTINGS_KEY: 'dashboard_single_widget_settings',
    LOCAL_META_KEYS: { LAST_MODIFIED: 'dashboard_local_last_modified' },
    convertSitesToWidgetApps: (apps, sites) => [...apps, ...sites],
    saveDashboardDesigns: () => ({ ok: true }), settingsPanel: null,
  });
  ctx.location = { reload: () => ctx.reloads++ };
  vm.runInContext(between('  const safeParseJson =', '  const externalScriptLoads ='), ctx);
  vm.runInContext(between('  const normalizeDashboardUrl =', '  const migrateToUnifiedDashboard ='), ctx);
  vm.runInContext(between('  function validateSettingsData(', '  function importSettings('), ctx);
  return ctx;
}

test('invalid backups are rejected before writing existing dashboard data', () => {
  const seed = { dashboard_apps_widgets: '[{"id":"keep"}]', dashboard_settings_global: '{"brandColor":"red"}' };
  const ctx = importContext(seed);
  for (const value of [null, [], {}, { version: 2 }, { modes: [] }, { modes: { widgets: { apps: {} } } },
    { modes: { widgets: { widgetLayout: { bad: { x: 0, y: 0, w: 'NaN', h: 1 } } } } },
    { settings: { customBackgrounds: 'invalid' } }, { chatHistory: {} },
    { apps:[{url:'javascript:alert()'}] }, { sites:[{url:'bad address'}] },
    { modes:{widgets:{widgetSettings:{'widget-notes':{notes:{}}}}} },
    { designs:[{id:'bad',name:'Bad',data:null}] }, { modes:{unrecognized:{}} },
    { settings:{calendarEvents:[{summary:'Missing date'}]} }]) {
    assert.throws(() => ctx.applySettingsData(value), /Invalid dashboard backup/);
    assert.deepEqual({ ...ctx.localStorage }, seed);
  }
});

test('restoring a custom layout preserves fractional dimensions and disables the old preset', () => {
  const ctx = importContext({ dashboard_classic_responsive_layout: '1', dashboard_apps_widgets: '[{"id":"keep"}]' });
  const layout = { 'widget-notes-test': { x: 42, y: 89, w: 3.5, h: 2.5 } };
  ctx.applySettingsData({ version: 2, modes: { widgets: { widgetLayout: layout, widgetSettings: {} } } });
  assert.deepEqual(JSON.parse(ctx.localStorage.dashboard_single_button_layout), layout);
  assert.equal(ctx.localStorage.getItem('dashboard_classic_responsive_layout'), null);
  assert.deepEqual(JSON.parse(ctx.localStorage.dashboard_apps_widgets), [{ id: 'keep' }]);
  assert.equal(ctx.reloads, 1, 'rebuild DOM and timers from the restored save');
});

test('responsive layout metadata survives a backup restore', () => {
  const ctx = importContext();
  ctx.applySettingsData({ version: 2, modes: { widgets: { apps: [], widgetLayout: {}, responsiveLayout: true } } });
  assert.equal(ctx.localStorage.dashboard_classic_responsive_layout, '1');
  assert.equal(ctx.reloads, 1);
});

test('quota failure rolls back earlier writes in the same import', () => {
  const seed = { dashboard_settings_global: '{"brandColor":"red"}', dashboard_apps_widgets: '[{"id":"keep"}]' };
  const ctx = importContext(seed);
  let failed = false;
  Object.defineProperty(ctx.localStorage, 'setItem', { value(key, value) {
    if (key === 'dashboard_settings_widgets' && !failed) { failed = true; throw new Error('quota'); }
    this[key] = String(value);
  } });
  assert.throws(() => ctx.applySettingsData({ version: 2, globalSettings: { brandColor: 'blue' }, modes: { widgets: { settings: {} } } }), /quota/);
  assert.deepEqual({ ...ctx.localStorage }, seed);
  assert.equal(ctx.reloads, 0);
});

function calendarContext(extra = {}) {
  const ctx = context({ CloudManager: { accessToken: 'test-token' }, ...extra });
  ctx.window = ctx;
  vm.runInContext(between('  const CalendarManager = {', '  // DASHBOARD RENDERING').replace(/\s*\/\/ -+\s*$/, '') + '\nthis.calendar = CalendarManager;', ctx);
  ctx.calendar.render = () => {};
  ctx.calendar.renderError = (message) => { ctx.error = message; };
  return ctx;
}

test('next/previous month never skips February at month end', () => {
  const { calendar } = calendarContext();
  calendar.fetchEvents = () => {};
  calendar.currentDate = new Date(2026, 0, 31);
  calendar.changeMonth(1);
  assert.equal(calendar.currentDate.getMonth(), 1);
  calendar.currentDate = new Date(2026, 2, 31);
  calendar.changeMonth(-1);
  assert.equal(calendar.currentDate.getMonth(), 1);
});

test('all-day and overnight events cover every day, respecting exclusive end dates', () => {
  const { calendar } = calendarContext();
  const event = { start: { date: '2026-10-18' }, end: { date: '2026-10-21' } };
  assert.equal(calendar.eventDate('2026-10-18').getDate(), 18);
  assert.equal(calendar.eventDate('2026-10-18').getHours(), 0);
  for (const day of [18, 19, 20]) assert.equal(calendar.eventOverlapsDay(event, new Date(2026, 9, day)), true);
  assert.equal(calendar.eventOverlapsDay(event, new Date(2026, 9, 21)), false);
  const overnight = { start: { dateTime: new Date(2026, 9, 18, 23).toISOString() }, end: { dateTime: new Date(2026, 9, 19, 2).toISOString() } };
  assert.equal(calendar.eventOverlapsDay(overnight, new Date(2026, 9, 19)), true);
});

test('calendar loads every API result page and uses the complete month boundary', async () => {
  const calls = [];
  const ctx = calendarContext({ CloudManager: { accessToken:'test', requestGoogle:async (path,params)=>{
    assert.equal(path,'calendar/v3/calendars/primary/events');
    calls.push(params);
    return params.pageToken ? {items:[{id:'second'}]} : {items:[{id:'first'}],nextPageToken:'next'};
  }}});
  ctx.calendar.currentDate = new Date(2026, 9, 18);
  await ctx.calendar.fetchEvents();
  assert.deepEqual(plain(ctx.calendar.events), [{ id: 'first' }, { id: 'second' }]);
  assert.equal(calls[1].pageToken, 'next');
  assert.equal(new Date(calls[0].timeMax).getDate(), 1);
  assert.equal(new Date(calls[0].timeMax).getMonth(), 10);
});

test('late calendar responses cannot replace the selected month', async () => {
  const pending = [];
  const ctx = calendarContext({ CloudManager: {
    accessToken:'test', requestGoogle:()=>new Promise(resolve=>pending.push(resolve)),
  }});
  const first = ctx.calendar.fetchEvents();
  const second = ctx.calendar.fetchEvents();
  pending[1]({items:[{id:'new'}]});
  await second;
  pending[0]({items:[{id:'old'}]});
  await first;
  assert.deepEqual(plain(ctx.calendar.events), [{ id: 'new' }]);
});

test('unavailable Google requests produce a calendar error instead of an unhandled rejection', async () => {
  const ctx = calendarContext({ console: { error() {} } });
  await ctx.calendar.fetchEvents();
  assert.equal(ctx.error, 'Failed to load events.');
});

test('deleting a default utility prevents the responsive preset recreating it', () => {
  const ctx = context({ localStorage: storage({ dashboard_classic_responsive_layout: '1' }), ONE_BUTTON_SEARCH_WIDGET_ID: 'widget-search' });
  const editor = {
    canDeleteWidget: () => true, getWidgetById: () => ({ remove() {} }),
    layoutById: { 'widget-time': { x: 1 } }, widgetSettingsById: { 'widget-time': {} },
    saveLayout() {}, saveWidgetSettings() {}, closeWidgetSettingsPanel() {}, refresh() {},
  };
  vm.runInContext(`this.deleteWidget = ${method('deleteWidget')};`, ctx);
  assert.equal(ctx.deleteWidget.call(editor, 'widget-time', 'time'), true);
  assert.equal(ctx.localStorage.getItem('dashboard_classic_responsive_layout'), null);
  assert.equal(editor.layoutById['widget-time'], undefined);
});

function workerContext({ cached, response, failNetwork = false, failCache = false } = {}) {
  const cache = { match: async (key) => typeof key === 'string' ? { html: true } : cached, put: async () => { if (failCache) throw Error('quota'); }, keys: async () => [], delete: async () => {} };
  const ctx = context({ self: { location: { href: 'https://dashboard.test/sw.js' }, addEventListener() {} },
    caches: { open: async () => cache, match: async () => cached },
    fetch: async () => { if (failNetwork) throw Error('offline'); return response; }, Response,
  });
  vm.runInContext(worker + '\nthis.networkFirst = networkFirst; this.staleWhileRevalidate = staleWhileRevalidate;', ctx);
  return ctx;
}

test('offline missing JavaScript returns an error, never the HTML dashboard', async () => {
  const ctx = workerContext({ failNetwork: true });
  const response = await ctx.networkFirst({ url: 'https://dashboard.test/script.js?v=missing', mode: 'cors' });
  assert.equal(response.type, 'error');
});

test('a full browser cache does not discard a successful network response', async () => {
  const response = new Response('working script');
  const ctx = workerContext({ response, failCache: true });
  assert.equal(await ctx.networkFirst({}), response);
});

test('cached shell starts even when the network never responds', async () => {
  const cached = new Response('cached script');
  let fetches = 0;
  const ctx = workerContext({ cached });
  ctx.fetch = () => { fetches++; return new Promise(() => {}); };
  const load = vm.runInContext('shellCacheFirst', ctx);
  assert.equal(await load({ url: 'https://dashboard.test/script.min.js?v=57' }), cached);
  assert.equal(fetches, 0);
});

test('shell matching includes the version so an unknown release cannot reuse current assets', () => {
  const handlers = {};
  const ctx = context({ self: { location: { href: 'https://dashboard.test/sw.js', origin: 'https://dashboard.test' },
    addEventListener: (type, handler) => { handlers[type] = handler; } }, URL });
  ctx.shellCacheFirst = () => 'shell';
  ctx.staleWhileRevalidate = () => 'runtime';
  vm.runInContext(worker.slice(0, worker.indexOf("self.addEventListener('install'"))
    + worker.slice(worker.indexOf("self.addEventListener('fetch'")), ctx);
  const result = version => {
    let response;
    handlers.fetch({ request: { url: `https://dashboard.test/script.min.js?v=${version}`, method: 'GET', mode: 'cors', destination: 'script' },
      respondWith(value) { response = value; } });
    return response;
  };
  const current=worker.match(/script\.min\.js\?v=(\d+-[a-f0-9]{12})/)[1];
  assert.equal(result(current), 'shell');
  assert.equal(result(58), 'runtime');
  assert.equal(result('unknown'), 'runtime');
  for (const url of ['https://accounts.google.com/gsi/client','https://suggestqueries.google.com/complete/search?q=test','https://www.googleapis.com/drive/v3/files']) {
    handlers.fetch({ request:{url,method:'GET',mode:'cors',destination:'script'},
      respondWith(){assert.fail('Account and search requests must bypass the dashboard cache');} });
  }
});

test('uncached offline assets produce a valid Response and cache refresh stays alive', async () => {
  const ctx = workerContext({ failNetwork: true });
  let background;
  const response = await ctx.staleWhileRevalidate({}, { waitUntil(promise) { background = promise; } });
  assert.equal(response.type, 'error');
  await background;
});

test('saved wallpaper and font assets are reused without a background download', async () => {
  const cached = new Response('saved wallpaper');
  const ctx = workerContext({ cached });
  let fetched = false;
  ctx.fetch = () => { fetched = true; throw Error('must use saved bytes'); };
  assert.equal(await vm.runInContext('visualCacheFirst', ctx)({}, { waitUntil() {} }), cached);
  assert.equal(fetched, false);
});

test('a current migrated dashboard avoids rewriting old migration flags', () => {
  const values = storage({ dashboard_unified_migration_v9: 'complete', apps: '[]' });
  Object.defineProperty(values, 'setItem', { value() { throw Error('Startup must not write'); } });
  const ctx = context({ localStorage: values,
    STORAGE_KEYS: { GLOBAL_SETTINGS: 'global', MODE_SITES: { widgets: 'sites' }, MODE_APPS: { widgets: 'apps' } },
    loadStoredSettings: () => ({ dashboardMode: 'widgets' }), safeParseJson: (_raw, fallback) => fallback,
  });
  vm.runInContext(between('  const migrateToUnifiedDashboard =', '  const hadPersistedDashboardData =') + '\nmigrateToUnifiedDashboard();', ctx);
});

function weatherCacheContext(value, available = true) {
  const database = { transaction() {
    const tx = { objectStore: () => ({ get: () => ({ result: value }), put: () => ({ result: 'weather' }) }) };
    setTimeout(() => tx.oncomplete(), 0);
    return tx;
  } };
  const ctx = context({ indexedDB: available ? { open() {
    const request = { result: database };
    setTimeout(() => request.onsuccess(), 0);
    return request;
  } } : undefined });
  vm.runInContext(fs.readFileSync(path.join(__dirname, '..', 'features/browser-cache.js'), 'utf8').replaceAll('export ', ''), ctx);
  return ctx;
}

test('weather cache accepts recent forecasts and rejects expired, future or malformed entries', async () => {
  const now = Date.now();
  const entry = { savedAt: now - 300000, data: { current_weather: { temperature: 19, weathercode: 0 } } };
  assert.deepEqual(plain(await vm.runInContext('readWeatherCache()', weatherCacheContext(entry))), entry);
  for (const saved of [null, { ...entry, savedAt: now - 86400001 }, { ...entry, savedAt: now + 60000 },
    { savedAt: now, data: { current_weather: { temperature: 'broken' } } }]) {
    assert.equal(await vm.runInContext('readWeatherCache()', weatherCacheContext(saved)), null);
  }
});

test('unavailable IndexedDB leaves the dashboard usable without a weather cache', async () => {
  const ctx = weatherCacheContext(null, false);
  assert.equal(await vm.runInContext('readWeatherCache()', ctx), null);
  assert.equal(await vm.runInContext('writeWeatherCache({})', ctx), null);
});

test('direct Google requests use the current account and never include a key in the URL',async ()=>{
  const calls=[];
  const ctx=context({URLSearchParams,AbortSignal,fetch:async (url,options)=>{
    calls.push({url,options});
    return new Response(JSON.stringify({items:['test']}));
  }});
  const manager={accessToken:'saved-test-token'};
  const request=vm.runInContext(method('requestGoogle'),ctx);
  const result=await request.call(manager,'calendar/v3/calendars/primary/events',{q:'A & B'});
  assert.equal(calls.length,1);
  const {url,options}=calls[0];
  assert.equal(url.origin,'https://www.googleapis.com');
  assert.equal(url.search,'?q=A+%26+B');
  assert.equal(options.headers.Authorization,'Bearer saved-test-token');
  assert.equal(options.cache,'no-store');
  assert.deepEqual(plain(result),{items:['test']});
  manager.accessToken=null;
  await assert.rejects(()=>request.call(manager,'oauth2/v3/userinfo'),/Sign in/);
  assert.equal(calls.length,1);
});

test('failed Google identity loading retries and concurrent sign-in requests share one script',async ()=>{
  let count=0;
  const ctx=context({loadExternalScriptOnce:async()=>{if (++count===1) throw Error('offline');}});
  const manager={log(){},initGsiClient(){this.tokenClient={};}};
  const prepare=vm.runInContext(method('prepareSignIn'),ctx);
  await prepare.call(manager);
  assert.equal(manager.identityReady,null);
  await Promise.all([prepare.call(manager),prepare.call(manager)]);
  assert.equal(count,2);
  assert.ok(manager.tokenClient);
});

test('an old Google response cannot replace the newly signed-in account',async ()=>{
  const manager={accessToken:'old'};
  const ctx=context({URLSearchParams,AbortSignal,fetch:async()=>{
    manager.accessToken='new';
    return new Response('{}');
  }});
  await assert.rejects(()=>vm.runInContext(method('requestGoogle'),ctx).call(manager,'oauth2/v3/userinfo'),/Account changed/);
});

test('legacy backups use the transactional restore and preserve fractional layout', () => {
  const ctx = importContext({ dashboard_classic_responsive_layout: '1' });
  const layout = { 'widget-notes': { x: 20, y: 90, w: 3.5, h: 2.5 } };
  ctx.applySettingsData({ settings: { brandColor: 'blue' }, apps: [], widgetLayout: layout });
  assert.deepEqual(JSON.parse(ctx.localStorage.dashboard_single_button_layout), layout);
  assert.equal(JSON.parse(ctx.localStorage.dashboard_settings_global).brandColor, 'blue');
  assert.equal(ctx.reloads, 1);
});

test('a design storage failure rolls back an entire backup', () => {
  const seed = { dashboard_apps_widgets: '[{"id":"keep"}]' };
  const ctx = importContext(seed);
  ctx.saveDashboardDesigns = () => ({ ok: false, error: new Error('quota') });
  assert.throws(() => ctx.applySettingsData({ version: 2, modes: { widgets: { apps: [] } }, designs: [] }), /quota/);
  assert.deepEqual({ ...ctx.localStorage }, seed);
});

test('mobile canvas grows before widget positions are clamped', () => {
  class Element {}
  const widgets = ['app-1', 'widget-notes'].map((id) => Object.assign(new Element(), { dataset: { id } }));
  const planned = { 'app-1': { x: 20, y: 700, w: 1.7, h: 1.7 }, 'widget-notes': { x: 20, y: 864, w: 3.5, h: 3 } };
  const rendered = {};
  const ctx = context({ localStorage: storage(), HTMLElement: Element, APPS: [{ id: 'app-1' }], window: { innerHeight: 844 },
    document: { getElementById: () => null, documentElement: { clientHeight: 844, style: { setProperty() {} } } },
  });
  const editor = { layoutById: { desktop: { x: 1000, y: 10, w: 1, h: 1 } },
    getContainerRect: () => ({ width: 390, height: 844 }), getWidgets: () => widgets,
    buildCompactResponsiveLayout: () => planned, unitsToPixels: (units) => Number(units) * 89 - 12,
    getMaxUnitsForSpace: (pixels) => (pixels + 12) / 89,
    inferWidgetType: () => '', getDefaultLayout: () => ({ x: 0, y: 0, w: 1, h: 1 }),
    enforceWidgetMinimumSize: (el, layout) => layout, bindWidgetEvents() {}, syncToggleLabel() {},
    applyLayoutToWidget: (el, layout) => { rendered[el.dataset.id] = layout; },
  };
  editor.sanitizeLayout = vm.runInContext(method('sanitizeLayout'), ctx);
  vm.runInContext(method('syncWidgetLayouts'), ctx).call(editor, { persistLayout: false });
  assert.equal(rendered['widget-notes'].y, 864);
  assert.ok(rendered['widget-notes'].y > rendered['app-1'].y + editor.unitsToPixels(rendered['app-1'].h));
  assert.ok(editor.layoutById.desktop, 'responsive rendering does not overwrite the desktop layout');
});

test('design names and preview attributes render as escaped text', () => {
  class Element {
    constructor() { this.children = []; this.dataset = {}; this.style = {}; }
    appendChild(child) { this.children.push(child); }
    addEventListener() {}
  }
  const designsListEl = new Element();
  const ctx = context({ HTMLElement: Element, designsListEl, document: { createElement: () => new Element() },
    loadDashboardDesigns: () => [{ id: 'test', name: '<img src=x onerror=alert(1)>', preview: 'data:image/png,x" onerror="alert(1)', includes: {} }],
    getDesignModeBadge: () => ({ className: '', text: 'Dashboard' }),
  });
  vm.runInContext(between('const escapeHtml =', '// =================================================================================\n// RUNTIME ERROR'), ctx);
  vm.runInContext(between('  function renderDesignsUI()', '  function downloadJson(') + '\nrenderDesignsUI();', ctx);
  const markup = designsListEl.children[0].children[0].innerHTML;
  assert.ok(markup.includes('&lt;img src=x onerror=alert(1)&gt;'));
  assert.ok(markup.includes('x&quot; onerror=&quot;alert(1)'));
  assert.ok(!markup.includes('<img src=x'));
});

test('autocomplete discards older responses and clears stale keyboard selection', async () => {
  const pending = new Map();
  const callbacks = {};
  const items = [];
  const resultsContainer = { style: {}, replaceChildren() { items.length = 0; }, appendChild(item) { items.push(item); }, querySelectorAll: () => items };
  const searchInput = { value: 'older', addEventListener: (event, handler) => { callbacks[event] = handler; } };
  const ctx = context({ resultsContainer, searchInput, suggestionIndex: 3, originalSearchQuery: '',
    fetchSuggestions: (query) => new Promise((resolve) => pending.set(query, resolve)),
    performSearch() {}, updateSuggestionHighlight() {},
    document: { activeElement: searchInput, addEventListener() {}, createElement: () => ({ addEventListener() {} }) },
  });
  vm.runInContext(between('  const displaySuggestions =', '  // DYNAMICALLY GENERATE APPS')
    + '\nthis.request = requestSuggestions; this.dismiss = dismissSuggestions;', ctx);
  const older = ctx.request('older', 0);
  searchInput.value = 'newer';
  ctx.dismiss();
  const newer = ctx.request('newer', 1);
  pending.get('newer')(['new suggestion']);
  await newer;
  pending.get('older')(['stale suggestion']);
  await older;
  assert.equal(items[0].textContent, 'new suggestion');
  ctx.dismiss();
  assert.equal(items.length, 0);
  assert.equal(ctx.suggestionIndex, -1);
});

test('slideshow initial image is not overwritten by the stored static background', () => {
  const applied = [];
  const ctx = context({ currentSettings: {}, bgCycleIntervalId: null, getModeToken: () => 'widgets',
    STORAGE_KEYS: { GLOBAL_SETTINGS: 'global', MODE_SETTINGS: { widgets: 'widgets' } },
    CONFIG: { DEFAULT_SETTINGS: { background: 'static-image', bgMode: 'cycle', bgInterval: 'refresh', customBackgrounds: ['slideshow-image'], aiModel: 'model' }, AI_MODELS: { model: 'Model' } },
    loadStoredSettings: () => ({}), applySetting: (key, value) => { if (key === 'background') applied.push(value); },
  });
  vm.runInContext(between('  function loadAllSettings()', '  function saveAllSettings(') + '\nloadAllSettings();', ctx);
  assert.equal(applied.at(-1), 'slideshow-image');
});

test('newly added calendar can be the primary calendar without a legacy ID', () => {
  const calendar = { dataset: { id: 'widget-calendar-new' } };
  const ctx = context({ ONE_BUTTON_CALENDAR_WIDGET_ID: 'widget-calendar', document: { getElementById: () => null } });
  const getPrimary = vm.runInContext(method('getCalendarPrimaryWidget'), ctx);
  assert.equal(getPrimary.call({ getWidgetById: () => null, getWidgetsByType: () => [calendar] }), calendar);
});

test('Google Drive failure always clears restoring state and busy indicator', async () => {
  let removed = false;
  const ctx = context({ window: {}, console: { error() {} } });
  const manager = { isRestoring: true, accessToken:'test', findDriveBackup:async()=>{throw Error('offline');}, log() {},
    syncBtnEl: { querySelector: () => ({ classList: { add() {}, remove() { removed = true; } } }) } };
  await vm.runInContext(method('syncFromCloud'), ctx).call(manager);
  assert.equal(manager.isRestoring, false);
  assert.equal(removed, true);
});

test('adding the standard calendar preserves an existing custom calendar and its primary role', () => {
  class Element {
    constructor() {
      this.dataset = {};
      this.style = {};
      this.classList = { add() {}, remove() {} };
    }
    querySelector() { return this; }
  }
  const primary = Object.assign(new Element(), {
    id: 'calendar-widget', dataset: { id: 'widget-calendar-custom', calendarPrimary: 'true' },
  });
  const calendars = [primary];
  const searchBindings=[];
  const apps = { appendChild(widget) { calendars.push(widget); widget.parentElement = this; } };
  primary.parentElement = apps;
  const ctx = context({ ONE_BUTTON_CALENDAR_WIDGET_ID: 'widget-calendar', HTMLElement: Element,
    HTMLButtonElement: class {}, CalendarManager: { bindSearchEvents(el) { searchBindings.push(el); }, init() { throw Error('must retain current primary'); } },
    document: { getElementById: (id) => id === 'apps' ? apps : primary, createElement: () => new Element() },
  });
  const editor = {
    getWidgetsByType: () => calendars,
    getWidgetById: (id) => calendars.find((widget) => widget.dataset.id === id),
    buildCalendarWidgetMarkup: () => '', bindFullscreenClickAway() {}, syncCalendarWidgetClones() {},
  };
  editor.getCalendarPrimaryWidget = vm.runInContext(method('getCalendarPrimaryWidget'), ctx);
  const added = vm.runInContext(method('ensureCalendarWidget'), ctx).call(editor);
  assert.equal(calendars.length, 2);
  assert.notEqual(added, primary);
  assert.equal(primary.dataset.id, 'widget-calendar-custom');
  assert.equal(added.dataset.id, 'widget-calendar');
  assert.equal(added.dataset.calendarPrimary, 'false');
  assert.deepEqual(searchBindings,[added]);
  assert.equal(editor.getCalendarPrimaryWidget(), primary);
});

test('a widget startup failure preserves saved notes and layout without reloading', () => {
  const seed = { dashboard_single_widget_settings: '{"widget-notes":{"text":"Important notes"}}',
    dashboard_single_button_layout: '{"widget-notes":{"x":40,"y":90,"w":3.5,"h":3}}' };
  const ctx = context({ localStorage: storage(seed), ONE_BUTTON_MODE: true,
    loadLinks() {}, updateTime() {}, loadAllSettings() {}, renderDashboardLayout() {},
    searchInput: null, HTMLInputElement: class {},
    document: { body: { classList: { remove() {} } } },
    OneButtonEditor: { init() { throw Error('Unexpected startup error'); } },
  });
  assert.throws(() => vm.runInContext(between('  // --- Initializations ---', '  const focusPrimarySearch ='), ctx), /Unexpected startup error/);
  assert.deepEqual({ ...ctx.localStorage }, seed);
});

test('rollback frees changed values before restoring a save at the storage quota', () => {
  const seed = { dashboard_settings_global: JSON.stringify({ padding: 'x'.repeat(100) }), dashboard_apps_widgets: '[]' };
  const ctx = importContext(seed);
  const quota = Object.values(seed).join('').length;
  Object.defineProperty(ctx.localStorage, 'setItem', { value(key, value) {
    const next = { ...this, [key]: String(value) };
    if (Object.values(next).join('').length > quota) throw Error('Storage quota');
    this[key] = String(value);
  } });
  ctx.saveDashboardDesigns = () => ({ ok: false, error: Error('Design quota') });
  assert.throws(() => ctx.applySettingsData({ version: 2, globalSettings: {},
    modes: { widgets: { apps: [{ id: 'y'.repeat(42),url:'a.co' }] } }, designs: [] }), /Design quota/);
  assert.deepEqual({ ...ctx.localStorage }, seed);
  assert.equal(ctx.reloads, 0);
});
