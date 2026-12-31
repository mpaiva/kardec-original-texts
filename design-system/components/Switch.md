---
group: Forms
height: 120
---
# Switch

Turns one setting on or off at once, with no save button.

You provide a `button` with `role="switch"` and `aria-checked`, and the name of the setting. The name stays the same when it is on or off.

**Don't** use a switch in a form that has a save button. Use a checkbox.

## Example

```html
<div style="max-width:380px"><button class="k-switch" role="switch" aria-checked="true" onclick="this.setAttribute('aria-checked',this.getAttribute('aria-checked')!=='true')">Show the French below</button><button class="k-switch" role="switch" aria-checked="false" onclick="this.setAttribute('aria-checked',this.getAttribute('aria-checked')!=='true')">Keep the screen on while reading</button></div>
```
