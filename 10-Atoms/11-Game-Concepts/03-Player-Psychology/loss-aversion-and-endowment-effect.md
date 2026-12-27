---
title: "Loss Aversion & Endowment Effect"
aliases:
  - Ác cảm mất mát
  - Hiệu ứng sở hữu
type: concept
section: 10-Atoms
pillar: "03"
status: scaffold
reviewed: false
tags: [game-design, psychology, motivation]
sources:
  - "Design Doc – How Can I Stop Item Hoarding In Games? (YouTube, 2020)"
  - "Game Maker's Toolkit – How Game Designers Protect Players From Themselves (YouTube, 2017)"
  - "Game Maker's Toolkit – Playing Past Your Mistakes (YouTube, 2018)"
  - "Wikipedia – Loss aversion; Endowment effect (đọc 2026-12)"
created: 2026-11-29
updated: 2026-12-27
---

# Loss Aversion & Endowment Effect

↑ [[10-Atoms/11-Game-Concepts/03-Player-Psychology/{index}|Player Psychology & Behavior]]

> [!abstract] Tóm tắt cốt lõi
> **Ác cảm mất mát** (*loss aversion*): mất một thứ đau hơn niềm vui khi được đúng thứ đó. **Hiệu ứng sở hữu** (*endowment effect*): vừa cầm một món là ta định giá nó cao hơn lúc chưa có. Hai lực này giải thích vì sao người chơi ôm khư khư bình máu, tải lại save sau một lỗi nhỏ, và nổi giận khi bị trừ điểm.

---

## Tính thử bằng con số
Các thí nghiệm thường thấy mất mát nặng khoảng **gấp đôi** phần được có cùng độ lớn. Thử với một lần tung đồng xu, thắng được 100 vàng, thua mất 100 vàng:

| Cách tính | Phép tính | Kết quả |
| :--- | :--- | :--- |
| **Giá trị kỳ vọng** | 0,5 × 100 − 0,5 × 100 | 0, tức công bằng |
| **Cảm nhận** | 0,5 × 100 − 0,5 × 2 × 100 | −50, tức thấy lỗ |

Muốn người chơi thấy *đáng thử*, phần thưởng phải lớn hơn hẳn phần có thể mất. Con số gấp đôi chỉ là điểm xuất phát để đem đi playtest, không phải hằng số.

## Nó hiện ra ở đâu trong game

| Hành vi | Người chơi đang sợ gì | Cách làm dịu |
| :--- | :--- | :--- |
| Để dành vật phẩm tới hết game | Dùng bây giờ, lúc cần thật lại thiếu | Nhịp phát đều, kho có trần, đồ hết hạn |
| Tải lại save sau mỗi lỗi | Lỗi này kéo theo hậu quả lâu dài | Cho mất mát **nhỏ, khó đoán và gỡ được** |
| Không dám đổi vũ khí đã nâng cấp | Công nâng cấp thành công cốc | Hoàn lại nguyên liệu khi tháo |
| Ghét một luật dù con số công bằng | Thấy thanh số đi xuống | Đổi khung: thưởng thêm thay vì trừ bớt |

## Ba cách dùng có chủ đích
1. **Đổi khung.** Bản thử của *World of Warcraft* giảm điểm kinh nghiệm khi chơi lâu, và người chơi ghét nó. Blizzard giữ gần như nguyên con số nhưng gọi phần cao là *thưởng nghỉ ngơi*, và lời phàn nàn dịu đi.
2. **Cho cơ hội giành lại.** *Bloodborne* để người chơi đánh trả ngay để lấy lại máu vừa mất. Nỗi đau thành lý do lao vào thay vì lùi ra.
3. **Biến mất mát thành luật chơi.** Trong roguelike, hết lượt là mất đồ, nên giữ lại chẳng để làm gì. Ai cũng dùng.

## Ranh giới đạo đức
Chuỗi đăng nhập, vật phẩm có hạn giờ và phần thưởng "sắp mất" cũng chạy bằng lực này. Chúng kéo người chơi quay lại vì **sợ**, không phải vì muốn. Xem phân biệt muốn và phải ở [[10-Atoms/11-Game-Concepts/03-Player-Psychology/self-determination-theory-in-games|SDT in Games]].

## Câu hỏi kiểm tra
- Thứ người chơi có thể mất đã nằm trong tay họ bao lâu? Càng lâu càng đau.
- Có thể nói cùng một luật theo hướng *được thêm* không?
- Người chơi thua xong muốn thử lại, hay muốn tải lại?

---

## Đối chiếu trường phái & Nguồn gốc

| Tác giả / Nguồn | Trọng tâm / Định nghĩa riêng | Tọa độ |
|---|---|---|
| **Design Doc** · *How Can I Stop Item Hoarding In Games?* | Vòng luẩn quẩn của hoarding: luôn có khả năng "cần hơn ở tương lai", nên không bao giờ dùng. | [[20-Sources/Video-Essays-and-Talks/design-doc-video-series\|Design Doc]] · [`3:13`](https://www.youtube.com/watch?v=HT-Z03YVBPI&t=193s) |
| **Design Doc** · *How Can I Stop Item Hoarding In Games?* | Roguelike triệt tiêu nỗi đau "không đủ khi cần" nên hành vi tích trữ tự biến mất. | [[20-Sources/Video-Essays-and-Talks/design-doc-video-series\|Design Doc]] · [`15:03`](https://www.youtube.com/watch?v=HT-Z03YVBPI&t=903s) |
| **GMTK** · *How Game Designers Protect Players From Themselves* | Cùng một con số, gọi là thưởng thì được chấp nhận, gọi là phạt thì bị ghét. Rally của *Bloodborne* thưởng cho việc đánh trả ngay. | [[20-Sources/Video-Essays-and-Talks/game-makers-toolkit-video-series\|GMTK]] · [`3:14`](https://www.youtube.com/watch?v=7L8vAGGitr8&t=194s) [`3:45`](https://www.youtube.com/watch?v=7L8vAGGitr8&t=225s) [`4:51`](https://www.youtube.com/watch?v=7L8vAGGitr8&t=291s) |
| **GMTK** · *Playing Past Your Mistakes* (dẫn Clint Hocking) | Mất mát nhỏ và khó đoán thì người chơi không tải lại để trốn nó. | [[20-Sources/Video-Essays-and-Talks/game-makers-toolkit-video-series\|GMTK]] · [`6:06`](https://www.youtube.com/watch?v=Go0BQugwGgM&t=366s) |
| **Kahneman, Tversky, Knetsch, Thaler** | Thuật ngữ *loss aversion* có từ bài về lý thuyết triển vọng (1979). Thí nghiệm cốc uống nước (1990): người đã có cốc đòi giá trung bình khoảng gấp đôi giá người chưa có chịu trả. | [Loss aversion](https://en.wikipedia.org/wiki/Loss_aversion) · [Endowment effect](https://en.wikipedia.org/wiki/Endowment_effect) |

- **Điểm hội tụ:** cả ba phía cho thấy người chơi phản ứng với **cảm giác mất**, không phản ứng với con số.
- **Điểm va chạm (Tension):** tâm lý học còn tranh luận: có nghiên cứu không thấy hiệu ứng này khi số tiền nhỏ, và có người cho rằng quán tính giải thích tốt hơn. Vì vậy nên coi nó là giả thuyết để playtest, không phải định luật.
- **Góc nhìn áp dụng của tôi:** _(liên kết sang `50-Synthesis-and-My-Lenses/` khi đã chốt)_

---

## 🔗 Liên kết liên quan
- [[10-Atoms/13-Foundational-Sciences/Economics-Markets/economic-stagnation-and-hoarding|Economic Stagnation & Hoarding]]
- [[10-Atoms/11-Game-Concepts/06-Balancing-Math/failure-spectrum-and-consequence|Failure Spectrum & Consequence]]
- [[10-Atoms/11-Game-Concepts/06-Balancing-Math/perceived-fairness|Perceived Fairness]]
- [[10-Atoms/11-Game-Concepts/06-Balancing-Math/triangularity-and-meaningful-risk|Triangularity & Meaningful Risk]]
