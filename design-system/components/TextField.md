---
group: Forms
height: 290
---
# TextField

A field for one line of text. The label is always visible above it.

You provide the label, the input, and an error message that says how to fix the problem. Connect the message with `aria-describedby` and set `aria-invalid="true"`.

**Do** show the error after the person leaves the field. **Don't** use the placeholder as the label.

## Example

```html
<div class="k-stack k-stack-lg"><div class="k-field"><label class="k-field-label" for="n1">Name of this list</label><input id="n1" class="k-input" value="Passages on prayer"></div>
<div class="k-field"><label class="k-field-label" for="n2">Go to number</label><input id="n2" class="k-input" inputmode="numeric" value="1200" aria-invalid="true" aria-describedby="e2"><p class="k-field-error" id="e2"><span class="k-icon k-icon-error"></span>This book has numbers 1 to 1019. Type one of those.</p></div></div>
```
