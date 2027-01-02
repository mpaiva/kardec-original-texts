# Kardec Original Texts

A free, open source plugin for Claude. It answers questions about Allan Kardec's Spiritism using only his original French texts.

## What it does

Ask a question in your own language. Claude searches six works by Kardec, in French, and answers with:

- the exact French quote
- a translation into your language
- the work, edition, chapter and item number, so you can check it

If the texts do not answer your question, Claude says so. It should not guess or invent a quote.

## Who it is for

- Spiritists who want to read what Kardec wrote, in his own words
- Students, teachers and researchers who need a source for a quote
- Anyone curious about Spiritism, believer or not

You do not need to know French.

## Content notice

Please read this before you use the plugin. Kardec's books were written in France in the 1850s and 1860s, and some parts can be hard to read.

- **19th century language and ideas.** Some passages use words and ideas about race, peoples, women, disability and mental illness that are wrong and can hurt. They are quoted and translated as written, with a separate historical note. Quoting them does not mean agreeing with them.
- **Suicide and death.** The books discuss suicide, grief and death, sometimes in harsh terms. *Le Ciel et l'Enfer* has a whole chapter on people who died by suicide. These are religious and moral views of the time, not medical or psychological advice. If you are thinking about harming yourself, please contact your local emergency number, a crisis line or someone you trust now.
- **Religion.** The books teach a religious and philosophical doctrine, and they criticize some beliefs of other religions. The plugin presents what Kardec taught. It does not claim that it is true, and it does not ask you to believe it.

## Example questions

**English**

- What did Kardec write about the immortality of the soul?
- Did Kardec really say this? "..."

**Português**

- O que Kardec escreveu sobre a reencarnação?
- Como os Espíritos se comunicam com os vivos, segundo Kardec?

**Español**

- ¿Qué dice Kardec sobre el libre albedrío?
- ¿Qué enseña Kardec sobre la oración?

**Français**

- Que dit Kardec du sort des enfants après la mort ?
- Quelle différence Kardec fait-il entre l'âme et le périsprit ?

## How to install

### In Claude Code

Type this command in Claude Code:

```
/plugin install kardec-original-texts --marketplace mpaiva/kardec-original-texts
```

If your version of Claude Code is older than 2.1.275, use these two commands instead, one after the other:

```
/plugin marketplace add mpaiva/kardec-original-texts
```

```
/plugin install kardec-original-texts@kardec-original-texts-marketplace
```

Then ask a question. If the skill does not answer, start a new session.

### The small edition, with one book

There is also a small plugin that holds only *Qu'est-ce que le spiritisme*, Kardec's short introduction. Choose it if you want a lighter start. You only need one of the two, and the full plugin already includes this book. The [page about the small edition](plugins/kardec-what-is-spiritism/README.md) explains what it covers.

```
/plugin install kardec-what-is-spiritism --marketplace mpaiva/kardec-original-texts
```

### In Claude on the web or desktop, without Claude Code

1. In Claude, turn on code execution in **Settings > Capabilities**. Claude needs it to open the files. The skill itself contains no code.
2. Download the skill zip file from the [latest release](https://github.com/mpaiva/kardec-original-texts/releases/latest). Do not unzip it.
3. Upload the zip file as a skill. The menus change over time, so follow the [help article about using skills in Claude](https://support.claude.com/en/articles/12512180-use-skills-in-claude).
4. Ask a question in a new conversation.

## Website and API

The same texts are also a [simple website to read and search the six books](https://kardec.dev/), with menus in English, Portuguese, Spanish, Filipino and French. Developers can use the texts in their own apps through a free, read-only API, explained in the [guide for developers](https://kardec.dev/api/). [Boudet](https://boudet.app), a website for studying Kardec in a group, is built on it. [TheKardecCode](https://kardec.dev/code/) is an app with the questions of The Spirits' Book on a dial; its code is in the [code folder](code/README.md). [Translations](translations/README.md) are kept in this repository. The [website guide](website/README.md) explains how all of it is built.

## Design system

The [design system](design-system/README.md) has the colors, type, components and design tokens for apps built on these texts, on the web and on phones.

## Sources and editions

All editions were published during Kardec's life. He died on March 31, 1869.

| Work | Edition |
|---|---|
| Le Livre des Esprits | 2nd edition, 1860 |
| Le Livre des Médiums | 3rd edition, 1862 |
| L'Évangile selon le spiritisme | 3rd edition, 1866 |
| Le Ciel et l'Enfer | 1st edition, 1865 |
| La Genèse, les miracles et les prédictions selon le spiritisme | 1868 |
| Qu'est-ce que le spiritisme | 8th edition, 1868 |

The [notice on sources and editions](plugins/kardec-original-texts/NOTICE.md) has a link to the page images of every edition. It also explains what was changed in form, and lists the printing mistakes that were kept.

## Limits

- **Claude can make mistakes.** It can miss a passage, or translate it badly. Check the quote and the citation before you rely on them.
- **The texts may still have errors.** They were read by machine from page images and then corrected. See how to report an error below.
- **Item numbers may differ from your book.** Other editions number some items differently. *Le Ciel et l'Enfer* has almost no item numbers in the first edition.
- **Only six works are included.** Kardec's other writings are in the roadmap.
- **Translations are made by Claude.** They are not official translations.
- **Some passages can be upsetting.** See the [content notice](#content-notice) above.
- **This is not advice.** The texts are not medical, psychological or legal advice.

## Privacy

The plugin is text only. It runs no code, collects no data and sends nothing to outside services. Your conversation with Claude is still covered by the terms of the Claude product you use.

## Report a text error

Did you find a wrong word, a missing line or a wrong number? [Open an issue about the text](https://github.com/mpaiva/kardec-original-texts/issues/new) and include:

1. the work, chapter and item number
2. the text as it is now
3. the text as it should be
4. the page number in the edition listed above, or a link to the page image

To send the correction yourself, read the [guide for contributors](CONTRIBUTING.md).

## Roadmap

These works are planned for later versions:

- *Revue spirite* (1858 to 1869)
- *Œuvres posthumes* (published in 1890, after Kardec's death)
- *Instruction pratique sur les manifestations spirites* (1858)

## License

The code and instructions are under the [MIT License](LICENSE). Kardec's texts are in the public domain. The files of *Le Livre des Esprits* started from the Wikisource transcription and keep its Creative Commons Attribution-ShareAlike 4.0 license. The [notice on sources and editions](plugins/kardec-original-texts/NOTICE.md) gives the details.

## Independence

This is an independent project by Marcelo Paiva. It is not affiliated with Anthropic or with any Spiritist organization.
