---
title: "Human Perceptual Processor Latency"
type: concept
section: 10-Atoms
pillar: "02"
status: scaffold
reviewed: false
tags: [game-design, game-feel, kinesthetics, sakurai]
sources:
  - "Masahiro Sakurai on Creating Games (C-1, C-9, D-6, M-1)"
created: 2026-11-29
updated: 2026-12-13
---

# Human Perceptual Processor Latency

↑ [[10-Atoms/11-Game-Concepts/02-Game-Feel/{index}|02 · Game Feel & Kinesthetics]]

> [!abstract] Tóm tắt cốt lõi
> Độ trễ giữa thao tác tay và phản hồi hình ảnh (tính bằng **frame** và **mili-giây**) quyết định ranh giới giữa cảm giác điều khiển tức thì và cảm giác "ì ạch", đứt gãy vòng lặp tương tác.

---

## 🎯 Lý giải thực chiến từ Masahiro Sakurai

### 1. Frame là đơn vị đo thời gian cốt lõi (*C-1: Frame Rates* & *C-9: Learn to Count Frames!*)
- Trong game, chuyển động tuân theo phương trình `Quãng đường = Thời gian × Vận tốc`, và **frame** chính là đơn vị đo thời gian (ở 60fps, 1 frame ≈ 16.67ms; 30 frame = 0.5 giây; 15 frame = 0.25 giây).
- Sự khác biệt giữa **60fps và 30fps** không chỉ nằm ở độ mượt thị giác mà ảnh hưởng trực tiếp đến cảm giác điều khiển vì khoảng cách phản hồi bị giãn đôi.
- Sakurai coi việc **tập cảm nhận độ dài của 15f / 30f / 60f bằng trực giác** là kỹ năng bắt buộc với mọi game designer để ước lượng chuẩn tốc độ, khoảng cách di chuyển và nhịp hành động.

### 2. "Kẻ thù" Input Lag từ môi trường hiển thị (*M-1: Down with Lag!*)
- Dù bản thân game có thời gian phản hồi xuất sắc, **độ trễ đầu vào (input delay / lag)** từ màn hình LCD hoặc thiết lập hiển thị vẫn có thể phá hủy hoàn toàn cảm giác chơi.
- Sakurai kể lại sự cố tại sự kiện *E3 2018 Treehouse: Live* khi giới thiệu *Super Smash Bros. Ultimate*: ngay khi cầm tay cầm chơi thử trực tiếp trước khán giả, ông nhận ra độ trễ màn hình quá cao làm hỏng cảm giác điều khiển và lập tức yêu cầu đội kỹ thuật khắc phục trước khi tiếp tục.

### 3. "Nói không với sự chậm chạp" (*D-6: Say No to Slow!*)
- Sakurai nhận định có nhiều gu chơi game khác nhau, nhưng có **một cái bẫy chung khiến không ai yêu nổi tựa game của bạn**: đó là **làm game bị chậm** — bao gồm cả nhân vật di chuyển quá ì ạch lẫn những khoảng thời gian chết kéo dài khiến người chơi không thực sự được điều khiển trò chơi.

---

## 🔗 Liên kết liên quan
- [[10-Atoms/13-Foundational-Sciences/Physics-HCI/human-information-processing-thresholds|Human Information Processing Thresholds]]
- [[10-Atoms/11-Game-Concepts/06-Balancing-Math/frame-data-and-animation-priority|Frame Data & Animation Priority]]
- [[10-Atoms/11-Game-Concepts/02-Game-Feel/real-time-interactivity-loop|Real-Time Interactivity Loop]]
