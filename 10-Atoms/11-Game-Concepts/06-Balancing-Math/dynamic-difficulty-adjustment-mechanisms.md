---
title: "Dynamic Difficulty Adjustment Mechanisms"
type: concept
section: 10-Atoms
pillar: "06"
status: scaffold
reviewed: false
tags: [game-design, balancing, difficulty, accessibility]
sources:
  - "Masahiro Sakurai on Creating Games (B-5, B-29, C-29, D-14)"
created: 2026-11-29
updated: 2026-12-19
---

# Dynamic Difficulty Adjustment Mechanisms

↑ [[10-Atoms/11-Game-Concepts/06-Balancing-Math/{index}|06 · Game Balancing & Decision Math]]

> [!abstract] Tóm tắt cốt lõi
> Các cơ chế điều chỉnh độ khó — từ **DDA ngầm** (tự thích ứng theo phong độ), **Handicap** (cân bằng khoảng cách trình độ) đến **độ khó tự chọn gắn rủi ro – phần thưởng** — giúp giữ người chơi ở trong vùng hứng thú (*Flow*), bảo vệ trải nghiệm người mới mà vẫn đủ thử thách cho cao thủ.

---

## Ba nhóm cơ chế điều chỉnh độ khó

| Cơ chế | Cách vận hành | Phù hợp với | Rủi ro chính |
| :--- | :--- | :--- | :--- |
| **DDA ngầm (Implicit DDA)** | Hệ thống tự theo dõi tỷ lệ chết, máu còn lại, tốc độ qua màn để điều chỉnh lượng đạn rơi, độ hung hãn AI hoặc tốc độ đối thủ (*rubber-banding*) | Game cốt truyện, đua xe giải trí, hành động đơn người | Nếu bị người chơi phát hiện, dễ tạo cảm giác "game đang nhường mình" hoặc nỗ lực bị vô hiệu hóa |
| **Handicap / Catch-up công khai** | Hỗ trợ người đang thua bằng vật phẩm mạnh hơn, chỉ số chấp điểm hoặc cơ chế bắt kịp rõ ràng | Game giải trí nhiều người (*party*, đua xe, đối kháng đại chúng) | Xung đột với tiêu chuẩn công bằng tuyệt đối của môi trường thi đấu chuyên nghiệp (eSports) |
| **Độ khó tự chọn gắn Rủi ro – Phần thưởng** | Trao quyền cho người chơi tự chỉnh từng nấc độ khó bằng cách đặt cược tài nguyên hoặc bật thêm điều kiện bất lợi để đổi lấy phần thưởng cao hơn | Action, Roguelite (*Kid Icarus: Uprising*, *Hades* – Heat, *BlazBlue Entropy Effect* – Entropy) | Đòi hỏi phần thưởng phải đủ hấp dẫn và hệ thống dễ hiểu để người mới không bị choáng |

---

## Nguyên tắc thiết kế & Bẫy cân bằng

- **Ai cũng cần cơ hội thắng trong game đại chúng:** Trong game đối kháng hoặc đua xe giải trí, nếu người giỏi nhất luôn thắng áp đảo 100%, cuộc chơi sẽ nhanh chóng tan rã. Một chút bất đối xứng có kiểm soát (*rubber-banding*, phân bổ vật phẩm theo thứ hạng) là điều kiện để nhóm bạn chênh lệch trình độ vẫn chơi vui cùng nhau.
- **Chống "lời nguyền kiến thức" của đội ngũ làm game:** Dev chơi sản phẩm của mình mỗi ngày nên phản xạ và hiểu biết vượt xa người mua mới. Nếu cân bằng độ khó lấy chuẩn từ thành viên giỏi nhất (hoặc mức trung bình của team), phần lớn người chơi phổ thông sẽ mắc kẹt. Designer cần chủ động **tự chấp điểm / tự tạo bất lợi** khi playtest để mô phỏng đúng trải nghiệm người mới.
- **Thân thiện với người mới ngay từ vòng lặp đầu:** Thiết kế rào cản tiếp cận hợp lý giúp người mới có đất phản kháng và học luật, thay vì bị áp đảo một chiều ngay lần đầu chạm tay vào máy.

→ Xem thêm ứng dụng thực tế của độ khó tự chọn gắn rủi ro – phần thưởng trong 2 tựa Roguelite (*Hades* – Heat & *BlazBlue Entropy Effect* – Entropy) tại [[30-History-and-Lineages/Genre-Lineages/evolution-of-roguelikes-to-roguelites#5. Độ khó tự chọn gắn Rủi ro – Phần thưởng (Hades & BlazBlue Entropy Effect)|Evolution of Roguelikes to Roguelites §5]].

---

## Nguồn & Đối chiếu

- **Masahiro Sakurai:** Bàn về vai trò bắt buộc của *Handicap* trong *Mario Kart* ([D-14](https://www.youtube.com/watch?v=-aA_mjpCPMg)), nguyên tắc tự chấp điểm khi cân bằng ([B-29](https://www.youtube.com/watch?v=2T86JqRAKjc)), bài học tôn trọng người mới từ *The King of Fighters '95* ([C-29](https://www.youtube.com/watch?v=R7rd4-ua2AI)) và hệ thống cược *Hearts* ở *Fiend's Cauldron* ([B-5](https://www.youtube.com/watch?v=ai7pBxHAcvU)) — xem chi tiết tại [[20-Sources/Video-Essays-and-Talks/masahiro-sakurai-on-creating-games|Masahiro Sakurai on Creating Games (B-5, B-29, C-29, D-14)]].

---

## 🔗 Liên kết liên quan
- [[10-Atoms/11-Game-Concepts/03-Player-Psychology/flow-channel-and-anxiety-boredom-balance|Flow Channel & Anxiety-Boredom Balance]]
- [[10-Atoms/11-Game-Concepts/06-Balancing-Math/triangularity-and-meaningful-risk|Triangularity & Meaningful Risk]]
- [[30-History-and-Lineages/Genre-Lineages/evolution-of-roguelikes-to-roguelites|Evolution of Roguelikes to Roguelites]]
- [[10-Atoms/11-Game-Concepts/08-UI-UX/quality-of-life-and-friction-reduction|Quality of Life & Friction Reduction]]
