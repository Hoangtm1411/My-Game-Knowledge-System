---
title: "Input Sensitivity & Filtering"
type: concept
section: 10-Atoms
pillar: "02"
status: scaffold
reviewed: false
tags: [game-design, game-feel, kinesthetics]
sources:
  - "Masahiro Sakurai on Creating Games (B-18, C-6, C-12, D-2, D-11)"
created: 2026-11-29
updated: 2026-12-19
---

# Input Sensitivity & Filtering

↑ [[10-Atoms/11-Game-Concepts/02-Game-Feel/{index}|02 · Game Feel & Kinesthetics]]

> [!abstract] Tóm tắt cốt lõi
> Cách hệ thống tiếp nhận, lọc và diễn giải tín hiệu từ tay cầm, chuột hay bàn phím quyết định trực tiếp **độ nhạy**, **sự tin cậy**, **chiều sâu thao tác** và cả **ảo giác trọng lượng vật lý** của từng nút bấm.

---

## Các tầng xử lý tín hiệu đầu vào

### 1. Biến đổi tín hiệu vật lý thành ngôn ngữ gameplay
Một nút bấm hay cần gạt đơn giản có thể mang nhiều lớp thông tin hơn trạng thái bật/tắt cơ bản:
- **Từ 1 nút bấm duy nhất:** Có thể tách thành 4 lớp tương tác khác nhau: nhấn liên tục (*rapid tapping*), căn nhịp (*timing-based*), phản xạ (*reaction-based*) và luân phiên (*alternating*).
- **Từ cần analog 360°:** Ngoài **hướng** và **độ nghiêng** (đi bộ vs. chạy), hệ thống còn có thể đo **tốc độ gạt cần chạm biên (*Flick Input*)** — giúp phân biệt thao tác gạt nhẹ với cú vẩy mạnh để lướt (*Dash*) hoặc tung đòn mạnh mà không cần bấm đúp hay giữ thêm nút.
- **Lọc nhiễu (*Deadzone* & *Smoothing*):** Đặt vùng chết (*deadzone*) hợp lý để tránh trôi cần analog, nhưng không làm vùng chết quá rộng gây cảm giác điều khiển bị trễ.

### 2. Ảo giác "trọng lượng" của nút bấm
- Cảm giác nút bấm "nhẹ bẫng" hay "nặng trịch" không nhất thiết phụ thuộc phần cứng (như cò kháng lực).
- Cùng một phím vật lý có thể tạo cảm giác trọng lượng hoàn toàn khác nhau thông qua **tốc độ phản hồi trên màn hình**: gia tốc khởi phát, quán tính, độ trễ lấy đà, tốc độ khung hình và âm thanh va chạm đi kèm.

### 3. Rào cản thao tác như một biến cân bằng (Execution Barrier)
- Độ khó khi bấm tổ hợp nút là một đòn bẩy cân bằng trực tiếp gắn với rủi ro – phần thưởng.
- Khi một chiêu thức cực mạnh yêu cầu tổ hợp khó bấm (xác suất bấm trượt cao), chính rào cản thao tác đóng vai trò chi phí kìm hãm sức mạnh; nếu đơn giản hóa thao tác để dễ tiếp cận hơn, sát thương hoặc độ an toàn của chiêu cũng phải điều chỉnh tương ứng.

### 4. Nguyên tắc phản hồi hai chiều: Không để nút "chết"
- Giao tiếp trong game là luồng hai chiều: tay người chơi → hệ thống → mắt/tai.
- Trong menu hoặc các ngữ cảnh điều khiển đơn giản, nên tránh để quá nhiều nút bấm vào mà không có bất kỳ phản hồi nào; gán dư thừa chức năng cho các nút hợp lý (hoặc phát tín hiệu âm thanh khi nút không khả dụng) giúp người chơi không bị cảm giác tay cầm "đơ".

---

## Minigame: Input Log — 1 Nút Tấn Công Có Bao Nhiêu Đòn?

Chỉ với **duy nhất 1 nút Tấn Công (`ATK`)**, kết hợp cùng **hướng 8 chiều** (Numpad `1–9`, hỗ trợ đầy đủ hướng chéo), **thời gian giữ/nhả nút (*Negative Edge*)**, **nhịp bấm (*Delay / Mash*)** và **Khóa mục tiêu (`LOCK`)**, mỗi dòng game lại khai thác 1 nút bấm theo một triết lý khác nhau.

Minigame bên dưới chia sẵn thành **2 dòng game** (**🥊 Đối kháng — 13 dạng input** và **⚔️ Stylish Action — 11 dạng input**). Hãy bật **Bắt đầu tập**, dùng **Bàn phím** (`WASD` / `↑↓←→` + `J`/`Space` + `Shift`), **Tay cầm** (`D-Pad` / `Left Stick` + `X/□` hoặc `A/✕` + `RB/R1`) hoặc **kéo/bấm trực tiếp trên bàn phím 8 hướng** để quan sát **Input Log 60fps** và khám phá hết từng dòng game!

<div class="html-viz" data-widget="one-button-input-log">
  <p><b>🎮 One-Button Input Lab (Đối kháng &amp; Stylish Action)</b> — Mở ghi chú này trên <code>Knowledge-Dashboard.html</code> để chơi trực tiếp minigame Input Log (hỗ trợ Bàn phím, Tay cầm Xbox/PlayStation và kéo/bấm trực tiếp).</p>
</div>

---

## Nguồn & Đối chiếu

- **Masahiro Sakurai:** Bàn về ảo giác trọng lượng nút bấm ([D-2](https://www.youtube.com/watch?v=9qzUwoKT9T8)), cơ chế *Flick Input* trên cần analog N64 ([D-11](https://www.youtube.com/watch?v=ChNceKFm2kI)), ví dụ *Shoryuken* giữa *Street Fighter* 1 và 2 ([B-18](https://www.youtube.com/watch?v=zswiCPS5CSM)), chiều sâu 1 nút bấm ([C-6](https://www.youtube.com/watch?v=tafG03n89MY)) và tránh nút "chết" ([C-12](https://www.youtube.com/watch?v=eia2IAmvtKI)) — xem tại [[20-Sources/Video-Essays-and-Talks/masahiro-sakurai-on-creating-games|Masahiro Sakurai on Creating Games (B-18, C-6, C-12, D-2, D-11)]].

---

## 🔗 Liên kết liên quan
- [[10-Atoms/11-Game-Concepts/02-Game-Feel/adsr-response-envelopes|ADSR Response Envelopes]]
- [[10-Atoms/11-Game-Concepts/02-Game-Feel/human-perceptual-processor-latency|Human Perceptual Processor Latency]]
- [[10-Atoms/13-Foundational-Sciences/Physics-HCI/input-transposition-and-control-mapping|Input Transposition & Control Mapping]]
