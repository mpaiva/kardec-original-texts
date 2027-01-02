// Makes www/data/<language>.json from the kardec.dev API: every numbered item of The Spirits' Book, cut into
// question, follow-up question, answer, Kardec's comment, signature, note and essay text.
// Usage: node scripts/book.mjs [folder or address of the API]   (default https://kardec.dev/api/v1)
import fs from 'node:fs'; import path from 'node:path';
const api = (process.argv[2] || 'https://kardec.dev/api/v1').replace(/\/$/, ''), out = new URL('../www/data/', import.meta.url);
const LANGS = ['en', 'pt', 'fil', 'fr'];
const get = async (p) => { if (!/^https?:/.test(api)) return JSON.parse(fs.readFileSync(path.join(api, p), 'utf8')); const r = await fetch(api + '/' + p); if (!r.ok) throw new Error(p + ' ' + r.status); return r.json(); };
// The kind of each paragraph is decided once, from the English quotation marks, and used for every language.
function kinds(text) {
  const ps = text.split('\n\n'), out = ['q']; let open = 0;
  for (const p of ps.slice(1)) {
    const s = p.trim(); let k;
    if (s.startsWith('>')) { out.push('n'); continue; }
    if (s.length < 60 && s.toUpperCase() === s && /[A-Z]/.test(s)) { out.push('s'); open = 0; continue; }
    if (s[0] === '“') open = 0;
    if ('—–'.includes(s[0])) k = s.includes('?') ? 'f' : open ? 'a' : 'k'; else k = open || s[0] === '“' ? 'a' : 'k';
    if (k !== 'f') open = Math.max(0, open + s.split('“').length - s.split('”').length);
    out.push(k);
  }
  return ps[0].includes('?') ? out : out.map((k) => 'kqa'.includes(k) ? 'e' : k);
}
const chapters = (await get('en/books/spirits.json')).chapters.filter((c) => c.first_number !== null), kind = {};
const load = async (l) => Promise.all(chapters.map((c) => get((l === 'fr' ? '' : l + '/') + 'chapters/' + c.id + '.json')));
const all = Object.fromEntries(await Promise.all(LANGS.map(async (l) => [l, await load(l)])));
for (const ch of all.en) for (const p of ch.passages) if (p.number) kind[p.number] = kinds(p.text);
for (const l of LANGS) {
  const t = all[l].map((c) => typeof c.title === 'string' ? c.title : c.title.fr.replace(/^.*Chapitre (premier|[IVX]+)\. ([IVX]+\. )?/, '')), q = {};
  for (const ch of all[l]) for (const p of ch.passages) if (p.number) {
    const ps = p.text.split('\n\n'); if (ps.length !== kind[p.number].length) console.warn(l + ' ' + p.number + ': not the same paragraphs as in English');
    ps[0] = ps[0].replace(/^\s*\d+\s*(bis)?\s*[.)]?\s*/, '');
    q[p.number] = ps.map((x, i) => [kind[p.number][i] || kind[p.number].at(-1), x.startsWith('>') ? x.replace(/^[> ]+/, '') : x]);
  }
  if (Object.keys(q).length !== 1018) throw new Error(l + ': ' + Object.keys(q).length + ' items, 1018 expected');
  fs.mkdirSync(out, { recursive: true }); fs.writeFileSync(new URL(l + '.json', out), JSON.stringify({ t, q })); console.log(l, Object.keys(q).length);
}
