---
group: Forms
height: 200
---
# Choices

Checkboxes for picking any number of things, and radio buttons for picking one. The whole row can be tapped.

You provide a `fieldset` with a `legend`, and one row for each choice.

**Don't** hide what a choice does in a tooltip. Say it in the label.

## Example

```html
<fieldset class="k-choices"><legend class="k-field-label">Search in</legend><label class="k-choice"><input type="checkbox" checked>The Spirits' Book</label><label class="k-choice"><input type="checkbox" checked>The Mediums' Book</label><label class="k-choice"><input type="checkbox">Genesis</label></fieldset>
```
