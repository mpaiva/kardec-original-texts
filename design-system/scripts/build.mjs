// Makes everything in dist/ from the token files and components.css. No packages to install.
// node scripts/build.mjs          writes dist/
// node scripts/build.mjs --check  only says whether dist/ is up to date
import { mkdirSync, writeFileSync, readFileSync, existsSync } from 'node:fs';
import { dirname } from 'node:path';
import { parts } from './parts.mjs';
import { root, raw, fixed, groups, modes, accents, densities, mix, accentKeys, hex } from './lib.mjs';
const NOTE = 'Made by scripts/build.mjs from the files in tokens/. Change those, not this file.';
const out = {}, rem = n => +(n / 16).toFixed(4) + 'rem', px = d => d.value === 0 ? '0' : d.value + d.unit;
const camel = s => s.replace(/-([a-z0-9])/g, (_, c) => c.toUpperCase()), pascal = s => camel('-' + s);
const block = (sel, rows) => `${sel} {\n${rows.map(r => '  ' + r).join('\n')}\n}\n`;
const vars = o => Object.entries(o).map(([k, v]) => `--${k}: ${v};`);
const shadow = v => v.map(s => `${px(s.offsetX)} ${px(s.offsetY)} ${px(s.blur)} ${px(s.spread)} ${hex(s.color)}`).join(', ');
const fontOf = t => t.value.fontFamily.slice(6, -1), quote = f => f.includes(' ') ? `"${f}"` : f;
const typeVar = (t, size, line = t.value.lineHeight) => `--type-${t.name}: ${t.extra.style ? t.extra.style + ' ' : ''}${t.value.fontWeight} ${rem(size)}/${line} var(--font-${fontOf(t)});`;

/* CSS */
const cssValue = { space: t => px(t.value), rhythm: t => px(t.value), layout: t => px(t.value), opacity: t => t.value, weight: t => t.value, tracking: t => px(t.value), radius: t => px(t.value), size: t => px(t.value), breakpoint: t => px(t.value), duration: t => t.value.value + 's', ease: t => `cubic-bezier(${t.value})`, layer: t => t.value, font: t => t.value.map(quote).join(', '), shadow: t => shadow(t.value) };
const everywhere = Object.entries(cssValue).filter(([g]) => g !== 'breakpoint').flatMap(([g, f]) => groups[g].map(t => `--${t.css}: ${f(t)};`));
const scheme = m => 'color-scheme: ' + (m.dark ? 'dark' : 'light') + ';';
const modeRows = m => [scheme(m), ...vars(mix(m, accents[0]))];
const accentRows = (m, a) => { const c = mix(m, a); return vars(Object.fromEntries(accentKeys.map(k => [k, c[k]]))); };
const M = Object.fromEntries(modes.map(m => [m.id, m])), DEVICE = ':root[data-theme="device"]', auto = [['(prefers-color-scheme: dark)', 'dark', [DEVICE]], ['(prefers-contrast: more)', 'contrast-light', [':root:not([data-theme])', DEVICE]], ['(prefers-contrast: more) and (prefers-color-scheme: dark)', 'contrast-dark', [DEVICE]]];
const indent = s => s.trimEnd().replace(/^/gm, '  ') + '\n';
const TYPE = ':root, [data-theme], [data-accent]';
const themeCss = [
  block(':root, [data-theme="light"]', modeRows(M.light)),
  ...modes.filter(m => m.id !== 'light').map(m => block(`[data-theme="${m.id}"]`, modeRows(m))),
  '/* Light is the default. Only data-theme="device" follows the light or dark setting of the device. High contrast is kept in both. */\n',
  ...auto.map(([q, id, sel]) => `@media ${q} {\n${indent(block(sel.join(', '), modeRows(M[id])))}}\n`)].join('');
const accentCss = accents.map(a => [
  block(`[data-accent="${a.id}"]`, accentRows(M.light, a)),
  ...modes.filter(m => m.id !== 'light').map(m => block(`[data-theme="${m.id}"][data-accent="${a.id}"], [data-theme="${m.id}"] [data-accent="${a.id}"]:not([data-theme])`, accentRows(m, a))),
  ...auto.map(([q, id, sel]) => `@media ${q} {\n${indent(block(sel.flatMap(s => [`${s}[data-accent="${a.id}"]`, `${s} [data-accent="${a.id}"]:not([data-theme])`]).join(', '), accentRows(M[id], a)))}}\n`)].join('')).join('');
const typeCss = block(TYPE, groups.type.map(t => typeVar(t, t.value.fontSize.value))) + `@media (min-width: ${px(groups.breakpoint.find(t => t.name === 'medium').value)}) {\n${indent(block(TYPE, groups.type.filter(t => t.extra.wide).map(t => typeVar(t, t.extra.wide, t.extra.wideLine))))}}\n`;
const densityCss = densities.map(d => block(`[data-density="${d.id}"]`, d.tokens.map(t => `--${t.css}: ${px(t.value)};`))).join('');
const fixedCss = block(':root', [...vars(Object.fromEntries(Object.values(fixed).map(t => [t.name, t.hex]))), ...everywhere, '--reading-scale: 1;']);
const head = `/* Kardec design tokens. ${NOTE} */\n`;
out['tokens.css'] = head + fixedCss + themeCss + '/* Accents. Put data-accent on the same element as data-theme, or on anything inside it. */\n' + accentCss + typeCss + densityCss;
export const extras = accentCss + typeCss + densityCss; // what the design system page needs beside its own tokens.css
const components = readFileSync(root + 'components.css', 'utf8'), icons = existsSync(root + 'icons/icons.json') ? JSON.parse(readFileSync(root + 'icons/icons.json', 'utf8')) : {};
const svg = body => `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='#000' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'>${body}</svg>`;
export const iconCss = Object.entries(icons).map(([n, body]) => `.k-icon-${n} { --icon: url("data:image/svg+xml,${encodeURIComponent(svg(body.replace(/"/g, "'"))).replace(/%20/g, ' ').replace(/%3D/g, '=').replace(/%3A/g, ':').replace(/%2F/g, '/').replace(/'/g, '%27')}"); }`).join('\n') + '\n';
out['kardec.css'] = out['tokens.css'] + components + '/* Icons: Lucide, ISC license. */\n' + iconCss;
out['theme.js'] = readFileSync(root + 'theme.js', 'utf8');
for (const [n, body] of Object.entries(icons)) out[`icons/${n}.svg`] = `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${body}</svg>\n`;
out['tailwind.css'] = `/* ${NOTE} For Tailwind 4: import tokens.css, then this. */\n` + block('@theme inline', [...[...Object.keys(M.light.colors), ...Object.keys(fixed)].map(k => `--color-${k}: var(--${k});`), ...groups.font.map(t => `--font-${t.name}: var(--font-${t.name});`), ...groups.radius.map(t => `--radius-${t.name}: var(--radius-${t.name});`), ...groups.space.map(t => `--spacing-${t.name}: var(--space-${t.name});`), ...groups.shadow.map(t => `--shadow-${t.name}: ${shadow(t.value)};`), ...groups.type.map(t => `--text-${t.name}: ${rem(t.value.fontSize.value)};`)]);

/* JavaScript, also for React Native: plain numbers, no units */
const num = g => Object.fromEntries(groups[g].map(t => [t.name, g === 'duration' ? Math.round(t.value.value * 1000) : t.value.value ?? t.value]));
const typeJs = Object.fromEntries(groups.type.map(t => [t.name, { family: groups.font.find(f => f.name === fontOf(t)).value[0], size: t.value.fontSize.value, ...(t.extra.wide && { sizeWide: t.extra.wide, lineHeightWide: t.extra.wideLine }), lineHeight: t.value.lineHeight, weight: t.value.fontWeight, italic: t.extra.style === 'italic' }]));
const themes = Object.fromEntries(modes.map(m => [m.id, Object.fromEntries(accents.map(a => [a.id, mix(m, a)]))]));
const js = { themes, fixed: Object.fromEntries(Object.values(fixed).map(t => [t.name, t.hex])), space: num('space'), rhythm: num('rhythm'), layout: num('layout'), radius: num('radius'), size: num('size'), compact: Object.fromEntries(densities[0].tokens.map(t => [t.path.at(-1), t.value.value])), duration: num('duration'), ease: num('ease'), layer: num('layer'), opacity: num('opacity'), breakpoint: num('breakpoint'), weight: num('weight'), tracking: num('tracking'), type: typeJs };
out['tokens.json'] = JSON.stringify(js, null, 1) + '\n';
out['tokens.js'] = `// ${NOTE}\n` + Object.entries(js).map(([k, v]) => `export const ${k} = ${JSON.stringify(v)};\n`).join('') + '/** The colors of one mode with one accent. */\nexport const theme = (mode = "light", accent = "blue") => themes[mode][accent];\n/** The mode to use for the settings of the device. */\nexport const modeFor = (dark, highContrast = false) => (highContrast ? "contrast-" : "") + (dark ? "dark" : "light");\n';
const union = a => a.map(x => JSON.stringify(x)).join(' | ');
out['tokens.d.ts'] = `// ${NOTE}\nexport type Mode = ${union(modes.map(m => m.id))};\nexport type Accent = ${union(accents.map(a => a.id))};\nexport type ColorName = ${union(Object.keys(M.light.colors))};\nexport type FixedColorName = ${union(Object.keys(fixed))};\nexport type TypeStyle = { family: string; size: number; sizeWide?: number; lineHeightWide?: number; lineHeight: number; weight: number; italic: boolean };\nexport declare const themes: Record<Mode, Record<Accent, Record<ColorName, string>>>;\nexport declare const fixed: Record<FixedColorName, string>;\n` + ['space', 'rhythm', 'layout', 'radius', 'size', 'compact', 'duration', 'layer', 'opacity', 'breakpoint', 'weight', 'tracking'].map(g => `export declare const ${g}: Record<${union(Object.keys(js[g]))}, number>;\n`).join('') + `export declare const ease: Record<${union(Object.keys(js.ease))}, number[]>;\nexport declare const type: Record<${union(Object.keys(typeJs))}, TypeStyle>;\nexport declare function theme(mode?: Mode, accent?: Accent): Record<ColorName, string>;\nexport declare function modeFor(dark: boolean, highContrast?: boolean): Mode;\n`;

/* iOS and Android */
const argb = h => '0x' + ((h.slice(7) || 'ff') + h.slice(1, 7)).toUpperCase(), names = Object.keys(M.light.colors), id = n => /^\d/.test(n) ? 's' + n : camel(n);
const swiftNum = (g, name, type = 'CGFloat') => `public enum ${name} {\n` + groups[g].map(t => `    /// ${t.about}\n    public static let ${id(t.name)}: ${type} = ${t.value.value ?? t.value}\n`).join('') + '}\n\n';
const cases = a => a.map(x => `    case ${camel(x.id)}`).join('\n');
out['ios/KardecTokens.swift'] = `// ${NOTE}
import SwiftUI

public enum KardecMode: String, CaseIterable {
${cases(modes)}

    /// The mode to use for the settings of the device: read colorScheme and colorSchemeContrast from the environment.
    public static func matching(_ scheme: ColorScheme, contrast: ColorSchemeContrast = .standard) -> KardecMode {
        if contrast == .increased { return scheme == .dark ? .contrastDark : .contrastLight }
        return scheme == .dark ? .dark : .light
    }
}

public enum KardecAccent: String, CaseIterable {
${cases(accents)}
}

public struct KardecColors {
${names.map(n => `    /// ${M.light.colors[n].about}\n    public let ${camel(n)}: Color`).join('\n')}

    init(_ v: [UInt32]) {
${names.map((n, i) => `        ${camel(n)} = Color(argb: v[${i}])`).join('\n')}
    }

    public static func colors(_ mode: KardecMode = .light, accent: KardecAccent = .blue) -> KardecColors {
        switch (mode, accent) {
${modes.flatMap(m => m.contrast ? [`        case (.${camel(m.id)}, _): return KardecColors([${Object.values(mix(m, accents[0])).map(argb).join(', ')}])`] : accents.map(a => `        case (.${camel(m.id)}, .${camel(a.id)}): return KardecColors([${Object.values(mix(m, a)).map(argb).join(', ')}])`)).join('\n')}
        }
    }
}

/// The same in every mode.
public enum KardecFixed {
${Object.values(fixed).map(t => `    /// ${t.about}\n    public static let ${camel(t.name)} = Color(argb: ${argb(t.hex)})`).join('\n')}
}

${swiftNum('space', 'KardecSpace')}${swiftNum('rhythm', 'KardecRhythm')}${swiftNum('layout', 'KardecLayout')}${swiftNum('radius', 'KardecRadius')}${swiftNum('size', 'KardecSize')}/// Seconds. Skip movement when Reduce Motion is on.
${swiftNum('duration', 'KardecDuration', 'Double')}/// Sizes grow with the text size the person set on the phone.
/// Add the font files from fonts/ to the app first.
public enum KardecType {
${groups.type.map(t => { const f = typeJs[t.name], rel = { display: 'largeTitle', 'title-1': 'title', 'title-2': 'title2', 'title-3': 'title3', small: 'footnote', tab: 'footnote' }[t.name] || 'body', w = { 400: 'regular', 500: 'medium', 600: 'semibold', 700: 'bold', 800: 'heavy' }[f.weight]; return `    /// ${t.about}\n    public static let ${camel(t.name)} = Font.custom("${f.family}", size: ${f.size}, relativeTo: .${rel}).weight(.${w})${f.italic ? '.italic()' : ''}`; }).join('\n')}
}

extension Color {
    init(argb v: UInt32) {
        self.init(.sRGB, red: Double((v >> 16) & 0xFF) / 255, green: Double((v >> 8) & 0xFF) / 255, blue: Double(v & 0xFF) / 255, opacity: Double((v >> 24) & 0xFF) / 255)
    }
}
`;
const ktNum = (g, name, unit) => `object ${name} {\n` + groups[g].map(t => `    /** ${t.about} */\n    val ${id(t.name)} = ${t.value.value}${unit}\n`).join('') + '}\n\n';
out['android/KardecTokens.kt'] = `// ${NOTE}
package dev.kardec.design

import androidx.compose.runtime.Immutable
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.text.TextStyle
import androidx.compose.ui.text.font.FontFamily
import androidx.compose.ui.text.font.FontStyle
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.em
import androidx.compose.ui.unit.sp

enum class KardecMode { ${modes.map(m => pascal(m.id)).join(', ')} }

/** The mode to use for the settings of the device, for example kardecMode(isSystemInDarkTheme()). */
fun kardecMode(dark: Boolean, highContrast: Boolean = false): KardecMode = when {
    highContrast -> if (dark) KardecMode.ContrastDark else KardecMode.ContrastLight
    else -> if (dark) KardecMode.Dark else KardecMode.Light
}

enum class KardecAccent { ${accents.map(a => pascal(a.id)).join(', ')} }

@Immutable
data class KardecColors(
${names.map(n => `    /** ${M.light.colors[n].about} */\n    val ${camel(n)}: Color,`).join('\n')}
)

private fun colors(vararg v: Long) = KardecColors(${names.map((_, i) => `Color(v[${i}])`).join(', ')})

fun kardecColors(mode: KardecMode = KardecMode.Light, accent: KardecAccent = KardecAccent.Blue): KardecColors = when (mode) {
${modes.map(m => m.contrast ? `    KardecMode.${pascal(m.id)} -> colors(${Object.values(mix(m, accents[0])).map(argb).join(', ')})` : `    KardecMode.${pascal(m.id)} -> when (accent) {\n${accents.map(a => `        KardecAccent.${pascal(a.id)} -> colors(${Object.values(mix(m, a)).map(argb).join(', ')})`).join('\n')}\n    }`).join('\n')}
}

/** The same in every mode. */
object KardecFixed {
${Object.values(fixed).map(t => `    /** ${t.about} */\n    val ${camel(t.name)} = Color(${argb(t.hex)})`).join('\n')}
}

${ktNum('space', 'KardecSpace', '.dp')}${ktNum('rhythm', 'KardecRhythm', '.dp')}${ktNum('layout', 'KardecLayout', '.dp')}${ktNum('radius', 'KardecRadius', '.dp')}${ktNum('size', 'KardecSize', '.dp')}/** Milliseconds. Skip movement when the person turned animations off. */
object KardecDuration {
${groups.duration.map(t => `    const val ${id(t.name)} = ${Math.round(t.value.value * 1000)}`).join('\n')}
}

/** Pass the font families made from the files in fonts/app/. */
class KardecType(display: FontFamily, ui: FontFamily, read: FontFamily, mono: FontFamily) {
${groups.type.map(t => { const f = typeJs[t.name]; return `    /** ${t.about} */\n    val ${camel(t.name)} = TextStyle(fontFamily = ${fontOf(t)}, fontSize = ${f.size}.sp, lineHeight = ${f.lineHeight}.em, fontWeight = FontWeight.W${f.weight}${f.italic ? ', fontStyle = FontStyle.Italic' : ''})`; }).join('\n')}
}
`;

/* Figma: one file for each mode of a collection. Dimensions in px and one font name, as Figma asks. */
const srgb = h => ({ colorSpace: 'srgb', components: [1, 3, 5].map(i => +(parseInt(h.slice(i, i + 2), 16) / 255).toFixed(4)), alpha: h.length > 7 ? +(parseInt(h.slice(7), 16) / 255).toFixed(3) : 1, hex: h.slice(0, 7) });
const fig = (rows, about = {}) => JSON.stringify(Object.fromEntries(Object.entries(rows).map(([k, h]) => [k, { $type: 'color', $value: srgb(h), ...(about[k] && { $description: about[k] }) }])), null, 1) + '\n';
const about = Object.fromEntries(Object.entries(M.light.colors).map(([k, t]) => [k, t.about]));
for (const m of modes) out[`figma/1 Color/${m.name}.json`] = fig(mix(m, accents[0]), about);
for (const [n, m] of [['Light', M.light], ['Dark', M.dark]]) for (const a of accents) out[`figma/${n === 'Light' ? 2 : 3} Accent ${n.toLowerCase()}/${a.name}.json`] = fig(Object.fromEntries(accentKeys.map(k => [k, mix(m, a)[k]])), about);
out['figma/4 Fixed color/Value.json'] = fig(Object.fromEntries([...raw.map(t => [t.name, t.hex]), ...Object.values(fixed).map(t => [t.name, t.hex])]));
const figSize = compact => JSON.stringify({ ...Object.fromEntries(['space', 'rhythm', 'layout', 'radius', 'size', 'breakpoint'].map(g => [g, Object.fromEntries(groups[g].map(t => [t.name, { $type: 'dimension', $value: compact && densities[0].tokens.find(d => d.css === t.css)?.value || t.value, $description: t.about }]))])), text: Object.fromEntries(groups.type.map(t => [t.name, { $type: 'dimension', $value: t.value.fontSize }])), font: Object.fromEntries(groups.font.map(t => [t.name, { $type: 'fontFamily', $value: t.value[0] }])) }, null, 1) + '\n';
out['figma/5 Size and type/Comfortable.json'] = figSize(false); out['figma/5 Size and type/Compact.json'] = figSize(true);

/* A page to look at every part on your own computer */
const md = t => t.split('\n\n').map(p => '<p>' + p.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/`([^`]+)`/g, '<code>$1</code>').replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>') + '</p>').join('');
const opts = (l, none) => (none ? `<option value="">${none}</option>` : '') + l.map(x => `<option value="${x.id}">${x.name || 'Compact'}</option>`).join('');
out['preview.html'] = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Kardec design system</title>
<link rel="stylesheet" href="../fonts/fonts.css">
<link rel="stylesheet" href="kardec.css">
<style>body{margin:0}.part{padding-block:var(--space-xl);border-bottom:1px solid var(--line)}.part>.k-body p+p{margin-top:var(--space-xs)}.demo{padding:var(--space-md);margin-top:var(--space-md);border:1px solid var(--line)}</style>
</head>
<body class="k-page">
<header class="k-topbar"><h1 class="k-title-2">Kardec design system</h1><div class="k-row" style="margin-inline-start:auto">${[['theme', 'Mode', opts([...modes, { id: 'device', name: 'Follow the device' }])], ['accent', 'Accent', opts(accents)], ['density', 'Density', opts(densities, 'Comfortable')]].map(([k, n, o]) => `<label>${n} <select data-k="${k}" style="min-height:44px;background:var(--surface);color:var(--ink)">${o}</select></label>`).join('')}</div></header>
<main class="k-wrap">
${parts.map((p, i) => `<section class="part" id="${p.name}"><h2 class="k-title-2">${p.name}</h2><div class="k-body">${md(p.doc)}</div><div class="demo">\n${p.html.replace(/ href="#"/g, ` href="#${p.name}"`)}\n</div></section>`).join('\n')}
</main>
<script>for(const s of document.querySelectorAll('[data-k]'))s.onchange=()=>s.value?document.documentElement.dataset[s.dataset.k]=s.value:delete document.documentElement.dataset[s.dataset.k];</script>
</body>
</html>
`;

if (process.argv[1].endsWith('build.mjs')) {
  const old = Object.keys(out).filter(f => !existsSync(root + 'dist/' + f) || readFileSync(root + 'dist/' + f, 'utf8') !== out[f]);
  if (process.argv.includes('--check')) { console.log(old.length ? 'Not up to date. Run node scripts/build.mjs. Changed: ' + old.join(', ') : 'dist/ is up to date.'); process.exit(old.length ? 1 : 0); }
  for (const f of old) { mkdirSync(dirname(root + 'dist/' + f), { recursive: true }); writeFileSync(root + 'dist/' + f, out[f]); }
  console.log(`${Object.keys(out).length} files in dist/, ${old.length} changed.`);
}
