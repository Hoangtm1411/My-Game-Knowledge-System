---
title: "ADSR Response Envelopes"
aliases:
  - Đường cong ADSR
type: concept
section: 10-Atoms
pillar: "02"
status: scaffold
reviewed: false
tags: [game-design, game-feel, kinesthetics]
sources:
  - "Steve Swink – Game Feel (2009)"
  - "Masahiro Sakurai on Creating Games (D-3, D-8)"
created: 2026-11-29
updated: 2026-12-27
---

# ADSR Response Envelopes

↑ [[10-Atoms/11-Game-Concepts/02-Game-Feel/{index}|02 · Game Feel & Kinesthetics]]

> [!abstract] Tóm tắt cốt lõi
> Đường cong đáp ứng **ADSR** (*Attack – Decay – Sustain – Release*) mượn từ tổng hợp âm thanh để mô tả cách vận tốc, gia tốc và quán tính của nhân vật biến thiên theo thời gian — từ lúc nhấn nút đến khi dừng hẳn. Hình dạng đường cong này quyết định trực tiếp cảm giác điều khiển sắc gọn (*snappy*) hay có đà trôi (*loose/fluid*).

---

## Cấu trúc 4 pha của đường cong đáp ứng

Khi người chơi nhấn và thả một phím điều khiển (chạy, nhảy, xoay camera, tăng ga), phản hồi vật lý hiếm khi bật/tắt tức thì mà đi qua 4 giai đoạn:

1. **Attack (Khởi phát):** Thời gian để vận tốc tăng từ `0` lên đỉnh. Attack càng ngắn (1–3 frame), nhân vật càng phản ứng tức thì⏩; Attack dài tạo cảm giác nặng nề hoặc có lực ì lớn🏋️‍♀️.
2. **Decay (Suy giảm về ngưỡng ổn định):** Quãng giảm nhẹ sau xung khởi phát để về trạng thái duy trì. Trong bước nhảy, đây là đoạn vận tốc hướng lên giảm dần về `0` tại đỉnh nhảy dưới tác dụng của trọng lực.
3. **Sustain (Duy trì):** Mức vận tốc ổn định khi người chơi tiếp tục giữ nút (ví dụ tốc độ chạy tối đa hoặc giữ nút nhảy để bay cao hơn).
4. **Release (Thả nút / Hồi về 0):** Thời gian nhân vật trượt thêm do quán tính sau khi nhả nút trước khi dừng hẳn. Release ngắn cho phép phanh gấp chính xác; Release dài tạo cảm giác trơn trượt hoặc đầm nặng.

---

## Các tham số điêu khắc cảm giác chuyển động

- **Chuyển động ngang (Run & Stop):**
  - *Attack ngắn + Release ngắn:* Phản hồi sắc gọn, dễ căn vị trí từng pixel (kiểu *Celeste*, *Mega Man*).
  - *Attack vừa + Release dài:* Tạo cảm giác có đà và trọng lượng, đòi hỏi người chơi tính trước quãng phanh (kiểu *Super Mario Bros.*).
- **Vật lý bước nhảy rời rạc theo frame:**
  - Thay vì dùng mô phỏng vật lý phức tạp, nhiều game gán thẳng một vận tốc hướng lên ban đầu (ví dụ `+5` đơn vị/frame ở pha Attack), rồi mỗi frame cộng đều một gia tốc hướng xuống (`-1` mỗi frame: `5 → 4 → 3 → 2 → 1 → 0`) trước khi rơi tăng tốc (`-1 → -2 → -3 → -4`).
  - Tinh chỉnh bất đối xứng giữa **trọng lực lúc đi lên** và **trọng lực lúc rơi xuống** (thường cho rơi nhanh hơn lúc bay lên), cộng với giới hạn tốc độ rơi tối đa (*terminal velocity*), giúp bước nhảy bớt "bồng bềnh" và đầm tay hơn.
- **Xử lý quán tính ở biên địa hình:**
  - Khi nhân vật có đà trượt (*Release* dài) tiến sát mép bệ, cần quyết định rõ hành động nào được phép lao qua mép (như chạy, lăn né) và hành động nào nên bị hãm lại ở rìa (như đòn tấn công có bước tới) để tránh cảm giác trượt chân oan.

---
## Phòng thí nghiệm đường cong vận tốc 1D (minh họa tương tác)

Mở ghi chú này trên **Knowledge Dashboard** để kéo thử 3 tham số (`Attack / Tăng tốc`, `Release / Giảm tốc`, `Turn Speed`) và bật/tắt `Instant Movement`, đối chiếu trực tiếp với cách [GMTK Platformer Toolkit](https://gmtk.itch.io/platformer-toolkit) mô hình hóa chuyển động chạy:

<div class="html-viz" data-widget="adsr-velocity-lab">
<p style="font-size:12.5px;color:#9ca3af;">Interactive widget (<code>adsr-velocity-lab</code>) — hiển thị khi mở trên Knowledge Dashboard.</p>
</div>

---
## Đánh đổi khi thiết kế

| Hướng chỉnh đường cong | Ưu điểm | Rủi ro |
| :--- | :--- | :--- |
| **Attack & Release cực ngắn** | Chính xác tuyệt đối, dễ học, ít trượt hụt | Dễ tạo cảm giác nhân vật nhẹ hẫng, thiếu trọng lượng |
| **Attack & Release dài (quán tính cao)** | Cảm giác vật lý đầm, có lực đà và phong cách riêng | Khó phanh gấp, dễ gây ức chế ở địa hình hẹp nếu không có hỗ trợ mép vực |

---

## Nguồn & Đối chiếu

- **Steve Swink** (*Game Feel*, 2009): Áp dụng trực tiếp mô hình ADSR từ bộ tổng hợp âm thanh (*synthesizer*) để phân tích đường cong vận tốc của nhân vật điều khiển — xem [[20-Sources/Books-and-Courses/steve-swink-game-feel|Swink – Game Feel (Ch. 7, tr. 119)]].
- **Masahiro Sakurai:** Mổ xẻ mô hình nhảy rời rạc theo từng frame ([D-3](https://www.youtube.com/watch?v=noKsDZ-UPq8)) và 3 cách xử lý đà trượt ở mép vực ([D-8](https://www.youtube.com/watch?v=rcuihq0j7VM)) — xem chi tiết tại [[20-Sources/Video-Essays-and-Talks/masahiro-sakurai-on-creating-games|Masahiro Sakurai on Creating Games (D-3, D-8)]].
- **Mark Brown (GMTK):** Minh họa trực quan cách chỉnh *Acceleration*, *Deceleration*, *Turn Speed* và *Instant Movement* qua [GMTK Platformer Toolkit](https://gmtk.itch.io/platformer-toolkit) và bài phân tích kỹ thuật [Behind the Code](https://gmtk.itch.io/platformer-toolkit/devlog/395523/behind-the-code).

---

## 🔗 Liên kết liên quan
- [[10-Atoms/11-Game-Concepts/02-Game-Feel/input-sensitivity-and-filtering|Input Sensitivity & Filtering]]
- [[10-Atoms/11-Game-Concepts/02-Game-Feel/tactile-metaphors-and-proprioception|Tactile Metaphors & Proprioception]]
- [[40-Case-Studies-and-Analysis/Game-Case-Studies/case-study-super-mario-64|Case Study – Super Mario 64]]
