---
title: "Positive & Negative Feedback Loops"
aliases:
  - Positive & Negative Feedback Dynamics
  - Vòng phản hồi
type: concept
section: 10-Atoms
pillar: "01"
status: scaffold
reviewed: false
tags: [game-design, systems, economy]
sources:
  - "Design Doc – What Makes A Good Super Move? (YouTube, 2023)"
  - "Michael Sellers – Advanced Game Design (2018)"
  - "Ian Schreiber – Game Design Concepts, Level 5 (2009)"
  - "Game Maker's Toolkit – How Games Use Feedback Loops (YouTube, 2018)"
  - "Game Maker's Toolkit – How Video Game Economies are Designed (YouTube, 2022)"
created: 2026-11-29
updated: 2026-12-27
---

# Positive & Negative Feedback Loops

↑ [[10-Atoms/11-Game-Concepts/01-Systems-Economy/{index}|Systems Thinking & Economy]]

> [!abstract] Tóm tắt cốt lõi
> **Vòng phản hồi** là khi kết quả của hệ thống quay lại làm đầu vào của chính nó: thắng hay thua lúc này làm đổi khả năng thắng lần sau. **Vòng dương** (*positive*, *reinforcing*) khuếch đại chênh lệch và đẩy trận đấu tới hồi kết. **Vòng âm** (*negative*, *balancing*) kéo hệ về cân bằng và giữ trận đấu còn mở.

---

## Hai loại vòng

```mermaid
flowchart LR
    subgraph P["Vòng dương: khuếch đại"]
        A["Dẫn trước"] -->|thêm tài nguyên| B["Mạnh hơn"]
        B -->|dễ thắng tiếp| A
    end
    subgraph N["Vòng âm: cân bằng"]
        C["Dẫn trước"] -->|bị hãm lại| D["Lợi thế nhỏ dần"]
        D -->|đối thủ đuổi kịp| E["Ngang sức"]
        E -->|có người vượt lên| C
    end
```

| | Vòng dương | Vòng âm |
| :--- | :--- | :--- |
| **Làm gì với chênh lệch** | Nới rộng | Thu hẹp |
| **Ví dụ** | Nhà trong *Monopoly*; chuỗi hạ gục trong *Call of Duty 4* | Vật phẩm theo thứ hạng trong *Mario Kart*; phí nuôi đế chế lớn trong *Civilization* |
| **Được gì** | Trận đã ngã ngũ thì kết thúc gọn; người chơi thấy mình lớn mạnh | Có lội ngược dòng, ai cũng còn cơ hội |
| **Hỏng khi** | Thắng thua an bài từ sớm, người thua rơi vào vòng xoáy đi xuống | Trận kéo dài, công sức đầu trận thành vô nghĩa, người giỏi thấy bị cướp công |
| **Hợp với** | Đoạn cuối trận, game cần cảm giác tích lũy | Game tiệc tùng, trận nhiều người chênh trình độ |

"Dương" và "âm" chỉ **chiều tác động**, không phải tốt và xấu. Vòng dương cũng chạy theo chiều thua: mất một quân cờ thì ít nước đi hơn, nên dễ mất quân tiếp theo.

Không phải game nào cũng cần vòng phản hồi giữa các hiệp. Trong *Tekken*, thua hiệp một không khiến hiệp hai khó hơn hay dễ hơn.

## Khi chơi đơn
- **RPG** dựa hẳn vào vòng dương: hạ quái, lên cấp, hạ quái nhanh hơn. Hai thứ hãm nó là quái mạnh dần và giá lên cấp tăng dần. Xem [[10-Atoms/11-Game-Concepts/06-Balancing-Math/progression-curves-and-diminishing-returns|Progression Curves]].
- **Chết rồi thử lại** cắt mất chiều thua của vòng, vì thất bại không được mang theo.
- **Game không cho quay lại** thì giữ cả hai chiều. Trong *XCOM*, lính sống sót mạnh lên nên càng dễ sống, còn lính chết được thay bằng tân binh yếu nên càng dễ chết. Người chơi bị đẩy về một trong hai cực: quá dễ hoặc không gỡ nổi. Xem [[10-Atoms/11-Game-Concepts/06-Balancing-Math/failure-spectrum-and-consequence|Failure Spectrum]].

## Cách chỉnh một vòng quá mạnh

| Cách | Ví dụ |
| :--- | :--- |
| **Ghép thêm vòng ngược chiều** | *Pyre*: thua vẫn có điểm kinh nghiệm, còn thắng trận lớn thì phải tiễn thành viên mạnh rời đội |
| **Cắt chỗ cộng dồn** | *Call of Duty: Black Ops*: mạng hạ bằng phần thưởng chuỗi không còn tính vào chuỗi tiếp theo |
| **Cho người chơi cách chống đỡ** | *Mario Kart 8*: còi Super Horn phá được mai xanh |
| **Tách phần thưởng khỏi sức mạnh** | *Donkey Kong Country: Tropical Freeze*: gom đủ chữ KONG thì mở màn khó hơn. Ngược lại, *Devil May Cry* thưởng thêm Red Orb cho người vốn đã chơi giỏi |

## Câu hỏi kiểm tra
1. Người đang dẫn nhận được gì mà người đang thua không có? Thứ đó có giúp họ dẫn xa hơn không?
2. Từ lúc biết chắc ai thắng tới lúc trận kết thúc mất bao lâu? Nếu quá lâu thì cần thêm vòng dương ở cuối trận.
3. Một lỗi nhỏ ở vài lượt đầu có quyết định cả ván không? Vòng dương lớn dần theo thời gian, nên lợi thế sớm nặng hơn lợi thế muộn.
4. Có lúc nào cố tình chơi dở lại lời hơn không? Nếu có thì vòng âm đang quá tay.
5. Trong game nhiều người, người chơi có tự hùa nhau đánh kẻ dẫn đầu không? Đó đã là một vòng âm, đừng cộng thêm quá nhiều.

## Bẫy thường gặp
- Chỉnh con số trong khi lỗi nằm ở cấu trúc vòng. Các kiểu hỏng quen thuộc nằm ở [[10-Atoms/11-Game-Concepts/01-Systems-Economy/system-archetypes-in-games|System Archetypes]].
- Thêm cơ chế bắt kịp để chữa một trận đấu dài. Vòng âm làm trận **dài thêm**.

---

## Đối chiếu trường phái & Nguồn gốc

| Tác giả / Nguồn | Trọng tâm / Định nghĩa riêng | Tọa độ |
|---|---|---|
| **Design Doc** · *What Makes A Good Super Move?* | Super làm cơ chế bắt kịp (vòng phản hồi âm): CO Power nạp khi bị đánh, Skyway của F-Zero 99. | [[20-Sources/Video-Essays-and-Talks/design-doc-video-series\|Design Doc]] · [`19:48`](https://www.youtube.com/watch?v=ejXt7PwSvvo&t=1188s) |
| **Design Doc** · *What Makes A Good Super Move?* | Catch-up kết hợp với ngẫu nhiên là con dao hai lưỡi (X-Factor, Final Smash). | [[20-Sources/Video-Essays-and-Talks/design-doc-video-series\|Design Doc]] · [`24:29`](https://www.youtube.com/watch?v=ejXt7PwSvvo&t=1469s) |
| **Michael Sellers** · *Advanced Game Design* | Gọi hai loại là *reinforcing* (khuếch đại) và *balancing* (cân bằng). Hệ sống lâu cần cả hai: khuếch đại để có tiến triển, cân bằng để không vỡ. Ví dụ: Monopoly và cấp độ trong RPG. | [[20-Sources/Books-and-Courses/michael-sellers-advanced-game-design\|Sellers]] *(tr. 60–66, 220–221, 245–246)* |
| **Ian Schreiber** · *Game Design Concepts, Level 5* | Vòng dương đẩy trận tới kết thúc dứt khoát. Vòng âm có ba đặc tính: giữ kịch tính tới phút chót, kéo dài trận đấu, và quá tay thì công sức đầu trận thành vô nghĩa. | [[20-Sources/Books-and-Courses/module-2-mechanics-dynamics-and-games-as-art\|Module 2]] |
| **GMTK** · *How Games Use Feedback Loops* | Vòng dương giúp trận đấu **kết thúc** khi đã ngã ngũ, vòng âm giữ trận còn đáng chơi. *XCOM*, *Pyre*, *Call of Duty* và *Devil May Cry* là bốn ca phân tích chính. | [[20-Sources/Video-Essays-and-Talks/game-makers-toolkit-video-series\|GMTK]] · [`0:35`](https://www.youtube.com/watch?v=H4kbJObhcHw&t=35s) [`1:54`](https://www.youtube.com/watch?v=H4kbJObhcHw&t=114s) [`2:53`](https://www.youtube.com/watch?v=H4kbJObhcHw&t=173s) [`5:04`](https://www.youtube.com/watch?v=H4kbJObhcHw&t=304s) [`6:16`](https://www.youtube.com/watch?v=H4kbJObhcHw&t=376s) [`11:04`](https://www.youtube.com/watch?v=H4kbJObhcHw&t=664s) [`11:57`](https://www.youtube.com/watch?v=H4kbJObhcHw&t=717s) |
| **GMTK** · *How Video Game Economies are Designed* | Cày cuốc là vòng khuếch đại chạy quá trơn. *Elden Ring* hãm bằng giá lên cấp tăng dần. | [[20-Sources/Video-Essays-and-Talks/game-makers-toolkit-video-series\|GMTK]] · [`5:59`](https://www.youtube.com/watch?v=Zrf1cou_yVo&t=359s) [`8:05`](https://www.youtube.com/watch?v=Zrf1cou_yVo&t=485s) |

- **Điểm hội tụ:** các nguồn đều coi hai loại vòng là một cặp phải chỉnh cùng nhau, mỗi loại có mặt lợi và mặt hại riêng.
- **Điểm va chạm (Tension):** Sellers xem cơ chế bắt kịp là một phần cấu trúc của hệ, Design Doc cảnh báo nó dễ thành bất công khi đi kèm ngẫu nhiên. GMTK thêm rằng vòng cân bằng **gửi tín hiệu lẫn lộn**: chơi giỏi mà bị phạt. Vì vậy nên giấu nó đi hoặc để thắng luôn lời hơn thua. [`8:16`](https://www.youtube.com/watch?v=H4kbJObhcHw&t=496s) [`8:54`](https://www.youtube.com/watch?v=H4kbJObhcHw&t=534s) Tên "dương/âm" cũng dễ hiểu nhầm thành tốt/xấu, nên *khuếch đại/cân bằng* rõ hơn.
- **Góc nhìn áp dụng của tôi:** _(liên kết sang `50-Synthesis-and-My-Lenses/` khi đã chốt)_

## 🧬 Gốc khoa học

- **Cybernetics & Systems Theory:** Vòng phản hồi trong điều khiển học: phản hồi dương tự khuếch đại, phản hồi âm tự điều chỉnh về cân bằng. Xem cả ngành tại [[10-Atoms/13-Foundational-Sciences/Cybernetics-Systems/{index}|Cybernetics & Systems Theory MOC]].

---

## 🔗 Liên kết liên quan
- [[10-Atoms/11-Game-Concepts/01-Systems-Economy/system-dynamics-and-parts|System Dynamics & Parts]]
- [[10-Atoms/11-Game-Concepts/01-Systems-Economy/system-engines-economies-ecologies|Engines, Economies & Ecologies]]
- [[10-Atoms/11-Game-Concepts/01-Systems-Economy/virtual-faucets-drains-and-inflation|Virtual Faucets, Drains & Inflation]]
- [[10-Atoms/11-Game-Concepts/06-Balancing-Math/handicap-and-catch-up|Handicap & Catch-up]]
- [[10-Atoms/11-Game-Concepts/06-Balancing-Math/dynamic-difficulty-adjustment-mechanisms|Dynamic Difficulty Adjustment]]
