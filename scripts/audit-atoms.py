#!/usr/bin/env python3
"""Kiểm tra tính atomic của vault.

Chạy từ thư mục gốc của vault:  python scripts/audit-atoms.py
Chỉ đọc, không sửa file nào. Thoát với mã 1 nếu có lỗi (link hỏng, bài trùng, tên tác giả).

Lỗi:      link hỏng · hai bài trùng tên hoặc trùng tiêu đề · atom đặt theo tên tác giả
Cảnh báo: atom chưa có nội dung · atom chỉ có bảng đối chiếu, thiếu phần thân · atom dài hơn 1.500 từ (có thể đang gộp nhiều ý)
"""
import re
import sys
from collections import defaultdict
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
LAYERS = [
    "00-Meta",
    "10-Atoms",
    "20-Sources",
    "30-History-and-Lineages",
    "40-Case-Studies-and-Analysis",
    "50-Synthesis-and-My-Lenses",
    "70-My-Opinion",
]
AUTHORS = ["schell", "swink", "sellers", "sakurai", "design-doc", "phe-game", "gmtk", "mckee"]
LONG_WORDS = 1500
STUB_WORDS = 60
MIN_MAIN_WORDS = 60


def frontmatter_and_body(text):
    match = re.match(r"---\n(.*?)\n---\n?", text, re.S)
    return (match.group(1), text[match.end():]) if match else ("", text)


def without_code(text):
    text = re.sub(r"```.*?```", "", text, flags=re.S)
    return re.sub(r"`[^`\n]*`", "", text)


def content_words(body):
    """Số từ của phần nội dung, bỏ tiêu đề, link điều hướng, mục Gốc khoa học và mục Liên kết."""
    body = re.sub(r"^## (🧬|🔗).*?(?=^## |\Z)", "", body, flags=re.S | re.M)
    body = re.sub(r"^(#|↑).*$", "", body, flags=re.M)
    return len(body.split())


def main_words(body):
    """Như content_words nhưng bỏ thêm mục Đối chiếu, để biết atom đã có phần thân chưa."""
    return content_words(re.sub(r"^## (Nguồn & )?Đối chiếu.*?(?=^## |\Z)", "", body, flags=re.S | re.M))


def load_notes():
    notes = {}
    for layer in LAYERS:
        for path in sorted((ROOT / layer).rglob("*.md")):
            key = path.relative_to(ROOT).with_suffix("").as_posix()
            notes[key] = path.read_text(encoding="utf-8").replace("\r", "")
    return notes


def broken_links(notes):
    by_name = defaultdict(list)
    for key in notes:
        by_name[key.rsplit("/", 1)[-1]].append(key)

    found = []
    for key, text in notes.items():
        for match in re.finditer(r"(!?)\[\[([^\]]+)\]\]", without_code(text)):
            if match.group(1):
                continue
            raw = re.split(r"\\?\|", match.group(2))[0]
            target, _, heading = raw.partition("#")
            target = target.strip().removesuffix(".md")
            if not target:
                resolved = key
            elif target in notes:
                resolved = target
            elif "/" not in target and by_name.get(target):
                resolved = by_name[target][0]
            else:
                found.append((key, raw))
                continue
            headings = {h.strip() for h in re.findall(r"^#+ (.*)$", notes[resolved], re.M)}
            if heading and heading.strip() not in headings:
                found.append((key, raw))
    return found


def duplicates(notes):
    groups = defaultdict(set)
    for key, text in notes.items():
        name = key.rsplit("/", 1)[-1]
        if name == "{index}":
            continue
        groups["tên file " + name].add(key)
        title = re.search(r'^title: *"?(.*?)"?$', frontmatter_and_body(text)[0], re.M)
        if title:
            groups["tiêu đề " + title.group(1).lower()].add(key)
    return [(label, sorted(keys)) for label, keys in groups.items() if len(keys) > 1]


def report(title, items):
    print(f"\n{title}: {len(items)}")
    for item in items:
        print("  -", item)


def main():
    if hasattr(sys.stdout, "reconfigure"):
        sys.stdout.reconfigure(encoding="utf-8")

    notes = load_notes()
    atoms = {k: v for k, v in notes.items() if k.startswith("10-Atoms/") and not k.endswith("{index}")}
    words = {k: content_words(frontmatter_and_body(v)[1]) for k, v in atoms.items()}

    links = [f"{key} → {target}" for key, target in broken_links(notes)]
    dupes = [f"{label}: {', '.join(keys)}" for label, keys in duplicates(notes)]
    authored = [k for k in atoms if any(a in k.rsplit("/", 1)[-1] for a in AUTHORS)]

    print(f"{len(notes)} ghi chú, {len(atoms)} atom")
    report("LỖI · Link hỏng", links)
    report("LỖI · Bài trùng", dupes)
    report("LỖI · Atom đặt theo tên tác giả", authored)
    report("Cảnh báo · Atom chưa có nội dung", [k for k, n in words.items() if n < STUB_WORDS])
    report(
        "Cảnh báo · Atom thiếu phần thân (mới có bảng đối chiếu)",
        [k for k, v in atoms.items() if words[k] >= STUB_WORDS and main_words(frontmatter_and_body(v)[1]) < MIN_MAIN_WORDS],
    )
    report(
        f"Cảnh báo · Atom dài hơn {LONG_WORDS} từ",
        [f"{k} ({n} từ)" for k, n in sorted(words.items(), key=lambda kv: -kv[1]) if n > LONG_WORDS],
    )
    return 1 if links or dupes or authored else 0


if __name__ == "__main__":
    sys.exit(main())
