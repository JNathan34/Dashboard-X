const APP_CACHE_VERSION = 'dashboard-x-v58-a1ea36f4af92';
const APP_CACHE = `${APP_CACHE_VERSION}-shell`;
const RUNTIME_CACHE = `${APP_CACHE_VERSION}-runtime`;

const APP_SHELL = [
  './',
  './index.html',
  './style.min.css?v=58',
  './script.min.js?v=58',
  // BEGIN GENERATED CHUNKS
  './chunks/ai-T2UV57PH.js',
  './chunks/cloud-PMCVBBK3.js',
  './chunks/settings-ZL6UPIB4.js',
  './chunks/widget-settings-BYFGT2EQ.js',
  // END GENERATED CHUNKS
  './fav.png',
  './privacy/',
  './privacy/index.html',
  './terms/',
  './terms/index.html',
];

const CACHEABLE_DESTINATIONS = new Set([
  'font',
  'image',
  'script',
  'style',
]);

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(APP_CACHE)
      .then((cache) => cache.addAll(APP_SHELL.map(path => new Request(new URL(path, self.location.href), { cache: 'reload' }))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(
        keys
          .filter((key) => key.startsWith('dashboard-x-') && ![APP_CACHE, RUNTIME_CACHE].includes(key))
          .map((key) => caches.delete(key))
      ))
      .then(() => self.clients.claim())
  );
});

const trimCache = async (cacheName, maximumEntries) => {
  const cache = await caches.open(cacheName);
  const keys = await cache.keys();
  await Promise.all(keys.slice(0, Math.max(0, keys.length - maximumEntries)).map((key) => cache.delete(key)));
};

const staleWhileRevalidate = async (request, event) => {
  const cache = await caches.open(RUNTIME_CACHE);
  const cached = await caches.match(request);
  const networkResponse = fetch(request)
    .then(async (response) => {
      if (response.ok || response.type === 'opaque') {
        try {
          await cache.put(request, response.clone());
          await trimCache(RUNTIME_CACHE, 80);
        } catch (error) { /* A full cache must not break a successful response. */ }
      }
      return response;
    })
    .catch(() => cached || Response.error());

  event.waitUntil(networkResponse.then(() => undefined));
  return cached || networkResponse;
};

const visualCacheFirst = async (request, event) => {
  const cache = await caches.open(RUNTIME_CACHE);
  const cached = await cache.match(request);
  // Wallpaper, favicon and font URLs are stable visual assets. Reopening a tab
  // should reuse their bytes instead of downloading them again in the background.
  return cached || staleWhileRevalidate(request, event);
};

const networkFirst = async (request, fallbackCacheName = APP_CACHE) => {
  const cache = await caches.open(fallbackCacheName);
  try {
    const response = await fetch(request, { cache: 'no-cache' });
    if (response.ok) {
      try { await cache.put(request, response.clone()); } catch (error) { /* Cache is optional. */ }
    }
    return response;
  } catch (error) {
    const cached = await cache.match(request);
    if (cached) return cached;
    // Never return HTML as JavaScript, CSS, or an image when offline.
    if (request.mode === 'navigate') {
      const path = new URL(request.url).pathname;
      const shellPath = APP_SHELL.find((entry) => /(?:\/|\.html)$/.test(entry)
        && new URL(entry, self.location.href).pathname.replace(/\/$/, '') === path.replace(/\/$/, ''));
      if (shellPath) return (await cache.match(shellPath)) || Response.error();
    }
    return Response.error();
  }
};

// The worker owns a complete, versioned shell. Serve it immediately and let
// the browser's worker update check install the next release atomically.
const shellCacheFirst = async (request) => {
  const cache = await caches.open(APP_CACHE);
  const cached = await cache.match(request);
  if (cached) return cached;
  if (request.mode === 'navigate') {
    const path = new URL(request.url).pathname;
    const shellPath = APP_SHELL.find((entry) => /(?:\/|\.html)$/.test(entry)
      && new URL(entry, self.location.href).pathname.replace(/\/$/, '') === path.replace(/\/$/, ''));
    if (shellPath) {
      const shell = await cache.match(shellPath);
      if (shell) return shell;
    }
  }
  return networkFirst(request);
};

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);
  if (url.protocol !== 'http:' && url.protocol !== 'https:') return;

  if (request.mode === 'navigate') {
    // Only known shell routes can use cached HTML; unknown URLs go to the server.
    const isShellPage = APP_SHELL.some((entry) => /(?:\/|\.html)$/.test(entry)
      && new URL(entry, self.location.href).pathname === url.pathname);
    event.respondWith(isShellPage ? shellCacheFirst(request) : networkFirst(request));
    return;
  }

  const isLocalAppAsset = url.origin === self.location.origin
    && APP_SHELL.some((path) => {
      const asset = new URL(path, self.location.href);
      return url.pathname === asset.pathname && url.search === asset.search;
    });

  if (isLocalAppAsset) {
    event.respondWith(shellCacheFirst(request));
    return;
  }

  if (CACHEABLE_DESTINATIONS.has(request.destination)) {
    event.respondWith(['image', 'font'].includes(request.destination)
      ? visualCacheFirst(request, event)
      : staleWhileRevalidate(request, event));
  }
});
