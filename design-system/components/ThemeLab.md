---
group: Start here
height: 740
---
# ThemeLab

Try the whole system in one place: pick a mode, an accent and a density, and every part below follows. Only attributes change, never the components.

You provide `data-theme`, `data-accent` and `data-density` on any element. Leave `data-theme` out and the page is light, or high contrast light when the device asks for more contrast.

**Do** give a new app its own accent file and keep the rest. **Do** put `data-theme` and `data-accent` on the same element. **Don't** restyle a component inside one app. Change the token, or add a component here.

## Example

```html
<div id="lab" class="k-stack" style="padding:var(--space-md);background:var(--surface);color:var(--ink)">
<div class="k-stack">
<div role="group" aria-label="Mode" class="k-row" data-set="theme"></div>
<div role="group" aria-label="Accent" class="k-row" data-set="accent"></div>
<div role="group" aria-label="Density" class="k-row" data-set="density"></div>
</div>
<div style="border:1px solid var(--line-control)">
<header class="k-topbar"><a class="k-name" href="#lab">Kardec</a><nav aria-label="Example"><a href="#lab" aria-current="page">Books</a><a href="#lab">Ask</a></nav></header>
<div class="k-hero"><h2 class="k-title-1">What happens to the soul after death?</h2><form class="k-ask" onsubmit="return false"><input class="k-input" aria-label="Ask or search" placeholder="Ask or search in your own words"><button class="k-button k-button-main">Ask</button></form></div>
<div class="k-stack" style="padding:var(--space-md)">
<div class="k-read"><p class="k-read-question"><span class="k-read-num">1.</span> What is God?</p><p>“God is the supreme intelligence, the first cause of all things (1).”</p></div>
<div class="k-note"><p class="k-label k-label-warning"><span class="k-icon k-icon-warning"></span>Translated by AI. No person has checked it yet.</p></div>
<div class="k-row"><button class="k-button">Read in French</button><button class="k-button k-button-quiet"><span class="k-icon k-icon-copy"></span>Copy</button><button class="k-chip" aria-pressed="true">Prayer</button></div>
</div></div></div>
<script>
const lab=document.getElementById('lab'),sets={theme:[['light','Light'],['dark','Dark'],['paper','Paper'],['contrast-light','High contrast light'],['contrast-dark','High contrast dark']],accent:[['blue','Blue'],['spirits','Garnet'],['mediums','Navy'],['gospel','Green'],['heaven','Violet'],['genesis','Amber'],['what-is','Slate']],density:[['','Comfortable'],['compact','Compact']]};
const start=document.documentElement.dataset.theme;lab.dataset.theme=sets.theme.some(t=>t[0]===start)?start:'light';lab.dataset.accent='blue';lab.dataset.density='';
for(const g of lab.querySelectorAll('[data-set]')){const k=g.dataset.set;for(const [v,n] of sets[k]){const b=document.createElement('button');b.type='button';b.className='k-chip';b.textContent=n;b.setAttribute('aria-pressed',lab.dataset[k]===v);b.onclick=()=>{lab.dataset[k]=v;for(const x of g.children)x.setAttribute('aria-pressed',x===b)};g.append(b)}}
</script>
```
