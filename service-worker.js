const CACHE_NAME = 'journal-v1';
const ASSETS = [
  './',
  './index.html',
  './journal.html',
  './css/style.css',
  './js/app.js',
  './js/journal.js',
  './js/sync.js'
];

self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(ASSETS))
      .catch((err) => {
        console.error('Failed to pre-cache assets:', err);
      })
  );
  self.skipWaiting();
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys
          .filter((key) => key !== CACHE_NAME)
          .map((key) => caches.delete(key))
      )
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;

  e.respondWith(
    caches.match(e.request).then((cached) => {
      if (cached) return cached;

      return fetch(e.request)
        .then((networkRes) => {
          if (!networkRes) return networkRes;

          // Only cache same-origin, successful, non-opaque responses
          try {
            const reqURL = new URL(e.request.url);
            const isSameOrigin = reqURL.origin === self.location.origin;

            if (isSameOrigin && networkRes.type === 'basic' && networkRes.ok) {
              const toCache = networkRes.clone();
              caches.open(CACHE_NAME).then((cache) => cache.put(e.request, toCache).catch(() => {}));
            }
          } catch (err) {
            // ignore caching errors
          }

          return networkRes;
        })
        .catch(() => {
          if (e.request.mode === 'navigate') {
            return caches.match('./journal.html') || caches.match('./index.html');
          }
        });
    })
  );
});