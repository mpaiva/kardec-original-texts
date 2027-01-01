// Makes the public API as plain JSON files, from the website data and the translations. No server is needed.
// Usage: node scripts/build-api.mjs <site folder> <translations folder>
import fs from 'node:fs'; import path from 'node:path'; import vm from 'node:vm'; import { createHash } from 'node:crypto';
const [,, site, trans] = process.argv, api = path.join(site, 'api'), out = path.join(api, 'v1');
const json = f => JSON.parse(fs.readFileSync(f, 'utf8')), read = f => json(path.join(site, 'data', f));
const { BOOKS, TITLES } = vm.runInNewContext(['words.js', 'titles.js'].map(f => fs.readFileSync(path.join(site, f), 'utf8')).join('\n') + ';({ BOOKS, TITLES })');
const write = (f, v) => { const p = path.join(out, f); fs.mkdirSync(path.dirname(p), { recursive: true }); fs.writeFileSync(p, JSON.stringify(v, null, 1) + '\n'); };
// Changes when the French text of a passage changes. A translation remembers the one it was made from.
const fingerprint = text => createHash('sha256').update(text).digest('hex').slice(0, 16);
const problems = [], bad = (where, what) => problems.push(where + ': ' + what);
const STATUS = ['machine', 'checked', 'reviewed'], LICENCE = 'CC BY-SA 4.0', LICENCE_URL = 'https://creativecommons.org/licenses/by-sa/4.0/';
fs.rmSync(api, { recursive: true, force: true });
fs.cpSync(new URL('../api', import.meta.url), api, { recursive: true });

// The marks that a translation must keep: item number, dash of a second question, note sign, summary, table, note references.
const marks = p => [p.match(/^\d+(?:\.|°) /)?.[0], p.startsWith('— '), p.startsWith('> '), /^\*[^*]+\*$/.test(p), p.startsWith('|') && p.split('\n').map(l => l.split('|').length).join(), (p.match(/\(\d+\)/g) || []).join()].join(' ; ');

const toc = read('toc.json'), rowsOf = new Map(), languages = json(path.join(trans, 'languages.json')); let passages = 0;
for (const b of BOOKS) for (const r of read(b.id + '.json')) { if (!rowsOf.has(r.c)) rowsOf.set(r.c, []); rowsOf.get(r.c).push(r); }

// Reads and checks every translated chapter: <translations folder>/<language>/<chapter>.json
const done = {};
for (const { code } of languages) {
  done[code] = new Map(); const dir = path.join(trans, code);
  for (const f of fs.existsSync(dir) ? fs.readdirSync(dir).filter(f => f.endsWith('.json')).sort() : []) {
    const at = code + '/' + f, t = json(path.join(dir, f)), rows = rowsOf.get(t.chapter);
    if (!rows || f !== t.chapter + '.json' || t.language !== code) { bad(at, 'the chapter or language does not match the file name'); continue; }
    for (const k of ['title', 'translator', 'date']) if (!t[k]) bad(at, 'has no ' + k);
    const name = r => r.id.slice(t.chapter.length + 1), names = new Set(rows.map(name));
    for (const n of Object.keys(t.passages)) if (!names.has(n)) bad(at, n + ' is not a passage of this chapter');
    const list = rows.map(r => {
      const p = t.passages[name(r)], info = { id: r.id, number: r.n || null, section: r.h ? t.sections?.[r.h] || null : null };
      if (!p) return { ...info, status: 'missing', text: null };
      const where = at + ' ' + name(r), outdated = p.source !== fingerprint(r.t.join('\n\n'));
      if (r.h && !info.section) bad(where, 'the heading "' + r.h + '" is not translated');
      if (!STATUS.includes(p.status)) bad(where, 'the status must be one of ' + STATUS.join(', '));
      if (p.status === 'reviewed' && !p.reviewed_by) bad(where, 'a reviewed passage needs reviewed_by, a name or "anonymous"');
      if (!Array.isArray(p.text) || p.text.some(x => typeof x !== 'string' || !x.trim() || x.includes('\n\n'))) bad(where, 'the text must be a list of paragraphs, none of them empty');
      else if (outdated) console.log('OUT OF DATE', where);
      else if (p.text.length !== r.t.length) bad(where, `has ${p.text.length} paragraphs, the French has ${r.t.length}`);
      else p.text.forEach((x, i) => { if (marks(x) !== marks(r.t[i])) bad(where, `paragraph ${i + 1} does not keep the marks of the French (${marks(r.t[i])})`); });
      return { ...info, status: p.status, reviewed_by: p.reviewed_by || null, updated: p.date || t.date, outdated, source_fingerprint: p.source, text: [].concat(p.text).join('\n\n') };
    });
    done[code].set(t.chapter, { t, list });
  }
}
if (problems.length) { console.log(problems.join('\n')); process.exit(1); }

const count = lists => { const all = lists.flat(), n = s => all.filter(p => p.status === s).length; return { translated: all.length - n('missing'), machine: n('machine'), checked: n('checked'), reviewed: n('reviewed'), outdated: all.filter(p => p.outdated).length }; };
const progress = Object.fromEntries(languages.map(l => [l.code, []]));
const books = BOOKS.map(b => {
  const licence = b.id === 'spirits' ? 'CC BY-SA 4.0 (French Wikisource transcription, corrected)' : 'Public domain', edition = toc.find(c => c.b === b.id).e;
  const chapters = toc.filter(c => c.b === b.id).map(c => {
    const info = { id: c.id, title: { fr: c.t, ...TITLES[c.id] }, first_number: c.lo, last_number: c.hi, url: `chapters/${c.id}.json` };
    const list = rowsOf.get(c.id).map(r => ({ id: r.id, number: r.n || null, section: r.h || null, text: r.t.join('\n\n'), fingerprint: fingerprint(r.t.join('\n\n')) })); passages += list.length;
    write(info.url, { ...info, url: undefined, book: b.id, edition: c.e, pages: c.pp, language: 'fr', licence, translations: languages.filter(l => done[l.code].has(c.id)).map(l => ({ language: l.code, url: `${l.code}/chapters/${c.id}.json` })), passages: list }); return info; });
  const info = { id: b.id, title: { fr: b.fr, en: b.en, pt: b.pt, es: b.es, fil: b.fil }, author: 'Allan Kardec', year: b.y, edition, language: 'fr', licence };
  write(`books/${b.id}.json`, { ...info, chapters });
  for (const { code } of languages) {
    const lists = [], rows = chapters.map(c => {
      const d = done[code].get(c.id), total = rowsOf.get(c.id).length; if (d) lists.push(d.list);
      const row = { id: c.id, title: d?.t.title || TITLES[c.id][code] || null, first_number: c.first_number, last_number: c.last_number, passages: total, ...count(d ? [d.list] : []), url: d ? `${code}/chapters/${c.id}.json` : null, french_url: c.url };
      if (d) write(row.url, { id: c.id, book: b.id, title: d.t.title, first_number: c.first_number, last_number: c.last_number, language: code, translator: d.t.translator, licence: LICENCE, licence_url: LICENCE_URL, source: { language: 'fr', title: c.title.fr, edition, url: c.url }, passages: d.list });
      return row; });
    const sum = { id: b.id, title: b[code] || null, passages: rows.reduce((n, c) => n + c.passages, 0), ...count(lists), url: `${code}/books/${b.id}.json` };
    write(sum.url, { ...sum, url: undefined, french_title: b.fr, author: 'Allan Kardec', year: b.y, language: code, licence: LICENCE, licence_url: LICENCE_URL, source: { language: 'fr', edition, url: `books/${b.id}.json` }, chapters: rows });
    progress[code].push(sum);
  }
  return { ...info, url: `books/${b.id}.json` };
});
write('books.json', { version: 1, note: 'Book text is the original French. Chapter titles in en, pt, es and fil are translations made for this project.', languages_url: 'languages.json', books });
write('languages.json', { version: 1, note: 'machine: translated by AI. checked: also compared with the French, and a person found few errors in a sample. reviewed: a person fluent in both languages read this exact passage.',
  languages: [{ code: 'fr', name: 'Français', original: true, url: 'books.json' }, ...languages.map(l => ({ ...l, original: false, available: progress[l.code].some(b => b.translated), books: progress[l.code] }))] });
console.log(books.length, 'books,', toc.length, 'chapters,', passages, 'passages');
for (const l of languages) console.log(l.code, progress[l.code].reduce((n, b) => n + b.translated, 0), 'passages translated');
