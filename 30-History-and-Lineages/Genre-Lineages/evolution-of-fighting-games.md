---
title: "Evolution of Fighting Games"
aliases:
  - Phả hệ Game Đối kháng
  - Game đối kháng
type: concept
section: 30-History-and-Lineages
pillar: "07"
status: scaffold
reviewed: false
tags: [game-design, genre-evolution, fighting-games, balancing]
sources:
  - "Game Maker's Toolkit – The History of Every Video Game Genre (YouTube, 2026)"
created: 2026-12-03
updated: 2026-12-27
---

# Evolution of Fighting Games

↑ [[30-History-and-Lineages/Genre-Lineages/{index}|02 · Genre Lineages]]

> [!abstract] Tóm tắt cốt lõi
> Game đối kháng sinh ra khi có người bỏ hết quân lính của game đánh nhau màn hình ngang và **chỉ giữ lại trận trùm**. Bản đầu tiên làm vậy gần như không ai để ý. Bản thứ hai, *Street Fighter II*, biến nó thành thể loại và làm lu mờ chính dòng game đã sinh ra nó.

---

## Các mốc

```mermaid
flowchart TD
    A["Kung-Fu Master (1984): lính yếu, cuối tầng có trùm một chọi một"] --> B["Street Fighter (1987): chỉ còn trận trùm"]
    B --> C["Street Fighter II (1991): định hình thể loại"]
    C --> D["Fatal Fury, Mortal Kombat"]
    C --> E["3D: Virtua Fighter, Tekken"]
    E --> F["Đấu trường: Power Stone"]
    C --> G["Platform fighter: Super Smash Bros."]
```

- **Từ trùm thành thể loại.** Takashi Nishiyama làm *Kung-Fu Master*, thấy các trận trùm là phần hay nhất, rồi làm *Street Fighter*. Bản này nhạt nhòa, một phần có lẽ vì thùng máy có hai nút lớn phải đấm thật mạnh.
- ***Street Fighter II*.** Yoshiki Okamoto nói đội của ông không định làm phần tiếp theo mà muốn tạo một thể loại mới: **đối kháng cạnh tranh**. Nhiều nhân vật khác nhau và chiều sâu là hai thứ các bản trước thiếu.
- **1996–1998:** thể loại đông nhất trong bộ dữ liệu của GMTK, riêng năm 1996 có hơn 30 game.
- **Qua được cửa 3D.** Khác với game đi cảnh, đối kháng chuyển sang 3D ổn. Có thể vì hai người luôn đối mặt nhau, nên camera và khoảng cách vẫn dễ đọc *(suy luận của người ghi chép, video không nói)*.
- **Đi ngang.** Ở trong nhóm năm thể loại đông nhất từ 1993 tới 2006, sau đó sống bằng các loạt lâu năm.

## Bài học thiết kế
- **Tìm khoảnh khắc hay nhất trong game cũ rồi bỏ hết phần còn lại.** Đó là cách cả thể loại này ra đời.
- **Người khác là nội dung vô hạn.** Khi đối thủ là con người, giá trị nằm ở đọc vị, xem [[10-Atoms/11-Game-Concepts/06-Balancing-Math/yomi-and-imperfect-information-play|Yomi]].

---

## Nguồn & Đối chiếu

| Nguồn | Dùng cho | Tọa độ |
| :--- | :--- | :--- |
| **GMTK** · *The History of Every Video Game Genre* | Mốc lịch sử, lời kể của Nishiyama và Okamoto, số liệu | [[20-Sources/Video-Essays-and-Talks/game-makers-toolkit-video-series\|GMTK]] · [`36:43`](https://www.youtube.com/watch?v=Dbgdi7BzMR0&t=2203s) [`38:25`](https://www.youtube.com/watch?v=Dbgdi7BzMR0&t=2305s) [`39:30`](https://www.youtube.com/watch?v=Dbgdi7BzMR0&t=2370s) |

> [!warning] Còn thiếu
> Nhánh anime fighter và lịch sử frame data chưa có nguồn lịch sử. GMTK tự giới thiệu Core-A Gaming (*"every fighting game type explained"*) cho phần phân loại chi tiết. Số liệu là 200 game phổ biến nhất mỗi năm trên Backloggd, không phải toàn thị trường.

---

## 🔗 Liên kết liên quan
- [[30-History-and-Lineages/Genre-Lineages/evolution-of-beat-em-ups-to-stylish-action|Beat 'em Ups → Stylish Action]]
- [[10-Atoms/11-Game-Concepts/06-Balancing-Math/frame-data-and-animation-priority|Frame Data & Animation Priority]]
- [[40-Case-Studies-and-Analysis/Game-Case-Studies/case-study-street-fighter-ii|Case Study: Street Fighter II]]
