---
title: "Frame Data & Animation Priority"
type: concept
section: 10-Atoms
pillar: "06"
status: scaffold
reviewed: false
tags: [game-design, balancing, frame-data, animation]
sources:
  - "Masahiro Sakurai on Creating Games (G-3, G-4, G-5, G-6, G-16)"
created: 2026-11-29
updated: 2026-12-19
---

# Frame Data & Animation Priority

↑ [[10-Atoms/11-Game-Concepts/06-Balancing-Math/{index}|06 · Game Balancing & Decision Math]]

> [!abstract] Tóm tắt cốt lõi
> **Frame Data** chia cấu trúc vi mô của mỗi hành động chiến đấu theo từng khung hình (Khởi động – Hiệu lực – Hồi chiêu). Đây vừa là công cụ điều chỉnh độ nhạy điều khiển, vừa là nền tảng toán học cho cân bằng rủi ro – phần thưởng và khả năng đọc đòn (*telegraphing*).

---

## Giải phẫu 4 pha của một hành động chiến đấu

Mọi đòn tấn công trong game hành động / đối kháng đều vận hành qua 4 pha nối tiếp:

1. **Standby (Tư thế chờ):** Tư thế gốc cố định trên mặt đất và trên không — phải chốt chuẩn từ đầu để mọi hoạt ảnh nối vào và quay về đều khớp mượt.
2. **Startup / Lead-in (Khởi động / Lấy đà):** Số frame từ lúc bấm nút đến ngay trước khi đòn bắt đầu gây sát thương. Pha này tạo tín hiệu báo trước (*telegraph*) để đối thủ có cửa sổ phản xạ né hoặc đỡ.
3. **Active (Hiệu lực):** Số frame mà vùng va chạm tấn công (*hitbox*) thực sự hoạt động và có thể chạm vào vùng nhận sát thương (*hurtbox*) của đối thủ.
4. **Recovery / Follow-through (Hậu chiêu / Hồi đòn):** Số frame nhân vật bị khóa hành động sau khi pha Active kết thúc. Đây là khoảng sơ hở để đối thủ phản công (*punish*).

---

## Nguyên tắc thiết kế Frame Data & Hitbox

### 1. Cân bằng tốc độ phản hồi bằng "nhảy cóc" Frame 1
- Trong hoạt ảnh phim truyền thống, animator thường nội suy mượt (*interpolate*) từ tư thế đứng sang tư thế lấy đà. Nhưng trong game hành động tốc độ cao, nội suy mượt tạo cảm giác trễ phản hồi.
- **Giải pháp:** Cho nhân vật chuyển thẳng sang một tư thế lấy đà phóng đại ngay ở **Frame 1** khi nhận lệnh. Người chơi thấy ngay nút bấm đã ăn (bù đắp phần nào độ trễ màn hình/mạng), còn đối thủ nhận được tín hiệu thị giác tức thì để phản xạ.

### 2. Follow-Through chiếm thời lượng lớn nhất và giữ nhịp Push & Pull
- Với một đòn đánh thường kết thúc dưới 1 giây, pha Startup và Active diễn ra rất sớm ở đầu hoạt ảnh, nên **Recovery/Follow-through mới là phần chiếm nhiều thời gian hiển thị nhất**.
- Đòn càng mạnh, tầm càng xa hoặc tốc độ khởi động càng nhanh thì khoảng sơ hở hậu chiêu phải càng dài. Nếu đòn mạnh mà hồi chiêu quá nhanh, thế giằng co (*push and pull*) sẽ sụp đổ.

### 3. Attack Pose & Hitbox ưu tiên sự công bằng cảm nhận
- **Tư thế điểm chạm (*Attack Pose*):** Vì hitstop sẽ đóng băng đúng khoảnh khắc trúng đòn, tư thế ở pha Active cần silhouette rõ ràng và hướng vung bám sát trục trung tâm — tránh vung lệch vào chiều sâu 3D gây cảm giác đánh hụt khó hiểu.
- **Hitbox rộng hơn mô hình trực quan:** Trong game tốc độ cao, hitbox tấn công thường được mở rộng nhỉnh hơn lưỡi kiếm/nắm đấm và đi qua trục giữa để giảm các pha đánh "sượt" gây ức chế; ngược lại, hurtbox của nhân vật người chơi đôi khi được thu nhỏ nhẹ để tạo cảm giác né đòn hào phóng.

### 4. Animation Priority & Cancel Windows
- **Độ ưu tiên hoạt ảnh:** Quy định rõ hành động nào được phép ngắt ngang hành động nào (ví dụ: né đòn *dodge* có thể cắt ngang pha Recovery của đòn nhẹ, nhưng không cắt được giữa đòn siêu nặng).
- Cửa sổ ngắt đòn (*cancel window*) quyết định game mang nhịp **cam kết cao** (như *Dark Souls*, *Monster Hunter*) hay **linh hoạt tốc độ cao** (như *Devil May Cry*, *Bayonetta*).

---

## Nguồn & Đối chiếu

- **Masahiro Sakurai:** Phân tích 4 pha hoạt ảnh tấn công (`G-3`), kỹ thuật nhảy cóc lấy đà ở Frame 1 (`G-4`), *Attack Pose* (`G-5`), vai trò của *Follow-through* (`G-6`) và thiết kế *Attack Hitboxes* trong *Smash Bros.* (`G-16`) — xem tại [[20-Sources/Video-Essays-and-Talks/masahiro-sakurai-on-creating-games#Cụm G — Hoạt ảnh Chiến đấu & Hitbox *(G-2, G-3, G-4, G-5, G-6, G-9, G-16)*|Masahiro Sakurai on Creating Games (G-3, G-4, G-5, G-6, G-16)]].

---

## 🔗 Liên kết liên quan
- [[10-Atoms/11-Game-Concepts/02-Game-Feel/hitstop-and-screen-shake|Hitstop & Screen Shake]]
- [[10-Atoms/11-Game-Concepts/02-Game-Feel/human-perceptual-processor-latency|Human Perceptual Processor Latency]]
- [[40-Case-Studies-and-Analysis/Game-Case-Studies/case-study-street-fighter-ii|Case Study – Street Fighter II]]
