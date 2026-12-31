# How to use this system

This system is for reading Allan Kardec's books, and for asking about them, on websites, phones and other apps. It keeps the look of kardec.dev: cloth-bound books on a rose shelf, plum ink, and pages that put the words first.

## The three ideas

- **The book comes first.** The words of the books use the reading font, `reading`. Everything we add, such as buttons, explanations and AI answers, uses the interface font. People can always tell Kardec's words from ours.
- **Every value has a job.** Use `accent` or `surface-soft`, never a color code. When the job changes value in a new theme, the screen follows.
- **Everyone can read it.** Text has at least 4.5 to 1 contrast in every mode and accent, and 7 to 1 in the two high contrast modes. Anything you tap is at least 44 by 44 px, except links inside a sentence.

## Make it fit a new app

Four settings change the look without touching a component:

| Setting | Options | Use it for |
| --- | --- | --- |
| Mode | Light, Dark, Paper, High contrast light, High contrast dark | What the reader prefers. With none set, the website follows the device. |
| Accent | Plum, Garnet, Blue, Green, Violet, Amber, Slate | One app, one book or one section. |
| Density | Comfortable, Compact | Compact is for desktop tools used with a mouse. |
| Reading size | 0.85 to 1.5 | The reader's own text size. |

Any mode works with any accent. High contrast modes keep their own colors and ignore the accent.

## Color

- Fill the page with `surface`. Use `surface-soft` for notes and explanations, and `surface-raised` for sheets and dialogs.
- Use `band` for the top bar and the opening of a home page only. It is the strongest area of color, so one is enough.
- Give `accent` to links, the main button and what is selected. Nothing else.
- Set text in `ink`, and second-level text in `ink-soft`. Never put `ink-soft` on `band`.
- `success`, `warning` and `danger` always come with an icon and words.
- The six `cloth-` colors belong to the six books and never change. Lettering on them is `gilt`.

## Type

- `display` and the titles are Old Standard TT, a face in the style of 19th century print. Keep headings short.
- `body`, `label` and `small` are Figtree. Nothing is smaller than 14 px.
- `reading` is Literata, a face made for long reading. Keep lines at `size-measure` or narrower.
- Text grows with the reader's settings. Never fix the height of a box that holds words.

## Space, shape and movement

- Use the `space` steps. Inside a group use 1 to 4, between groups 6 to 10, between sections 14 or 16.
- Corners are small, like a book: `radius-md` for buttons and notes, `radius-lg` for sheets and dialogs only.
- Separate rows with a `line`. Only books, sheets, dialogs and toasts cast a shadow.
- Movement is short and never needed to understand something. It stops when the person asks for less motion.
- The focus ring is a solid `focus` line, `size-focus` thick. Never remove it.

## Words

- Write short, plain sentences. Say what happens: "Read in French", not "Submit".
- Say what Kardec taught. Don't present it as proven fact, and don't argue against it.
- Always say when a text is a translation, who made it and whether a person checked it.
- Never write as if a spirit were speaking.
- Use sentence case, and no em-dashes in our own words. Kardec's text stays as printed.
- Portuguese, Spanish and Filipino run longer than English. Let buttons wrap and never cut a label.

## Icons

The icons are from Lucide: simple outlines, 2 px thick, on a 24 px grid. They take the color of the text beside them. Give an icon a word next to it, or an `aria-label` when there is no room.

## Name

There is no logo yet. Write "Kardec" in `title-2`, in `ink`.
