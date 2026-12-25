---
title: "Human Information Processing Thresholds"
aliases:
  - Ngưỡng Xử lý Thông tin của Con người
  - Model Human Processor
type: concept
section: 10-Atoms
status: scaffold
reviewed: false
tags: [hci, ergonomics]
sources:
  - "Steve Swink – Game Feel (2009)"
  - "Michael Sellers – Advanced Game Design (2018)"
  - "Jesse Schell – The Art of Game Design, 3rd ed. (2020)"
created: 2026-11-29
updated: 2026-12-25
---

# Human Information Processing Thresholds

↑ [[10-Atoms/13-Foundational-Sciences/Physics-HCI/{index}|Physics, Ergonomics & HCI]]

> [!abstract] Tóm tắt cốt lõi
> Con người mất thời gian để **thấy**, **nghĩ** và **làm**. Cộng ba bước lại được khoảng **240 ms** cho một lần sửa sai. Hai mốc cần nhớ: dưới khoảng **100 ms** thì phản hồi thấy như tức thì, quá khoảng **240 ms** thì cảm giác điều khiển đứt.

Bài này nói về giới hạn của **người**. Độ trễ của **máy** nằm ở [[10-Atoms/11-Game-Concepts/02-Game-Feel/input-latency-chain|Input Latency Chain]].

---

## Ba bộ xử lý

| Bước | Trung bình | Khoảng dao động |
| :--- | :---: | :---: |
| **Tri giác:** nhận ra tín hiệu | ~100 ms | 50–200 ms |
| **Nhận thức:** quyết định | ~70 ms | 30–100 ms |
| **Vận động:** cử động cơ | ~70 ms | 25–170 ms |
| **Tổng một vòng sửa sai** | **~240 ms** | |

Đây là con số trung bình gộp từ nhiều nghiên cứu (mô hình của Card, Moran và Newell), không phải hằng số.

## Thang đọc nhanh cho designer

| Độ trễ phản hồi | Người chơi cảm thấy |
| :---: | :--- |
| ~50 ms | Tức thì |
| ~100 ms | Có trễ nếu để ý, bỏ qua được |
| ~200 ms | Ì |
| > 240 ms | Mất cảm giác điều khiển trực tiếp |
| > 1 giây | Không còn nối kết quả với hành động của mình |

Về hình ảnh, từ khoảng 10 khung/giây não bắt đầu ghép thành chuyển động, 20–30 mới thấy mượt.

## Các giới hạn khác
- **Định luật Fitts:** mục tiêu càng xa và càng nhỏ thì càng lâu mới trỏ trúng. Áp dụng cho nút menu, hồng tâm và điểm đáp.
- **Gộp cụm** (*chunking*): người thạo cờ vây nhìn ra hình, người mới nhìn từng quân. Luyện tập không mở rộng bộ nhớ mà làm mỗi cụm to hơn.

## Ứng dụng
- **Tín hiệu đầu tiên trong vòng 100 ms,** dù hành động đầy đủ kéo dài hơn. Động tác lấy đà vẫn ổn nếu có dấu hiệu lệnh đã nhận.
- **Đòn của kẻ địch cần báo trước dài hơn 240 ms** nếu muốn người chơi *phản ứng*. Ngắn hơn thì họ chỉ còn cách *đoán*.
- **Trễ có chủ đích vẫn được chấp nhận** khi người chơi hiểu cái giá, như chiêu vật khóa nhân vật lâu nhưng sát thương lớn.

## Bẫy thường gặp
- Lấy trung bình làm luật cho mọi người. Tuổi, mệt mỏi và khả năng tiếp cận đẩy các số này lên cao.
- Thử game trên máy của đội rồi quên độ trễ của TV ở nhà người chơi.

---

## Đối chiếu trường phái & Nguồn gốc

| Tác giả / Nguồn | Trọng tâm / Định nghĩa riêng | Tọa độ |
| :--- | :--- | :--- |
| **Steve Swink** · *Game Feel* | Ba bộ xử lý cộng thành vòng 240 ms; 100 ms cho cảm giác liền mạch, 200 ms đã ì. | [[20-Sources/Books-and-Courses/steve-swink-game-feel\|Swink]] *(tr. 36–47)* |
| **Michael Sellers** · *Advanced Game Design* | Dưới 100 ms là tức thì, trễ nhất nên khoảng 250 ms, quá một giây thì mất liên hệ nhân quả. | [[20-Sources/Books-and-Courses/michael-sellers-advanced-game-design\|Sellers]] *(tr. 138–143, 280–283)* |
| **Jesse Schell** · *The Art of Game Design* | Quy tắc một phần mười giây cho giao diện; cảnh báo động tác lấy đà quá dài ở nút nhảy. | [[20-Sources/Books-and-Courses/jesse-schell-the-art-of-game-design\|Schell]] *(Ch. 15, PDF tr. 462)* |

- **Điểm hội tụ:** cả ba gặp nhau ở mốc 100 ms.
- **Điểm va chạm (Tension):** Sellers coi 250 ms là trần chấp nhận được, còn Swink cho rằng 200 ms đã hỏng cảm giác. Game hành động nên theo Swink, game chiến thuật theo Sellers là đủ.
- **Góc nhìn áp dụng của tôi:** _(liên kết sang `50-Synthesis-and-My-Lenses/` khi đã chốt)_

---

## 🔗 Liên kết liên quan
- [[10-Atoms/11-Game-Concepts/02-Game-Feel/real-time-interactivity-loop|Real-time Interactivity Loop]]
- [[10-Atoms/11-Game-Concepts/06-Balancing-Math/frame-data-and-animation-priority|Frame Data & Animation Priority]]
- [[10-Atoms/11-Game-Concepts/03-Player-Psychology/attentional-hierarchy-and-cognitive-load|Attentional Hierarchy & Cognitive Load]]
