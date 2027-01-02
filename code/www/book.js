// The book: loading it, its chapters, and finding words in it.
export const LAST = 1019, GAP = 1011; // The 1860 edition has no question 1011.
// first question, last question, part, chapter
export const CHAPTERS = [[1,16,1,1],[17,36,1,2],[37,59,1,3],[60,75,1,4],[76,131,2,1],[132,148,2,2],[149,165,2,3],[166,221,2,4],[222,222,2,5],[223,329,2,6],[330,399,2,7],[400,455,2,8],[456,557,2,9],[558,584,2,10],[585,613,2,11],[614,648,3,1],[649,673,3,2],[674,685,3,3],[686,701,3,4],[702,727,3,5],[728,765,3,6],[766,775,3,7],[776,802,3,8],[803,824,3,9],[825,872,3,10],[873,892,3,11],[893,919,3,12],[920,957,4,1],[958,1019,4,2]];
export const chapterOf = (n) => CHAPTERS.findIndex((c) => n >= c[0] && n <= c[1]);
export const linkTo = (n) => { const c = CHAPTERS[chapterOf(n)]; return 'https://kardec.dev/#spirits-livre-' + c[2] + '-chapitre-' + String(c[3]).padStart(2, '0') + '-n' + n; };

export const appLink = (n) => 'https://kardec.dev/code/#' + n;

const books = {}, loading = {}, plainBooks = {};
export const book = (l) => books[l];
export function load(l) {
  return loading[l] ||= fetch('data/' + l + '.json').then((r) => { if (!r.ok) throw new Error(l + ' ' + r.status); return r.json(); })
    .then((b) => { books[l] = b; return b; }, (e) => { delete loading[l]; throw e; });
}
export const isQuestion = (b, n) => !!b.q[n] && b.q[n][0][0] === 'q';

// Small letters without accents. Each letter stays one letter, so a place in the plain text is the same place in the real one.
export const plain = (t) => Array.from(t, (c) => { const p = c.normalize('NFD')[0].toLowerCase(); return p.length === c.length ? p : c; }).join('').replace(/[’‘]/g, "'");
// The items where a word starts with what was typed, and where in each paragraph it is (-1: not there).
export function search(l, typed) {
  const b = books[l], w = plain(typed.trim().replace(/\s+/g, ' ')); if (!b || w.length < 2) return [];
  const all = plainBooks[l] ||= Object.keys(b.q).map(Number).sort((a, c) => a - c).map((n) => [n, b.q[n].map((p) => plain(p[1]))]);
  const re = new RegExp('(^|[^\\p{L}\\p{N}])' + w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'u'), out = [];
  for (const [n, ps] of all) { const at = ps.map((p) => { const m = re.exec(p); return m ? m.index + m[1].length : -1; }); if (at.some((x) => x >= 0)) out.push({ n, at, length: w.length }); }
  return out;
}
