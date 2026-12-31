# Scripts

These scripts were written to prepare and check the texts. They are not part of the plugin, and the plugin never runs them. They need Python 3.9 or later and no extra packages. The Swift program needs a Mac.

| Script | What it does |
|---|---|
| `fetch_sources.py` | Downloads the page scans into `sources/`, and tells you which one to download by hand |
| `ocr_page_image.swift` | Reads the pages of a scan with the text recognition built into macOS |
| `compare_with_scan.py` | Lists printed lines that are missing from a text |
| `check_references.py` | Checks file sizes, headers, item numbers and the index, and that both plugins have the same copy of *Qu'est-ce que le spiritisme* |
| `check_quotes.py` | Checks the French quotes of an answer, word for word, against the texts |

The texts were not made by these scripts alone. The first draft came from several machine readings of the same pages, and the doubtful places were then compared with the page images and corrected by hand. For that reason, the files in `references/` are the master copy. Edit them directly, and explain each change with a page number.
