---
title: "Module 1 – Nền tảng, Iteration & Yếu tố Hình thức (Levels 1–4)"
aliases:
  - Game Design Concepts Levels 1-4
  - Formal Elements and Rapid Prototyping
type: concept
section: 20-Sources
pillar: "10"
status: evergreen
reviewed: false
tags: [game-design, foundations, iteration, prototyping, formal-elements, brainstorming]
sources:
  - "Ian Schreiber – Game Design Concepts, Levels 1–4 (2009), https://gamedesignconcepts.wordpress.com"
  - "Katie Salen & Eric Zimmerman – Rules of Play"
  - "Jesse Schell – The Art of Game Design"
  - "Raph Koster – A Theory of Fun"
  - "Ludo School Library (https://lab.ludo.school)"
  - "Ian Schreiber – Các khái niệm thiết kế game (bản dịch tiếng Việt, Ludo School, CC BY 3.0), Level 1–4, tr. 4–78"
created: 2026-12-15
updated: 2026-12-19
---
# Module 1 – Nền tảng, Iteration & Yếu tố Hình thức (Levels 1–4)
↑ [[20-Sources/Books-and-Courses/{index}|10 · Game Design Concepts (Ian Schreiber)]]

> [!abstract] Tóm tắt cốt lõi
> Bốn bài đầu tiên của khóa **Game Design Concepts** xây dựng bộ từ vựng chuyên môn cho Game Designer: **Game là gì**, **thiết kế game thực chất là quy trình thử-sai khoa học (Iteration)**, **9 yếu tố nguyên tử cấu thành mọi trò chơi**, và **cách sinh ý tưởng + làm Paper Prototype nhanh nhất có thể**.

## Level 1: Overview / What is a Game?

Trước khi thiết kế game, designer cần một **bộ từ vựng phê bình chung (Critical Vocabulary)** để phân biệt rõ giữa **Play (chơi tự do)** và **Game (trò chơi có cấu trúc)**.

### Các định nghĩa kinh điển & điểm yếu của từng định nghĩa
Ian Schreiber đặt các định nghĩa nổi tiếng cạnh nhau để chỉ ra: **không có định nghĩa nào hoàn hảo tuyệt đối**, mỗi định nghĩa chỉ hữu ích ở một góc nhìn:
- **Sid Meier:** *"Game là một chuỗi các lựa chọn thú vị."* (Quá rộng — chọn nghề ngoài đời cũng là lựa chọn thú vị, nhưng không phải game.)
- **Katie Salen & Eric Zimmerman:** *"Hệ thống trong đó người chơi tham gia xung đột nhân tạo, xác định bằng luật, dẫn đến kết quả định lượng được."* (Khó bao trọn các game không có điểm thắng-thua rõ ràng như *The Sims*.)
- **Raph Koster:** *"Game là hệ thống dạy não người nhận diện quy luật (pattern recognition); 'vui' chính là cảm giác khi não học được điều mới."*
- **Chris Crawford / Greg Costikyan / Jesse Schell:** Nhấn mạnh vào tính tương tác, mục tiêu nội sinh (*endogenous meaning*) và thái độ tự nguyện bước vào thử thách.

> [!tip] Bài học thực hành Level 1 — Làm 1 game trong 15 phút
> Ian bắt học viên tạo ngay một game bàn cờ "chạy đua về đích" trong 15 phút. Bài học rút ra: **ai cũng làm được một game chạy được, nhưng biến nó thành game hay đòi hỏi phân tích có hệ thống và sửa đi sửa lại.**

---

## Level 2: Game Design / Iteration & Rapid Prototyping

Game Design không phải là "ngồi nghĩ ra một ý tưởng thiên tài rồi viết tài liệu dày 200 trang". Ian Schreiber định nghĩa thiết kế game giống hệt **Phương pháp Khoa học (Scientific Method)**:
1. Đặt giả thuyết (*"Nếu thêm luật X, trận đấu sẽ kịch tính hơn"*).
2. Dựng bản mẫu nhanh nhất có thể (*Prototype*).
3. Đem đi chơi thử (*Playtest*) để thu thập bằng chứng thực tế.
4. Quan sát chỗ hỏng, điều chỉnh giả thuyết và lặp lại (*Iterate*).

### Ba nguyên tắc cốt lõi của Iteration
- **Iteration giảm rủi ro:** Bản nháp đầu tiên của hầu hết mọi game đều dở. Càng kiểm chứng sớm khi chi phí sửa còn rẻ (giấy, bút, thẻ bài), rủi ro đốt tiền về sau càng thấp.
- **Tách nhiều vai trò trong thiết kế:** Level Design, Systems Design, Narrative Design, UI/UX Design đều là nhánh con của Game Design — một designer giỏi hiểu cách các mảng này kéo qua lại nhau.
- **Vì sao nên tập thiết kế bằng Non-Digital (Board/Card Game):** Không bị vướng code hay đồ họa; bạn có thể sửa một luật trong 30 giây bằng cây bút chì và thử lại ngay lập tức.

---

## Level 3: Formal Elements of Games (9 Yếu tố Nguyên tử)

Để mổ xẻ bất kỳ trò chơi nào như một hệ thống, Ian Schreiber tổng hợp **9 yếu tố hình thức (Formal Elements)**:

| # | Yếu tố | Câu hỏi thiết kế cốt lõi |
| :-: | :--- | :--- |
| 1 | **Players (Người chơi)** | Chơi mấy người? Đối kháng (1v1, FFA), hợp tác (Co-op), hay chia phe (Team)? |
| 2 | **Objectives (Mục tiêu)** | Người chơi thắng bằng cách nào? Đua về đích, sinh tồn, kiểm soát lãnh thổ hay giải đố? |
| 3 | **Rules / Mechanics (Luật chơi)** | Người chơi được làm gì, bị cấm làm gì và hệ quả của từng hành động là gì? |
| 4 | **Resources (Tài nguyên)** | Máu, tiền, thời gian, lượt đi, thẻ bài — quản lý độ khan hiếm thế nào? |
| 5 | **Game State (Trạng thái game)** | Toàn bộ thông số tại một thời điểm (vị trí quân cờ, điểm số, kho đồ). |
| 6 | **Information (Thông tin)** | Thông tin hoàn hảo (Cờ vua), ẩn một phần (Poker), hay bất đối xứng? |
| 7 | **Sequencing (Trình tự)** | Đi theo lượt (Turn-based), hành động đồng thời (Simultaneous), hay thời gian thực (Real-time)? |
| 8 | **Player Interaction (Tương tác)** | Người chơi tác động lên nhau trực tiếp (tấn công), gián tiếp (tranh tài nguyên) hay chơi song song? |
| 9 | **Theme / Setting (Chủ đề)** | Lớp vỏ thế giới, cốt truyện và ngữ cảnh giúp người chơi dễ hiểu luật hơn. |

### Quy trình Phân tích Phê bình 3 bước (Critical Analysis)
1. **Mô tả khách quan:** Game gồm những yếu tố hình thức nào?
2. **Phân tích cơ chế:** Các yếu tố đó tương tác ra sao để tạo trải nghiệm thực tế?
3. **Đánh giá & đề xuất:** Điểm nào làm tốt, điểm nào gãy, và nếu đổi 1 luật thì trải nghiệm đổi thế nào?

---

## Level 4: Early Stages of the Design Process & Paper Prototyping

### Ràng buộc không giết chết sáng tạo — nó kích hoạt sáng tạo
- Ngồi trước tờ giấy trắng với câu *"làm game gì cũng được"* rất dễ tắc ý tưởng. Đặt ra ràng buộc rõ ràng (thể loại, đối tượng, thời lượng 15 phút, chỉ dùng 1 bộ bài) giúp não tập trung tìm giải pháp độc đáo.
- **Sinh ý tưởng (Brainstorming):** Ghi ra thật nhiều ý tưởng thô trước, **cấm phán xét sớm** trong giai đoạn mở rộng; chỉ lọc và kết hợp ở bước sau.

### Các "Định luật" của Prototyping
1. **Làm nhanh, xấu và rẻ:** Prototype dùng để kiểm chứng *luật chơi*, không phải để khoe đồ họa. Đẹp quá khiến designer tiếc công, ngại vứt bỏ khi luật bị hỏng.
2. **Chơi thử càng sớm càng tốt:** Mục tiêu là đưa bản chơi được ra bàn trong vài giờ, không phải vài tuần.
3. **Giữ đơn giản trước khi thêm tính năng:** Khi game chưa vui ở vòng lặp lõi (*core loop*), nhồi thêm 10 cơ chế mới chỉ làm nó rối hơn chứ không làm nó vui hơn.

### Paper Prototyping — Sức mạnh & Giới hạn
- **Bộ đồ nghề Non-Digital Prototyping Kit:** Thẻ index card, bút lông, xúc xắc (d4–d20), hạt nút/token nhiều màu, giấy kẻ ô vuông/lục giác (Grid), đồng hồ bấm giờ.
- **Prototype game thời gian thực (Real-time) trên giấy:** Chia nhỏ thời gian thành từng nhịp (turn ngắn) hoặc dùng đồng hồ đếm giây để mô phỏng áp lực thời gian.
- **Giới hạn của giấy:** Khó kiểm chứng *Game Feel* (độ phản hồi tay cầm, hitstop, vật lý mượt), tốc độ khung hình hoặc các phép tính nặng — những thứ này cần chuyển sang bản prototype kỹ thuật số sau khi vòng lặp lõi đã ổn.

---

## 📖 Chú thích thuật ngữ (Glossary)

| Thuật ngữ | Giải thích nhanh |
| :--- | :--- |
| **Iteration** | Quy trình lặp: dựng bản mẫu → chơi thử → quan sát lỗi → sửa luật → lặp lại. |
| **Formal Elements** | Các thành phần cấu trúc cơ bản hợp lại tạo thành một trò chơi (luật, mục tiêu, tài nguyên, trạng thái...). |
| **Paper Prototype** | Bản mẫu trò chơi làm bằng giấy, thẻ bài, xúc xắc để kiểm chứng cơ chế trước khi lập trình. |

---

## 🔗 Liên kết liên quan

- **Module tiếp theo:** [[20-Sources/Books-and-Courses/module-2-mechanics-dynamics-and-games-as-art|Module 2 – Mechanics, Dynamics & Games as Art (Levels 5–6)]]
- **Trụ cột liên quan:** [[10-Atoms/11-Game-Concepts/01-Systems-Economy/system-dynamics-and-parts|System Dynamics & Parts]] · [[50-Synthesis-and-My-Lenses/game-elements-and-core-essence|Game Elements & Core Essence]]
- **Nguồn gốc:** Ian Schreiber ([Level 1](https://gamedesignconcepts.wordpress.com/2009/06/29/level-1-overview-what-is-a-game/), [Level 2](https://gamedesignconcepts.wordpress.com/2009/07/02/level-2-game-design-iteration-and-rapid-prototyping/), [Level 3](https://gamedesignconcepts.wordpress.com/2009/07/06/level-3-formal-elements-of-games/), [Level 4](https://gamedesignconcepts.wordpress.com/2009/07/09/level-4-the-early-stages-of-the-design-process/)), lưu trữ qua [Ludo School](https://lab.ludo.school).
