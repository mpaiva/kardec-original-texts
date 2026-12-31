#!/usr/bin/env python3
"""Download the page scans used to prepare and check the texts.

Usage: python3 scripts/fetch_sources.py [folder]      (default folder: sources)

The scans are large and are not part of this repository. One scan has to be
downloaded by hand, because Google Books asks for a human check.
"""
import json
import os
import sys
import urllib.parse
import urllib.request

ITEMS = {
    "ldm": "bub_gb_nXbosuj41B4C",
    "ldm-1865-for-page-230": "bub_gb_bfFnqBlQGq8C",
    "ese": "lvangileselonles00kard",
    "ese-second-copy-for-page-189": "bub_gb_yfcU9eVzmVMC",
    "cei": "lecieletlenferou00riva",
    "gen": "bub_gb_DIErB97VOk8C",
    "lde": "philosophiespir00kardgoog",
}
BY_HAND = {
    "qes": "https://books.google.com/books?id=XLVvYJeqDssC",
}
AGENT = {"User-Agent": "kardec-texts-research/0.1"}


def get(url):
    return urllib.request.urlopen(urllib.request.Request(url, headers=AGENT), timeout=120)


def main():
    out = sys.argv[1] if len(sys.argv) > 1 else "sources"
    os.makedirs(out, exist_ok=True)
    failed = []
    for name, item in ITEMS.items():
        path = os.path.join(out, name + ".pdf")
        if os.path.exists(path):
            print("already here:", path)
            continue
        try:
            with get(f"https://archive.org/metadata/{item}") as r:
                files = [f["name"] for f in json.load(r)["files"]]
            pdfs = [f for f in files if f.endswith(".pdf") and not f.endswith("_text.pdf")]
            if not pdfs:
                raise OSError("no PDF in this item")
            url = f"https://archive.org/download/{item}/{urllib.parse.quote(pdfs[0])}"
            with get(url) as r, open(path + ".part", "wb") as f:
                while chunk := r.read(1 << 20):
                    f.write(chunk)
            os.replace(path + ".part", path)
            print("downloaded:", path)
        except (OSError, KeyError, ValueError) as e:
            failed.append((name, f"https://archive.org/details/{item}", e))
    for name, url in BY_HAND.items():
        path = os.path.join(out, name + ".pdf")
        if not os.path.exists(path):
            print(f"download by hand: {url}\n  and save it as {path}")
    for name, url, e in failed:
        print(f"FAILED {name}: {e}\n  download the PDF by hand from {url}")
    return 1 if failed else 0


if __name__ == "__main__":
    sys.exit(main())
