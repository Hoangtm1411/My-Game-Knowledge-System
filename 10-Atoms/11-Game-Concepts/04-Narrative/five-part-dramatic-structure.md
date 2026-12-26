---
title: "Five-Part Dramatic Structure"
aliases:
  - Cấu trúc Kịch Năm Phần
type: concept
section: 10-Atoms
pillar: "04"
status: scaffold
reviewed: false
tags: [game-design, narrative]
sources:
  - "Robert McKee – Story: Substance, Structure, Style, and the Principles of Screenwriting (1997)"
  - "Ian Schreiber – Game Design Concepts, Levels 9–10 (2009)"
  - "Jesse Schell – The Art of Game Design, 3rd ed. (2020)"
created: 2026-11-29
updated: 2026-12-27
---

# Five-Part Dramatic Structure

↑ [[10-Atoms/11-Game-Concepts/04-Narrative/{index}|Narrative Architecture]]

> [!abstract] Tóm tắt cốt lõi
> Năm phần: **sự cố khởi đầu → phức tạp leo thang → khủng hoảng → cao trào → hồi kết**. Sự cố khởi đầu phá thế cân bằng và đặt ra một câu hỏi lớn. Bốn phần còn lại là hành trình trả lời câu hỏi đó.

---

## Năm phần và việc của từng phần

| Phần | Việc phải làm | Câu hỏi kiểm tra |
| :--- | :--- | :--- |
| **1. Sự cố khởi đầu** (*inciting incident*) | Phá cân bằng, sinh ra khát vọng, gợi trước cảnh đối đầu cuối cùng | Nó có diễn ra trước mắt khán giả không? |
| **2. Phức tạp leo thang** (*progressive complications*) | Trở ngại lớn dần, không quay lại được | Đoạn giữa có đòi nhiều hơn đoạn đầu không? |
| **3. Khủng hoảng** (*crisis*) | Một **quyết định** giữa hai điều khó | Cả hai lựa chọn có cái giá thật không? |
| **4. Cao trào** (*climax*) | Hành động theo quyết định đó, lật giá trị tuyệt đối | Kết có vừa tất yếu vừa không đoán được không? |
| **5. Hồi kết** (*resolution*) | Đóng các tuyến phụ, cho thấy hệ quả | Người xem có thời gian để thở không? |

```mermaid
flowchart LR
    A["Sự cố khởi đầu"] --> B["Leo thang 1"] --> C["Leo thang 2"] --> D["Khủng hoảng: chọn"] --> E["Cao trào: làm"] --> F["Hồi kết"]
    A -. "đặt câu hỏi" .-> E
```

## Vài mốc thực dụng
- **Sự cố khởi đầu nằm trong khoảng 25% đầu.** Sớm nhất có thể, nhưng khi khán giả đã đủ hiểu để thấy nó quan trọng.
- **Tác phẩm dài cần ít nhất ba hồi.** Hồi giữa dài nhất nên dễ võng. Cách chữa là thêm tuyến phụ hoặc một cao trào giữa chừng.
- **Hai cao trào cuối nên trái dấu:** áp chót thắng thì cuối thua, và ngược lại.
- **Khủng hoảng cần khoảng lặng.** Quyết định khó hơn hành động, hãy cho nó một nhịp dừng.
- **Thiết kế ngược từ cao trào.** Cảnh nào bỏ đi mà cao trào không đổi thì bỏ.

Đây là các mốc để soát, không phải công thức.

## Ứng dụng trong game
- **Sự cố khởi đầu nên chơi được.** Màn mở đầu cho người chơi có thứ để mất thì cú phá cân bằng mới đau.
- **Khủng hoảng là chỗ hợp nhất với lựa chọn của người chơi:** đủ thông tin, hai cái giá thật, không có đáp án đúng.
- **Thế giới mở làm mất nhịp giữa.** Người chơi bỏ mạch chính đi làm việc khác, nên cảnh báo "khẩn cấp" thành trò cười. Đặt điểm thắt cho mạch chính, để phần tự do ở giữa các điểm đó.
- **Hồi kết hay bị cắt vì hết ngân sách.** Một vòng đi lại thế giới đã đổi thay sau trận cuối rẻ hơn phim cắt cảnh và đọng lại lâu.

## Bẫy thường gặp
- Dồn cả lịch sử thế giới vào mười phút đầu.
- Dùng năm phần như khuôn đổ bê tông. Có truyện hay đi ngược nó, nhưng nên nắm khung cổ điển trước khi phá.

---

## Đối chiếu trường phái & Nguồn gốc

| Tác giả / Nguồn | Trọng tâm / Định nghĩa riêng | Tọa độ |
| :--- | :--- | :--- |
| **Robert McKee** · *Story* | Nguồn của khung năm phần dùng ở đây; khủng hoảng tách riêng khỏi cao trào. | [[20-Sources/Books-and-Courses/robert-mckee-story\|McKee]] *(Ch. 8, tr. 181–207; Ch. 9, tr. 217–230; Ch. 13, tr. 303–314)* |
| **Ian Schreiber** · *Game Design Concepts* | Đặt khung McKee cạnh ba hồi của Aristotle, hành trình anh hùng của Campbell và tam giác Freytag. | [[20-Sources/Books-and-Courses/module-4-narrative-and-nonlinear-storytelling\|Module 4]] *(Level 9–10)* |
| **Jesse Schell** · *The Art of Game Design* | Hành trình anh hùng là lăng kính để soát, không phải công thức để điền. | [[20-Sources/Books-and-Courses/jesse-schell-the-art-of-game-design\|Schell]] *(Ch. 17, PDF tr. 543–546)* |

- **Điểm hội tụ:** mọi khung đều có phá cân bằng, leo thang, đỉnh và hạ. Cả ba cùng khuyên không dùng máy móc.
- **Điểm va chạm (Tension):** McKee cần **một** thứ tự sự kiện do tác giả giữ. Game rẽ nhánh hoặc thế giới mở không bảo đảm được thứ tự đó, xem [[10-Atoms/11-Game-Concepts/04-Narrative/nonlinear-narrative-structures|Nonlinear Narrative Structures]].
- **Góc nhìn áp dụng của tôi:** _(liên kết sang `50-Synthesis-and-My-Lenses/` khi đã chốt)_

---

## 🔗 Liên kết liên quan
- [[10-Atoms/11-Game-Concepts/04-Narrative/progressive-complications-and-turning-points|Progressive Complications]]
- [[10-Atoms/11-Game-Concepts/04-Narrative/character-vs-characterization-under-pressure|Character vs. Characterization]]
- [[10-Atoms/11-Game-Concepts/05-Level-Spatial/four-step-level-design-kishotenketsu|Kishōtenketsu Level Design]]
- [[10-Atoms/11-Game-Concepts/05-Level-Spatial/interest-curves-and-scene-pacing|Interest Curves & Scene Pacing]]
