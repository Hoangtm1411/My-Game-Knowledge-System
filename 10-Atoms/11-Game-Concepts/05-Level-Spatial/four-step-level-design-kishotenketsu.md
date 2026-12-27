---
title: "Kishōtenketsu Level Design"
aliases:
  - Khởi – Thừa – Chuyển – Kết
  - Four-Step Level Design
type: concept
section: 10-Atoms
pillar: "05"
status: scaffold
reviewed: false
tags: [game-design, level-design, spatial]
sources:
  - "Design Doc – What's The Point of a First Level? (YouTube, 2022)"
  - "Koichi Hayashida, phỏng vấn Gamasutra (2012), qua Nintendo Life"
  - "Game Maker's Toolkit – Super Mario 3D World's 4 Step Level Design (YouTube, 2015), qua GIGAZINE"
created: 2026-11-29
updated: 2026-12-27
---

# Kishōtenketsu Level Design

↑ [[10-Atoms/11-Game-Concepts/05-Level-Spatial/{index}|Level Design & Spatial Aesthetics]]

> [!abstract] Tóm tắt cốt lõi
> **Kishōtenketsu** (khởi – thừa – chuyển – kết) là cấu trúc kể chuyện bốn bước quen thuộc trong truyện tranh bốn khung của Nhật. Đem vào màn chơi, nó thành: **giới thiệu** một ý tưởng ở chỗ an toàn, **phát triển** nó, **xoay** nó theo hướng bất ngờ, rồi cho người chơi **chứng tỏ** đã làm chủ. Mỗi màn xoay quanh đúng một ý tưởng.

---

## Ma trận bốn giai đoạn

| Bước | Việc của người chơi | Việc của designer | Hỏng khi |
| :--- | :--- | :--- | :--- |
| **Ki** · Khởi | Hiểu cơ chế | Đặt ở chỗ sai cũng không chết | Phải dừng lại đọc chữ |
| **Shō** · Thừa | Dùng nó khi có rủi ro | Thêm vực, thêm địch, thêm độ cao | Lặp y hệt bước một |
| **Ten** · Chuyển | Nghĩ lại về nó | Đổi góc nhìn, ghép với một thứ khác | Chỉ tăng độ khó mà không có ý mới |
| **Ketsu** · Kết | Khoe điều đã học | Một thử thách ngắn, thưởng xứng đáng | Đòi kỹ năng chưa từng dạy |

**Bước Ten là linh hồn của cấu trúc.** Phép thử: người chơi có thốt lên "à, còn dùng được kiểu này" không?

## Ví dụ: tấm sàn lật khi nhảy
Trong *Super Mario 3D World* có loại sàn lật mỗi lần Mario nhảy:
1. **Khởi:** sàn lật đặt ở chỗ rơi xuống cũng không sao.
2. **Thừa:** cùng loại sàn đó, giờ bên dưới là vực.
3. **Chuyển:** cách sắp xếp và góc nhìn đổi đi, nên phải tính lại nhịp nhảy.
4. **Kết:** dùng đúng loại sàn đó để với tới cột cờ.

Ý tưởng dùng xong thì cất đi. Sau này lấy lại thì người chơi đã biết, có thể vào thẳng bước hai.

## Tự dựng một màn
Lấy ý tưởng *bệ gió đẩy nhân vật lên*:

| Bước | Màn chơi |
| :--- | :--- |
| Khởi | Một bệ gió giữa sân, đồng xu xếp dọc theo đường bay |
| Thừa | Bệ gió nối nhau qua vực |
| Chuyển | Gió thổi cả đạn của địch, nên bệ gió thành tấm khiên |
| Kết | Vừa bay vừa dùng gió hất đạn trả lại để mở cửa |

## Khi nào không hợp
- **Game mở hoặc game hệ thống:** người chơi gặp ý tưởng theo thứ tự tự chọn, không ép được bốn bước.
- **Cơ chế cần luyện lâu:** một màn không đủ. Trải bốn bước ra cả chương.
- **Chính Nintendo cũng không áp dụng cứng nhắc:** nhiều cơ chế lạ cùng lúc thì họ quay lại dùng hướng dẫn thông thường.

---

## Đối chiếu trường phái & Nguồn gốc

| Tác giả / Nguồn | Trọng tâm / Định nghĩa riêng | Tọa độ |
|---|---|---|
| **Design Doc** · *What's The Point of a First Level?* | Màn đầu thiết lập baseline (cơ chế, cấu trúc, độ khó chuẩn) và để dành twist cho về sau, nhưng không ở chế độ cơ bản quá lâu. | [[20-Sources/Video-Essays-and-Talks/design-doc-video-series\|Design Doc]] · [`5:07`](https://www.youtube.com/watch?v=vt-xkWZH1aw&t=307s) |
| **Design Doc** · *What's The Point of a First Level?* | Màn đầu còn là vertical slice, lời chào hàng cho phần còn lại của game. | [[20-Sources/Video-Essays-and-Talks/design-doc-video-series\|Design Doc]] · [`11:34`](https://www.youtube.com/watch?v=vt-xkWZH1aw&t=694s) |
| **Koichi Hayashida** · đạo diễn *Super Mario 3D Land* | Học cơ chế, gặp tình huống phức tạp hơn, bị bất ngờ, rồi chứng tỏ làm chủ. Liên hệ thẳng với truyện tranh bốn khung. | [Nintendo Life, 2012](https://www.nintendolife.com/news/2012/04/super_mario_3d_land_director_shares_level_design_inspirations) |
| **GMTK** · *Super Mario 3D World's 4 Step Level Design* | Phân tích bốn bước qua từng màn, và nhắc rằng công thức không được áp dụng cứng. Video này nằm ngoài 31 video đã nạp, đọc qua bài tóm tắt. | [GIGAZINE](https://gigazine.net/gsc_news/en/20160920-super-mario-3d-world-4-step-level-design) |

- **Điểm hội tụ:** cả ba dạy bằng cách cho **chơi thử trong an toàn** trước, và để dành điều bất ngờ cho sau.
- **Điểm va chạm (Tension):** Hayashida gói trọn bốn bước trong **một màn**. Design Doc nhìn cả game: màn đầu lo phần khởi, còn cú xoay để dành cho các màn sau.
- **Góc nhìn áp dụng của tôi:** _(liên kết sang `50-Synthesis-and-My-Lenses/` khi đã chốt)_

---

## 🔗 Liên kết liên quan
- [[10-Atoms/11-Game-Concepts/05-Level-Spatial/visual-landmarks-and-weaning-guidance|Visual Landmarks & Weaning Guidance]]
- [[10-Atoms/11-Game-Concepts/05-Level-Spatial/interest-curves-and-scene-pacing|Interest Curves & Scene Pacing]]
- [[10-Atoms/11-Game-Concepts/08-UI-UX/onboarding-and-teaching-complexity|Onboarding & Teaching Complexity]]
- [[30-History-and-Lineages/Genre-Lineages/evolution-of-platformers|Evolution of Platformers]]
