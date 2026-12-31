---
group: Start here
height: 700
---
# LightAndDark

The two everyday themes, side by side with the same parts. Light is white pages with `#1565C0`. Dark is near-black pages with a lighter blue, `#A3C2E6`, because the first one is too dim to read there.

You provide `data-theme="light"` or `data-theme="dark"` on the page, or on any part of it. With no `data-theme`, the page is light. ThemeSwitch lets people choose.

**Do** check a new screen in both. **Don't** write a color for one theme inside a screen. Use the token, and both themes follow.

## Example

```html
<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(250px,100%),1fr));gap:var(--space-md)">
<section data-theme="light" class="k-page" aria-label="Light" style="border:1px solid var(--line-control);border-radius:var(--radius-container);overflow:clip"><header class="k-topbar"><p class="k-title-3 k-row" style="min-height:44px"><span class="k-icon k-icon-sun"></span>Light</p></header><div class="k-stack" style="padding:var(--space-md)"><h2 class="k-title-1">God</h2><div class="k-read"><p class="k-read-question"><span class="k-read-num">1.</span> What is God?</p><p>“God is the supreme intelligence, the first cause of all things (1).”</p></div><div class="k-note"><p class="k-label k-label-warning"><span class="k-icon k-icon-warning"></span>Translated by AI. No person has checked it yet.</p></div><div class="k-field"><label class="k-field-label" for="ld-light">Go to number</label><input class="k-input" id="ld-light" value="167"></div><div class="k-row"><button class="k-button k-button-main">Ask</button><button class="k-button">Read in French</button><button class="k-chip" aria-pressed="true">Prayer</button></div><div class="k-message k-message-success"><span class="k-icon k-icon-check"></span><p>The book is saved on this phone.</p></div></div></section>
<section data-theme="dark" class="k-page" aria-label="Dark" style="border:1px solid var(--line-control);border-radius:var(--radius-container);overflow:clip"><header class="k-topbar"><p class="k-title-3 k-row" style="min-height:44px"><span class="k-icon k-icon-moon"></span>Dark</p></header><div class="k-stack" style="padding:var(--space-md)"><h2 class="k-title-1">God</h2><div class="k-read"><p class="k-read-question"><span class="k-read-num">1.</span> What is God?</p><p>“God is the supreme intelligence, the first cause of all things (1).”</p></div><div class="k-note"><p class="k-label k-label-warning"><span class="k-icon k-icon-warning"></span>Translated by AI. No person has checked it yet.</p></div><div class="k-field"><label class="k-field-label" for="ld-dark">Go to number</label><input class="k-input" id="ld-dark" value="167"></div><div class="k-row"><button class="k-button k-button-main">Ask</button><button class="k-button">Read in French</button><button class="k-chip" aria-pressed="true">Prayer</button></div><div class="k-message k-message-success"><span class="k-icon k-icon-check"></span><p>The book is saved on this phone.</p></div></div></section>
</div>
```
