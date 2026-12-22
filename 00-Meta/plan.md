---
title: "Quy trình Nạp Nguồn & Đối chiếu Đa Tác giả (Source Ingestion Plan)"
aliases:
  - Source Ingestion Plan
  - Quy trình nạp sách và tài liệu
  - Plan nạp nguồn
type: meta
section: 00-Meta
status: landmark
reviewed: false
tags:
  - meta
  - workflow
  - zettelkasten
  - sources
created: 2026-12-19
updated: 2026-12-22
---

# Quy trình Nạp Nguồn & Đối chiếu Đa Tác giả

↑ [[00-Meta/{index}|00 · Meta – Cổng chào]] · [[00-Meta/ludo-books-catalog-and-licenses|Danh mục Sách & Bản quyền]]

> **Mục tiêu:** Quy trình tái sử dụng cho mọi loại nguồn (sách 900 trang, sách ngắn, video essay, series YouTube, bài talk GDC, paper, khóa học) và nhiều tác giả có quan điểm trái ngược nhau — đảm bảo **không phá luật Zettelkasten**, **không bùng nổ số lượng file**, và **giữ nguyên dụng ý của từng tác giả**.

---

## 1. Luật Bất Biến của Kiến Trúc Vault

### Phân vai rạch ròi 3 tầng
| Tầng | Vai trò | Chủ thể phát ngôn | Số lượng file |
|---|---|---|---|
| **`20-Sources/`** | Giữ **mạch lập luận, ví dụ & dụng ý nguyên bản** của từng tác phẩm/tác giả | **Tác giả** (Schell nói gì, Sakurai nói gì, Design Doc / Phê Game nói gì) | **1 file / nguồn** (chỉ tách thành folder 4–6 file theo Part khi quá tải) |
| **`10-Atoms/`** | Lưu **1 nguyên lý lý thuyết** (`11-Game-Concepts`) hoặc **1 cơ chế lắp ghép** (`12-Atomic-Mechanics`) + đối chiếu đa nguồn | **Ngành Game Design** (trung lập, đa nguồn) | **1 file / khái niệm** (không bao giờ nhân bản theo tác giả) |
| **`50-Synthesis-and-My-Lenses/`** | Chốt **lập trường & bộ lọc áp dụng** của riêng bạn sau khi đối chiếu | **Chính bạn** (My Lenses) | Tùy hệ thống góc nhìn cá nhân |

### Công thức Scale Tuyến Tính
- **Cấm nhân chéo:** Không tạo $M \text{ khái niệm} \times N \text{ tác giả}$ file.
- **Bắt buộc tuyến tính:** $M \text{ khái niệm (10-Atoms)} + N \text{ nguồn (20-Sources)}$. Thêm 1 cuốn sách hoặc 1 kênh YouTube mới chỉ tăng **+1 file** (hoặc 1 folder nhỏ 4–6 file theo cụm) ở `20-Sources`, rồi nối dây vào `10-Atoms`.

### Nguyên tắc Bản quyền (cho Repo Public)
- **Được làm:** Diễn đạt lại khung tư duy bằng ngôn ngữ của bạn, ghi tọa độ nguồn (tác giả, ấn bản/bản dịch, chương/trang hoặc timestamp YouTube), tự đặt lại câu hỏi thực hành theo góc nhìn cá nhân.
- **Không làm:** Dịch nguyên văn các đoạn dài, sao chép transcript/hình ảnh có bản quyền, hoặc chép nguyên xi sản phẩm thương mại (ví dụ: trọn bộ 113 lá bài *Deck of Lenses*).

---

## 2. Phân Loại Nguồn & Chọn Mức Độ Nạp

Trước khi viết bất cứ chữ nào, chọn **1 trong 3 mức** dựa trên độ dài và giá trị thực tế của nguồn:

| Thể loại nguồn | Mức khuyên dùng ban đầu | Thư mục lưu trong `20-Sources/` | Mẫu thực tế trong Vault |
|---|---|---|---|
| **Sách dài / Kinh điển bao trùm ngành** *(The Art of Game Design, Rules of Play, Game Design Workshop…)* | **Mức 0** (Tọa độ) → **Mức 1** (1 file Outline) → chỉ lên **Mức 2** (Folder 4–6 Part) khi quá dài | `Books-and-Courses/` | [[20-Sources/Books-and-Courses/{index}|Game Design Concepts (Locator bản Việt + 5 Module)]] |
| **Sách ngắn / Chuyên khảo 1 chủ đề** *(Game Feel, A Theory of Fun, Floor Games…)* | **Mức 1** (1 file duy nhất) | `Books-and-Courses/` | [[20-Sources/Books-and-Courses/hg-wells-floor-games-and-sandbox-play|H. G. Wells – Floor Games]] |
| **Series Video / Kênh YouTube lớn** *(Sakurai, Design Doc, GMTK, Phê Game…)* | **Mức 1** (Source Map gọn — chỉ nạp các tập đã trích xuất) → lên **Mức 2** nếu > 300–400 dòng | `Video-Essays-and-Talks/` | [[20-Sources/Video-Essays-and-Talks/masahiro-sakurai-on-creating-games|Masahiro Sakurai]] · [[20-Sources/Video-Essays-and-Talks/design-doc-video-series|Design Doc (15 tập)]] · [[20-Sources/Video-Essays-and-Talks/phe-game-video-series|Phê Game]] |
| **Video lẻ / Talk GDC / Bài báo / Postmortem** | **Mức 1** (1 file gọn) hoặc trích thẳng vào `10-Atoms` kèm nguồn | `Video-Essays-and-Talks/` | [[20-Sources/Video-Essays-and-Talks/sea-leaf-dojo-frame-data-basics|Sea Leaf Dojo – Frame Data]] |
| **Khóa học / Giáo trình nhiều học phần** | **Mức 2** (Folder chia theo Module 1..N) | `Books-and-Courses/` | `module-1` → `module-5` |

### Chi tiết 3 Mức Nạp & Bài học Thực chiến
- **Mức 0 — Tọa độ tra cứu (Locator Only):** Chưa cần tóm tắt. Chỉ tạo 1 bảng `Chủ đề → Chương/Trang (bản gốc & bản dịch Việt nếu có) → Link Atom`. Dùng chiến thuật **Just-in-Time**: khi nào làm game, viết Case Study hoặc duyệt bài `10-Atoms` đụng đúng chủ đề mới mở sách gốc đọc đúng 3–5 trang đó.
- **Mức 1 — 1 File Source Map Gọn (Mặc định):** Chia nội dung thành **4–6 cụm `##`** theo mạch của tác giả (trên Dashboard, chế độ *Đọc từng chap* tự tách từng `##` để đọc rất nhẹ). Mỗi cụm chỉ giữ 2–3 câu luận điểm cốt lõi + tọa độ + wikilink sang `10-Atoms`.
  - **Bài học đã kiểm chứng (`368df55`):** Với kênh hàng trăm tập (như Sakurai), **không** biến file nguồn thành danh bạ liệt kê toàn bộ 200 tập chưa dùng — chỉ nạp các tập đã thực sự trích xuất và nối dây sang `10-Atoms`.
- **Mức 2 — Tách thành Folder (Organic Refactoring):** **Chỉ tách** khi file Mức 1 vượt ~300–400 dòng, khó cuộn/sửa trong Obsidian, hoặc bạn muốn gắn `reviewed: true/false` riêng cho từng phần.
  - Quy tắc tách: **tách theo Cụm lớn (Part / Module)** gồm `{index}.md` + 4–6 file con. **Tuyệt đối không** tách theo từng khái niệm lẻ.

---

## 3. Lọc Nhanh & Quy Ước Tích Hợp Dashboard

### Giữ gì & Bỏ gì khi nạp nguồn
| Nên GIỮ | Nên BỎ |
|---|---|
| Khung tư duy tổng thể & mối quan hệ giữa các thành phần | Giai thoại dài, phần quảng cáo / mở bài lan man |
| Mô hình đặc trưng của riêng tác giả *(VD: Elemental Tetrad, Push & Pull, Phổ phân loại trope)* | Các chương ngoài thiết kế lõi *(hợp đồng, pitch nhà đầu tư, sự nghiệp…)* — chỉ ghi 1 dòng tên chương |
| Số chương/trang (kèm bản dịch Việt nếu có), mã Lens, link tập & timestamp YouTube `m:ss` | Viết lại định nghĩa cho khái niệm đã có sẵn ở `10-Atoms` *(chỉ đặt wikilink)* |
| Ví dụ game đặc trưng giúp hiểu rõ lập luận tác giả & điểm tranh luận với nguồn khác | Liệt kê hàng trăm tập/chương chưa trích xuất; dịch nguyên văn transcript |

### Quy ước tận dụng tính năng Dashboard hiện có
- **YouTube Hover Preview (`7d07cb0`):** Luôn gắn link YouTube chuẩn cho từng tập (`https://www.youtube.com/watch?v=...`), playlist (`https://www.youtube.com/playlist?list=...`) và timestamp (`[2:46](https://www.youtube.com/watch?v=...&t=166s)`). Dashboard sẽ tự hiện thẻ xem trước thumbnail khi rê chuột.
- **Liên kết hai tầng nguyên tử (`584d5b7`):**
  - Ý tưởng / lý thuyết → nối sang `10-Atoms/11-Game-Concepts/`.
  - Cơ chế lắp ghép cụ thể *(Hitstop, Fast Travel, Risk-Reward Wager…)* → kiểm tra xem có thể bổ sung/đối chiếu sang `10-Atoms/12-Atomic-Mechanics/mechanics-catalog.md` (gắn trục thẩm mỹ **MDA Aesthetic Anchor** gồm 5 chính + 3 phụ cho tab *Lắp ghép Cơ chế*).
- **Ngày cập nhật thật theo từng bài (`6076826`):** Khi chạy commit hàng loạt chỉ chỉnh metadata/frontmatter, gắn `[skip-mtime]` trong commit message để không làm mất ngày cập nhật thật của từng bài viết trên Dashboard.

---

## 4. Xử Lý Xung Đột Khi Nhiều Tác Giả Nói Khác Nhau

Khi nạp nguồn thứ 2, thứ 3 (VD: Jesse Schell vs. Masahiro Sakurai vs. Design Doc / Mark Brown) và thấy định nghĩa/quan điểm va chạm với một bài đã có ở `10-Atoms`, **không sửa đè** và **không tạo bản sao mang tên tác giả** (`concept-schell.md`). Hãy xử lý theo 2 nhánh:

### Nhánh A — Cùng 1 khái niệm/bài toán, khác trường phái
1. Giữ tiếng nói nguyên bản của tác giả mới trong file nguồn ở `20-Sources/` (vài dòng ngắn đúng mạch sách/video).
2. Vào **đúng 1 file Atom duy nhất** ở `10-Atoms/`:
   - Giữ phần mở đầu mô tả **bài toán cốt lõi trung lập** (không thuộc về riêng tác giả nào).
   - Cập nhật mục **`## Đối chiếu trường phái & Nguồn gốc`** đặt các tác giả cạnh nhau (kèm điểm hội tụ & điểm va chạm *Tension*).
3. Từ file `20-Sources/`, trỏ bằng wikilink (hoặc heading link `[[ten-atom#Đối chiếu trường phái & Nguồn gốc]]`) sang Atom đó.

### Nhánh B — Thực chất là 2 cơ chế khác nhau (chỉ trùng chủ đề rộng)
- Dấu hiệu: Tên Atom hiện tại quá rộng (VD: *"Quản lý đội nhóm"*, *"Độ khó"*).
- Cách xử lý: **Bóc nhỏ thành các Atom đặt tên theo nguyên lý/cơ chế** (không đặt tên theo tác giả), ví dụ:
  - `director-led-vision.md` *(nguyên lý tầm nhìn tập trung)*
  - `cross-discipline-empathy.md` *(nguyên lý đồng cảm liên phòng ban)*
- Lúc này mỗi nguyên lý là một Atom độc lập, hợp lệ 100%, không vi phạm luật duy nhất.

### Bước tùy chọn — Tạo Guided Tour cho nguồn kinh điển
Nếu muốn "đọc lại tinh chất cuốn sách" theo đúng thứ tự tác giả sắp đặt mà không copy file: tạo 1 file Tour trong `00-Meta/Tours/` dẫn tuần tự qua file `20-Sources/` và các bài `10-Atoms/` liên quan.

---

## 5. Template Dùng Lại Ngay

### A. Template File Nguồn (`20-Sources/.../<tac-gia>-<ten-tac-pham>.md`)

```markdown
---
title: "<Tên Tác phẩm / Series> – <Tên Tác giả>"
aliases:
  - "<Tên gọi ngắn>"
type: source
section: 20-Sources
status: blueprint
reviewed: false
tags:
  - source
  - book # hoặc: video-essay, talk, paper, course
  - game-design
author: "<Tên Tác giả>"
edition_or_year: "<Ấn bản / Năm / Kênh>"
sources:
  - "<Tên nguồn gốc (URL hoặc nhà xuất bản)>"
created: YYYY-MM-DD
updated: YYYY-MM-DD
---

# <Tên Tác phẩm> — <Tên Tác giả>

↑ [[20-Sources/{index}|20 · Nguồn Sách & Tài liệu]]

> **Luận điểm trung tâm của tác giả (2–3 câu):** Tác giả nhìn game qua lăng kính gì và đang cố giải quyết vấn đề lớn nào?

> [!info] Phạm vi nạp
> **Mức 1** (1 file / nguồn). Chỉ giữ các chương/tập đã trích xuất và nối dây sang `10-Atoms`; kèm tọa độ trang hoặc timestamp gốc để tra lại nguyên văn.

## Bản đồ Cụm Nội dung (Source Map)

### Cụm 1 — <Tên cụm> *(Ch. 1–5 / [Playlist](https://www.youtube.com/playlist?list=...))*
- **[Tập / Chương X · Tên mục](https://www.youtube.com/watch?v=...):**
  - Luận điểm cốt lõi đã diễn đạt lại. [`2:46`](https://www.youtube.com/watch?v=...&t=166s)
  - Ví dụ game tiêu biểu (1–2 dòng).
- **Liên kết Atom:** [[10-Atoms/11-Game-Concepts/...]] · [[10-Atoms/11-Game-Concepts/...]]

### Cụm 2 — <Tên cụm> *(Ch. 6–12)*
- **Dụng ý tác giả:** ...
- **Tọa độ tra cứu:** Ch. X (tr. Y) · Lens/Mục #Z
- **Liên kết Atom:** [[10-Atoms/11-Game-Concepts/...]]

## Phần bỏ qua / Chỉ lưu tên chương
- Ch. XX–YY: <Lý do bỏ qua, ví dụ: Business / Pitching>

## Điểm đặc thù & Phản biện cá nhân
- Điều tác giả này làm sắc bén hơn các nguồn khác: ...
- Điểm còn tranh cãi / cần đối chiếu thêm: ...
```

### B. Template Mục Đối chiếu Đa Tác Giả (dán vào cuối bài `10-Atoms/`)

```markdown
## Đối chiếu trường phái & Nguồn gốc

| Tác giả / Nguồn | Trọng tâm / Định nghĩa riêng | Tọa độ |
|---|---|---|
| **Jesse Schell** | ... | [[20-Sources/Books-and-Courses/...]] *(Ch. X)* |
| **Masahiro Sakurai** | ... | [[20-Sources/Video-Essays-and-Talks/masahiro-sakurai-on-creating-games]] *(Mã tập)* |
| **Design Doc / Mark Brown** | ... | [[20-Sources/Video-Essays-and-Talks/design-doc-video-series]] *(Tập X, `m:ss`)* |

- **Điểm hội tụ:** ...
- **Điểm va chạm (Tension):** ...
- **Góc nhìn áp dụng của tôi:** *(liên kết sang `50-Synthesis-and-My-Lenses/` nếu đã chốt)*
```

---

## 6. Checklist Hoàn Tất Trước Khi Đánh Dấu `reviewed: true`

- [ ] Đã xác định đúng mức nạp (Mức 0 / Mức 1 / Mức 2) — giữ Source Map gọn, không liệt kê dàn trải các tập/chương chưa dùng.
- [ ] Mọi khái niệm đã có trong `10-Atoms/` đều được nối bằng `[[wikilink]]` thay vì viết trùng.
- [ ] Trường `sources:` ở các bài `10-Atoms/` liên quan đã trỏ về file nguồn mới (để hiện Hub trên tab **Tổng quát hệ thống**) và cập nhật MOC tương ứng trong `20-Sources/`.
- [ ] Nếu là video YouTube, đã gắn link từng tập / playlist / timestamp `m:ss` chuẩn để kích hoạt hover preview trên Dashboard.
- [ ] Nếu có quan điểm trái ngược giữa các tác giả, đã xử lý theo **Nhánh A** (bảng đối chiếu) hoặc **Nhánh B** (tách theo cơ chế).
- [ ] Không có đoạn dịch nguyên văn dài hoặc nội dung vi phạm bản quyền.
- [ ] Tự đọc lại 1 lượt, xác nhận đúng dụng ý tác giả rồi đổi frontmatter từ `reviewed: false` → `reviewed: true`.
