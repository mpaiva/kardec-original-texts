// Makes the files of the "Design System" page on claude.ai from the same sources.
// node scripts/page.mjs <folder>
import { mkdirSync, writeFileSync, copyFileSync, readFileSync } from 'node:fs';
import { dirname } from 'node:path';
import { root, raw, fixed, groups, modes, hex } from './lib.mjs';
import { extras, iconCss } from './build.mjs';
import { parts } from './parts.mjs';
const to = process.argv[2]; if (!to) throw new Error('Say which folder to write to.');
const put = (f, t) => { mkdirSync(dirname(`${to}/project/${f}`), { recursive: true }); writeFileSync(`${to}/project/${f}`, t); };
const px = d => d.value ? d.value + d.unit : '0px', list = (g, f) => ({ tokens: groups[g].map(t => ({ name: t.css, value: f(t), usage: t.about })) });
const byMode = f => Object.fromEntries(modes.map(m => [m.id, f(m)])), names = Object.keys(modes[0].colors);
const color = [
  ...names.map(n => ({ name: n, value: byMode(m => m.colors[n].alias ? `{${m.colors[n].alias}}` : m.colors[n].hex), usage: modes[0].colors[n].about })),
  ...Object.values(fixed).map(t => ({ name: t.name, value: { light: t.alias ? `{${t.alias}}` : t.hex }, usage: t.about })),
  ...raw.map(t => ({ name: t.name, value: { light: t.hex }, usage: 'Raw color. Screens never use it by name. Modes and accents point to it.' }))];
const shadow = v => v.map(s => `${px(s.offsetX)} ${px(s.offsetY)} ${px(s.blur)} ${px(s.spread)} ${hex(s.color)}`).join(', ');
const stack = t => t.value.map(f => f.includes(' ') ? `"${f}"` : f).join(', ');
const SAMPLE = { display: 'Read Allan Kardec in his own words', 'title-1': 'General elements of the universe', 'title-2': 'Explore by topic', 'title-3': 'Text and page', topic: 'Life after death', lead: 'Six books, from the original French editions.', body: 'Start here. Questions and answers about God, the soul, reincarnation and how to live.', label: 'Ask', small: '2nd edition, 1860', tab: 'Show French', reading: '1. What is God?', 'reading-note': '(1) The text placed between quotation marks after the questions is the very answer given by the Spirits.', 'reading-summary': 'God and the infinite.', 'body-lg': 'The Spirits\' Book is the place to begin.', code: '--accent' };
const styles = keys => groups.type.filter(t => keys.test(t.name)).map(t => ({ name: t.name, family: t.value.fontFamily.slice(6, -1), fontSize: px(t.value.fontSize), lineHeight: t.value.lineHeight, fontWeight: t.value.fontWeight, ...(t.extra.style && { fontStyle: t.extra.style }), sample: SAMPLE[t.name], usage: t.about + (t.extra.wide ? ` On screens of 600 px and wider it is ${t.extra.wide} px.` : '') }));
const tokens = { name: 'Kardec', version: 1,
  color: { themes: modes.map(m => ({ id: m.id, name: m.name })), tokens: color },
  type: { fonts: [['Bricolage Grotesque', 'BricolageGrotesque', '200 800'], ['Public Sans', 'PublicSans', '100 900'], ['Literata', 'Literata', '200 900'], ['Literata', 'Literata-Italic', '200 900', 'italic'], ['JetBrains Mono', 'JetBrainsMono', '100 800']].map(([family, f, weight, style = 'normal']) => ({ family, file: `fonts/${f}.woff2`, weight, style })),
    families: Object.fromEntries(groups.font.map(t => [t.name, stack(t)])),
    groups: [{ name: 'Headings', family: 'display', styles: styles(/^(display|title)/) }, { name: 'Interface', family: 'ui', styles: styles(/^(topic|lead|body|label|small|tab)/) }, { name: 'Reading', family: 'read', styles: styles(/^reading/) }, { name: 'Code', family: 'mono', styles: styles(/^code/) }] },
  spacing: { tokens: [...list('space', t => px(t.value)).tokens, ...list('rhythm', t => px(t.value)).tokens, ...list('layout', t => px(t.value)).tokens] }, radius: list('radius', t => px(t.value)), shadow: list('shadow', t => shadow(t.value)), size: list('size', t => px(t.value)), duration: list('duration', t => t.value.value + 's'), ease: list('ease', t => `cubic-bezier(${t.value.join(', ')})`), layer: list('layer', t => String(t.value)), opacity: list('opacity', t => String(t.value)), weight: list('weight', t => String(t.value)), tracking: list('tracking', t => px(t.value)) };
put('tokens.json', JSON.stringify(tokens, null, 1));
// tokens.css, laid out as the page writes it
const css = v => v.startsWith('{') ? `var(--${v.slice(1, -1)})` : v, rows = (sel, r) => `${sel} {\n${r.map(x => '  ' + x).join('\n')}\n}\n`, first = modes[0].id;
put('tokens.css', '/* Kardec — generated from tokens.json */\n' + rows(`:root, [data-theme="${first}"]`, [...color.map(t => `--${t.name}: ${css(t.value[first])};`), ...tokens.shadow.tokens.map(t => `--${t.name}: ${t.value};`)])
  + modes.slice(1).map(m => rows(`[data-theme="${m.id}"]`, color.filter(t => t.value[m.id] || t.value[first].startsWith('{')).map(t => `--${t.name}: ${css(t.value[m.id] || t.value[first])};`))).join('')
  + rows(':root', [...['spacing', 'radius', 'size', 'duration', 'ease', 'layer', 'opacity', 'weight', 'tracking'].flatMap(g => tokens[g].tokens.map(t => `--${t.name}: ${t.value};`)), ...groups.font.map(t => `--font-${t.name}: ${stack(t)};`)])
  + tokens.type.groups.flatMap(g => g.styles).map(s => rows('.' + s.name, [`font-family: var(--font-${s.family});`, `font-size: ${s.fontSize};`, `line-height: ${s.lineHeight};`, `font-weight: ${s.fontWeight};`, ...(s.fontStyle ? [`font-style: ${s.fontStyle};`] : [])])).join('')
  + tokens.type.fonts.map(f => `@font-face { font-family: "${f.family}"; src: url("${f.file}") format("woff2"); font-weight: ${f.weight}; font-style: ${f.style}; font-display: swap; }\n`).join(''));
put('components/bundle.css', '/* Accents, type and density, then the components. */\n:root { --reading-scale: 1; }\n' + modes.map(m => `[data-theme="${m.id}"] { color-scheme: ${m.dark ? 'dark' : 'light'}; }\n`).join('') + extras + readFileSync(root + 'components.css', 'utf8') + '/* Icons: Lucide, ISC license. */\n' + iconCss);
put('README.md', readFileSync(root + 'GUIDE.md', 'utf8').replace(/^# .*\n\n/, ''));
for (const f of ['BricolageGrotesque', 'PublicSans', 'Literata', 'Literata-Italic', 'JetBrainsMono']) { mkdirSync(`${to}/project/fonts`, { recursive: true }); copyFileSync(`${root}fonts/${f}.woff2`, `${to}/project/fonts/${f}.woff2`); }
for (const p of parts) {
  put(`components/${p.name}/README.md`, `# ${p.name}\n\n${p.doc}\n`);
  put(`components/${p.name}/preview.html`, `<!-- @dsCard group="${p.group}" height=${p.height} -->\n<!doctype html>\n<html lang="en">\n<head><meta charset="utf-8"><title>${p.name}</title><style>body{margin:0;padding:16px}</style></head>\n<body class="k-page">\n${p.html}\n</body>\n</html>\n`);
}
put('components/Cover/preview.html', readFileSync(root + 'scripts/cover.html', 'utf8'));
console.log(`${parts.length} components, ${color.length} colors`);
