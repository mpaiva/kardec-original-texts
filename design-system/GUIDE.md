# How to use this system

This system is for reading Allan Kardec's books, and for asking about them, on websites, phones and other apps. Its values start from the Last Call Gifts design tokens: the same spacing, corners, type sizes, shadows, movement and base colors. Here the pages are white and the accent is blue, `#1565C0`.

## The three ideas

- **The book comes first.** The words of the books use the reading font, `reading`. Everything we add, such as buttons, explanations and AI answers, uses the interface font. People can always tell Kardec's words from ours.
- **Every value has a job.** Use `accent` or `surface-soft`, never a color code. When the job changes value in a new theme, the screen follows.
- **Everyone can read it.** Text has at least 4.5 to 1 contrast in every mode and accent, and 7 to 1 in the two high contrast modes. Anything you tap is at least 44 by 44 px, except links inside a sentence.

## Make it fit a new app

Four settings change the look without touching a component:

| Setting | Options | Use it for |
| --- | --- | --- |
| Mode | Light, Dark, Paper, High contrast light, High contrast dark | What the reader prefers. With none set, the website follows the device. |
| Accent | Blue, Garnet, Navy, Green, Violet, Amber, Slate | Blue is the house accent. The others are for one app, one book or one section. |
| Density | Comfortable, Compact | Compact is for desktop tools used with a mouse. |
| Reading size | 0.85 to 1.5 | The reader's own text size. |

Light and Dark are the two everyday themes, and every screen must work in both. Start by following the device, and let people choose with ThemeSwitch.

Any mode works with any accent. High contrast modes keep their own colors and ignore the accent.

## Color

- Fill the page with `surface`. Use `surface-soft` for notes and explanations, and `surface-raised` for sheets and dialogs.
- Use `band` for the top bar and the opening of a home page only. It is the strongest area of color, so one is enough.
- Give `accent` to links, the main button and what is selected. Nothing else.
- Set text in `ink`, and second-level text in `ink-soft`. Never put `ink-soft` on `band`.
- `success`, `warning` and `danger` always come with an icon and words.
- The six `cloth-` colors belong to the six books and never change. Lettering on them is `gilt`.

## Type

- `display` and the titles are Bricolage Grotesque, extra bold, as in Last Call Gifts. Keep headings short.
- `body`, `label` and `small` are Public Sans. Nothing is smaller than 14 px, and words inside anything you tap are at least 16 px, except the lettering on small book covers.
- Bold (`weight-control-selected`) marks what is selected or current. A choice at rest is regular.
- `reading` is Literata, a face made for long reading. It is the one font that does not come from Last Call Gifts, which has no long texts. Keep lines at `size-measure` or narrower.
- Text grows with the reader's settings. Never fix the height of a box that holds words.

## Space, shape and movement

- Use the `space` steps inside a component, from `2xs` (4) to `4xl` (96), and the `rhythm` steps between blocks and sections of a page. Everything sits on a 4 px grid.
- Buttons and chips are pills: `radius-pill`. Fields use `radius-control` and boxes use `radius-container`, both 8 px.
- Separate rows with a `line`. Only books, toasts (`shadow-md`), sheets (`shadow-lg`) and dialogs (`shadow-xl`) cast a shadow.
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
