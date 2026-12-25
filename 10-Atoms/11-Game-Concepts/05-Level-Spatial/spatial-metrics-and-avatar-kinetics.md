---
title: "Spatial Metrics & Avatar Kinetics"
aliases:
  - Thước đo Không gian
  - Metrics di chuyển
type: concept
section: 10-Atoms
pillar: "05"
status: scaffold
reviewed: false
tags: [game-design, level-design, spatial]
sources:
  - "Steve Swink – Game Feel (2009)"
  - "Jesse Schell – The Art of Game Design, 3rd ed. (2020)"
created: 2026-11-29
updated: 2026-12-25
---

# Spatial Metrics & Avatar Kinetics

↑ [[10-Atoms/11-Game-Concepts/05-Level-Spatial/{index}|Level Design & Spatial Aesthetics]]

> [!abstract] Tóm tắt cốt lõi
> **Thước đo không gian** là bộ số nối khả năng di chuyển của nhân vật (chạy nhanh bao nhiêu, nhảy cao bao nhiêu) với kích thước của thế giới. Nhân vật và màn chơi là **một** bài toán: cùng một cú nhảy, đổi khoảng cách giữa các bệ là đổi cả cảm giác lẫn độ khó.

---

## Ba tầng của không gian

| Tầng | Người chơi cảm thấy | Núm chỉnh |
| :--- | :--- | :--- |
| **Cao:** toàn cảnh | Rộng hay ngột ngạt, nhanh hay chậm | Kích thước tương đối, góc nhìn, vật mốc hai bên đường |
| **Trung:** khoảng cách giữa các vật | Dồn dập hay thong thả | Khoảng cách bệ, mật độ vật cản |
| **Thấp:** va chạm trực tiếp | Trơn, nhám, cứng, mềm | Hình va chạm, độ trượt, độ dốc |

Tốc độ **chỉ có nghĩa tương đối**. Nhân vật chạy nhanh gấp đôi trong một thế giới to gấp đôi thì vẫn như cũ. Muốn thấy nhanh, hãy đặt vật thể trôi qua gần camera.

## Bắt đầu từ cú nhảy
1. Chốt di chuyển trước trong phòng trống.
2. Đo: chiều cao nhảy ngắn nhất và cao nhất, khoảng nhảy xa khi đi và khi chạy.
3. Lấy các số đó làm **đơn vị** cho màn chơi.
4. Đặt bệ thấp hơn mức tối đa một chút.

Trong *Super Mario Bros.*, Mario nhảy cao gần năm ô nhưng vật thể thường cách nhau khoảng bốn ô. Nhờ vậy người chơi đáp xuống ở đoạn cong êm của cú nhảy và luôn thấy mình dư sức. Với game 3D, vật thể nên được thiết kế **cùng lúc** với cú nhảy, không phải sau.

## Tỉ lệ để người chơi tin
- **Tầm mắt:** camera góc nhìn thứ nhất cao hơn bảy feet (khoảng 2,1 m) hoặc thấp hơn năm feet (khoảng 1,5 m) làm cả thế giới méo đi.
- **Vật chuẩn:** người và cửa là hai thước đo mạnh nhất. Sai cỡ cửa thì cả căn phòng sai cỡ.
- **Góc nhìn thứ ba làm phòng thấy chật.** Cách chữa của *Max Payne*: phóng to phòng, phóng to đồ đạc ít hơn, rồi giãn đồ ra.
- **Bản vẽ 2D không cần hợp lý.** Người chơi nhớ không gian theo quan hệ giữa các điểm, không theo bản đồ nhìn từ trên.

## Bẫy thường gặp
- Chỉnh lại cú nhảy sau khi đã xây xong màn. Mọi khoảng cách phải làm lại.
- Dùng đúng kích thước ngoài đời cho game góc nhìn thứ ba.
- Đặt bệ đúng ở giới hạn tối đa mà không chủ ý làm thử thách khó.

---

## Đối chiếu trường phái & Nguồn gốc

| Tác giả / Nguồn | Trọng tâm / Định nghĩa riêng | Tọa độ |
| :--- | :--- | :--- |
| **Steve Swink** · *Game Feel* | Không gian là "bộ núm chỉnh thứ hai" của cảm giác điều khiển; số đo cụ thể từ *Super Mario Bros.* và *Super Mario 64*. | [[20-Sources/Books-and-Courses/steve-swink-game-feel\|Swink]] *(tr. 139–149, 211–221, 254, 269–271)* |
| **Jesse Schell** · *The Art of Game Design* | Tỉ lệ, tầm mắt, sự méo của góc nhìn thứ ba, và năm cách tổ chức không gian. | [[20-Sources/Books-and-Courses/jesse-schell-the-art-of-game-design\|Schell]] *(Ch. 21, PDF tr. 651–672)* |

- **Điểm hội tụ:** kích thước đúng là kích thước **cảm nhận** đúng, không phải số đo thật.
- **Điểm va chạm (Tension):** Swink dựng không gian quanh chuyển động, Schell dựng quanh trải nghiệm kiến trúc. Hành lang hẹp có thể đúng với người này và sai với người kia.
- **Góc nhìn áp dụng của tôi:** _(liên kết sang `50-Synthesis-and-My-Lenses/` khi đã chốt)_

---

## 🔗 Liên kết liên quan
- [[10-Atoms/11-Game-Concepts/05-Level-Spatial/visual-landmarks-and-weaning-guidance|Visual Landmarks & Weaning]]
- [[10-Atoms/11-Game-Concepts/02-Game-Feel/adsr-response-envelopes|ADSR Response Envelopes]]
- [[40-Case-Studies-and-Analysis/Game-Case-Studies/case-study-super-mario-64|Case Study: Super Mario 64]]
