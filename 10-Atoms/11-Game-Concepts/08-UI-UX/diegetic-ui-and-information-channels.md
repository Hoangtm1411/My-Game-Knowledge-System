---
title: "Diegetic UI & Information Channels"
aliases:
  - Diegetic UI
  - UI thuộc thế giới game
  - Kênh truyền thông tin
type: concept
section: 10-Atoms
pillar: "08"
status: scaffold
reviewed: false
tags: [game-design, ui-ux, hud, immersion]
sources:
  - "Fagerholt & Lorentzon – Beyond the HUD (Chalmers, 2009)"
  - "Jesse Schell – The Art of Game Design, 3rd ed. (2020)"
created: 2026-12-25
updated: 2026-12-25
---

# Diegetic UI & Information Channels

↑ [[10-Atoms/11-Game-Concepts/08-UI-UX/{index}|08 · UI/UX & Accessibility]]

> [!abstract] Tóm tắt cốt lõi
> Mỗi mẩu thông tin gửi tới người chơi có hai câu hỏi: vật mang tin **có thuộc hư cấu của game không** và **có nằm trong không gian 3D không**. Hai câu trả lời tạo ra một bản đồ lựa chọn rộng hơn nhiều so với "có HUD hay không". UI diegetic toàn phần không tự động nhập vai hơn; chọn vị trí nào tùy vào loại game và loại thông tin.

---

## Bản đồ vị trí của thông tin

| Loại | Thuộc hư cấu | Trong không gian 3D | Ví dụ | Mạnh nhất khi |
| :--- | :---: | :---: | :--- | :--- |
| **Non-diegetic** | Không | Không | HUD truyền thống | Cần số liệu chính xác, đọc nhanh |
| **Geometric** | Không | Có | Viền đồng đội trong *Left 4 Dead*, vật tô đỏ trong *Mirror's Edge* | Cần chỉ đúng một vật hoặc hướng trong thế giới |
| **Meta-perception** | Thường không | Không | Viền đỏ, tiếng tim đập khi bị thương | Truyền trạng thái cơ thể mà người chơi không cảm được |
| **Meta-representation** | Có | Không | Điện thoại trong *GTA IV* | Có vật trong truyện làm cớ cho menu |
| **Diegetic** | Có | Có | Cột sống hiển thị máu trong *Dead Space*, bản đồ cầm tay trong *Far Cry 2* | Thông tin vốn có lý do tồn tại trong thế giới |

**Signifier** là nhóm con của diegetic: khói, vệt máu, dấu giày. Không gì được nói thẳng; người chơi tự suy ra.

---

## Kênh nào chở thông tin nào
- **Hình ảnh** đang bị dùng quá tải so với âm thanh và rung, nên mắt là nút thắt đầu tiên trong cảnh căng thẳng.
- **Âm thanh** báo được thứ ngoài tầm nhìn, như loài kẻ địch đang tới hoặc khoảng cách tới mép vực.
- **Rung** hiện chủ yếu lặp lại phản hồi vật lý, nhưng có thể mang trạng thái như căng cung hoặc chạm mép bàn bóng.
- Thông tin **sống còn** nên đi ít nhất hai kênh, để mất một kênh vẫn hiểu.

## Nguyên tắc chọn
- **Hỏi game nghiêng về cạnh tranh hay kể chuyện.** Game cạnh tranh cần lớp thông tin rõ ràng; game kể chuyện chịu được, và đôi khi hưởng lợi từ, sự mơ hồ.
- **Khuếch đại thứ bắt buộc, giấu bớt thứ tùy chọn.** Hành động cần để đi tiếp phải nhìn thấy được; hành động phụ có thể để người chơi khám phá.
- **Gợi ý tăng dần.** Để thế giới tự nói trước, chỉ nhắc trực tiếp khi người chơi kẹt.
- **Giữ nhất quán.** Hàng rào này nhảy được mà hàng rào giống hệt không nhảy được sẽ phá trải nghiệm nhanh hơn một thanh máu.

## Bẫy thường gặp
- Coi diegetic là mặc định tốt hơn. Trong thử nghiệm của nguồn dưới đây, không người chơi nào than HUD phá trải nghiệm.
- Lọc ảnh khi bị thương mạnh tới mức mất quyền điều khiển.
- Làm nhân vật "biết" điều mà trong truyện họ không thể biết.

---

## Đối chiếu trường phái & Nguồn gốc

| Tác giả / Nguồn | Trọng tâm / Định nghĩa riêng | Tọa độ |
| :--- | :--- | :--- |
| **Fagerholt & Lorentzon** · *Beyond the HUD* | Bản đồ sáu loại UI theo hai trục hư cấu và không gian; bốn hướng dẫn cho game FPS. Các hướng dẫn cuối chưa được kiểm thử, và mỗi thử nghiệm chỉ có 5 người. | [[20-Sources/Books-and-Courses/fagerholt-lorentzon-beyond-the-hud\|Beyond the HUD]] *(tr. 30–34, 51–52, 62–66, 72–92)* |
| **Jesse Schell** · *The Art of Game Design* | Gán thông tin vào kênh theo bốn bước: xếp hạng thông tin, liệt kê kênh, ghép hai bên, rồi dùng các chiều của kênh (màu, cỡ, vị trí). Ví dụ số đạn hiện trên lưng súng trong *Halo*. | [[20-Sources/Books-and-Courses/jesse-schell-the-art-of-game-design\|Schell]] *(Ch. 15, PDF tr. 447, 469–478)* |

- **Điểm hội tụ:** cả hai bắt đầu từ thông tin cần truyền rồi mới chọn chỗ đặt, và cùng thấy lớp trung gian càng mỏng thì người chơi càng gắn với thế giới game.
- **Điểm va chạm (Tension):** Schell đo giao diện bằng sự **trong suốt** (người chơi quên nó tồn tại), nguồn kia đo bằng việc nó **có thuộc thế giới game** hay không. Một HUD phẳng quen mắt đạt tiêu chí thứ nhất mà trượt tiêu chí thứ hai.
- **Góc nhìn áp dụng của tôi:** _(liên kết sang `50-Synthesis-and-My-Lenses/` khi đã chốt)_

---

## 🔗 Liên kết liên quan
- [[10-Atoms/11-Game-Concepts/08-UI-UX/quality-of-life-and-friction-reduction|Quality of Life & Friction Reduction]]
- [[10-Atoms/11-Game-Concepts/03-Player-Psychology/attentional-hierarchy-and-cognitive-load|Attentional Hierarchy & Cognitive Load]]
- [[10-Atoms/11-Game-Concepts/04-Narrative/indirect-control-and-environmental-storytelling|Indirect Control & Environmental Storytelling]]
