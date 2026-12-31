---
group: Navigation
height: 80
---
# TopBar

The bar at the top of the website, on the band color. It holds the name, up to four links and the language.

You provide the links. Mark the open page with `aria-current="page"`. The underline shows it, so color is never the only sign.

**Don't** use it in a phone app. Use PageBar at the top and TabBar at the bottom.

## Example

```html
<header class="k-topbar"><a class="k-name" href="#">Kardec</a><nav aria-label="Main"><a href="#" aria-current="page">Books</a><a href="#">Ask</a><a href="#">About</a></nav></header>
```
