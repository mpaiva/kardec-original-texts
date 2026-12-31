// Turns the Markdown chapters of the plugin into small JSON files for the website.
// Usage: node scripts/build-data.mjs <references folder> <output folder> [--write-ids]
// passage-ids.json fixes the id of every passage and how many paragraphs it has, so that ids
// never move when a word is corrected. The build stops if the texts and that file disagree.
import fs from 'node:fs'; import path from 'node:path';
const [,, src, out, flag] = process.argv;
const idFile = new URL('../passage-ids.json', import.meta.url), writeIds = flag === '--write-ids';
const fixed = writeIds ? {} : JSON.parse(fs.readFileSync(idFile, 'utf8')), found = {};
const books = [
  ['spirits','le-livre-des-esprits'],['mediums','le-livre-des-mediums'],['gospel','l-evangile-selon-le-spiritisme'],
  ['heaven','le-ciel-et-l-enfer'],['genesis','la-genese'],['what-is','qu-est-ce-que-le-spiritisme']];
const toc = []; let problems = 0;
for (const [id, dir] of books) {
  const rows = [];
  for (const f of fs.readdirSync(path.join(src, dir)).filter(f => f.endsWith('.md')).sort()) {
    const raw = fs.readFileSync(path.join(src, dir, f), 'utf8');
    const cut = raw.indexOf('\n---\n'), head = raw.slice(0, cut), body = raw.slice(cut + 5).trim();
    const title = head.match(/^\*\*(.+)\*\*$/m)[1];
    const field = k => head.match(new RegExp('^- ' + k + ' : (.+)$', 'm'))?.[1] || '';
    const range = field('Numéros').match(/^(\d+)(?: à (\d+))?/);
    const lo = range ? +range[1] : null, hi = range ? +(range[2] || range[1]) : null;
    const ch = id + '-' + f.replace(/\.md$/, '').replace(/^\d\d-/, '');
    let last = null, cur = null, heading = '', para = 0; const items = [];
    // Where each unnumbered passage starts, from passage-ids.json: paragraph position -> name, such as p3.
    const starts = new Map(); let at = 0;
    for (const w of (fixed[ch] || '').split(' ').filter(Boolean)) { const [name, size] = w.split(':'); starts.set(at, name); at += +size; }
    let k = 0;
    const start = n => { cur = { id: ch + '-' + (n ? 'n' + n : writeIds ? 'p' + ++k : starts.get(para) || 'unknown' + ++k), c: ch, n: n || 0, h: heading, t: [] }; items.push(cur); };
    for (const b of body.split(/\n\s*\n/).map(s => s.trim()).filter(Boolean)) {
      const h = b.match(/^#+ (.+)$/);
      if (h) { 
        heading = h[1].replace(/\*/g, ''); cur = null;
        // A few items carry their number in the heading.
        const hn = +heading.match(/^(\d+)\. /)?.[1];
        if (hn && last !== null && hn === last + 1 && hn <= hi) { last = hn; start(hn); }
        continue; }
      // Le Ciel et l'Enfer numbers its items 1°, 2°. The other books use 1., 2.
      const m = lo !== null && b.match(id === 'heaven' ? /^(\d+)(?:°|\.) / : /^(\d+)\. /);
      if (m) { const n = +m[1];
        if ((last === null && n === lo) || (last !== null && n <= hi && (n === last + 1 || (n === 1012 && last === 1010)))) { last = n; start(n); } }
      // Text with no number is grouped into readable pieces.
      if (!cur || (!cur.n && (writeIds ? cur.t.join('').length > 900 && !b.startsWith('>') : para && starts.get(para)?.startsWith('p')))) start(0);
      cur.t.push(b); para++;
    }
    if (last !== hi) { problems++; console.log('NUMBERS', ch, 'expected', hi, 'got', last); }
    // Every word of the chapter must survive the split.
    const flat = s => s.replace(/^#+ .+$/gm, '').replace(/\s+/g, '');
    if (flat(items.map(i => i.t.join('\n\n')).join('\n\n')) !== flat(body)) { problems++; console.log('TEXT CHANGED', ch); }
    found[ch] = items.map(i => i.id.slice(ch.length + 1) + ':' + i.t.length).join(' ');
    if (!writeIds && found[ch] !== fixed[ch]) { problems++; console.log('PASSAGE IDS', ch, 'do not match website/passage-ids.json\n  file: ' + fixed[ch] + '\n  text: ' + found[ch]); }
    rows.push(...items);
    toc.push({ id: ch, b: id, t: title, e: field('Édition'), pp: field('Pages'), lo, hi });
  }
  if (new Set(rows.map(r => r.id)).size !== rows.length) { problems++; console.log('DUPLICATE ID', id); }
  fs.writeFileSync(path.join(out, id + '.json'), '[\n' + rows.map(r => JSON.stringify(r)).join(',\n') + '\n]\n');
  console.log(id, rows.length, 'passages');
}
fs.writeFileSync(path.join(out, 'toc.json'), '[\n' + toc.map(r => JSON.stringify(r)).join(',\n') + '\n]\n');
for (const ch of Object.keys(fixed)) if (!found[ch]) { problems++; console.log('PASSAGE IDS', ch, 'is in passage-ids.json but has no text'); }
if (writeIds) fs.writeFileSync(idFile, JSON.stringify(found, null, 1) + '\n');
console.log(toc.length, 'chapters,', problems, 'problems'); process.exit(problems ? 1 : 0);
