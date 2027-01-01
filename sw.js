const APP_CACHE_VERSION = 'dashboard-x-v89-b83d6b50718c';
// Two installs under different subdirectories must not evict each other.
const sitePath = new URL('./', self.location.href).pathname;
const cachePrefix = sitePath === '/' ? 'dashboard-x-v' : 'dashboard-x-scope-' + encodeURIComponent(sitePath) + '-v';
const revision = cachePrefix + APP_CACHE_VERSION.slice('dashboard-x-v'.length);
const APP_CACHE = revision + '-shell';
const RUNTIME_CACHE = revision + '-runtime';
// Standalone artwork is identical across most code releases. The build
// fingerprints the files, so they can survive updates without going stale.
const VISUAL_CACHE = cachePrefix+'art-aa5e003ad658';
const VISUAL_DIGESTS = {"./assets/alpine.webp":"fe7d830b002d","./assets/app-180.png":"29e17f47dfa1","./assets/app-192.png":"97c6ffdd50cf","./assets/app-512.png":"1f49525d6b20","./assets/aurora.webp":"20a2c7295b9f","./assets/bing.svg":"e37dc4cb7bab","./assets/bluesky.svg":"d45e2db30fb5","./assets/claude-icon.svg":"dfe905feb65e","./assets/cloudflare-icon.svg":"54d79f2733f5","./assets/dashboard.svg":"5b8dd3aa7c32","./assets/discord-icon.svg":"83c5ec439881","./assets/discord.svg":"5ee7b1bc0b96","./assets/dm-sans.woff2":"1bb6b63b6ed0","./assets/docker-icon.svg":"4eabe4f9c636","./assets/dropbox.svg":"206ccba8cca8","./assets/duckduckgo.svg":"43cee5815d79","./assets/dunes.webp":"82e06f2bf1a9","./assets/facebook.svg":"f6a6818d61af","./assets/github-icon.svg":"c25fe198ee96","./assets/github.svg":"8aeb167d5a50","./assets/google-calendar-2020.svg":"7c4b9f4b22af","./assets/google-drive-2020.svg":"dbbdb08fb53f","./assets/google-gemini-icon.svg":"e843fc6d45e4","./assets/google-gemini.svg":"26e40aa4773d","./assets/google-gmail.svg":"90310fde37dd","./assets/google-icon.svg":"8338d9f69e84","./assets/google-keep-2020.svg":"b06bcc762b59","./assets/google-maps.svg":"2a36a4a2a49e","./assets/google-meet-2020.svg":"807a2fec4730","./assets/google-photos-2020.svg":"bdef8642366f","./assets/instagram-icon.svg":"3028a52904de","./assets/instagram.svg":"83180d35595c","./assets/linkedin-icon.svg":"289400b933bd","./assets/lovable.svg":"531ca63a3c87","./assets/microsoft-onedrive.svg":"b2427b1b8343","./assets/microsoft-teams.svg":"9c5d2c232aaa","./assets/netflix-icon.svg":"c54bae1d46fc","./assets/netflix.svg":"73cdb0499f4f","./assets/notion-icon.svg":"4595fc9e0a04","./assets/notion.svg":"1cb8fa170f5c","./assets/openai-icon.svg":"7e4122899e53","./assets/pinterest.svg":"71c38fc6a20e","./assets/plex.svg":"a2045980ceff","./assets/plexpoint.png":"7173027fc3a8","./assets/reddit-icon.svg":"f01551b7b4c8","./assets/reddit.svg":"b606230bd37e","./assets/scene-bonzai-rock-sunset.webp":"586ba53205f1","./assets/scene-golden-gate-afternoon.webp":"99fee0b48959","./assets/scene-horseshoe-bend-sunset.webp":"bbd03efcb0f9","./assets/scene-lone-pine-sunset.webp":"725cec718d32","./assets/scene-ripples.webp":"17241db3b2a0","./assets/scene-sierra-heavens.webp":"c2c866451356","./assets/scene-the-night-is-coming.webp":"0eb7fa7d3034","./assets/scene-tufa-at-night.webp":"041eb20043f6","./assets/shortcut-art.svg":"d334cc6e5c4d","./assets/slack-icon.svg":"b35d0faf5b8b","./assets/slack.svg":"3651702f4f09","./assets/spotify-icon.svg":"97ac6d76846d","./assets/spotify.svg":"59f14b8c3366","./assets/steam.svg":"9030e314034f","./assets/telegram.svg":"84ee876fe79a","./assets/tiktok-icon.svg":"c9b2aee1649d","./assets/tiktok.svg":"d1f8ca736ee1","./assets/twitch.svg":"35579a3b52ef","./assets/website-icons.webp":"6bb8bd8183a9","./assets/whatsapp-icon.svg":"28e9bad32102","./assets/whatsapp.svg":"e7a8da45b5ff","./assets/youtube-icon.svg":"c0d08408511b","./assets/youtube.svg":"8005af99cead","./assets/zimaos.png":"c29b7526494f","./home-server.svg":"89592cde81dd","./site-icons.svg":"c0de880bf10f"};

const APP_SHELL = [
  './',
  './index.html',
  './style.min.css?v=89-b85baa8b0e9e',
  './script.min.js?v=89-186576c88d43',
  // BEGIN GENERATED CHUNKS
  './assets/alpine.webp',
  './assets/app-180.png',
  './assets/app-192.png',
  './assets/app-512.png',
  './assets/aurora.webp',
  './assets/bing.svg',
  './assets/bluesky.svg',
  './assets/claude-icon.svg',
  './assets/cloudflare-icon.svg',
  './assets/dashboard.svg',
  './assets/discord-icon.svg',
  './assets/discord.svg',
  './assets/dm-sans.woff2',
  './assets/docker-icon.svg',
  './assets/dropbox.svg',
  './assets/duckduckgo.svg',
  './assets/dunes.webp',
  './assets/facebook.svg',
  './assets/github-icon.svg',
  './assets/github.svg',
  './assets/google-calendar-2020.svg',
  './assets/google-drive-2020.svg',
  './assets/google-gemini-icon.svg',
  './assets/google-gemini.svg',
  './assets/google-gmail.svg',
  './assets/google-icon.svg',
  './assets/google-keep-2020.svg',
  './assets/google-maps.svg',
  './assets/google-meet-2020.svg',
  './assets/google-photos-2020.svg',
  './assets/instagram-icon.svg',
  './assets/instagram.svg',
  './assets/linkedin-icon.svg',
  './assets/lovable.svg',
  './assets/microsoft-onedrive.svg',
  './assets/microsoft-teams.svg',
  './assets/netflix-icon.svg',
  './assets/netflix.svg',
  './assets/notion-icon.svg',
  './assets/notion.svg',
  './assets/openai-icon.svg',
  './assets/pinterest.svg',
  './assets/plex.svg',
  './assets/plexpoint.png',
  './assets/reddit-icon.svg',
  './assets/reddit.svg',
  './assets/scene-bonzai-rock-sunset.webp',
  './assets/scene-golden-gate-afternoon.webp',
  './assets/scene-horseshoe-bend-sunset.webp',
  './assets/scene-lone-pine-sunset.webp',
  './assets/scene-ripples.webp',
  './assets/scene-sierra-heavens.webp',
  './assets/scene-the-night-is-coming.webp',
  './assets/scene-tufa-at-night.webp',
  './assets/shortcut-art.svg',
  './assets/slack-icon.svg',
  './assets/slack.svg',
  './assets/spotify-icon.svg',
  './assets/spotify.svg',
  './assets/steam.svg',
  './assets/telegram.svg',
  './assets/tiktok-icon.svg',
  './assets/tiktok.svg',
  './assets/twitch.svg',
  './assets/website-icons.webp',
  './assets/whatsapp-icon.svg',
  './assets/whatsapp.svg',
  './assets/youtube-icon.svg',
  './assets/youtube.svg',
  './assets/zimaos.png',
  './chunks/ai-VUHEJ66S.js',
  './chunks/chunk-2FDNQJVQ.js',
  './chunks/chunk-GBH4GA37.js',
  './chunks/chunk-HRQKQEEL.js',
  './chunks/chunk-LICG5G2M.js',
  './chunks/chunk-T6QGWFH3.js',
  './chunks/chunk-U4LFUT67.js',
  './chunks/cloud-VEXM3R5P.js',
  './chunks/common-MIDZGY7R.js',
  './chunks/server-access-L22A46EO.js',
  './chunks/settings-J46EXHDG.js',
  './chunks/site-directory-X2N3CU6B.js',
  './chunks/tools-UZPSHIKD.js',
  './chunks/widget-settings-MBGM2RD4.js',
  './chunks/workspace-studio-FNWTMIC7.js',
  './home-server.svg',
  './site-icons.svg',
  // END GENERATED CHUNKS
  './fav.png',
  './manifest.webmanifest',
  './assets/third-party.txt',
  './assets/legal.css',
  './privacy/',
  './privacy/index.html',
  './terms/',
  './terms/index.html',
];

const artwork=APP_SHELL.filter(path=>Object.hasOwn(VISUAL_DIGESTS,path));
const visualURLs=new Set(artwork.map(path=>new URL(path,self.location.href).href));
const shellURLs = new Set(APP_SHELL.map(path=>new URL(path,self.location.href).href));
const shellPages = new Map(APP_SHELL.filter(path=>/(?:\/|\.html)$/.test(path))
  .map(path=>[new URL(path,self.location.href).pathname,path]));
const CACHEABLE_DESTINATIONS = new Set([
  'font',
  'image',
  'script',
  'style',
]);

self.addEventListener('message', event => {
  if (event.data?.type === 'dashboard-version') {
    event.source?.postMessage({type:'dashboard-version',version:APP_CACHE_VERSION});
  }
});

// An edge can briefly serve the previous HTML or bundle alongside a new
// worker. Validate only at install time. Warm starts remain cache-only.
async function matchesRelease(path, response) {
  if (!response.ok || !response.url || new URL(response.url).origin!==self.location.origin) return false;
  const type=response.headers.get('Content-Type')||'';
  if (path==='./') {
    const html=await response.clone().text();
    return html.includes('<meta name="dashboard-version" content="'+APP_CACHE_VERSION+'">');
  }
  if (/\.js(?:\?|$)/.test(path) && !/(?:java|ecma)script/i.test(type)) return false;
  if (/\.css(?:\?|$)/.test(path) && !/text\/css/i.test(type)) return false;
  const digest=VISUAL_DIGESTS[path] || path.match(/\?v=\d+-([a-f0-9]{12})$/)?.[1];
  if (!digest) return true;
  const bytes=await response.clone().arrayBuffer();
  const hash=new Uint8Array(await crypto.subtle.digest('SHA-256',bytes));
  return Array.from(hash.slice(0,6),n=>n.toString(16).padStart(2,'0')).join('')===digest;
}

async function fetchReleaseFile(path) {
  const url=new URL(path,self.location.href);
  for (const delay of [0,450,1600,4000]) {
    if (delay) {
      await new Promise(resolve=>setTimeout(resolve,delay));
      url.searchParams.set('dx-retry',APP_CACHE_VERSION+'-'+delay);
    }
    try {
      const response=await fetch(url,{cache:'reload',priority:VISUAL_DIGESTS[path]?'low':'auto'});
      if (await matchesRelease(path,response)) return response;
      response.body?.cancel().catch(()=>{});
    } catch { /* Retry only the unavailable file. */ }
  }
  throw Error('Dashboard update is incomplete: '+path);
}

// Visual files have stable URLs. During a rolling deployment an edge can
// return yesterday's icon with a successful status. Validate each candidate
// before using it, including shared files from a previous offline install.
async function cacheArtwork() {
  const previous=(await caches.keys()).filter(key=>key.startsWith(cachePrefix+'art-') && key!==VISUAL_CACHE).at(-1);
  const art=await caches.open(VISUAL_CACHE);
  const prior=previous && await caches.open(previous);
  const entries=await Promise.allSettled(artwork.map(async path=>{
    const current=await art.match(path);
    if (current && await matchesRelease(path,current)) return;
    const saved=prior && await prior.match(path);
    if (saved && await matchesRelease(path,saved)) return art.put(path,saved);
    // Unused gallery photographs should never slow the first visit.
    if (!current && !saved && path.startsWith('./assets/scene-')) return;
    await art.put(path,await fetchReleaseFile(path));
  }));
  const failed=entries.find(result=>result.status==='rejected');
  if (failed) throw failed.reason;
}

async function cacheRelease() {
  const app=await caches.open(APP_CACHE);
  const paths=APP_SHELL.filter(path=>path!=='./index.html' && !artwork.includes(path));
  // Consume each response as soon as it arrives. Holding every stream open
  // until the last one arrives can exhaust the browser's HTTP/1 connections.
  const writes=paths.map(async path=>{
    const response=await fetchReleaseFile(path);
    if (path==='./') {
      // Some hosts redirect index.html. Both names use the same document.
      await Promise.all([app.put('./index.html',response.clone()),app.put(path,response)]);
    } else await app.put(path,response);
  });
  const results=await Promise.allSettled([...writes,cacheArtwork()]);
  const failure=results.find(result=>result.status==='rejected');
  if (failure) {
    await caches.delete(APP_CACHE);
    throw failure.reason;
  }
}

self.addEventListener('install', event => {
  event.waitUntil((async()=>{
    await cacheRelease();
    await self.skipWaiting();
  })());
});

// A tab with an unsent draft can be running the previous bundle when this
// worker takes control. Retain one older release for its hashed lazy imports.
// Other paths and unversioned assets always use the current release.
const olderShell = key => key.startsWith(cachePrefix) && key.endsWith('-shell') && key !== APP_CACHE;
self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    const previous = keys.filter(olderShell).at(-1);
    const keep = new Set([APP_CACHE,RUNTIME_CACHE,VISUAL_CACHE,previous]);
    await Promise.all(keys.filter(key=>(key.startsWith(cachePrefix) && !keep.has(key))
      || (sitePath==='/' && /^dashboard-pro-v\d+-(shell|runtime)$/.test(key)))
      .map(key=>caches.delete(key)));
    await self.clients.claim();
  })());
});

const loadEarlierChunk = async request => {
  const earlier = (await caches.keys()).filter(olderShell).at(-1);
  if (earlier) {
    const response = await caches.match(request,{cacheName:earlier});
    if (response) return response;
  }
  return fetch(request);
};

const trimCache = async (cacheName, maximumEntries) => {
  const cache = await caches.open(cacheName);
  const keys = await cache.keys();
  await Promise.all(keys.slice(0, Math.max(0, keys.length - maximumEntries)).map((key) => cache.delete(key)));
};

const staleWhileRevalidate = async (request, event) => {
  const cache = await caches.open(RUNTIME_CACHE);
  const cached = await cache.match(request);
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
      const shellPath = shellPages.get(path);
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
    const shellPath = shellPages.get(path);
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

  // Private JSON and poster images always require a fresh server session.
  if (url.origin===self.location.origin && (url.pathname.startsWith(sitePath+'api/') || url.pathname===sitePath+'healthz')) return;
  if (request.mode === 'navigate') {
    // Only known shell routes can use cached HTML; unknown URLs go to the server.
    const isShellPage = shellPages.has(url.pathname);
    if (isShellPage && url.origin === self.location.origin) event.respondWith(shellCacheFirst(request));
    return;
  }

  if (visualURLs.has(url.href)) {
    event.respondWith(caches.match(request,{cacheName:VISUAL_CACHE})
      .then(hit=>hit||networkFirst(request,VISUAL_CACHE)));
    return;
  }
  if (shellURLs.has(url.href)) {
    event.respondWith(shellCacheFirst(request));
    return;
  }
  if (request.destination==='script' && url.origin===self.location.origin &&
      url.pathname.startsWith(sitePath+'chunks/') && /\/[\w-]+-[A-Z0-9]{8}\.js$/.test(url.pathname)) {
    event.respondWith(loadEarlierChunk(request));
    return;
  }

  // Never cache sign-in scripts, search queries, profile photos or API results.
  // Keep the runtime cache limited to known visual assets and local resources.
  if (url.origin !== self.location.origin && !(request.destination === 'image'
    && (url.hostname === 'images.unsplash.com' || url.hostname === 'www.google.com' && url.pathname === '/s2/favicons'))) return;
  if (CACHEABLE_DESTINATIONS.has(request.destination)) {
    event.respondWith(['image', 'font'].includes(request.destination)
      ? visualCacheFirst(request, event)
      : staleWhileRevalidate(request, event));
  }
});
