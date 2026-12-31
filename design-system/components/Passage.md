---
group: Reading
height: 370
---
# Passage

One numbered item of a book, the most important part of the system. The words of the book use the reading font. Everything we add uses the interface font, so nobody mistakes one for the other.

You provide the text from the API, with its `lang`. Keep the number as printed. Notes that begin with `>` use `k-read-note`. Add `is-open` to the passage a link points to.

**Do** say that a translation is a translation. **Don't** add numbering, bold or italics that the edition does not have.

Put `k-read-question` on the paragraph with the question, so it is bold and stands out from the answer.

## Example

```html
<article class="k-passage is-open"><div class="k-read" lang="en"><p class="k-read-question"><span class="k-read-num">1.</span> What is God?</p><p>“God is the supreme intelligence, the first cause of all things (1).”</p><p class="k-read-note">(1) The text placed between quotation marks after the questions is the very answer given by the Spirits.</p></div><div class="k-actions"><button class="k-action">Show French</button><button class="k-action"><span class="k-icon k-icon-explain"></span>Explain</button><button class="k-action"><span class="k-icon k-icon-copy"></span>Copy</button><button class="k-action"><span class="k-icon k-icon-bookmark"></span>Save</button></div></article>
<article class="k-passage"><div class="k-read" lang="en"><p class="k-read-question"><span class="k-read-num">2.</span> What should we understand by the infinite?</p><p>“That which has neither beginning nor end: the unknown; all that is unknown is infinite.”</p></div></article>
```
