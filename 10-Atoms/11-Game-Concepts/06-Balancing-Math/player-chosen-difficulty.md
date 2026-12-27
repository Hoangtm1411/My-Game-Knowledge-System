---
title: "Player-Chosen Difficulty"
aliases:
  - Độ khó tự chọn
  - Độ khó gắn rủi ro – phần thưởng
type: concept
section: 10-Atoms
pillar: "06"
status: scaffold
reviewed: false
tags: [game-design, balancing, difficulty, risk-reward]
sources:
  - "Masahiro Sakurai on Creating Games (B-5)"
  - "MightyNifty – The Difficulties of Difficulty in Video Games (YouTube, 2022)"
  - "TheChiptide – Why You Do (Or Don't) Hate Hard Games (YouTube, 2025)"
  - "Game Maker's Toolkit – Who Gets to be Awesome in Games? (YouTube, 2020)"
  - "Game Maker's Toolkit – 10 Game Design Lessons from 10 Years of GMTK (YouTube, 2024)"
created: 2026-12-25
updated: 2026-12-27
---

# Player-Chosen Difficulty

↑ [[10-Atoms/11-Game-Concepts/06-Balancing-Math/{index}|06 · Game Balancing & Decision Math]]

> [!abstract] Tóm tắt cốt lõi
> Thay vì hỏi "Dễ, Thường hay Khó" một lần ở đầu game, hệ thống để người chơi **tự chỉnh từng nấc độ khó** bằng cách đặt cược tài nguyên hoặc bật thêm điều kiện bất lợi, đổi lấy phần thưởng cao hơn. Chọn độ khó trở thành một quyết định trong game.

---

## Cơ chế cốt lõi
- **Đặt cược trước trận:** Người chơi bỏ tài nguyên ra để nâng độ khó; thua thì mất một phần, thắng thì thưởng lớn (*Kid Icarus: Uprising*).
- **Xếp chồng điều kiện bất lợi:** Người chơi tự chọn những bất lợi muốn gánh (*Hades* – Heat, *BlazBlue Entropy Effect* – Entropy).
- **Không có nấc nào đáng xấu hổ:** Vì độ khó gắn với phần thưởng chứ không gắn với danh xưng, người mới tăng dần được theo sức mình.

## Bẫy thường gặp
- Phần thưởng phải đủ hấp dẫn, nếu không ai cũng đứng ở nấc thấp nhất.
- Hệ thống phải dễ hiểu để người mới không bị choáng bởi quá nhiều tùy chọn.

→ Xem thêm ứng dụng thực tế của độ khó tự chọn gắn rủi ro – phần thưởng trong 2 tựa Roguelite (*Hades* – Heat & *BlazBlue Entropy Effect* – Entropy) tại [[30-History-and-Lineages/Genre-Lineages/evolution-of-roguelikes-to-roguelites#5. Độ khó tự chọn gắn Rủi ro – Phần thưởng (Hades & BlazBlue Entropy Effect)|Evolution of Roguelikes to Roguelites §5]].

---

## Nguồn & Đối chiếu

| Tác giả / Nguồn | Trọng tâm / Định nghĩa riêng | Tọa độ |
| :--- | :--- | :--- |
| **Masahiro Sakurai** | Hệ thống cược *Hearts* ở *Fiend's Cauldron* ([B-5](https://www.youtube.com/watch?v=ai7pBxHAcvU)). | [[20-Sources/Video-Essays-and-Talks/masahiro-sakurai-on-creating-games|Masahiro Sakurai on Creating Games]] |
| **MightyNifty** · *The Difficulties of Difficulty* | Game không có bảng chọn vẫn cho chọn **bên trong** lối chơi: đi đường tắt, cày thêm, bỏ qua câu đố khó. Có bảng chọn thì mô tả theo trải nghiệm mong muốn. | [[20-Sources/Video-Essays-and-Talks/small-creators-game-design-essays\|Tản mạn]] · [`3:35`](https://www.youtube.com/watch?v=lElEtqe6jM8&t=215s) [`5:27`](https://www.youtube.com/watch?v=lElEtqe6jM8&t=327s) |
| **TheChiptide** · *Hate Hard Games* | Người chơi hay tự đánh giá sai trình độ, nên hỏi một lần ở đầu game là hỏi quá sớm. | [[20-Sources/Video-Essays-and-Talks/small-creators-game-design-essays\|Tản mạn]] · [`4:44`](https://www.youtube.com/watch?v=k9V0y1tPNDA&t=284s) |
| **GMTK** · *Who Gets to be Awesome in Games?* | Trong *Hades*, chọn vũ khí đã là chọn độ khó: khiên cho người thận trọng, nắm đấm cho người liều. | [[20-Sources/Video-Essays-and-Talks/game-makers-toolkit-video-series\|GMTK]] · [`10:55`](https://www.youtube.com/watch?v=XSvclSkmdyY&t=655s) |
| **GMTK** · *10 Game Design Lessons from 10 Years of GMTK* | Bài học 4: để phần khó nhất ở nội dung **tùy chọn**. | [[20-Sources/Video-Essays-and-Talks/game-makers-toolkit-video-series\|GMTK]] · [`6:18`](https://www.youtube.com/watch?v=Cm2_drGLGbc&t=378s) |

- **Điểm hội tụ:** cả bốn muốn việc chọn độ khó diễn ra **trong lúc chơi**, khi người chơi đã có thông tin.
- **Điểm va chạm (Tension):** Sakurai gắn độ khó với phần thưởng. MightyNifty bảo vệ cả lựa chọn dễ hơn mà không phải trả giá, vì nó không lấy đi gì của người khác. [`22:53`](https://www.youtube.com/watch?v=lElEtqe6jM8&t=1373s)

---

## 🔗 Liên kết liên quan
- [[10-Atoms/11-Game-Concepts/06-Balancing-Math/triangularity-and-meaningful-risk|Triangularity & Meaningful Risk]]
- [[10-Atoms/11-Game-Concepts/06-Balancing-Math/dynamic-difficulty-adjustment-mechanisms|Dynamic Difficulty Adjustment]]
- [[10-Atoms/11-Game-Concepts/06-Balancing-Math/handicap-and-catch-up|Handicap & Catch-up]]
- [[10-Atoms/11-Game-Concepts/08-UI-UX/accessibility-and-assist-modes|Accessibility & Assist Modes]]
- [[30-History-and-Lineages/Genre-Lineages/evolution-of-roguelikes-to-roguelites|Evolution of Roguelikes to Roguelites]]
