---
group: Start here
height: 330
---
# ThemeSwitch

Lets people pick light, dark or the setting of their device. Start on Device, and remember what they pick.

You provide a `fieldset` with `data-theme-switch` and three radio buttons with the values `device`, `light` and `dark`. Load `dist/theme.js` in the `head` of the page and it does the rest: it changes the page, saves the choice, and keeps high contrast for people whose device asks for it.

**Do** put it in the settings or in the "Text and page" sheet. **Don't** offer only light and dark, because then people can't go back to following their device. The example below changes only its own box.

## Example

```html
<div id="tsw" class="k-stack" style="padding:var(--space-lg);border:1px solid var(--line-control);border-radius:var(--radius-container);background:var(--surface);color:var(--ink)">
<fieldset class="k-segments" style="justify-self:start"><legend class="k-hidden">Theme</legend><label><input type="radio" name="tsw" value="device" checked>Device</label><label><input type="radio" name="tsw" value="light"><span class="k-icon k-icon-sun"></span>Light</label><label><input type="radio" name="tsw" value="dark"><span class="k-icon k-icon-moon"></span>Dark</label></fieldset>
<div class="k-read"><p><span class="k-read-num">1.</span> What is God?</p><p>“God is the supreme intelligence, the first cause of all things (1).”</p></div>
<div class="k-row"><button class="k-button k-button-main">Ask</button><button class="k-button">Read in French</button></div>
</div>
<script>
{const box=document.getElementById('tsw'),night=matchMedia('(prefers-color-scheme: dark)'),show=()=>{const v=box.querySelector('input:checked').value;box.dataset.theme=v==='device'?(night.matches?'dark':'light'):v};box.addEventListener('change',show);night.addEventListener('change',show);show()}
</script>
```
