---
title: "Operant Conditioning & Reward Schedules"
aliases:
  - Lịch thưởng
  - Operant Conditioning
type: concept
section: 10-Atoms
pillar: "03"
status: scaffold
reviewed: false
tags: [game-design, psychology, motivation]
sources:
  - "Design Doc – How Do You Make Fun Unlockables? (YouTube, 2021)"
  - "Design Doc – What Makes A Good Luck Mechanic? (YouTube, 2024)"
  - "Game Maker's Toolkit – How to Keep Players Engaged (Without Being Evil) (YouTube, 2018)"
  - "Game Maker's Toolkit – This Psychological Trick Makes Rewards Backfire (YouTube, 2020)"
  - "John Hopson – 10 Years of Behavioral Game Design (Game Developer, 2012)"
  - "Lumen Learning – Reinforcement Schedules"
  - "Michael Sellers – Advanced Game Design (2018)"
created: 2026-11-29
updated: 2026-12-27
---

# Operant Conditioning & Reward Schedules

↑ [[10-Atoms/11-Game-Concepts/03-Player-Psychology/{index}|Player Psychology & Behavior]]

> [!abstract] Tóm tắt cốt lõi
> **Điều kiện hóa thao tác** (*operant conditioning*): hành vi nào được thưởng thì lặp lại nhiều hơn. **Lịch thưởng** (*reward schedule*) quy định *khi nào* phần thưởng tới, và chính nó tạo ra nhịp chơi. Lịch thưởng chỉ khuếch đại một hoạt động, không biến hoạt động chán thành hay.

---

## Bốn lịch thưởng

| Lịch | Thưởng khi | Hành vi tạo ra | Ví dụ trong game | Khi ngừng thưởng |
| :--- | :--- | :--- | :--- | :--- |
| **Tỉ lệ cố định** (*fixed ratio*) | Đủ một số lần làm | Làm nhanh, nghỉ một nhịp sau mỗi lần nhận | Hạ 10 quái thì xong nhiệm vụ | Ở giữa |
| **Tỉ lệ biến thiên** (*variable ratio*) | Sau số lần **không đoán được** | Làm đều và nhanh, gần như không nghỉ | Đồ hiếm rơi ngẫu nhiên | **Bền nhất**, bỏ rất chậm |
| **Thời gian cố định** (*fixed interval*) | Hết một khoảng thời gian | Thưa thớt, dồn lại gần giờ nhận | Quà mỗi ngày, cây chín sau 8 giờ | Bỏ nhanh nhất |
| **Thời gian biến thiên** (*variable interval*) | Sau khoảng thời gian không đoán được | Vừa phải và đều | Thương nhân hiếm thỉnh thoảng ghé | Ở giữa |

## Đọc nhịp chơi từ lịch thưởng
- **Quãng nghỉ sau thưởng** của tỉ lệ cố định là chỗ người chơi hay tắt máy. Muốn họ ở lại, cho mục tiêu kế tiếp hiện ra **trước khi** nhận thưởng. Muốn họ được nghỉ, để yên quãng đó.
- **Chồng nhiều lịch:** mục tiêu ngắn, vừa và dài kết thúc lệch nhau thì luôn có thứ sắp xong.
- **Quen dần:** cùng một phần thưởng lặp lại sẽ nhạt đi. Tăng dần mãi không được, nên đổi **loại** thưởng.

## Phần thưởng tốt làm việc gì
1. **Báo tin:** cho biết người chơi vừa làm đúng hoặc vừa giỏi lên.
2. **Mở đường:** cho thêm khả năng mới, không chỉ thêm số.
3. **Chỉ hướng:** đặt thưởng ở đâu thì người chơi tới đó.

Phần thưởng chỉ làm việc *trả công* thì dễ phản tác dụng: việc vốn đã vui bị biến thành việc làm thuê. Thưởng bất ngờ ít gây hại hơn thưởng hứa trước.

## Ranh giới đạo đức
Tỉ lệ biến thiên là lịch của máy đánh bạc. Dùng nó cho đồ rơi trong trận khác với dùng nó để bán hộp quà. Ba câu hỏi để tự kiểm:
- Bỏ phần thưởng đi, hoạt động còn đáng làm không?
- Người chơi biết tỉ lệ và biết khi nào nên dừng không?
- Lịch này phục vụ trận đấu, hay phục vụ số lần đăng nhập?

## Bẫy thường gặp
- Dùng lịch thưởng để che một vòng lặp chán. Khi phần thưởng ngừng, người chơi đi luôn.
- Thưởng nhầm hành vi: thưởng theo số lần lặp thì nhận được sự lặp lại.

---

## Đối chiếu trường phái & Nguồn gốc

| Tác giả / Nguồn | Trọng tâm / Định nghĩa riêng | Tọa độ |
|---|---|---|
| **Design Doc** · *How Do You Make Fun Unlockables?* | Unlock ("làm A, nhận B") tạo hướng đi, chặn theo độ khó, đo tiến trình và đặt mục tiêu dài hạn. | [[20-Sources/Video-Essays-and-Talks/design-doc-video-series\|Design Doc]] · [`1:58`](https://www.youtube.com/watch?v=R8EyVhHRjqc&t=118s) |
| **Design Doc** · *What Makes A Good Luck Mechanic?* | Luck ≠ gacha / Skinner box. Phải thiết kế theo cách người chơi cảm nhận xác suất, chứ không chỉ theo con số. | [[20-Sources/Video-Essays-and-Talks/design-doc-video-series\|Design Doc]] · [`9:08`](https://www.youtube.com/watch?v=4cmGSMDOrfc&t=548s) |
| **GMTK** · *How to Keep Players Engaged (Without Being Evil)* | Tách **cuốn hút** khỏi **gây nghiện**: bỏ hộp quà ngẫu nhiên, điểm danh hằng ngày và nỗi sợ mất mát ra ngoài, vẫn còn nhịp, sự mới lạ, mục tiêu và thử thách để giữ người chơi. | [[20-Sources/Video-Essays-and-Talks/game-makers-toolkit-video-series\|GMTK]] · [`0:14`](https://www.youtube.com/watch?v=hbzGO_Qonu0&t=14s) [`0:50`](https://www.youtube.com/watch?v=hbzGO_Qonu0&t=50s) |
| **GMTK** · *This Psychological Trick Makes Rewards Backfire* | Thưởng biết trước cho việc vốn đã thích làm giảm hứng thú. Thưởng bất ngờ thì ít hại hơn. | [[20-Sources/Video-Essays-and-Talks/game-makers-toolkit-video-series\|GMTK]] · [`5:48`](https://www.youtube.com/watch?v=1ypOUn6rThM&t=348s) [`9:49`](https://www.youtube.com/watch?v=1ypOUn6rThM&t=589s) |
| **John Hopson** · *10 Years of Behavioral Game Design* | Tác giả bài *Behavioral Game Design* (khoảng 2001). Mười năm sau, Hopson nhắc lại rằng thưởng chỉ nên dùng khi lối chơi bên dưới đã vui, và không thay được lối chơi. | [Game Developer](https://gamedeveloper.com/design/10-years-of-behavioral-game-design-with-bungie-s-research-boss) |
| **Michael Sellers** · *Advanced Game Design* | Vòng lõi của RPG đổi thời gian và máu lấy đồ rơi theo lịch biến thiên. | [[20-Sources/Books-and-Courses/michael-sellers-advanced-game-design\|Sellers]] *(tr. 244)* |
| **Tâm lý học hành vi** (B. F. Skinner) | Bốn lịch củng cố và mức bền của hành vi khi ngừng thưởng. | [Lumen Learning](https://courses.lumenlearning.com/suny-hvcc-psychology-1/chapter/reading-reinforcement-schedules/) |

- **Điểm hội tụ:** các nguồn đều tách may rủi phục vụ lối chơi khỏi lịch thưởng phục vụ việc giữ chân, và coi thưởng là phần phụ của một hoạt động đã đáng làm.
- **Điểm va chạm (Tension):** Design Doc thấy "làm A nhận B" là kim chỉ nam hữu ích. GMTK lo nó biến A thành việc phải làm. Thử bỏ B đi và xem còn ai làm A không.
- **Góc nhìn áp dụng của tôi:** _(liên kết sang `50-Synthesis-and-My-Lenses/` khi đã chốt)_

## 🧬 Gốc khoa học

- **Psychology & Cognitive Science:** Điều kiện hóa thao tác của B. F. Skinner và bốn lịch củng cố hành vi. Xem cả ngành tại [[10-Atoms/13-Foundational-Sciences/Psychology-Cognitive/{index}|Psychology & Cognitive Science MOC]].

---

## 🔗 Liên kết liên quan
- [[10-Atoms/11-Game-Concepts/03-Player-Psychology/self-determination-theory-in-games|SDT in Games]]
- [[10-Atoms/11-Game-Concepts/03-Player-Psychology/loss-aversion-and-endowment-effect|Loss Aversion & Endowment Effect]]
- [[10-Atoms/11-Game-Concepts/06-Balancing-Math/input-vs-output-randomness|Input vs. Output Randomness]]
- [[10-Atoms/11-Game-Concepts/06-Balancing-Math/progression-curves-and-diminishing-returns|Progression Curves]]
