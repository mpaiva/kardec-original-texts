---
group: Actions
height: 170
---
# AskField

The main field of the product: one place to ask a question or search. It is taller than other fields so it is the first thing people see.

You provide a visible or hidden label, an example of what to write, and three short questions people can tap to start.

**Do** keep the words the person typed after they send them. **Don't** put a second ask field in the same view.

## Example

```html
<form class="k-ask" onsubmit="return false"><label class="k-hidden" for="q1">Ask or search in your own words</label><input id="q1" class="k-input" placeholder="Ask or search in your own words"><button class="k-button k-button-main">Ask</button></form>
<ul class="k-row" style="margin-top:var(--space-sm)"><li><button class="k-chip">What happens to the soul after death?</button></li><li><button class="k-chip">Why do we suffer?</button></li></ul>
```
