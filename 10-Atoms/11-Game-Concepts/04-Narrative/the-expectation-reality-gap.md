---
title: "The Expectation–Reality Gap"
aliases:
  - The Narrative Gap & Turning Points
  - Khoảng cách Kỳ vọng – Thực tế
type: concept
section: 10-Atoms
pillar: "04"
status: scaffold
reviewed: false
tags: [game-design, narrative]
sources:
  - "Robert McKee – Story: Substance, Structure, Style, and the Principles of Screenwriting (1997)"
  - "Fractal Philosophy – Stories That Can't Be Told Linearly (YouTube)"
  - 'GenIsTalking – A Better Definition of "Fair" (YouTube, 2026)'
created: 2026-11-29
updated: 2026-12-27
---

# The Expectation–Reality Gap

↑ [[10-Atoms/11-Game-Concepts/04-Narrative/{index}|Narrative Architecture]]

> [!abstract] Tóm tắt cốt lõi
> Nhân vật hành động vì tin rằng thế giới sẽ đáp lại theo một cách. Thế giới đáp lại **khác đi hoặc mạnh hơn**. Khoảng hở giữa hai điều đó là chỗ truyện sinh ra năng lượng: nó buộc nhân vật phải hành động lần nữa, khó hơn và rủi ro hơn.

---

## Cơ chế

```mermaid
flowchart LR
    A["Khát vọng"] --> B["Hành động ít tốn sức nhất"]
    B --> C{"Thế giới đáp lại"}
    C -->|"Đúng kỳ vọng"| D["Không có gì để kể"]
    C -->|"Khác kỳ vọng"| E["Khoảng cách mở ra"]
    E --> F["Hành động khó hơn, rủi ro hơn"]
    F --> C
```

- **Ai cũng chọn cách tiết kiệm sức trước.** Nhân vật chỉ dốc sức khi cách dễ đã hỏng.
- **Trong đời, đa số việc xảy ra đúng như ta nghĩ.** Truyện chỉ giữ lại những lúc không đúng.
- **Thước đo là rủi ro.** Hỏi: *nhân vật sẽ mất gì nếu không đạt được?* Không trả lời được thì khát vọng chưa đủ nặng.
- **Khoảng cách phải kèm sự hiểu ra.** Bất ngờ tốt khiến người xem nhìn lại phần trước và thấy nó vốn đã ở đó. Bất ngờ rẻ tiền chỉ làm giật mình.

## Ai biết nhiều hơn ai

| Người xem biết | Tên | Cảm giác |
| :--- | :--- | :--- |
| Ít hơn nhân vật | Bí ẩn (*mystery*) | Tò mò |
| Ngang nhân vật | Hồi hộp (*suspense*) | Tò mò và lo lắng |
| Nhiều hơn nhân vật | Châm biếm kịch (*dramatic irony*) | Lo sợ, thương |

## Ứng dụng trong game
- **Game có hai khoảng cách:** của nhân vật và của **người chơi**. Khi hai khoảng cách mở cùng lúc, cú ngoặt đánh trúng cả hai.
- **Luật chơi là nguồn kỳ vọng mạnh nhất.** Người chơi đã học một quy luật hàng chục lần thì việc quy luật đó đổi nghĩa có sức nặng hơn mọi câu thoại.
- **Người chơi phải tự bấm nút.** Trong *Prey*, câu chuyện chỉ đi tiếp khi người chơi tự nghĩ ra việc đập cửa kính, và chính tay họ mở ra khoảng cách.
- **Bất ngờ khác với tùy tiện:** đổi quy luật thì được, phản bội quy luật mà không báo gì thì người chơi thấy bị ăn gian. Xem [[10-Atoms/11-Game-Concepts/06-Balancing-Math/perceived-fairness|Perceived Fairness]].

## Bẫy thường gặp
- Giấu thông tin mà nhân vật chính đã biết, chỉ để tạo bất ngờ.
- Dùng trùng hợp ngẫu nhiên để gỡ nút ở cuối. Trùng hợp chỉ dùng được ở đầu truyện, khi nó còn thời gian tích thêm nghĩa.
- Cú lật trong phim cắt cảnh khiến nhân vật yếu hơn hẳn lúc người chơi điều khiển.

---

## Đối chiếu trường phái & Nguồn gốc

| Tác giả / Nguồn | Trọng tâm / Định nghĩa riêng | Tọa độ |
| :--- | :--- | :--- |
| **Robert McKee** · *Story* | Khoảng cách là chất liệu của truyện; khát vọng đo bằng rủi ro; ba quan hệ hiểu biết. | [[20-Sources/Books-and-Courses/robert-mckee-story\|McKee]] *(Ch. 7, tr. 143–152, 177–180; Ch. 16, tr. 349–359)* |
| **Fractal Philosophy** · *Stories That Can't Be Told Linearly* | Người xem chủ động đoán trước đã là đang chơi một trò chơi với câu chuyện. Trong game, họ còn phải tự tay bước tới. | [[20-Sources/Video-Essays-and-Talks/small-creators-game-design-essays\|Tản mạn]] · [`7:43`](https://www.youtube.com/watch?v=N8QkFFe4zMA&t=463s) [`18:03`](https://www.youtube.com/watch?v=N8QkFFe4zMA&t=1083s) |
| **GenIsTalking** · *A Better Definition of "Fair"* | Kỳ vọng còn đến từ thể loại đã chơi trước đó; càng ít bước giữa nhân và quả thì cú lệch càng dễ chấp nhận. | [[20-Sources/Video-Essays-and-Talks/small-creators-game-design-essays\|Tản mạn]] · [`0:29`](https://www.youtube.com/watch?v=ZNVC_ZRi4NI&t=29s) [`4:19`](https://www.youtube.com/watch?v=ZNVC_ZRi4NI&t=259s) |

- **Điểm hội tụ:** cả ba coi kỳ vọng của khán giả là vật liệu để thiết kế, không phải thứ có sẵn.
- **Điểm va chạm (Tension):** McKee muốn khoảng cách **rộng**. Người thiết kế luật chơi phải giữ kết quả **đoán trước được**. Cách dung hòa: để truyện gây bất ngờ, để luật giữ nhất quán.
- **Góc nhìn áp dụng của tôi:** _(liên kết sang `50-Synthesis-and-My-Lenses/` khi đã chốt)_

---

## 🧬 Gốc khoa học

- **Narratology & Dramaturgy:** Khoảng cách tự sự giữa điều nhân vật mong đợi và phản ứng thật của thế giới (tự sự học, Robert McKee). Xem cả ngành tại [[10-Atoms/13-Foundational-Sciences/Narratology/{index}|Narratology & Dramaturgy MOC]].

---

## 🔗 Liên kết liên quan
- [[10-Atoms/11-Game-Concepts/04-Narrative/progressive-complications-and-turning-points|Progressive Complications]]
- [[10-Atoms/11-Game-Concepts/04-Narrative/beats-scenes-and-value-charges|Beats, Scenes & Value Charges]]
- [[10-Atoms/11-Game-Concepts/06-Balancing-Math/yomi-and-imperfect-information-play|Yomi & Imperfect Information]]
