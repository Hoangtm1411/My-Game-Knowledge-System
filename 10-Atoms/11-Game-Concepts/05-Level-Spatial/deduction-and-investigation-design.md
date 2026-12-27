---
title: "Deduction & Investigation Design"
aliases:
  - Thiết kế suy luận và điều tra
  - Detective Games
type: concept
section: 10-Atoms
pillar: "05"
status: scaffold
reviewed: false
tags: [game-design, level-design, puzzle, detective]
sources:
  - "Game Maker's Toolkit – The 3 Types of Detective Game (YouTube, 2023)"
  - "Game Maker's Toolkit – What Makes a Good Detective Game? (YouTube, 2017)"
  - "Fractal Philosophy – Stories That Can't Be Told Linearly (YouTube)"
created: 2026-12-27
updated: 2026-12-27
---

# Deduction & Investigation Design

↑ [[10-Atoms/11-Game-Concepts/05-Level-Spatial/{index}|Level Design & Spatial Aesthetics]]

> [!abstract] Tóm tắt cốt lõi
> Bài toán của game trinh thám là **kiểm tra mà không mách nước**. Game cần biết người chơi đã hiểu, nhưng cách hỏi, các đáp án bày sẵn và lời xác nhận đều có thể lộ lời giải. Người chơi chỉ thấy mình là thám tử khi **tự đi tới kết luận**.

---

## Ba kiểu trinh thám

| Kiểu | Người chơi làm gì | Ví dụ | Khó ở đâu |
| :--- | :--- | :--- | :--- |
| **Suy luận** | Ghép manh mối, loại trừ, điền đáp án | *Return of the Obra Dinn*, *The Case of the Golden Idol* | Chống đoán mò |
| **Mâu thuẫn** | Tìm hai điều không thể cùng đúng | *Ace Attorney*, *Lucifer Within Us* | Dễ thử hết từng cặp |
| **Điều tra** | Quyết định tìm ở đâu trong không gian quá rộng | *Her Story*, *Shadows of Doubt* | Tốn nội dung, dễ lạc |

Ba kiểu này trộn được. Kiểu đầu gần với câu đố logic, kiểu cuối gần với khám phá.

## Chỗ hay bị lộ

| Lộ bởi | Vì sao | Cách chữa |
| :--- | :--- | :--- |
| **Đáp án bày sẵn** | Ba lựa chọn thì đoán cũng trúng | Tổ hợp lớn: ai, làm gì, bằng gì, chọn từ danh sách dài |
| **Câu hỏi** | "Vì sao anh ta nói dối?" đã tiết lộ anh ta nói dối | Hỏi cùng một câu cho mọi nhân vật |
| **Mảnh ghép ý nghĩ** | Game viết sẵn suy nghĩ thành thẻ | Cho gõ từ khóa, hoặc để người chơi tự ghi |
| **Lời xác nhận** | Báo đúng sai ngay từng câu | Xác nhận theo nhóm ba, hoặc không báo tới cuối |

## Đỡ người chơi mà không giải hộ
- **Câu hỏi rõ, đáp án khó.** Người chơi luôn biết mình đang tìm gì.
- **Nhiều đường tới cùng một kết luận**, để bỏ lỡ một manh mối không thành ngõ cụt.
- **Khó dần:** vài ca dễ dạy cách suy luận của riêng game này.
- **Công cụ ghi nhớ:** bảng ghim, sổ tay, lịch sử hội thoại. Trí nhớ không phải thứ đang được thử thách.
- **Xác nhận từng phần** để người đi đúng hướng còn động lực.

## Buộc tội
Để người chơi buộc tội khi họ **tự thấy đủ**, kể cả khi sai. *Paradise Killer* cho buộc tội một lần và không chấm điểm. Sai mà truyện vẫn đi tiếp thì lời buộc tội mới nặng.

## Phép thử
1. Người chưa đọc manh mối nào có đoán trúng trong mười lần thử không?
2. Người chơi có giải thích được **vì sao** mình chọn đáp án đó không?
3. Mười người thử thì họ kẹt cùng một chỗ, hay mỗi người một chỗ?

---

## Đối chiếu trường phái & Nguồn gốc

| Tác giả / Nguồn | Trọng tâm / Định nghĩa riêng | Tọa độ |
| :--- | :--- | :--- |
| **GMTK** · *The 3 Types of Detective Game* (2023) | Ba kiểu trinh thám, cách chống đoán mò, các cách hỗ trợ. | [[20-Sources/Video-Essays-and-Talks/game-makers-toolkit-video-series\|GMTK]] · [`1:42`](https://www.youtube.com/watch?v=I7q363Ic26o&t=102s) [`5:26`](https://www.youtube.com/watch?v=I7q363Ic26o&t=326s) [`7:40`](https://www.youtube.com/watch?v=I7q363Ic26o&t=460s) [`12:15`](https://www.youtube.com/watch?v=I7q363Ic26o&t=735s) [`14:14`](https://www.youtube.com/watch?v=I7q363Ic26o&t=854s) [`18:38`](https://www.youtube.com/watch?v=I7q363Ic26o&t=1118s) [`19:07`](https://www.youtube.com/watch?v=I7q363Ic26o&t=1147s) |
| **GMTK** · *What Makes a Good Detective Game?* (2017) | Kiểm tra dễ làm lộ đáp án; ba khâu suy luận, theo dấu, buộc tội. | [[20-Sources/Video-Essays-and-Talks/game-makers-toolkit-video-series\|GMTK]] · [`3:47`](https://www.youtube.com/watch?v=gwV_mA2cv_0&t=227s) [`4:31`](https://www.youtube.com/watch?v=gwV_mA2cv_0&t=271s) [`5:02`](https://www.youtube.com/watch?v=gwV_mA2cv_0&t=302s) [`7:28`](https://www.youtube.com/watch?v=gwV_mA2cv_0&t=448s) [`10:01`](https://www.youtube.com/watch?v=gwV_mA2cv_0&t=601s) [`11:14`](https://www.youtube.com/watch?v=gwV_mA2cv_0&t=674s) [`13:34`](https://www.youtube.com/watch?v=gwV_mA2cv_0&t=814s) [`15:28`](https://www.youtube.com/watch?v=gwV_mA2cv_0&t=928s) |
| **Fractal Philosophy** · *Stories That Can't Be Told Linearly* | Tiến độ khóa bằng hiểu biết nên tác giả biết người chơi đã hiểu gì. | [[20-Sources/Video-Essays-and-Talks/small-creators-game-design-essays\|Tản mạn]] · [`24:13`](https://www.youtube.com/watch?v=N8QkFFe4zMA&t=1453s) |

- **Điểm hội tụ:** hiểu biết của người chơi là tiến độ thật, game chỉ tìm cách đo nó.
- **Điểm va chạm (Tension):** chính GMTK tự sửa mình: video 2023 nói video 2017 đã **lỗi thời** vì gộp mọi game trinh thám vào một khuôn. [`0:47`](https://www.youtube.com/watch?v=I7q363Ic26o&t=47s) Khi hai bản khác nhau, dùng bản 2023.
- **Góc nhìn áp dụng của tôi:** _(liên kết sang `50-Synthesis-and-My-Lenses/` khi đã chốt)_

---

## 🔗 Liên kết liên quan
- [[10-Atoms/11-Game-Concepts/05-Level-Spatial/puzzle-design-and-lock-key-logic|Puzzle Design & Lock–Key Logic]]
- [[10-Atoms/11-Game-Concepts/03-Player-Psychology/mystery-and-curiosity-gaps|Mystery & Curiosity Gaps]]
- [[10-Atoms/11-Game-Concepts/04-Narrative/nonlinear-narrative-structures|Nonlinear Narrative Structures]]
