---
title: "Sensory Polish & Juice"
type: concept
section: 10-Atoms
pillar: "02"
status: scaffold
reviewed: false
tags: [game-design, game-feel, kinesthetics]
sources:
  - "Masahiro Sakurai on Creating Games (G-2, G-9, H-1, H-3, H-6, H-08, I-2, I-09)"
  - "Game Maker's Toolkit – Secrets of Game Feel and Juice (YouTube, 2015)"
  - "Game Maker's Toolkit – What Makes a Good Combat System? (YouTube, 2018)"
created: 2026-11-29
updated: 2026-12-27
---

# Sensory Polish & Juice

↑ [[10-Atoms/11-Game-Concepts/02-Game-Feel/{index}|02 · Game Feel & Kinesthetics]]

> [!abstract] Tóm tắt cốt lõi
> **Juice** (phản hồi giác quan phi mô phỏng) là tổng hòa các lớp phóng đại về hoạt ảnh, hiệu ứng thị giác và âm thanh đi kèm tương tác. Juice không thay đổi luật chơi cốt lõi, nhưng biến các thao tác cơ bản thành cảm giác có sức sống, có độ nảy và thỏa mãn vượt xa mô phỏng vật lý thuần túy.

---

## Ba trụ cột cấu thành Juice

### 1. Phóng đại hoạt ảnh (Animation Exaggeration)
- **Đẩy quá tay để đọc rõ ở kích thước nhỏ:** Nhân vật trong game thường chỉ chiếm một phần nhỏ màn hình và hành động diễn ra trong vài phần mười giây. Vì vậy, lỗi thường gặp không phải là "làm quá lố" mà là **chưa đủ mạnh** để mắt người bắt được hình khối (*silhouette*) và lực đánh.
- **Khai thác phép co giãn (*Squash & Stretch*):** Trong 3 phép biến đổi đồ họa cơ bản (*translation*, *rotation*, *scaling*), *scaling* thường bị bỏ quên nhất. Chỉ cần thêm nén – giãn theo trục vận động (như bóng nảy, nhân vật lấy đà nhảy, nút UI nảy khi bấm), vật thể lập tức có cảm giác đàn hồi và sờ nắm được.

### 2. Hiệu ứng thị giác có cấu trúc (Visual Effects)
- **Tương phản thay vì chỉ cộng sáng (*Additive Blending*):** Hòa trộn cộng làm hiệu ứng sáng lên về phía màu trắng nên dễ chìm nghỉm trên nền sáng. Hiệu ứng rõ nét cần có tương phản màu/sắc độ để "bật" (*pop*) khỏi hậu cảnh.
- **Cấu trúc vụ nổ 3 nhịp (*Flash → Blast → Smoke*):** Thay vì chỉ phun một đám lửa đơn điệu, tách biến cố mạnh thành 3 pha nối tiếp: **lóe sáng tức thì (Flash)** báo hiệu va chạm → **khối nổ mở rộng (Blast)** truyền tải quy mô → **tan thành khói (Smoke)** xả nhịp và tạo dư âm.
- **Vệt chuyển động (*Motion / Blade Trails*):** Dùng dải polygon quét theo quỹ đạo vũ khí hoặc vệt mờ mở rộng cho đấm/đá giúp mắt người nối được quỹ đạo của các đòn tốc độ cao giữa các frame.
- **Dấu điểm chạm (*Hit Marks*):** Tia lửa, vòng sóng hoặc vệt máu bật ra tại đúng tọa độ va chạm đóng vai trò xác nhận cú đánh đã trúng và truyền tải mức độ sát thương. Kích thước và độ hoành tráng của hit mark phải tỷ lệ thuận với lực đánh, đồng thời khớp với ngôn ngữ mỹ thuật chung của game.

### 3. Âm thanh phản hồi (Audio Feedback)
- **Phân cấp âm lượng theo mức độ liên quan:** Trong khung cảnh hỗn loạn, âm thanh càng ảnh hưởng trực tiếp tới người chơi (trúng đòn, hạ gục, cảnh báo nguy hiểm) càng phải nổi trội hơn âm thanh nền.
- **Thiết kế dạng sóng cắt xuyên hỗn âm (*Strong Attack, Light Reverb*):** Khi nhiều âm thanh chồng chéo cùng lúc (đặc biệt trong game nhiều người chơi), SFX va chạm nên có **đầu âm (attack) ngắn, đập đỉnh gắt** để tách bạch khỏi nền, và **đuôi vang (reverb) gọn, nhẹ** để không làm đục các tiếng tiếp theo.

---

## Giới hạn cần tránh

- **Nhiễu thị giác (Visual Clutter):** Juice quá dày đặc mà thiếu phân cấp sẽ che mất hitbox, đạn bay hoặc tín hiệu né đòn — làm hại khả năng đọc trạng thái game (*readability*).
- **Juice không cứu được core loop rỗng:** Phản hồi giác quan chỉ khuếch đại niềm vui của một cơ chế đã vững; nó không thể thay thế chiều sâu quyết định.

---

## Nguồn & Đối chiếu

- **Masahiro Sakurai:** Bàn về phóng đại chuyển động ([G-2](https://www.youtube.com/watch?v=zNBKzLzDKtM)), *Squash & Stretch* ([G-9](https://www.youtube.com/watch?v=Sm0LAm4sJKc)), vượt qua giới hạn *Additive Blending* ([H-1](https://www.youtube.com/watch?v=kcYDrtRvuKg)), công thức vụ nổ 3 nhịp ([H-3](https://www.youtube.com/watch?v=ZDopYzDX-Jg)), *Hit Marks* ([H-6](https://www.youtube.com/watch?v=B-P4ysHSjCg)), *Blade Trails* ([H-08](https://www.youtube.com/watch?v=X0GdWg2Q7z8)) và phân cấp/dạng sóng âm thanh ([I-2](https://www.youtube.com/watch?v=qKjD5qbLUeI), [I-09](https://www.youtube.com/watch?v=-nWjT49-cds)) — xem tại [[20-Sources/Video-Essays-and-Talks/masahiro-sakurai-on-creating-games|Masahiro Sakurai on Creating Games (G-2, G-9, H-1, H-3, H-6, H-08, I-2, I-09)]].
- **GMTK, *Secrets of Game Feel and Juice*:** làm đúng chuyển động trước, trang trí sau. Đội *Super Mario 64* tinh chỉnh cách Mario di chuyển trước khi dựng màn. Danh sách phụ gia: rung màn hình, dừng khung, giật lùi, vỏ đạn và xác địch ở lại. [`0:00`](https://www.youtube.com/watch?v=216_5nu4aVQ&t=0s) [`2:10`](https://www.youtube.com/watch?v=216_5nu4aVQ&t=130s) Xem [[20-Sources/Video-Essays-and-Talks/game-makers-toolkit-video-series|GMTK]].
- **GMTK, *What Makes a Good Combat System?*:** cú đánh có lực nhờ nhiều lớp cùng lúc: hoạt ảnh địch giật, âm thanh, dừng khung, camera. [`13:56`](https://www.youtube.com/watch?v=8X4fx-YncqA&t=836s)
- **Điểm hội tụ:** Sakurai và GMTK đều coi các lớp này là **khuếch đại**. Bỏ hết đi mà game không vui thì vấn đề nằm ở chỗ khác.

---

## 🔗 Liên kết liên quan
- [[10-Atoms/11-Game-Concepts/02-Game-Feel/hitstop-and-screen-shake|Hitstop]]
- [[10-Atoms/11-Game-Concepts/02-Game-Feel/screen-shake|Screen Shake]]
- [[10-Atoms/11-Game-Concepts/02-Game-Feel/tactile-metaphors-and-proprioception|Tactile Metaphors & Proprioception]]
- [[40-Case-Studies-and-Analysis/Game-Case-Studies/case-study-celeste|Case Study – Celeste]]
