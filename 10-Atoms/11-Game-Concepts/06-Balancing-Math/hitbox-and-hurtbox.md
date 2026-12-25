---
title: "Hitbox & Hurtbox"
aliases:
  - Vùng va chạm
  - Collision Boxes
type: concept
section: 10-Atoms
pillar: "06"
status: scaffold
reviewed: false
tags: [game-design, balancing, hitbox, collision]
sources:
  - "Masahiro Sakurai on Creating Games (G-16)"
  - "Phê Game – Vì Sao HITBOX Trong Game Lại KỲ LẠ Thế? (YouTube, 2026)"
created: 2026-12-25
updated: 2026-12-25
---

# Hitbox & Hurtbox

↑ [[10-Atoms/11-Game-Concepts/06-Balancing-Math/{index}|06 · Game Balancing & Decision Math]]

> [!abstract] Tóm tắt cốt lõi
> Game không so va chạm trên mô hình nhìn thấy mà trên các hộp vô hình gắn vào nhân vật: **hitbox** gây sát thương, **hurtbox** nhận sát thương. Kích thước, vị trí và thời điểm bật tắt của các hộp này quyết định một đòn có công bằng và dễ chịu hay không, nên chúng là công cụ cân bằng chứ không chỉ là chi tiết kỹ thuật.

---

## Phân loại các hộp va chạm

Thay vì kiểm tra va chạm trên từng đa giác (*polygon*) gây nặng phần cứng, game bọc nhân vật bằng các hình khối đơn giản (AABB 2D hoặc khối cầu/viên nang gắn xương 3D):
- **Hitbox:** Vùng gây sát thương, chỉ bật trong pha Active. Trong game tốc độ cao, hitbox thường được mở rộng nhỉnh hơn mô hình vũ khí và đi qua trục giữa để tránh cảm giác đánh "sượt" ức chế.
- **Hurtbox:** Vùng nhận sát thương trên cơ thể nhân vật. Trong MOBA góc nhìn trên xuống, vai trò này thường tách thành **Gameplay Radius** độc lập với kích thước mô hình.
- **Pushbox:** Vùng va chạm vật lý ngăn hai nhân vật đứng đè lên nhau.
- **Disjointed Hitbox:** Hitbox nằm tách khỏi hurtbox (ví dụ lưỡi kiếm dài không có hurtbox) → cho phép đánh từ xa mà không bị đánh trúng vũ khí.
- **Invincibility Frames (I-frames) & Crush:** Tắt toàn bộ hurtbox trong vài frame (né lăn, bất tử sau khi trúng đòn), hoặc chỉ tắt **một phần hurtbox** (nhảy tránh đòn thấp = *Low Crush*; cúi tránh đòn cao = *High Crush*).

---

## Hitbox là công cụ cân bằng
- **Bù cho cảm nhận của người chơi:** Hộp tấn công thường nới rộng, để cú đánh trông như trúng thì tính là trúng.
- **Đổi kích thước lấy sức bền:** Trong hero shooter, nhân vật to (dễ trúng) thường được bù nhiều máu hơn nhân vật nhỏ.
- **Bất tử tạm thời sau khi trúng đòn:** Tránh việc một sai lầm bị phạt liên tiếp trước khi người chơi kịp phản ứng.

---

## Nguồn & Đối chiếu

| Tác giả / Nguồn | Trọng tâm / Định nghĩa riêng | Tọa độ |
| :--- | :--- | :--- |
| **Masahiro Sakurai** | Mở rộng *Attack Hitboxes* so với hình ảnh ([G-16](https://www.youtube.com/watch?v=rwwF_4blK-o)). | [[20-Sources/Video-Essays-and-Talks/masahiro-sakurai-on-creating-games\|Masahiro Sakurai on Creating Games]] |
| **Phê Game** | Lịch sử từ AABB tới Hurtbox/Pushbox/Disjointed, I-frame, Crush, *Gameplay Radius* và hitbox như công cụ cân bằng theo thể loại. | [[20-Sources/Video-Essays-and-Talks/phe-game-video-series\|Phê Game (Tập 3)]] |

---

## 🔗 Liên kết liên quan
- [[10-Atoms/11-Game-Concepts/06-Balancing-Math/frame-data-and-animation-priority|Frame Data & Animation Priority]]
- [[10-Atoms/11-Game-Concepts/06-Balancing-Math/parry-and-deflect|Parry & Deflect]]
- [[10-Atoms/11-Game-Concepts/02-Game-Feel/hitstop-and-screen-shake|Hitstop]]
- [[40-Case-Studies-and-Analysis/Game-Case-Studies/case-study-street-fighter-ii|Case Study – Street Fighter II]]
