---
group: Reading
height: 150
---
# StatusLabel

Says who made a translation and who checked it, or whether a quote is right. The four texts follow the status values of the API.

You provide the icon and the words together. Color alone never carries the meaning.

## Example

```html
<div class="k-stack" style="gap:var(--space-xs)"><span class="k-label k-label-warning"><span class="k-icon k-icon-warning"></span>Translated by AI. No person has checked it yet.</span><span class="k-label"><span class="k-icon k-icon-check"></span>Translated by AI. A person checked a sample.</span><span class="k-label k-label-success"><span class="k-icon k-icon-verified"></span>Translated by AI, then read against the French by a person.</span><span class="k-label"><span class="k-icon k-icon-info"></span>Not translated yet. The text is in French.</span></div>
```
