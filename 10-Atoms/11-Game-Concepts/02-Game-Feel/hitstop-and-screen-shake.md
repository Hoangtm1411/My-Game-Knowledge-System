---
title: "Hitstop & Screen Shake"
type: concept
section: 10-Atoms
pillar: "02"
status: scaffold
reviewed: false
tags: [game-design, game-feel, kinesthetics, sakurai]
sources:
  - "Masahiro Sakurai on Creating Games (D-1, D-4, H-5, H-6)"
created: 2026-11-29
updated: 2026-12-13
---

# Hitstop & Screen Shake

↑ [[10-Atoms/11-Game-Concepts/02-Game-Feel/{index}|02 · Game Feel & Kinesthetics]]

> [!abstract] Tóm tắt cốt lõi
> **Hitstop** (dừng hình khoảnh khắc va chạm) và **Screen Shake** (rung lắc màn hình) là hai kỹ thuật phi mô phỏng quan trọng bậc nhất để truyền tải **trọng lượng** và **uy lực** của đòn đánh. Theo **Masahiro Sakurai**, có hay không có hiệu ứng dừng hình sẽ thay đổi hoàn toàn cảm giác nặng – nhẹ của trò chơi (*D-1*).

---

## 🎯 Lý giải thực chiến từ Masahiro Sakurai

### 1. Hitstop & "Boss Stop" (*D-1: Stop for Big Moments!*)
- **Hitstop** là khoảnh khắc tạm dừng chuyển động rất ngắn của cả người đánh lẫn mục tiêu ngay tại frame va chạm (kinh điển từ *Final Fight* đến *Super Smash Bros.*). Không có hitstop, đòn đánh trông như lướt qua không khí.
- **Boss Stop:** Thuật ngữ Sakurai đặt cho hiệu ứng dừng hình dài hơn và kịch tính hơn tại các khoảnh khắc cao trào (như hạ gục boss hoặc *Finish Zoom* trong *Super Smash Bros. Ultimate*). Dừng nhịp đúng lúc giúp não bộ người chơi "tiêu hóa" trọn vẹn sức nặng của chiến thắng.

### 2. Kỹ thuật Hitstop nâng cao trong *Smash Bros.* (*D-4: Eight Hit Stop Techniques*)
- Sakurai nhấn mạnh: hitstop không nên chỉ là **đứng yên hoàn toàn** — luôn cần đi kèm một chút **rung vi mô (shake)** để truyền tải lực tác động.
- **Nguyên tắc bất đối xứng:** Trong khoảnh khắc hitstop, **nhân vật chịu đòn phải rung mạnh hơn** nhân vật ra đòn — giúp người chơi phân biệt tức thì ai là bên áp đảo và ai đang hứng chịu xung lực.
- Tư thế va chạm (*Attack Pose*) đúng vào frame bị đóng băng bởi hitstop là khoảnh khắc đọng lại lâu nhất trong mắt người chơi, nên cần được điêu khắc rõ nét và phóng đại hình khối (*G-5*).

### 3. Screen Shake: Hai cách triển khai & Giới hạn (*H-5: Screen Shake*)
Sakurai sử dụng screen shake liên tục từ thời *Kirby's Adventure*, nhưng cảnh báo **không được rung quá mức** làm mờ tầm nhìn. Ông phân biệt hai kỹ thuật:
1. **Rung Camera trong không gian 3D:** Di chuyển vị trí camera. Ưu điểm là giữ nguyên UI, nhưng các vật thể ở xa camera gần như không rung — cần tính toán biên độ theo chiều sâu.
2. **Rung toàn bộ khung hình sau khi render (Post-render Shake):** Dịch chuyển cả ảnh đầu ra. Rõ rệt hơn nhưng kéo rung cả UI và có thể lộ khoảng trống đen ở mép màn hình nếu không phóng dư biên.

### 4. Hit Marks — Hiệu ứng điểm chạm đi kèm (*H-6: Hit Marks*)
- Hiệu ứng tia lửa/vệt chém tại điểm va chạm phải có **độ hoành tráng tỷ lệ thuận với sát thương/uy lực** của đòn đánh.
- Tùy phong cách nghệ thuật của game mà chọn ngôn ngữ thị giác phù hợp (tia sáng hoạt hình trong *Smash Bros.* so với vệt máu trong game tả thực), nhưng mục tiêu chung luôn là **phản hồi thị giác tức thì và khoái cảm cho người chơi**.

---

## 🔗 Liên kết liên quan
- [[10-Atoms/11-Game-Concepts/02-Game-Feel/sensory-polish-and-juice|Sensory Polish & Juice]]
- [[10-Atoms/11-Game-Concepts/06-Balancing-Math/frame-data-and-animation-priority|Frame Data & Animation Priority]]
- [[40-Case-Studies-and-Analysis/Game-Case-Studies/case-study-street-fighter-ii|Case Study – Street Fighter II]]
