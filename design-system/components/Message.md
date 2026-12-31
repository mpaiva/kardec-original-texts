---
group: Messages
height: 330
---
# Message

Tells people about something that matters on this page: it worked, it needs care, or it failed.

You provide an icon, one sentence that says what happened, and what to do next. Use `role="alert"` only for a failure that just happened.

**Don't** show two messages about the same thing.

## Example

```html
<div class="k-stack"><div class="k-message"><span class="k-icon k-icon-info"></span><p>This chapter has no English translation yet, so the text is in French.</p></div><div class="k-message k-message-success"><span class="k-icon k-icon-check"></span><p>The book is saved on this phone.</p></div><div class="k-message k-message-warning"><span class="k-icon k-icon-warning"></span><p>This translation was made from an older French text. Check it against the French.</p></div><div class="k-message k-message-danger"><span class="k-icon k-icon-error"></span><p>The books could not be loaded. Reload the page to try again.</p></div></div>
```
