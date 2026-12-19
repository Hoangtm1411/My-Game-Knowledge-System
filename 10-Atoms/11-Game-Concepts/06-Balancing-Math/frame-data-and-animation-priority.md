---
title: "Frame Data & Animation Priority"
type: concept
section: 10-Atoms
pillar: "06"
status: scaffold
reviewed: false
tags: [game-design, balancing, frame-data, animation, sakurai]
sources:
  - "Masahiro Sakurai on Creating Games (G-3, G-4, G-5, G-6, G-16)"
created: 2026-11-29
updated: 2026-12-13
---

# Frame Data & Animation Priority

↑ [[10-Atoms/11-Game-Concepts/06-Balancing-Math/{index}|06 · Game Balancing & Decision Math]]

> [!abstract] Tóm tắt cốt lõi
> Cấu trúc vi mô của mỗi hành động chiến đấu được chia theo từng **frame** (Khởi động – Hiệu lực – Hồi chiêu), vừa quyết định độ nhạy điều khiển, vừa là nền tảng toán học cho cân bằng đối kháng và khả năng đọc đòn (*telegraphing*).

---

## 🎯 Lý giải thực chiến từ Masahiro Sakurai

### 1. Giải phẫu 4 pha của một hoạt ảnh tấn công (*G-3: Breaking Down Attack Animations*)
Sakurai chia mọi đòn đánh thành 4 pha liên tiếp:
1. **Standby (Tư thế chờ):** Gốc xuất phát của mọi động tác (trên mặt đất và trên không) — phải chốt cố định từ đầu để mọi hoạt ảnh nối vào đều ăn khớp.
2. **Lead-in / Anticipation (Đà lấy lực / Startup):** Tư thế chuẩn bị vung vũ khí/ra đòn.
3. **Attack (Pha đánh / Active):** Khoảnh khắc hitbox có hiệu lực và tạo va chạm.
4. **Follow-through / Recovery (Hậu chiêu / Hồi đòn):** Khoảng thời gian nhân vật sơ hở sau khi tung đòn.

### 2. Lead-in phải "nhảy cóc" ngay Frame 1 (*G-4: Making Lead-ins Instant and Impactful*)
- Thông thường animator thích nội suy mượt (*interpolate*) từ tư thế đứng sang tư thế lấy đà. Nhưng trong game hành động tốc độ cao như *Smash Bros.*, nội suy mượt làm **trễ phản hồi**.
- Sakurai cố tình để nhân vật **nhảy thẳng sang một tư thế lấy đà phóng đại ngay ở frame đầu tiên** khi bấm nút: người chơi thấy ngay lệnh bấm đã được nhận (bù đắp phần nào độ trễ mạng/màn hình), đồng thời đối thủ cũng có tín hiệu thị giác rõ ràng để phản xạ né đòn.

### 3. Attack Pose & Hitbox bám trục giữa (*G-5 & G-16*)
- **Tư thế trúng đòn (*G-5*):** Vì hitstop sẽ đóng băng đúng khoảnh khắc va chạm, tư thế Attack Pose phải phóng đại rõ silhouette và hướng đòn phải bám sát trục trung tâm — nếu vung lệch vào sâu hoặc hướng ra ngoài màn hình, đòn dễ hụt khó hiểu.
- **Hitbox rộng hơn mô hình vũ khí (*G-16*):** Trong game có tốc độ di chuyển nhanh như *Smash Bros.*, vùng va chạm tấn công (*attack collision*) không bó sát 1:1 vào lưỡi kiếm/nắm đấm mà được mở rộng hơn và đi qua đường trục giữa để tránh gây ức chế vì đánh "sượt" vô lý.

### 4. Follow-Through chiếm thời lượng dài nhất và tạo Push & Pull (*G-6*)
- Đừng xem nhẹ hậu chiêu: với các đòn đánh thường kết thúc dưới 1 giây, pha ra đòn diễn ra rất sớm ở đầu hoạt ảnh, nên **Follow-through mới là phần chiếm nhiều thời gian hiển thị trên màn hình nhất**.
- Đòn càng mạnh phải có khoảng sơ hở hậu chiêu tỷ lệ thuận — nếu đánh mạnh mà hồi chiêu quá nhanh, sự giằng co (*push and pull*) sẽ sụp đổ và trò chơi trở nên thô kệch.

---

## 🔗 Liên kết liên quan
- [[10-Atoms/11-Game-Concepts/02-Game-Feel/hitstop-and-screen-shake|Hitstop & Screen Shake]]
- [[10-Atoms/11-Game-Concepts/02-Game-Feel/human-perceptual-processor-latency|Human Perceptual Processor Latency]]
- [[40-Case-Studies-and-Analysis/Game-Case-Studies/case-study-street-fighter-ii|Case Study – Street Fighter II]]
