---
group: Forms
height: 100
---
# Select

Picks one option from a list of five or more, such as the language. It uses the picker of the device, so it works with every keyboard and screen reader.

You provide a label and the options. Write each language in its own language, with its `lang`.

**Don't** use it for two to four choices. Use Segments, so all of them are visible.

## Example

```html
<div class="k-field"><label class="k-field-label" for="l1">Language</label><span class="k-select"><select id="l1" class="k-input"><option lang="en">English</option><option lang="pt">Português</option><option lang="es">Español</option><option lang="fr">Français</option><option lang="fil">Filipino</option></select><span class="k-icon k-icon-down"></span></span></div>
```
