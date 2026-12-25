---
title: "System Dynamics & Parts"
aliases:
  - Tư duy Hệ thống
  - Bộ phận, Vòng lặp, Tổng thể
type: concept
section: 10-Atoms
pillar: "01"
status: scaffold
reviewed: false
tags: [game-design, systems, economy]
sources:
  - "Michael Sellers – Advanced Game Design (2018)"
  - "Steve Swink – Game Feel (2009)"
created: 2026-11-29
updated: 2026-12-25
---

# System Dynamics & Parts

↑ [[10-Atoms/11-Game-Concepts/01-Systems-Economy/{index}|Systems Thinking & Economy]]

> [!abstract] Tóm tắt cốt lõi
> Một **hệ thống** là tập hợp các bộ phận tác động lẫn nhau thành vòng, đủ bền để có tính chất mà không bộ phận nào có riêng. Muốn hiểu hay sửa một hệ thống trong game thì phải nhìn được cả ba tầng: **bộ phận** (*parts*), **vòng lặp** (*loops*) và **tổng thể** (*whole*).

---

## Ba tầng của một hệ thống

| Tầng | Là gì | Trong game | Designer sửa được trực tiếp? |
| :--- | :--- | :--- | :---: |
| **Bộ phận** | Có trạng thái, ranh giới và hành vi riêng | Quân lính, lá bài, mỏ vàng cùng các chỉ số của nó | Có |
| **Vòng lặp** | Bộ phận này đổi trạng thái bộ phận kia, rồi tác động quay lại | Thu vàng, xây nhà, thu nhiều vàng hơn | Có, qua bộ phận |
| **Tổng thể** | Trải nghiệm hình thành khi có người chơi | "Ván này căng thẳng từ đầu tới cuối" | Không |

Điều quan trọng nhất nằm ở cột cuối: trải nghiệm chỉ sửa được **gián tiếp**, bằng cách chỉnh bộ phận và mối nối bên dưới.

### Một bộ phận tốt trông thế nào
- **Trạng thái** quy được về cặp tên và giá trị, ví dụ `máu = 40`. Nếu chưa viết được thành bảng tính thì thiết kế chưa đủ cụ thể.
- **Hành vi cục bộ:** bộ phận chỉ tác động tới thứ cùng tầng với nó. Nó phát ra thay đổi, còn phản ứng ra sao do bộ phận nhận quyết định.
- **Vừa tác động vừa bị tác động.** Bộ phận chỉ nhận hoặc chỉ phát là một ngõ cụt, không góp vào vòng nào.

## Ba mức phức tạp
- **Tập hợp rời** (*simple collection*): các phần nằm cạnh nhau, không ảnh hưởng nhau.
- **Rắc rối** (*complicated*): các bước nối tiếp nhau một chiều như dây chuyền. Đoán trước được, nhưng nội dung dùng một lần là hết, như chuỗi màn chơi tuyến tính.
- **Phức hợp** (*complex*): có vòng tác động ngược, nên kết quả khó suy ra từ từng phần. Đây là nơi [[10-Atoms/11-Game-Concepts/01-Systems-Economy/state-space-and-emergence|hành vi nổi lên]].

## Ứng dụng
- **Chẩn đoán từ trên xuống, sửa từ dưới lên.** Người chơi nói "chán", hãy tìm vòng lặp nào đang đứng, rồi tìm bộ phận nào làm nó đứng.
- **Kẹt ở một tầng thì đổi tầng.** Không nghĩ ra vòng lặp mới thì thử thêm một bộ phận, hoặc viết lại trải nghiệm mong muốn.
- **Bỏ hệ thống không phục vụ tổng thể,** dù bản thân nó thú vị.

## Bẫy thường gặp
- Thêm bộ phận mới để chữa một vòng lặp hỏng. Hệ thống rối hơn mà vòng vẫn hỏng.
- Nhầm *complicated* với *complex*: nhiều luật và nhiều bước không tự tạo ra chiều sâu.

---

## Đối chiếu trường phái & Nguồn gốc

| Tác giả / Nguồn | Trọng tâm / Định nghĩa riêng | Tọa độ |
| :--- | :--- | :--- |
| **Michael Sellers** · *Advanced Game Design* | Bộ phận, vòng lặp, tổng thể; phân biệt simple, complicated, complex; thiết kế bộ phận với hành vi cục bộ. | [[20-Sources/Books-and-Courses/michael-sellers-advanced-game-design\|Sellers]] *(tr. 49–60, 96–112, 267–286)* |
| **Steve Swink** · *Game Feel* | Cùng cách nhìn ở quy mô nhỏ: cảm giác điều khiển đến từ quan hệ giữa các tham số, không từ giá trị tuyệt đối của từng tham số. | [[20-Sources/Books-and-Courses/steve-swink-game-feel\|Swink]] *(tr. 134, 209)* |

- **Điểm hội tụ:** cả hai coi quan hệ giữa các phần quan trọng hơn bản thân từng phần.
- **Điểm va chạm (Tension):** _(chưa có)_
- **Góc nhìn áp dụng của tôi:** _(liên kết sang `50-Synthesis-and-My-Lenses/` khi đã chốt)_

---

## 🔗 Liên kết liên quan
- [[10-Atoms/11-Game-Concepts/01-Systems-Economy/positive-and-negative-feedback-loops|Positive & Negative Feedback Loops]]
- [[10-Atoms/11-Game-Concepts/01-Systems-Economy/system-archetypes-in-games|System Archetypes in Games]]
- [[10-Atoms/11-Game-Concepts/01-Systems-Economy/system-engines-economies-ecologies|Engines, Economies & Ecologies]]
- [[10-Atoms/13-Foundational-Sciences/Cybernetics-Systems/stocks-flows-and-buffer-thresholds|Stocks, Flows & Buffer Thresholds]]
