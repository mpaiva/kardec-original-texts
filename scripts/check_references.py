#!/usr/bin/env python3
"""Check the reference files: size, encoding, headers, item numbers, index.

Usage: python3 scripts/check_references.py
"""
import re
import sys

from textlib import PLUGIN, REFERENCES, ROOT, body, chapter_files

MAX_FILE = 200_000
MAX_PLUGIN_FILES = 500
MAX_REPO = 50 * 1024 * 1024
# The small plugin holds a copy of one book. Both copies must stay the same.
ONE_BOOK = ROOT / "plugins" / "kardec-what-is-spiritism" / "skills" / "kardec-what-is-spiritism" / "references"
MISSING_IN_EDITION = {("le-livre-des-esprits", 1011)}


def main():
    problems = []
    index = (REFERENCES / "INDEX.md").read_text(encoding="utf-8")
    linked = set(re.findall(r"\]\(([^)]+\.md)\)", index))
    names = set()
    for path in chapter_files():
        name = path.relative_to(REFERENCES).as_posix()
        names.add(name)
        text = path.read_text(encoding="utf-8")
        if not text.startswith("# ") or "\n- Édition : " not in text or "\n---\n" not in text:
            problems.append(f"{name}: header is not complete")
            continue
        found = re.search(r"^- Numéros : (\d+)(?: à (\d+))?$", text, re.M)
        if found:
            first, last = int(found[1]), int(found[2] or found[1])
            starts = {int(n) for n in re.findall(r"^(?:## )?(\d+)(?:\. |° )", body(path), re.M)}
            for n in range(first, last + 1):
                if n not in starts and (path.parent.name, n) not in MISSING_IN_EDITION:
                    problems.append(f"{name}: item {n} not found")
    problems += [f"INDEX.md: no entry for {n}" for n in sorted(names - linked)]
    problems += [f"INDEX.md: link to a missing file {n}" for n in sorted(linked - names)]

    copy = {p.relative_to(ONE_BOOK).as_posix(): p for p in ONE_BOOK.glob("*/*.md")}
    book = {n for n in names if n.startswith("qu-est-ce-que-le-spiritisme/")}
    for name in sorted(book | set(copy)):
        if name not in copy or name not in book or copy[name].read_bytes() != (REFERENCES / name).read_bytes():
            problems.append(f"{name}: not the same in the two plugins")

    files = [p for p in PLUGIN.rglob("*") if p.is_file()]
    if len(files) >= MAX_PLUGIN_FILES:
        problems.append(f"plugin has {len(files)} files")
    total = 0
    for path in ROOT.rglob("*"):
        if ".git" in path.parts:
            continue
        name = path.relative_to(ROOT).as_posix()
        if path.is_symlink():
            problems.append(f"{name}: symlink")
        elif path.is_file() and not name.startswith(("sources/", "work/")):
            total += path.stat().st_size
            if path.name == ".DS_Store" or path.suffix.lower() in {".pdf", ".zip"}:
                problems.append(f"{name}: file type not allowed")
            if path.stat().st_size >= MAX_FILE:
                problems.append(f"{name}: {path.stat().st_size} bytes")
            if path.suffix == ".png":
                continue
            try:
                path.read_text(encoding="utf-8")
            except UnicodeDecodeError:
                problems.append(f"{name}: not UTF-8")
    if total >= MAX_REPO:
        problems.append(f"repository has {total} bytes")

    print("\n".join(problems) or "No problems found.")
    print(f"{len(names)} chapter files, {len(files)} plugin files, {total / 1e6:.1f} MB in the repository")
    return 1 if problems else 0


if __name__ == "__main__":
    sys.exit(main())
