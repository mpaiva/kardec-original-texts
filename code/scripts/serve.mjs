// A small server to try the app: node scripts/serve.mjs [port]
import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url';
const root = fileURLToPath(new URL('../www/', import.meta.url)), port = Number(process.argv[2] || 8080);
const TYPES = { html: 'text/html', js: 'text/javascript', css: 'text/css', json: 'application/json', webmanifest: 'application/manifest+json', webp: 'image/webp', png: 'image/png', svg: 'image/svg+xml', woff2: 'font/woff2', txt: 'text/plain' };
http.createServer((q, r) => {
  const f = path.join(root, path.normalize(decodeURIComponent(new URL(q.url, 'http://x').pathname)).replace(/\/$/, '/index.html'));
  if (!f.startsWith(root)) { r.writeHead(403); return r.end(); }
  fs.readFile(f, (e, b) => { if (e) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'content-type': (TYPES[f.split('.').pop()] || 'application/octet-stream') + '; charset=utf-8', 'cache-control': 'no-cache' }); r.end(b); });
}).listen(port, () => console.log('http://localhost:' + port));
