---
title: "Skill Tree Design"
aliases:
  - Cây kỹ năng
  - Skill Trees
type: concept
section: 10-Atoms
pillar: "06"
status: scaffold
reviewed: false
tags: [game-design, balancing, progression, rpg]
sources:
  - "Game Maker's Toolkit – Building Better Skill Trees (YouTube, 2018)"
  - "Design Doc – What Makes a Good Level Up System? (YouTube, 2020)"
  - "Design Doc – What Makes a Good New Game Plus? (YouTube, 2020)"
created: 2026-12-27
updated: 2026-12-27
---

# Skill Tree Design

↑ [[10-Atoms/11-Game-Concepts/06-Balancing-Math/{index}|Game Balancing & Decision Math]]

> [!abstract] Tóm tắt cốt lõi
> Cây kỹ năng làm hai việc: **nhỏ giọt** độ phức tạp để người mới không ngợp, và cho người chơi **quyết định** mình sẽ trở thành ai. Đa số cây hỏng ở việc thứ hai: mở hết được mọi nhánh thì người chơi chỉ chọn *thứ tự*, không chọn *con đường*.

---

## Bốn thứ một cây tốt mang lại
1. **Nhỏ giọt:** mỗi lúc chỉ học một động tác mới.
2. **Cảm giác lớn lên** so với chính mình lúc đầu.
3. **Xem trước:** nhánh khóa cho thấy điều đang chờ.
4. **Quyết định bên ngoài trận đấu:** chọn build, chọn đánh đổi.

## Chẩn đoán

| Triệu chứng | Nguyên nhân | Cách chữa |
| :--- | :--- | :--- |
| Ai chơi xong cũng giống nhau | Đủ điểm mở hết cây | Ít điểm hơn số ô, hoặc các nhánh loại trừ nhau |
| Mở kỹ năng mà không thấy gì | Mỗi ô cộng vài phần trăm | Mỗi ô thêm một **động từ** hoặc đổi cách dùng động từ cũ |
| Đầu game thấy què quặt | Khóa cả thứ đáng lẽ có sẵn | Trả lại bộ động tác cơ bản, chỉ khóa phần mở rộng |
| Người chơi mở menu rồi đóng lại | Cây quá to, khó hình dung | Ít ô hơn, mỗi ô đáng giá hơn |
| Điểm tới đều dù chơi kiểu gì | Điểm gắn với thời gian | Gắn điểm với khám phá hoặc thử thách |

## Điểm kỹ năng là phần thưởng có hướng
Nơi điểm rơi ra dạy người chơi nên làm gì. Đặt trong góc khuất thì họ khám phá (*Prey*, đền thờ trong *Breath of the Wild*). Cho theo số lần lặp thì họ lặp, như rèn hàng chục con dao trong *Skyrim*.

## Có cần một cái cây không?
Cây bắt người chơi rời thế giới để vào menu. Có thể thay bằng món đồ nhặt được giữa màn (*Downwell*), hoặc để kỹ năng tăng theo chính việc đang làm (*Red Dead Redemption 2*). Chọn cây khi việc **lên kế hoạch** là một phần của cuộc vui.

## Câu hỏi kiểm tra
- Hai người chơi so build với nhau có gì để cãi không?
- Bỏ ô này đi có ai nhận ra không?
- Người chơi có tiếc điều mình *không* chọn không? Tiếc một chút là dấu hiệu tốt.

---

## Đối chiếu trường phái & Nguồn gốc

| Tác giả / Nguồn | Trọng tâm / Định nghĩa riêng | Tọa độ |
| :--- | :--- | :--- |
| **GMTK** · *Building Better Skill Trees* | Bốn lợi ích và các lỗi hay gặp: mở hết được, ô nhàm chán, khóa thứ cơ bản, điểm cho không. | [[20-Sources/Video-Essays-and-Talks/game-makers-toolkit-video-series\|GMTK]] · [`0:31`](https://www.youtube.com/watch?v=wsmEuHa1eL8&t=31s) [`2:11`](https://www.youtube.com/watch?v=wsmEuHa1eL8&t=131s) [`4:05`](https://www.youtube.com/watch?v=wsmEuHa1eL8&t=245s) [`4:51`](https://www.youtube.com/watch?v=wsmEuHa1eL8&t=291s) [`5:27`](https://www.youtube.com/watch?v=wsmEuHa1eL8&t=327s) [`7:13`](https://www.youtube.com/watch?v=wsmEuHa1eL8&t=433s) [`7:44`](https://www.youtube.com/watch?v=wsmEuHa1eL8&t=464s) |
| **Design Doc** · *What Makes a Good Level Up System?* | Bậc thiết kế: cộng số tự động, phân bổ điểm, rồi mới tới cây mở khả năng mới. | [[20-Sources/Video-Essays-and-Talks/design-doc-video-series\|Design Doc]] · [`12:42`](https://www.youtube.com/watch?v=Ae_zvm0-CQU&t=762s) |
| **Design Doc** · *What Makes a Good New Game Plus?* | Cây dài hơn một lượt chơi giữ tiến trình qua nhiều vòng NG+. | [[20-Sources/Video-Essays-and-Talks/design-doc-video-series\|Design Doc]] · [`11:34`](https://www.youtube.com/watch?v=YK7AuOjX0WE&t=694s) |

- **Điểm hội tụ:** cả hai kênh coi ô mở **khả năng mới** hơn hẳn ô cộng số.
- **Điểm va chạm (Tension):** Design Doc thích cây dài nhiều vòng để người chơi rồi sẽ có tất cả. GMTK muốn có thứ **không bao giờ** lấy được, để lựa chọn có trọng lượng. Game chơi lại nhiều lần hợp lối đầu, game một lượt hợp lối sau.
- **Góc nhìn áp dụng của tôi:** _(liên kết sang `50-Synthesis-and-My-Lenses/` khi đã chốt)_

---

## 🔗 Liên kết liên quan
- [[10-Atoms/11-Game-Concepts/06-Balancing-Math/progression-curves-and-diminishing-returns|Progression Curves]]
- [[10-Atoms/11-Game-Concepts/08-UI-UX/onboarding-and-teaching-complexity|Onboarding & Teaching Complexity]]
- [[10-Atoms/11-Game-Concepts/03-Player-Psychology/self-determination-theory-in-games|SDT in Games]]
- [[10-Atoms/11-Game-Concepts/06-Balancing-Math/dominant-strategies-and-counterplay|Dominant Strategies & Counterplay]]
