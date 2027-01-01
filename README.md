---
title: README – Knowledge System
type: meta
section: root
status: scaffold
reviewed: false
tags: [meta, readme, zettelkasten]
created: 2026-11-29
updated: 2026-12-28
---

# 🏙️ Knowledge System – Đô thị Tri thức (Zettelkasten 5 Lớp)

Vault Obsidian (xuất bản qua **Quartz** + **Knowledge Dashboard**) tổ chức tri thức Game Design & các khoa học nền tảng theo **5 lớp tri thức Zettelkasten × Johnny-Decimal**, đảm bảo lý thuyết nguyên tử không bị trộn lẫn với nguồn sách, lịch sử, case study hay góc nhìn cá nhân.

👉 Bắt đầu tại: [[00-Meta/{index}|Cổng chào – Bản đồ Tri thức Tổng quan]]

## 🗂️ Cấu trúc thư mục (Plan A — 5 Lớp Tri thức)

```text
Knowledge System/
├── 00-Meta/                          # Điều hướng (MOC tổng, Tours, Quy ước, Danh mục sách)
│   ├── {index}.md
│   ├── Tours/
│   └── ludo-books-catalog-and-licenses.md
│
├── 10-Atoms/                         # ★ LỚP 1: LÝ THUYẾT & CƠ CHẾ NGUYÊN TỬ (1 file = 1 ý)
│   ├── 11-Game-Concepts/             # 7 trụ cột Game Design (01–06, 08)
│   ├── 12-Atomic-Mechanics/          # Kho Cơ chế Nguyên tử (cấp cho Mechanics Crafting)
│   └── 13-Foundational-Sciences/     # 5 ngành khoa học nền tảng (Psychology, Economics, Cybernetics, Narratology, Physics-HCI)
│
├── 20-Sources/                       # ★ LỚP 2: LITERATURE NOTES (Ghi chép theo nguồn đọc/xem)
│   ├── Books-and-Courses/
│   └── Video-Essays-and-Talks/
│
├── 30-History-and-Lineages/          # ★ LỚP 3: LỊCH SỬ & PHẢ HỆ GAME
│   ├── Genre-Lineages/
│   ├── Auteurs-and-Studios/
│   └── Eras-and-Turning-Points/
│
├── 40-Case-Studies-and-Analysis/     # ★ LỚP 4: PHÂN TÍCH THỰC ĐỊA & CASE STUDY
│   ├── Game-Case-Studies/
│   ├── Field-Notes-and-Taxonomies/
│   └── Music-and-Media/
│
├── 50-Synthesis-and-My-Lenses/       # ★ LỚP 5: GÓC NHÌN & KHUNG TƯ DUY CÁ NHÂN
│   └── game-elements-and-core-essence.md
│
├── 70-My-Opinion/                    # Ngoài 5 lớp: review cá nhân về game/phim/anime, trỏ tới nhạc trong Music-and-Media
│
├── 99-Files/                         # Tài nguyên nội bộ (Template, Images)
└── _staging/                         # (chỉ local, KHÔNG commit) dữ liệu thô / UI demo
```

| Nhánh | Vai trò | MOC |
| :--- | :--- | :--- |
| `00-Meta` | Giới thiệu, quy ước, Tours, danh mục sách & bản quyền | [[00-Meta/{index}]] |
| `10-Atoms` | Lý thuyết Game Design, Kho Cơ chế Nguyên tử, 5 ngành khoa học gốc | [[10-Atoms/{index}]] |
| `20-Sources` | Sách kinh điển, giáo trình, video essay | [[20-Sources/{index}]] |
| `30-History-and-Lineages` | Phả hệ thể loại game & hồ sơ tác giả/studio | [[30-History-and-Lineages/{index}]] |
| `40-Case-Studies-and-Analysis` | Case study game, khảo sát thực địa, media | [[40-Case-Studies-and-Analysis/{index}]] |
| `50-Synthesis-and-My-Lenses` | Khung tư duy & góc nhìn tổng hợp cá nhân | [[50-Synthesis-and-My-Lenses/{index}]] |
| `70-My-Opinion` | Ý kiến, review cá nhân về game, phim, anime (ngoài 5 lớp) | [[70-My-Opinion/{index}]] |

## ✍️ Frontmatter chuẩn
```yaml
---
title: Tên ghi chú dễ đọc
type: concept        # concept | mechanic | moc | matrix | case-study | field-note | review | meta | reference
section: 10-Atoms    # 00-Meta | 10-Atoms | 20-Sources | 30-History-and-Lineages | 40-Case-Studies-and-Analysis | 50-Synthesis-and-My-Lenses | 70-My-Opinion
status: blueprint    # blueprint | scaffold | landmark
tags: [game-feel, latency]
created: 2026-11-29
updated: 2026-12-19
---
```
