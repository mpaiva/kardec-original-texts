---
group: Actions
height: 90
---
# Chip

A small round button for a filter or a suggested question. Filters stay pressed. Suggestions act once.

You provide the words, and `aria-pressed` for a filter.

**Don't** use a chip for a label that does nothing. Use StatusLabel.

## Example

```html
<div class="k-row"><button class="k-chip" aria-pressed="true"><span class="k-icon k-icon-check"></span>All books</button><button class="k-chip" aria-pressed="false">Reviewed translations</button><button class="k-chip" aria-pressed="false">Prayers</button></div>
```
