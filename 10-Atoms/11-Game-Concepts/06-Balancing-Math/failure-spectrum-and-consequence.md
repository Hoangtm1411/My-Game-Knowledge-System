---
title: "Failure Spectrum & Consequence"
aliases:
  - Phổ thất bại
  - Cái chết trong game
  - Playing Past Mistakes
type: concept
section: 10-Atoms
pillar: "06"
status: scaffold
reviewed: false
tags: [game-design, balancing, failure, death]
sources:
  - "Game Maker's Toolkit – Playing Past Your Mistakes (YouTube, 2018)"
  - "Game Maker's Toolkit – Redesigning Death (YouTube, 2015)"
  - "Game Maker's Toolkit – How Games Use Feedback Loops (YouTube, 2018)"
  - "MightyNifty – The Difficulties of Difficulty in Video Games (YouTube, 2022)"
created: 2026-12-27
updated: 2026-12-27
---

# Failure Spectrum & Consequence

↑ [[10-Atoms/11-Game-Concepts/06-Balancing-Math/{index}|Game Balancing & Decision Math]]

> [!abstract] Tóm tắt cốt lõi
> Thất bại không phải công tắc thắng hoặc chết. Game tốt có cả một **phổ** ở giữa: bị thương, bị phát hiện, mất đồ, mất đồng đội, kế hoạch đổ bể. Phổ càng rộng và càng gỡ lại được, người chơi càng ít tải lại file lưu, và câu chuyện của họ càng riêng.

---

## Vì sao "game over" yếu
- **Lặp lại** đoạn đã qua, thường gồm cả phần dễ.
- **Mất căng thẳng** ở lần thứ hai, vì đã biết trước.
- **Vỡ câu chuyện:** nhân vật chính chết rồi lại không chết.

## Bậc thang thất bại

| Bậc | Ví dụ | Người chơi làm gì tiếp |
| :--- | :--- | :--- |
| **Vấp nhỏ** | Súng kẹt đạn, lên cơn sốt rét trong *Far Cry 2* | Ứng biến ngay trong trận |
| **Mất lợi thế** | Bị phát hiện trong *Metal Gear Solid V* | Trốn, chờ báo động tắt, lập lại kế hoạch |
| **Mất tài sản** | Đánh rơi linh hồn trong *Dark Souls*, đồ trên xác ở *ZombiU* | Quay lại lấy, chấp nhận rủi ro |
| **Mất vĩnh viễn** | Lính *XCOM* chết hẳn | Sống với hậu quả |
| **Thế giới đổi** | Tên orc giết bạn được thăng chức trong *Shadow of Mordor* | Có thêm một mục tiêu mới |

## Vòng lặp kế hoạch và ứng biến

```mermaid
flowchart LR
    A["Lập kế hoạch"] --> B["Thực hiện"]
    B --> C["Cú vấp nhỏ, khó đoán"]
    C --> D["Ứng biến"]
    D --> A
```

Cú vấp chỉ có ích khi **nhỏ**, **khó đoán trước** và **gỡ được**. Lớn quá thì người chơi tải lại. Đoán được thì họ tránh từ đầu.

## Làm cho người chơi không tải lại
1. **Thất bại phải thú vị ngang thành công.** Đây là điều kiện đầu tiên, các cách dưới chỉ hỗ trợ.
2. **Đừng thưởng lợi thế cho lượt chơi hoàn hảo.** Nếu giữ đủ quân thì càng mạnh, mất một người sẽ kéo theo mất trận sau. Đây là vòng khuếch đại, xem [[10-Atoms/11-Game-Concepts/01-Systems-Economy/positive-and-negative-feedback-loops|Feedback Loops]].
3. **Tự lưu liên tục** hoặc bỏ nút tải lại (*Darkest Dungeon*, dòng Souls). Chỉ làm khi game đã công bằng và ổn định.
4. **Đặt luật trong game**, đừng khuyên trong sách hướng dẫn. Người chơi sẽ làm điều game cho phép.

## Bẫy thường gặp
- Hậu quả lâu dài nhưng không gỡ được, cộng với tự lưu: người chơi kẹt trong một ván đã thua.
- Phạt bằng thời gian chết. Đường chạy bộ dài sau mỗi lần thua không làm thất bại có nghĩa hơn.
- Thông báo "bị phát hiện, chơi lại" trong game lén lút. Nó xóa phần hay nhất là lúc chạy trốn.

---

## Đối chiếu trường phái & Nguồn gốc

| Tác giả / Nguồn | Trọng tâm / Định nghĩa riêng | Tọa độ |
| :--- | :--- | :--- |
| **GMTK** · *Playing Past Your Mistakes* | Phổ thất bại (dẫn Tom Francis), vòng kế hoạch và ứng biến (dẫn Clint Hocking), các cách chống tải lại. | [[20-Sources/Video-Essays-and-Talks/game-makers-toolkit-video-series\|GMTK]] · [`0:55`](https://www.youtube.com/watch?v=Go0BQugwGgM&t=55s) [`1:57`](https://www.youtube.com/watch?v=Go0BQugwGgM&t=117s) [`2:41`](https://www.youtube.com/watch?v=Go0BQugwGgM&t=161s) [`4:24`](https://www.youtube.com/watch?v=Go0BQugwGgM&t=264s) [`5:25`](https://www.youtube.com/watch?v=Go0BQugwGgM&t=325s) [`6:37`](https://www.youtube.com/watch?v=Go0BQugwGgM&t=397s) [`7:08`](https://www.youtube.com/watch?v=Go0BQugwGgM&t=428s) |
| **GMTK** · *Redesigning Death* | Năm cách thay "game over": đổi thế giới, để lại hậu quả, nhặt lại xác, đưa cái chết vào truyện, cho cơ hội thứ hai. | [[20-Sources/Video-Essays-and-Talks/game-makers-toolkit-video-series\|GMTK]] · [`0:00`](https://www.youtube.com/watch?v=6WyalnKQIpg&t=0s) [`1:14`](https://www.youtube.com/watch?v=6WyalnKQIpg&t=74s) [`2:05`](https://www.youtube.com/watch?v=6WyalnKQIpg&t=125s) [`2:47`](https://www.youtube.com/watch?v=6WyalnKQIpg&t=167s) [`3:41`](https://www.youtube.com/watch?v=6WyalnKQIpg&t=221s) [`4:45`](https://www.youtube.com/watch?v=6WyalnKQIpg&t=285s) |
| **GMTK** · *How Games Use Feedback Loops* | *Pyre*: thua vẫn được điểm kinh nghiệm, không ai chết, nên truyện đi tiếp với cả hai kết quả. | [[20-Sources/Video-Essays-and-Talks/game-makers-toolkit-video-series\|GMTK]] · [`6:13`](https://www.youtube.com/watch?v=H4kbJObhcHw&t=373s) |
| **MightyNifty** · *The Difficulties of Difficulty* | Thua rồi được thử lại ngay thì vẫn là thử thách; bắt đi lại từ xa thì thành phiền. | [[20-Sources/Video-Essays-and-Talks/small-creators-game-design-essays\|Tản mạn]] · [`16:09`](https://www.youtube.com/watch?v=lElEtqe6jM8&t=969s) |

- **Điểm hội tụ:** cả hai kênh coi thời gian lặp lại là phần phạt tệ nhất.
- **Điểm va chạm (Tension):** MightyNifty muốn **thử lại ngay**. GMTK muốn **không thử lại**, mà sống tiếp với hậu quả. Lối đầu hợp với game luyện tay, lối sau hợp với game lập kế hoạch và kể chuyện tự sinh.
- **Góc nhìn áp dụng của tôi:** _(liên kết sang `50-Synthesis-and-My-Lenses/` khi đã chốt)_

---

## 🔗 Liên kết liên quan
- [[10-Atoms/11-Game-Concepts/06-Balancing-Math/health-and-regeneration-models|Health & Regeneration Models]]
- [[10-Atoms/11-Game-Concepts/03-Player-Psychology/loss-aversion-and-endowment-effect|Loss Aversion & Endowment Effect]]
- [[10-Atoms/11-Game-Concepts/06-Balancing-Math/perceived-fairness|Perceived Fairness]]
- [[30-History-and-Lineages/Genre-Lineages/evolution-of-roguelikes-to-roguelites|Evolution of Roguelikes to Roguelites]]
