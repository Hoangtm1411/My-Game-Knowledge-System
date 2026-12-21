---
title: "Hitstop & Screen Shake"
type: concept
section: 10-Atoms
pillar: "02"
status: scaffold
reviewed: false
tags: [game-design, game-feel, kinesthetics]
sources:
  - "Masahiro Sakurai on Creating Games (D-1, D-4, H-5, H-6)"
created: 2026-11-29
updated: 2026-12-19
---

# Hitstop & Screen Shake

↑ [[10-Atoms/11-Game-Concepts/02-Game-Feel/{index}|02 · Game Feel & Kinesthetics]]

> [!abstract] Tóm tắt cốt lõi
> **Hitstop** (dừng hình khoảnh khắc va chạm) và **Screen Shake** (rung lắc màn hình) là hai kỹ thuật phi mô phỏng dùng để truyền tải **trọng lượng**, **xung lực** và **sức nặng chiến thắng** qua phản hồi thị giác — biến một cú va chạm số học khô khan thành cảm giác tác động thật trên tay người chơi.

---

## Cơ chế cốt lõi

### 1. Hitstop (Đóng băng khoảnh khắc va chạm)
- **Nguyên lý:** Tạm dừng chuyển động của nhân vật ra đòn và mục tiêu trúng đòn trong vài frame ngay tại thời điểm hitbox chạm hurtbox. Không có hitstop, vũ khí trông như chém xuyên qua không khí.
- **Tỷ lệ thời lượng:** Thời gian dừng tỷ lệ thuận với uy lực đòn đánh — đòn nhẹ chỉ cần 2–4 frame, đòn nặng có thể kéo dài 8–15 frame, còn các khoảnh khắc kết liễu cao trào (*Boss Stop* / *Finish Zoom*) có thể dừng dài hơn hẳn để não bộ kịp "tiêu hóa" cú chốt hạ.
- **Rung vi mô bất đối xứng:** Hitstop hiệu quả nhất không phải là đứng im tuyệt đối mà có thêm độ rung nhỏ (*micro-shake*), trong đó **mục tiêu chịu đòn rung mạnh hơn người ra đòn** để mắt phân biệt tức thì bên nào đang áp đảo.
- **Tư thế điểm chạm (*Attack Pose*):** Vì frame bị đóng băng sẽ lưu lại trong mắt người chơi lâu nhất, tư thế đúng khoảnh khắc đó cần có dáng (*silhouette*) rõ nét và phóng đại.

### 2. Screen Shake (Rung màn hình)
Tạo ảo giác chấn động không gian sau đòn đánh nặng, vụ nổ hoặc cú tiếp đất mạnh. Có hai cách triển khai phổ biến:

| Kỹ thuật | Cách hoạt động | Ưu điểm | Nhược điểm |
| :--- | :--- | :--- | :--- |
| **Rung Camera 3D** | Dịch chuyển vị trí hoặc góc quay của camera trong không gian game | Giữ nguyên UI/HUD ổn định, dễ đọc chữ | Vật thể ở xa camera gần như không rung; cần tính biên độ theo chiều sâu |
| **Post-render Shake** | Dịch chuyển toàn bộ khung hình sau khi render | Độ rung rõ rệt, đồng đều toàn khung hình | Kéo rung cả UI; dễ lộ viền đen ở mép nếu không phóng dư khung hình (*overscan*) |

### 3. Hit Marks (Hiệu ứng điểm chạm đi kèm)
- Tia lửa, vòng sóng hoặc vệt máu bật ra tại đúng tọa độ va chạm đóng vai trò xác nhận cú đánh đã trúng và truyền tải mức độ sát thương.
- Kích thước và độ hoành tráng của hit mark phải tỷ lệ thuận với lực đánh, đồng thời khớp với ngôn ngữ mỹ thuật chung của game.

---

## Các bẫy thường gặp khi áp dụng

- **Lạm dụng Screen Shake:** Rung quá mạnh hoặc quá lâu làm mờ tầm nhìn, khiến người chơi khó đọc đòn tiếp theo và dễ gây say chuyển động (*motion sickness*). Luôn cần giới hạn biên độ và cung cấp tùy chọn tắt/giảm rung trong phần cài đặt.
- **Hitstop làm đứt nhịp trong game đông người:** Trong game co-op hoặc đối kháng nhiều người chơi, dừng toàn bộ thế giới (*global hitstop*) vì đòn đánh của 1 người sẽ làm giật nhịp của tất cả người còn lại — lúc đó chỉ nên dừng cục bộ hai đối tượng tham gia va chạm (*local hitstop*).

---

## Nguồn & Đối chiếu

- **Masahiro Sakurai:** Phân tích chi tiết *Hitstop & Boss Stop* ([D-1](https://www.youtube.com/watch?v=OdVkEOzdCPw)), rung bất đối xứng trong hitstop ([D-4](https://www.youtube.com/watch?v=tycbMSjDDLg)), hai kỹ thuật *Screen Shake* ([H-5](https://www.youtube.com/watch?v=2JXR7IASSog)) và *Hit Marks* ([H-6](https://www.youtube.com/watch?v=B-P4ysHSjCg)) — xem tại [[20-Sources/Video-Essays-and-Talks/masahiro-sakurai-on-creating-games|Masahiro Sakurai on Creating Games (D-1, D-4, H-5, H-6)]].

---

## 🔗 Liên kết liên quan
- [[10-Atoms/11-Game-Concepts/02-Game-Feel/sensory-polish-and-juice|Sensory Polish & Juice]]
- [[10-Atoms/11-Game-Concepts/06-Balancing-Math/frame-data-and-animation-priority|Frame Data & Animation Priority]]
- [[40-Case-Studies-and-Analysis/Game-Case-Studies/case-study-street-fighter-ii|Case Study – Street Fighter II]]
