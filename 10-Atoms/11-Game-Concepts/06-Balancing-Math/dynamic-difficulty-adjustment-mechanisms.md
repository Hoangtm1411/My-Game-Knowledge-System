---
title: "Dynamic Difficulty Adjustment Mechanisms"
aliases:
  - DDA
  - Điều chỉnh độ khó động
type: concept
section: 10-Atoms
pillar: "06"
status: scaffold
reviewed: false
tags: [game-design, balancing, difficulty, accessibility]
sources:
  - "Masahiro Sakurai on Creating Games (B-29, C-29)"
created: 2026-11-29
updated: 2026-12-25
---

# Dynamic Difficulty Adjustment Mechanisms

↑ [[10-Atoms/11-Game-Concepts/06-Balancing-Math/{index}|06 · Game Balancing & Decision Math]]

> [!abstract] Tóm tắt cốt lõi
> **DDA (Dynamic Difficulty Adjustment)** là việc hệ thống tự theo dõi phong độ rồi âm thầm chỉnh thử thách để giữ người chơi trong vùng hứng thú (*Flow*). Nó khác với hai cách điều chỉnh công khai: chấp điểm giữa người chơi với nhau và để người chơi tự chọn độ khó.

---

## Cách vận hành

- **Tín hiệu đầu vào:** tỷ lệ chết, máu còn lại, tốc độ qua màn, khoảng cách với đối thủ.
- **Thông số được chỉnh:** lượng đạn rơi, độ hung hãn của AI, tốc độ đối thủ (*rubber-banding*).
- **Phù hợp với:** game cốt truyện, đua xe giải trí, hành động đơn người.
- **Rủi ro chính:** Nếu bị phát hiện, người chơi thấy "game đang nhường mình" hoặc nỗ lực bị vô hiệu hóa.

### Phân biệt với hai cách điều chỉnh công khai

| Cơ chế | Ai điều chỉnh | Người chơi có biết không |
| :--- | :--- | :--- |
| **DDA ngầm** | Hệ thống, theo phong độ | Thường không |
| [[10-Atoms/11-Game-Concepts/06-Balancing-Math/handicap-and-catch-up\|Handicap & Catch-up]] | Luật chơi, theo chênh lệch giữa người chơi | Có |
| [[10-Atoms/11-Game-Concepts/06-Balancing-Math/player-chosen-difficulty\|Độ khó tự chọn]] | Chính người chơi, đổi rủi ro lấy thưởng | Có, và chủ động |

---

## Nguyên tắc thiết kế & Bẫy cân bằng

- **Chống "lời nguyền kiến thức" của đội ngũ làm game:** Dev chơi sản phẩm của mình mỗi ngày nên phản xạ và hiểu biết vượt xa người mua mới. Nếu cân bằng độ khó lấy chuẩn từ thành viên giỏi nhất (hoặc mức trung bình của team), phần lớn người chơi phổ thông sẽ mắc kẹt. Designer cần chủ động **tự chấp điểm / tự tạo bất lợi** khi playtest để mô phỏng đúng trải nghiệm người mới.
- **Thân thiện với người mới ngay từ vòng lặp đầu:** Thiết kế rào cản tiếp cận hợp lý giúp người mới có đất phản kháng và học luật, thay vì bị áp đảo một chiều ngay lần đầu chạm tay vào máy.

---

## Nguồn & Đối chiếu

- **Masahiro Sakurai:** Nguyên tắc tự chấp điểm khi cân bằng ([B-29](https://www.youtube.com/watch?v=2T86JqRAKjc)) và bài học tôn trọng người mới từ *The King of Fighters '95* ([C-29](https://www.youtube.com/watch?v=R7rd4-ua2AI)) — xem tại [[20-Sources/Video-Essays-and-Talks/masahiro-sakurai-on-creating-games|Masahiro Sakurai on Creating Games (B-29, C-29)]].

---

## 🔗 Liên kết liên quan
- [[10-Atoms/11-Game-Concepts/03-Player-Psychology/flow-channel-and-anxiety-boredom-balance|Flow Channel & Anxiety-Boredom Balance]]
- [[10-Atoms/11-Game-Concepts/06-Balancing-Math/handicap-and-catch-up|Handicap & Catch-up]]
- [[10-Atoms/11-Game-Concepts/06-Balancing-Math/player-chosen-difficulty|Player-Chosen Difficulty]]
- [[10-Atoms/11-Game-Concepts/08-UI-UX/quality-of-life-and-friction-reduction|Quality of Life & Friction Reduction]]
