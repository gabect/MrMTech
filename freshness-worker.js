// Fetch published files from the network on every visit.
self.addEventListener('install', event => event.waitUntil(self.skipWaiting()));
self.addEventListener('activate', event => event.waitUntil(self.clients.claim()));

self.addEventListener('fetch', event => {
  const request = event.request;
  const url = new URL(request.url);
  if (request.method !== 'GET' || url.origin !== self.location.origin) return;
  if (request.mode !== 'navigate' && request.destination !== 'image') return;

  url.searchParams.set('_fresh', crypto.randomUUID());
  event.respondWith(fetch(url, {
    cache: 'no-store',
    credentials: 'same-origin',
    headers: request.headers
  }));
});
