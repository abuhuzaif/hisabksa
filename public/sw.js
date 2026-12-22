// Destination: public/sw.js
// Hisaab KSA service worker — lets the installed app open fast and work offline.
//  • Pages: network first (always fresh when online), saved copy when offline.
//  • Build files (/_next/static), icons, banners: cache first (they never change once deployed).
//  • Guide feed (/api/guide/*): fresh when possible, saved copy when offline.
// Bump VERSION to clear old caches after a big change.
const VERSION = 'v2';
const PAGES = `hisaab-pages-${VERSION}`;
const ASSETS = `hisaab-assets-${VERSION}`;

// Saved on install so the app works offline right after installing.
const PRECACHE = ['/en', '/ar', '/ur', '/en/guide', '/ar/guide', '/ur/guide', '/manifest.webmanifest', '/splash.webp'];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(PAGES).then((cache) =>
      Promise.all(PRECACHE.map((url) => cache.add(url).catch(() => undefined))),
    ),
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== PAGES && k !== ASSETS).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});

function isStaticAsset(url) {
  return (
    url.pathname.startsWith('/_next/static/') ||
    url.pathname.startsWith('/icons/') ||
    /\.(?:webp|png|jpg|jpeg|svg|woff2?)$/.test(url.pathname)
  );
}

async function networkFirst(request) {
  const cache = await caches.open(PAGES);
  try {
    const response = await fetch(request);
    if (response.ok && response.type === 'basic') cache.put(request, response.clone());
    return response;
  } catch {
    const saved = await cache.match(request, { ignoreSearch: true });
    if (saved) return saved;
    if (request.mode === 'navigate') {
      // Offline and this page was never opened: show the guide / calculator in the same language.
      const path = new URL(request.url).pathname;
      const lang = (path.match(/^\/(en|ar|ur)(\/|$)/) || [])[1] || 'en';
      const order = path.includes('/guide') ? [`/${lang}/guide`, `/${lang}`] : [`/${lang}`, `/${lang}/guide`];
      for (const url of [...order, ...PRECACHE]) {
        const fallback = await cache.match(url);
        if (fallback) return fallback;
      }
    }
    return new Response('Offline', { status: 503, headers: { 'Content-Type': 'text/plain' } });
  }
}

async function cacheFirst(request) {
  const cache = await caches.open(ASSETS);
  const saved = await cache.match(request);
  if (saved) return saved;
  const response = await fetch(request);
  if (response.ok) cache.put(request, response.clone());
  return response;
}

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return; // never touch form posts / Firestore writes
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return; // Google Fonts, Firebase etc. go straight to the network

  if (isStaticAsset(url)) {
    event.respondWith(cacheFirst(request));
  } else if (request.mode === 'navigate' || url.pathname.startsWith('/api/guide/')) {
    event.respondWith(networkFirst(request));
  }
});
