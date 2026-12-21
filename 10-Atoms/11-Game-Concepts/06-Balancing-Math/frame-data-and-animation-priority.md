---
title: "Frame Data & Animation Priority"
type: concept
section: 10-Atoms
pillar: "06"
status: scaffold
reviewed: false
tags: [game-design, balancing, frame-data, animation, hitbox]
sources:
  - "Masahiro Sakurai on Creating Games (G-3, G-4, G-5, G-6, G-16)"
  - "Sea Leaf Dojo – Frame Data Basics (YouTube, 2019)"
  - "Phê Game – Vì Sao HITBOX Trong Game Lại KỲ LẠ Thế? & PARRY Vs. DEFLECT (YouTube, 2026)"
created: 2026-11-29
updated: 2026-12-21
---

# Frame Data & Animation Priority

↑ [[10-Atoms/11-Game-Concepts/06-Balancing-Math/{index}|06 · Game Balancing & Decision Math]]

> [!abstract] Tóm tắt cốt lõi
> **Frame Data** chia cấu trúc vi mô của mỗi hành động chiến đấu theo từng khung hình (ở chuẩn 60fps: `1 frame ≈ 16.67ms`). Kết hợp với hệ thống vùng va chạm (**Hitbox / Hurtbox**), đây là nền tảng toán học cho độ nhạy điều khiển, khả năng đọc đòn (*telegraphing*), quyền chủ động sau va chạm (*Frame Advantage*) và các cơ chế phòng thủ căn nhịp (*Parry / Deflect*).

---

## Giải phẫu 4 pha của một hành động chiến đấu

Mọi đòn tấn công trong game hành động / đối kháng đều vận hành qua 4 pha nối tiếp:

1. **Standby (Tư thế chờ):** Tư thế gốc cố định trên mặt đất và trên không — phải chốt chuẩn từ đầu để mọi hoạt ảnh nối vào và quay về đều khớp mượt.
2. **Startup / Lead-in (Khởi động / Lấy đà):** Số frame từ lúc bấm nút đến ngay trước khi đòn bắt đầu gây sát thương. Pha này tạo tín hiệu báo trước (*telegraph*) để đối thủ có cửa sổ phản xạ né hoặc đỡ.
3. **Active (Hiệu lực):** Số frame mà vùng va chạm tấn công (*hitbox*) thực sự hoạt động và có thể chạm vào vùng nhận sát thương (*hurtbox*) của đối thủ.
4. **Recovery / Follow-through (Hậu chiêu / Hồi đòn):** Số frame nhân vật bị khóa hành động sau khi pha Active kết thúc. Đây là khoảng sơ hở để đối thủ phản công (*punish*).

---

## Frame Advantage, Links & Counter Hit

Khi đòn tấn công chạm đối thủ, đối thủ rơi vào trạng thái choáng không thể hành động: **Blockstun** (nếu đỡ được) hoặc **Hitstun** (nếu trúng đòn). Hiệu số giữa thời gian đối thủ bị choáng và thời gian còn lại để người đánh hồi chiêu gọi là **Frame Advantage**:

| Trạng thái | Ý nghĩa toán học | Hệ quả trong giao tranh |
| :--- | :--- | :--- |
| **Plus (`+N`)** | Người đánh hồi chiêu sớm hơn đối thủ `N` frame | Người đánh giữ lượt chủ động; có thể dùng đòn chậm hơn tới [N-1](https://www.youtube.com/watch?v=PBRt2D2YN44) frame mà vẫn thắng trao đổi |
| **Minus (`-N`)** | Người phòng thủ hồi sớm hơn người đánh `N` frame | Người phòng thủ giành lại lượt; nếu `-N` lớn hơn Startup của đòn phản công thì bị *punish* chắc chắn |
| **Links (Nối Combo)** | `Startup(đòn kế tiếp) ≤ Frame Advantage (on hit)` | Đòn thứ hai chạm trước khi đối thủ hết hitstun → nối thành chuỗi combo không thể đỡ |
| **Counter Hit** | Đánh trúng đối thủ ngay trong lúc họ đang ra đòn | Thường cộng thêm hitstun (ví dụ `+5 → +7`), mở ra các *counter-hit-only combos* hoặc trạng thái đặc biệt (*crumple*, *launch*) |

---

## Hệ thống Vùng va chạm (Hitbox / Hurtbox) & Phòng thủ căn nhịp

### 1. Phân loại các hộp va chạm cơ bản
Thay vì kiểm tra va chạm trên từng đa giác (*polygon*) gây nặng phần cứng, game bọc nhân vật bằng các hình khối đơn giản (AABB 2D hoặc khối cầu/viên nang gắn xương 3D):
- **Hitbox:** Vùng gây sát thương, chỉ bật trong pha Active. Trong game tốc độ cao, hitbox thường được mở rộng nhỉnh hơn mô hình vũ khí và đi qua trục giữa để tránh cảm giác đánh "sượt" ức chế.
- **Hurtbox:** Vùng nhận sát thương trên cơ thể nhân vật. Trong MOBA góc nhìn trên xuống, vai trò này thường tách thành **Gameplay Radius** độc lập với kích thước mô hình.
- **Pushbox:** Vùng va chạm vật lý ngăn hai nhân vật đứng đè lên nhau.
- **Disjointed Hitbox:** Hitbox nằm tách khỏi hurtbox (ví dụ lưỡi kiếm dài không có hurtbox) → cho phép đánh từ xa mà không bị đánh trúng vũ khí.
- **Invincibility Frames (I-frames) & Crush:** Tắt toàn bộ hurtbox trong vài frame (né lăn, bất tử sau khi trúng đòn), hoặc chỉ tắt **một phần hurtbox** (nhảy tránh đòn thấp = *Low Crush*; cúi tránh đòn cao = *High Crush*).

### 2. Parry vs. Deflect (Phòng thủ căn theo cửa sổ Frame)
Cả hai đều biến phòng thủ thành công cụ cướp quyền chủ động bằng cách bấm trong cửa sổ frame cực ngắn trước khi đòn chạm tới, nhưng khác nhau ở tác động lên nhịp đánh của đối thủ:
- **Parry:** Triệt tiêu đòn đánh, ngắt thẳng chuỗi combo của địch và mở cửa sổ phản công chí mạng (*riposte* / lợi thế frame lớn — ví dụ *Street Fighter III*, *Dark Souls*).
- **Deflect:** Gạt hoặc bẻ hướng đòn đánh/đạn bay mà **không nhất thiết ngắt chuỗi combo** của địch; người chơi phải đọc và đỡ liên hoàn cả chuỗi để tích thanh phá thế (*Posture* trong *Sekiro*, *Spirit Gauge* trong *Wo Long*).

---

## Nguyên tắc thiết kế Animation Priority

- **Nhảy cóc ngay Frame 1:** Thay vì nội suy mượt (*interpolate*) từ tư thế đứng sang lấy đà gây trễ phản hồi, game hành động tốc độ cao chuyển thẳng sang tư thế lấy đà phóng đại ngay Frame 1 — người chơi thấy lệnh đã ăn và đối thủ có tín hiệu né tức thì.
- **Follow-Through giữ nhịp Push & Pull:** Với đòn thường dưới 1 giây, hậu chiêu chiếm thời lượng hiển thị lâu nhất; đòn càng mạnh hoặc tầm càng xa phải có hậu chiêu càng dài để giữ thế giằng co.
- **Cancel Windows & Độ ưu tiên:** Quy định rõ hành động nào được cắt ngang pha Recovery (ví dụ né đòn cắt được đòn nhẹ nhưng không cắt được đòn siêu nặng) quyết định game thiên về **cam kết cao** (*Dark Souls*, *Monster Hunter*) hay **linh hoạt tốc độ cao** (*Devil May Cry*).

---

## Nguồn & Đối chiếu

| Tác giả / Nguồn | Trọng tâm / Định nghĩa riêng | Tọa độ |
| :--- | :--- | :--- |
| **Masahiro Sakurai** | 4 pha hoạt ảnh ([G-3](https://www.youtube.com/watch?v=LewXWM7HDd8)), nhảy cóc Frame 1 ([G-4](https://www.youtube.com/watch?v=E8DKndKkHw8)), *Attack Pose* ([G-5](https://www.youtube.com/watch?v=99gdMDF7V2E)), *Follow-through* ([G-6](https://www.youtube.com/watch?v=cIB0BUe6Ihk)) và mở rộng *Attack Hitboxes* ([G-16](https://www.youtube.com/watch?v=rwwF_4blK-o)). | [[20-Sources/Video-Essays-and-Talks/masahiro-sakurai-on-creating-games|Masahiro Sakurai on Creating Games]] |
| **Sea Leaf Dojo** | Nền tảng toán học 60fps: Blockstun/Hitstun, Frame Advantage (`+`/`-`), điều kiện nối combo (`Startup ≤ Hitstun Advantage`) và Counter Hit. | [[20-Sources/Video-Essays-and-Talks/sea-leaf-dojo-frame-data-basics|Sea Leaf Dojo – Frame Data Basics]] |
| **Phê Game** | Hệ thống AABB → Hurtbox/Pushbox/Disjointed/I-frame/Crush/Gameplay Radius và phân biệt lịch sử cơ chế *Parry vs. Deflect*. | [[20-Sources/Video-Essays-and-Talks/phe-game-video-series|Phê Game (Tập 3 & Tập 6)]] |

---

## 🔗 Liên kết liên quan
- [[10-Atoms/11-Game-Concepts/02-Game-Feel/hitstop-and-screen-shake|Hitstop & Screen Shake]]
- [[10-Atoms/11-Game-Concepts/02-Game-Feel/human-perceptual-processor-latency|Human Perceptual Processor Latency]]
- [[40-Case-Studies-and-Analysis/Game-Case-Studies/case-study-street-fighter-ii|Case Study – Street Fighter II]]
