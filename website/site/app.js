const $ = id => document.getElementById(id), store = { get: k => { try { return localStorage.getItem(k); } catch { return null; } }, set: (k, v) => { try { localStorage.setItem(k, v); } catch {} } };
// Builds an element. Text is always set as text, never as HTML.
const el = (tag, props = {}, ...kids) => { const e = document.createElement(tag); for (const [k, v] of Object.entries(props)) if (k === 'on') for (const [n, f] of Object.entries(v)) e.addEventListener(n, f); else if (k in e && k !== 'style') e[k] = v; else e.setAttribute(k, v); e.append(...kids.flat(Infinity).filter(x => x !== null && x !== undefined && x !== false && x !== '')); return e; };
let lang = store.get('lang') || (navigator.language || 'en').replace(/^tl\b/, 'fil').split('-')[0]; if (!UI[lang]) lang = 'en';
let toc = [], size = +store.get('size') || 1, chat = [], live = null, draft = '';
const loaded = {}, ui = () => UI[lang], book = id => BOOKS.find(b => b.id === id);
const REPO = 'https://github.com/mpaiva/kardec-original-texts';

/* Names and citations */
const chNum = c => +(c.id.match(/chapitre-(\d+)/)?.[1] || 0);
const group = c => { if (c.b === 'genesis') { const n = chNum(c); return n ? 'genesis-' + (n < 13 ? 'a' : n < 16 ? 'b' : 'c') : ''; } return c.id.match(/^.+-(?:livre|partie)-\d/)?.[0] || ''; };
const frParts = c => { const m = c.t.match(/^(?:(.*?)\. )?(Chapitre (?:premier|[IVXL]+))\. (.*)$/); if (!m) return { g: '', t: c.t }; return { g: m[1] || '', t: m[3].replace(/^[IVX]+\. /, '').replace(/^Petite conférence spirite\. /, '') }; };
const chTitle = (c, l = lang) => l === 'fr' ? frParts(c).t : TITLES[c.id][l];
const groupTitle = (c, l = lang) => { const g = group(c); return g ? (l === 'fr' ? frParts(c).g : TOGETHER[g][l]) : ''; };
const roman = n => { let s = ''; for (const [v, r] of [[10, 'X'], [9, 'IX'], [5, 'V'], [4, 'IV'], [1, 'I']]) while (n >= v) { s += r; n -= v; } return s; };
const edition = (b, l = lang) => (b.ed ? UI[l].ord[b.ed] + ' ' : '') + UI[l].ed + ', ' + b.y;
const cite = (r, l = lang) => {
  const c = toc.find(c => c.id === r.c), b = book(c.b), n = chNum(c), g = c.id.match(/(livre|partie)-(\d)/), P = { livre: { en: 'Book', pt: 'Livro', es: 'Libro', fil: 'Aklat', fr: 'Livre' }, partie: { en: 'Part', pt: 'Parte', es: 'Parte', fil: 'Bahagi', fr: 'Partie' } };
  const bits = [b.fr + ' (' + b.y + ')', g && P[g[1]][l] + ' ' + g[2], n ? UI[l].ch + ' ' + roman(n) : chTitle(c, l)];
  if (r.n) bits.push((l === 'en' ? 'no. ' : l === 'fil' ? 'blg. ' : 'nº ').replace('º', l === 'fr' ? '°' : 'º') + r.n); else if (r.h) bits.push(r.h.replace(/\.$/, '')); else if (n) bits.push(chTitle(c, l));
  return bits.filter(Boolean).join(', ');
};

/* Loading */
async function getJson(f) { const r = await fetch('data/' + f); if (!r.ok) throw new Error(f); return r.json(); }
const loadBook = id => loaded[id] ??= getJson(id + '.json').then(rows => (Search.add(rows), rows)).catch(e => { delete loaded[id]; throw e; });
const loadAll = () => Promise.all(BOOKS.map(b => loadBook(b.id)));

/* Pieces */
const cover = b => el('a', { className: 'k-cover k-cover-' + b.id, href: '#' + b.id, lang }, el('b', {}, b[lang]), el('span', {}, String(b.y)));
const askForm = (label, value = '') => { const i = el('input', { className: 'k-input', id: 'q', type: 'text', placeholder: label, ariaLabel: label, value, autocomplete: 'off', on: { input: e => draft = e.target.value } }); return el('form', { className: 'k-ask', on: { submit: e => { e.preventDefault(); if (i.value.trim()) ask(i.value.trim()); } } }, i, el('button', { className: 'k-button k-button-main' }, ui().go)); };
const crisis = q => /suicid|kill myself|end my life|want to die|me matar|quero morrer|acabar com a minha vida|matarme|quiero morir|quitarme la vida|magpakamatay|pagpapakamatay|pagpapatiwakal|magpatiwakal|ayoko nang mabuhay|gusto ko nang mamatay|me tuer|envie de mourir|en finir/i.test(q) && el('div', { className: 'k-note' }, el('p', {}, ui().crisis + ' ', el('a', { className: 'k-link', href: 'https://findahelpline.com', rel: 'noopener' }, 'findahelpline.com'), '.'));
async function copy(text, btn) { const was = btn.textContent; try { await navigator.clipboard.writeText(text); btn.textContent = ui().copied; } catch { btn.textContent = ui().nocopy; } setTimeout(() => btn.textContent = was, 2500); }

/* One block of book text: paragraph, note, table or summary */
// Says if a paragraph is a question, so that it stands out from its answer. It looks at the French, so every language gives the same result.
function isQuestion(r, i) {
  const t = r.t[i], asks = /\?\s*(\(\d+\))?$|\?[^?.]*!$/.test(t), answered = r.t[i + 1]?.startsWith('«'); if (/^[>|*«]/.test(t)) return false;
  if (r.id.startsWith('spirits-livre-') && r.n && (!i || t.startsWith('— '))) return asks || !!answered;
  if (!i && r.n && r.id.startsWith('what-is-chapitre-03')) return true; // every item of this chapter is a question
  return asks && (!!answered || !i && r.n > 0 && r.id.startsWith('what-is-chapitre-02'));
}
function block(t, n, question) {
  t = t.replace(/ ([;:?!»])/g, '\u00a0$1').replace(/« /g, '«\u00a0'); // keeps French punctuation on the same line
  if (t.startsWith('|')) { const rows = t.split('\n').filter(l => !/^\|[-| :]+\|$/.test(l)).map(l => l.replace(/^\||\|$/g, '').split('|')); return el('div', { className: 'scroll' }, el('table', {}, rows.map((r, i) => el('tr', {}, r.map(c => el(i ? 'td' : 'th', {}, c.trim())))))); }
  if (t.startsWith('>')) return el('blockquote', { className: 'k-read-note' }, t.replace(/^> ?/gm, ''));
  if (/^\*[^*]+\*$/.test(t)) return el('p', { className: 'k-read-summary' }, el('em', {}, t.slice(1, -1)));
  const m = n && t.match(/^(\d+(?:\.|°))( .*)$/s);
  return m ? el('p', question ? { className: 'k-read-question' } : {}, el('span', { className: 'k-read-num' }, m[1]), m[2]) : el('p', question ? { className: 'k-read-question' } : {}, t.replace(/\*\*/g, ''));
}
const EXPLAIN = () => `Explain this French passage by Allan Kardec in ${ui().name}, in 3 to 5 short plain sentences for a beginner. Say what the text claims, as what Kardec taught and not as proven fact. Use only this passage. If it uses outdated or offensive 19th century ideas, say so briefly and respectfully. Reply with plain text only, no em-dashes.`;
function itemView(r) {
  const out = el('div', {}), fr = el('div', { className: 'k-read' }), box = el('div', { className: 'k-passage', id: r.id }, fr);
  const units = r.t.map((t, i) => { const h = el('div', {}); fr.append(h); return Tr.attach(h, r.id + '.' + i, t, (x, t) => Marks.paint(block(x, i === 0 && r.n, isQuestion(r, i)), r.id, i, t ? lang : 'fr')); });
  const explain = el('button', { className: 'k-action', on: { click: async e => {
    const b = e.target; if (out.firstChild) return out.replaceChildren();
    b.disabled = true; const p = el('div', { className: 'k-note tr' }, ui().busy); out.replaceChildren(p);
    try { const a = await Ask.sample(EXPLAIN() + '\n\nPassage:\n' + r.t.join('\n\n'), { onText: ({ text }) => p.textContent = text }); p.textContent = a.text; p.append(el('small', { className: 'k-small' }, ui().exl)); }
    catch (x) { p.textContent = x?.code === 'rate_limited' ? ui().trlimit : ui().trfail; } b.disabled = false; } } }, ui().ex);
  const original = el('button', { className: 'k-action', on: { click: e => { const f = !units[0].french; units.forEach(u => { u.french = f; u.show(); }); e.target.textContent = f ? ui().showtr : ui().showfr; } } }, ui().showfr);
  // Copy always gives the French words, and adds the translation when there is one.
  const c = el('button', { className: 'k-action', on: { click: e => { const t = Tr.shown() ? r.t.map((_, i) => Tr.get(r.id + '.' + i)) : []; copy('« ' + r.t.join('\n\n') + ' »\n\n' + (t.length && t.every(Boolean) ? t.join('\n\n') + '\n(' + ui().trl + ')\n\n' : '') + cite(r), e.target); } } }, ui().cp);
  const mine = el('div', { className: 'mynotes' }), pick = el('button', { className: 'k-action k-action-icon', ariaLabel: ui().pickb, title: ui().pickb, on: { click: () => Marks.pick(r.id) } }, el('span', { className: 'k-icon k-icon-highlight' }));
  box.append(el('div', { className: 'k-actions' }, (Tr.active() || Tr.shown() && Ready.has(r)) && original, Ask.sample && explain, c, pick, Fav.passage(r)), mine, out); Marks.views.set(r.id, { units, list: mine, button: pick }); Marks.notes(r.id); return box;
}

/* The place where the reader stopped in each book: { book: { c: chapter, id: passage, at: time } }. It stays on this device. */
const places = () => { try { const v = JSON.parse(store.get('places')); return v && typeof v === 'object' ? v : {}; } catch { return {}; } };
let reading = null, noting = 0;
function notePlace() {
  // Looks just below the spot where a link puts its passage, so coming back does not move the place.
  if (!reading) return; const top = $('view').previousElementSibling.offsetHeight + 110, all = [...document.querySelectorAll('.k-passage')], i = all.findIndex(p => p.getBoundingClientRect().bottom > top); if (i < 0) return;
  store.set('places', JSON.stringify({ ...places(), [reading.b]: { c: reading.id, id: i ? all[i].id : reading.id, at: Date.now() } }));
}
addEventListener('scroll', () => { noting ||= setTimeout(() => { noting = 0; notePlace(); }, 200); }, { passive: true });
// The link back to that place, for one book or for the book read last.
function continueRow(bookId) {
  const [id, at] = Object.entries(places()).filter(([k]) => !bookId || k === bookId).sort((a, z) => z[1].at - a[1].at)[0] || [], c = at && toc.find(c => c.id === at.c), b = c && book(id); if (!b) return null;
  const n = at.id.match(/-n(\d+)$/)?.[1], k = chNum(c);
  return el('a', { className: 'k-listrow continue', href: '#' + at.id }, el('span', { className: 'k-icon k-icon-bookmark' }), el('span', { className: 'k-listrow-main' }, ui().cont, el('small', {}, [!bookId && b[lang], k && !c.id.includes('entretien') ? ui().ch + ' ' + roman(k) + '. ' + chTitle(c) : chTitle(c), n && ui().no + ' ' + n].filter(Boolean).join(', '))), el('span', { className: 'k-icon k-icon-chevron' }));
}

/* Suggested questions. Each visit shows other ones, and none comes back before all have been shown. */
let shown = [];
function newQuestions(count = 3) {
  let left; try { left = JSON.parse(store.get('questions')); } catch {} left = Array.isArray(left) ? left.filter(i => QUESTIONS[i]) : [];
  const next = left.splice(0, count);
  if (next.length < count) { left = QUESTIONS.map((_, i) => i).filter(i => !next.includes(i)); for (let i = left.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [left[i], left[j]] = [left[j], left[i]]; } next.push(...left.splice(0, count - next.length)); }
  store.set('questions', JSON.stringify(left)); shown = next;
}
function questionList() {
  const list = el('div', { className: 'k-actions', ariaLive: 'polite' }), fill = () => list.replaceChildren(...shown.map(i => el('button', { className: 'k-action', on: { click: () => ask(QUESTIONS[i][lang]) } }, QUESTIONS[i][lang])));
  fill(); return el('div', { className: 'questions' }, list, el('button', { className: 'k-action more', on: { click: () => { newQuestions(); fill(); } } }, el('span', { className: 'k-icon k-icon-shuffle' }), ui().moreq));
}
// Puts the passages chosen for a suggested question before the ones that the search finds.
function findFor(q) {
  const known = QUESTIONS.find(x => x[lang] === q), found = Search.find(Search.terms(known ? known.fr : q)); if (!known) return found; // the books are in French, so the French question finds more
  const pins = known.at.map(a => /^\d+$/.test(a) ? Search.all.find(r => r.n === +a && r.id.startsWith('spirits-')) : Search.byId.get(a)).filter(Boolean);
  return { ...found, pins, list: [...pins, ...found.list.filter(r => !pins.includes(r))].slice(0, 12) };
}

/* Pages */
function home() {
  const u = ui(); if (!shown.length) newQuestions();
  return [el('section', { className: 'k-hero' }, el('h1', { className: 'k-display' }, u.title), el('p', { className: 'k-lead' }, u.lead), askForm(u.ph, draft), questionList()),
    el('section', { className: 'k-shelf', ariaLabel: u.books }, el('ul', {}, BOOKS.map(b => el('li', {}, cover(b))))),
    el('section', { className: 'k-wrap topics' }, continueRow(), Fav.all().length > 0 && el('a', { className: 'k-listrow continue', href: '#favorites' }, el('span', { className: 'k-icon k-icon-heart-full' }), el('span', { className: 'k-listrow-main' }, u.favs), el('span', { className: 'k-icon k-icon-chevron' })), Marks.all().length > 0 && el('a', { className: 'k-listrow continue', href: '#notes' }, el('span', { className: 'k-icon k-icon-highlight' }), el('span', { className: 'k-listrow-main' }, u.marks), el('span', { className: 'k-icon k-icon-chevron' })), el('h2', { className: 'k-title-2' }, u.topics), el('ul', { className: 'k-topics k-list' }, TOPICS.filter(t => t.en).map(t => el('li', {}, el('button', { className: 'k-listrow', on: { click: () => results(t[lang], t) } }, el('span', { className: 'k-listrow-main' }, t[lang]), el('span', { className: 'k-icon k-icon-chevron' }))))))];
}
async function bookPage(b) {
  const ready = await Ready.list(b.id), u = ui(), list = toc.filter(c => c.b === b.id); let g = '';
  const cont = b.id === 'spirits' || b.id === 'mediums' || b.id === 'what-is', max = Math.max(...list.map(c => c.hi || 0));
  // The conclusion file sorts early by name, so it goes last here.
  const rows = [...list.filter(c => !c.id.endsWith('conclusion')), ...list.filter(c => c.id.endsWith('conclusion'))].map(c => {
    const gt = groupTitle(c), n = chNum(c), h = gt !== g && gt ? el('h2', { className: 'k-title-2' }, gt) : null; g = gt;
    return [h, el('a', { className: 'k-listrow', href: '#' + c.id }, el('span', { className: 'k-listrow-num' }, n && !c.id.includes('entretien') ? roman(n) : ''), el('span', { className: 'k-listrow-main' }, chTitle(c), lang !== 'fr' && el('small', { lang: 'fr' }, frParts(c).t)), el('span', { className: 'k-listrow-side' }, [c.lo && u.num + ' ' + c.lo + (c.hi > c.lo ? '-' + c.hi : ''), ready.size < list.length && ready.has(c.id) && u.inlang].filter(Boolean).join(' · ')))]; });
  const inp = el('input', { className: 'k-input', id: 'num', type: 'number', min: 1, max, inputMode: 'numeric', ariaLabel: u.n });
  return [el('section', { className: 'bookhead' }, el('div', {}, cover(b), el('div', {}, el('h1', { className: 'k-title-1' }, b[lang]), el('p', { className: 'edition' }, (lang !== 'fr' ? b.fr + '. ' : '') + edition(b)), el('p', { className: 'k-body' }, b.d[lang]),
    cont && el('form', { className: 'jump', on: { submit: e => { e.preventDefault(); const n = +inp.value, c = list.find(c => c.lo && n >= c.lo && n <= c.hi); if (c) location.hash = c.id + '-n' + n; } } }, el('label', { htmlFor: 'num' }, u.n), inp, el('button', { className: 'k-button' }, u.open)))),
    ), el('section', { className: 'k-wrap toc' }, continueRow(b.id), rows)];
}
async function chapter(c, target) {
  const u = ui(), b = book(c.b), [all, ready] = await Promise.all([loadBook(c.b), Ready.load(c), Ask.ready]), rows = all.filter(r => r.c === c.id), order = [...toc.filter(x => x.b === c.b && !x.id.endsWith('conclusion')), ...toc.filter(x => x.b === c.b && x.id.endsWith('conclusion'))], i = order.indexOf(c), n = chNum(c);
  let h = ''; const body = el('div', {}); body.style.setProperty('--reading-scale', size);
  for (const r of rows) { if (r.h && r.h !== h) { const hd = el('div', { className: 'k-read' }); body.append(hd); Tr.attach(hd, r.id + '.h', r.h, x => el('h2', {}, x)); } h = r.h; body.append(itemView(r)); }
  if (target) body.querySelector('#' + CSS.escape(target))?.classList.add('is-open');
  const zoom = d => () => { size = Math.min(1.5, Math.max(.85, +(size + d).toFixed(2))); store.set('size', size); body.style.setProperty('--reading-scale', size); };
  return [el('article', { className: 'k-column' }, el('nav', { className: 'k-crumbs', ariaLabel: u.books }, el('ol', {}, el('li', {}, el('a', { href: '#' + b.id }, b[lang])), groupTitle(c) && el('li', {}, groupTitle(c)))), el('h1', { className: 'k-title-1' }, chTitle(c)),
    el('p', { className: 'k-small' }, [n && !c.id.includes('entretien') && u.ch + ' ' + roman(n), lang !== 'fr' && u.orig + ': ' + frParts(c).t, edition(b)].filter(Boolean).join('. ')),
    el('div', { className: 'k-tools' }, el('span', {}, u.size), el('button', { className: 'k-button', ariaLabel: u.size + ' -', on: { click: zoom(-.1) } }, 'A−'), el('button', { className: 'k-button', ariaLabel: u.size + ' +', on: { click: zoom(.1) } }, 'A+'), lang !== 'fr' && (Ask.sample || ready) && el('button', { className: 'k-button', id: 'both', on: { click: () => { Tr.on = !Tr.on; store.set('fr', Tr.on ? '0' : '1'); render(); } } }, Tr.on ? u.allfr : u.alltr)),
    lang !== 'fr' && el('p', { className: Tr.on && ready ? 'k-label k-label-' + (ready.status === 'machine' ? 'warning' : 'success') : 'k-small', id: 'trline' }, Tr.on && ready && el('span', { className: 'k-icon k-icon-' + (ready.status === 'machine' ? 'warning' : 'verified') }), !Tr.on && (ready || Ask.sample) ? '' : ready ? [u.status[ready.status], !ready.all && !Ask.sample && u.partly].filter(Boolean).join(' ') : Ask.sample ? u.trnote : u.noai),
    c.id === 'heaven-partie-2-chapitre-05' && el('div', { className: 'k-note' }, el('p', {}, u.old), el('p', {}, u.crisis + ' ', el('a', { className: 'k-link', href: 'https://findahelpline.com' }, 'findahelpline.com'), '.')), !Marks.all().length && el('p', { className: 'k-small' }, u.marktip), body,
    el('div', { className: 'k-prevnext' }, order[i - 1] && el('a', { className: 'k-button prev', href: '#' + order[i - 1].id }, '← ' + chTitle(order[i - 1])), order[i + 1] && el('a', { className: 'k-button', href: '#' + order[i + 1].id }, chTitle(order[i + 1]) + ' →')))];
}
const marked = (s, words) => { const f = [...s].map(c => { const k = fold(c); return k.length === 1 ? k : k[0] || ' '; }).join(''), out = []; let i = 0; while (i < s.length) { let bi = -1, bw = ''; for (const w of words) { let j = f.indexOf(w, i); while (j > 0 && /[a-z]/.test(f[j - 1])) j = f.indexOf(w, j + 1); if (j >= 0 && (bi < 0 || j < bi)) { bi = j; bw = w; } } if (bi < 0) break; let e = bi + bw.length; while (/[a-z]/.test(f[e] || '')) e++; out.push(s.slice(i, bi), el('mark', { className: 'k-mark' }, s.slice(bi, e))); i = e; } out.push(s.slice(i)); return out; };
const snip = (r, found) => {
  const start = found.pins?.includes(r); // a chosen passage answers from its first line
  if (Tr.on && Ready.has(r)) { // the translated paragraph that matches the French one with the most search words
    const n = r.t.map(t => found.words.filter(w => Search.count(fold(t), w)).length), t = (start ? r.t.map((_, i) => Tr.get(r.id + '.' + i)).join(' ') : Tr.get(r.id + '.' + n.indexOf(Math.max(...n)))).replace(/^> |^\*|\*$/g, '');
    return el('p', { lang }, t.length > 340 ? t.slice(0, t.lastIndexOf(' ', 320)) + ' …' : t); }
  const s = Search.snippet(r, start ? [] : found.words), p = el('p', {}); if (!Tr.watch) Tr.start(); Tr.attach(p, r.id + '.s' + s.length + s.slice(0, 24), s, (x, t) => t ? x : marked(x, found.words)); return p; };
// Loads the translated chapters that a list of results needs.
const readyFor = found => Promise.all([...new Set(found.list.map(r => r.c))].map(id => Ready.load(toc.find(c => c.id === id))));
const list = (q, found) => found.list.length ? [el('h3', { className: 'k-title-3' }, ui().res), Tr.on && found.list.some(r => Ready.has(r)) && el('p', { className: 'k-small' }, ui().resnote), found.list.map(r => el('div', { className: 'k-result' }, el('a', { href: '#' + r.id }, cite(r)), snip(r, found)))] : [el('p', {}, ui().none)];
const ownAi = (q, found) => found.list.length ? el('div', { className: 'k-note' }, el('h3', { className: 'k-title-3' }, ui().ownai), el('p', {}, ui().ownp), el('button', { className: 'k-button k-button-main', on: { click: e => copy(Ask.prompt(q, found.list, found.words), e.target) } }, ui().ownb)) : '';
function answerView(text, done) {
  return Ask.parse(text).map((x, i, all) => {
    if (x.p) return /^(QUOTE|TRANSL|SOURCE?)/.test(x.p) && !done ? '' : el('p', {}, x.p);
    if (!done && i === all.length - 1 && !x.id) return '';
    const r = Ask.check(x.q, x.id); if (!r) return done ? el('p', { className: 'k-small' }, ui().badq) : '';
    return el('div', { className: 'k-quote' }, el('p', { className: 'k-read', lang: 'fr' }, '« ' + x.q.replace(/^[«"“]\s*|\s*[»"”]$/g, '') + ' »'), x.tr && el('p', {}, x.tr, el('small', {}, ui().trl)), el('p', { className: 'k-quote-source' }, el('a', { href: '#' + r.id, title: ui().srcs }, cite(r)), el('span', { className: 'k-label k-label-success' }, el('span', { className: 'k-icon k-icon-verified' }), ui().okq.replace('✓ ', ''))));
  });
}
const askPage = () => el('div', { className: 'k-column asking' }, el('h1', { className: 'k-title-1' }, ui().ask), askForm(chat.length ? ui().more : ui().ph, draft), el('p', { className: 'k-small', id: 'ailine', hidden: !Ask.sample }, ui().ailine), el('div', { id: 'turns' }, [...chat].reverse().map(t => t.view)));
async function results(q, topic) {
  const turn = { q, view: el('section', { className: 'turn' }, el('h2', { className: 'k-title-2' }, q), el('p', { className: 'k-small' }, ui().load)) }; chat.push(turn); draft = ''; openAsk();
  try { await loadAll(); } catch { turn.view.lastChild.textContent = ui().fail; return; }
  await Ask.ready;
  const f = Search.find(new Map(topic.f.map((w, i) => [fold(w), i ? 1 : 1.6]))); await readyFor(f); turn.view.replaceChildren(...[el('h2', { className: 'k-title-2' }, q), crisis(q), ...list(q, f).flat(), !Ask.sample && ownAi(q, f)].filter(Boolean));
}
const openAsk = () => { if (location.hash === '#ask') render(); else location.hash = 'ask'; };
async function ask(q) {
  live?.abort(); const stopper = live = new AbortController();
  const out = el('div', { className: 'answer', ariaLive: 'polite' }), step = el('p', { className: 'k-waiting' }, ui().load), stop = el('button', { className: 'k-button', hidden: true, on: { click: () => stopper.abort() } }, ui().stop), turn = { q, view: el('section', { className: 'turn' }, ...[el('h2', { className: 'k-title-2' }, q), crisis(q), out, step, stop].filter(Boolean)) };
  const past = chat.filter(t => t.a).slice(-4); chat.push(turn); draft = ''; openAsk();
  try { await loadAll(); } catch { step.textContent = ui().fail; return; }
  const found = findFor(q); step.textContent = ui().write; await Promise.all([Ask.ready, readyFor(found)]);
  if (stopper.signal.aborted) return step.remove();
  if (!Ask.sample) { step.remove(); const f = ownAi(q, found); out.append(...[...list(q, found).flat(), f].filter(Boolean)); return; }
  stop.hidden = false; $('ailine')?.removeAttribute('hidden');
  try {
    const a = await Ask.run([...past.flatMap(t => [{ role: 'user', content: t.q }, { role: 'assistant', content: t.a }]), { role: 'user', content: q }], { signal: stopper.signal, onStep: s => step.textContent = s + '…', onText: t => out.replaceChildren(...answerView(t, false).filter(Boolean)) });
    turn.a = a.text; out.replaceChildren(...answerView(a.text, true).filter(Boolean));
  } catch (x) { if (!stopper.signal.aborted) out.replaceChildren(...[el('p', {}, x?.code === 'rate_limited' ? ui().limit : ui().err), ...list(q, found).flat(), ownAi(q, found)].filter(Boolean)); }
  step.remove(); stop.remove();
}
const ABOUT = {
en:[['What this is','A simple way to read and question six books by Allan Kardec, from French editions printed while Kardec was alive. Chapter titles in English are our own translations. The original books are in French. Translations are being added chapter by chapter. Each one has a label that says who made it and whether a person has checked it, and the French is one tap away. Chapters with no translation yet are in French.'],['How answers work','The AI searches the books, reads the passages, then answers. The page compares each quote with the book letter by letter and removes any that do not match. The explanation and the translation can still be wrong, so open the passage and check. These are the teachings of Kardec, not proven facts.'],['On your phone, and without internet','Add this website to your home screen and it opens like an app. On iPhone, open it in Safari, tap Share, then Add to Home Screen. On Android, open the browser menu and tap Add to Home screen or Install app. After your first visit, the books and the translations in your language stay on your device, so you can read and search them without internet.'],['Old language','The books are from the 1860s. Some passages about race, women, illness and suicide are outdated or offensive. They are shown as printed.'],['Your privacy','There is no account and no tracking. Your language, text size, translations, favorites, highlights, notes and the place where you stopped reading stay in your browser. If you ask an AI, your question and the passage go to that AI, such as Claude or ChatGPT, under your own account. Your notes are not sent.'],['Texts and licence',"Kardec's texts are in the public domain. The transcription of Le Livre des Esprits comes from French Wikisource under the CC BY-SA 4.0 licence, with corrections. The code is under the MIT licence."]],
pt:[['O que é','Um jeito simples de ler e consultar seis livros de Allan Kardec, em edições francesas impressas enquanto Kardec estava vivo. Os títulos dos capítulos em português são traduções nossas. Os livros originais estão em francês. As traduções são acrescentadas capítulo por capítulo. Cada uma tem um aviso que diz quem a fez e se uma pessoa a conferiu, e o francês fica a um toque. Os capítulos ainda sem tradução aparecem em francês.'],['Como funcionam as respostas','A IA pesquisa os livros, lê os trechos e depois responde. A página compara cada citação com o livro, letra por letra, e retira as que não correspondem. A explicação e a tradução ainda podem ter erros, então abra o trecho e confira. São os ensinamentos de Kardec, não fatos comprovados.'],['No celular e sem internet','Adicione este site à tela de início e ele abre como um aplicativo. No iPhone, abra no Safari, toque em Compartilhar e depois em Adicionar à Tela de Início. No Android, abra o menu do navegador e toque em Adicionar à tela inicial ou Instalar app. Depois da primeira visita, os livros e as traduções no seu idioma ficam no aparelho, e você pode ler e pesquisar sem internet.'],['Linguagem antiga','Os livros são dos anos 1860. Alguns trechos sobre raça, mulheres, doença e suicídio são ultrapassados ou ofensivos. Aparecem como foram impressos.'],['Sua privacidade','Não há conta nem rastreamento. O idioma, o tamanho do texto, as traduções, os favoritos, os destaques, as notas e o ponto em que você parou de ler ficam no seu navegador. Se você perguntar a uma IA, a pergunta e o trecho vão para essa IA, como o Claude ou o ChatGPT, na sua própria conta. Suas notas não são enviadas.'],['Textos e licença','Os textos de Kardec estão em domínio público. A transcrição de Le Livre des Esprits vem do Wikisource em francês, sob a licença CC BY-SA 4.0, com correções. O código está sob a licença MIT.']],
es:[['Qué es','Una forma sencilla de leer y consultar seis libros de Allan Kardec, en ediciones francesas impresas en vida de Kardec. Los títulos de los capítulos en español son traducciones nuestras. Los libros originales están en francés. Las traducciones se añaden capítulo a capítulo. Cada una tiene un aviso que dice quién la hizo y si una persona la ha revisado, y el francés queda a un toque. Los capítulos aún sin traducción aparecen en francés.'],['Cómo funcionan las respuestas','La IA busca en los libros, lee los pasajes y luego responde. La página compara cada cita con el libro, letra por letra, y quita las que no coinciden. La explicación y la traducción pueden tener errores, así que abra el pasaje y compruebe. Son las enseñanzas de Kardec, no hechos probados.'],['En el teléfono y sin internet','Añada este sitio a la pantalla de inicio y se abrirá como una aplicación. En iPhone, ábralo en Safari, toque Compartir y luego Añadir a pantalla de inicio. En Android, abra el menú del navegador y toque Añadir a pantalla de inicio o Instalar aplicación. Después de la primera visita, los libros y las traducciones en su idioma quedan en el dispositivo, y puede leer y buscar sin internet.'],['Lenguaje antiguo','Los libros son de la década de 1860. Algunos pasajes sobre raza, mujeres, enfermedad y suicidio son anticuados u ofensivos. Se muestran como se imprimieron.'],['Su privacidad','No hay cuenta ni rastreo. El idioma, el tamaño del texto, las traducciones, los favoritos, los resaltados, las notas y el punto donde dejó de leer quedan en su navegador. Si pregunta a una IA, la pregunta y el pasaje van a esa IA, como Claude o ChatGPT, con su propia cuenta. Sus notas no se envían.'],['Textos y licencia','Los textos de Kardec son de dominio público. La transcripción de Le Livre des Esprits viene de Wikisource en francés, con licencia CC BY-SA 4.0 y correcciones. El código tiene licencia MIT.']],
fil:[['Ano ito','Isang simpleng paraan upang basahin at tanungin ang anim na aklat ni Allan Kardec, mula sa mga edisyong Pranses na inilimbag noong nabubuhay pa si Kardec. Sarili naming salin ang mga pamagat ng kabanata sa Filipino. Nasa Pranses ang mga orihinal na aklat. Idinaragdag ang mga salin sa bawat kabanata. May label ang bawat isa na nagsasabi kung sino ang gumawa nito at kung nasuri na ito ng isang tao, at isang pindot lamang ang layo ng Pranses. Nasa Pranses ang mga kabanatang wala pang salin.'],['Paano gumagana ang mga sagot','Hinahanap ng AI ang mga aklat, binabasa ang mga talata, at saka sumasagot. Inihahambing ng pahina ang bawat sipi sa aklat, letra por letra, at inaalis ang mga hindi tumutugma. Maaari pa ring magkamali ang paliwanag at ang salin, kaya buksan ang talata at suriin. Mga aral ito ni Kardec, hindi mga napatunayang katotohanan.'],['Sa iyong telepono, at kahit walang internet','Idagdag ang website na ito sa iyong home screen at magbubukas ito na parang app. Sa iPhone, buksan ito sa Safari, pindutin ang Share, at saka ang Add to Home Screen. Sa Android, buksan ang menu ng browser at pindutin ang Add to Home screen o Install app. Pagkatapos ng iyong unang pagbisita, mananatili sa iyong device ang mga aklat at ang mga salin sa iyong wika, kaya mababasa at mahahanapan mo ang mga ito nang walang internet.'],['Lumang pananalita','Mula sa dekada 1860 ang mga aklat. Lipas na o nakasasakit ang ilang talata tungkol sa lahi, kababaihan, karamdaman at pagpapatiwakal. Ipinakikita ang mga ito ayon sa pagkakalimbag.'],['Ang iyong privacy','Walang account at walang pagsubaybay. Nananatili sa iyong browser ang iyong wika, laki ng teksto, mga salin, mga paborito, mga highlight, mga tala at ang pook kung saan ka huminto sa pagbasa. Kung magtatanong ka sa isang AI, mapupunta ang iyong tanong at ang talata sa AI na iyon, gaya ng Claude o ChatGPT, sa ilalim ng sarili mong account. Hindi ipinadadala ang iyong mga tala.'],['Mga teksto at lisensiya','Nasa pampublikong dominyo ang mga teksto ni Kardec. Galing sa Wikisource sa Pranses ang transkripsiyon ng Le Livre des Esprits, sa ilalim ng lisensiyang CC BY-SA 4.0, na may mga pagwawasto. Nasa ilalim ng lisensiyang MIT ang code.']],
fr:[['Ce que c\'est','Un moyen simple de lire et d\'interroger six livres d\'Allan Kardec, dans des éditions imprimées de son vivant.'],['Comment marchent les réponses','L\'IA cherche dans les livres, lit les passages, puis répond. La page compare chaque citation au livre, lettre par lettre, et retire celles qui ne correspondent pas. L\'explication peut contenir des erreurs : ouvrez le passage pour vérifier. Ce sont les enseignements de Kardec, non des faits prouvés.'],['Sur votre téléphone et sans internet','Ajoutez ce site à l\'écran d\'accueil et il s\'ouvre comme une application. Sur iPhone, ouvrez-le dans Safari, touchez Partager, puis Sur l\'écran d\'accueil. Sur Android, ouvrez le menu du navigateur et touchez Ajouter à l\'écran d\'accueil ou Installer l\'application. Après la première visite, les livres restent sur votre appareil : vous pouvez les lire et chercher sans internet.'],['Langage ancien','Les livres datent des années 1860. Certains passages sur les races, les femmes, la maladie et le suicide sont dépassés ou offensants. Ils sont montrés tels qu\'imprimés.'],['Vie privée','Pas de compte, pas de suivi. La langue, la taille du texte, vos favoris, vos surlignages, vos notes et l\'endroit où vous avez arrêté de lire restent dans votre navigateur. Si vous interrogez une IA, la question et le passage vont à cette IA, comme Claude ou ChatGPT, avec votre propre compte. Vos notes ne sont pas envoyées.'],['Textes et licence','Les textes de Kardec sont dans le domaine public. La transcription du Livre des Esprits vient de Wikisource, sous licence CC BY-SA 4.0, avec des corrections. Le code est sous licence MIT.']]};
// Boudet, an app that gets these books from the API. More about it is on the API page.
const TOGETHER = {
en:['Study with a group', 'Boudet is a free website for studying these books together. One person picks the book and the dates, and the others follow with a short code. It gets the texts from our free API, which any developer can use.', 'Open Boudet', 'For developers'],
pt:['Estude com um grupo', 'O Boudet é um site gratuito para estudar estes livros em grupo. Uma pessoa escolhe o livro e as datas, e as outras acompanham com um código curto. Ele recebe os textos da nossa API gratuita, que qualquer desenvolvedor pode usar.', 'Abrir o Boudet', 'Para desenvolvedores'],
es:['Estudie con un grupo', 'Boudet es un sitio gratuito para estudiar estos libros en grupo. Una persona elige el libro y las fechas, y las demás lo siguen con un código corto. Recibe los textos de nuestra API gratuita, que cualquier desarrollador puede usar.', 'Abrir Boudet', 'Para desarrolladores'],
fil:['Mag-aral kasama ang grupo', 'Ang Boudet ay isang libreng website para sama-samang pag-aralan ang mga aklat na ito. Isang tao ang pumipili ng aklat at mga petsa, at sumusunod ang iba gamit ang maikling code. Kinukuha nito ang mga teksto sa aming libreng API, na magagamit ng sinumang developer.', 'Buksan ang Boudet', 'Para sa mga developer'],
fr:['Étudier en groupe', 'Boudet est un site gratuit pour étudier ces livres ensemble. Une personne choisit le livre et les dates, et les autres suivent avec un code court. Il reçoit les textes de notre API gratuite, que tout développeur peut utiliser.', 'Ouvrir Boudet', 'Pour les développeurs']};
const aboutPage = () => el('div', { className: 'k-column prose' }, el('h1', { className: 'k-title-1' }, ui().about), ABOUT[lang].map(([h, p]) => [el('h2', {}, h), el('p', {}, p)]), el('h2', {}, TOGETHER[lang][0]), el('p', {}, TOGETHER[lang][1]), el('p', { className: 'k-row' }, el('a', { href: 'https://boudet.app' }, TOGETHER[lang][2]), el('a', { href: 'api/#boudet' }, TOGETHER[lang][3])), el('h2', {}, ui().books), BOOKS.map(b => el('p', {}, b.fr + ', ' + edition(b))), el('p', {}, el('a', { href: REPO }, ui().code)));

/* Routing: each page has a plain #name */
let turnNo = 0;
async function render() {
  const mine = ++turnNo, u = ui(), h = decodeURIComponent(location.hash.slice(1)); document.documentElement.lang = lang; $('lang').value = lang;
  $('nav-books').textContent = u.books; $('nav-ask').textContent = u.ask; $('nav-about').textContent = u.about; $('lang-code').textContent = lang.toUpperCase(); $('theme-open').ariaLabel = $('theme-name').textContent = u.theme[0]; ['light', 'dark', 'device'].forEach((k, i) => $('theme-' + k).textContent = u.theme[i + 1]); $('nav-fav').ariaLabel = $('nav-fav').title = u.favs; $('foot').replaceChildren(el('p', {}, u.foot + ' ', el('a', { href: '#favorites' }, u.favs), ' · ', el('a', { href: '#notes' }, u.marks), ' · ', el('a', { href: '#about' }, u.about), ' · ', el('a', { href: REPO }, u.code), ' · ', el('a', { href: 'api/' }, 'API')));
  const b = book(h), c = toc.filter(c => h === c.id || h.startsWith(c.id + '-')).sort((a, z) => z.id.length - a.id.length)[0]; let page;
  Share.box?.close(); if (!Marks.box?.open || h !== 'notes') Marks.box?.close(); Marks.views.clear(); $('markbar').hidden = true; Tr.start(); clearTimeout(noting); noting = 0; reading = null; if (h) shown = []; // the browser may already have scrolled to the top
  try { page = h === 'ask' ? [askPage()] : h === 'about' ? [aboutPage()] : h === 'favorites' ? [await Fav.page()] : h === 'notes' ? [await Marks.page()] : b ? await bookPage(b) : c ? await chapter(c, h !== c.id && h) : home(); } catch { page = [el('p', { className: 'k-wrap wait' }, u.fail)]; }
  if (mine !== turnNo) return;
  $('view').replaceChildren(...page.flat(Infinity).filter(Boolean));
  for (const [id, on] of [['nav-ask', h === 'ask'], ['nav-about', h === 'about'], ['nav-fav', h === 'favorites' || h === 'notes'], ['nav-books', !['ask', 'about', 'favorites', 'notes'].includes(h)]]) on ? $(id).setAttribute('aria-current', 'page') : $(id).removeAttribute('aria-current');
  const hit = document.querySelector('.k-passage.is-open'); hit ? hit.scrollIntoView() : scrollTo(0, 0);
  // On a first visit the fonts can arrive later and move the text, so go to the passage again, unless the reader has started to move.
  if (hit && document.fonts.status === 'loading') { const stop = new AbortController(); for (const k of ['wheel', 'touchstart', 'pointerdown', 'keydown']) addEventListener(k, () => stop.abort(), { once: true, passive: true, signal: stop.signal }); document.fonts.ready.then(() => { if (!stop.signal.aborted && mine === turnNo) hit.scrollIntoView(); stop.abort(); }); }
  reading = !b && c && h !== 'ask' && h !== 'about' ? c : null; notePlace();
}
Marks.init();
$('lang').addEventListener('change', e => { lang = e.target.value; store.set('lang', lang); render(); saveOffline(); });
// Keeps the books and the translations of this language on the device. On claude.ai the page is not a website of its own, so this is skipped.
const saveOffline = () => { if (navigator.serviceWorker && !window.claude && !navigator.connection?.saveData) navigator.serviceWorker.ready.then(r => r.active.postMessage({ save: lang })); };
// A new version of the website loads in the background. The page then starts again with it: at once if the reader has not
// touched anything yet, or else when they open another page, so that nobody loses their place or what they typed.
let touched = false, newer = false; const busy = () => draft || chat.length || Marks.box?.open || Share.box?.open;
for (const k of ['wheel', 'touchstart', 'pointerdown', 'keydown']) addEventListener(k, () => touched = true, { once: true, passive: true });
addEventListener('load', async () => {
  const sw = navigator.serviceWorker; if (!sw || window.claude) return; let first = !sw.controller; // at the first visit there is no older version
  sw.addEventListener('controllerchange', () => { if (first) return first = false; newer = true; if (!touched && !busy()) location.reload(); });
  try {
    const reg = await sw.register('sw.js', { updateViaCache: 'none' }); saveOffline(); let last = Date.now();
    document.addEventListener('visibilitychange', () => { if (!document.hidden && Date.now() - last > 6e5) { last = Date.now(); reg.update().catch(() => {}); } }); // a tab that stays open for days
  } catch {}
});
addEventListener('hashchange', () => newer && !busy() ? location.reload() : render()); Tr.on = store.get('fr') !== '1';
window.claude?.hot?.snapshot?.(() => ({ draft }));
(async () => {
  draft = window.claude?.hot?.data?.draft || ''; Ask.init().then(s => { if (s) $('ailine')?.removeAttribute('hidden'); });
  try { toc = await getJson('toc.json'); await render(); loadAll().catch(() => {}); } catch { $('wait').textContent = ui().fail; }
})();
