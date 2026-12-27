---
title: "Evolution of Platformers"
aliases:
  - Phả hệ Thể loại Platformer
  - Game đi cảnh
type: concept
section: 30-History-and-Lineages
pillar: "07"
status: scaffold
reviewed: false
tags: [game-design, genre-evolution, platformer, game-feel]
sources:
  - "Game Maker's Toolkit – The History of Every Video Game Genre (YouTube, 2026)"
created: 2026-12-03
updated: 2026-12-27
---

# Evolution of Platformers

↑ [[30-History-and-Lineages/Genre-Lineages/{index}|02 · Genre Lineages]]

> [!abstract] Tóm tắt cốt lõi
> Lịch sử game đi cảnh là lịch sử của **một cái nút**. Nút nhảy sinh ra thể loại, cú nhảy điều khiển được làm nó bùng nổ, rồi 3D làm người chơi không còn biết mình sẽ rơi xuống đâu. Nó mất ngôi nhưng chưa bao giờ biến mất.

---

## Các mốc

| Năm | Game | Thêm vào điều gì |
| :-: | :--- | :--- |
| 1980 | *Space Panic*, *Crazy Climber* | Leo trèo, nhưng **chưa nhảy** |
| 1981 | *Donkey Kong* | Nút nhảy. Bản đầu Mario chỉ né thùng bằng cách leo thang, Miyamoto thấy quá thụ động |
| Đầu 1980s | *Jump Bug*, *Moon Patrol*, *Pac-Land* | Cuộn màn: màn chơi dài hơn một màn hình |
| 1985 | *Super Mario Bros.* | Cú nhảy **động**: độ cao và độ xa theo tốc độ, hướng và thời gian giữ nút |
| 1987 | *Metroid* (bản quốc tế) | Bản đồ mê cung, mở đường bằng năng lực |
| 1996 | *Super Mario 64* | Giải bài toán 3D mà phần lớn đối thủ chưa giải được |
| Cuối 2000 trở đi | *Super Meat Boy*, *Celeste*, *Shovel Knight* | Dòng độc lập đưa thể loại trở lại 2D |

## Đỉnh, rơi, và ở lại
- **1989–1995:** bảy năm liền là thể loại đông nhất trong bộ dữ liệu của GMTK, đỉnh năm 1991 với khoảng 74 game.
- **1995 → 1996:** từ 44 game xuống 22, đúng năm 3D phổ biến. Naughty Dog kể họ lo ba thứ: camera, chóng mặt, và người chơi không **đoán được chiều sâu**. Xem [[10-Atoms/11-Game-Concepts/02-Game-Feel/camera-design|Camera Design]].
- **Tổng cộng** vẫn là thể loại nhiều game nhất: 1.273 trên 9.902, và nằm trong nhóm năm thể loại đông nhất mọi năm từ 1981 tới 2024.

## Các nhánh

```mermaid
flowchart LR
    P["Platformer"] --> A["Điện ảnh: Prince of Persia"]
    P --> B["Metroidvania"]
    P --> C["Chạy vô tận"]
    P --> D["3D: Super Mario 64"]
    P --> E["Chính xác: Super Meat Boy, Celeste"]
    P --> F["Giải đố: Braid, Limbo, Fez"]
```

## Bài học thiết kế
- **Cho một động tác thật nhiều sắc thái** đáng hơn thêm động tác mới. Cú nhảy của Mario là một nút với vô số kết quả.
- **Đổi chiều không gian là đổi thể loại.** Luật cũ ổn trong 2D vì khoảng cách nhìn thấy được.

---

## Nguồn & Đối chiếu

| Nguồn | Dùng cho | Tọa độ |
| :--- | :--- | :--- |
| **GMTK** · *The History of Every Video Game Genre* | Mốc lịch sử và số liệu | [[20-Sources/Video-Essays-and-Talks/game-makers-toolkit-video-series\|GMTK]] · [`27:09`](https://www.youtube.com/watch?v=Dbgdi7BzMR0&t=1629s) [`27:51`](https://www.youtube.com/watch?v=Dbgdi7BzMR0&t=1671s) [`28:19`](https://www.youtube.com/watch?v=Dbgdi7BzMR0&t=1699s) [`29:23`](https://www.youtube.com/watch?v=Dbgdi7BzMR0&t=1763s) [`30:59`](https://www.youtube.com/watch?v=Dbgdi7BzMR0&t=1859s) [`32:23`](https://www.youtube.com/watch?v=Dbgdi7BzMR0&t=1943s) |

> [!warning] Đọc số liệu cho đúng
> Số game lấy từ 200 tựa phổ biến nhất mỗi năm trên Backloggd, thể loại theo Wikipedia. Đó là **mức hiện diện trong nhóm game được nhớ tới**, không phải tổng số game phát hành. [`1:30`](https://www.youtube.com/watch?v=Dbgdi7BzMR0&t=90s) [`2:17`](https://www.youtube.com/watch?v=Dbgdi7BzMR0&t=137s) Mới có một nguồn cho bài này.

---

## 🔗 Liên kết liên quan
- [[30-History-and-Lineages/Genre-Lineages/evolution-of-metroidvania|Evolution of Metroidvania]]
- [[40-Case-Studies-and-Analysis/Game-Case-Studies/case-study-super-mario-64|Case Study: Super Mario 64]]
- [[40-Case-Studies-and-Analysis/Game-Case-Studies/case-study-celeste|Case Study: Celeste]]
- [[10-Atoms/11-Game-Concepts/05-Level-Spatial/spatial-metrics-and-avatar-kinetics|Spatial Metrics & Avatar Kinetics]]
