/* Kakeibo Service Worker — v6.0
   KEY DESIGN: localStorage data is NEVER touched by the SW.
   Only the app shell (HTML/fonts) is cached. Bumping CACHE_NAME
   forces all old caches to be deleted and the new app to load.
*/
const CACHE_NAME = 'kakeibo-shell-v6';
const SHELL = ['./index.html'];

// ── Install: cache new shell immediately ──
self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => cache.addAll(SHELL)).catch(() => {})
  );
  // Take control immediately — don't wait for old SW to die
  self.skipWaiting();
});

// ── Activate: delete ALL old caches (not data — data is in localStorage) ──
self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(
        keys
          .filter(k => k !== CACHE_NAME)   // delete every old shell cache
          .map(k => caches.delete(k))
      )
    ).then(() => self.clients.claim())      // take control of all open tabs
  );
});

// ── Fetch: network-first for HTML (ensures latest app always loads),
//           cache-first for fonts/static assets ──
self.addEventListener('fetch', event => {
  const url = new URL(event.request.url);

  // Always fetch the main HTML fresh from network (with cache fallback)
  if (event.request.mode === 'navigate' || url.pathname.endsWith('.html')) {
    event.respondWith(
      fetch(event.request)
        .then(response => {
          // Store fresh copy
          const clone = response.clone();
          caches.open(CACHE_NAME).then(cache => cache.put(event.request, clone));
          return response;
        })
        .catch(() => caches.match('./index.html'))
    );
    return;
  }

  // Fonts and other static assets: cache-first
  event.respondWith(
    caches.match(event.request).then(cached => {
      if (cached) return cached;
      return fetch(event.request).then(response => {
        if (response && response.status === 200) {
          caches.open(CACHE_NAME).then(c => c.put(event.request, response.clone()));
        }
        return response;
      }).catch(() => cached);
    })
  );
});

// ── Message: allow app to trigger skipWaiting ──
self.addEventListener('message', event => {
  if (event.data && event.data.type === 'SKIP_WAITING') {
    self.skipWaiting();
  }
});
