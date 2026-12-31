---
group: Messages
height: 90
---
# Toast

A short message that confirms a small action, then leaves after about five seconds.

You provide the words, `role="status"`, and an Undo button when something was removed. Keep it while the pointer or focus is on it.

**Don't** put an error in a toast. Use Message.

## Example

```html
<div class="k-toast" role="status"><span class="k-icon k-icon-check"></span>Passage saved<button class="k-action">Undo</button></div>
```
