// Stops with an error when a color pair is hard to read or a component uses a value that is not a token.
import { readFileSync, readdirSync } from 'node:fs';
import { root, modes, accents, fixed, mix, ratio, groups, densities } from './lib.mjs';
const bad = [], T = 4.5, G = 3;
// [front, backgrounds, lowest ratio]
const page = ['surface', 'surface-soft', 'surface-raised'], all = [...page, 'band'];
const PAIRS = [['ink', [...all, 'highlight', 'success-soft', 'warning-soft', 'danger-soft'], T], ['ink-soft', page, T], ['accent', all, T], ['on-accent', ['accent', 'accent-hover'], T], ['on-shelf', ['shelf'], T], ['focus', all, G], ['line-control', all, G], ...['success', 'warning', 'danger'].map(s => [s, ['surface', 'surface-soft', s + '-soft'], T])];
let n = 0, low = 99, names = Object.keys(modes[0].colors);
for (const m of modes) {
  for (const k of new Set([...names, ...Object.keys(m.colors)])) if (!m.colors[k] || !modes[0].colors[k]) bad.push(`${m.id}: ${k} is not in every mode`);
  for (const a of m.contrast ? [accents[0]] : accents) {
    const c = mix(m, a);
    for (const [front, backs, min] of PAIRS) for (const back of backs) { const need = m.contrast && min === T ? 7 : min, r = ratio(c[front], c[back]); n++; low = min === T ? Math.min(low, r) : low; if (r < need) bad.push(`${m.id} + ${a.id}: ${front} on ${back} is ${r.toFixed(2)}, needs ${need}`); }
  }
}
for (const t of Object.values(fixed)) if (t.name.startsWith('cloth-')) { n++; const r = ratio(fixed.gilt.hex, t.hex); if (r < T) bad.push(`gilt on ${t.name} is ${r.toFixed(2)}`); }
for (const s of groups.type) if (s.value.fontSize.value < 14) bad.push(`${s.name} is smaller than 14px`);
if (groups.size.find(t => t.name === 'target').value.value < 44) bad.push('target is smaller than 44px');
for (const d of densities) for (const t of d.tokens) if (/control/.test(t.css) && t.value.value < 24) bad.push(`${d.id}: ${t.css} is smaller than 24px`);
// Components: tokens only
const css = readFileSync(root + 'components.css', 'utf8').replace(/\/\*[\s\S]*?\*\//g, ''), known = new Set([...readFileSync(root + 'dist/tokens.css', 'utf8').matchAll(/--([\w-]+):/g), ...css.matchAll(/--([\w-]+):/g)].map(m => m[1]).concat('icon', 'cloth', 'value'));
for (const m of css.matchAll(/#[0-9a-f]{3,8}\b|\b(?:rgb|hsl|oklch)a?\(/gi)) bad.push(`components.css has the raw color ${m[0]}`);
for (const m of css.matchAll(/var\(--([\w-]+)/g)) if (!known.has(m[1])) bad.push(`components.css uses --${m[1]}, which does not exist`);
for (const f of readdirSync(root + 'components').filter(f => f.endsWith('.md'))) {
  const t = readFileSync(root + 'components/' + f, 'utf8');
  for (const m of t.matchAll(/class="([^"]*)"/g)) for (const c of m[1].split(/\s+/).filter(c => c.startsWith('k-') && !c.startsWith('k-icon-'))) if (!new RegExp('\\.' + c + '(?![\\w-])').test(css)) bad.push(`${f} uses the class ${c}, which does not exist`);
  for (const m of t.matchAll(/k-icon-(?!lg\b)([\w-]+)/g)) if (!JSON.parse(readFileSync(root + 'icons/icons.json', 'utf8'))[m[1]]) bad.push(`${f} uses the icon ${m[1]}, which does not exist`);
}
const step = t => t.value.value % 4 && bad.push(`${t.css} is not on the 4 px grid`);
for (const g of ['space', 'rhythm', 'layout']) groups[g].forEach(step);
if (bad.length) { console.log(bad.join('\n') + `\n${bad.length} problems.`); process.exit(1); }
console.log(`${n} color pairs pass. The lowest text contrast is ${low.toFixed(2)} to 1.`);
