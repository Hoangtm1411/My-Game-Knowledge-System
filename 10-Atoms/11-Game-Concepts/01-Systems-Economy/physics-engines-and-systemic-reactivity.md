---
title: "Physics Engines & Systemic Reactivity"
aliases:
  - Động cơ Vật lý và Phản ứng Hệ thống
type: concept
section: 10-Atoms
pillar: "01"
status: scaffold
reviewed: false
tags: [game-design, gaming-history, systems-thinking, physics]
sources:
  - "Steve Swink – Game Feel (2009)"
  - "Michael Sellers – Advanced Game Design (2018)"
  - "Jesse Schell – The Art of Game Design, 3rd ed. (2020)"
  - "Game Maker's Toolkit – How Games Do Destruction (YouTube, 2025)"
  - "Game Maker's Toolkit – The Rise of the Systemic Game (YouTube, 2018)"
created: 2026-12-03
updated: 2026-12-27
---

# Physics Engines & Systemic Reactivity

↑ [[10-Atoms/11-Game-Concepts/01-Systems-Economy/{index}|Systems Thinking & Economy]]

> [!abstract] Tóm tắt cốt lõi
> **Phản ứng hệ thống** là khi thế giới game trả lời hành động bằng luật chung thay vì bằng kịch bản viết sẵn cho từng trường hợp. Mô phỏng vật lý là cách phổ biến nhất để có điều đó, nhưng mô phỏng **đúng thật** không phải mục tiêu. Mục tiêu là luật nhất quán, đọc được và tạo ra cảm giác mong muốn.

---

## Hai hướng xây

| | **Từ trên xuống** (*top-down*) | **Từ dưới lên** (*bottom-up*) |
| :--- | :--- | :--- |
| **Cách làm** | Chỉ mô phỏng đúng thứ cần cho cảm giác muốn có | Dựng luật vật lý chung, rồi tìm trò chơi bên trong nó |
| **Ví dụ** | Cú nhảy trong *Super Mario Bros.*: trọng lực lúc rơi mạnh gấp ba lúc lên | Xe và khủng long ragdoll trong *Raptor Safari* |
| **Được** | Kiểm soát chính xác từng cảm giác | Tình huống bất ngờ mà không ai viết trước |
| **Mất** | Ít bất ngờ, thêm tình huống là thêm công | Khó tinh chỉnh, có thể sinh kết quả vô lý |

Hầu hết game trộn cả hai: *Bionic Commando* chỉ mô phỏng trọng lực, còn cú đu dây là chuyển động định sẵn mà vẫn thấy trôi chảy.

## Mô phỏng để có cảm giác, không phải để đúng
- **Gian lận có chủ đích.** Trọng tâm xe đặt ở chỗ không thật, bánh xe thực chất chỉ là các tia dò xuống đất, ma sát ngang khác ma sát dọc để xe cua "ngọt".
- **Tách ý muốn khỏi kết quả.** Lưu riêng vận tốc người chơi muốn và vận tốc thực, khoảng chênh giữa hai số tạo ra độ trượt.
- **Một bộ luật cho mọi thứ.** Khi nhân vật, vật thể và địa hình cùng tuân một luật, người chơi đoán được cả tình huống chưa gặp.
- **Ví dụ thực tế về hướng *top-down*:** [GMTK Platformer Toolkit](https://gmtk.itch.io/platformer-toolkit) (xem thêm bài giải thích mã nguồn [Behind the Code](https://gmtk.itch.io/platformer-toolkit/devlog/395523/behind-the-code)) phơi thẳng các tham số vật lý giả lập để tinh chỉnh cảm giác tay (*Acceleration*, *Deceleration*, *Turn Speed*…). Xem phần minh họa đường cong vận tốc 1D tương tác tại [[10-Atoms/11-Game-Concepts/02-Game-Feel/adsr-response-envelopes|ADSR Response Envelopes]].

## Từ phản ứng tới lối chơi
- **Hành vi chung, tác động cục bộ:** mỗi vật chỉ cần biết phản ứng với tác động loại nào (lửa, nước, lực đẩy), không cần biết ai gây ra. Xem [[10-Atoms/11-Game-Concepts/01-Systems-Economy/system-dynamics-and-parts|System Dynamics & Parts]].
- **Dùng làm nền hay dùng làm trang trí.** Cùng một công nghệ ragdoll, nhiều game bắn súng chỉ dùng để xác ngã cho đẹp. *Ico* dùng nó để dắt tay công chúa, và cả trò chơi dựa trên cú nắm tay đó.
- **Thưởng cho phản ứng.** Khi mọi tương tác vật lý đều có tín hiệu và điểm, người chơi tự đi thử nghiệm.

## Bẫy thường gặp
- Bật engine vật lý rồi mong cảm giác tốt tự đến.
- Cho hai vật giống hệt nhau phản ứng khác nhau. Người chơi mất niềm tin vào luật.
- Để kết quả mô phỏng quyết định một bước bắt buộc của cốt truyện mà không có đường thoát.

---

## Đối chiếu trường phái & Nguồn gốc

| Tác giả / Nguồn | Trọng tâm / Định nghĩa riêng | Tọa độ |
| :--- | :--- | :--- |
| **Steve Swink** · *Game Feel* | Mổ xẻ một chiếc xe mô phỏng và so sánh hai hướng top-down, bottom-up. | [[20-Sources/Books-and-Courses/steve-swink-game-feel\|Swink]] *(tr. 211–215, 235–241, 277–296, 328–333)* |
| **Michael Sellers** · *Advanced Game Design* | Hành vi chung, cục bộ và có tính mô-đun sinh ra hiệu ứng lớn. | [[20-Sources/Books-and-Courses/michael-sellers-advanced-game-design\|Sellers]] *(tr. 277–280)* |
| **Jesse Schell** · *The Art of Game Design* | Công nghệ nền tảng tạo trải nghiệm mới, công nghệ trang trí chỉ làm đẹp cái cũ. | [[20-Sources/Books-and-Courses/jesse-schell-the-art-of-game-design\|Schell]] *(Ch. 29, PDF tr. 797–803)* |
| **GMTK** · *How Games Do Destruction* | Phá hủy có một thang kỹ thuật: tráo mô hình nguyên bằng mô hình vỡ, cắt lưới thật, thân mềm, lưới ô có máu riêng, voxel, và tính lực chịu tải. Làm được không có nghĩa nên làm: tường phá được thì ánh sáng, AI, đường đi và câu đố đều phải làm lại. | [[20-Sources/Video-Essays-and-Talks/game-makers-toolkit-video-series\|GMTK]] · [`1:30`](https://www.youtube.com/watch?v=JZ9GRFD-mSc&t=90s) [`3:29`](https://www.youtube.com/watch?v=JZ9GRFD-mSc&t=209s) [`4:55`](https://www.youtube.com/watch?v=JZ9GRFD-mSc&t=295s) [`6:39`](https://www.youtube.com/watch?v=JZ9GRFD-mSc&t=399s) [`8:10`](https://www.youtube.com/watch?v=JZ9GRFD-mSc&t=490s) [`10:25`](https://www.youtube.com/watch?v=JZ9GRFD-mSc&t=625s) [`16:01`](https://www.youtube.com/watch?v=JZ9GRFD-mSc&t=961s) [`17:40`](https://www.youtube.com/watch?v=JZ9GRFD-mSc&t=1060s) |
| **GMTK** · *The Rise of the Systemic Game* | Cho vật phát ra **kích thích chung** như lửa hay lực đâm, thay vì nhận diện từng vật cụ thể. | [[20-Sources/Video-Essays-and-Talks/game-makers-toolkit-video-series\|GMTK]] · [`6:10`](https://www.youtube.com/watch?v=SnpAAX9CkIc&t=370s) |

- **Điểm hội tụ:** cả bốn đo giá trị của mô phỏng bằng thứ nó mang lại cho người chơi, không bằng độ thật.
- **Điểm va chạm (Tension):** Swink và Sellers bàn cách dựng luật cho đúng cảm giác. GMTK nhấn vào **chi phí lan truyền**: *Teardown* và *Noita* làm được vì cả trò chơi được thiết kế quanh sự phá hủy. [`16:40`](https://www.youtube.com/watch?v=JZ9GRFD-mSc&t=1000s)
- **Góc nhìn áp dụng của tôi:** _(liên kết sang `50-Synthesis-and-My-Lenses/` khi đã chốt)_

---

## 🔗 Liên kết liên quan
- [[10-Atoms/11-Game-Concepts/01-Systems-Economy/state-space-and-emergence|State Space & Emergence]]
- [[10-Atoms/11-Game-Concepts/02-Game-Feel/sensory-polish-and-juice|Sensory Polish & Juice]]
- [[10-Atoms/11-Game-Concepts/05-Level-Spatial/immersive-sim-and-spatial-permeability|Immersive Sim & Spatial Permeability]]
- [[40-Case-Studies-and-Analysis/Game-Case-Studies/case-study-super-mario-64|Case Study: Super Mario 64]]
