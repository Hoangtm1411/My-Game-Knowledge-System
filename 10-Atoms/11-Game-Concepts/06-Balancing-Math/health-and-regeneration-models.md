---
title: "Health & Regeneration Models"
aliases:
  - Hệ thống máu
  - Hồi máu tự động
  - Health Systems
type: concept
section: 10-Atoms
pillar: "06"
status: scaffold
reviewed: false
tags: [game-design, balancing, combat, health]
sources:
  - "Game Maker's Toolkit – How Games Do Health (YouTube, 2016)"
  - "Game Maker's Toolkit – How Game Designers Protect Players From Themselves (YouTube, 2017)"
  - "MightyNifty – The Difficulties of Difficulty in Video Games (YouTube, 2022)"
  - "Eddventure – Could There Ever Be a Fourth Core Character Class? (YouTube, 2024)"
created: 2026-12-27
updated: 2026-12-27
---

# Health & Regeneration Models

↑ [[10-Atoms/11-Game-Concepts/06-Balancing-Math/{index}|Game Balancing & Decision Math]]

> [!abstract] Tóm tắt cốt lõi
> Thanh máu là **ngân sách cho lỗi**: người chơi được sai bao nhiêu lần trước khi thua. Cách nạp lại ngân sách đó quyết định họ chơi liều hay chơi thủ. Vì vậy chọn hệ thống máu là chọn **hành vi**, không chỉ là chọn con số.

---

## Ba mô hình nền

| Mô hình | Cách nạp | Được | Mất |
| :--- | :--- | :--- | :--- |
| **Bền** | Nhặt, uống, tới trạm nghỉ | Căng kéo dài, có lý do khám phá, bẫy nhỏ vẫn đau | Dễ kẹt ở trạng thái gần chết |
| **Tự hồi** | Núp vài giây là đầy | Giữ đà, thiết kế trận nào cũng biết người chơi đang đầy máu | Không có hậu quả dài, mọi thứ phải đủ sức giết ngay |
| **Chia đoạn** | Tự hồi tới hết đoạn hiện tại | Ở giữa hai loại trên | Thêm một luật phải học |

Máu tự hồi lan rộng khi game bắn súng chuyển sang súng **trúng tức thì**. Đạn không né được thì mất máu không còn là lỗi của người chơi, nên trả lại máu là công bằng. Suy ra: nếu mọi đòn đều né được, lý do gốc của máu tự hồi không còn.

## Máu như đòn bẩy hành vi
- **Muốn người chơi lao vào:** trả máu cho việc áp sát, như cú kết liễu trong *DOOM* hay lấy lại máu bằng phản đòn trong *Bloodborne*.
- **Muốn họ cân nhắc:** biến máu thành **tiền**. *F-Zero* đổi máu lấy tốc độ, *Bloodborne* đổi máu lấy đạn, *The Binding of Isaac* bắt trả máu để mở cửa.
- **Muốn họ thấy mình yếu đi:** mất máu thì mất khả năng, như Mario nhỏ lại và không phá được gạch.

## Phép thử
- **Không trúng đòn nào có qua được không?** Nhóm làm *Castlevania* từng đòi người lập trình trùm phải tự hạ trùm đó mà không dính đòn. Nếu không ai làm được thì thanh máu đang che một lỗi thiết kế.
- **Lúc còn ít máu, người chơi làm gì?** Núp chờ là dấu hiệu nhịp game đang vỡ.
- **Nhân đôi máu địch thì trận khó hơn hay chỉ dài hơn?** Thường là dài hơn.

## Bẫy thường gặp
- Chọn máu tự hồi vì "ai cũng làm vậy".
- Máu bền mà không rải đủ chỗ hồi, người chơi lưu game lúc còn một vạch rồi kẹt.
- Trả máu quá hào phóng cho đòn áp sát, chỉ còn đúng một cách chơi.

---

## Đối chiếu trường phái & Nguồn gốc

| Tác giả / Nguồn | Trọng tâm / Định nghĩa riêng | Tọa độ |
| :--- | :--- | :--- |
| **GMTK** · *How Games Do Health* | Ngân sách lỗi, nguồn gốc của máu tự hồi, mô hình lai, máu làm tiền tệ. | [[20-Sources/Video-Essays-and-Talks/game-makers-toolkit-video-series\|GMTK]] · [`1:38`](https://www.youtube.com/watch?v=4AEKbBF3URE&t=98s) [`2:08`](https://www.youtube.com/watch?v=4AEKbBF3URE&t=128s) [`3:39`](https://www.youtube.com/watch?v=4AEKbBF3URE&t=219s) [`4:34`](https://www.youtube.com/watch?v=4AEKbBF3URE&t=274s) [`5:58`](https://www.youtube.com/watch?v=4AEKbBF3URE&t=358s) |
| **GMTK** · *How Game Designers Protect Players From Themselves* | Dùng máu để kéo người chơi về phía địch: *DOOM*, *Bloodborne*. | [[20-Sources/Video-Essays-and-Talks/game-makers-toolkit-video-series\|GMTK]] · [`4:15`](https://www.youtube.com/watch?v=7L8vAGGitr8&t=255s) |
| **Eddventure** · *Fourth Core Character Class* | Ba vai công, thủ, hỗ trợ tồn tại vì đều xoay quanh máu: gây, chặn, hồi. | [[20-Sources/Video-Essays-and-Talks/small-creators-game-design-essays\|Tản mạn]] · [`11:17`](https://www.youtube.com/watch?v=IcZeFfT9ycM&t=677s) |
| **MightyNifty** · *The Difficulties of Difficulty* | Tăng gấp đôi máu địch chỉ làm trận dài gấp đôi. | [[20-Sources/Video-Essays-and-Talks/small-creators-game-design-essays\|Tản mạn]] · [`4:51`](https://www.youtube.com/watch?v=lElEtqe6jM8&t=291s) |

- **Điểm hội tụ:** không nguồn nào coi máu là con số trung tính; nó kéo theo vai trò, nhịp và phong cách chơi.
- **Điểm va chạm (Tension):** máu bền tạo căng thẳng dài hạn nhưng phạt chồng lên người đang yếu. Máu tự hồi xóa vòng xoáy đó, và xóa luôn sự căng thẳng.
- **Góc nhìn áp dụng của tôi:** _(liên kết sang `50-Synthesis-and-My-Lenses/` khi đã chốt)_

---

## 🔗 Liên kết liên quan
- [[10-Atoms/11-Game-Concepts/06-Balancing-Math/failure-spectrum-and-consequence|Failure Spectrum & Consequence]]
- [[10-Atoms/11-Game-Concepts/06-Balancing-Math/dominant-strategies-and-counterplay|Dominant Strategies & Counterplay]]
- [[10-Atoms/11-Game-Concepts/01-Systems-Economy/virtual-faucets-drains-and-inflation|Virtual Faucets & Drains]]
- [[10-Atoms/11-Game-Concepts/06-Balancing-Math/boss-complexity-demand-and-depth|Boss Complexity, Demand & Depth]]
