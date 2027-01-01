// Highlights, notes and questions about a sentence. Everything stays in this browser (key "marks").
// A mark: { k: key, id: passage, l: language of the text, parts: [{ i: paragraph, s: start, e: end, t: words }], note, at: time }
const Marks = {
  views: new Map(), draft: null, current: null, box: null,
  all() { try { const v = JSON.parse(store.get('marks')); return Array.isArray(v) ? v.filter(m => m && typeof m.id === 'string' && Array.isArray(m.parts) && m.parts.length) : []; } catch { return []; } },
  of: m => m.parts.map(p => p.t).join(' '),
  write(list) { const v = JSON.stringify(list); store.set('marks', v); return store.get('marks') === v; },
  save(d, note) {
    const ok = this.write([{ k: d.k, id: d.id, l: d.l, parts: d.parts, note, at: Date.now() }, ...this.all().filter(m => m.k !== d.k && !d.over.includes(m.k))]);
    if (ok) { navigator.storage?.persist?.().catch(() => {}); this.say(ui().marked); this.refresh(d.id); } return ok;
  },
  remove(m) { this.write(this.all().filter(x => x.k !== m.k)); this.say(ui().unmarked); this.refresh(m.id); },
  say(t) { const l = $('live'); l.textContent = ''; setTimeout(() => l.textContent = t, 60); },
  refresh(id) { const v = this.views.get(id); if (v) { v.units.forEach(u => u.show()); this.notes(id); } if (location.hash === '#notes') render(); },

  /* Showing the marks in the text */
  // Finds the words again if a corrected translation has moved them. Returns null if they are gone.
  place(p, text) { if (text.slice(p.s, p.e) === p.t) return p; const s = text.indexOf(p.t); return s < 0 ? null : { ...p, s, e: s + p.t.length }; },
  paint(node, id, i, l) {
    const now = this.current; // the words in the open dialog show as highlighted before they are saved
    for (const m of now ? [now, ...this.all().filter(m => m.k !== now.k && !now.over.includes(m.k))] : this.all()) if (m.id === id && m.l === l) for (const p of m.parts) {
      const at = p.i === i && this.place(p, node.textContent); if (!at) continue;
      const walk = document.createTreeWalker(node, NodeFilter.SHOW_TEXT), hits = []; let n, pos = 0;
      while ((n = walk.nextNode())) { const s = Math.max(at.s - pos, 0), e = Math.min(at.e - pos, n.length); if (s < e) hits.push([n, s, e]); pos += n.length; }
      for (const [n, s, e] of hits) { const r = document.createRange(); r.setStart(n, s); r.setEnd(n, e); r.surroundContents(el('mark', { className: 'k-mark mine' + (m.note ? ' noted' : ''), on: { click: () => { if (getSelection().isCollapsed) this.edit({ ...m, over: [] }); } } })); }
    }
    return node;
  },
  focusOn(m) { const was = this.current; this.current = m; for (const id of new Set([was?.id, m?.id])) this.views.get(id)?.units.forEach(u => u.show()); },
  quote: (t, max = 1e4) => el('p', { className: 'marked' }, el('span', { className: 'k-mark' }, '“' + (t.length > max ? t.slice(0, t.lastIndexOf(' ', max)) + ' …' : t).replace(/^[“"«\s]+|[”"»\s]+$/g, '') + '”')),
  notes(id) { const v = this.views.get(id); v.list.replaceChildren(...this.all().filter(m => m.id === id && m.note).reverse().map(m => el('div', { className: 'k-note mynote' }, this.quote(this.of(m), 90), el('p', { className: 'words' }, m.note), el('button', { className: 'k-action', on: { click: () => this.edit({ ...m, over: [] }) } }, ui().edit)))); },

  /* Choosing the words */
  // Makes a mark from ranges of text. One that touches older marks takes them in, with their notes.
  make(id, parts) {
    const v = this.views.get(id), host = i => v.units[i].host, l = host(parts[0].i).lang, over = this.all().filter(m => m.id === id && m.l === l && m.parts.some(p => parts.some(q => q.i === p.i && p.s < q.e && q.s < p.e))), by = new Map();
    for (const p of [...parts, ...over.flatMap(m => m.parts.map(p => this.place(p, host(p.i).textContent)).filter(Boolean))]) { const o = by.get(p.i); by.set(p.i, { i: p.i, s: Math.min(p.s, o?.s ?? p.s), e: Math.max(p.e, o?.e ?? p.e) }); }
    return { k: over[0]?.k || Date.now().toString(36) + Math.random().toString(36).slice(2, 6), id, l, parts: [...by.values()].sort((a, z) => a.i - z.i).map(p => ({ ...p, t: host(p.i).textContent.slice(p.s, p.e) })), note: over.map(m => m.note).filter(Boolean).join('\n'), over: over.map(m => m.k), saved: over.length > 0 };
  },
  fromSelection() {
    const s = getSelection(); if (!s.rangeCount || s.isCollapsed) return null; const r = s.getRangeAt(0);
    // The selection may start outside the text, on a heading or a button, so this takes the first passage with selected words.
    const near = [...this.views].filter(([, v]) => v.units.some(u => r.intersectsNode(u.host))); if (near.length > 4) return null; // the whole page was selected
    for (const [id, v] of near) { const parts = this.partsOf(r, v); if (parts.length) return { id, parts, rect: r.getBoundingClientRect() }; }
    return null;
  },
  partsOf(r, v) {
    const parts = [];
    v.units.forEach((u, i) => {
      if (!r.intersectsNode(u.host)) return; const text = u.host.textContent;
      const to = (n, o) => { const q = document.createRange(); q.setStart(u.host, 0); q.setEnd(n, o); return q.toString().length; };
      let a = u.host.contains(r.startContainer) ? to(r.startContainer, r.startOffset) : 0, b = u.host.contains(r.endContainer) ? to(r.endContainer, r.endOffset) : text.length;
      while (a < b && /\s/.test(text[a])) a++; while (b > a && /\s/.test(text[b - 1])) b--;
      const letter = k => /[\p{L}\p{N}]/u.test(text[k] || ''); if (a < b) { while (letter(a - 1) && letter(a)) a--; while (letter(b - 1) && letter(b)) b++; } // whole words only
      if (a < b) parts.push({ i, s: a, e: b });
    });
    return parts;
  },
  // The bar that appears when words are selected: near them with a mouse, at the bottom of the screen with a finger, away from the phone's own menu.
  bar() {
    const d = this.fromSelection(), bar = $('markbar'); this.draft = d; if (!d || this.box?.open) return bar.hidden = true;
    const go = f => () => { const m = this.make(d.id, d.parts); getSelection().removeAllRanges(); bar.hidden = true; f(m); };
    if (bar.hidden) { bar.ariaLabel = ui().marks; bar.hidden = false; }
    bar.replaceChildren(...[['highlight', ui().mark, m => this.save(m, m.note)], ['note', ui().note, m => this.edit(m)], ['ask', ui().askai, m => this.ask(m)]].map(([i, t, f]) => el('button', { className: 'k-action', on: { click: go(f) } }, el('span', { className: 'k-icon k-icon-' + i }), t)));
    if (matchMedia('(pointer: coarse)').matches) return bar.removeAttribute('style');
    const w = bar.offsetWidth, h = bar.offsetHeight, above = d.rect.top - h - 10; bar.style.cssText = `bottom:auto;transform:none;left:${Math.max(8, Math.min(innerWidth - w - 8, d.rect.left + d.rect.width / 2 - w / 2))}px;top:${above > 72 ? above : Math.min(innerHeight - h - 8, Math.max(72, d.rect.bottom + 10))}px`;
  },
  sentences(text, l) {
    const start = text.match(/^\d+(?:\.|°)\s/)?.[0].length || 0, body = text.slice(start), out = []; let raw;
    try { raw = [...new Intl.Segmenter(l, { granularity: 'sentence' }).segment(body)].map(x => x.segment); } catch { raw = body.match(/[^.?!]+(?:[.?!]+[”"»)\s]*|$)/g) || [body]; }
    let pos = start, join = false;
    for (const s of raw) { if (join) out.at(-1).e = pos + s.length; else out.push({ s: pos, e: pos + s.length }); pos += s.length; join = /(?:^|[\s(])(?:MM?|Mrs?|Mme|Dr|Ste?|Sr|Sra|no|nos|n|ch|chap|cap|p|pp|v|vol|[A-Z])\.\s*$/.test(s); }
    return out.map(p => { while (p.e > p.s && /\s/.test(text[p.e - 1])) p.e--; return p; }).filter(p => p.e - p.s > 1);
  },
  // A list of the sentences, for people who cannot or do not want to drag over the text.
  pick(id) {
    const v = this.views.get(id), mine = this.all().filter(m => m.id === id);
    this.show(ui().pick, v.units.flatMap(({ host }, i) => this.sentences(host.textContent, host.lang).map(p => { const t = host.textContent.slice(p.s, p.e), on = mine.some(m => m.l === host.lang && m.parts.some(q => q.i === i && q.s < p.e && p.s < q.e)); return el('button', { className: 'sentence', lang: host.lang, ariaPressed: on, on: { click: () => this.edit(this.make(id, [{ i, ...p }])) } }, on ? el('span', { className: 'k-mark' }, t) : t); })), id);
  },

  /* The dialog. Each step replaces what is in it. */
  show(title, kids, id) {
    let box = this.box;
    if (!box?.open) {
      const from = document.activeElement, back = from && from !== document.body && !from.closest('#markbar') ? from : null;
      box = this.box = el('dialog', { className: 'k-dialog marks' }); document.body.append(box); $('markbar').hidden = true;
      box.addEventListener('close', () => { box.remove(); this.focusOn(null); (back?.isConnected ? back : this.views.get(id)?.button || $('view')).focus({ preventScroll: true }); });
    }
    const h = el('h2', { className: 'k-title-3', id: 'marktitle', tabIndex: -1 }, title); box.setAttribute('aria-labelledby', 'marktitle');
    box.replaceChildren(el('div', { className: 'k-sheet-head' }, h, el('button', { className: 'k-button k-button-round', ariaLabel: ui().close, on: { click: () => box.close() } }, el('span', { className: 'k-icon k-icon-lg k-icon-close' }))), ...kids.flat().filter(Boolean));
    if (!box.open) box.showModal(); box.scrollTop = 0; h.focus();
  },
  field: (label, value, props = {}) => { const a = el('textarea', { className: 'k-input', id: 'marktext', rows: 4, value, ...props }); return [a, el('div', { className: 'k-field' }, el('label', { className: 'k-field-label', htmlFor: 'marktext' }, label), a)]; },
  edit(m) {
    const u = ui(), [area, field] = this.field(u.yournote, m.note), bad = el('p', { className: 'k-field-error', role: 'alert' }), saved = this.all().some(x => x.k === m.k);
    this.focusOn(m); this.show(u.marks1, [this.quote(this.of(m), 400), field, bad, el('div', { className: 'k-row' },
      el('button', { className: 'k-button k-button-main', on: { click: () => { if (this.save(m, area.value.trim())) this.box.close(); else bad.textContent = u.nosave; } } }, u.save),
      el('button', { className: 'k-button', on: { click: () => { if (area.value.trim() !== m.note && !this.save(m, area.value.trim())) return void (bad.textContent = u.nosave); this.ask(m); } } }, el('span', { className: 'k-icon k-icon-ask' }), u.askai),
      saved && el('button', { className: 'k-button', on: { click: () => { this.remove(m); this.box.close(); } } }, u.unmark))], m.id);
  },
  // The site has no AI of its own, so the question goes to the reader's own assistant.
  ask(m) {
    const u = ui(), r = Search.byId.get(m.id), [area, field] = this.field(u.yourq, '', { rows: 3, placeholder: u.qdefault }), care = el('div', {}), links = [['Claude', 'https://claude.ai/new?q='], ['ChatGPT', 'https://chatgpt.com/?q=']].map(([n, url], i) => [el('a', { className: 'k-button' + (i ? '' : ' k-button-main'), target: '_blank', rel: 'noopener noreferrer', on: { click: () => navigator.clipboard?.writeText(text()).catch(() => {}) } }, u.openin + ' ' + n), url]);
    const text = () => this.prompt(area.value.trim() || u.qdefault, m, r), fill = () => { links.forEach(([a, url]) => a.href = url + encodeURIComponent(text())); care.replaceChildren(...[crisis(area.value)].filter(Boolean)); };
    area.addEventListener('input', fill); fill();
    this.focusOn(m); this.show(u.askai, [this.quote(this.of(m), 400), field, care, el('p', { className: 'k-small' }, u.askhow), el('div', { className: 'k-row' }, links.map(x => x[0]), el('button', { className: 'k-button', on: { click: e => copy(text(), e.target) } }, u.copyq))], m.id);
  },
  prompt(q, m, r) {
    // The whole passage when it is short, or else only the paragraphs with the chosen words.
    const full = r.t.join('\n\n'), near = full.length <= 2500 ? full : m.parts.map(p => r.t[p.i]).join('\n\n').slice(0, 2500);
    return `Question: ${q}\n\nMy question is about these words of Allan Kardec's book: "${this.of(m).slice(0, 1200)}"\n\nAnswer in the language of my question, in short plain sentences. Use only the French passage below. If you quote it, copy the French exactly and translate it. If it does not answer the question, say so. Present this as what Kardec taught, not as proven fact.\n\n[${cite(r)}]\n${near}\n\n${location.origin + location.pathname}#${r.id}`;
  },

  /* The page with all of them */
  text: m => `“${Marks.of(m)}”\n${cite(Search.byId.get(m.id))}${m.note ? '\n' + ui().note + ': ' + m.note : ''}\n${location.origin + location.pathname}#${m.id}`,
  async page() {
    const u = ui(), head = [el('h1', { className: 'k-title-1' }, u.marks), savedNav()]; if (!this.all().length) return el('div', { className: 'k-column' }, head, el('div', { className: 'k-empty' }, el('p', { className: 'k-body' }, u.marknone), el('a', { className: 'k-button k-button-main', href: '#' }, u.books)));
    await loadAll(); const list = this.all().filter(m => Search.byId.has(m.id));
    return el('div', { className: 'k-column' }, head, el('p', { className: 'k-small' }, u.markwhere), el('button', { className: 'k-button copyall', on: { click: e => copy(list.map(this.text).join('\n\n'), e.currentTarget) } }, u.copyall),
      list.map(m => el('div', { className: 'k-result' }, el('a', { href: '#' + m.id }, cite(Search.byId.get(m.id))), el('p', { lang: m.l }, el('span', { className: 'k-mark' }, this.of(m))), m.note && el('div', { className: 'k-note mynote' }, el('p', { className: 'words' }, m.note)), el('div', { className: 'k-actions wordy' }, el('button', { className: 'k-action', on: { click: () => this.edit({ ...m, over: [] }) } }, u.edit), el('button', { className: 'k-action', on: { click: () => this.ask(m) } }, u.askai), el('button', { className: 'k-action', on: { click: () => this.remove(m) } }, u.unmark)))));
  },
  init() {
    let wait; document.addEventListener('selectionchange', () => { clearTimeout(wait); wait = setTimeout(() => this.bar(), 250); });
    for (const k of ['mousedown', 'pointerdown']) $('markbar').addEventListener(k, e => e.preventDefault()); // keeps the words selected
    addEventListener('scroll', () => { if (this.draft && !matchMedia('(pointer: coarse)').matches) { clearTimeout(wait); wait = setTimeout(() => this.bar(), 100); } }, { passive: true });
  }
};
// The links between the two lists that a reader keeps.
const savedNav = () => el('nav', { className: 'saved', ariaLabel: ui().saved }, [['favorites', ui().favs], ['notes', ui().marks]].map(([h, t]) => { const a = el('a', { className: 'k-action', href: '#' + h }, t); if (location.hash === '#' + h) a.setAttribute('aria-current', 'page'); return a; }));
