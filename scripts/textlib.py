"""Small helpers shared by the scripts in this folder."""
import pathlib
import re
import unicodedata

ROOT = pathlib.Path(__file__).resolve().parent.parent
PLUGIN = ROOT / "plugins" / "kardec-original-texts"
REFERENCES = PLUGIN / "skills" / "kardec-original-texts" / "references"


def chapter_files():
    return sorted(p for p in REFERENCES.rglob("*.md") if p.name != "INDEX.md")


def body(path):
    """The text of a chapter file, without the header above the first line."""
    return path.read_text(encoding="utf-8").split("\n---\n", 1)[1]


def same_words(text):
    """Remove layout only: Markdown marks, line breaks, quote and space styles."""
    text = re.sub(r"^\s*>\s?", "", text, flags=re.M)
    text = text.replace("’", "'").replace("‘", "'").replace("*", "").replace("\u00a0", " ").replace("\u202f", " ")
    text = re.sub(r"[«»“”\"]", " ", text)
    text = re.sub(r"\s+([;:?!,.)])", r"\1", text)
    return re.sub(r"\s+", " ", text).strip()


def letters(text):
    """Only plain letters and digits, to compare with a rough OCR reading."""
    text = unicodedata.normalize("NFD", text.lower().replace("œ", "oe").replace("æ", "ae"))
    return re.sub(r"[^a-z0-9]", "", text)
