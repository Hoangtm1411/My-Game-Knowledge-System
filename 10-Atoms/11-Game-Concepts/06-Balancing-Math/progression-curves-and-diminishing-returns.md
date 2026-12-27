---
title: "Progression Curves"
aliases:
  - Đường cong tiến trình
  - Diminishing Returns
  - Lợi ích giảm dần
type: concept
section: 10-Atoms
pillar: "06"
status: scaffold
reviewed: false
tags: [game-design, balancing, math]
sources:
  - "Design Doc – What Makes a Good Level Up System? (YouTube, 2020)"
  - "Design Doc – What Makes a Good New Game Plus? (YouTube, 2020)"
  - "Game Maker's Toolkit – Roguelikes, Persistency, and Progression (YouTube, 2019)"
  - "Game Maker's Toolkit – The History of Every Video Game Genre (YouTube, 2026)"
  - "Michael Sellers – Advanced Game Design (2018)"
created: 2026-11-29
updated: 2026-12-27
---

# Progression Curves

↑ [[10-Atoms/11-Game-Concepts/06-Balancing-Math/{index}|Game Balancing & Decision Math]]

> [!abstract] Tóm tắt cốt lõi
> **Đường cong tiến trình** nói mỗi bước tiến tốn bao nhiêu và cho lại bao nhiêu. Hình dạng của nó quyết định nhịp: chỗ nào lên vèo vèo, chỗ nào phải cố. **Lợi ích giảm dần** (*diminishing returns*) là khi cùng một món đầu tư cho lại ít hơn lần trước, dùng để người chơi tự thấy nên đổi hướng. Chọn đường cong vì **cảm giác chơi**, không phải vì công thức đẹp.

---

## Bốn dạng cơ bản

| Dạng | Công thức mẫu | Cảm giác | Hay dùng cho |
| :--- | :--- | :--- | :--- |
| **Tuyến tính** | `100 × n` | Đều đặn, rồi nhạt dần vì mỗi bước chiếm tỉ lệ nhỏ hơn | Thứ nhỏ, đếm được |
| **Đa thức** | `20 × n²` | Dốc lên từ từ | Kinh nghiệm lên cấp vừa phải |
| **Hàm mũ** | `100 × 1,2^(n−1)` | Bước kế luôn trông vừa sức, bước xa như núi | Game dài, game tăng số |
| **Chữ S** (*logistic*) | chậm, nhanh, rồi chậm | Học, bứt lên, bão hòa | Một kỹ năng hoặc một chương |

Chi phí tới cấp `n` theo ba công thức trên:

| Cấp | Tuyến tính | Đa thức | Hàm mũ |
| :---: | ---: | ---: | ---: |
| 1 | 100 | 20 | 100 |
| 5 | 500 | 500 | 207 |
| 10 | 1.000 | 2.000 | 516 |
| 20 | 2.000 | 8.000 | 3.195 |
| 30 | 3.000 | 18.000 | 19.781 |

Hàm mũ rẻ hơn đa thức từ cấp 3 tới cấp 29 rồi vượt qua. Đó là lý do nó hay "vỡ" ở cuối game mà lúc thử đầu game không ai thấy.

## Nối nhiều đường cong
Game dài hiếm khi dùng một đường. Hai cách phổ biến:
- **Từng khúc:** mỗi chương có độ dốc riêng, chỉnh khúc này không động tới khúc kia.
- **Nhiều chữ S chồng nhau:** kỹ năng này sắp bão hòa thì kỹ năng mới bắt đầu bứt lên. Người chơi tự chuyển sang trục khác mà không cần nhắc.

## Lợi ích giảm dần: đọc đúng con số
Công thức giáp hay gặp: `giảm sát thương = giáp / (giáp + 100)`.

| Giáp | Giảm sát thương | Chịu được bao nhiêu lần máu gốc |
| :---: | :---: | :---: |
| 0 | 0% | 1 |
| 100 | 50% | 2 |
| 200 | 66,7% | 3 |
| 300 | 75% | 4 |

Phần trăm *trông như* giảm dần, nhưng độ trâu tăng đều một bậc mỗi 100 giáp. Trước khi kết luận một chỉ số có lợi ích giảm dần, hãy đổi nó ra thứ người chơi thật sự cảm thấy: số đòn chịu được, số giây sống thêm.

## Đường cong khó ngược
Nâng cấp vĩnh viễn trong roguelite làm game khó nhất ở đầu và dễ dần. Ba cách sửa:
- **Mở theo chiều ngang:** thêm lựa chọn, không thêm sức mạnh.
- **Bắt chứng minh kỹ năng:** *Rogue Legacy* thu hết tiền thừa trước mỗi lượt, nên muốn món đắt phải sống lâu trong một lượt.
- **Kéo độ khó đi cùng:** mỗi bậc sức mạnh mở ra thử thách mới.

## Câu hỏi kiểm tra
- Vẽ sức mạnh người chơi và độ khó lên **cùng một biểu đồ**. Khoảng cách giữa hai đường có đổi không?
- Tính bằng **phút chơi** thay vì điểm: cấp 20 mất bao nhiêu phút?
- Người chơi giỏi lên, hay chỉ con số lớn lên?

---

## Đối chiếu trường phái & Nguồn gốc

| Tác giả / Nguồn | Trọng tâm / Định nghĩa riêng | Tọa độ |
|---|---|---|
| **Design Doc** · *What Makes a Good Level Up System?* | Tiến trình nội tại (giỏi lên thật) vs ngoại tại (mục tiêu do game đặt ra). Level up đảm bảo cảm giác tiến lên cho mọi người chơi. | [[20-Sources/Video-Essays-and-Talks/design-doc-video-series\|Design Doc]] · [`3:16`](https://www.youtube.com/watch?v=Ae_zvm0-CQU&t=196s) |
| **Design Doc** · *What Makes a Good Level Up System?* | Bậc thiết kế: tăng chỉ số tự động → phân bổ điểm → cây kỹ năng mở khả năng mới. | [[20-Sources/Video-Essays-and-Talks/design-doc-video-series\|Design Doc]] · [`12:42`](https://www.youtube.com/watch?v=Ae_zvm0-CQU&t=762s) |
| **Design Doc** · *What Makes a Good New Game Plus?* | Skill Ramp: cây kỹ năng dài hơn một lượt chơi, tiến trình kéo dài qua nhiều vòng NG+. | [[20-Sources/Video-Essays-and-Talks/design-doc-video-series\|Design Doc]] · [`11:34`](https://www.youtube.com/watch?v=YK7AuOjX0WE&t=694s) |
| **GMTK** · *Roguelikes, Persistency, and Progression* | Nâng cấp vĩnh viễn tạo **đường cong khó ngược**: khó nhất lúc đầu, dễ dần về sau. Người chơi không biết mình giỏi lên hay game dễ đi. Có thể mở khóa **theo chiều ngang**, tức thêm lựa chọn thay vì thêm sức mạnh. | [[20-Sources/Video-Essays-and-Talks/game-makers-toolkit-video-series\|GMTK]] · [`2:16`](https://www.youtube.com/watch?v=G9FB5R4wVno&t=136s) [`3:22`](https://www.youtube.com/watch?v=G9FB5R4wVno&t=202s) [`4:23`](https://www.youtube.com/watch?v=G9FB5R4wVno&t=263s) |
| **GMTK** · *The History of Every Video Game Genre* | *Diablo* chứng minh nhỏ giọt sức mạnh rất cuốn, và bài học đó lan khỏi game nhập vai. | [[20-Sources/Video-Essays-and-Talks/game-makers-toolkit-video-series\|GMTK]] · [`1:28:10`](https://www.youtube.com/watch?v=Dbgdi7BzMR0&t=5290s) |
| **Michael Sellers** · *Advanced Game Design* | Các dạng đường cong và lúc dùng: tuyến tính, đa thức, hàm mũ, logistic, từng khúc. Chọn vì lối chơi, không vì toán. Nhiều tài nguyên lõi cho phép người chơi đổi trục. | [[20-Sources/Books-and-Courses/michael-sellers-advanced-game-design\|Sellers]] *(tr. 320–331, 338–341)* |
| **GMTK** · *Roguelikes, Persistency, and Progression* | *Rogue Legacy* bắt nộp hết tiền chưa tiêu trước khi vào lượt mới, nên phải kiếm đủ trong một lượt. | [[20-Sources/Video-Essays-and-Talks/game-makers-toolkit-video-series\|GMTK]] · [`9:12`](https://www.youtube.com/watch?v=G9FB5R4wVno&t=552s) |

- **Điểm hội tụ:** các nguồn coi mở **khả năng mới** đáng giá hơn cộng con số, và chọn đường cong theo nhịp chơi.
- **Điểm va chạm (Tension):** Design Doc thấy cấp độ là lời bảo đảm rằng ai cũng tiến lên. GMTK lo chính lời bảo đảm đó che mất câu hỏi người chơi có giỏi lên không. Cách bày các lựa chọn nâng cấp ở [[10-Atoms/11-Game-Concepts/06-Balancing-Math/skill-tree-design|Skill Tree Design]].
- **Góc nhìn áp dụng của tôi:** _(liên kết sang `50-Synthesis-and-My-Lenses/` khi đã chốt)_

---

## 🔗 Liên kết liên quan
- [[10-Atoms/11-Game-Concepts/06-Balancing-Math/skill-tree-design|Skill Tree Design]]
- [[10-Atoms/11-Game-Concepts/01-Systems-Economy/positive-and-negative-feedback-loops|Positive & Negative Feedback Loops]]
- [[10-Atoms/11-Game-Concepts/01-Systems-Economy/virtual-faucets-drains-and-inflation|Virtual Faucets, Drains & Inflation]]
- [[10-Atoms/11-Game-Concepts/03-Player-Psychology/flow-channel-and-anxiety-boredom-balance|Flow Channel]]
