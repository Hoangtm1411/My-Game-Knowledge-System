---
title: "Transitive vs. Intransitive"
aliases:
  - Quan hệ bắc cầu và không bắc cầu
  - Oẳn tù tì
  - Cost Curve
type: concept
section: 10-Atoms
pillar: "06"
status: scaffold
reviewed: false
tags: [game-design, balancing, math]
sources:
  - "Design Doc – What's The Point of Elements in Games? (YouTube, 2022)"
  - "Michael Sellers – Advanced Game Design (2018)"
  - "Fractal Philosophy – Rock Paper Scissors 2 (YouTube, 2026)"
  - "Ian Schreiber – Game Design Concepts, Level 16 (2009)"
created: 2026-11-29
updated: 2026-12-27
---

# Transitive vs. Intransitive

↑ [[10-Atoms/11-Game-Concepts/06-Balancing-Math/{index}|Game Balancing & Decision Math]]

> [!abstract] Tóm tắt cốt lõi
> **Bắc cầu** (*transitive*): A hơn B, B hơn C thì A hơn C. Có thang cao thấp, nên thứ mạnh hơn phải **đắt hơn**. **Không bắc cầu** (*intransitive*): A thắng B, B thắng C, nhưng C thắng A. Không có thứ tốt nhất, nên phải **đoán đối thủ**. Hầu hết game hay dùng cả hai cùng lúc.

---

## So sánh

| | Bắc cầu | Không bắc cầu |
| :--- | :--- | :--- |
| **Hình dạng** | Cái thang | Cái vòng |
| **Ví dụ** | Kiếm cấp 1, 2, 3 | Oẳn tù tì; bộ binh, kỵ binh, cung thủ |
| **Câu hỏi cho người chơi** | "Có đáng tiền chưa?" | "Đối thủ sắp ra gì?" |
| **Cân bằng bằng** | Đường cong chi phí | Bảng đối đầu |
| **Hỏng khi** | Đồ đắt nhất luôn đúng, đồ cũ thành rác | Biết trước đối thủ thì thắng ngay, không biết thì thành tung xúc xắc |

Còn kiểu thứ ba là **khác công năng**: hồi máu so với chạy nhanh. Không xếp hạng thẳng được, giá trị tùy tình huống.

## Cân bằng cái thang: đường cong chi phí
1. Chọn một món **mốc** mà ai cũng thấy vừa giá.
2. Quy mỗi chỉ số ra điểm. Ví dụ 1 sát thương bằng 1 điểm, 1 tốc độ bằng 1,5 điểm.
3. Cộng điểm từng món, so với giá. Nhiều điểm hơn giá là hời, ít hơn là lỗ.
4. Món hời quá mức thì tăng giá hoặc thêm điểm yếu.

Chi phí không chỉ là tiền: thời gian hồi, độ khó thao tác và cơ hội bỏ lỡ cũng là giá.

## Cân bằng cái vòng: đừng tin trực giác
Trong oẳn tù tì chuẩn, mỗi thứ nên ra 1/3 số lần. Giờ cho **Búa thắng được 2 điểm** thay vì 1. Nên ra gì nhiều hơn?

| | Búa | Bao | Kéo |
| :--- | :---: | :---: | :---: |
| **Tỉ lệ nên ra, luật chuẩn** | 1/3 | 1/3 | 1/3 |
| **Tỉ lệ nên ra, Búa thắng 2 điểm** | 1/4 | **1/2** | 1/4 |

Tăng sức Búa làm **Bao** được dùng nhiều nhất, vì ai cũng sợ Búa. Trong vòng khắc chế, muốn một thứ được dùng nhiều hơn thì thường phải chỉnh thứ mà nó khắc.

## Dựng vòng khắc chế
- **Số lẻ phần tử** thì mỗi thứ mới thắng đúng nửa và thua đúng nửa số còn lại.
- **Khắc mềm** hơn khắc cứng: thắng 60–40 để kỹ năng còn chỗ, thay vì 100–0.
- **Cho thông tin:** trinh sát, dấu hiệu, lịch sử lựa chọn. Không có thông tin thì cái vòng chỉ là may rủi.
- **Cho đổi giữa chừng:** chọn sai ở đầu trận không nên là bản án cho cả trận.

## Ghép thang và vòng
Lính cấp 2 mạnh hơn lính cấp 1 (thang), nhưng thương cấp 1 vẫn cản được kỵ binh cấp 2 (vòng). Kiểm tra: phải hơn mấy cấp thì cái thang mới đè được cái vòng? Con số đó quyết định game thiên về **đầu tư** hay thiên về **đọc đối thủ**.

---

## Đối chiếu trường phái & Nguồn gốc

| Tác giả / Nguồn | Trọng tâm / Định nghĩa riêng | Tọa độ |
|---|---|---|
| **Design Doc** · *What's The Point of Elements in Games?* | Vòng khắc chế nguyên tố kiểu oẳn tù tì (Nước > Lửa > Gió > Đất > Nước): mỗi nguyên tố có chỗ tỏa sáng. | [[20-Sources/Video-Essays-and-Talks/design-doc-video-series\|Design Doc]] · [`7:47`](https://www.youtube.com/watch?v=QS9CYuUOmU4&t=467s) |
| **Design Doc** · *What's The Point of Elements in Games?* | Cặp đối lập và bậc nguyên tố (Holy/Dark đứng trên) là hai cấu trúc cân bằng khác. | [[20-Sources/Video-Essays-and-Talks/design-doc-video-series\|Design Doc]] · [`6:09`](https://www.youtube.com/watch?v=QS9CYuUOmU4&t=369s) |
| **Michael Sellers** · *Advanced Game Design* | Hai kiểu cân bằng: mọi phần thắng nửa này thua nửa kia, hoặc phần mạnh hơn đi kèm chi phí tương xứng (chuỗi tăng cấp). | [[20-Sources/Books-and-Courses/michael-sellers-advanced-game-design\|Sellers]] *(Ch. 9, tr. 311–317)* |
| **Fractal Philosophy** · *Rock Paper Scissors 2* | Vòng cân cần **số lẻ** phần tử, mỗi phần thắng nửa và thua nửa. Kiểm tra bằng câu hỏi: hai đơn vị có đủ che hết điểm yếu không? Mạng nhỏ nhất mà mọi cặp đều bị khắc có 7 phần tử. | [[20-Sources/Video-Essays-and-Talks/small-creators-game-design-essays\|Tản mạn]] · [`4:13`](https://www.youtube.com/watch?v=r2whuz6tkb0&t=253s) [`26:22`](https://www.youtube.com/watch?v=r2whuz6tkb0&t=1582s) [`28:51`](https://www.youtube.com/watch?v=r2whuz6tkb0&t=1731s) |
| **Ian Schreiber** · *Level 16* | Ba mô hình cân bằng vật phẩm: bắc cầu theo đường cong chi phí, không bắc cầu theo vòng, và khác công năng (*fruity*). | [[20-Sources/Books-and-Courses/module-5-playtesting-balance-ui-and-criticism\|Module 5]] |

- **Điểm hội tụ:** các nguồn đều tách vòng khắc chế khỏi cấu trúc có bậc cao thấp, và coi mỗi phần tử phải có chỗ thắng riêng.
- **Điểm va chạm (Tension):** Sellers dùng nhãn **ngược**: gọi vòng oẳn tù tì là *transitive* và chuỗi tăng cấp là *intransitive*. Trong toán học, quan hệ bắc cầu (*transitive*) là A hơn B, B hơn C thì A hơn C, nên vòng khắc chế phải là *intransitive*. Vault dùng theo nghĩa toán học. Về kích thước, Design Doc khen hệ nguyên tố làm phong phú lựa chọn, còn Fractal Philosophy cảnh báo mạng to hơn chỉ khó nhớ hơn chứ không sâu hơn.
- **Góc nhìn áp dụng của tôi:** _(liên kết sang `50-Synthesis-and-My-Lenses/` khi đã chốt)_

---

## 🔗 Liên kết liên quan
- [[10-Atoms/11-Game-Concepts/06-Balancing-Math/dominant-strategies-and-counterplay|Dominant Strategies & Counterplay]]
- [[10-Atoms/11-Game-Concepts/06-Balancing-Math/yomi-and-imperfect-information-play|Yomi & Imperfect Information]]
- [[10-Atoms/11-Game-Concepts/06-Balancing-Math/triangularity-and-meaningful-risk|Triangularity & Meaningful Risk]]
- [[10-Atoms/11-Game-Concepts/06-Balancing-Math/progression-curves-and-diminishing-returns|Progression Curves]]
