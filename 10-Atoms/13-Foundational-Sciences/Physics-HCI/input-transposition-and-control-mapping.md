---
title: "Input Transposition & Control Mapping"
aliases:
  - Ánh xạ Điều khiển
  - Control Mapping
type: concept
section: 10-Atoms
status: scaffold
reviewed: false
tags: [hci, ergonomics]
sources:
  - "Steve Swink – Game Feel (2009)"
  - "Jesse Schell – The Art of Game Design, 3rd ed. (2020)"
  - "Michael Sellers – Advanced Game Design (2018)"
created: 2026-11-29
updated: 2026-12-25
---

# Input Transposition & Control Mapping

↑ [[10-Atoms/13-Foundational-Sciences/Physics-HCI/{index}|Physics, Ergonomics & HCI]]

> [!abstract] Tóm tắt cốt lõi
> **Ánh xạ điều khiển** quyết định một cử động của tay **biến thành cái gì** trong game: một vị trí, một vận tốc, một lực, hay một thay đổi trong luật mô phỏng. Cùng một cần analog, đổi ánh xạ là đổi hẳn cảm giác. Vì thế độ nhạy mà người chơi cảm nhận là **tích của thiết bị và phản hồi**, không nằm riêng ở bên nào.

---

## Cử động của tay biến thành gì

| Ánh xạ tới | Cảm giác | Ví dụ |
| :--- | :--- | :--- |
| **Vị trí** | Chính xác, cứng, tức thì | Con trỏ chuột |
| **Vận tốc** | Mềm hơn, còn dễ đoán | Nhân vật *Super Mario 64* theo độ nghiêng của cần |
| **Lực** | Trơn, có quán tính, phải lường trước | Tàu trong *Asteroids* |
| **Góc xoay** | Rời khỏi hướng di chuyển, sinh ra kỹ năng mới | Xoay tàu *Asteroids* trong khi vẫn trôi |
| **Tham số mô phỏng** | Đổi luật tạm thời | Drift trong *Mario Kart*: nút bấm đổi ma sát |
| **Hoạt ảnh hoặc vật thể** | Rời rạc, có cam kết | Ra đòn, bắn đạn |

## Đọc thiết bị trước khi ánh xạ
- **Rời rạc hay liên tục?** Nút có hai trạng thái, cần analog có hàng trăm.
- **Bao nhiêu chiều?** Cần hai chiều hợp với thứ có hai chiều.
- **Đo vị trí hay đo lực?** Chuột đo vị trí, nút bóp đo lực hoặc hành trình.
- **Sờ vào thế nào?** Độ nặng, lò xo và vật liệu của tay cầm cũng là một phần của game feel.

## Tích của hai độ nhạy

| | Phản hồi đơn giản | Phản hồi nhiều sắc thái |
| :--- | :--- | :--- |
| **Thiết bị đơn giản** | Cứng, dễ học | *Super Mario Bros.*: vài nút, rất nhiều kiểu nhảy |
| **Thiết bị nhạy** | Lãng phí: cử động tinh tế mà game chỉ hiểu "có" hoặc "không" | Sâu, khó học |

Ô **lãng phí** là lỗi phổ biến của điều khiển cử chỉ: người chơi vung tay đủ kiểu, nhân vật luôn chém cùng một nhát.

## Nguyên tắc
- **Ánh xạ tự nhiên:** hướng của tay khớp hướng trên màn hình, bố trí nút khớp bố trí hành động.
- **Tránh nhập nhằng.** Hai lệnh gần giống tổ hợp nút thì người chơi nhận kết quả họ không định làm.
- **Đổi nghĩa theo ngữ cảnh có giới hạn.** Một nút làm nhiều việc thì mỗi chế độ phải trông khác hẳn nhau.
- **Rút ngắn khoảng cách nghĩa:** biểu tượng thanh kiếm dễ hiểu hơn chữ "W".
- **Khoảng cách điều khiển cũng là lối chơi.** Dễ hoàn toàn thì không còn kỹ năng để luyện. Giữ cái khó ở chỗ thú vị, bỏ cái khó ở chỗ vụn vặt.

---

## Đối chiếu trường phái & Nguồn gốc

| Tác giả / Nguồn | Trọng tâm / Định nghĩa riêng | Tọa độ |
| :--- | :--- | :--- |
| **Steve Swink** · *Game Feel* | Đo thiết bị ở ba tầng, liệt kê các đích ánh xạ, và khái niệm độ nhạy ảo. | [[20-Sources/Books-and-Courses/steve-swink-game-feel\|Swink]] *(tr. 53, 101–137, 194–196, 321–328)* |
| **Jesse Schell** · *The Art of Game Design* | Nhập liệu đi thẳng vào thế giới game hoặc qua lớp giao diện ảo; hạn chế và phân biệt rõ các chế độ. | [[20-Sources/Books-and-Courses/jesse-schell-the-art-of-game-design\|Schell]] *(Ch. 15, PDF tr. 444–449, 467–468, 476–478)* |
| **Michael Sellers** · *Advanced Game Design* | Hai khoảng cách từ ý định tới thao tác: khoảng cách nghĩa và khoảng cách cử động. | [[20-Sources/Books-and-Courses/michael-sellers-advanced-game-design\|Sellers]] *(tr. 125–126)* |

- **Điểm hội tụ:** ánh xạ tốt thì người chơi quên thiết bị.
- **Điểm va chạm (Tension):** Sellers và Schell muốn thu hẹp khoảng cách từ ý định tới hành động. Swink nhắc rằng game cần **giữ lại một phần** khoảng cách đó, vì vượt qua nó chính là kỹ năng.
- **Góc nhìn áp dụng của tôi:** _(liên kết sang `50-Synthesis-and-My-Lenses/` khi đã chốt)_

---

## 🔗 Liên kết liên quan
- [[10-Atoms/11-Game-Concepts/02-Game-Feel/input-sensitivity-and-filtering|Input Sensitivity & Filtering]]
- [[10-Atoms/11-Game-Concepts/02-Game-Feel/adsr-response-envelopes|ADSR Response Envelopes]]
- [[10-Atoms/11-Game-Concepts/02-Game-Feel/tactile-metaphors-and-proprioception|Tactile Metaphors & Proprioception]]
