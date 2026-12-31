---
group: Navigation
height: 90
---
# TabBar

The bottom of a phone app: three to five main places, each with an icon and a word.

You provide the links and mark the open one with `aria-current="page"`. It leaves room for the home indicator by itself.

**Do** always show the words. **Don't** use it on wide screens. Use TopBar.

## Example

```html
<nav class="k-tabbar" aria-label="Main" style="max-width:390px"><a href="#" aria-current="page"><span class="k-icon k-icon-lg k-icon-library"></span>Books</a><a href="#"><span class="k-icon k-icon-lg k-icon-ask"></span>Ask</a><a href="#"><span class="k-icon k-icon-lg k-icon-bookmark"></span>Saved</a><a href="#"><span class="k-icon k-icon-lg k-icon-settings"></span>Settings</a></nav>
```
