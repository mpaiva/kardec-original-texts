---
group: Reading
height: 160
---
# ReadingTools

Controls above a chapter for text size and language. On phones, the same controls go in a Sheet.

You set `--reading-scale` on the text, from 0.85 to 1.5, and remember it. All reading sizes follow.

**Don't** stop people from zooming the page as well.

## Example

```html
<div class="k-tools"><div class="k-row" role="group" aria-label="Text size"><span class="k-small">Text size</span><button class="k-button" aria-label="Smaller text" onclick="z(-.1)">A−</button><button class="k-button" aria-label="Larger text" onclick="z(.1)">A+</button></div><button class="k-button">Read in French</button></div>
<div class="k-read" id="rt" style="padding-top:var(--space-sm)"><p>4. Where can we find the proof of the existence of God?</p></div>
<script>let s=1;function z(d){s=Math.min(1.5,Math.max(.85,s+d));document.getElementById('rt').style.setProperty('--reading-scale',s)}</script>
```
