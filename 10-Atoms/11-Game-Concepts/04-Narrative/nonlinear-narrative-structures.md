---
title: "Nonlinear Narrative Structures"
aliases:
  - Kể chuyện Phi tuyến
  - Cấu trúc Rẽ nhánh
  - Fabula và Syuzhet
type: concept
section: 10-Atoms
pillar: "04"
status: scaffold
reviewed: false
tags: [game-design, narrative, nonlinear, branching]
sources:
  - "Ian Schreiber – Game Design Concepts, Levels 9–10 (2009)"
  - "Jesse Schell – The Art of Game Design, 3rd ed. (2020)"
  - "Fractal Philosophy – Stories That Can't Be Told Linearly (YouTube)"
  - "Runan Gaming – Narrative Là Gì? 7 Cách Game Kể Chuyện (YouTube, 2026)"
created: 2026-12-27
updated: 2026-12-27
---

# Nonlinear Narrative Structures

↑ [[10-Atoms/11-Game-Concepts/04-Narrative/{index}|Narrative Architecture]]

> [!abstract] Tóm tắt cốt lõi
> Kể chuyện phi tuyến là để **thứ tự hoặc nội dung** của câu chuyện phụ thuộc vào người chơi. Vấn đề trung tâm luôn là một: mỗi chút tự do đều phải trả bằng công viết. Các cấu trúc dưới đây là những cách trả giá khác nhau.

---

## Bảng cấu trúc

| Cấu trúc | Người chơi quyết định | Công viết tăng | Hợp với |
| :--- | :--- | :--- | :--- |
| **Rẽ nhánh** | Chuyện gì xảy ra | Theo cấp số nhân | Truyện ngắn, ít điểm chọn |
| **Rẽ rồi gộp** (*foldback*) | Sắc thái, chi tiết | Vừa phải | RPG và phiêu lưu có ngân sách |
| **Lặp vòng** | Nhìn lại cùng sự kiện từ góc khác | Vừa phải | Roguelite, truyện du hành thời gian |
| **Mảnh ghép** | Thứ tự **khám phá** | Gần như tuyến tính | Trinh thám, thế giới nhiều bí ẩn |
| **Tổ hợp** | Thứ tự các khối sự kiện | Ít, nhưng phải viết chung chung | Game chơi lại nhiều lần, bàn chơi nhập vai |
| **Tự sinh** | Mọi thứ, qua hệ thống | Chuyển sang công làm hệ thống | Mô phỏng, chiến thuật |

## Vì sao rẽ nhánh thuần túy không trụ được
Mười lựa chọn hai ngả, cách nhau mười trang, cho $2^{10} = 1024$ cái kết và hơn 20.000 trang phải viết, trong khi mỗi lượt đọc chỉ 110 trang. Vì vậy gần như game nào cũng **tỉa**:
- **Lựa chọn giả:** hai câu trả lời, cùng một kết quả. Không vô ích, vì nó cho người chơi chỉnh **giọng** của câu chuyện và nhận thấy mình được hỏi.
- **Ngõ cụt:** chọn sai thì truyện kết thúc sớm.
- **Điểm thắt:** mọi nhánh gặp lại ở vài mốc cố định.

## Tách chuyện đã xảy ra khỏi thứ tự được kể
Lý thuyết tự sự gọi chuỗi sự kiện thật là **fabula**, thứ tự người xem nhận được là **syuzhet**. Game có lợi thế hiếm: tác giả viết sẵn fabula, người chơi tự tạo syuzhet khi đi khám phá. Người chơi đi lối nào thì quá khứ vẫn nguyên, nên câu chuyện **không vỡ**.

Từ đó có một công cụ mạnh: khóa cửa bằng **hiểu biết**. Người chơi chỉ qua được khi đã suy ra một điều, nên tác giả biết chắc họ đã hiểu trước khi tung tiết lộ tiếp theo.

## Chọn cấu trúc: ba câu hỏi
1. Điều quý nhất là người chơi được **đổi kết quả**, hay được **tự hiểu ra**?
2. Bao nhiêu phần trăm nội dung một người chơi bình thường sẽ không bao giờ thấy? Đội có chấp nhận con số đó không?
3. Người chơi nhớ được bao nhiêu? Chuyện nhảy thời gian đặt gánh nặng lên trí nhớ của họ.

## Bẫy thường gặp
- Hứa hẹn lựa chọn lớn rồi dồn về một kết. *Mass Effect 3* bị phản đối mạnh tới mức phải làm thêm bản kết mở rộng.
- Mảnh ghép quá kín: có người chơi hết game mà không biết chuyện gì đã xảy ra.
- Lặp vòng mà lần hai không có gì mới.

---

## Đối chiếu trường phái & Nguồn gốc

| Tác giả / Nguồn | Trọng tâm / Định nghĩa riêng | Tọa độ |
| :--- | :--- | :--- |
| **Ian Schreiber** · *Game Design Concepts* | Năm cấu trúc: tuyến tính, rẽ nhánh, nhánh gộp, đa tuyến, tự sinh. | [[20-Sources/Books-and-Courses/module-4-narrative-and-nonlinear-storytelling\|Module 4]] *(Level 10)* |
| **Jesse Schell** · *The Art of Game Design* | Hai mô hình thực dụng: chuỗi ngọc và cỗ máy kể chuyện; năm lý do cây rẽ nhánh hay hỏng. | [[20-Sources/Books-and-Courses/jesse-schell-the-art-of-game-design\|Schell]] *(Ch. 17, PDF tr. 525–533)* |
| **Fractal Philosophy** · *Stories That Can't Be Told Linearly* | Năm kiểu: rẽ nhánh, lặp vòng, siêu tự sự, siêu tự sự lồng nhau, tổ hợp. *Slay the Princess* dùng cả năm. | [[20-Sources/Video-Essays-and-Talks/small-creators-game-design-essays\|Tản mạn]] · [`2:03`](https://www.youtube.com/watch?v=N8QkFFe4zMA&t=123s) [`21:35`](https://www.youtube.com/watch?v=N8QkFFe4zMA&t=1295s) [`24:13`](https://www.youtube.com/watch?v=N8QkFFe4zMA&t=1453s) [`35:45`](https://www.youtube.com/watch?v=N8QkFFe4zMA&t=2145s) [`39:16`](https://www.youtube.com/watch?v=N8QkFFe4zMA&t=2356s) |
| **Runan Gaming** · *7 cách game kể chuyện* | Cái giá của từng cách: xáo trộn thời gian tốn trí nhớ, mảnh ghép dễ bị bỏ lỡ, rẽ nhánh tốn tiền. | [[20-Sources/Video-Essays-and-Talks/small-creators-game-design-essays\|Tản mạn]] · [`3:44`](https://www.youtube.com/watch?v=TQYJsiyJiO4&t=224s) [`5:36`](https://www.youtube.com/watch?v=TQYJsiyJiO4&t=336s) [`7:27`](https://www.youtube.com/watch?v=TQYJsiyJiO4&t=447s) |

- **Điểm hội tụ:** cả bốn coi bùng nổ số nhánh là giới hạn thật, và gộp nhánh là cách sống chung với nó.
- **Điểm va chạm (Tension):** Schell nghi ngờ nhiều kết cục vì chúng dễ làm người chơi thất vọng. Fractal Philosophy thấy ngay cả lựa chọn giả cũng có ích cho giọng truyện.
- **Góc nhìn áp dụng của tôi:** _(liên kết sang `50-Synthesis-and-My-Lenses/` khi đã chốt)_

---

## 🔗 Liên kết liên quan
- [[10-Atoms/11-Game-Concepts/04-Narrative/ludonarrative-dissonance-and-harmony|Ludonarrative Dissonance & Harmony]]
- [[10-Atoms/11-Game-Concepts/04-Narrative/five-part-dramatic-structure|Five-Part Dramatic Structure]]
- [[10-Atoms/11-Game-Concepts/01-Systems-Economy/state-space-and-emergence|State Space & Emergence]]
- [[10-Atoms/11-Game-Concepts/03-Player-Psychology/replayability|Replayability]]
