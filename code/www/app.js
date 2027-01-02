import { WORDS } from './words.js';
import { CHAPTERS, GAP, LAST, appLink, book, chapterOf, isQuestion, linkTo, load, search } from './book.js';
import { canShare, isNative, share, tick, turning } from './phone.js';
import { draw as drawCard } from './card.js';
import { livingSky } from './sky.js';

const $ = (id) => document.getElementById(id), html = document.documentElement;
const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text !== undefined) e.textContent = text; return e; };
const LANGS = [['en', 'English'], ['pt', 'Português'], ['fil', 'Filipino'], ['fr', 'Français']];
const SIZES = [.9, 1, 1.15, 1.3, 1.5];

// ---- What is kept on the device
const keep = (k, v) => { try { localStorage.setItem('kardeccode.' + k, JSON.stringify(v)); } catch { /* private window: nothing is kept */ } };
const kept = (k, otherwise, good) => { try { const v = JSON.parse(localStorage.getItem('kardeccode.' + k)); return v !== null && good(v) ? v : otherwise; } catch { return otherwise; } };
const valid = (n) => Number.isInteger(n) && n >= 1 && n <= LAST;
const phoneLang = () => { for (const l of navigator.languages || []) { const s = l.toLowerCase().split('-')[0]; if (s === 'tl') return 'fil'; if (WORDS[s]) return s; } return 'en'; };
const inLink = () => { const m = /^#(\d{1,4})$/.exec(location.hash), n = m ? Number(m[1]) : 0; return valid(n) ? n : 0; };

const S = {
  lang: kept('lang', phoneLang(), (v) => !!WORDS[v]), pos: inLink() || kept('place', 1, valid), filter: null,
  saved: kept('saved', [], (v) => Array.isArray(v) && v.every(valid)), always: kept('always', false, (v) => typeof v === 'boolean'), size: kept('size', 1, (v) => !!SIZES[v]),
  sky: kept('sky', !matchMedia('(prefers-reduced-motion: reduce)').matches, (v) => typeof v === 'boolean'), moving: false, fast: false, open: false, tucked: false, french: false, failed: false, list: 'search', shape: 'post'
};
const W = () => WORDS[S.lang];

// ---- The dial: its place counts through the whole book, or through the questions of a search or of the saved ones
const max = () => S.filter ? S.filter.list.length : LAST;
const clamp = (p) => Math.max(1, Math.min(max(), p));
const at = (p) => { const i = clamp(Math.round(p)); return S.filter ? S.filter.list[i - 1] : i; };
const now = () => at(S.pos);
const near = (list, n) => list.reduce((b, x, i) => Math.abs(x - n) < Math.abs(list[b] - n) ? i : b, 0) + 1;
const still = matchMedia('(prefers-reduced-motion: reduce)');
let raf = 0, timer = 0;
const stop = () => { cancelAnimationFrame(raf); clearTimeout(timer); };

function setPos(pos, speed) {
  if (Math.round(S.pos) !== Math.round(pos)) { tick(); S.open = S.french = false; }
  S.pos = pos; S.moving = true; S.fast = Math.abs(speed) > 14; draw();
}
function settle(p) {
  stop(); S.pos = clamp(Math.round(p)); S.moving = S.fast = S.tucked = false; main.scrollTop = lastY = 0; draw();
  const n = now(), b = book(S.lang); keep('place', n); history.replaceState(history.state, '', '#' + n);
  if (b) $('say').textContent = n + '. ' + (n === GAP ? W().gap : isQuestion(b, n) ? b.q[n][0][1] : b.t[chapterOf(n)]);
}
function glide(to, slow) {
  stop(); to = clamp(to); const from = S.pos, d = to - from;
  if (still.matches || !d) { if (Math.round(from) !== to) S.open = S.french = false; return settle(to); }
  const ms = slow ? (S.filter ? 1300 : 2400) : Math.min(1100, 260 + Math.abs(d) * 12); let t0 = 0, last = from, lt = 0;
  const f = (t) => {
    if (!t0) t0 = lt = t;
    const k = Math.min(1, (t - t0) / ms), p = from + d * (1 - (1 - k) ** 4);
    if (k >= 1) { setPos(to, 0); return settle(to); }
    setPos(p, t > lt ? (p - last) / (t - lt) * 1000 : 99); last = p; lt = t; raf = requestAnimationFrame(f);
  };
  raf = requestAnimationFrame(f);
}
function coast(v) {
  stop(); if (still.matches || Math.abs(v) < 3) return glide(Math.round(S.pos));
  v *= 1 + Math.abs(v) / 60; v = Math.max(-500, Math.min(500, v)); let lt = 0;
  const f = (t) => {
    if (!lt) { lt = t; raf = requestAnimationFrame(f); return; }
    const dt = Math.min(.05, (t - lt) / 1000), p = S.pos + v * dt; lt = t; v *= Math.exp(-dt * 1.3);
    if (p <= 1 || p >= max()) { setPos(clamp(p), 0); return settle(p); }
    setPos(p, v); if (Math.abs(v) < 2.5) return glide(v > 0 ? Math.ceil(p) : Math.floor(p));
    raf = requestAnimationFrame(f);
  };
  raf = requestAnimationFrame(f);
}
function goTo(n) { // a question anywhere in the book
  const i = S.filter ? S.filter.list.indexOf(n) : -1;
  if (S.filter && i < 0) { S.pos = now(); S.filter = null; }
  glide(i >= 0 ? i + 1 : n);
}
function putOnDial(list, name, kind, n) {
  if (!list.length) return; stop(); S.filter = { list, name, kind }; S.pos = near(list, n); S.open = S.french = false; settle(S.pos);
}
function wholeBook() { const n = now(); stop(); S.filter = null; S.pos = n; S.moving = S.fast = false; draw(); }

// ---- Turning with a finger
const dial = $('dial'), turn = dial.querySelector('.turn'), main = $('main');
// The last moment of a turn, and one point before it, for phones that report the finger slowly
const recent = (hist, t) => hist.slice(Math.max(0, hist.filter((h) => t - h[0] >= 90).length - 1));
let grabbed = null, dragged = false, lastY = 0;
turn.addEventListener('pointerdown', (e) => {
  if (e.button || grabbed) return;
  const box = turn.getBoundingClientRect(), cx = box.left + 306, cy = box.top + 344, step = stepOf();
  const angle = (ev) => Math.atan2(ev.clientX - cx, Math.max(120, cy - ev.clientY)) * 180 / Math.PI / step;
  grabbed = { id: e.pointerId, angle, a0: angle(e), p0: S.pos, x0: e.clientX, moving: S.moving, rim: Math.hypot(e.clientX - cx, cy - e.clientY) > 254, hist: [[e.timeStamp, angle(e)]] };
  dragged = false; stop();
});
addEventListener('pointermove', (e) => {
  const g = grabbed; if (!g || e.pointerId !== g.id) return;
  if (!dragged) { if (Math.abs(e.clientX - g.x0) < 5) return; dragged = true; turning(true); }
  const a = g.angle(e); for (const x of e.getCoalescedEvents?.() || []) g.hist.push([x.timeStamp, g.angle(x)]); g.hist.push([e.timeStamp, a]); g.hist = recent(g.hist, e.timeStamp);
  const h = g.hist[0]; setPos(clamp(g.p0 - (a - g.a0)), e.timeStamp > h[0] ? (a - h[1]) / (e.timeStamp - h[0]) * 1000 : 0);
});
const letGo = (e) => {
  const g = grabbed; if (!g || e.pointerId !== g.id) return; grabbed = null;
  if (dragged) {
    turning(false); if (e.type === 'pointerup') g.hist.push([e.timeStamp, g.angle(e)]); const hist = recent(g.hist, e.timeStamp), a = hist[0], b = hist.at(-1);
    coast(a && b[0] > a[0] ? -(b[1] - a[1]) / (b[0] - a[0]) * 1000 : 0); setTimeout(() => { dragged = false; }, 0);
  } else if (g.rim && e.type === 'pointerup') glide(Math.round(g.p0 + g.a0)); else if (g.moving) settle(S.pos); else if (Math.round(S.pos) !== S.pos) settle(S.pos);
  if (S.tucked) { S.tucked = false; draw(); }
};
addEventListener('pointerup', letGo); addEventListener('pointercancel', letGo);
turn.addEventListener('click', (e) => { if (dragged) { e.stopPropagation(); e.preventDefault(); } }, true);
main.addEventListener('scroll', () => {
  if (S.moving) return; const y = main.scrollTop, d = y - lastY; lastY = y;
  if (d > 2 && y > 24 && !S.tucked) { S.tucked = true; draw(); } else if ((d < -2 || y < 8) && S.tucked) { S.tucked = false; draw(); }
}, { passive: true });

// ---- Drawing. Each part of the page changes only when its value did.
const was = new Map();
const put = (key, value, fn) => { if (was.get(key) !== value) { was.set(key, value); fn(value); } };
const text = (id, v) => put('t' + id, v, () => { $(id).textContent = v; });
const show = (id, v) => put('h' + id, v, () => { $(id).hidden = !v; });
const flag = (name, v) => put('c' + name, v, () => html.classList.toggle(name, v));
const stepOf = () => S.filter ? 8.6 : 2.2;
const bx = (n) => 22 + (n - 1) / (LAST - 1) * 290;
$('ruler').setAttribute('d', Array.from({ length: 73 }, (_, i) => 'M' + (22 + i * 290 / 72).toFixed(1) + ' 16v16').join(''));
let skyRoom = 0, span = 18;
const heaven = livingSky($('live'), $('sky'));
function measure() {
  const w = innerWidth, sky = $('sky'); skyRoom = Math.max(0, sky.offsetWidth - w); span = Math.ceil(Math.asin(Math.min(.93, w / 2 / 330)) * 180 / Math.PI / 2.2) + 2;
  was.clear(); draw(); heaven.fit();
}
function ticks(base) {
  const count = S.filter ? Math.ceil(span * 2.2 / 8.6) + 1 : span; let out = '';
  for (let i = Math.max(1, base - count); i <= Math.min(max(), base + count); i++) {
    const n = at(i), big = S.filter || n % 5 === 0, a = ((i - base) * stepOf()).toFixed(2), label = big && Math.abs(i - S.pos) > (S.filter ? .3 : 1.2);
    out += '<g transform="rotate(' + a + ' 306 344)"><rect x="' + (big ? 304.5 : 305.25) + '" y="20" width="' + (big ? 3 : 1.5) + '" height="' + (big ? 32 : 18) + '"' + (n === GAP ? ' opacity=".3"' : '') + '/>' + (S.saved.includes(n) ? '<circle cx="306" cy="24" r="4"/>' : '') + (label ? '<text x="306" y="72" text-anchor="middle">' + n + '</text>' : '') + '</g>';
  }
  return out;
}
function draw() {
  const w = W(), n = now(), base = clamp(Math.round(S.pos)), frac = S.pos - base, F = S.filter, b = book(S.lang), shown = S.french ? book('fr') || b : b;
  const exact = F ? n + (frac > 0 ? at(base + 1) - n : n - at(base - 1)) * frac : S.pos, c = chapterOf(n), ch = CHAPTERS[c];
  const item = shown?.q[n], isQ = item?.[0][0] === 'q', gap = n === GAP, passing = !!b && S.moving && S.fast, open = !!item && !gap && !passing && (S.open || S.always);

  flag('open', open); flag('tucked', S.tucked); flag('passing', passing); flag('dialed', !!F);
  show('head', !F); show('dialHead', !!F); if (F) { text('filterName', F.name); text('filterCount', count(F.list.length)); }
  put('sky', exact, () => { heaven.move((exact - 1) / (LAST - 1)); $('sky').style.transform = 'translate3d(' + (-(exact - 1) / (LAST - 1) * skyRoom).toFixed(1) + 'px,0,0)'; $('pin').setAttribute('transform', 'translate(' + bx(exact).toFixed(1) + ' 0)'); });
  put('hits', F?.list, () => $('hits').setAttribute('d', F ? F.list.map((q) => 'M' + bx(q).toFixed(1) + ' 14v20').join('') : ''));
  put('ticks', ticks(base), (v) => { $('ticks').innerHTML = v; }); put('turn', frac * stepOf(), (v) => $('ticks').setAttribute('transform', 'rotate(' + (-v).toFixed(3) + ' 306 344)'));
  text('tag', n); text('num', n); put('numLabel', n + w.tap, () => $('num').setAttribute('aria-label', n + '. ' + w.tap));
  put('band', n, () => { $('band').value = n; }); put('bandText', n + S.lang, () => $('band').setAttribute('aria-valuetext', String(n)));
  put('ends', base + '/' + max(), () => { $('prev').disabled = base <= 1; $('next').disabled = base >= max(); });

  show('status', !b); text('status', S.failed ? w.fail : w.loading); show('passing', passing); show('shown', !!b && !passing);
  if (passing) { text('passChapter', b.t[c]); text('passPart', w.part + ' ' + ch[2] + '. ' + w.parts[ch[2] - 1]); }
  if (b && !passing) {
    const q = gap ? w.gap : isQ ? item[0][1] : shown.t[c], len = q.length;
    text('question', q); put('qlang', S.french ? 'fr' : S.lang, (v) => { $('shown').lang = $('blocks').lang = v; });
    put('q', open ? (len < 60 ? 1.75 : len < 150 ? 1.375 : 1.19) : len < 60 ? 2 : len < 150 ? 1.625 : len < 330 ? 1.3 : 1.19, (v) => $('question').style.setProperty('--q', v + 'rem'));
    show('chapter', !gap && isQ); text('chapter', shown.t[c]); show('care', n >= 943 && n <= 957);
  }
  show('bar', !!item && !gap && !passing); text('toggleText', isQ ? (open ? w.hide : w.read) : open ? w.hideText : w.text); put('exp', open, () => $('toggle').setAttribute('aria-expanded', open)); put('always', S.always, (v) => { $('always').checked = v; });
  show('answer', open);
  if (open) {
    put('blocks', (S.french ? 'fr' : S.lang) + n, () => $('blocks').replaceChildren(...blocks(item, isQ, w.comment)));
    const fr = S.french || S.lang === 'fr'; text('sourceText', fr ? w.orig : w.ai); show('french', S.lang !== 'fr'); text('french', S.french ? w.back : w.french); put('whole', n, () => { $('whole').href = linkTo(n); });
  }
  const loved = S.saved.includes(n); put('heart', loved, () => $('heart').setAttribute('aria-pressed', loved)); put('hearts', gap + '' + isQ, () => { $('heart').disabled = gap; $('openCard').disabled = gap || !isQ; });
}
const count = (k) => k + ' ' + (k === 1 ? W().one : W().many);
function blocks(item, isQ, comment) {
  const out = []; let kind = '', box;
  for (const [k, t] of item.slice(isQ ? 1 : 0)) {
    const g = k === 'k' || k === 'n' ? k : 'a'; if (g !== kind) { kind = g; box = el('div', g === 'a' ? '' : 'white'); out.push(box); if (g === 'k') box.append(el('h3', '', comment)); }
    box.append(el('p', k + (k === 'a' && t.length < 260 ? ' short' : ''), t));
  }
  return out;
}

// ---- Words of the chosen language
function words() {
  const w = W(); html.lang = S.lang;
  for (const e of document.querySelectorAll('[data-text]')) e.textContent = w[e.dataset.text];
  for (const e of document.querySelectorAll('[data-label]')) e.setAttribute('aria-label', w[e.dataset.label]);
  $('query').placeholder = w.hint;
  $('langs').replaceChildren(...LANGS.map(([l, name]) => { const b = el('button', '', name); b.type = 'button'; b.lang = l; b.setAttribute('aria-pressed', l === S.lang); b.onclick = () => setLang(l); return b; }));
  was.clear();
}
function get(l) { load(l).then(() => { S.failed = false; draw(); if ($('menu').open) fillMenu(); }, () => { if (l === S.lang) { S.failed = true; draw(); } }); }
function setLang(l) {
  if (S.filter) wholeBook(); S.lang = l; S.french = false; keep('lang', l); $('query').value = ''; words(); get(l); draw(); fillMenu();
  [...$('langs').children].find((b) => b.lang === l).focus();
}

// ---- Panels. Each one adds a step to the history, so the phone's back button closes it.
function openPanel(id) { const d = $(id); if (d.open) return; d.showModal(); heaven.rest(true); history.pushState({ panel: id }, ''); }
function closePanel(then) { const d = document.querySelector('dialog[open]'); if (!d) return then?.(); after = then; if (history.state?.panel) history.back(); else shut(); }
let after = null;
function shut() { const d = document.querySelector('dialog[open]'), then = after; after = null; if (d) { d.close(); heaven.rest(false); if (d.id === 'card') dropPicture(); } then?.(); }
addEventListener('popstate', shut);
addEventListener('hashchange', () => { const n = inLink(); if (n && n !== now()) goTo(n); });
for (const d of document.querySelectorAll('dialog')) {
  d.addEventListener('cancel', (e) => { e.preventDefault(); closePanel(); });
  d.addEventListener('click', (e) => { if (e.target === d && (d.id === 'menu' || d.id === 'goto')) closePanel(); });
  for (const b of d.querySelectorAll('.close')) b.onclick = () => closePanel();
}

function fillMenu() {
  const w = W(), b = book(S.lang), here = chapterOf(now()), out = []; text('savedCount', S.saved.length);
  if (b) CHAPTERS.forEach((c, i) => {
    if (c[3] === 1) out.push(el('h3', '', w.part + ' ' + c[2] + '. ' + w.parts[c[2] - 1]));
    const r = el('button'); r.type = 'button'; r.append(el('span', '', b.t[i]), el('span', '', c[0] === c[1] ? c[0] : c[0] + '–' + c[1])); if (i === here) r.setAttribute('aria-current', 'true');
    r.onclick = () => closePanel(() => goTo(c[0])); out.push(r);
  });
  $('chapters').replaceChildren(...out); $('moving').checked = S.sky; $('skyRow').hidden = !heaven.works(); $('smaller').disabled = S.size === 0; $('larger').disabled = S.size === SIZES.length - 1;
  const apple = /iPhone|iPad/.test(navigator.userAgent) || navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1, installed = isNative() || navigator.standalone || matchMedia('(display-mode: standalone)').matches;
  $('install').hidden = installed || !offer; $('iosHow').hidden = installed || !apple;
}
const setSize = (i) => { S.size = Math.max(0, Math.min(SIZES.length - 1, i)); keep('size', S.size); html.style.setProperty('--size', SIZES[S.size]); fillMenu(); };
let offer = null;
addEventListener('beforeinstallprompt', (e) => { e.preventDefault(); offer = e; }); addEventListener('appinstalled', () => { offer = null; });

let found = [];
function fillList() {
  const w = W(), b = book(S.lang), searching = S.list === 'search', typed = $('query').value.trim(), asked = typed.length > 1;
  $('query').hidden = !searching; $('listTitle').hidden = searching; $('list').setAttribute('aria-label', searching ? w.search : w.saved);
  found = !b ? [] : searching ? search(S.lang, typed) : [...S.saved].sort((x, y) => x - y).map((n) => ({ n, at: [] }));
  $('listNote').textContent = !searching ? (found.length ? count(found.length) : w.none) : !asked ? w.tryIt : found.length ? count(found.length) : w.zero;
  $('examples').hidden = !searching || asked; $('listFoot').hidden = !found.length;
  if (searching && !asked) $('examples').replaceChildren(...w.words.map((x) => { const e = el('button', '', x); e.type = 'button'; e.onclick = () => { $('query').value = x; fillList(); }; return e; }));
  $('results').replaceChildren(); more(0);
}
// The list grows while it is scrolled, 40 questions at a time.
function more(from) {
  const b = book(S.lang), w = W(), names = { a: w.answer, s: w.answer, k: w.comment, f: w.follow };
  const rows = found.slice(from, from + 40).map(({ n, at: hits, length }) => {
    const r = el('button'), head = el('span', 'head'), it = b.q[n], had = {}; r.type = 'button'; head.append(el('b', '', n), el('span', '', b.t[chapterOf(n)])); r.append(head);
    if (it[0][0] === 'q') r.append(el('span', 'q', it[0][1].length > 190 ? it[0][1].slice(0, it[0][1].lastIndexOf(' ', 180)) + ' …' : it[0][1]));
    hits.forEach((x, i) => {
      const [k, t] = it[i]; if (x < 0 || (k === 'q' && x < 150) || Object.keys(had).length > 1 || had[k]) return; had[k] = 1;
      let a = Math.max(0, x - 44), z = Math.min(t.length, x + length + 60); if (a) a = Math.min(x, t.indexOf(' ', a) + 1); if (z < t.length) z = Math.max(x + length, t.lastIndexOf(' ', z));
      const s = el('span', 'hit'); if (names[k]) s.append(el('i', '', names[k])); s.append((a ? '… ' : '') + t.slice(a, x), el('mark', '', t.slice(x, x + length)), t.slice(x + length, z) + (z < t.length ? ' …' : '')); r.append(s);
    });
    r.onclick = () => useList(n); return r;
  });
  $('results').append(...rows); if (from + 40 < found.length) { const end = el('div'); end.dataset.from = from + 40; $('results').append(end); watcher.observe(end); }
}
const watcher = new IntersectionObserver((es) => { for (const e of es) if (e.isIntersecting) { const from = Number(e.target.dataset.from); watcher.unobserve(e.target); e.target.remove(); if (from) more(from); } }, { rootMargin: '600px' });
const useList = (n) => { const list = found.map((x) => x.n), name = S.list === 'search' ? $('query').value.trim() : W().saved, kind = S.list; closePanel(() => putOnDial(list, name, kind, n)); };
function openList(kind) { S.list = kind; openPanel('list'); fillList(); $('list').querySelector('.scroll').scrollTop = 0; if (kind === 'search') $('query').focus(); }

// ---- The question as a picture
let picture = null, pictureNo = 0;
const dropPicture = () => { pictureNo++; if (picture) URL.revokeObjectURL(picture.url); picture = null; $('picture').removeAttribute('src'); };
async function makePicture() {
  const n = now(), b = S.french ? book('fr') : book(S.lang), w = W(); dropPicture(); const no = pictureNo; $('share').disabled = true; $('cardNote').textContent = w.making;
  for (const s of document.querySelectorAll('[data-shape]')) s.setAttribute('aria-pressed', s.dataset.shape === S.shape);
  try {
    const file = await drawCard(n, b.q[n][0][1], S.shape); if (no !== pictureNo) return;
    picture = { file, url: URL.createObjectURL(file), text: appLink(n) }; $('picture').src = picture.url; $('picture').alt = n + '. ' + b.q[n][0][1];
    $('cardNote').textContent = ''; $('share').textContent = canShare(file) ? w.shareNow : w.savePicture; $('share').disabled = false;
  } catch { if (no === pictureNo) $('cardNote').textContent = w.shareFail; }
}
$('share').onclick = async () => { const p = picture; if (!p) return; try { if (await share(p.file, p.text) === 'saved') $('cardNote').textContent = W().saved_ok; } catch { $('cardNote').textContent = W().shareFail; } };

// ---- Buttons
$('prev').onclick = () => glide(clamp(Math.round(S.pos)) - 1); $('next').onclick = () => glide(clamp(Math.round(S.pos)) + 1);
$('random').onclick = () => {
  const b = book(S.lang), base = Math.round(S.pos), m = max(); let i, k = 0;
  do { i = 1 + Math.floor(Math.random() * m); } while (++k < 300 && (at(i) === GAP || (S.filter ? i === base && m > 1 : Math.abs(i - base) < 20) || (b && !isQuestion(b, at(i)))));
  glide(i, true);
};
$('band').oninput = (e) => { stop(); const n = Number(e.target.value), p = S.filter ? near(S.filter.list, n) : n; setPos(p, 0); timer = setTimeout(() => settle(p), 260); };
$('toggle').onclick = () => { if (html.classList.contains('open')) { S.open = S.always = S.tucked = false; keep('always', false); main.scrollTop = lastY = 0; } else S.open = true; draw(); };
$('always').onchange = (e) => { S.always = e.target.checked; S.open = S.open || S.always; keep('always', S.always); draw(); };
$('french').onclick = () => { if (!book('fr')) return get('fr'); S.french = !S.french; S.open = true; draw(); };
$('heart').onclick = () => { const n = now(); S.saved = S.saved.includes(n) ? S.saved.filter((x) => x !== n) : [...S.saved, n]; keep('saved', S.saved); tick(); draw(); };
$('openCard').onclick = () => { if (S.moving) settle(S.pos); openPanel('card'); makePicture(); };
for (const s of document.querySelectorAll('[data-shape]')) s.onclick = () => { S.shape = s.dataset.shape; makePicture(); };
$('openMenu').onclick = () => { fillMenu(); openPanel('menu'); $('menu').querySelector('.scroll').scrollTop = 0; };
$('openSearch').onclick = () => openList('search'); $('openSaved').onclick = () => closePanel(() => openList('saved'));
$('backToList').onclick = () => openList(S.filter.kind); $('clearFilter').onclick = wholeBook; $('putOnDial').onclick = () => useList(now());
$('query').oninput = fillList; $('query').onkeydown = (e) => { if (e.key === 'Enter' && found.length) { e.preventDefault(); useList(now()); } };
$('num').onclick = () => { $('typed').value = ''; $('gotoError').textContent = ''; openPanel('goto'); $('typed').focus(); };
$('typed').oninput = (e) => { e.target.value = e.target.value.replace(/\D/g, ''); $('gotoError').textContent = ''; };
$('goto').querySelector('form').onsubmit = (e) => { e.preventDefault(); const n = Number($('typed').value); if (valid(n)) closePanel(() => goTo(n)); else $('gotoError').textContent = W().range; };
$('moving').onchange = (e) => { S.sky = e.target.checked; keep('sky', S.sky); heaven.run(S.sky); };
$('smaller').onclick = () => setSize(S.size - 1); $('larger').onclick = () => setSize(S.size + 1);
$('install').onclick = async () => { const o = offer; offer = null; $('install').hidden = true; await o?.prompt(); };
addEventListener('keydown', (e) => { // ⌘K on a Mac, Ctrl+K elsewhere
  if (!(e.metaKey || e.ctrlKey) || e.altKey || e.shiftKey || e.key.toLowerCase() !== 'k') return; e.preventDefault(); if (e.repeat) return;
  if ($('list').open && S.list === 'search') { $('query').focus(); $('query').select(); } else closePanel(() => openList('search'));
});
if (matchMedia('(hover: hover)').matches) $('openSearch').title = /Mac/.test(navigator.platform) ? '⌘K' : 'Ctrl+K';
addEventListener('keydown', (e) => {
  if (document.querySelector('dialog[open]') || e.metaKey || e.ctrlKey || e.altKey || e.target.matches('input')) return;
  if (e.key === 'ArrowLeft') $('prev').click(); else if (e.key === 'ArrowRight') $('next').click();
});

// ---- Start
if (history.state?.panel) history.replaceState(null, '', location.hash);
html.style.setProperty('--size', SIZES[S.size]); words(); measure(); addEventListener('resize', measure);
const light = () => { measure(); heaven.run(S.sky); }; if ($('sky').complete) light(); else $('sky').onload = light;
get(S.lang); if (S.lang !== 'fr') get('fr');
if ('serviceWorker' in navigator && !isNative()) navigator.serviceWorker.register('sw.js').catch(() => {});
