---
title: "Handicap & Catch-up"
aliases:
  - Chấp điểm
  - Cơ chế bắt kịp
  - Catch-up Mechanics
type: concept
section: 10-Atoms
pillar: "06"
status: scaffold
reviewed: false
tags: [game-design, balancing, multiplayer, difficulty]
sources:
  - "Masahiro Sakurai on Creating Games (D-14)"
  - "Design Doc – What Makes A Good Super Move? (YouTube, 2023)"
created: 2026-12-25
updated: 2026-12-25
---

# Handicap & Catch-up

↑ [[10-Atoms/11-Game-Concepts/06-Balancing-Math/{index}|06 · Game Balancing & Decision Math]]

> [!abstract] Tóm tắt cốt lõi
> **Handicap** và **catch-up** là các luật công khai giúp người đang yếu thế có cơ hội thật: chỉ số chấp điểm trước trận, hoặc vật phẩm và năng lượng mạnh hơn cho người đang thua. Mục tiêu là để những người chênh trình độ vẫn chơi vui cùng nhau.

---

## Cơ chế cốt lõi
- **Ai cũng cần cơ hội thắng trong game đại chúng:** Trong game đối kháng hoặc đua xe giải trí, nếu người giỏi nhất luôn thắng áp đảo 100%, cuộc chơi sẽ nhanh chóng tan rã. Một chút bất đối xứng có kiểm soát (*rubber-banding*, phân bổ vật phẩm theo thứ hạng) là điều kiện để nhóm bạn chênh lệch trình độ vẫn chơi vui cùng nhau.
- **Hai thời điểm can thiệp:** *Handicap* đặt trước trận dựa trên chênh lệch trình độ đã biết; *catch-up* kích hoạt trong trận dựa trên khoảng cách hiện tại, nên bản chất là một vòng phản hồi âm.
- **Phù hợp với:** game giải trí nhiều người (*party*, đua xe, đối kháng đại chúng).

## Bẫy thường gặp
- **Xung đột với thi đấu chuyên nghiệp:** Môi trường eSports cần tiêu chuẩn công bằng tuyệt đối, nên phần chấp điểm phải tắt được.
- **Bắt kịp quá mạnh cộng ngẫu nhiên:** Người dẫn trước cảm thấy bị cướp công (ví dụ *X-Factor*, *Final Smash*).

---

## Nguồn & Đối chiếu

| Tác giả / Nguồn | Trọng tâm / Định nghĩa riêng | Tọa độ |
| :--- | :--- | :--- |
| **Masahiro Sakurai** | Vai trò bắt buộc của *Handicap* trong *Mario Kart* ([D-14](https://www.youtube.com/watch?v=-aA_mjpCPMg)). | [[20-Sources/Video-Essays-and-Talks/masahiro-sakurai-on-creating-games\|Masahiro Sakurai on Creating Games]] |
| **Design Doc** · *What Makes A Good Super Move?* | Super làm cơ chế bắt kịp, và cảnh báo khi kết hợp với ngẫu nhiên. | [[20-Sources/Video-Essays-and-Talks/design-doc-video-series\|Design Doc]] · [`19:48`](https://www.youtube.com/watch?v=ejXt7PwSvvo&t=1188s) [`24:29`](https://www.youtube.com/watch?v=ejXt7PwSvvo&t=1469s) |

---

## 🔗 Liên kết liên quan
- [[10-Atoms/11-Game-Concepts/06-Balancing-Math/dynamic-difficulty-adjustment-mechanisms|Dynamic Difficulty Adjustment]]
- [[10-Atoms/11-Game-Concepts/06-Balancing-Math/player-chosen-difficulty|Player-Chosen Difficulty]]
- [[10-Atoms/11-Game-Concepts/01-Systems-Economy/positive-and-negative-feedback-loops|Positive & Negative Feedback Loops]]
