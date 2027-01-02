// Keeps the whole app and the book on the device, so it opens and reads without internet.
// scripts/offline.mjs fills in VERSION and FILES. A new version is saved in the background and used the next time the app opens.
const VERSION = '', FILES = [];
const CACHE = 'kardeccode-' + VERSION, root = new URL('./', self.location).href;
self.addEventListener('install', (e) => e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES.map((f) => new Request(root + f, { cache: 'no-cache' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', (e) => e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k.startsWith('kardeccode-') && k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', (e) => {
  const u = new URL(e.request.url); if (e.request.method !== 'GET' || !u.href.startsWith(root)) return;
  const f = (u.origin + u.pathname).slice(root.length).replace(/^index\.html$/, ''); if (!FILES.includes(f)) return;
  e.respondWith(caches.open(CACHE).then((c) => c.match(root + f)).then((hit) => hit || fetch(e.request)));
});
