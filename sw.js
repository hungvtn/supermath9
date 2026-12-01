const CACHE_NAME = 'supermath-v2026-fig2';
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', (event) => {
    if (event.request.url.includes('/api/')) return;
    event.respondWith(
        fetch(event.request).catch(() => caches.match(event.request))
    );
});
