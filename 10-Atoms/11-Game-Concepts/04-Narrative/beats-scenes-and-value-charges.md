---
title: "Beats, Scenes & Value Charges"
aliases:
  - Dramatic Value Charges & Scene Beats
  - Nhịp, Cảnh và Điện tích Giá trị
type: concept
section: 10-Atoms
pillar: "04"
status: scaffold
reviewed: false
tags: [game-design, narrative]
sources:
  - "Robert McKee – Story: Substance, Structure, Style, and the Principles of Screenwriting (1997)"
  - "Michael Sellers – Advanced Game Design (2018)"
created: 2026-11-29
updated: 2026-12-27
---

# Beats, Scenes & Value Charges

↑ [[10-Atoms/11-Game-Concepts/04-Narrative/{index}|Narrative Architecture]]

> [!abstract] Tóm tắt cốt lõi
> Một cảnh chỉ đáng tồn tại khi nó **làm đổi một giá trị**: từ an toàn sang nguy hiểm, từ tin sang ngờ. Giá trị có hai cực, như điện tích dương và âm. Ghi điện tích đầu cảnh và cuối cảnh, nếu giống nhau thì cảnh đó chưa kể gì cả.

---

## Thang bậc của thay đổi

| Bậc | Là gì | Thay đổi lớn cỡ nào |
| :--- | :--- | :--- |
| **Beat** | Một cặp hành động và phản ứng | Đổi hành vi |
| **Cảnh** (*scene*) | Xung đột trong một thời gian và không gian gần như liền mạch | Lật một giá trị, mức nhỏ |
| **Chuỗi cảnh** (*sequence*) | Hai tới năm cảnh, cảnh cuối mạnh nhất | Mức vừa |
| **Hồi** (*act*) | Nhiều chuỗi, kết bằng một cú đảo lớn | Mức lớn |
| **Truyện** | Các hồi dẫn tới cao trào cuối | Tuyệt đối, không quay lại được |

Các bậc khác nhau ở **độ lớn của thay đổi**, không ở độ dài. Một cảnh ngắn có thể là cao trào của cả truyện.

```mermaid
flowchart LR
    A["Mở cảnh: tin tưởng (+)"] --> B["Beat 1: hỏi dò / né"]
    B --> C["Beat 2: ép / nói dối"]
    C --> D["Bước ngoặt: lộ bằng chứng"]
    D --> E["Đóng cảnh: phản bội (−)"]
```

## Mổ một cảnh theo năm bước
1. **Xung đột:** ai đang lái cảnh, họ muốn gì, ai hoặc cái gì cản?
2. **Giá trị mở cảnh:** đang ở cực nào?
3. **Chia beat:** gọi tên từng cặp hành động và phản ứng theo **ẩn ý**, không theo câu thoại. Hành vi đổi thì sang beat mới.
4. **Giá trị đóng cảnh:** so với lúc mở.
5. **Tìm bước ngoặt:** beat nào làm giá trị lật? Nó tới quá sớm hay quá muộn?

## Ứng dụng trong game
- **Phim cắt cảnh và hội thoại:** ghi hai cột "giá trị đầu, giá trị cuối" vào bảng cảnh. Dòng nào không đổi thường chỉ để truyền tin, có thể cắt và đưa tin đó vào môi trường hoặc lời thoại lúc đi đường.
- **Trận đánh cũng là cảnh.** Vào phòng với lợi thế rồi mất lợi thế là một lần lật giá trị do người chơi tự tạo ra.
- **Nhiệm vụ phụ:** nếu trước và sau nhiệm vụ không có gì trong thế giới đổi khác, người chơi sẽ thấy mình đi giao hàng.

## Bẫy thường gặp
- Cảnh chỉ để giải thích thế giới. Người chơi bấm bỏ qua vì không có gì đang bị đe dọa.
- Nhân vật nói thẳng ra điều mình nghĩ. Mất ẩn ý là mất chỗ cho người xem tự đọc.
- Lật giá trị liên tục cùng một kiểu. Lặp lại thì cảm xúc yếu dần, xem [[10-Atoms/11-Game-Concepts/04-Narrative/progressive-complications-and-turning-points|Progressive Complications]].

---

## Đối chiếu trường phái & Nguồn gốc

| Tác giả / Nguồn | Trọng tâm / Định nghĩa riêng | Tọa độ |
| :--- | :--- | :--- |
| **Robert McKee** · *Story* | Giá trị là đơn vị đo của truyện; phân tích cảnh năm bước. | [[20-Sources/Books-and-Courses/robert-mckee-story\|McKee]] *(Ch. 2, tr. 33–42; Ch. 11, tr. 252–287)* |
| **Michael Sellers** · *Advanced Game Design* | Trải nghiệm chơi là các vòng lặp xếp chồng theo thời lượng, từ vài giây tới cả buổi, căng rồi nghỉ như sóng. | [[20-Sources/Books-and-Courses/michael-sellers-advanced-game-design\|Sellers]] *(tr. 155–158)* |

- **Điểm hội tụ:** cả hai xếp trải nghiệm thành các bậc lồng nhau, bậc nhỏ nuôi bậc lớn.
- **Điểm va chạm (Tension):** bậc của McKee **tiến một chiều** và không lặp lại. Vòng lặp của Sellers phải lặp lại được nhiều lần mà vẫn hay.
- **Góc nhìn áp dụng của tôi:** _(liên kết sang `50-Synthesis-and-My-Lenses/` khi đã chốt)_

---

## 🧬 Gốc khoa học

- **Narratology & Dramaturgy:** Nhịp hành động – phản ứng và sự chuyển dịch giá trị trong một cảnh (kịch học, Robert McKee). Xem cả ngành tại [[10-Atoms/13-Foundational-Sciences/Narratology/{index}|Narratology & Dramaturgy MOC]].

---

## 🔗 Liên kết liên quan
- [[10-Atoms/11-Game-Concepts/04-Narrative/the-expectation-reality-gap|The Expectation–Reality Gap]]
- [[10-Atoms/11-Game-Concepts/04-Narrative/five-part-dramatic-structure|Five-Part Dramatic Structure]]
- [[10-Atoms/11-Game-Concepts/05-Level-Spatial/interest-curves-and-scene-pacing|Interest Curves & Scene Pacing]]
