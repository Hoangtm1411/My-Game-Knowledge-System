---
title: "Dominant Strategies & Counterplay"
aliases:
  - Chiến thuật áp đảo
  - Phản đòn
type: concept
section: 10-Atoms
pillar: "06"
status: scaffold
reviewed: false
tags: [game-design, balancing, math]
sources:
  - "Design Doc – What's The Point of Elements in Games? (YouTube, 2022)"
  - "Design Doc – What Makes A Good Super Move? (YouTube, 2023)"
  - "Design Doc – What Makes A Game Replayable? (YouTube, 2020)"
  - "Phê Game – Nghệ Thuật GÂY NGHIỆN Của Lối Chơi OFF-META (YouTube, 2026)"
  - "Fractal Philosophy – Rock Paper Scissors 2 (YouTube, 2026)"
  - "Eddventure – Could There Ever Be a Fourth Core Character Class? (YouTube, 2024)"
  - "Game Maker's Toolkit – How Game Designers Protect Players From Themselves (YouTube, 2017)"
  - "Game Maker's Toolkit – The Rise of the Systemic Game (YouTube, 2018)"
  - "Jesse Schell – The Art of Game Design, 3rd ed. (2020)"
  - "Ian Schreiber – Game Design Concepts, Level 16 (2009)"
created: 2026-11-29
updated: 2026-12-27
---

# Dominant Strategies & Counterplay

↑ [[10-Atoms/11-Game-Concepts/06-Balancing-Math/{index}|Game Balancing & Decision Math]]

> [!abstract] Tóm tắt cốt lõi
> **Chiến thuật áp đảo** (*dominant strategy*) là lựa chọn tốt hơn mọi lựa chọn khác **trong mọi tình huống**. Khi nó tồn tại, các lựa chọn còn lại chỉ là trang trí. **Phản đòn** (*counterplay*) là thứ đối thủ làm được để biến lựa chọn mạnh của ta thành sai lầm. Mục tiêu không phải là mọi thứ ngang nhau, mà là *câu trả lời đúng phải thay đổi theo tình huống*.

---

## Ba thứ hay bị gọi chung là "quá mạnh"

| Hiện tượng | Là gì | Dấu hiệu | Hướng xử lý |
| :--- | :--- | :--- | :--- |
| **Áp đảo thật** | Tốt nhất trong mọi tình huống | Người giỏi nhất cũng chỉ dùng nó | Sửa số hoặc thêm điểm yếu |
| **Tối ưu bậc một** (*first-order optimal*) | Mạnh so với công sức học | Người mới dùng khắp nơi, người giỏi khắc chế dễ dàng | Dạy cách chống, đừng vội giảm sức mạnh |
| **Dễ mà chán** | Không mạnh nhất nhưng chắc ăn nhất | Ai cũng than chán nhưng vẫn làm | Làm cho cách chơi vui có lời hơn |

Chữa nhầm loại sẽ làm hỏng thêm. Giảm sức mạnh một chiêu tối ưu bậc một lấy đi nấc thang của người mới mà không giúp gì cho người giỏi.

## Tìm nó bằng bảng đối đầu
Kẻ bảng lựa chọn của ta với lựa chọn của đối thủ, ghi lời lỗ ở mỗi ô:

| Ta \ Địch | Tấn công | Thủ | Ném |
| :--- | :---: | :---: | :---: |
| **Tấn công** | 0 | −1 | +2 |
| **Thủ** | +1 | 0 | −2 |
| **Ném** | −2 | +2 | 0 |

- **Một hàng tốt hơn hoặc bằng hàng khác ở mọi cột:** hàng kia vô dụng, có thể xóa khỏi game.
- **Một hàng dương ở mọi cột:** chiến thuật áp đảo.
- **Mỗi hàng có ít nhất một ô âm:** có phản đòn, như bảng trên.

Chạy thử thêm một câu: *nếu ai cũng dùng lựa chọn này, có lựa chọn nào khác thành ra lời không?* Nếu có, hệ tự sửa được.

## Phản đòn tốt cần bốn điều
1. **Thấy được:** đối thủ có dấu hiệu trước khi đòn tới.
2. **Làm được:** cách chống có sẵn trong tay, không phải chọn từ ngoài trận.
3. **Có giá:** chống sai thì thiệt, nên không ai chống suốt.
4. **Vui cho cả hai bên:** người bị chống vẫn còn việc để làm.

## Ba cách kéo người chơi khỏi lối chơi chán

| Cách | Ví dụ | Lưu ý |
| :--- | :--- | :--- |
| **Phạt** | Giới hạn lượt trong *XCOM 2*, con ma trong *Spelunky* | Nhanh có tác dụng nhưng dễ bị ghét |
| **Đổi khung** | Điểm nghỉ ngơi của *World of Warcraft* | Con số giữ nguyên, cảm giác khác hẳn |
| **Thưởng ngay trong cơ chế** | Kết liễu cận chiến của *DOOM* rơi ra máu | Bền nhất, nhưng phải thiết kế từ sớm |

## Bẫy thường gặp
- Vá một chiến thuật bằng cách **cấm**, để lại đúng một cách chơi mới.
- Cân bằng theo tỉ lệ thắng trung bình. Một thứ 50% có thể là 20% với người mới và 80% với người giỏi.
- Gọt mọi thứ về ngang nhau. Hết áp đảo nhưng cũng hết lý do để chọn.

---

## Đối chiếu trường phái & Nguồn gốc

| Tác giả / Nguồn | Trọng tâm / Định nghĩa riêng | Tọa độ |
|---|---|---|
| **Design Doc** · *What's The Point of Elements in Games?* | "Chiến thuật tối ưu bậc một": nước đi đúng vừa dễ nghĩ ra vừa giống nhau mọi lúc. Hệ nguyên tố sinh ra để phá điều đó. | [[20-Sources/Video-Essays-and-Talks/design-doc-video-series\|Design Doc]] · [`3:16`](https://www.youtube.com/watch?v=QS9CYuUOmU4&t=196s) |
| **Design Doc** · *What Makes A Good Super Move?* | Super quá mạnh sẽ xóa nghĩa mọi lựa chọn khác. Phải cân giữa "vô dụng" và "áp đảo". | [[20-Sources/Video-Essays-and-Talks/design-doc-video-series\|Design Doc]] · [`2:55`](https://www.youtube.com/watch?v=ejXt7PwSvvo&t=175s) |
| **Design Doc** · *What Makes A Game Replayable?* | Inhibition: một chiến thuật áp đảo (súng gây mê trong MGSV) giết chết sáng tạo và khả năng chơi lại. | [[20-Sources/Video-Essays-and-Talks/design-doc-video-series\|Design Doc]] · [`9:46`](https://www.youtube.com/watch?v=AX_59mS8mr0&t=586s) |
| **Phê Game** · *Lối chơi Off-Meta* (dẫn **Soren Johnson**) | Meta áp đảo (*GOATS*, funnel *LMHT*) làm mất vui; lối chơi *off-meta* hấp dẫn vì tự thử thách kỹ năng và bảo vệ niềm vui nhập vai. *"Người chơi sẽ tối ưu hóa mất hết niềm vui khỏi trò chơi."* | [[20-Sources/Video-Essays-and-Talks/phe-game-video-series\|Phê Game (Tập 1)]] · [`8:51`](https://www.youtube.com/watch?v=oieGc0zGlf4&t=531s) · [`11:49`](https://www.youtube.com/watch?v=oieGc0zGlf4&t=709s) |
| **Fractal Philosophy** · *Rock Paper Scissors 2* | Thêm một lựa chọn vào oẳn tù tì là đủ khiến một lựa chọn cũ bị áp đảo và biến mất khỏi trò chơi. | [[20-Sources/Video-Essays-and-Talks/small-creators-game-design-essays\|Tản mạn]] · [`1:11`](https://www.youtube.com/watch?v=r2whuz6tkb0&t=71s) |
| **Eddventure** · *Fourth Core Character Class* | Một vai chỉ đáng chọn khi game tạo ra vấn đề mà nó giải được: trinh sát vô nghĩa nếu game không giấu thông tin. | [[20-Sources/Video-Essays-and-Talks/small-creators-game-design-essays\|Tản mạn]] · [`18:32`](https://www.youtube.com/watch?v=IcZeFfT9ycM&t=1112s) |
| **GMTK** · *How Game Designers Protect Players From Themselves* | Vấn đề xuất hiện khi con đường **dễ nhất** tới mục tiêu lại là con đường **chán nhất**. Ba cách kéo người chơi ra: phạt (giới hạn lượt trong *XCOM 2*), đổi cách gọi phạt thành thưởng, và khuyến khích bằng chính cơ chế (*DOOM*, *Bloodborne*). | [[20-Sources/Video-Essays-and-Talks/game-makers-toolkit-video-series\|GMTK]] · [`0:01`](https://www.youtube.com/watch?v=7L8vAGGitr8&t=1s) [`1:25`](https://www.youtube.com/watch?v=7L8vAGGitr8&t=85s) [`3:14`](https://www.youtube.com/watch?v=7L8vAGGitr8&t=194s) [`4:15`](https://www.youtube.com/watch?v=7L8vAGGitr8&t=255s) [`9:50`](https://www.youtube.com/watch?v=7L8vAGGitr8&t=590s) |
| **GMTK** · *The Rise of the Systemic Game* | Súng gây mê của *MGSV* giết chết kế hoạch lạ, vì không ai liều khi đã có cách chắc ăn. | [[20-Sources/Video-Essays-and-Talks/game-makers-toolkit-video-series\|GMTK]] · [`7:33`](https://www.youtube.com/watch?v=SnpAAX9CkIc&t=453s) [`8:01`](https://www.youtube.com/watch?v=SnpAAX9CkIc&t=481s) |
| **Jesse Schell** · *The Art of Game Design* | Chiến thuật áp đảo làm lựa chọn mất nghĩa, và phải được tìm ra lúc cân bằng. Ngược lại, câu đố chính là trò chơi có sẵn một chiến thuật áp đảo để người chơi đi tìm. | [[20-Sources/Books-and-Courses/jesse-schell-the-art-of-game-design\|Schell]] *(Ch. 13–14, PDF tr. 365–373, 418)* |
| **Ian Schreiber** · *Level 16* | Cân bằng giữa các chiến thuật là một tầng riêng, tách khỏi cân bằng độ khó và cân bằng phe. | [[20-Sources/Books-and-Courses/module-5-playtesting-balance-ui-and-criticism\|Module 5]] |

- **Điểm hội tụ:** Chiến thuật áp đảo (*dominant strategy*) khi trở thành lựa chọn duy nhất sẽ bóp nghẹt sự sáng tạo và làm mòn niềm vui trải nghiệm.
- **Điểm va chạm (Tension):** Design Doc nhìn vấn đề từ phía **nhà thiết kế phá vỡ meta** (khắc chế nguyên tố, giới hạn sức mạnh); Phê Game nhìn từ phía **người chơi chủ động đi ngược meta** (*off-meta*) để tự tạo thử thách hoặc né sự nhàm chán của min-max. GMTK cảnh báo mặt trái của việc sửa: đẩy quá tay thì chỉ còn đúng một cách chơi mới, và cách chơi thận trọng nên vẫn hợp lệ. [`6:53`](https://www.youtube.com/watch?v=7L8vAGGitr8&t=413s) [`7:21`](https://www.youtube.com/watch?v=7L8vAGGitr8&t=441s)
- **Góc nhìn áp dụng của tôi:** _(liên kết sang `50-Synthesis-and-My-Lenses/` khi đã chốt)_

---

## 🔗 Liên kết liên quan
- [[10-Atoms/11-Game-Concepts/06-Balancing-Math/transitive-vs-intransitive-relationships|Transitive vs. Intransitive]]
- [[10-Atoms/11-Game-Concepts/06-Balancing-Math/triangularity-and-meaningful-risk|Triangularity & Meaningful Risk]]
- [[10-Atoms/11-Game-Concepts/06-Balancing-Math/yomi-and-imperfect-information-play|Yomi & Imperfect Information]]
- [[10-Atoms/11-Game-Concepts/03-Player-Psychology/loss-aversion-and-endowment-effect|Loss Aversion & Endowment Effect]]
