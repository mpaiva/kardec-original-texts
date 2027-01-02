// Plays the app like a person would, with a real touch screen in a phone-size browser: node test/app.mjs [chromium|webkit|firefox]
import { createRequire } from 'node:module'; import { spawn } from 'node:child_process';
const pw = createRequire(process.env.PW || import.meta.url)('playwright-core'), kind = process.argv[2] || 'chromium', port = 8100 + Math.floor(Math.random() * 800);
const server = spawn('node', ['scripts/serve.mjs', String(port)]); await new Promise((r) => server.stdout.once('data', r));
const browser = await pw[kind].launch(process.env.CHROME && kind === 'chromium' ? { executablePath: process.env.CHROME, args: ['--no-proxy-server'] } : {}), URL0 = 'http://localhost:' + port + '/';
let bad = 0; const ok = (name, v, seen) => { if (!v) bad++; console.log(v ? 'ok  ' : 'FAIL', name, v ? '' : JSON.stringify(seen)); };
const open = async (hash = '', more = {}) => {
  const c = await browser.newContext({ viewport: { width: 390, height: 844 }, hasTouch: true, locale: 'en-US', serviceWorkers: 'block', acceptDownloads: true, ...more }), p = await c.newPage();
  p.on('pageerror', (e) => ok('no page error', false, e.message)); p.on('console', (m) => m.type() === 'error' && ok('no console error', false, m.text()));
  await p.goto(URL0 + hash); await p.waitForSelector('#shown:not([hidden])');
  const V = async () => Number(await p.textContent('#num')), rest = async () => { await p.evaluate(() => { window.v0 = null; }); await p.waitForTimeout(60); await p.waitForFunction(() => { const v = document.querySelector('#num').textContent + document.querySelector('#ticks').getAttribute('transform'); const same = v === window.v0; window.v0 = v; return same; }, null, { polling: 150 }); return V(); };
  const drag = async (x0, x1, n = 6, hold = 0) => { await p.mouse.move(x0, 690); await p.mouse.down(); for (let i = 1; i <= n; i++) { await p.mouse.move(x0 + (x1 - x0) * i / n, 690); await p.waitForTimeout(12); } await p.waitForTimeout(hold); await p.mouse.up(); };
  const go = async (n) => { await p.click('#num'); await p.fill('#typed', String(n)); await p.keyboard.press('Enter'); await p.waitForFunction((x) => document.querySelector('#num').textContent === x && !document.documentElement.classList.contains('passing'), String(n)); return rest(); };
  return { c, p, V, rest, drag, go };
};
const tests = {
  async shortcut() {
    const { c, p } = await open('#300'), focused = () => p.evaluate(() => document.querySelector('#list').open && document.activeElement.id === 'query');
    await p.keyboard.press('Meta+k'); ok('command K opens the search', await focused()); await p.keyboard.type('jesus'); await p.keyboard.press('Meta+k'); ok('again: the words are selected', await p.evaluate(() => getSelection().toString() === 'jesus' || document.activeElement.selectionEnd === 5 && document.activeElement.selectionStart === 0));
    await p.keyboard.press('Escape'); await p.keyboard.press('Escape'); await p.waitForTimeout(200); ok('escape empties the field, then closes it', !(await focused())); await p.keyboard.press('Control+k'); ok('control K too', await focused()); await p.keyboard.press('Escape'); await p.waitForTimeout(200);
    await p.click('#openMenu'); await p.keyboard.press('Control+k'); await p.waitForTimeout(300); ok('from the menu', await focused() && !(await p.isVisible('#menu'))); await p.keyboard.press('Escape'); await p.waitForTimeout(200); ok('one step back closes it', !(await p.$('dialog[open]'))); await c.close();
  },
  async sky() {
    const look = async (p) => (await p.screenshot({ clip: { x: 0, y: 100, width: 390, height: 380 } })).toString('base64'), lively = async (p) => { const a = await look(p); await p.waitForTimeout(700); return a !== await look(p); };
    // The test browser may have no graphics chip, so the app is told to take what there is.
    const force = () => { const g = HTMLCanvasElement.prototype.getContext; HTMLCanvasElement.prototype.getContext = function (t, o) { return g.call(this, t, t === 'webgl' ? { ...o, failIfMajorPerformanceCaveat: false } : o); }; const x = WebGLRenderingContext.prototype.getExtension; WebGLRenderingContext.prototype.getExtension = function (n) { return n === 'WEBGL_debug_renderer_info' ? null : x.call(this, n); }; };
    const { c, p, go, drag, rest } = await open(); await c.addInitScript(force); await p.reload(); await p.waitForSelector('#live.live', { timeout: 20000 }); await p.waitForTimeout(1200); ok('the sky moves', await lively(p)); await go(300); await drag(330, 60); const far = await rest(); ok('a flick still coasts', far > 340, far);
    await p.click('#openMenu'); await p.waitForTimeout(500); ok('switch is on', await p.isChecked('#moving')); await p.click('#moving'); await p.click('#menu .close'); await p.waitForTimeout(1300); ok('the sky stands still when switched off', !(await lively(p)) && !(await p.$('#live.live')));
    await p.reload(); await p.waitForSelector('#shown:not([hidden])'); await p.waitForTimeout(1200); ok('the choice is kept', !(await p.$('#live.live')));
    await p.click('#openMenu'); await p.click('#moving'); await p.click('#menu .close'); await p.waitForSelector('#live.live', { timeout: 20000 }); await go(1000); ok('moves again, at the sunrise too', await lively(p));
    await p.evaluate(() => { window.lose = document.querySelector('#live').getContext('webgl').getExtension('WEBGL_lose_context'); window.lose.loseContext(); }); await p.waitForTimeout(300); ok('still picture when the graphics go away', !(await p.$('#live.live'))); await p.evaluate(() => window.lose.restoreContext()); ok('and back', !!(await p.waitForSelector('#live.live', { timeout: 20000 }))); await c.close();
    const q = await open('', { reducedMotion: 'reduce' }); await q.p.waitForTimeout(800); ok('less motion: the sky stays still', !(await q.p.$('#live.live'))); await q.c.close();
    const n = await open(); await n.c.addInitScript(() => { const g = HTMLCanvasElement.prototype.getContext; HTMLCanvasElement.prototype.getContext = function (t, o) { return t === 'webgl' ? null : g.call(this, t, o); }; }); await n.p.reload(); await n.p.waitForSelector('#shown:not([hidden])'); await n.p.waitForTimeout(600); await n.p.click('#openMenu'); ok('no graphics: still picture and no switch', !(await n.p.isVisible('#skyRow')) && !(await n.p.$('#live.live'))); await n.c.close();
  },
  async dial() {
    const { c, p, V, rest, drag, go } = await open(); ok('first visit starts at 1', await V() === 1, await V());
    await p.click('#next'); ok('next', await rest() === 2); await p.click('#prev'); ok('previous', await rest() === 1); ok('no previous at 1', await p.isDisabled('#prev'));
    await go(300); await drag(250, 120, 10, 150); const a = await rest(); ok('slow drag moves a little', a > 302 && a < 330, a);
    await drag(330, 60); await p.waitForTimeout(200); ok('chapter shows while fast', await p.isVisible('#passing')); const b = await rest(); ok('a flick goes far', b > a + 60, [a, b]); ok('question is back', await p.isVisible('#question'));
    await p.mouse.click(260, 676); ok('tap on the rim', await rest() > b, [b, await V()]);
    await go(1019); ok('no next at 1019', await p.isDisabled('#next')); await drag(330, 60); ok('stays at 1019', await rest() === 1019);
    await p.click('#num'); await p.fill('#typed', '1020'); await p.keyboard.press('Enter'); ok('1020 refused', (await p.textContent('#gotoError')).includes('1 to 1019')); await p.click('#goto .close'); ok('closed', !(await p.isVisible('#goto')));
    await go(1011); ok('1011 explained', (await p.textContent('#question')).includes('no question 1011')); ok('1011 has no answer bar, heart or card', !(await p.isVisible('#bar')) && await p.isDisabled('#heart') && await p.isDisabled('#openCard'));
    await go(945); ok('help line at 945', await p.isVisible('#care')); await go(958); ok('no help line at 958', !(await p.isVisible('#care')));
    await p.evaluate(() => { const b = document.querySelector('#band'); b.value = 500; b.dispatchEvent(new Event('input')); }); await p.waitForTimeout(400); ok('ruler', await rest() === 500);
    ok('number is in the address', p.url().endsWith('#500'), p.url()); await p.reload(); await p.waitForSelector('#shown:not([hidden])'); ok('reload keeps the place', await V() === 500); await p.goto(URL0 + '?x=1'); await p.waitForSelector('#shown:not([hidden])'); ok('opens at the last question', await V() === 500);
    await c.close();
  },
  async random() {
    const { c, p, V } = await open('#700', { reducedMotion: 'reduce' }), skip = new Set([59, 205, 455, 604, 872, 930, 1011, ...Array.from({ length: 14 }, (_, i) => 100 + i)]), seen = new Set(); let worst = 0;
    for (let i = 0; i < 300; i++) { await p.evaluate(() => document.querySelector('#random').click()); const n = await V(); seen.add(n); if (skip.has(n)) worst = n; } ok('300 random: only questions', !worst, worst); ok('random is spread', seen.size > 220 && Math.min(...seen) < 60 && Math.max(...seen) > 960, seen.size); await c.close();
  },
  async answers() {
    const { c, p, go, rest } = await open('#919'); ok('answer starts closed', !(await p.isVisible('#answer'))); await p.click('#toggle'); ok('answer opens', await p.isVisible('#answer')); ok('source line', (await p.textContent('#sourceText')).includes('AI'));
    const en = await p.textContent('#question'); await p.evaluate(() => document.querySelector('#french').click()); ok('French one tap away', (await p.textContent('#question')) !== en && (await p.textContent('#sourceText')).includes('original')); await p.evaluate(() => document.querySelector('#french').click()); ok('back to English', await p.textContent('#question') === en);
    await p.evaluate(() => { document.querySelector('#main').scrollTop = 400; }); await p.waitForTimeout(500); ok('dial lowers while reading', await p.evaluate(() => document.documentElement.classList.contains('tucked'))); await p.evaluate(() => { document.querySelector('#main').scrollTop = 300; }); await p.waitForTimeout(400); ok('and comes back', !(await p.evaluate(() => document.documentElement.classList.contains('tucked'))));
    ok('link to the chapter', (await p.getAttribute('#whole', 'href')).endsWith('spirits-livre-3-chapitre-12-n919'));
    await p.evaluate(() => { document.querySelector('#main').scrollTop = 0; }); await p.click('#next'); await rest(); ok('next question is closed again', !(await p.isVisible('#answer')));
    await p.check('#always'); await p.click('#next'); await rest(); ok('always show', await p.isVisible('#answer')); await p.reload(); await p.waitForSelector('#shown:not([hidden])'); ok('always show is remembered', await p.isVisible('#answer')); await p.click('#toggle'); ok('closing turns it off', !(await p.isChecked('#always')));
    await go(100); ok('text items say so', (await p.textContent('#toggleText')) === 'Read the text'); await c.close();
  },
  async search() {
    const { c, p, V, rest, drag } = await open('#63'); await p.click('#openSearch'); ok('examples', (await p.locator('#examples button').count()) === 7); await p.fill('#query', 'JÉSUS'); ok('accents and capitals do not matter', (await p.textContent('#listNote')) === '25 questions', await p.textContent('#listNote'));
    await p.fill('#query', 'zzzz'); ok('nothing found', (await p.textContent('#listNote')).includes('No question')); await p.fill('#query', '(.*'); ok('odd signs are safe', (await p.textContent('#listNote')).includes('No question')); await p.fill('#query', 'god'); const total = parseInt(await p.textContent('#listNote')); ok('starts with 40 rows', (await p.locator('#results button').count()) < total);
    for (let i = 0; i < 20; i++) { await p.evaluate(() => { const s = document.querySelector('#list .scroll'); s.scrollTop = s.scrollHeight; }); await p.waitForTimeout(60); } ok('the whole list loads', (await p.locator('#results button').count()) === total, [total, await p.locator('#results button').count()]);
    await p.fill('#query', 'jesus'); await p.locator('#results button', { hasText: '625' }).first().click(); await p.waitForSelector('#dialHead:not([hidden])'); ok('dial holds the result', await V() === 625); await p.click('#next'); ok('next result', await rest() === 626); await drag(300, 120, 8, 120); const list = [194,222,275,469,625,626,627,632,646,647,664,764,816,841,872,879,882,886,887,888,903,918,926,937,1009]; ok('drag stays in the list', list.includes(await rest()) && await V() > 626, await V());
    await p.click('#backToList'); ok('search is still there', await p.inputValue('#query') === 'jesus'); await p.goBack(); ok('back closes it', !(await p.isVisible('#list'))); const n = await V(); await p.click('#clearFilter'); ok('whole book again, same question', await V() === n && await p.isVisible('#head')); await p.click('#next'); ok('next in the book', await rest() === n + 1); await c.close();
  },
  async saved() {
    const { c, p, V, go, rest } = await open('#132'); await p.click('#heart'); await go(266); await p.click('#heart'); await go(5); await p.click('#heart'); await p.click('#heart'); await p.reload(); await p.waitForSelector('#shown:not([hidden])');
    await p.click('#openMenu'); ok('two saved, kept after reload', (await p.textContent('#savedCount')) === '2'); await p.click('#openSaved'); await p.waitForSelector('#list[open]'); ok('saved list', (await p.locator('#results b').allTextContents()).join() === '132,266'); await p.click('#putOnDial'); await p.waitForSelector('#dialHead:not([hidden])'); ok('saved on the dial', await V() === 132); await p.click('#next'); ok('next saved', await rest() === 266);
    await p.click('#clearFilter'); await p.click('#openMenu'); await p.locator('#chapters button').last().click(); await p.waitForFunction(() => document.querySelector('#num').textContent === '958'); ok('chapter jump', await rest() === 958);
    await p.click('#openMenu'); await p.click('#larger'); await p.click('#larger'); ok('larger text', await p.evaluate(() => document.documentElement.style.getPropertyValue('--size')) === '1.3'); await p.keyboard.press('Escape'); await p.waitForTimeout(100); ok('Escape closes', !(await p.isVisible('#menu')));
    await p.click('#openMenu'); await p.click('#langs [lang=fil]'); await p.waitForFunction(() => document.querySelector('#toggleText').textContent === 'Basahin ang sagot'); ok('Filipino', await p.evaluate(() => document.documentElement.lang) === 'fil'); await p.goBack(); ok('back closes the menu', !(await p.isVisible('#menu'))); await c.close();
  },
  async card() {
    const { c, p } = await open('#625'); await p.evaluate(() => { navigator.canShare = undefined; }); await p.click('#openCard'); await p.waitForSelector('#share:enabled'); const size = () => p.evaluate(async () => { const i = document.querySelector('#picture'); await i.decode(); return i.naturalWidth + 'x' + i.naturalHeight; }); ok('square picture', await size() === '1080x1080'); await p.click('[data-shape=story]'); await p.waitForSelector('#share:enabled'); ok('story picture', await size() === '1080x1920');
    const [d] = await Promise.all([p.waitForEvent('download'), p.click('#share')]); ok('picture saved', d.suggestedFilename() === 'TheKardecCode-625-story.png', d.suggestedFilename()); await p.click('#card .close');
    await p.evaluate(() => { navigator.canShare = () => true; navigator.share = async (x) => { window.sent = x; }; }); await p.click('#openCard'); await p.waitForSelector('#share:enabled'); ok('button says Share', (await p.textContent('#share')) === 'Share'); await p.click('#share'); await p.waitForFunction(() => window.sent); ok('phone share menu gets the picture and a link', await p.evaluate(() => window.sent.files[0].type === 'image/png' && window.sent.files[0].size > 50000 && window.sent.text.endsWith('/code/#625'))); await c.close();
  },
  async languages() {
    await Promise.all([['pt-BR', 'Ler a resposta'], ['fil-PH', 'Basahin ang sagot'], ['tl', 'Basahin ang sagot'], ['fr-FR', 'Lire la réponse'], ['de-DE', 'Read the answer']].map(async ([locale, t]) => { const { c, p } = await open('#149', { locale }); ok('phone in ' + locale, (await p.textContent('#toggleText')) === t, await p.textContent('#toggleText')); await c.close(); }));
    const { c, p } = await open('#99999'); ok('a bad address starts at 1', (await p.textContent('#num')) === '1'); await c.close();
  },
  async offline() {
    if (kind !== 'chromium') return; const { c, p } = await open('#63', { serviceWorkers: 'allow' }); await p.evaluate(() => navigator.serviceWorker.ready); await p.waitForFunction(async () => { const k = await caches.keys(); return k.length === 1 && (await (await caches.open(k[0])).keys()).length > 20; }); await c.setOffline(true); server.kill(); await p.reload(); await p.waitForSelector('#shown:not([hidden])'); ok('opens without internet', (await p.textContent('#num')) === '63');
    await p.click('#openMenu'); await p.click('#langs [lang=pt]'); await p.waitForFunction(() => document.querySelector('#toggleText').textContent === 'Ler a resposta'); await p.goBack(); ok('another language without internet', (await p.textContent('#question')).length > 20); await p.click('#openCard'); await p.waitForSelector('#share:enabled'); ok('card without internet', true); await c.close();
  }
};
const only = process.argv[3], names = Object.keys(tests).filter((n) => !only || n === only), run = async (n) => { try { await tests[n](); } catch (e) { ok(n, false, e.message.slice(0, 300)); } };
for (let i = 0; i < names.length - 1; i += 4) await Promise.all(names.slice(i, Math.min(i + 4, names.length - 1)).map(run)); await run(names.at(-1));
await browser.close(); server.kill(); console.log(bad ? bad + ' FAILED' : 'all passed'); process.exit(bad ? 1 : 0);
