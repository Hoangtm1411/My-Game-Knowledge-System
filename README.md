---
title: README – Knowledge System
type: meta
section: root
status: scaffold
tags: [meta, readme]
created: 2026-11-29
updated: 2026-12-11
---

# 🏙️ Knowledge System – Đô thị Tri thức về Game Design & Khoa học Hệ thống

Vault Obsidian (sẵn sàng xuất bản bằng **Quartz**) tổ chức tri thức Game Design từ 35 tài liệu nguồn (Sellers, Swink, Schell, McKee, Sakurai, GMTK, Core-A Gaming, GDC…) và mở rộng sang các lĩnh vực khoa học nền tảng qua **ghi chú nguyên tử** liên kết chéo.

👉 Bắt đầu tại: [[00-Meta/{index}|Cổng chào – Bản đồ Tri thức Tổng quan]]

## 🎯 Mục tiêu
1. **Truy xuất nhanh** kiến thức Game Design theo 6 trụ cột bản chất.
2. **Cầu nối đa ngành:** mỗi khái niệm game được liên kết với nguyên lý gốc (tâm lý, kinh tế, điều khiển học, tự sự, HCI).
3. **Kiểm chứng thực tế** qua các nghiên cứu điển hình (case studies).

## 🗂️ Cấu trúc thư mục

```text
Knowledge System/
├── README.md                     ← file này
├── Knowledge-Dashboard.html      ← dashboard trực quan (mở bằng trình duyệt)
├── Cyberpunk.css                 ← giao diện của dashboard (để cùng thư mục)
├── 00-Meta/                      ← cổng chào, triết lý, hướng dẫn đọc
├── 10-Game-Design/               ← trục trung tâm
│   ├── 01-Systems-Thinking-Economy/
│   ├── 02-Game-Feel-Kinesthetics/
│   ├── 03-Player-Psychology-Behavior/
│   ├── 04-Narrative-Architecture/
│   ├── 05-Level-Design-Spatial-Aesthetics/
│   ├── 06-Game-Balancing-Decision-Math/
│   ├── 07-Gaming-Evolution-History/
│   │   ├── 01-Eras-and-Pivots/
│   │   ├── 02-Genre-Lineages/
│   │   ├── 03-Paradigms-and-Shifts/
│   │   └── 04-Auteurs-and-Studios/
│   ├── 08-UI-UX-and-Accessibility/
│   └── 09-My-Lens-System/
├── 20-Psychology-Cognitive-Science/
├── 30-Economics-Market-Systems/
├── 40-Cybernetics-Systems-Theory/
├── 50-Narratology-Dramaturgy/
├── 60-Physics-Ergonomics-HCI/
├── 70-Field-Notes-Reviews/
├── 99-Files/                     ← tài nguyên nội bộ (ẩn trên HTML dashboard)
│   ├── Template/                 ← các mẫu ghi chú cho Obsidian Templates
│   └── Images/                   ← ảnh reference game (Obsidian tự lưu vào đây)
└── _staging/                     ← (chỉ local, KHÔNG commit) dữ liệu thô chưa qua xử lý
```

| Nhánh | Nội dung | MOC |
| :--- | :--- | :--- |
| `00` Meta | Giới thiệu, quy ước, lộ trình đọc | [[00-Meta/{index}]] |
| `10` Game Design | 6 trụ cột × 7 ghi chú | [[10-Game-Design/{index}]] |
| `20` Psychology | SDT, Flow, Cognitive Load, Operant Conditioning | [[20-Psychology-Cognitive-Science/{index}]] |
| `30` Economics | Faucets/Drains, Arbitrage, Stagnation | [[30-Economics-Market-Systems/{index}]] |
| `40` Cybernetics | Feedback, Emergence, Stocks & Flows | [[40-Cybernetics-Systems-Theory/{index}]] |
| `50` Narratology | Narrative Gap, Value Charges, Dilemma | [[50-Narratology-Dramaturgy/{index}]] |
| `60` HCI | Processing Thresholds, Input Mapping, Sensory Illusions | [[60-Physics-Ergonomics-HCI/{index}]] |
| `70` Field Notes | Case studies các tựa game kinh điển | [[70-Field-Notes-Reviews/{index}]] |

**Hiện trạng:** 81 file Markdown theo cấu trúc (14 `{index}.md` + 67 ghi chú đã tạo sẵn properties, chờ điền nội dung). Thư mục `99-Files/` được ẩn khỏi dashboard HTML; khi xuất bản lên Quartz, thêm `"99-Files/Template"` vào `ignorePatterns` trong `quartz.config.ts` (giữ lại `99-Files/Images` để ảnh hiển thị).

## ✍️ Quy ước viết ghi chú

### Frontmatter chuẩn
```yaml
---
title: Tên ghi chú dễ đọc
type: concept        # concept | moc | matrix | case-study | meta
section: 10-Game-Design
status: blueprint    # blueprint | scaffold | landmark
tags: [game-feel, latency]
cover: ""            # link hình đại diện (team dev / game / band / album…)
created: 2026-11-29
updated: 2026-12-11
---
```

### Tiến độ đô thị (Trạng thái công trình)
- 📐 `blueprint` – bản vẽ, ghi chú thô · 🏗️ `scaffold` – đang thi công, tổng hợp · 🏛️ `landmark` – công trình biểu tượng, đã kiểm chứng.

### Liên kết
- Dùng wikilink với **đường dẫn đầy đủ** để tránh trùng tên `index`: `[[10-Game-Design/02-Game-Feel-Kinesthetics/{index}|Game Feel]]`.
- Mỗi ghi chú nên có ít nhất 1 liên kết lên MOC cha và 1–2 liên kết cầu nối đa ngành.
- Trực quan hóa ưu tiên: Mermaid (sơ đồ luồng), LaTeX (công thức), bảng Markdown (ma trận).

### 📥 Quy tắc với thư mục `_staging` (Dữ liệu chưa qua xử lý)
- Thư mục `_staging/` (đổi tên từ `00-Meta/Inbox/`) dùng để gom **dữ liệu thô chưa qua xử lý** trên máy local (bản nháp, ghi chú nhanh từ sách/video, tài liệu đang trích xuất).
- **Không commit hoặc push thư mục `_staging/` lên hệ thống (GitHub / Quartz / Dashboard).** Thư mục này đã được chặn trong `.gitignore`, `quartz.config.ts` và `Knowledge-Dashboard.html`.
- Quy trình chuẩn: ghi nháp / gom nguồn trong `_staging/` → tinh chế, chuẩn hóa frontmatter & liên kết theo template trong `99-Files/Template/` → đưa vào đúng nhánh chính (`10`–`70`) rồi mới commit.

## 📊 Dashboard (`Knowledge-Dashboard.html`)
Dashboard dạng mockup đọc trực tiếp các file `.md` trong vault:
1. Mở `Knowledge-Dashboard.html` bằng **Chrome / Edge**.
2. Bấm **"Mở thư mục vault"** → chọn thư mục `Knowledge System`.
3. Dashboard hiển thị: tổng quan tiến độ, danh sách ghi chú, đồ thị liên kết, danh sách ghi chú đang lên kế hoạch (liên kết chưa có file).
4. Bấm **"Làm mới"** sau khi chỉnh sửa trong Obsidian.

Dashboard đọc các trường `title`, `type`, `status`, `tags`, `section` trong frontmatter, cùng mọi `[[wikilink]]`. Toàn bộ giao diện nằm trong `Cyberpunk.css`; chỉnh màu từng nhánh ở các biến `--branch-*` đầu file.

## 🕳️ Lỗ hổng tri thức cần bổ sung
- Toán xác suất & kinh tế lượng game (Poisson, Markov, Gini).
- Diegetic & Spatial UI/UX, Accessibility, VR/AR.
- Động lực học xã hội quy mô lớn (guild, anti-toxicity, live-ops).
