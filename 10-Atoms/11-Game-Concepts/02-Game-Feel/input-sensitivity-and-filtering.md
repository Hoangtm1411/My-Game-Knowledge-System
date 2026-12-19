---
title: "Input Sensitivity & Filtering"
type: concept
section: 10-Atoms
pillar: "02"
status: scaffold
reviewed: false
tags: [game-design, game-feel, kinesthetics, sakurai]
sources:
  - "Masahiro Sakurai on Creating Games (B-18, C-6, C-12, D-2, D-11)"
created: 2026-11-29
updated: 2026-12-13
---

# Input Sensitivity & Filtering

↑ [[10-Atoms/11-Game-Concepts/02-Game-Feel/{index}|02 · Game Feel & Kinesthetics]]

> [!abstract] Tóm tắt cốt lõi
> Cách trò chơi tiếp nhận, lọc và diễn giải tín hiệu đầu vào từ tay cầm/bàn phím quyết định trực tiếp **độ nhạy**, **sự tin cậy** và thậm chí cả **ảo giác về trọng lượng vật lý** của chính nút bấm.

---

## 🎯 Lý giải thực chiến từ Masahiro Sakurai

### 1. Tạo "trọng lượng ảo" cho nút bấm (*D-2: Giving "Weight" to Buttons*)
- Không cần đến cò rung kháng lực như DualSense, **cùng một nút bấm vật lý trên tay cầm NES** vẫn có thể mang lại cảm giác "nhẹ bẫng" hoặc "nặng trịch" tùy thuộc vào phản hồi trên màn hình: tốc độ di chuyển, quán tính (*inertia*), vật lý nhảy, độ trễ và tốc độ khung hình.
- Sakurai xem việc điều khiển cảm giác nặng/nhẹ này là một công cụ thiết kế mạnh mẽ để định hình cá tính của từng nhân vật và tựa game.

### 2. Flick Input — Khai thác tốc độ gạt cần Analog (*D-11: Flick Input*)
- Khi Nintendo 64 giới thiệu cần analog (3D stick), hầu hết game chỉ dùng nó để điều hướng 360° và chỉnh độ nghiêng chậm/nhanh.
- Sakurai chú ý đến một thông số thứ ba: **thời gian cần gạt chạm tới biên (tốc độ gạt — *flick*)**. Từ đó ông sáng tạo ra cơ chế **Flick Input** đặc trưng của *Super Smash Bros.* (gạt mạnh để Dash hoặc tung Smash Attack), loại bỏ nhu cầu bấm đúp (tap-tap) hay giữ thêm nút chạy mà vẫn tạo cảm giác vật lý cực kỳ trực quan.

### 3. Độ khó thao tác như một biến cân bằng (*B-18: The Shoryuken Command*)
- Trong *Street Fighter* (1987), *Shoryuken* cực mạnh (2–3 đòn KO) nhưng tổ hợp hướng bấm rất khó thực hiện. Sang *Street Fighter II*, thao tác trở nên dễ bấm hơn nên sát thương cũng được giảm tương ứng.
- Điều này cho thấy **rào cản thực thi đầu vào (execution barrier)** gắn chặt với cán cân rủi ro – phần thưởng.

### 4. Thiết kế nút thân thiện: Không để nút "chết" & Tiềm năng 1 nút (*C-6, C-12*)
- **Đừng để tay cầm im lặng (*C-12: Don't Be Unresponsive*):** Giao tiếp trong game là luồng hai chiều từ tay → máy → mắt/tai. Trong menu hoặc game đơn giản, nên gán nhiều nút cùng chức năng (ví dụ nhiều nút đều xác nhận được) — *"dư thừa chức năng còn hơn bấm vào mà không có gì xảy ra."*
- **Tiềm năng của 1 nút duy nhất (*C-6*):** Ngay cả với một nút bấm (*Kirby* minigames), vẫn có thể tạo ra 4 lớp cơ chế giàu chiều sâu: **nhấn liên tục** (*rapid tapping*), **căn nhịp** (*timing-based* như *Crane Fever*, *Megaton Punch*), **phản xạ** (*reaction-based*) và **luân phiên** (*alternating*).

---

## 🔗 Liên kết liên quan
- [[10-Atoms/11-Game-Concepts/02-Game-Feel/adsr-response-envelopes|ADSR Response Envelopes]]
- [[10-Atoms/11-Game-Concepts/02-Game-Feel/human-perceptual-processor-latency|Human Perceptual Processor Latency]]
- [[10-Atoms/13-Foundational-Sciences/Physics-HCI/input-transposition-and-control-mapping|Input Transposition & Control Mapping]]
