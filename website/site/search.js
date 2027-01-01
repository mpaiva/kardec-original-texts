// Search that runs in the reader's browser. It turns everyday words in five languages into French words.
const fold = s => s.toLowerCase().replace(/œ/g, 'oe').replace(/æ/g, 'ae').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[’‘]/g, "'").replace(/[\s\u00a0\u202f]+/g, ' ');
const STOP = new Set(fold(`the a an of to in on is are was do does did what why how who when where can could we i you he she it they my our your and or but not about with for from by be have has had tell me kardec allan say says said think happens happen there this that spiritism spiritisme espiritismo
o os as um uma de do da dos das em no na nos nas que por porque como quem quando onde podemos posso pode eu nos voce ele ela e ou mas nao sobre com para ser e sao foi tem acontece diz disse meu minha isso este
el los las un una del al y es son lo se si su sus mi con puede puedo pasa cual cuales dice dijo hay
mon ma mes ton ta tes son sa ses leur notre votre me te se minha seu sua nosso nossa esta estan le la les un une des du au aux et est sont ce cet cette que qui quoi quel quelle pourquoi comment ou peut on nous vous je il elle ils dans sur pour par avec sans ne pas plus devient dit selon apres before after depois despues
ang mga sa ay at ng na kay si ni ano bakit paano sino saan nasaan kailan ba tayo ako ikaw kami kayo sila siya natin namin ninyo nila akin atin aking ating iyong may mayroon kung para tungkol ito iyon dito hindi maaari maaaring dapat lahat isang isa nang mula`).split(/\s+/));
const Search = {
  all: [], byId: new Map(), df: new Map(),
  add(rows) { for (const r of rows) { r.x = fold(r.h + ' ' + r.t.join(' ')); this.all.push(r); this.byId.set(r.id, r); } },
  terms(q) {
    const f = ' ' + fold(q).replace(/[^a-z0-9' -]/g, ' ').replace(/\s+/g, ' ') + ' ', out = new Map();
    let rest = f;
    const hits = [];
    for (const t of TOPICS) for (const w of t.q) { const k = ' ' + fold(w) + ' '; if (f.includes(k)) hits.push([k, t]); }
    hits.sort((a, b) => b[0].length - a[0].length);
    for (const [k, t] of hits) { t.f.forEach((w, i) => { const v = i ? 1 : 1.6; if ((out.get(fold(w)) || 0) < v) out.set(fold(w), v); }); rest = rest.replace(k, ' '); }
    for (const w of rest.split(/[\s']+/)) if (w.length > 2 && !STOP.has(w)) out.set(w.length > 4 ? w.replace(/s$/, '') : w, 1.6);
    return out;
  },
  count(x, w) { let n = 0, i = -1; while ((i = x.indexOf(w, i + 1)) >= 0) if (!/[a-z]/.test(x[i - 1] || ' ') && (w.length > 3 || !/[a-z]/.test(x[i + w.length] || ' '))) n++; return n; },
  idf(w) { if (!this.df.has(w)) { let n = 0; for (const r of this.all) if (this.count(r.x, w)) n++; this.df.set(w, n ? Math.log(1 + this.all.length / n) : 0); } return this.df.get(w); },
  find(terms, { book, limit = 12 } = {}) {
    const T = [...(terms instanceof Map ? terms : new Map(terms.map(w => [fold(w), 1])))].filter(([w]) => w && this.idf(w)), res = [];
    for (const r of this.all) {
      if (book && !r.id.startsWith(book + '-')) continue;
      let s = 0;
      for (const [w, v] of T) { const n = this.count(r.x, w); if (n) s += v * this.idf(w) * (n / (n + 0.6 + r.x.length / 1400)) * (r.h && this.count(fold(r.h), w) ? 1.6 : 1); }
      if (s) res.push([s, r]);
    }
    // At most two passages from one section, so that results cover several places.
    const seen = {}, out = [];
    for (const [, r] of res.sort((a, b) => b[0] - a[0])) { const k = r.c + r.h; if ((seen[k] = (seen[k] || 0) + 1) > 2) continue; out.push(r); if (out.length >= limit) break; }
    return { list: out, words: T.map(t => t[0]) };
  },
  // The part of a passage with the most search words in it.
  snippet(r, words, size = 320) {
    const s = r.t.join(' ').replace(/^\*|\*$/g, ''); if (s.length <= size) return s;
    const f = [...s].map(c => { const k = fold(c); return k.length === 1 ? k : k[0] || ' '; }).join('');
    let best = 0, top = -1;
    for (let i = 0; i < s.length; i += 80) { const w = f.slice(i, i + size), n = words.filter(k => w.includes(k)).length; if (n > top) { top = n; best = i; } }
    if (best) best = s.indexOf(' ', best) + 1;
    const end = s.lastIndexOf(' ', best + size);
    return (best ? '… ' : '') + s.slice(best, best + size >= s.length ? s.length : end) + (best + size < s.length ? ' …' : '');
  }
};
