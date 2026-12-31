# Kardec reader

A simple website to read, search and question six books by Allan Kardec, from the original French editions.

- **Plain files only.** The `site` folder is the whole website. It needs no server, database or account, so it can be hosted free on GitHub Pages.
- **Four languages.** The menus, chapter titles and topics are in English, Portuguese, Spanish and French. The books are in French. Where AI is available, the page translates them as you read, and the French is one tap away.
- **Search without AI.** Everyday words in the four languages are matched to the French words Kardec used. The list is in `site/words.js`.
- **AI answers.** When the page is opened on claude.ai, answers use the reader's own Claude account. Every quote is compared with the book and removed if it does not match. On any other host, the page offers a button that copies the question and passages for the reader's own assistant.

## Build it and try it on your computer

You need Node.js. From the top folder of the repository:

1. `sh website/build.sh` makes the book data and the API from the plugin's Markdown files. It stops with an error if an item number is missing or if any text changes.
2. `npx serve website/site` starts the website on your computer.

GitHub does the same build each time the website or the texts change on the main branch, and puts the result online.

## Licences

The code is MIT. Kardec's texts are in the public domain. `site/data/spirits.json` comes from the French Wikisource transcription of Le Livre des Esprits, with corrections, and is under CC BY-SA 4.0. The plugin's NOTICE.md lists every source and edition.

This project is independent. It is not affiliated with Anthropic or any Spiritist organization.

## API for other apps

The build also makes a read-only API, as plain JSON files. The addresses start with https://mpaiva.github.io/kardec-original-texts/

- `api/v1/books.json` lists the six books.
- `api/v1/books/<book>.json` lists the chapters of one book, with titles in four languages.
- `api/v1/chapters/<chapter>.json` gives the French text of one chapter, passage by passage, with item numbers, edition and licence.

Passage ids, such as `spirits-livre-2-chapitre-04-n166`, should stay the same inside version 1, so that apps can link to them. There is no search address yet, because search needs a server.
