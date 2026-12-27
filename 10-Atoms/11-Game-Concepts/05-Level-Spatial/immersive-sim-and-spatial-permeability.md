---
title: "Immersive Sim & Spatial Permeability"
aliases:
  - Không gian xuyên thấu
  - Thiết kế đa lời giải
type: concept
section: 10-Atoms
pillar: "05"
status: scaffold
reviewed: false
tags: [game-design, level-design, spatial]
sources:
  - "Game Maker's Toolkit – The Comeback of the Immersive Sim (YouTube, 2016)"
  - "Game Maker's Toolkit – The Rise of the Systemic Game (YouTube, 2018)"
  - "Game Maker's Toolkit – How Level Design Can Tell a Story (YouTube, 2020)"
  - "Michael Sellers – Advanced Game Design (2018)"
created: 2026-11-29
updated: 2026-12-27
---

# Immersive Sim & Spatial Permeability

↑ [[10-Atoms/11-Game-Concepts/05-Level-Spatial/{index}|Level Design & Spatial Aesthetics]]

> [!abstract] Tóm tắt cốt lõi
> **Immersive sim** là một cách thiết kế, không phải một thể loại đóng khung: game giao **mục tiêu**, không giao **cách làm**. Để làm được điều đó cần hai thứ khớp nhau: luật nhất quán cho mọi vật, và không gian **xuyên thấu**, tức là chỗ nào cũng vào được bằng nhiều đường, mỗi đường hợp với một kiểu năng lực.

---

## Năm đặc trưng

| Đặc trưng | Nghĩa là | Phép thử |
| :--- | :--- | :--- |
| **Tự chủ** (*agency*) | Chọn đường, chiến thuật và phong cách | Hai người chơi có kể ra hai câu chuyện khác nhau không? |
| **Có hệ thống** (*systemic*) | Vật cùng loại theo cùng một luật | Ngọn đuốc nào cũng tắt được chứ? |
| **Sinh xuất** (*emergent*) | Hai luật gặp nhau ra kết quả không ai viết trước | Người chơi có làm được điều đội phát triển chưa nghĩ tới không? |
| **Nhất quán** (*consistent*) | Ít trường hợp đặc biệt, ít điều kiện thua | Hỏng kế hoạch thì chơi tiếp hay bị bắt chơi lại? |
| **Có phản ứng** (*reactive*) | Thế giới nhớ việc người chơi đã làm | NPC có nhắc lại chuyện nhỏ không? |

Ví dụ gọn nhất là mũi tên dây trong loạt *Thief*. Bản 1998 bắn được vào **mọi bề mặt gỗ**. Bản 2014 chỉ bắn được vào chỗ **đã đánh dấu sẵn**. Cùng một món đồ, nhưng bản sau là chìa khóa còn bản trước là công cụ.

## Không gian xuyên thấu

```mermaid
flowchart LR
    G["Mục tiêu: vào phòng két"] --> A["Cửa chính: bắn hoặc thuyết phục"]
    G --> B["Ống gió: thu nhỏ, lẻn"]
    G --> C["Mái nhà: leo, dây móc"]
    G --> D["Bảng điện: hack, cúp điện"]
    A --> K["Két sắt"]
    B --> K
    C --> K
    D --> K
```

- **Mỗi đường gắn với một động từ**, không phải bốn hành lang giống nhau sơn khác màu.
- **Đường nối với nhau ở giữa chừng.** Người lẻn vào ống gió vẫn rơi được xuống giữa phòng lính, nên kế hoạch đổi được lúc đang chạy.
- **Kiến trúc nói lên luật xã hội.** Loạt *Hitman* chia chỗ công cộng, chỗ riêng tư, và quần áo quyết định ai được ở đâu. Không gian khi đó xuyên thấu bằng **thân phận**, không chỉ bằng ống gió.
- **Giới hạn bằng quyết định trước đó.** Túi đồ và kỹ năng đã chọn thu hẹp số đường, nhờ vậy người chơi không ngợp và mỗi đường mang dấu của họ.

## Dựng nền hệ thống
1. **Phát ra kích thích chung.** Đừng viết "thùng gỗ phản ứng với đuốc". Viết "đuốc phát ra lửa, đồ gỗ nhận lửa". Thêm vật mới không phải sửa vật cũ.
2. **Luật không ngoại lệ.** Một món đồ gỗ không cháy là đủ để người chơi thôi thử nghiệm.
3. **Công cụ thêm hoặc đổi thực thể, đừng chỉ xóa.** Hack tháp súng, thả mồi nhử tạo ra tình huống. Một khẩu súng hạ mọi thứ thì xóa tình huống.
4. **Nhiệm vụ mở.** Hệ thống phong phú mà nhiệm vụ chính chạy theo kịch bản thì người chơi chỉ được dùng nó ngoài giờ.

## Bẫy thường gặp
- Bốn đường mà chỉ một đường đáng đi. Xem [[10-Atoms/11-Game-Concepts/06-Balancing-Math/dominant-strategies-and-counterplay|Dominant Strategies]].
- Ống gió ở khắp nơi, cạnh mọi cánh cửa khóa. Đường phụ quá lộ thì thành đường chính thứ hai.
- Kết quả của lựa chọn đến quá muộn hoặc không ai nhắc, nên người chơi tưởng mình không ảnh hưởng gì.

---

## Đối chiếu trường phái & Nguồn gốc

| Tác giả / Nguồn | Trọng tâm / Định nghĩa riêng | Tọa độ |
| :--- | :--- | :--- |
| **GMTK** · *The Comeback of the Immersive Sim* | Năm đặc trưng, ví dụ *Thief*, và câu của Warren Spector: mô phỏng cho người chơi khám phá cả **không gian khả năng**. | [[20-Sources/Video-Essays-and-Talks/game-makers-toolkit-video-series\|GMTK]] · [`2:20`](https://www.youtube.com/watch?v=kbyTOAlhRHk&t=140s) [`4:12`](https://www.youtube.com/watch?v=kbyTOAlhRHk&t=252s) [`10:29`](https://www.youtube.com/watch?v=kbyTOAlhRHk&t=629s) |
| **GMTK** · *The Rise of the Systemic Game* | Game hệ thống là game mà mọi hệ có liên kết với nhau; kích thích chung, luật phổ quát, nhiệm vụ mở. | [[20-Sources/Video-Essays-and-Talks/game-makers-toolkit-video-series\|GMTK]] · [`0:48`](https://www.youtube.com/watch?v=SnpAAX9CkIc&t=48s) [`5:36`](https://www.youtube.com/watch?v=SnpAAX9CkIc&t=336s) [`6:10`](https://www.youtube.com/watch?v=SnpAAX9CkIc&t=370s) [`8:32`](https://www.youtube.com/watch?v=SnpAAX9CkIc&t=512s) [`9:26`](https://www.youtube.com/watch?v=SnpAAX9CkIc&t=566s) |
| **GMTK** · *How Level Design Can Tell a Story* | Không gian công cộng và riêng tư trong *Hitman* giao cho người chơi một thân phận. | [[20-Sources/Video-Essays-and-Talks/game-makers-toolkit-video-series\|GMTK]] · [`16:01`](https://www.youtube.com/watch?v=RwlnCn2EB9o&t=961s) |
| **Michael Sellers** · *Advanced Game Design* | Hành vi chung, cục bộ và có tính mô-đun là điều kiện để hiệu ứng lớn tự sinh ra. | [[20-Sources/Books-and-Courses/michael-sellers-advanced-game-design\|Sellers]] *(tr. 277–280)* |

- **Điểm hội tụ:** GMTK và Sellers đều đặt luật chung lên trước nội dung viết riêng cho từng tình huống.
- **Điểm va chạm (Tension):** càng nhiều đường thì càng khó dàn dựng một khoảnh khắc đúng nhịp. Peter Field dùng [[10-Atoms/11-Game-Concepts/04-Narrative/indirect-control-and-environmental-storytelling|điểm thắt]] để biết trước người chơi đứng ở đâu, còn không gian xuyên thấu bỏ chính sự chắc chắn đó. Về thương mại, GMTK ghi nhận dòng này bán kém hẳn game kịch bản cùng thời.
- **Góc nhìn áp dụng của tôi:** _(liên kết sang `50-Synthesis-and-My-Lenses/` khi đã chốt)_

---

## 🔗 Liên kết liên quan
- [[10-Atoms/11-Game-Concepts/01-Systems-Economy/state-space-and-emergence|State Space & Emergence]]
- [[10-Atoms/11-Game-Concepts/01-Systems-Economy/physics-engines-and-systemic-reactivity|Physics Engines & Systemic Reactivity]]
- [[10-Atoms/11-Game-Concepts/06-Balancing-Math/failure-spectrum-and-consequence|Failure Spectrum]]
- [[30-History-and-Lineages/Genre-Lineages/evolution-of-immersive-sims|Evolution of Immersive Sims]]
