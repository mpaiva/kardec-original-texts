// Reads the token files and gives every other script the same resolved values.
import { readFileSync, readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
export const root = fileURLToPath(new URL('../', import.meta.url));
const read = f => JSON.parse(readFileSync(root + 'tokens/' + f, 'utf8'));
const list = d => readdirSync(root + 'tokens/' + d).filter(f => f.endsWith('.tokens.json')).map(f => f.replace('.tokens.json', ''));
const inOrder = (names, first) => [...first.filter(n => names.includes(n)), ...names.filter(n => !first.includes(n))];
export const META = 'dev.kardec';
const primitives = read('primitives.tokens.json');

// Turns the nested groups into a flat list. "$type" and values are inherited as the format says.
function flat(node, path = [], type) {
  type = node.$type || type;
  if ('$value' in node) return [{ path, type, value: node.$value, about: node.$description || '', extra: node.$extensions?.[META] || {} }];
  return Object.entries(node).filter(([k]) => !k.startsWith('$')).flatMap(([k, v]) => flat(v, [...path, k], type));
}
const primList = flat(primitives), prim = new Map(primList.map(t => [t.path.join('.'), t.value]));
const color = (v, from) => { if (typeof v !== 'string') return v; const p = prim.get(v.slice(1, -1)); if (!p) throw new Error(`${from}: nothing is called ${v}`); return p; };
export const hex = v => v.hex + (v.alpha < 1 ? Math.round(v.alpha * 255).toString(16).padStart(2, '0') : '');
const colors = (node, from) => Object.fromEntries(flat(node).map(t => [t.path.at(-1), { ...t, name: t.path.at(-1), alias: typeof t.value === 'string' ? t.value.slice(11, -1).replace(/\./g, '-') : null, hex: hex(color(t.value, from + '/' + t.path.at(-1))) }]));

export const base = read('base.tokens.json');
export const raw = primList.map(t => ({ name: t.path.slice(1).join('-'), hex: hex(t.value) }));
export const fixed = colors(base.color, 'base'); // book cloths, gilt and scrim
export const groups = Object.fromEntries(['space', 'rhythm', 'layout', 'radius', 'size', 'duration', 'ease', 'layer', 'opacity', 'breakpoint', 'font', 'weight', 'tracking', 'type', 'shadow'].map(g => [g, flat(base[g]).map(t => ({ ...t, name: t.path.at(-1), css: g + '-' + t.path.at(-1) }))]));
export const modes = inOrder(list('modes'), ['light', 'dark', 'paper', 'contrast-light', 'contrast-dark']).map(id => { const f = read(`modes/${id}.tokens.json`); return { id, name: f.$extensions[META].name, about: f.$description, colors: colors(f.color, id), dark: id.endsWith('dark'), contrast: id.startsWith('contrast') }; });
export const accents = inOrder(list('accents'), ['blue', 'spirits', 'mediums', 'gospel', 'heaven', 'genesis', 'what-is']).map(id => { const f = read(`accents/${id}.tokens.json`); return { id, name: f.$extensions[META].name, about: f.$description, light: f.light ? colors(f.light.color, id) : {}, dark: f.dark ? colors(f.dark.color, id) : {} }; });
export const densities = list('density').map(id => ({ id, about: read(`density/${id}.tokens.json`).$description, tokens: flat(read(`density/${id}.tokens.json`)).map(t => ({ ...t, css: t.path.join('-') })) }));

// The one rule for mixing. High contrast ignores accents. Paper keeps its own warm quiet areas.
export function mix(mode, accent) {
  const own = Object.fromEntries(Object.entries(mode.colors).map(([k, t]) => [k, t.hex]));
  if (mode.contrast) return own;
  for (const [k, t] of Object.entries(mode.dark ? accent.dark : accent.light)) if (!(mode.id === 'paper' && k === 'surface-soft')) own[k] = t.hex;
  return own;
}
export const accentKeys = [...new Set(accents.flatMap(a => [...Object.keys(a.light), ...Object.keys(a.dark)]))];
export const lum = h => { const [r, g, b] = [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255).map(c => c <= .04045 ? c / 12.92 : ((c + .055) / 1.055) ** 2.4); return .2126 * r + .7152 * g + .0722 * b; };
export const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((m, n) => n - m); return (x + .05) / (y + .05); };
