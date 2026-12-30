const APP_CACHE_VERSION = 'dashboard-x-v60-9b23579c0487';
// Two installs under different subdirectories must not evict each other.
const sitePath = new URL('./', self.location.href).pathname;
const cachePrefix = sitePath === '/' ? 'dashboard-x-v' : 'dashboard-x-scope-' + encodeURIComponent(sitePath) + '-v';
const revision = cachePrefix + APP_CACHE_VERSION.slice('dashboard-x-v'.length);
const APP_CACHE = revision + '-shell';
const RUNTIME_CACHE = revision + '-runtime';
// Standalone artwork is identical across most code releases. The build
// fingerprints the files, so they can survive updates without going stale.
const VISUAL_CACHE = cachePrefix+'art-6a8977abd114';

const APP_SHELL = [
  './',
  './index.html',
  './style.min.css?v=60-6b90f8cff1ac',
  './script.min.js?v=60-f641f47b7afb',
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
  './assets/home-server.svg',
  './assets/instagram-icon.svg',
  './assets/instagram.svg',
  './assets/linkedin-icon.svg',
  './assets/microsoft-onedrive.svg',
  './assets/microsoft-teams.svg',
  './assets/netflix-icon.svg',
  './assets/netflix.svg',
  './assets/notion-icon.svg',
  './assets/notion.svg',
  './assets/openai-icon.svg',
  './assets/pinterest.svg',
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
  './assets/site-icons.svg',
  './assets/slack-icon.svg',
  './assets/slack.svg',
  './assets/spotify-icon.svg',
  './assets/spotify.svg',
  './assets/steam.svg',
  './assets/telegram.svg',
  './assets/tiktok-icon.svg',
  './assets/tiktok.svg',
  './assets/twitch.svg',
  './assets/whatsapp-icon.svg',
  './assets/whatsapp.svg',
  './assets/youtube-icon.svg',
  './assets/youtube.svg',
  './assets/zimaos.png',
  './chunks/ai-EHTSE4LM.js',
  './chunks/chunk-FDH5NPPL.js',
  './chunks/chunk-HRQKQEEL.js',
  './chunks/chunk-T6QGWFH3.js',
  './chunks/chunk-WR5ZIXAR.js',
  './chunks/cloud-DC7DP7IJ.js',
  './chunks/common-MIDZGY7R.js',
  './chunks/server-access-BSOYNJ5P.js',
  './chunks/settings-6ZKS6VVN.js',
  './chunks/site-directory-FTL64UBT.js',
  './chunks/tools-7O4P4T4Q.js',
  './chunks/widget-settings-CVPRE4DK.js',
  './chunks/workspace-studio-C3M5O42W.js',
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

const artwork=APP_SHELL.filter(path=>/^\.\/assets\/.*\.(?:svg|webp|png|woff2)$/.test(path));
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
  if (!response.ok || new URL(response.url).origin!==self.location.origin) return false;
  const type=response.headers.get('Content-Type')||'';
  if (path==='./') {
    const html=await response.clone().text();
    return html.includes('<meta name="dashboard-version" content="'+APP_CACHE_VERSION+'">');
  }
  if (/\.js(?:\?|$)/.test(path) && !/(?:java|ecma)script/i.test(type)) return false;
  if (/\.css(?:\?|$)/.test(path) && !/text\/css/i.test(type)) return false;
  const digest=path.match(/\?v=\d+-([a-f0-9]{12})$/)?.[1];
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
      const response=await fetch(url,{cache:'reload'});
      if (await matchesRelease(path,response)) return response;
      response.body?.cancel().catch(()=>{});
    } catch { /* Retry only the unavailable file. */ }
  }
  throw Error('Dashboard update is incomplete: '+path);
}

async function cacheRelease(art, required) {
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
  const loadArt=art.addAll(required.map(path=>new Request(new URL(path,self.location.href),{
    cache:'reload',priority:'low'
  })));
  const results=await Promise.allSettled([...writes,loadArt]);
  const failure=results.find(result=>result.status==='rejected');
  if (failure) {
    await caches.delete(APP_CACHE);
    throw failure.reason;
  }
}

self.addEventListener('install', event => {
  event.waitUntil((async()=>{
    const art=await caches.open(VISUAL_CACHE);
    const installed=new Set((await art.keys()).map(request=>request.url));
    // Extra scenery is downloaded and retained only when viewed. The base
    // themes, icons and font are always available for an offline start.
    const required=artwork.filter(path=>!path.startsWith('./assets/scene-') &&
      !installed.has(new URL(path,self.location.href).href));
    await cacheRelease(art,required);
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
