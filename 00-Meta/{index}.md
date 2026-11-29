---
title: Cổng chào – Bản đồ Tri thức Tổng quan
type: moc
section: 00-Meta
status: sprout
tags: [moc, meta, home]
created: 2026-11-29
updated: 2026-11-29
---

# 🌿 Cổng chào – Bản đồ Tri thức Tổng quan

> [!abstract] Về khu vườn này
> Đây là **Digital Garden** về Game Design và các lĩnh vực khoa học nền tảng (Tâm lý học, Kinh tế học, Điều khiển học, Tự sự học, HCI). Khu vườn bắt đầu từ thiết kế game và dần mở rộng sang các *hệ thống của thế giới thực* thông qua các ghi chú nguyên tử (atomic notes) liên kết chéo.

## 🎯 Định nghĩa & Vai trò

- **Định nghĩa:** 
- **Vai trò:** 

## 🗺️ Bản đồ nhánh cấp cao

```mermaid
graph TD
    META["00 · Meta"] --> GD["10 · Game Design"]
    GD --> PSY["20 · Psychology & Cognitive Science"]
    GD --> ECO["30 · Economics & Market Systems"]
    GD --> CYB["40 · Cybernetics & Systems Theory"]
    GD --> NAR["50 · Narratology & Dramaturgy"]
    GD --> HCI["60 · Physics, Ergonomics & HCI"]
    GD --> FN["70 · Field Notes & Reviews"]
    FN -.-> GD
```

## 📚 Các nhánh tri thức

| Nhánh | Vai trò | Cổng vào |
| :--- | :--- | :--- |
| 10 · Game Design | Trục trung tâm – 6 trụ cột thiết kế game | [[10-Game-Design/{index}\|Game Design MOC]] |
| 20 · Psychology & Cognitive Science | Nguyên lý tâm lý học hành vi & nhận thức | [[20-Psychology-Cognitive-Science/{index}\|Psychology MOC]] |
| 30 · Economics & Market Systems | Kinh tế học vĩ mô & cân bằng thị trường | [[30-Economics-Market-Systems/{index}\|Economics MOC]] |
| 40 · Cybernetics & Systems Theory | Điều khiển học & hệ thống phức hợp | [[40-Cybernetics-Systems-Theory/{index}\|Cybernetics MOC]] |
| 50 · Narratology & Dramaturgy | Tự sự học & nghệ thuật kịch | [[50-Narratology-Dramaturgy/{index}\|Narratology MOC]] |
| 60 · Physics, Ergonomics & HCI | Công thái học & tương tác người – máy | [[60-Physics-Ergonomics-HCI/{index}\|HCI MOC]] |
| 70 · Field Notes & Reviews | Nghiên cứu điển hình (Case Studies) | [[70-Field-Notes-Reviews/{index}\|Field Notes MOC]] |

## 🧭 Ghi chú định hướng (Meta)

- [[00-Meta/about-this-garden|Mục đích & Phạm vi]] — Tuyên ngôn tác giả, lý do bắt đầu từ Game Design và lộ trình mở rộng sang Kinh tế, Điều khiển học, Tâm lý nhận thức.
- [[00-Meta/digital-gardening-philosophy|Triết lý canh tác tri thức]] — Quy ước trạng thái ghi chú: `#seed` → `#sprout` → `#evergreen`.
- [[00-Meta/taxonomy-and-reading-guide|Hướng dẫn đọc & điều hướng]] — Cách dùng Backlinks, chuyển đổi giữa nhánh `10` và nhánh `20–60`, cùng 2 lộ trình đọc gợi ý.

## 🌱 Quy ước trạng thái

| Trạng thái | Tag | Ý nghĩa |
| :--- | :--- | :--- |
| Mầm cây | `#seed` | Ghi chú thô, mới thu thập |
| Cây non | `#sprout` | Đang tổng hợp, liên kết |
| Cây trưởng thành | `#evergreen` | Ghi chú bền vững, đã kiểm chứng |

## 🧩 Quy ước Frontmatter

```yaml
---
title: Tên ghi chú
type: concept | moc | matrix | case-study | meta
section: 10-Game-Design
status: seed | sprout | evergreen
tags: [tag-1, tag-2]
created: YYYY-MM-DD
updated: YYYY-MM-DD
---
```

> [!tip] Dashboard
> Mở file `Knowledge-Dashboard.html` ở thư mục gốc để xem tổng quan tiến độ, đồ thị liên kết và danh sách ghi chú đang được lên kế hoạch.
