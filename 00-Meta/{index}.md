---
title: Cổng chào – Bản đồ Tri thức Tổng quan
type: moc
section: 00-Meta
status: scaffold
reviewed: false
tags: [moc, meta, home, zettelkasten]
created: 2026-11-29
updated: 2027-01-02
---

# 🏙️ Cổng chào – Bản đồ Đô thị Tri thức (Zettelkasten 5 Lớp)

> [!abstract] Về Đô thị Tri thức này
> Hệ thống được tổ chức theo **kiến trúc Zettelkasten × Johnny-Decimal 5 Lớp Tri thức**, tách bạch hoàn toàn giữa **Lý thuyết/Cơ chế nguyên tử** (`10-Atoms`), **Nguồn sách/tài liệu** (`20-Sources`), **Lịch sử & Phả hệ** (`30-History-and-Lineages`), **Phân tích & Case Study** (`40-Case-Studies-and-Analysis`) và **Góc nhìn tổng hợp cá nhân** (`50-Synthesis-and-My-Lenses`).

## 🗺️ Luồng Tri thức 1 Chiều

```mermaid
graph TD
    META["00 · Meta & Điều hướng"] --> SRC["20 · Sources (Literature Notes)"]
    SRC -- "chiết xuất" --> ATM["10 · Atoms (Lý thuyết & Cơ chế Nguyên tử)"]
    ATM -- "lắp ghép & trích dẫn" --> HIS["30 · History & Lineages"]
    ATM -- "kiểm chứng thực địa" --> CS["40 · Case Studies & Analysis"]
    HIS -.-> CS
    ATM -- "tổng hợp" --> SYN["50 · Synthesis & My Lenses"]
    CS -.-> SYN
```

## 🏛️ 5 Lớp Tri thức Chính

| Lớp | Vai trò | Cổng vào |
| :--- | :--- | :--- |
| **10 · Atoms** | ★ Lý thuyết & Cơ chế nguyên tử (1 file = 1 ý, tái sử dụng đa game & đa ngành) | [[10-Atoms/{index}\|10 · Atoms MOC]] |
| **20 · Sources** | ★ Ghi chép trung thành theo nguồn đọc/xem (Sách, Giáo trình, Video Essay) | [[20-Sources/{index}\|20 · Sources MOC]] |
| **30 · History & Lineages** | ★ Lịch sử tiến hóa thể loại & hồ sơ nhà làm game / studio | [[30-History-and-Lineages/{index}\|30 · History & Lineages MOC]] |
| **40 · Case Studies & Analysis** | ★ Phân tích thực địa, Case Study game, Khảo sát & Media | [[40-Case-Studies-and-Analysis/{index}\|40 · Case Studies & Analysis MOC]] |
| **50 · Synthesis & My Lenses** | ★ Góc nhìn, lăng kính & khung tư duy tổng hợp riêng | [[50-Synthesis-and-My-Lenses/{index}\|50 · Synthesis & My Lenses MOC]] |

## 🧭 Ghi chú định hướng (Meta)

- [[00-Meta/about-this-garden|Mục đích & Phạm vi]] — Tuyên ngôn tác giả, lý do bắt đầu từ Game Design và lộ trình mở rộng sang các ngành khoa học nền tảng.
- [[00-Meta/digital-gardening-philosophy|Triết lý quy hoạch Đô thị Tri thức]] — Quy ước tiến độ công trình ghi chú: `#blueprint` → `#scaffold` → `#landmark`.
- [[00-Meta/taxonomy-and-reading-guide|Hướng dẫn đọc & điều hướng]] — Cách dùng Backlinks, luồng liên kết 5 lớp và lộ trình đọc gợi ý.
- [[00-Meta/world-fields-map|Bản đồ các ngành lớn của thế giới]] — 43 ngành lớn chia 5 nhóm theo cách kiểm chứng đúng sai, kèm liên hệ với game design.
- [[00-Meta/ludo-books-catalog-and-licenses|Danh mục Sách & Chính sách Bản quyền – Ludo Books]] — Tổng hợp 69 nguồn sách/tư liệu từ `alexchristine/ludo-books` kèm 6 mức bản quyền (`A`, `B1`, `B2`, `E`, `C`, `D`).

## 🏗️ Quy ước tiến độ công trình

| Giai đoạn | Trạng thái | Ý nghĩa |
| :--- | :--- | :--- |
| Bản vẽ | `blueprint` | Ghi chú thô, mới phác khung & thu thập nguồn |
| Đang thi công | `scaffold` | Đang tổng hợp, dựng cấu trúc & nối liên kết |
| Công trình biểu tượng | `landmark` | Ghi chú chuẩn mực, bền vững, đã kiểm chứng |

## 🧩 Quy ước Frontmatter

```yaml
---
title: Tên ghi chú
type: concept | mechanic | moc | matrix | case-study | field-note | review | template | meta | reference
section: 10-Atoms | 20-Sources | 30-History-and-Lineages | 40-Case-Studies-and-Analysis | 50-Synthesis-and-My-Lenses
status: blueprint | scaffold | landmark
tags: [tag-1, tag-2]
created: YYYY-MM-DD
updated: YYYY-MM-DD
---
```

> [!tip] Dashboard
> Mở `Knowledge-Dashboard.html` (hoặc bản web GitHub Pages) để duyệt cây 3 cấp, đồ thị liên kết, Tour hướng dẫn và **GDD Crafting** (gồm Mechanics Crafting và Narrative Crafting, cả ba nhập xuất được file `.md`).
