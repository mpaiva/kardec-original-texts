// Keeps the website on the device, so it opens and reads without internet.
// build-offline.mjs fills in FILES (path: hash) and START (what to save at the first visit).
const FILES = {}, START = [];
const CACHE = 'kardec', root = new URL('./', self.location).href;
const keyOf = path => root + path + '?v=' + FILES[path];
const hashOf = async bytes => [...new Uint8Array(await crypto.subtle.digest('SHA-256', bytes))].slice(0, 8).map(b => b.toString(16).padStart(2, '0')).join('');

// Saves one file, but only if it is the version this worker was built with. Files that did not change are not loaded again.
async function save(path) {
  const cache = await caches.open(CACHE), key = keyOf(path); if (await cache.match(key)) return;
  const r = await fetch(root + path, { cache: 'no-cache' }); if (!r.ok) throw new Error(path + ' ' + r.status);
  if (await hashOf(await r.clone().arrayBuffer()) !== FILES[path]) throw new Error(path + ' is another version');
  await cache.put(key, r);
}
async function saveAll(paths) { const left = [...paths]; await Promise.all(Array.from({ length: 6 }, async () => { while (left.length) await save(left.shift()); })); }

self.addEventListener('install', e => e.waitUntil(saveAll(START).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil((async () => {
  const cache = await caches.open(CACHE), keep = new Set(Object.keys(FILES).map(keyOf));
  for (const r of await cache.keys()) if (!keep.has(r.url)) await cache.delete(r);
  await self.clients.claim();
})()));
self.addEventListener('fetch', e => {
  const url = new URL(e.request.url); if (e.request.method !== 'GET' || !url.href.startsWith(root)) return;
  const path = (url.origin + url.pathname).slice(root.length).replace(/(^|\/)index\.html$/, '$1'); if (!Object.hasOwn(FILES, path)) return;
  e.respondWith(caches.open(CACHE).then(c => c.match(keyOf(path))).then(hit => hit || fetch(e.request)));
});
// The page says which language it shows, and its translations are saved too.
self.addEventListener('message', e => { const l = e.data?.save; if (typeof l === 'string') e.waitUntil(saveAll(Object.keys(FILES).filter(p => p.startsWith('api/v1/' + l + '/'))).catch(() => {})); });
