// Page: network first, so updates arrive. Hashed files: cache first, so a repeat visit works with no signal.
const CACHE = 'rojgar-setu-2';
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil(
  caches.keys().then((k) => Promise.all(k.filter((x) => x !== CACHE).map((x) => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('fetch', (e) => {
  const { request } = e;
  if (request.method !== 'GET' || new URL(request.url).origin !== location.origin) return;
  const store = (res) => { if (res.ok) { const copy = res.clone(); e.waitUntil(caches.open(CACHE).then((c) => c.put(request, copy))); } return res; };
  e.respondWith(request.mode === 'navigate'
    ? fetch(request).then(store).catch(() => caches.match(request, { ignoreSearch: true }))
    : caches.match(request).then((hit) => hit || fetch(request).then(store)));
});
