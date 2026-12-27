---
title: "Input vs. Output Randomness"
aliases:
  - Ngẫu nhiên đầu vào và đầu ra
  - Pre-luck & Post-luck
  - Information Horizon
type: concept
section: 10-Atoms
pillar: "06"
status: scaffold
reviewed: false
tags: [game-design, balancing, randomness, decision-making]
sources:
  - "Game Maker's Toolkit – The Two Types of Random in Game Design (YouTube, 2020)"
  - "Design Doc – What Makes A Good Luck Mechanic? (YouTube, 2024)"
  - "Michael Sellers – Advanced Game Design (2018)"
created: 2026-12-27
updated: 2026-12-27
---

# Input vs. Output Randomness

↑ [[10-Atoms/11-Game-Concepts/06-Balancing-Math/{index}|Game Balancing & Decision Math]]

> [!abstract] Tóm tắt cốt lõi
> Câu hỏi quan trọng nhất về may rủi là nó xảy ra **trước hay sau** khi người chơi quyết định. **Đầu vào** (*input randomness*): bốc bài, sinh bản đồ, rồi mới tính nước đi. **Đầu ra** (*output randomness*): ra lệnh bắn rồi máy mới đổ xúc xắc trúng hay trượt. Loại đầu hỏi "bạn ứng biến giỏi không", loại sau hỏi "bạn chịu rủi ro giỏi không".

---

## So sánh

| | Đầu vào | Đầu ra |
| :--- | :--- | :--- |
| **Thứ tự** | Ngẫu nhiên → quyết định | Quyết định → ngẫu nhiên |
| **Kiểm tra** | Đọc tình huống, thích nghi | Ước lượng rủi ro, có kế hoạch dự phòng |
| **Ví dụ** | Bài trên tay trong *Slay the Spire*, bản đồ *Spelunky* | Tỷ lệ bắn trúng trong *XCOM* |
| **Khi thua, người chơi nói** | "Mình xử lý dở" hoặc "bốc tệ quá" | "Game gian lận" |
| **Hỏng khi** | Khởi đầu may mắn quyết định luôn kết quả | Một lần xui xóa sạch kế hoạch tốt |

## Đường chân trời thông tin
Người chơi chiến lược cần **không thấy hết tương lai**, nếu không họ chỉ còn việc tính ra đáp án. Chỗ tầm nhìn dừng lại gọi là *information horizon*. Ngẫu nhiên chỉ là một trong bốn cách tạo ra nó:
1. Quá nhiều khả năng để tính hết, như cờ vua.
2. Tay người không chính xác, như game hành động.
3. Giấu thông tin, như bài úp và sương mù. Xem [[10-Atoms/11-Game-Concepts/06-Balancing-Math/yomi-and-imperfect-information-play|Yomi]].
4. May rủi.

Chân trời quá gần thì lập kế hoạch vô nghĩa. Quá xa thì người chơi tê liệt vì phải tính.

## Chỉnh đầu vào
- **Chặn trường hợp cực đoan.** Chia bài thành các chồng rồi rải thẻ dịch đều vào từng chồng (*Pandemic*). Đưa đủ bảy khối trong một túi rồi mới xáo tiếp (*Tetris*).
- **Bù cho khởi đầu xấu:** cho đổi bài, thưởng thêm ở lượt sau, nhiều lựa chọn lúc đầu.
- **Rải thông tin mới theo nhịp.** Lộ tất cả ngay lúc đầu thì ván chơi chỉ là thi hành. Lộ từng đợt thì người chơi phải tính lại vài lần.

## Chỉnh đầu ra
- **Bớt nhị phân:** từng viên đạn bay riêng (*Phoenix Point*) thay vì trúng hết hoặc trượt hết.
- **Cho công cụ giảm xui:** tốn thêm tài nguyên để chắc ăn, hoặc đường lui khi trượt.
- **Chỉ cho may rủi có lợi:** trượt không phạt, trúng thì được thêm.
- **Cho thấy hộp xúc xắc.** Lá bài và viên xúc xắc nhìn thấy được dễ chấp nhận hơn con số máy tự báo.

## Con số hiển thị và con số thật
Người ta ước lượng xác suất rất kém. Trượt ở mức 90% được nhớ như bị lừa, nên nhiều game **ngầm bù**: con số 90% trong phần lớn các bản *Fire Emblem* thật ra gần 99%, còn trong *Civilization* thua hai trận 33% liền thì trận thứ ba chắc thắng. Đổi lại, người chơi học được một cảm nhận sai về xác suất.

## Câu hỏi kiểm tra
- Sau khi may rủi xảy ra, người chơi còn quyết định nào để làm không?
- Người giỏi có thắng nhiều hơn hẳn người kém qua 20 ván không?
- Lần xui tệ nhất trông thế nào, và ván đó có còn đáng chơi không?

---

## Đối chiếu trường phái & Nguồn gốc

| Tác giả / Nguồn | Trọng tâm / Định nghĩa riêng | Tọa độ |
| :--- | :--- | :--- |
| **GMTK** · *The Two Types of Random in Game Design* | Phân biệt đầu vào, đầu ra (dẫn Geoff Engelstein, Keith Burgun, Soren Johnson); không loại nào tốt hơn sẵn. | [[20-Sources/Video-Essays-and-Talks/game-makers-toolkit-video-series\|GMTK]] · [`5:11`](https://www.youtube.com/watch?v=dwI5b-wRLic&t=311s) [`6:06`](https://www.youtube.com/watch?v=dwI5b-wRLic&t=366s) [`7:40`](https://www.youtube.com/watch?v=dwI5b-wRLic&t=460s) [`9:08`](https://www.youtube.com/watch?v=dwI5b-wRLic&t=548s) [`10:23`](https://www.youtube.com/watch?v=dwI5b-wRLic&t=623s) [`11:30`](https://www.youtube.com/watch?v=dwI5b-wRLic&t=690s) [`13:32`](https://www.youtube.com/watch?v=dwI5b-wRLic&t=812s) [`14:21`](https://www.youtube.com/watch?v=dwI5b-wRLic&t=861s) [`15:05`](https://www.youtube.com/watch?v=dwI5b-wRLic&t=905s) [`17:08`](https://www.youtube.com/watch?v=dwI5b-wRLic&t=1028s) |
| **Design Doc** · *What Makes A Good Luck Mechanic?* | May rủi khác Skinner box; đẩy người chơi thử build họ sẽ không tự chọn; phải thiết kế theo xác suất **cảm nhận**. | [[20-Sources/Video-Essays-and-Talks/design-doc-video-series\|Design Doc]] · [`0:10`](https://www.youtube.com/watch?v=4cmGSMDOrfc&t=10s) [`6:58`](https://www.youtube.com/watch?v=4cmGSMDOrfc&t=418s) [`9:08`](https://www.youtube.com/watch?v=4cmGSMDOrfc&t=548s) |
| **Michael Sellers** · *Advanced Game Design* | Xác suất đúng khác xác suất thấy công bằng: cơ hội 33% mà trượt năm lần liền xảy ra khoảng 13%. | [[20-Sources/Books-and-Courses/michael-sellers-advanced-game-design\|Sellers]] *(tr. 309–310)* |

- **Điểm hội tụ:** cả ba tách con số thật khỏi cảm nhận, và chọn chỉnh theo cảm nhận.
- **Điểm va chạm (Tension):** chỉnh theo cảm nhận tới mức nào thì thành nói dối? Bù ngầm làm người chơi dễ chịu, nhưng ngược với hướng [[10-Atoms/11-Game-Concepts/06-Balancing-Math/perceived-fairness|công bằng nhờ hiểu luật]]. Cách trung thực hơn là đổi luật để ít trượt oan, thay vì đổi con số hiển thị.
- **Góc nhìn áp dụng của tôi:** _(liên kết sang `50-Synthesis-and-My-Lenses/` khi đã chốt)_

---

## 🔗 Liên kết liên quan
- [[10-Atoms/11-Game-Concepts/06-Balancing-Math/perceived-fairness|Perceived Fairness]]
- [[10-Atoms/11-Game-Concepts/06-Balancing-Math/triangularity-and-meaningful-risk|Triangularity & Meaningful Risk]]
- [[10-Atoms/11-Game-Concepts/03-Player-Psychology/operant-conditioning-and-reward-schedules|Operant Conditioning & Reward Schedules]]
- [[30-History-and-Lineages/Genre-Lineages/evolution-of-roguelikes-to-roguelites|Evolution of Roguelikes to Roguelites]]
