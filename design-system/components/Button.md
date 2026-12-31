---
group: Actions
height: 130
---
# Button

Starts an action. Use one main button in each view, outline buttons for the rest, and quiet buttons for small extras.

You provide the words, and an icon if it helps. Say what happens: "Read in French", not "OK". Labels in Portuguese and Spanish run about a third longer, so a button grows and wraps. Never cut a label.

**Do** use a real `button`, or an `a` when it opens a page. **Don't** use `k-button-danger` without asking the person to confirm.

## Example

```html
<div class="k-row"><button class="k-button k-button-main">Ask</button><button class="k-button">Read in French</button><button class="k-button k-button-quiet"><span class="k-icon k-icon-copy"></span>Copy</button><button class="k-button k-button-danger">Delete my notes</button><button class="k-button" disabled>Next</button><button class="k-button k-button-round" aria-label="Search"><span class="k-icon k-icon-lg k-icon-search"></span></button></div>
<div class="k-row" style="margin-top:var(--space-sm)" lang="pt"><button class="k-button k-button-main">Perguntar</button><button class="k-button">Copiar pergunta e trechos</button></div>
```
