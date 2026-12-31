#!/usr/bin/env python3
"""List the printed lines of a scan that are not in the text of one work.

Usage: python3 scripts/compare_with_scan.py <work folder> <OCR folder> [limit]

Example: python3 scripts/compare_with_scan.py la-genese work/gen

The OCR folder holds the JSON files written by ocr_page_image.swift. A line is
listed when less than the limit (default 0.6) of its letters match. Page
headers, page numbers and badly read lines are listed too, so look at the page
before you change anything.
"""
import json
import pathlib
import sys

from textlib import REFERENCES, body, chapter_files, letters

SIZE = 4


def score(line, places):
    """Share of the line's letter groups that appear close together in the text."""
    near = {}
    total = len(line) - SIZE + 1
    for i in range(total):
        for at in places.get(line[i:i + SIZE], ()):
            near[(at - i) // 8] = near.get((at - i) // 8, 0) + 1
    return max((n + near.get(k + 1, 0) for k, n in near.items()), default=0) / total


def main():
    if len(sys.argv) < 3:
        print(__doc__)
        return 2
    work, folder = sys.argv[1], pathlib.Path(sys.argv[2])
    limit = float(sys.argv[3]) if len(sys.argv) > 3 else 0.6
    text = letters("".join(body(p) for p in chapter_files() if p.parent.name == work))
    if not text:
        print(f"no text for {work} in {REFERENCES}")
        return 2
    places = {}
    for i in range(len(text) - SIZE + 1):
        places.setdefault(text[i:i + SIZE], []).append(i)
    for path in sorted(folder.glob("*.json"), key=lambda p: int(p.stem)):
        for line in json.loads(path.read_text(encoding="utf-8"))["lines"]:
            plain = letters(line["t"])
            if len(plain) < 12 or plain in text:
                continue
            s = score(plain, places)
            if s < limit:
                print(f"page {path.stem}  {s:.2f}  {line['t']}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
