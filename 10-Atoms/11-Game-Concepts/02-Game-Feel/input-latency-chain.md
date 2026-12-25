---
title: "Input Latency Chain"
aliases:
  - Human Perceptual Processor Latency
  - Chuỗi độ trễ đầu vào
  - Input Lag
type: concept
section: 10-Atoms
pillar: "02"
status: scaffold
reviewed: false
tags: [game-design, game-feel, kinesthetics]
sources:
  - "Masahiro Sakurai on Creating Games (C-1, C-9, D-6, M-1)"
created: 2026-11-29
updated: 2026-12-25
---

# Input Latency Chain

↑ [[10-Atoms/11-Game-Concepts/02-Game-Feel/{index}|02 · Game Feel & Kinesthetics]]

> [!abstract] Tóm tắt cốt lõi
> Độ trễ giữa thao tác tay và phản hồi hình ảnh trên màn hình (đo bằng **frame** và **mili-giây**) quyết định ranh giới giữa cảm giác điều khiển tức thì và cảm giác ì ạch, đứt gãy vòng lặp tương tác giữa người chơi với hệ thống.

---

## Cơ chế cốt lõi

### 1. Frame là đơn vị đo thời gian trong thiết kế game
- Mọi chuyển động trong game đều vận hành theo công thức `Quãng đường = Thời gian × Vận tốc`, với **frame** làm đơn vị rời rạc:
  - Ở **60fps:** `1 frame ≈ 16.67ms` · `15 frame = 0.25s` · `30 frame = 0.5s`.
  - Ở **30fps:** `1 frame ≈ 33.33ms` — khoảng cách phản hồi tối thiểu bị giãn đôi so với 60fps.
- Vì vậy, chênh lệch giữa 60fps và 30fps không chỉ là độ mượt hình ảnh mà ảnh hưởng trực tiếp tới độ sắc của thao tác điều khiển. Khả năng ước lượng trực giác độ dài `15f / 30f / 60f` là kỹ năng nền tảng để canh tốc độ di chuyển, cửa sổ né đòn và nhịp hành động.

### 2. Chuỗi độ trễ đầu cuối (End-to-End Input Latency)
Tổng độ trễ người chơi cảm nhận là tổng cộng dồn của nhiều khâu, chỉ cần 1 khâu nghẽn là hỏng toàn bộ cảm giác chơi:

1. **Phần cứng đầu vào:** Độ trễ lấy mẫu (*polling rate*) của tay cầm, chuột, bàn phím hoặc kết nối Bluetooth.
2. **Xử lý trong game:** Thời gian đọc input, chạy logic vật lý và chờ frame render tiếp theo (V-Sync, bộ đệm khung hình).
3. **Hoạt ảnh khởi phát:** Số frame nội suy trước khi nhân vật thể hiện rõ tín hiệu phản hồi trên màn hình.
4. **Môi trường hiển thị:** Độ trễ xử lý ảnh của màn hình TV/LCD (nếu bật hậu kỳ hình ảnh mà không bật *Game Mode*).

### 3. Hai dạng "chậm" phá hủy cảm giác chơi
- **Chậm ở cấp độ phản hồi (Input Lag):** Bấm nút xong phải chờ mới thấy phản ứng → người chơi mất niềm tin vào tay cầm và cảm thấy điều khiển như "lội bùn".
- **Chậm ở cấp độ nhịp độ (Dead Time & Sluggishness):** Nhân vật di chuyển quá ì ạch hoặc game nhồi quá nhiều khoảng thời gian chết tước quyền điều khiển của người chơi → dòng trải nghiệm liên tục bị cắt vụn.

---

## Nguyên tắc ứng dụng

- **Ưu tiên phản hồi ngay Frame 1:** Dù đòn đánh cần thời gian lấy đà để cân bằng, hình ảnh hoặc âm thanh xác nhận lệnh bấm nên xuất hiện ngay lập tức.
- **Kiểm thử trên phần cứng thực tế:** Không chỉ đo FPS trong engine mà phải kiểm tra tổng độ trễ từ nút bấm tới màn hình hiển thị (đặc biệt khi trình diễn trên màn hình ngoài hoặc TV).
- **Cắt tối đa thời gian chết:** Rút ngắn chuyển cảnh, tăng tốc phản hồi menu và hạn chế khóa điều khiển không cần thiết.

---

## Nguồn & Đối chiếu

- **Masahiro Sakurai:** Bàn về frame rate và kỹ năng đếm frame ([C-1](https://www.youtube.com/watch?v=Rjdmi7628GM), [C-9](https://www.youtube.com/watch?v=JZ1Jd0u3b6U)), sự cố độ trễ màn hình thực tế ([M-1](https://www.youtube.com/watch?v=gjoKKyskco4)) và nguyên tắc tránh làm game bị chậm ([D-6](https://www.youtube.com/watch?v=3qEKNxp_-Qs)) — xem chi tiết tại [[20-Sources/Video-Essays-and-Talks/masahiro-sakurai-on-creating-games|Masahiro Sakurai on Creating Games (C-1, C-9, D-6, M-1)]].

---

## 🔗 Liên kết liên quan
- [[10-Atoms/13-Foundational-Sciences/Physics-HCI/human-information-processing-thresholds|Human Information Processing Thresholds]]
- [[10-Atoms/11-Game-Concepts/06-Balancing-Math/frame-data-and-animation-priority|Frame Data & Animation Priority]]
- [[10-Atoms/11-Game-Concepts/02-Game-Feel/real-time-interactivity-loop|Real-Time Interactivity Loop]]
