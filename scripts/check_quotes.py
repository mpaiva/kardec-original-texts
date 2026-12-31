#!/usr/bin/env python3
"""Check the French quotes of an answer, word for word, against the texts.

Usage: python3 scripts/check_quotes.py answer.md [more.md ...]

A quote is any text between « and ». Text cut with [...] is checked
piece by piece, and all the pieces must be in the same chapter file, in order.
Spaces, quote marks, apostrophe style and Markdown marks are ignored.
Every word, accent and other punctuation mark must match.
"""
import re
import sys

from textlib import REFERENCES, body, chapter_files, same_words


def quotes(text):
    text = re.sub(r"^\s*>\s?", "", text, flags=re.M)
    depth, start = 0, 0
    for m in re.finditer("[«»]", text):
        if m[0] == "«":
            if depth == 0:
                start = m.end()
            depth += 1
        elif depth:
            depth -= 1
            if depth == 0:
                yield text[start:m.start()].strip()


def find(quote, texts):
    pieces = [same_words(p) for p in re.split(r"\[(?:\.\.\.|…)\]", quote)]
    pieces = [p for p in pieces if p]
    for name, text in texts:
        at = 0
        for p in pieces:
            at = text.find(p, at)
            if at < 0:
                break
            at += len(p)
        else:
            if pieces:
                return name
    return None


def main():
    if len(sys.argv) < 2:
        print(__doc__)
        return 2
    texts = [(p.relative_to(REFERENCES).as_posix(), same_words(body(p))) for p in chapter_files()]
    bad = 0
    for path in sys.argv[1:]:
        with open(path, encoding="utf-8") as f:
            found = list(quotes(f.read()))
        print(f"{path}: {len(found)} quotes")
        for q in found:
            where = find(q, texts)
            bad += where is None
            short = re.sub(r"\s+", " ", q)[:80]
            print(f"  {'PASS' if where else 'FAIL'}  {short}  [{where or 'not found'}]")
    return 1 if bad else 0


if __name__ == "__main__":
    sys.exit(main())
