// Writes site/sw.js, the part that makes the website work without internet. Run it last, because it lists the finished files.
// Usage: node scripts/build-offline.mjs <site folder>
import fs from 'node:fs'; import path from 'node:path'; import { createHash } from 'node:crypto';
const site = process.argv[2], files = {}, start = [];
// The languages of the menus that also have translations. A new one in site/words.js is included by itself.
const words = fs.readFileSync(path.join(site, 'words.js'), 'utf8'), langs = fs.readdirSync(path.join(site, 'api/v1')).filter(l => words.includes('\n' + l + ':{'));
if (!langs.length) throw new Error('no language of site/words.js was found in the API');
for (const f of fs.readdirSync(site, { recursive: true }).map(f => f.split(path.sep).join('/')).sort()) {
  if (!fs.statSync(path.join(site, f)).isFile() || f === 'sw.js' || f.startsWith('code/') || /LICENSE|share\.png$/.test(f)) continue; // code/ is an app of its own, with its own sw.js
  const api = f.startsWith('api/v1/'); if (api && !langs.some(l => f.startsWith('api/v1/' + l + '/'))) continue; // the rest of the API is for other apps
  const name = f.replace(/(^|\/)index\.html$/, '$1');
  files[name] = createHash('sha256').update(fs.readFileSync(path.join(site, f))).digest('hex').slice(0, 16); if (!api) start.push(name);
}
const out = fs.readFileSync(new URL('sw.js', import.meta.url), 'utf8').replace('const FILES = {}, START = [];', () => 'const FILES = ' + JSON.stringify(files) + ', START = ' + JSON.stringify(start) + ';');
if (!out.includes('"app.js"')) throw new Error('sw.js was not filled in');
fs.writeFileSync(path.join(site, 'sw.js'), out);
console.log(start.length + ' files saved at the first visit, ' + Object.keys(files).length + ' in all');
