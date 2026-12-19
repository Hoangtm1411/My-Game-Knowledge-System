---
title: "Dynamic Difficulty Adjustment Mechanisms"
type: concept
section: 10-Atoms
pillar: "06"
status: scaffold
reviewed: false
tags: [game-design, balancing, difficulty, accessibility, sakurai]
sources:
  - "Masahiro Sakurai on Creating Games (B-5, B-29, C-29, D-14)"
created: 2026-11-29
updated: 2026-12-13
---
# Dynamic Difficulty Adjustment Mechanisms

↑ [[10-Atoms/11-Game-Concepts/06-Balancing-Math/{index}|06 · Game Balancing & Decision Math]]

> [!abstract] Tóm tắt cốt lõi
> Các cơ chế điều chỉnh độ khó động (**DDA**), hệ thống **Handicap** và độ khó tự chọn gắn rủi ro – phần thưởng giúp thu hẹp khoảng cách kỹ năng, giữ trận đấu kịch tính và bảo vệ trải nghiệm cho người mới.

---

## 🎯 Lý giải thực chiến từ Masahiro Sakurai

### 1. Hệ thống Handicap là bắt buộc với game giải trí nhiều người (*D-14: Handicap Systems*)
- Trong game đối kháng/đua xe, trận đấu chỉ vui khi **ai cũng có cơ hội thắng** — khoảng cách trình độ quá lớn sẽ giết chết cuộc chơi.
- Sakurai lấy ví dụ *Mario Kart*: người chạy sau không chỉ nhận tốc độ hỗ trợ (*rubber-banding*) mà còn nhận vật phẩm mạnh hơn để lật ngược thế cờ. Dù không "công bằng tuyệt đối" theo chuẩn thi đấu chuyên nghiệp, đây là cơ chế sống còn cho game đại chúng vì một trò chơi mà người giỏi nhất luôn thắng 100% sẽ nhanh chóng mất vui.

### 2. Tự chấp điểm khi cân bằng game (*B-29: Give Yourself a Handicap When Balancing Your Game*)
- Đội ngũ phát triển chơi sản phẩm của mình mỗi ngày nên trình độ hiểu game vượt xa người mua mới. Nếu cân bằng độ khó dựa trên thành viên giỏi nhất (hoặc thậm chí mức trung bình trong team), phần lớn người chơi phổ thông sẽ không thể phá đảo.
- Sakurai khuyên nhà thiết kế phải **chủ động tự tạo bất lợi (handicap)** cho chính mình khi test cân bằng để cảm nhận đúng góc nhìn của người mới.

### 3. Bài học *The King of Fighters '95* — Tôn trọng người mới (*C-29: Being Kind to Beginners*)
- Sakurai kể kỷ niệm từng thắng liên tiếp hàng chục trận ngoài tiệm arcade Nhật Bản; có lần ông tung chuỗi combo 3 tuyệt chiêu cực gắt hạ gục đối thủ bên kia máy mà không thấy đối phương đánh trả — rồi mới phát hiện đó là một cặp đôi mới tập chơi lần đầu. Trải nghiệm áy náy đó là một trong những động lực khiến ông luôn thiết kế *Kirby* và *Smash Bros.* thân thiện, dễ tiếp cận với người mới.

### 4. Độ khó tự chọn kiểu *Fiend's Cauldron* (*B-5*)
- Thay vì chỉ để hệ thống tự điều chỉnh ngầm, *Kid Icarus: Uprising* trao quyền kiểm soát độ khó tinh chỉnh (từ 0.0 đến 9.0) cho chính người chơi thông qua việc đặt cược *Hearts* — vừa cho phép người mới hạ độ khó để qua màn, vừa kích thích cao thủ tự đẩy thử thách lên cực đại để săn phần thưởng lớn.
- → Xem thêm ứng dụng thực tế của cơ chế này trong 2 tựa Roguelite (*Hades* – Heat & *BlazBlue Entropy Effect* – Entropy) tại [[30-History-and-Lineages/Genre-Lineages/evolution-of-roguelikes-to-roguelites#5. Độ khó tự chọn gắn Rủi ro – Phần thưởng (Hades & BlazBlue Entropy Effect)|Evolution of Roguelikes to Roguelites §5]].

---

## 🔗 Liên kết liên quan
- [[10-Atoms/11-Game-Concepts/03-Player-Psychology/flow-channel-and-anxiety-boredom-balance|Flow Channel & Anxiety-Boredom Balance]]
- [[10-Atoms/11-Game-Concepts/06-Balancing-Math/triangularity-and-meaningful-risk|Triangularity & Meaningful Risk]]
- [[30-History-and-Lineages/Genre-Lineages/evolution-of-roguelikes-to-roguelites|Evolution of Roguelikes to Roguelites]]
- [[10-Atoms/11-Game-Concepts/08-UI-UX/quality-of-life-and-friction-reduction|Quality of Life & Friction Reduction]]
