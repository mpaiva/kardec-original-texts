# Kardec: What Is Spiritism

This plugin adds one skill to Claude. It answers questions about Allan Kardec's Spiritism from one book, *Qu'est-ce que le spiritisme* (*What Is Spiritism*), in the original French of the 1868 edition. For each main point it gives the French quote, a translation into your language, and the chapter and item number, so you can check it yourself.

Kardec wrote this book as a short introduction. It has a dialogue with a critic, a sceptic and a priest, then the basic ideas of Spiritism, then short answers on the soul, life on earth and life after death.

## Do you want more of Kardec's books?

This is the small edition, with one book. The [full plugin, Kardec Original Texts](https://github.com/mpaiva/kardec-original-texts), has six: *Le Livre des Esprits*, *Le Livre des Médiums*, *L'Évangile selon le spiritisme*, *Le Ciel et l'Enfer*, *La Genèse* and this one. It is free too. You only need one of the two plugins.

## Content notice

Please read this before you use the plugin. The book was written in France in the 19th century, and some parts can be hard to read.

- **19th century language and ideas.** Some passages use words and ideas about race, peoples, disability and mental illness that are wrong and can hurt. They are quoted and translated as written, with a separate historical note. Quoting them does not mean agreeing with them.
- **Suicide and death.** The book discusses death and what may come after it, and mentions suicide. These are religious and moral views of the time, not medical or psychological advice. If you are thinking about harming yourself, please contact your local emergency number, a crisis line or someone you trust now.
- **Religion.** The book teaches a religious and philosophical doctrine, and it criticizes some beliefs of other religions. The plugin presents what Kardec taught. It does not claim that it is true, and it does not ask you to believe it.

## Example questions

- **English:** What is Spiritism, according to Kardec?
- **Português:** O que Kardec responde a quem diz que os médiuns são charlatães?
- **Español:** ¿Qué pasa con el alma después de la muerte, según Kardec?
- **Français :** Que répond Kardec au prêtre sur les démons ?

## How to install it

In Claude Code, type:

```
/plugin install kardec-what-is-spiritism --marketplace mpaiva/kardec-original-texts
```

Then ask a question in any language. You can also call the skill by name with `/kardec-what-is-spiritism:kardec-what-is-spiritism`.

## Limits

- It holds one book. If the answer is in another book by Kardec, the plugin says that it is not here.
- Claude can make mistakes. Check the quote and the citation before you rely on them.
- The text was read by machine and then corrected, so a few errors may remain. Please [report a text error](https://github.com/mpaiva/kardec-original-texts/issues/new).
- Translations are made by Claude. They are not official.

## Privacy

The plugin is text only. It runs no code, collects no data and sends nothing to outside services. Your conversation with Claude is still covered by the terms of the Claude product you use.

## Source and license

The text is in the public domain. The instructions are under the MIT License. `NOTICE.md` has the edition, a link to the page images, and what was done to the text.

## Independence

This is an independent project. It is not affiliated with Anthropic or with any Spiritist organization.
