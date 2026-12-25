---
title: "Screen Shake"
aliases:
  - Rung màn hình
  - Camera Shake
type: concept
section: 10-Atoms
pillar: "02"
status: scaffold
reviewed: false
tags: [game-design, game-feel, camera]
sources:
  - "Masahiro Sakurai on Creating Games (H-5)"
  - "Steve Swink – Game Feel (2008)"
created: 2026-12-25
updated: 2026-12-25
---

# Screen Shake

↑ [[10-Atoms/11-Game-Concepts/02-Game-Feel/{index}|02 · Game Feel & Kinesthetics]]

> [!abstract] Tóm tắt cốt lõi
> **Screen Shake** rung khung hình để gợi chấn động của một cú va chạm, vụ nổ hoặc cú tiếp đất nặng. Nó tác động lên khung nhìn chứ không lên vật thể, nên khuếch đại được cả những sự kiện người chơi không nhìn thẳng vào.

---

## Hai cách triển khai

Tạo ảo giác chấn động không gian sau đòn đánh nặng, vụ nổ hoặc cú tiếp đất mạnh. Có hai cách triển khai phổ biến:

| Kỹ thuật | Cách hoạt động | Ưu điểm | Nhược điểm |
| :--- | :--- | :--- | :--- |
| **Rung Camera 3D** | Dịch chuyển vị trí hoặc góc quay của camera trong không gian game | Giữ nguyên UI/HUD ổn định, dễ đọc chữ | Vật thể ở xa camera gần như không rung; cần tính biên độ theo chiều sâu |
| **Post-render Shake** | Dịch chuyển toàn bộ khung hình sau khi render | Độ rung rõ rệt, đồng đều toàn khung hình | Kéo rung cả UI; dễ lộ viền đen ở mép nếu không phóng dư khung hình (*overscan*) |

---

## Giới hạn cần tránh

- **Lạm dụng Screen Shake:** Rung quá mạnh hoặc quá lâu làm mờ tầm nhìn, khiến người chơi khó đọc đòn tiếp theo và dễ gây say chuyển động (*motion sickness*). Luôn cần giới hạn biên độ và cung cấp tùy chọn tắt/giảm rung trong phần cài đặt.
- **Giữ tỷ lệ với sự kiện:** Khi mọi cú đánh đều rung như nhau, người chơi không còn đọc được đòn nào mạnh.

---

## Nguồn & Đối chiếu

| Tác giả / Nguồn | Trọng tâm / Định nghĩa riêng | Tọa độ |
| :--- | :--- | :--- |
| **Masahiro Sakurai** | So sánh hai kỹ thuật rung ([H-5](https://www.youtube.com/watch?v=2JXR7IASSog)). | [[20-Sources/Video-Essays-and-Talks/masahiro-sakurai-on-creating-games\|Masahiro Sakurai on Creating Games]] |
| **Steve Swink** · *Game Feel* | Xếp rung màn hình vào nhóm *cinematic effects* của polish; *Super Mario 64* chỉ rung nhẹ để bán sức nặng của vật lớn mà không làm người chơi khó chịu. | [[20-Sources/Books-and-Courses/steve-swink-game-feel\|Swink]] *(Ch. 9, tr. 161; Ch. 15, tr. 273)* |

---

## 🔗 Liên kết liên quan
- [[10-Atoms/11-Game-Concepts/02-Game-Feel/hitstop-and-screen-shake|Hitstop]]
- [[10-Atoms/11-Game-Concepts/02-Game-Feel/sensory-polish-and-juice|Sensory Polish & Juice]]
