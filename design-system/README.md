# Kardec design system

Colors, type, spacing, icons and components for reading apps built on Allan Kardec's original texts. Its values start from the Last Call Gifts design tokens, with white pages and a blue accent. It is made to stretch: new apps, phones and new looks share one source.

- **Tokens in one place.** Every value is in `tokens/`, in the [Design Tokens format](https://www.designtokens.org/tr/2025.10/). One command turns them into CSS, JavaScript, Swift, Kotlin, Tailwind and Figma files.
- **5 modes, 7 accents, 2 densities.** They mix freely, and every mix is checked for contrast.
- **Plain CSS components.** They work with HTML, React, Vue or any other tool.

The [guide](GUIDE.md) says how to design with it. The pages in `components/` describe each part.

## See it

Download the repository, run `npx serve design-system` and open `/dist/preview.html`.

## Use it

| For | Take | How |
| --- | --- | --- |
| Website | `dist/kardec.css`, `fonts/` | Load `fonts/fonts.css` and `dist/kardec.css`, then put `class="k-page"` on `body`. For the tokens without the components, load `dist/tokens.css`. |
| React Native and JavaScript | `dist/tokens.js` | `import { theme, space, type } from './tokens.js'`, then `theme('dark', 'gospel').accent` |
| iPhone and iPad | `dist/ios/KardecTokens.swift`, `fonts/app/` | `KardecColors.colors(.dark, accent: .gospel).accent` |
| Android | `dist/android/KardecTokens.kt`, `fonts/app/` | `kardecColors(KardecMode.Dark, KardecAccent.Gospel).accent` |
| Tailwind 4 | `dist/tailwind.css` | Import `tokens.css`, then `tailwind.css`. Write `bg-surface text-ink`. |
| Figma | `dist/figma/` | Each folder is one collection of variables. Drag all the files of a folder in together, and Figma makes one mode from each file. |

On the web, change the look with attributes. Put `data-theme` and `data-accent` on the same element:

```html
<html data-theme="paper" data-accent="gospel">
```

### Light and dark

Light is the default. Without `data-theme` the page is light, or high contrast light when the device asks for more contrast. With `data-theme="device"` on `html`, it follows the light or dark setting of the device. To let people choose, load `dist/theme.js` in the `head` and add the [ThemeSwitch](components/ThemeSwitch.md):

```html
<script src="theme.js"></script>
```

It starts in light and remembers the choice on the device. Apps start in light too. When a person chooses to follow the device, turn its settings into a mode:

| For | How |
| --- | --- |
| React Native and JavaScript | `theme(modeFor(useColorScheme() === 'dark'))` |
| iPhone and iPad | `KardecColors.colors(.matching(colorScheme, contrast: colorSchemeContrast))` |
| Android | `kardecColors(kardecMode(isSystemInDarkTheme()))` |

## Give a new app its own look

1. Copy `tokens/accents/gospel.tokens.json` to a new name, such as `study-cards.tokens.json`.
2. Change its name and its values. A value can point to a color in `primitives.tokens.json`. Add new colors there.
3. Run `node scripts/build.mjs`, then `node scripts/check.mjs`. The second one names any pair of colors that is hard to read.
4. Use it with `data-accent="study-cards"`.

A new mode works the same way, with a file in `tokens/modes/` that gives every color a value.

## Change or add a component

Edit `components.css` and the page in `components/`. Use tokens only. The check stops on a raw color, a token that does not exist or a class with no style.

## Where the values come from

| From Last Call Gifts | For Kardec only |
| --- | --- |
| `space`, `rhythm`, `layout`, `radius`, `duration`, `ease`, `layer`, `opacity`, `breakpoint`, `weight`, `tracking`, the shadows `xs` to `xl` | `shadow-book` |
| Type sizes with their line heights, Bricolage Grotesque, Public Sans, JetBrains Mono | Literata for book text and covers |
| The color ramps `blue` to `red`, `edge`, `outline`, and the message colors | The colors of the six book covers, and the accents made from them |
| Control heights, the 44 px target, page and column widths | Icon sizes, focus ring, row padding |

Last Call Gifts has no dark or high contrast mode, so those are made from the two ends of the same ramps. Its yellow buy button is left out: nothing is for sale here, so the main button is blue.

## Checks

You need Node.js and nothing else. GitHub runs both checks when these files change.

- `node scripts/build.mjs --check` says whether `dist/` matches the tokens.
- `node scripts/check.mjs` measures the contrast of every color pair in every mode and accent, and looks for values that are not tokens.

## Licenses

The code is MIT. The fonts Bricolage Grotesque, Public Sans, Literata and JetBrains Mono are under the SIL Open Font License. The icons are from Lucide, under the ISC license. The license files are in `fonts/` and `icons/`.
