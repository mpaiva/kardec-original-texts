# Kardec reader

A simple website to read, search and question six books by Allan Kardec, from the original French editions.

- **Plain files only.** The `site` folder is the whole website. It needs no server, database or account, so it can be hosted free on GitHub Pages.
- **Five languages.** The menus, chapter titles and topics are in English, Portuguese, Spanish, Filipino and French. The books are in French. Where the translations folder has a chapter in the reader's language, the page shows it with a label, and the French is one tap away. New translations appear by themselves after the build. On claude.ai, Claude translates the other chapters as you read.
- **One look.** Colors, fonts and parts come from the [design system](../design-system/README.md). The build copies them into `site/design`. `site/style.css` holds only the layout of this site. It starts in light, and people can choose dark or the setting of their device.
- **Works like an app.** People can add it to the home screen of a phone. `scripts/build-offline.mjs` writes `site/sw.js`, which keeps the books and the reader's translations on the device after the first visit, so reading and search work without internet. After a new version goes online, people get it the next time they open or reload the page. The icon and the picture for shared links come from `design-system/app-icon/`.
- **Favorites and sharing.** `site/favorites.js` puts a heart and a share button under every question and passage of the books. Favorites stay in the browser. The share button draws a picture for Instagram, as a post or a story in three styles, on the reader's own device.
- **Highlights, notes and questions.** `site/marks.js` lets a reader select words, or choose a sentence from a list, to highlight them, add a note or ask an AI. Marks stay in the browser and are listed at `#notes`. A question opens in the reader's own Claude or ChatGPT, together with the French passage.
- **Suggested questions.** The home page shows three questions at a time from `site/questions.js`, in random order. Each one names the passages that answer it, and they come first in the results. The build stops if a passage does not exist.
- **TheKardecCode.** The build also puts the app in the [code folder](../code/README.md) at kardec.dev/code/.
- **Remembers your place.** The home page and each book show a link back to where the reader stopped. It is saved only on the device.
- **Search without AI.** Everyday words in the five languages are matched to the French words Kardec used. The list is in `site/words.js`.
- **AI answers.** When the page is opened on claude.ai, answers use the reader's own Claude account. Every quote is compared with the book and removed if it does not match. On any other host, the page offers a button that copies the question and passages for the reader's own assistant.

## Build it and try it on your computer

You need Node.js. From the top folder of the repository:

1. `sh website/build.sh` makes the book data, the API and the design files from the plugin's Markdown files and the translations. It stops with an error if an item number is missing or if any text changes.
2. `npx serve website/site` starts the website on your computer.

GitHub does the same build each time the website or the texts change on the main branch, and puts the result online.

## Licences

The code is MIT. Kardec's texts are in the public domain. `site/data/spirits.json` comes from the French Wikisource transcription of Le Livre des Esprits, with corrections, and is under CC BY-SA 4.0. The plugin's NOTICE.md lists every source and edition.

This project is independent. It is not affiliated with Anthropic or any Spiritist organization.

## API for other apps

The build also makes a free, read-only API, as plain JSON files. The [guide for developers](https://kardec.dev/api/) explains the addresses, the passages, the translations and the licenses. Its source is in `website/api/`.

## Passage ids

`website/passage-ids.json` fixes the id of every passage and how many paragraphs it has. Ids are public addresses, so they must never change or be used again for another passage.

- **Correcting words** needs nothing else.
- **Adding, joining or splitting paragraphs** stops the build and prints the two versions. Change the paragraph count in `passage-ids.json` by hand. Give a new unnumbered passage a name that the chapter has never used, such as `p65`.

## Translations

The build reads the [translations folder](../translations/README.md) and stops if a translation does not match the French.
