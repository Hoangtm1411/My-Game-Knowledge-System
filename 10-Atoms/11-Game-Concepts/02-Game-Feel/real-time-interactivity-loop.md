---
title: "Real-time Interactivity Loop"
aliases:
  - Vòng lặp Tương tác Thời gian thực
  - Action-Feedback Loop
type: concept
section: 10-Atoms
pillar: "02"
status: scaffold
reviewed: false
tags: [game-design, game-feel, kinesthetics]
sources:
  - "Steve Swink – Game Feel (2009)"
  - "Michael Sellers – Advanced Game Design (2018)"
  - "Jesse Schell – The Art of Game Design, 3rd ed. (2020)"
created: 2026-11-29
updated: 2026-12-25
---

# Real-time Interactivity Loop

↑ [[10-Atoms/11-Game-Concepts/02-Game-Feel/{index}|Game Feel & Kinesthetics]]

> [!abstract] Tóm tắt cốt lõi
> **Vòng lặp tương tác thời gian thực** là chu trình ý định, thao tác, thay đổi trong game, phản hồi, rồi ý định mới, quay đủ nhanh để người chơi cảm thấy mình đang **điều khiển liên tục** thay vì ra lệnh rồi chờ. Đây là vòng nhanh nhất trong game và là nền cho mọi vòng chậm hơn.

---

## Một vòng đi qua đâu

```mermaid
flowchart LR
    A["Ý định"] --> B["Cơ bắp"]
    B --> C["Thiết bị nhập"]
    C --> D["Máy tính"]
    D --> E["Thế giới game"]
    E --> F["Màn hình, loa, rung"]
    F --> G["Giác quan"]
    G --> A
```

Designer chỉ chạm trực tiếp được phần từ **máy tính** tới **đầu ra**. Ý định và giác quan nằm trong người chơi, chỉ tác động được gián tiếp: đặt một đồng xu ở mép vực là đặt một ý định vào đầu họ.

## Điều kiện để vòng thành "thời gian thực"
- **Phản hồi đủ nhanh** để người chơi sửa sai khi thao tác còn đang diễn ra. Các ngưỡng số nằm ở [[10-Atoms/13-Foundational-Sciences/Physics-HCI/human-information-processing-thresholds|Human Information Processing Thresholds]].
- **Phản hồi liên tục,** không chỉ một tín hiệu khi kết thúc. *Guitar Hero* phản hồi từng nốt rời, nên Swink xếp nó ngoài game feel dù rất hay.
- **Phản hồi trung thực và hiểu ngay.** Mỗi động từ của người chơi phải có câu trả lời. Phản hồi thiếu hoặc sai lệch dạy họ một mô hình sai về game.

## Vòng nhanh nằm trong vòng chậm

| Vòng | Nhịp điển hình | Câu hỏi của người chơi |
| :--- | :--- | :--- |
| **Hành động và phản hồi** | Dưới một giây | "Mình vừa làm gì?" |
| **Nhận thức ngắn** | Vài giây tới vài phút | "Bước tiếp theo là gì?" |
| **Nhận thức dài** | Cả buổi chơi | "Kế hoạch của mình ra sao?" |
| **Xã hội, cảm xúc, văn hóa** | Nhiều buổi, nhiều tháng | "Chuyện này có nghĩa gì với mình?" |

Khi vòng nhanh chiếm hết [[10-Atoms/11-Game-Concepts/03-Player-Psychology/attentional-hierarchy-and-cognitive-load|sức chú ý]], các vòng chậm không chạy được. Muốn người chơi suy tính, phải chừa quãng nghỉ cho tay.

## Ứng dụng
- **Đóng vòng này trước tiên khi làm prototype.** Chưa có vòng chơi được thì chưa biết gì về game.
- **Thử trong phòng trống.** Nếu di chuyển đơn thuần đã vui, các lớp sau có nền tốt.
- **Phân biệt thử thách với nhiễu.** Mục tiêu rõ, kết quả đoán được, phản hồi tức thì mà vẫn khó là thử thách. Thiếu một trong ba thì cái khó là nhiễu.

---

## Đối chiếu trường phái & Nguồn gốc

| Tác giả / Nguồn | Trọng tâm / Định nghĩa riêng | Tọa độ |
| :--- | :--- | :--- |
| **Steve Swink** · *Game Feel* | Vòng hiệu chỉnh liên tục là điều kiện bắt buộc của game feel; mô hình bảy bước từ người tới máy. | [[20-Sources/Books-and-Courses/steve-swink-game-feel\|Swink]] *(tr. 24, 35–80)* |
| **Michael Sellers** · *Advanced Game Design* | Vòng hành động và phản hồi là tầng nhanh nhất trong sáu tầng tương tác. | [[20-Sources/Books-and-Courses/michael-sellers-advanced-game-design\|Sellers]] *(tr. 121–163, 280–283, 386)* |
| **Jesse Schell** · *The Art of Game Design* | Sáu mối ánh xạ giữa người chơi, thiết bị, giao diện ảo và thế giới game; mục tiêu là cảm giác kiểm soát. | [[20-Sources/Books-and-Courses/jesse-schell-the-art-of-game-design\|Schell]] *(Ch. 15, PDF tr. 443–465)* |

- **Điểm hội tụ:** cả ba coi phản hồi là cách duy nhất game dạy người chơi về chính nó.
- **Điểm va chạm (Tension):** Swink đòi có không gian mô phỏng và điều khiển liên tục thì mới tính. Sellers và Schell xét mọi loại tương tác, kể cả cờ bàn và menu.
- **Góc nhìn áp dụng của tôi:** _(liên kết sang `50-Synthesis-and-My-Lenses/` khi đã chốt)_

---

## 🔗 Liên kết liên quan
- [[10-Atoms/11-Game-Concepts/02-Game-Feel/input-latency-chain|Input Latency Chain]]
- [[10-Atoms/11-Game-Concepts/02-Game-Feel/adsr-response-envelopes|ADSR Response Envelopes]]
- [[10-Atoms/11-Game-Concepts/02-Game-Feel/sensory-polish-and-juice|Sensory Polish & Juice]]
