// Makes the public API as plain JSON files, from the website data. No server is needed.
// Usage: node scripts/build-api.mjs <site folder>
import fs from 'node:fs'; import path from 'node:path'; import vm from 'node:vm';
const site = process.argv[2], out = path.join(site, 'api/v1'), read = f => JSON.parse(fs.readFileSync(path.join(site, 'data', f), 'utf8'));
const { BOOKS, TITLES } = vm.runInNewContext(['words.js', 'titles.js'].map(f => fs.readFileSync(path.join(site, f), 'utf8')).join('\n') + ';({ BOOKS, TITLES })');
const write = (f, v) => { const p = path.join(out, f); fs.mkdirSync(path.dirname(p), { recursive: true }); fs.writeFileSync(p, JSON.stringify(v, null, 1) + '\n'); };
fs.rmSync(out, { recursive: true, force: true });
const toc = read('toc.json'); let passages = 0;
const books = BOOKS.map(b => {
  const rows = read(b.id + '.json'), licence = b.id === 'spirits' ? 'CC BY-SA 4.0 (French Wikisource transcription, corrected)' : 'Public domain';
  const chapters = toc.filter(c => c.b === b.id).map(c => {
    const info = { id: c.id, title: { fr: c.t, ...TITLES[c.id] }, first_number: c.lo, last_number: c.hi, url: `chapters/${c.id}.json` };
    const list = rows.filter(r => r.c === c.id).map(r => ({ id: r.id, number: r.n || null, section: r.h || null, text: r.t.join('\n\n') })); passages += list.length;
    write(info.url, { ...info, url: undefined, book: b.id, edition: c.e, pages: c.pp, language: 'fr', licence, passages: list }); return info; });
  const info = { id: b.id, title: { fr: b.fr, en: b.en, pt: b.pt, es: b.es }, author: 'Allan Kardec', year: b.y, edition: toc.find(c => c.b === b.id).e, language: 'fr', licence };
  write(`books/${b.id}.json`, { ...info, chapters }); return { ...info, url: `books/${b.id}.json` };
});
write('books.json', { version: 1, note: 'Book text is the original French. Chapter titles in en, pt and es are translations made for this project.', books });
console.log(books.length, 'books,', toc.length, 'chapters,', passages, 'passages');
