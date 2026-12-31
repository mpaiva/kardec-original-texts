# Kardec Original Texts

This plugin adds one skill to Claude. It answers questions about Allan Kardec's Spiritism using only his original French texts. For each main point it gives the French quote, a translation into your language, and the work, edition, chapter and item number, so you can check it yourself.

## What is inside

- `skills/kardec-original-texts/SKILL.md`: the instructions Claude follows
- `skills/kardec-original-texts/references/`: six works by Kardec in French, split by chapter, with an index
- `NOTICE.md`: the source and edition of every text, and what was done to it
- `LICENSE`: the MIT License, for the instructions

The six works are *Le Livre des Esprits* (1860), *Le Livre des Médiums* (1862), *L'Évangile selon le spiritisme* (1866), *Le Ciel et l'Enfer* (1865), *La Genèse* (1868) and *Qu'est-ce que le spiritisme* (1868).

## Content notice

Please read this before you use the plugin. Kardec's books were written in France in the 1850s and 1860s, and some parts can be hard to read.

- **19th century language and ideas.** Some passages use words and ideas about race, peoples, women, disability and mental illness that are wrong and can hurt. They are quoted and translated as written, with a separate historical note. Quoting them does not mean agreeing with them.
- **Suicide and death.** The books discuss suicide, grief and death, sometimes in harsh terms. *Le Ciel et l'Enfer* has a whole chapter on people who died by suicide. These are religious and moral views of the time, not medical or psychological advice. If you are thinking about harming yourself, please contact your local emergency number, a crisis line or someone you trust now.
- **Religion.** The books teach a religious and philosophical doctrine, and they criticize some beliefs of other religions. The plugin presents what Kardec taught. It does not claim that it is true, and it does not ask you to believe it.

## How to install it

In Claude Code, type:

```
/plugin install kardec-original-texts --marketplace mpaiva/kardec-original-texts
```

## How to use it

Ask a question in any language. For example: "What did Kardec write about reincarnation?" You can also call the skill by name with `/kardec-original-texts:kardec-original-texts`.

## Privacy

The plugin is text only. It runs no code, collects no data and sends nothing to outside services. Your conversation with Claude is still covered by the terms of the Claude product you use.

## Independence

This is an independent project. It is not affiliated with Anthropic or with any Spiritist organization.

Other ways to install, limits and the way to report an error are in the [main README of the repository](https://github.com/mpaiva/kardec-original-texts#readme).
