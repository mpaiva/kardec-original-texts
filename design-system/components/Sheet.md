---
group: Layers
height: 360
---
# Sheet

Slides up from the bottom of a phone with settings or more actions. On wide screens, use Dialog.

You provide a `dialog` element, a title and a close button. Move focus into it, close it with Escape, and return focus to the button that opened it. `showModal()` does all three.

**Don't** open a sheet from a sheet.

## Example

```html
<div style="background:var(--surface-soft);padding-top:var(--space-lg)"><section class="k-sheet" aria-label="Text and page"><div class="k-sheet-head"><h3 class="k-title-3">Text and page</h3><button class="k-button k-button-round" aria-label="Close"><span class="k-icon k-icon-lg k-icon-close"></span></button></div><fieldset><legend>Page color</legend><div class="k-segments"><label><input type="radio" name="s2">Light</label><label><input type="radio" name="s2" checked>Paper</label><label><input type="radio" name="s2">Dark</label></div></fieldset><button class="k-switch" role="switch" aria-checked="true">Show the French below</button></section></div>
```
