---
group: Example screens
height: 800
---
# PhoneHome

The home screen of a phone app, made only from parts in this system.

From top to bottom: AskField on the band color, Shelf, ListRow and TabBar.

## Example

```html
<div style="--type-display:700 2.125rem/1.08 var(--font-display);max-width:390px;margin:auto;border:1px solid var(--line-control)"><div class="k-hero"><h2 class="k-display">Read Allan Kardec in his own words</h2><form class="k-ask" onsubmit="return false"><input class="k-input" aria-label="Ask or search in your own words" placeholder="Ask or search"><button class="k-button k-button-main">Ask</button></form></div><div class="k-shelf"><ul><li><a class="k-cover k-cover-spirits" href="#"><b>The Spirits' Book</b><span>1860</span></a></li><li><a class="k-cover k-cover-mediums" href="#"><b>The Mediums' Book</b><span>1862</span></a></li><li><a class="k-cover k-cover-gospel" href="#"><b>The Gospel According to Spiritism</b><span>1866</span></a></li></ul></div><div style="padding:var(--space-6) var(--space-4)"><h3 class="k-title-2">Explore by topic</h3><ul class="k-list"><li><a class="k-listrow" href="#"><span class="k-listrow-main">The soul</span><span class="k-icon k-icon-chevron"></span></a></li><li><a class="k-listrow" href="#"><span class="k-listrow-main">Life after death</span><span class="k-icon k-icon-chevron"></span></a></li></ul></div><nav class="k-tabbar" aria-label="Main"><a href="#" aria-current="page"><span class="k-icon k-icon-lg k-icon-library"></span>Books</a><a href="#"><span class="k-icon k-icon-lg k-icon-ask"></span>Ask</a><a href="#"><span class="k-icon k-icon-lg k-icon-bookmark"></span>Saved</a><a href="#"><span class="k-icon k-icon-lg k-icon-settings"></span>Settings</a></nav></div>
```
