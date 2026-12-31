// Ready-made translations. They come from the API files on this site, one file for each chapter,
// so a new chapter shows up here as soon as it is added to the translations folder.
// A passage with no translation, or one made from an older French text, stays in French.
const Ready = {
  text: new Map(), files: {},
  json(url) { return this.files[url] ??= fetch('api/v1/' + url).then(r => r.ok ? r.json() : null).catch(() => { delete this.files[url]; return null; }); },
  // The chapters of a book that have a translation in this language: id -> its row in the API.
  async list(bookId, l = lang) { const b = l === 'fr' ? null : await this.json(`${l}/books/${bookId}.json`); return new Map((b?.chapters || []).filter(c => c.url && c.translated > c.outdated).map(c => [c.id, c])); },
  // Loads one chapter. Returns the lowest status in it and whether every passage is translated, or null.
  async load(c, l = lang) {
    const row = (await this.list(c.b, l)).get(c.id), d = row && await this.json(row.url); if (!d) return null;
    const good = d.passages.filter(p => p.text && !p.outdated);
    for (const p of good) { p.text.split('\n\n').forEach((t, i) => this.text.set(l + ':' + p.id + '.' + i, t)); if (p.section) this.text.set(l + ':' + p.id + '.h', p.section); }
    return good.length ? { status: ['machine', 'checked', 'reviewed'].find(s => good.some(p => p.status === s)), all: good.length === d.passages.length } : null;
  },
  get(id, l = lang) { return this.text.get(l + ':' + id); },
  has(r) { return lang !== 'fr' && r.t.every((_, i) => this.get(r.id + '.' + i)); }
};
