---
group: Books
height: 260
---
# BookCover

A cloth-bound book with gold lettering. Each book keeps its own cloth color everywhere, so people know it at a glance.

You provide the title in the reader's language, the year of the edition, and the class of the book. The cover fills its container.

**Do** use `k-cover-` and the book id from the API. **Don't** give two books the same cloth, or use a cloth color for a button.

## Example

```html
<div style="width:160px"><a class="k-cover k-cover-gospel" href="#"><b>The Gospel According to Spiritism</b><span>1866</span></a></div>
```
