const APP_CACHE_VERSION = 'dashboard-pro-v138';
const APP_CACHE = `${APP_CACHE_VERSION}-shell`;
const RUNTIME_CACHE = `${APP_CACHE_VERSION}-runtime`;

const APP_SHELL = [
  './',
  './index.html',
  './style.css?v=138',
  './script.js?v=138',
  './vendor/html2canvas-pro.min.js?v=1.6.3',
  './icons/gpu-outline.png',
  './icons/ram-custom.svg',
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
      .then((cache) => cache.addAll(APP_SHELL.map((path) => new Request(path, { cache: 'reload' }))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('message', (event) => {
  if (event.data?.type === 'SKIP_WAITING') self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(
        keys
          .filter((key) => (
            key.startsWith('dashboard-x-') || key.startsWith('dashboard-pro-')
          ) && ![APP_CACHE, RUNTIME_CACHE].includes(key))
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

const staleWhileRevalidate = async (request) => {
  const cache = await caches.open(RUNTIME_CACHE);
  const cached = await caches.match(request);
  const networkResponse = fetch(request)
    .then((response) => {
      if (response.ok || response.type === 'opaque') {
        cache.put(request, response.clone()).then(() => trimCache(RUNTIME_CACHE, 80));
      }
      return response;
    })
    .catch(() => cached);

  return cached || networkResponse;
};

const networkFirst = async (request, fallbackCacheName = APP_CACHE) => {
  const cache = await caches.open(fallbackCacheName);
  try {
    // Avoid pairing new HTML with a script reused from Firefox's HTTP cache.
    const response = await fetch(request, { cache: 'no-store' });
    if (response.ok) await cache.put(request, response.clone());
    return response;
  } catch (error) {
    return (await cache.match(request)) || (await cache.match('./index.html')) || Response.error();
  }
};

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);
  if (url.protocol !== 'http:' && url.protocol !== 'https:') return;

  if (request.mode === 'navigate') {
    event.respondWith(networkFirst(request));
    return;
  }

  const isLocalAppAsset = url.origin === self.location.origin
    && APP_SHELL.some((path) => url.pathname === new URL(path, self.location.href).pathname);

  if (isLocalAppAsset) {
    // App shell files must come from the same release. Network-first plus the
    // versioned URLs prevents new HTML from being paired with stale CSS/JS.
    event.respondWith(networkFirst(request));
    return;
  }

  if (CACHEABLE_DESTINATIONS.has(request.destination)) {
    event.respondWith(staleWhileRevalidate(request));
  }
});
