---
group: Layers
height: 250
---
# Dialog

Asks for a decision before something that cannot be undone.

You provide a `dialog` element, a question as the title, what will happen, and two buttons that name the action. Put focus on the safe one.

**Don't** use it for news or tips.

## Example

```html
<section class="k-dialog" aria-labelledby="d1"><h3 class="k-title-2" id="d1">Delete all your notes?</h3><p>The 12 notes on this phone will be gone. This cannot be undone.</p><div class="k-row"><button class="k-button">Keep my notes</button><button class="k-button k-button-danger">Delete 12 notes</button></div></section>
```
