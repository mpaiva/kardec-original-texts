// Favorites and sharing. A favorite is a passage id, or "q:" and the English words of a suggested question.
// The list stays in this browser. The picture to share is drawn here too, so nothing is sent anywhere.
const Fav = {
  all() { try { const v = JSON.parse(store.get('favorites')); return Array.isArray(v) ? v.filter(k => typeof k === 'string') : []; } catch { return []; } },
  has(key) { return this.all().includes(key); },
  toggle(key) { const a = this.all(), on = !a.includes(key); store.set('favorites', JSON.stringify(on ? [key, ...a] : a.filter(k => k !== key))); if (on) navigator.storage?.persist?.().catch(() => {}); return on; },
  // The heart and the share button that go under a question or a passage.
  buttons(key, card) {
    const icon = el('span', { className: 'k-icon' }), draw = on => { icon.className = 'k-icon k-icon-' + (on ? 'heart-full' : 'heart'); heart.ariaPressed = on; };
    const heart = el('button', { className: 'k-action k-action-icon', ariaLabel: ui().fav, title: ui().fav, on: { click: () => draw(this.toggle(key)) } }, icon); draw(this.has(key));
    return [heart, el('button', { className: 'k-action k-action-icon', ariaLabel: ui().share, title: ui().share, on: { click: () => Share.open(card()) } }, el('span', { className: 'k-icon k-icon-share' }))];
  },
  question(q) { return this.buttons('q:' + q.en, () => ({ text: q[lang], top: ui().hook, link: '', book: BOOKS.find(b => q.at[0].startsWith(b.id + '-'))?.id || 'spirits' })); },
  passage(r) { return this.buttons(r.id, () => {
    const t = Tr.shown() && Tr.get(r.id + '.0'), s = (t || r.t[0]).replace(/^> ?|^\*|\*$/g, '').replace(/^\d+(?:\.|°) /, '').replace(/\s+/g, ' '), c = toc.find(c => c.id === r.c), b = book(c.b);
    // A question is shown whole. From other passages the picture takes the first words.
    const text = /\?$/.test(s) || s.length <= 240 ? s : s.slice(0, s.lastIndexOf(' ', 230)).replace(/[,;:]$/, '') + ' …';
    return { text, book: b.id, top: b[lang] + ', ' + (r.n ? ui().no + ' ' + r.n : chNum(c) ? ui().ch + ' ' + roman(chNum(c)) : chTitle(c)), note: t ? ui().aitr : '', link: location.origin + location.pathname + '#' + r.id }; }); },
  async page() {
    const u = ui(), keys = this.all(), head = el('h1', { className: 'k-title-1' }, u.favs);
    if (!keys.length) return el('div', { className: 'k-column' }, el('div', { className: 'k-empty' }, head, el('p', { className: 'k-body' }, u.favnone), el('a', { className: 'k-button k-button-main', href: '#' }, u.books)));
    if (keys.some(k => !k.startsWith('q:'))) await loadAll();
    const rows = keys.map(k => k.startsWith('q:') ? { q: QUESTIONS.find(q => q.en === k.slice(2)) } : { r: Search.byId.get(k) }).filter(x => x.q || x.r); await readyFor({ list: rows.flatMap(x => x.r || []) });
    return el('div', { className: 'k-column' }, head, el('p', { className: 'k-small' }, u.favwhere), rows.map(({ q, r }) => el('div', { className: 'k-result' },
      q ? el('button', { className: 'k-action favq', on: { click: () => ask(q[lang]) } }, q[lang]) : [el('a', { href: '#' + r.id }, cite(r)), snip(r, { words: [], pins: [r] })], el('div', { className: 'k-actions' }, q ? this.question(q) : this.passage(r)))));
  }
};

const Share = {
  style: 'cover', shape: 'post', card: null, file: null, turn: 0,
  open(card) {
    this.card = card; const u = ui(), pick = (name, legend, values) => el('fieldset', { className: 'k-segments' }, el('legend', { className: 'k-visually-hidden' }, legend), values.map(([v, label]) => el('label', {}, el('input', { type: 'radio', name, value: v, checked: this[name] === v, on: { change: () => { this[name] = v; this.draw(); } } }), label)));
    this.canvas = el('canvas', { role: 'img', ariaLabel: card.text });
    const can = !!navigator.canShare?.({ files: [new File([''], 'a.png', { type: 'image/png' })] });
    const box = this.box = el('dialog', { className: 'k-dialog share', ariaLabel: u.share }, el('div', { className: 'k-sheet-head' }, el('h2', { className: 'k-title-3' }, u.share), el('button', { className: 'k-button k-button-round', ariaLabel: u.close, on: { click: () => box.close() } }, el('span', { className: 'k-icon k-icon-lg k-icon-close' }))),
      this.canvas, el('div', { className: 'picks' }, pick('style', u.look, [['cover', u.looks[0]], ['blue', u.looks[1]], ['light', u.looks[2]]]), pick('shape', u.shape, [['post', 'Post'], ['story', 'Story']])),
      el('div', { className: 'k-row' }, can && el('button', { className: 'k-button k-button-main', on: { click: () => this.file && navigator.share({ files: [this.file] }).catch(() => {}) } }, el('span', { className: 'k-icon k-icon-share' }), u.shareimg),
        el('button', { className: 'k-button' + (can ? '' : ' k-button-main'), on: { click: () => this.save() } }, el('span', { className: 'k-icon k-icon-download' }), u.saveimg), card.link && el('button', { className: 'k-button', on: { click: e => copy(card.link, e.target) } }, u.link)));
    box.addEventListener('click', e => { if (e.target === box) box.close(); }); box.addEventListener('close', () => { box.remove(); this.turn++; });
    document.body.append(box); box.showModal(); this.draw();
  },
  save() { if (!this.file) return; const a = el('a', { href: URL.createObjectURL(this.file), download: 'kardec.png' }); document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 10000); },
  async draw() {
    const mine = ++this.turn, { text } = this.card; this.file = null; const cv = this.canvas; cv.width = 1080; cv.height = this.shape === 'story' ? 1920 : 1350;
    await Promise.all(['800 90px "Bricolage Grotesque"', '600 90px Literata', '600 34px "Public Sans"', '400 26px "Public Sans"'].map(f => document.fonts.load(f, text + 'Kardec'))).catch(() => {});
    if (mine !== this.turn) return; paint(cv, this.card, this.style);
    cv.toBlob(b => { if (b && mine === this.turn) this.file = new File([b], 'kardec.png', { type: 'image/png' }); }, 'image/png');
  }
};

// Draws the picture: "cover" looks like the book, "blue" is bold, "light" has the shelf of the home page.
function paint(cv, card, style) {
  const g = cv.getContext('2d'), W = cv.width, H = cv.height, story = H > 1500, css = getComputedStyle(document.documentElement), token = n => css.getPropertyValue('--' + n).trim(), cloth = id => token('cloth-' + id), gilt = token('gilt'), shelf = token('shelf');
  const D = '"Bricolage Grotesque", sans-serif', R = 'Literata, serif', S = '"Public Sans", sans-serif', edge = story ? 250 : 0; // apps cover the top and the bottom of a story
  const line = (t, x, y, font, color, align = 'left') => { g.font = font; g.fillStyle = color; g.textAlign = align; g.fillText(t, x, y); };
  const wrap = (t, w) => { const out = ['']; for (const x of t.replace(/ ([?!:;»])/g, '\u00a0$1').replace(/« /g, '«\u00a0').split(' ')) { const s = out.at(-1) ? out.at(-1) + ' ' + x : x; if (g.measureText(s).width <= w || !out.at(-1)) out[out.length - 1] = s; else out.push(x); } return out; };
  // Writes the text as large as the space allows, and returns where it ends.
  const fit = (x, y, w, h, weight, family, color, align, tall, max = 124) => {
    let size = max, rows; for (; size > 30; size -= 2) { g.font = `${weight} ${size}px ${family}`; rows = wrap(card.text, w); if (rows.length * size * tall <= h && rows.every(r => g.measureText(r).width <= w)) break; }
    let at = align === 'center' ? y + (h - rows.length * size * tall) / 2 : y; for (const r of rows) line(r, align === 'center' ? x + w / 2 : x, (at += size * tall) - size * .28, `${weight} ${size}px ${family}`, color, align); return at; };
  const small = (t, w, size, weight = 600) => { do g.font = `${weight} ${size}px ${S}`; while (g.measureText(t).width > w && --size > 18); return g.font; };
  g.textBaseline = 'alphabetic';
  if (style === 'cover') {
    g.fillStyle = cloth(card.book || 'mediums'); g.fillRect(0, 0, W, H);
    const s = g.createLinearGradient(0, 0, 130, 0); s.addColorStop(0, 'rgba(0,0,0,.34)'); s.addColorStop(.5, 'rgba(0,0,0,.24)'); s.addColorStop(.56, 'rgba(255,255,255,.16)'); s.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = s; g.fillRect(0, 0, 130, H);
    const l = g.createRadialGradient(W * .7, H * .2, 0, W * .7, H * .2, H * .8); l.addColorStop(0, 'rgba(255,255,255,.10)'); l.addColorStop(1, 'rgba(0,0,0,.14)'); g.fillStyle = l; g.fillRect(0, 0, W, H);
    g.strokeStyle = gilt; g.globalAlpha = .85; g.lineWidth = 5; g.strokeRect(128, 64, W - 192, H - 128); g.lineWidth = 1.5; g.strokeRect(144, 80, W - 224, H - 160); g.globalAlpha = 1;
    const x = 200, w = W - 128 - 2 * 72 - 64, m = x + w / 2; line(card.top, m, 170 + edge * .7, small(card.top, w, 34), gilt, 'center');
    const rule = y => { g.fillStyle = gilt; g.fillRect(m - 60, y, 120, 2); g.save(); g.translate(m, y + 1); g.rotate(Math.PI / 4); g.fillRect(-8, -8, 16, 16); g.restore(); }; rule(222 + edge * .7);
    fit(x, 270 + edge * .7, w, H - 610 - edge * 1.7, 600, R, gilt, 'center', 1.22); rule(H - 290 - edge * .8);
    line('Allan Kardec', m, H - 205 - edge * .8, `600 44px ${R}`, gilt, 'center'); line('kardec.dev', m, H - 145 - edge * .8, `600 32px ${S}`, gilt, 'center'); if (card.note) line(card.note, m, H - 104 - (story ? edge * .8 : 0), small(card.note, w, 23, 400), gilt, 'center');
  } else {
    const blue = style === 'blue', foot = story ? 420 : 210, ink = blue ? '#fff' : '#0f1111'; g.fillStyle = blue ? '#1565c0' : '#eaf1f9'; g.fillRect(0, 0, W, H);
    if (blue) { g.globalAlpha = .1; line(/\?$/.test(card.text) ? '?' : '”', W + 60, H - foot + (/\?$/.test(card.text) ? 60 : 420), `800 ${story ? 1500 : 1150}px ${D}`, '#fff', 'right'); g.globalAlpha = 1; }
    const y = 80 + edge * .9, books = blue ? 0 : 300; line(card.top, 80, y + 50, small(card.top, W - 160, 36), blue ? '#fff' : '#1565c0');
    fit(80, y + 100, W - 160, H - foot - books - y - 160, 800, D, ink, 'left', 1.08);
    if (!blue) ['spirits', 'mediums', 'gospel', 'heaven', 'genesis', 'what-is'].forEach((id, i) => { const w = 130, h = 192, x = 80 + i * 158, t = H - foot - h; g.fillStyle = 'rgba(0,0,0,.16)'; g.fillRect(x + 8, t + 6, w, h - 6); g.fillStyle = cloth(id); g.fillRect(x, t, w, h); g.fillStyle = 'rgba(0,0,0,.22)'; g.fillRect(x, t, 8, h); g.strokeStyle = gilt; g.globalAlpha = .6; g.lineWidth = 1.5; g.strokeRect(x + 16, t + 10, w - 24, h - 20); g.globalAlpha = 1; });
    g.fillStyle = shelf; g.fillRect(0, H - foot, W, foot); line('Kardec', 80, H - foot + 100, `800 64px ${D}`, '#fff'); line('kardec.dev', W - 80, H - foot + 98, `600 38px ${S}`, '#fff', 'right'); if (card.note) line(card.note, 80, H - foot + 156, small(card.note, W - 160, 26, 400), '#fff');
  }
}
