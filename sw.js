const APP_CACHE_VERSION = 'dashboard-x-v43';
const APP_CACHE = `${APP_CACHE_VERSION}-shell`;
const RUNTIME_CACHE = `${APP_CACHE_VERSION}-runtime`;

const APP_SHELL = [
  './',
  './index.html',
  './style.css',
  './script.js',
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
      .then((cache) => cache.addAll(APP_SHELL))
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

const cacheFirstPage = async (request) => {
  const cache = await caches.open(APP_CACHE);
  const cached = await cache.match(request);
  const refresh = fetch(request)
    .then((response) => {
      if (response.ok) cache.put(request, response.clone());
      return response;
    })
    .catch(() => cached || cache.match('./index.html'));

  return cached || refresh;
};

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);
  if (url.protocol !== 'http:' && url.protocol !== 'https:') return;

  if (request.mode === 'navigate') {
    event.respondWith(cacheFirstPage(request));
    return;
  }

  const isLocalAppAsset = url.origin === self.location.origin
    && APP_SHELL.some((path) => url.pathname.endsWith(path.replace(/^\.\//, '')));

  if (isLocalAppAsset || CACHEABLE_DESTINATIONS.has(request.destination)) {
    event.respondWith(staleWhileRevalidate(request));
  }
});
