// Draws the picture of one question: the sky of that question above, the question on mint below.
import { LAST } from './book.js';
const W = 1080, PAD = 66, NAVY = '#000747';
let sky;
const loadSky = () => sky ||= new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = () => { sky = null; no(new Error('sky')); }; i.src = 'img/sky.webp'; });
function lines(c, text, width) {
  const out = []; let line = '';
  for (const w of text.split(/ +/)) { const t = line ? line + ' ' + w : w; if (line && c.measureText(t).width > width) { out.push(line); line = w; } else line = t; }
  return [...out, line];
}
// A very long question is cut at the end of a sentence, and […] shows it.
export const shorten = (q, max) => { if (q.length <= max) return q; const end = Math.max(...['. ', '? ', '! ', '; '].map((s) => q.lastIndexOf(s, max - 20))); return q.slice(0, end > 0 ? end + 1 : q.lastIndexOf(' ', max - 20)) + ' […]'; };
export async function draw(n, question, shape) {
  const H = shape === 'story' ? 1920 : 1080, img = await loadSky(), font = (s) => 'italic 400 ' + s + 'px Gelasio, Georgia, serif';
  await Promise.all([document.fonts.load(font(60)), document.fonts.load('300 60px Montserrat'), document.fonts.load('700 60px Montserrat')]);
  const canvas = document.createElement('canvas'); canvas.width = W; canvas.height = H; const c = canvas.getContext('2d');
  const text = shorten(question, 420), room = H * (shape === 'story' ? .5 : .68); let size = shape === 'story' ? 84 : 74, ls;
  for (; ; size -= 2) { c.font = font(size); ls = lines(c, text, W - 2 * PAD); if (size <= 34 || ls.length * size * 1.34 + 250 <= room) break; }
  const lh = size * 1.34, foot = shape === 'story' ? 190 : 0, panel = Math.round(ls.length * lh + 250 + foot), top = H - panel;
  // The sky is as tall as its space and a little more, so the mountains stay in the picture.
  const h = Math.max(top / .86, W / 4), w = h * img.width / img.height, k = Math.max(1, W / w);
  c.drawImage(img, -(n - 1) / (LAST - 1) * (w * k - W), 0, w * k, h * k);
  c.fillStyle = '#8cedd8'; c.fillRect(0, top, W, panel);
  c.fillStyle = NAVY; c.textBaseline = 'alphabetic'; c.font = font(size); ls.forEach((l, i) => c.fillText(l, PAD, top + 62 + size * .86 + i * lh));
  const base = H - 62 - foot; c.font = '400 100px Montserrat'; if ('letterSpacing' in c) c.letterSpacing = '-4px'; c.fillText(String(n), PAD - 4, base);
  if ('letterSpacing' in c) c.letterSpacing = '-1.5px';
  let x = W - PAD; for (const [t, weight] of [['Code', 300], ['Kardec', 700], ['The', 300]]) { c.font = weight + ' 56px Montserrat'; x -= c.measureText(t).width; c.fillText(t, x, base); }
  const blob = await new Promise((ok) => canvas.toBlob(ok, 'image/png')); if (!blob) throw new Error('no picture');
  return new File([blob], 'TheKardecCode-' + n + (shape === 'story' ? '-story' : '') + '.png', { type: 'image/png' });
}
