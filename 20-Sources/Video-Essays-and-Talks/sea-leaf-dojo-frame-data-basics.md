---
title: "Sea Leaf Dojo – Frame Data Basics (Fighting Game Mechanisms)"
aliases:
  - "Frame Data Basics"
  - "Sea Leaf Dojo Frame Data"
type: source
section: 20-Sources
status: blueprint
reviewed: false
tags:
  - source
  - video-essay
  - game-design
  - fighting-games
  - frame-data
author: "Sea Leaf Dojo (kênh YouTube)"
edition_or_year: "YouTube, 2019 (9:26)"
sources:
  - "Sea Leaf Dojo – Frame Data Basics [Fighting Game Mechanisms] (https://www.youtube.com/watch?v=sbyUM5aWKpk)"
created: 2026-12-21
updated: 2026-12-21
---

# Sea Leaf Dojo — Frame Data Basics

↑ [[20-Sources/Video-Essays-and-Talks/{index}|20 · Video Essays & Talks]]

> **Luận điểm trung tâm:** Trong game đối kháng (chạy chuẩn 60fps), **frame** là đơn vị đo thời gian chuẩn thay cho mili-giây hay phân số giây. Toàn bộ thế giằng co khi đỡ đòn, dính đòn và nối combo được quyết định bởi hiệu số giữa thời gian hồi chiêu của người đánh với trạng thái choáng (*blockstun / hitstun*) của người phòng thủ — gọi là **Frame Advantage**.

> [!tip] Video gốc
> **[Frame Data Basics \[Fighting Game Mechanisms\] — Sea Leaf Dojo (YouTube, 9:26)](https://www.youtube.com/watch?v=sbyUM5aWKpk)**

---

## Bản đồ nội dung theo Timestamp

- **Khái niệm Frame & Đơn vị thời gian:**
  - Ảo giác chuyển động tạo từ chuỗi ảnh tĩnh nối tiếp (ví dụ cú *crouching Heavy Slash* của I-No trong *Guilty Gear Xrd* gồm 24 khung hình). [`0:50`](https://www.youtube.com/watch?v=sbyUM5aWKpk&t=50s)
  - Hầu hết game đối kháng chuẩn hóa ở **60fps**, nên nói "5 frame" gọn hơn nhiều so với `5/60` giây hay `83.33ms`. [`1:27`](https://www.youtube.com/watch?v=sbyUM5aWKpk&t=87s)
- **3 pha của một đòn đánh** (ví dụ *standing Heavy Punch* của Chun-Li trong *Street Fighter V*):
  - **Startup:** Từ lúc nhập lệnh đến ngay trước khi hitbox xuất hiện. [`2:18`](https://www.youtube.com/watch?v=sbyUM5aWKpk&t=138s)
  - **Active:** Khoảng thời gian hitbox có hiệu lực gây sát thương. [`2:18`](https://www.youtube.com/watch?v=sbyUM5aWKpk&t=138s)
  - **Recovery:** Khoảng hồi chiêu sau khi hitbox tắt; nhân vật bị khóa tới khi kết thúc. Quy luật chung: đòn nhẹ khởi động nhanh, hồi nhanh, sát thương thấp; đòn nặng ngược lại. [`2:46`](https://www.youtube.com/watch?v=sbyUM5aWKpk&t=166s)
- **Frame Advantage trên đòn bị đỡ (*On Block*):**
  - Khi đòn chạm đối thủ đang đỡ, đối thủ rơi vào trạng thái **blockstun**. Ví dụ *standing Light Punch* của Chun-Li gây 18f blockstun trong khi người đánh chỉ cần 16f để hồi → người đánh hành động sớm hơn 2f = **`+2 on block`**. [`3:20`](https://www.youtube.com/watch?v=sbyUM5aWKpk&t=200s) [`4:01`](https://www.youtube.com/watch?v=sbyUM5aWKpk&t=241s)
  - Hệ quả thực chiến: nếu cả hai cùng bấm đòn 4f ngay khi hồi, bên `+2` thắng chắc; thậm chí bên `+2` có thể dùng đòn chậm hơn (*standing Medium Punch* 5f) vẫn đánh chặn (*counter hit*) được đòn 4f của bên phòng thủ (vì `5 - 2 = 3 < 4`). [`5:10`](https://www.youtube.com/watch?v=sbyUM5aWKpk&t=310s)
  - Ngược lại, nếu hồi chiêu dài hơn blockstun (*standing Medium Kick* = **`-2 on block`**), bên phòng thủ hồi sớm hơn 2f và giành lại lượt tấn công. [`5:52`](https://www.youtube.com/watch?v=sbyUM5aWKpk&t=352s)
- **Frame Advantage khi trúng đòn (*On Hit*) & Điều kiện nối Combo (*Links*):**
  - Trúng trực tiếp gây **hitstun**, thường dài hơn blockstun (cùng đòn *standing Light Punch* tăng lên **`+5 on hit`**). [`6:32`](https://www.youtube.com/watch?v=sbyUM5aWKpk&t=392s)
  - **Quy tắc nối combo:** Đòn kế tiếp nối thành combo khi và chỉ khi `Startup(đòn sau) ≤ Frame Advantage(on hit)` (ví dụ *standing Medium Punch* 5f nối được vào `+5`, còn *forward Medium Punch* 7f thì không). [`6:59`](https://www.youtube.com/watch?v=sbyUM5aWKpk&t=419s) [`7:24`](https://www.youtube.com/watch?v=sbyUM5aWKpk&t=444s)
- **Counter Hit & Biến thể theo từng game:**
  - Đánh trúng đối thủ ngay khi họ đang ra đòn kích hoạt trạng thái **Counter Hit**, thường cộng thêm hitstun (ví dụ `+5` lên `+7`, mở khóa *counter-hit-only combo* như `s.LP → f.MP` 7f). [`7:52`](https://www.youtube.com/watch?v=sbyUM5aWKpk&t=472s)
  - Tính chất Counter Hit thay đổi tùy game: *Street Fighter V* có thể gây *crumple* hoặc *launch*, còn *Street Fighter III* không có hệ thống counter hit. [`8:32`](https://www.youtube.com/watch?v=sbyUM5aWKpk&t=512s)

---

## Liên kết Atom

- [[10-Atoms/11-Game-Concepts/06-Balancing-Math/frame-data-and-animation-priority|Frame Data & Animation Priority]]
- [[10-Atoms/11-Game-Concepts/02-Game-Feel/human-perceptual-processor-latency|Human Perceptual Processor Latency]]
- [[10-Atoms/11-Game-Concepts/02-Game-Feel/hitstop-and-screen-shake|Hitstop & Screen Shake]]
