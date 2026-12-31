---
group: Navigation
height: 80
---
# PageBar

The top of a phone screen: back, the name of the page, and at most two actions.

You provide the back link, the title and round buttons with an `aria-label`. A long title is cut here, so repeat it in full as the page title below.

**Don't** put a third button here. Use a "More" button that opens a sheet.

## Example

```html
<div class="k-pagebar" style="max-width:390px"><a class="k-button k-button-round" href="#" aria-label="Back to The Spirits' Book"><span class="k-icon k-icon-lg k-icon-back"></span></a><p>God</p><button class="k-button k-button-round" aria-label="Text and page settings"><span class="k-icon k-icon-lg k-icon-text-size"></span></button><button class="k-button k-button-round" aria-label="Save this chapter"><span class="k-icon k-icon-lg k-icon-bookmark"></span></button></div>
```
