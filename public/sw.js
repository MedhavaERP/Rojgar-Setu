// Page: network first, so updates arrive. Hashed files: cache first, so a repeat visit works with no signal.
const CACHE = 'rojgar-setu-5';
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil(
  caches.keys().then((k) => Promise.all(k.filter((x) => x !== CACHE).map((x) => caches.delete(x)))).then(() => self.clients.claim())));

// The page lists what it uses now: keep those files, drop script and style files of older versions.
self.addEventListener('message', (e) => {
  if (!Array.isArray(e.data?.keep)) return;
  const keep = e.data.keep.filter((u) => new URL(u).origin === location.origin);
  e.waitUntil(caches.open(CACHE).then(async (c) => {
    for (const r of await c.keys()) if (/\/assets\/index-/.test(r.url) && !keep.includes(r.url)) await c.delete(r);
    await Promise.all(keep.map(async (u) => { if (!(await c.match(u, { ignoreVary: true }))) await c.add(u).catch(() => {}); }));
  }));
});

self.addEventListener('fetch', (e) => {
  const { request } = e;
  if (request.method !== 'GET' || new URL(request.url).origin !== location.origin) return;
  const store = (res) => { if (res.ok) { const copy = res.clone(); e.waitUntil(caches.open(CACHE).then((c) => c.put(request, copy))); } return res; };
  e.respondWith(request.mode === 'navigate'
    ? fetch(request).then(store).catch(async () => (await caches.match(request, { ignoreSearch: true, ignoreVary: true })) || (await caches.match('./', { ignoreVary: true })) || Response.error())
    : caches.match(request, { ignoreVary: true }).then((hit) => hit || fetch(request).then(store)));
});
