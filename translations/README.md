# Translations

Translations of the six books, made from the French texts in this repository. There is one folder for each language and one file for each chapter, such as `en/spirits-livre-1-chapitre-01.json`. `languages.json` lists the languages.

## What a file has

```json
{
 "language": "en",
 "chapter": "spirits-livre-1-chapitre-01",
 "title": "God",
 "translator": "Who made the translation",
 "date": "2026-12-31",
 "sections": { "Panthéisme.": "Pantheism." },
 "passages": {
  "n10": {
   "source": "the fingerprint of the French passage, from the API",
   "status": "machine",
   "text": ["10. First paragraph", "Second paragraph"]
  }
 }
}
```

- `sections` gives the translation of each French heading.
- `passages` uses the end of the passage id. Passage `spirits-livre-1-chapitre-01-n10` is `n10`.
- `text` has one entry for each French paragraph, in the same order. Keep item numbers, the dash of a second question, `>` before a note, `*` around a summary, and note numbers such as `(1)`.
- A passage that is not translated yet is left out.

## Status

| Status | When to use it |
|---|---|
| `machine` | Translated by AI. No person has checked it. |
| `checked` | Also compared with the French, and a person found meaning errors in at most 4 of 200 passages chosen at random. |
| `reviewed` | A person fluent in both languages read this exact passage against the French. Add `reviewed_by`, with a name or `anonymous`. |

## Rules

- Translate from the French here, not from another translation. Modern translations are usually under copyright.
- Do not soften, shorten or explain, also where the text is outdated or offensive.
- If the French is corrected later, the API marks the passage as out of date. Update the text, then copy the new fingerprint to `source`.

To check your work, run `sh website/build.sh` from the top folder.

## License

The translations are under the [Creative Commons Attribution-ShareAlike 4.0 license](https://creativecommons.org/licenses/by-sa/4.0/). *Le Livre des Esprits* started from the French Wikisource transcription, which has the same license.
