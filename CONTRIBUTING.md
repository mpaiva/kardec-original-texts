# How to contribute

Thank you for helping. The most useful contribution is a correction to the texts.

## Correct a text

1. Find the page image of the edition we use. The [notice on sources and editions](plugins/kardec-original-texts/NOTICE.md) has the links.
2. Compare the word or line with the page image.
3. Change the file in `plugins/kardec-original-texts/skills/kardec-original-texts/references/`. *Qu'est-ce que le spiritisme* is also in the small plugin, so copy your change to the same file in `plugins/kardec-what-is-spiritism/skills/kardec-what-is-spiritism/references/`.
4. In your pull request, give the work, the chapter, the item number and the page number of the edition.

Rules for the texts:

- Follow the edition listed in the notice, not another edition or a modern reprint.
- Keep the original spelling, even when it looks wrong today.
- If the mistake is printed in the book, keep it and add it to the list in the notice.
- Never fill a gap from memory. Use `[illisible]` when the page cannot be read.
- Never add item numbers that the edition does not have.
- Do not add comments, introductions or footnotes that are not Kardec's.

If you add, join or split paragraphs, also update the [list of passage ids](website/README.md#passage-ids).

## Correct or review a translation

The [guide to the translations](translations/README.md) explains the files and the rules.

## Change the instructions

The instructions are in `SKILL.md`. Explain the problem you saw, with the question you asked and the answer you got. Then test your change with questions in more than one language.

## Check your work

You need Python 3.9 or later.

```bash
python3 scripts/check_references.py
```

```bash
claude plugin validate plugins/kardec-original-texts
```

```bash
claude plugin validate plugins/kardec-what-is-spiritism
```

To check the French quotes in an answer, save the answer to a file and run:

```bash
python3 scripts/check_quotes.py answer.md
```

The [guide to the scripts](scripts/README.md) explains the other ones.

## Keep the plugin small

- Markdown files only, each under 200 KB
- Fewer than 500 files in the plugin, and less than 50 MB in the repository
- No PDFs, zip files, symlinks, Git LFS or `.DS_Store` files

## Licenses

By contributing, you agree that your changes to the code and instructions are under the MIT License, and that your changes to the translations and to the files of *Le Livre des Esprits* are under the Creative Commons Attribution-ShareAlike 4.0 license.

## Be kind

People of many beliefs read these texts. Discuss the text and the sources, not the faith of other people.
