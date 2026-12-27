---
title: "Parry & Deflect"
aliases:
  - Phòng thủ căn nhịp
  - Timed Defense
type: concept
section: 10-Atoms
pillar: "06"
status: scaffold
reviewed: false
tags: [game-design, balancing, combat, defense]
sources:
  - "Phê Game – PARRY Vs. DEFLECT: Bạn Đã Thực Sự Hiểu? (YouTube, 2026)"
  - "Bind – So this is why everyone loves Sekiro (YouTube, 2026)"
  - "crt_craig – An Ode to Hack & Slash (YouTube, 2026)"
  - "Game Maker's Toolkit – What Makes a Good Combat System? (YouTube, 2018)"
created: 2026-12-25
updated: 2026-12-27
---

# Parry & Deflect

↑ [[10-Atoms/11-Game-Concepts/06-Balancing-Math/{index}|06 · Game Balancing & Decision Math]]

> [!abstract] Tóm tắt cốt lõi
> **Parry** và **Deflect** là hai dạng phòng thủ căn nhịp: người chơi bỏ thế đỡ an toàn để bấm đúng một cửa sổ frame rất ngắn, đổi lại giành được quyền chủ động. Khác biệt nằm ở chỗ đòn phòng thủ có cắt đứt chuỗi tấn công của đối thủ hay không.

---

## Phân biệt hai cơ chế

Cả hai đều biến phòng thủ thành công cụ cướp quyền chủ động bằng cách bấm trong cửa sổ frame cực ngắn trước khi đòn chạm tới, nhưng khác nhau ở tác động lên nhịp đánh của đối thủ:
- **Parry:** Triệt tiêu đòn đánh, ngắt thẳng chuỗi combo của địch và mở cửa sổ phản công chí mạng (*riposte* / lợi thế frame lớn — ví dụ *Street Fighter III*, *Dark Souls*).
- **Deflect:** Gạt hoặc bẻ hướng đòn đánh/đạn bay mà **không nhất thiết ngắt chuỗi combo** của địch; người chơi phải đọc và đỡ liên hoàn cả chuỗi để tích thanh phá thế (*Posture* trong *Sekiro*, *Spirit Gauge* trong *Wo Long*).

---

## Đòn bẩy thiết kế
- **Độ rộng cửa sổ:** Cửa sổ càng hẹp thì phần thưởng càng phải lớn. Một số game thu hẹp cửa sổ khi người chơi bấm liên tục, hoặc cho tự chỉnh độ rộng như một tùy chọn độ khó.
- **Cái giá khi hụt:** Nếu hụt mà không mất gì, parry trở thành lựa chọn áp đảo và thế đỡ thường mất nghĩa.
- **Tín hiệu báo đòn:** Phòng thủ căn nhịp chỉ công bằng khi pha khởi động của đòn địch đủ rõ để đọc.

---

## Nguồn & Đối chiếu

| Tác giả / Nguồn | Trọng tâm / Định nghĩa riêng | Tọa độ |
| :--- | :--- | :--- |
| **Phê Game** | Phân biệt gốc từ đấu kiếm, các cột mốc lịch sử và biến thể hiện đại của *Parry vs. Deflect*. | [[20-Sources/Video-Essays-and-Talks/phe-game-video-series|Phê Game (Tập 6)]] |
| **Bind** · *Sekiro* | Trải nghiệm người mới: thói quen lùi và né từ *Dark Souls* cản việc học đỡ đòn. Đỡ tại chỗ khiến trận đấu mang tính đối đầu hơn né. | [[20-Sources/Video-Essays-and-Talks/small-creators-game-design-essays\|Tản mạn]] · [`2:14`](https://www.youtube.com/watch?v=rZCOp52gj-Y&t=134s) [`25:38`](https://www.youtube.com/watch?v=rZCOp52gj-Y&t=1538s) |
| **crt_craig** · *Ode to Hack & Slash* | *Metal Gear Rising* bỏ nút đỡ riêng: gạt cần về phía đòn đánh cùng lúc bấm tấn công, nên phòng thủ vẫn là tiến lên. | [[20-Sources/Video-Essays-and-Talks/small-creators-game-design-essays\|Tản mạn]] · [`53:58`](https://www.youtube.com/watch?v=DtY4G54RkXE&t=3238s) [`54:10`](https://www.youtube.com/watch?v=DtY4G54RkXE&t=3250s) |
| **GMTK** · *What Makes a Good Combat System?* | Đỡ chuẩn dễ **lấn át** mọi cách phòng thủ khác. Bốn cách hãm: cửa sổ hẹp, phạt khi hụt, giới hạn số lần, và không cho giết địch chỉ bằng một cú đỡ. | [[20-Sources/Video-Essays-and-Talks/game-makers-toolkit-video-series\|GMTK]] · [`8:29`](https://www.youtube.com/watch?v=8X4fx-YncqA&t=509s) [`9:05`](https://www.youtube.com/watch?v=8X4fx-YncqA&t=545s) |

- **Điểm hội tụ:** phòng thủ căn nhịp giữ người chơi ở gần địch thay vì chạy ra xa.
- **Điểm va chạm (Tension):** game có thể dạy đỡ đòn bằng một nút riêng (*Sekiro*) hoặc giấu nó trong động tác tấn công (*Metal Gear Rising*). Cách sau nhịp hơn nhưng khó khám phá hơn.

---

## 🔗 Liên kết liên quan
- [[10-Atoms/11-Game-Concepts/06-Balancing-Math/frame-data-and-animation-priority|Frame Data & Animation Priority]]
- [[10-Atoms/11-Game-Concepts/06-Balancing-Math/hitbox-and-hurtbox|Hitbox & Hurtbox]]
- [[10-Atoms/11-Game-Concepts/06-Balancing-Math/triangularity-and-meaningful-risk|Triangularity & Meaningful Risk]]
