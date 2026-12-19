---
title: "ADSR Response Envelopes"
aliases:
  - Đường cong ADSR
type: concept
section: 10-Atoms
pillar: "02"
status: scaffold
reviewed: false
tags: [game-design, game-feel, kinesthetics, sakurai]
sources:
  - "Masahiro Sakurai on Creating Games (D-3, D-8)"
created: 2026-11-29
updated: 2026-12-13
---

# ADSR Response Envelopes

↑ [[10-Atoms/11-Game-Concepts/02-Game-Feel/{index}|02 · Game Feel & Kinesthetics]]

> [!abstract] Tóm tắt cốt lõi
> Đường cong đáp ứng **ADSR** (*Attack – Decay – Sustain – Release*) mô tả cách vận tốc, gia tốc và quán tính biến thiên theo từng frame từ lúc nhấn nút đến khi dừng hẳn — tạo ra sự khác biệt giữa chuyển động sắc gọn (*snappy*) và chuyển động có đà (*loose/fluid*).

---

## 🎯 Lý giải thực chiến từ Masahiro Sakurai

### 1. Giải phẫu vật lý bước nhảy theo từng Frame (*D-3: Jump Physics*)
- Dù nhảy là hành động cực kỳ cơ bản, cảm giác nhảy phụ thuộc hoàn toàn vào đường cong vận tốc trục Y theo từng frame:
  1. **Khởi phát (Attack):** Gán ngay một vận tốc hướng lên ban đầu (ví dụ `+5` đơn vị).
  2. **Giảm tốc & Đỉnh (Decay → Peak):** Ở mỗi frame trên không, cộng liên tục một gia tốc hướng xuống cố định (ví dụ `-1` mỗi frame): vận tốc giảm dần `5 → 4 → 3 → 2 → 1 → 0`.
  3. **Rơi tăng tốc (Release):** Sau khi chạm `0`, tiếp tục cộng gia tốc hướng xuống khiến nhân vật rơi nhanh dần (`-1 → -2 → -3 → -4`). Trên địa hình phẳng, nhân vật chạm đất đúng khi vận tốc rơi bằng vận tốc khởi phát ban đầu.
- Tinh chỉnh tỷ lệ giữa vận tốc khởi phát, trọng lực khi đi lên vs. khi rơi xuống và ngưỡng tốc độ rơi tối đa (*terminal velocity*) chính là chìa khóa điêu khắc "độ đầm" của bước nhảy.

### 2. Xử lý hành vi ở mép vực (*D-8: Behavior at Ledges*)
- Khi chuyển động có đà (*momentum/follow-through*) tiến tới mép bệ, có 3 cách xử lý:
  1. **Luôn rơi tự do** (như nhiều game cổ điển) → dễ gây ức chế vì trượt chân ngoài ý muốn.
  2. **Rơi khi di chuyển, không rơi khi đang ra chiêu** → tránh cảm giác đòn đánh có bước tới bị "hủy oan" vì lỡ trượt mép.
  3. **Phân loại có chọn lọc (Sakurai khuyến nghị):** Một số hành động (như lăn né/lướt tới) cho phép lao qua mép, còn các đòn tấn công bước tới sẽ được hãm lại ở rìa — vừa tự nhiên vừa bảo vệ ý đồ điều khiển của người chơi.

---

## 🔗 Liên kết liên quan
- [[10-Atoms/11-Game-Concepts/02-Game-Feel/input-sensitivity-and-filtering|Input Sensitivity & Filtering]]
- [[10-Atoms/11-Game-Concepts/02-Game-Feel/tactile-metaphors-and-proprioception|Tactile Metaphors & Proprioception]]
- [[40-Case-Studies-and-Analysis/Game-Case-Studies/case-study-super-mario-64|Case Study – Super Mario 64]]
