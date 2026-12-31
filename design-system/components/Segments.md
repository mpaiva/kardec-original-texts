---
group: Forms
height: 80
---
# Segments

Two to four choices side by side, one of them on. Use it for the page color or the text language.

You provide a `fieldset` with a hidden `legend` and radio buttons, so arrow keys work without any script.

**Do** keep each label to one or two words. **Don't** use it to move between pages. Use the tab bar.

## Example

```html
<fieldset class="k-segments"><legend class="k-hidden">Page color</legend><label><input type="radio" name="s1" checked>Light</label><label><input type="radio" name="s1">Paper</label><label><input type="radio" name="s1">Dark</label></fieldset>
```
