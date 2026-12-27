---
title: "Camera Design"
aliases:
  - Thiết kế camera
  - Game Camera
type: concept
section: 10-Atoms
pillar: "02"
status: scaffold
reviewed: false
tags: [game-design, game-feel, camera]
sources:
  - "Game Maker's Toolkit – The Challenge of Cameras (YouTube, 2019)"
  - "Jesse Schell – The Art of Game Design, 3rd ed. (2020)"
  - "Peter Field – Spatial Communication in Level Design (Develop Digital, YouTube, 2020)"
created: 2026-12-27
updated: 2026-12-27
---

# Camera Design

↑ [[10-Atoms/11-Game-Concepts/02-Game-Feel/{index}|Game Feel & Kinesthetics]]

> [!abstract] Tóm tắt cốt lõi
> Camera quyết định người chơi **biết gì** và **cảm thấy gì**. Hai việc đó hay kéo ngược nhau: camera sát vai cho cảm giác thân mật nhưng giấu mất kẻ địch sau lưng. Chọn camera theo **việc người chơi phải làm**, rồi thiết kế phần còn lại của game để bù chỗ nó che.

---

## Đánh đổi theo khoảng cách

| Camera | Cho | Lấy đi | Hợp với |
| :--- | :--- | :--- | :--- |
| **Cố định** | Khung hình dàn dựng, giấu thứ đáng sợ ngay trước mặt | Điều khiển rối khi đổi góc | Kinh dị cổ điển |
| **Sát vai** | Thân mật, nặng đòn, đi sát câu chuyện | Tầm nhìn quanh mình | Hành động điện ảnh, bắn súng |
| **Lùi xa** | Thấy cả đám địch, đọc được vị trí | Cảm giác to lớn | Chặt chém nhiều địch, combo |
| **Góc nhìn thứ nhất** | Là chính nhân vật, đo khoảng cách bằng mắt | Không thấy thân mình | Bắn súng, chạy nhảy kiểu *Mirror's Edge* |

## Đã chọn góc thì phải bù
Bản *God of War* 2018 kéo camera sát vai rồi vá từng lỗ hổng: mũi tên báo địch phía sau, Atreus gọi to, địch ngoài khung hình bớt hung hãn, đòn đánh tự hút tới mục tiêu, địch bị hất lên không bay quá cao. Danh sách đó là **giá thật** của một góc máy.

Câu hỏi khi đổi góc: *Thứ gì vừa biến khỏi khung hình, và người chơi biết nó bằng cách nào?*

## Camera động
- **Đổi theo ngữ cảnh:** lùi ra khi nhiều địch, tiến vào khi kết liễu (*Batman: Arkham*).
- **Mượn góc của thể loại khác:** kéo sang ngang như game đối kháng khi gặp trùm (*Bayonetta*).
- **Ưu tiên quyền điều khiển.** Camera tự xoay lúc người chơi đang ngắm là cướp tay lái.

## Bẫy thường gặp
- Chọn góc vì ảnh quảng cáo đẹp rồi mới thiết kế trận đánh.
- Phòng làm đúng tỷ lệ đời thật, camera thứ ba đâm vào tường. Phòng trong game phải rộng hơn thật.
- Chiếm quyền camera để khoe cảnh giữa lúc đang nguy hiểm.

---

## Đối chiếu trường phái & Nguồn gốc

| Tác giả / Nguồn | Trọng tâm / Định nghĩa riêng | Tọa độ |
| :--- | :--- | :--- |
| **GMTK** · *The Challenge of Cameras* | Thẩm mỹ và lối chơi kéo hai đầu; *God of War* 2018 và những thứ phải bù; camera động. | [[20-Sources/Video-Essays-and-Talks/game-makers-toolkit-video-series\|GMTK]] · [`0:38`](https://www.youtube.com/watch?v=bHdi5Ar8GXw&t=38s) [`1:12`](https://www.youtube.com/watch?v=bHdi5Ar8GXw&t=72s) [`2:50`](https://www.youtube.com/watch?v=bHdi5Ar8GXw&t=170s) [`4:56`](https://www.youtube.com/watch?v=bHdi5Ar8GXw&t=296s) [`6:14`](https://www.youtube.com/watch?v=bHdi5Ar8GXw&t=374s) [`7:26`](https://www.youtube.com/watch?v=bHdi5Ar8GXw&t=446s) [`8:22`](https://www.youtube.com/watch?v=bHdi5Ar8GXw&t=502s) [`10:11`](https://www.youtube.com/watch?v=bHdi5Ar8GXw&t=611s) [`11:22`](https://www.youtube.com/watch?v=bHdi5Ar8GXw&t=682s) |
| **Jesse Schell** · *The Art of Game Design* | Góc nhìn thứ ba làm phòng thấy chật, nên phóng to phòng nhiều hơn đồ đạc. Camera là một phần của lớp giao diện ảo, phải phục vụ cảm giác kiểm soát. | [[20-Sources/Books-and-Courses/jesse-schell-the-art-of-game-design\|Schell]] *(Ch. 15, PDF tr. 441–455; Ch. 21, tr. 662–671)* |
| **Peter Field** · *Spatial Communication* | Đặt điểm thắt để biết trước camera sẽ ở đâu, dàn cảnh mà không cướp quyền điều khiển. | [[20-Sources/Video-Essays-and-Talks/small-creators-game-design-essays\|Tản mạn]] · [`20:09`](https://www.youtube.com/watch?v=AKeUZVikPV8&t=1209s) |

- **Điểm hội tụ:** cả ba coi camera và không gian là **một** bài toán. Đổi cái này phải đổi cái kia.
- **Điểm va chạm (Tension):** GMTK chấp nhận mất tầm nhìn để đổi lấy cảm xúc, miễn là có bù. Schell nghiêng về kiểm soát trước, đẹp sau.
- **Góc nhìn áp dụng của tôi:** _(liên kết sang `50-Synthesis-and-My-Lenses/` khi đã chốt)_

---

## 🔗 Liên kết liên quan
- [[10-Atoms/11-Game-Concepts/05-Level-Spatial/spatial-metrics-and-avatar-kinetics|Spatial Metrics & Avatar Kinetics]]
- [[10-Atoms/11-Game-Concepts/02-Game-Feel/screen-shake|Screen Shake]]
- [[10-Atoms/11-Game-Concepts/08-UI-UX/diegetic-ui-and-information-channels|Diegetic UI & Information Channels]]
- [[30-History-and-Lineages/Eras-and-Turning-Points/the-16-to-32-bit-jump-and-camera-crisis|The 16-to-32-Bit Jump & Camera Crisis]]
