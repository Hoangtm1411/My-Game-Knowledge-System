---
title: "Module 5 – Playtesting, Cân bằng, UI & Phê bình Game (Levels 11–20)"
aliases:
  - Game Design Concepts Levels 11-20
  - Playtesting Game Balance UI and Criticism
type: concept
section: 20-Sources
pillar: "10"
status: evergreen
reviewed: false
tags: [game-design, playtesting, blindtesting, game-balance, ui-ux, craftsmanship, criticism]
sources:
  - "Ian Schreiber – Game Design Concepts, Levels 11–20 (2009), https://gamedesignconcepts.wordpress.com"
  - "Jesse Schell – The Art of Game Design"
  - "Donald Norman – The Design of Everyday Things"
  - "Ludo School Library (https://lab.ludo.school)"
  - "Ian Schreiber – Các khái niệm thiết kế game (bản dịch tiếng Việt, Ludo School, CC BY 3.0), Level 11–20, tr. 215–320"
created: 2026-12-15
updated: 2026-12-19
---
# Module 5 – Playtesting, Cân bằng, UI & Phê bình Game (Levels 11–20)
↑ [[20-Sources/Books-and-Courses/{index}|10 · Game Design Concepts (Ian Schreiber)]]

> [!abstract] Tóm tắt cốt lõi
> Nửa sau khóa học (**Levels 11–20**) chuyển hoàn toàn sang thực chiến: từ **quy trình Playtest 4 tầng** (Solo → Designer → Non-Designer → Blindtesting), sang **kỹ thuật Cân bằng Game (Level 16)**, **thiết kế Giao diện Người dùng (Level 17)**, **đánh bóng bản cuối (Level 18)**, đến **Phê bình chuyên sâu (Level 19)** và **lộ trình phát triển lâu dài của Game Designer (Level 20)**.

## Levels 11–15: Quy trình Playtesting 4 Tầng (Từ Bản nháp đến Blindtest)

### 1. Phân loại 5 kiểu Playtesting (Level 12)
Đừng gọi chung mọi buổi thử game là "playtest" — mỗi giai đoạn kiểm tra một mục tiêu khác nhau:
1. **Bug Testing / QA:** Tìm lỗi kỹ thuật, lỗ hổng luật chơi, trạng thái treo game (*dead ends*).
2. **Focus Testing:** Kiểm tra xem đúng nhóm khách hàng mục tiêu có thích chủ đề và phong cách này không.
3. **Usability Testing:** Kiểm tra xem người chơi có hiểu luật, đọc được giao diện và thao tác trơn tru không.
4. **Balance Testing:** Soi chiến thuật quá mạnh (*dominant strategy*), đồ vật phế, hoặc lỗi snowball.
5. **Fun Testing:** Câu hỏi tối thượng — chơi xong người ta có thực sự muốn chơi thêm ván nữa không?

### 2. Lộ trình 4 Tầng Người chơi thử (Order of Familiarity)
Ian Schreiber sắp xếp thứ tự người test tăng dần theo mức độ xa lạ với tác giả:

| Tầng | Ai chơi thử? | Mục tiêu chính & Quy tắc vàng |
| :-: | :--- | :--- |
| **Tầng 1 (Level 12)** | **Solo Testing** (Chính bạn tự đóng nhiều vai) | Bắt ngay lỗ hổng luật rõ ràng, vòng lặp chết, khai thác lỗi (*exploits*) trước khi làm tốn thời gian của người khác. *Hạn chế:* Không tự test được độ khó hiểu của luật hay thông tin ẩn. |
| **Tầng 2 (Level 13)** | **Playing with Designers** (Đồng nghiệp thiết kế) | Họ nhìn ra lỗi cấu trúc hệ thống nhanh và gọi đúng tên vấn đề. Dùng nguyên tắc **Time Barter** (tôi test game bạn 1 giờ, bạn test game tôi 1 giờ). Khi nhận góp ý: **cấm cãi, cấm biện minh** — chỉ ghi chép và hỏi sâu nguyên nhân. |
| **Tầng 3 (Level 14)** | **Playing with Non-Designers** (Người chơi thật) | Nhớ lời **Jesse Schell**: *kỹ năng quan trọng nhất của designer là lắng nghe*. Đừng giải thích hộ khi họ lúng túng; quan sát nét mặt, ngôn ngữ cơ thể, chỗ họ chán hoặc bỏ qua. Khi họ đề xuất cách sửa, hãy **tin vào triệu chứng họ nêu, đừng vội làm y hệt đơn thuốc họ kê**. |
| **Tầng 4 (Level 15)** | **Blindtesting** (Test mù — không có mặt tác giả) | Đưa bản game + sách luật cho nhóm lạ tự đọc và tự chơi. Đây là bài kiểm tra sinh tử cho **độ rõ ràng của luật chơi và onboarding** trước khi phát hành. |

---

## Level 16: Game Balance (Nghệ thuật Cân bằng Game)

"Cân bằng" không có nghĩa là mọi thứ đều giống hệt nhau. Ian Schreiber chia bài toán cân bằng thành 4 tầng:
- **Single-Player Balance:** Cân bằng đường cong độ khó theo kỹ năng người chơi (giữ trong kênh Flow).
- **Asymmetric Balance:** Các phe/nhân vật khác hẳn nhau về lối chơi nhưng tổng xác suất thắng ở trình độ tương đương vẫn ngang nhau (như 3 chủng tộc trong *StarCraft*).
- **Balance between Strategies:** Không để tồn tại **Dominant Strategy** (1 chiến thuật thắng mọi thứ khiến mọi lựa chọn khác thành vô nghĩa).
- **Balance between Game Objects:** Ba mô hình cân bằng vật phẩm/đơn vị:
  1. **Transitive (Bắc cầu):** Món đắt hơn phải mạnh hơn theo đường cong chi phí (*Cost Curve*), ví dụ kiếm cấp 2 mạnh hơn kiếm cấp 1.
  2. **Intransitive (Không bắc cầu):** Vòng khắc chế kiểu Kéo – Búa – Bao (A thắng B, B thắng C, C thắng A).
  3. **Fruity (Táo và Cam):** Hai lựa chọn khác hẳn công năng, không quy đổi trực tiếp sang cùng một chỉ số nhưng cùng có giá trị tình huống (ví dụ: hồi máu vs tăng tốc độ chạy).

### Ba kỹ thuật Cân bằng Tổng quát
1. **Toán học (Mathematical):** Dùng bảng tính, xác suất, giá trị kỳ vọng (*Expected Value*) và đường cong chi phí để tính khung số liệu ban đầu.
2. **Chơi thử thực chiến (Playtesting):** Phát hiện các combo bất ngờ mà công thức giấy không lường trước.
3. **Tâm lý (Psychological):** Đôi khi một cơ chế cân bằng về toán học nhưng người chơi *cảm thấy* bất công — cần điều chỉnh phản hồi hoặc hình ảnh để cảm giác công bằng khớp với thực tế.

---

## Level 17: User Interfaces (Thiết kế Giao diện Người chơi)

UI không chỉ là nút bấm đẹp mắt — nó là **bộ phiên dịch hai chiều** giữa ý định người chơi và trạng thái hệ thống (áp dụng cả cho video game lẫn board game).

### Hai Mô hình Khả dụng (The Two Models of Usability)
Dựa trên **Donald Norman**, mọi lỗi giao diện đều bắt nguồn từ sự lệch pha giữa hai mô hình:
- **Designer's Model (Mô hình hệ thống):** Cách trò chơi thực sự vận hành dưới nắp máy.
- **User's Model (Mental Model của người chơi):** Cách người chơi *tưởng* trò chơi vận hành.

Khi hai mô hình này lệch nhau, người chơi bấm nhầm, hiểu sai luật và đổ lỗi cho game. Designer chỉ có hai lựa chọn: **sửa UI để khớp với Mental Model sẵn có của người chơi**, hoặc **dạy lại Mental Model mới thật rõ ràng** bằng tín hiệu trực quan (*Affordances* & *Feedback*).

### Nguyên tắc Thực chiến về UI & Màu sắc
- **Quy trình thiết kế UI:** Liệt kê mọi thông tin người chơi *bắt buộc phải biết* → xếp thứ tự ưu tiên → chỉ hiển thị thứ cần đúng lúc cần → test usability với người mới.
- **Dùng màu sắc an toàn:** Không bao giờ dùng **chỉ mình màu sắc** để phân biệt thông tin quan trọng (vì ~8% nam giới mù màu đỏ–lục). Luôn cặp đôi **Màu sắc + Hình dạng / Biểu tượng / Chữ**.
- **Tính nhất quán (Consistency):** Cùng một loại hành động hoặc thông tin phải dùng chung vị trí, màu và ký hiệu xuyên suốt toàn game.

---

## Levels 18–20: Final Iteration, Game Criticism & Next Steps

### 1. Level 18 — The Final Iteration & Craftsmanship
- **Mọi thứ đều là quyết định thiết kế (*Everything is a Design Decision*):** Từ phông chữ trên lá bài, kích thước bảng chơi, chất liệu token đến cách trình bày trang luật — mọi chi tiết nhỏ đều tác động trực tiếp đến cảm xúc trải nghiệm.
- **Craftsmanship vs. Anti-Craftsmanship:** Đánh bóng sản phẩm cho sạch sẽ, dễ cầm, dễ đọc thể hiện sự tôn trọng người chơi; chỉ nên dùng thẩm mỹ "thô ráp" khi nó phục vụ có chủ đích cho chủ đề game.

### 2. Level 19 — Game Criticism and Analysis
Phân biệt rõ **Review** (chấm điểm, khuyên có nên mua hay không — hướng tới người tiêu dùng) với **Critique / Critical Analysis** (mổ xẻ cơ chế, cấu trúc và lý do game thành công hay thất bại — hướng tới người làm nghề).

**Khung viết bài Critical Analysis chuẩn:**
1. Mô tả ngắn gọn bối cảnh và trải nghiệm cốt lõi của game.
2. Phân tích các hệ thống/cơ chế nổi bật (dùng từ vựng MDA, Flow, Balance, Narrative).
3. Chỉ rõ điểm xuất sắc và điểm gãy *kèm lý do hệ thống*.
4. Đề xuất thử nghiệm: nếu thay đổi 1 luật cốt lõi, động lực học sẽ biến đổi thế nào?

### 3. Level 20 — Course Summary & Next Steps
Ian Schreiber khép khóa học bằng một lời nhắc thực tế: **không ai trở thành Game Designer giỏi chỉ nhờ đọc sách hay xem bài giảng.** Con đường duy nhất là vòng lặp bền bỉ: **Chơi game có phân tích → Tự làm thật nhiều game nhỏ → Đem đi playtest lấy phản hồi thật → Viết phân tích phê bình → Lặp lại.**

---

## 📖 Chú thích thuật ngữ (Glossary)

| Thuật ngữ | Giải thích nhanh |
| :--- | :--- |
| **Blindtesting** | Cho người lạ tự đọc luật và tự chơi game mà không có mặt tác giả để giải thích hộ. |
| **Transitive / Intransitive / Fruity Balance** | 3 cách cân bằng vật thể: theo thang giá trị tăng dần (Transitive), theo vòng khắc chế (Intransitive), hoặc khác công năng không so trực tiếp (Fruity). |
| **Mental Model (User's Model)** | Hình dung trong đầu người chơi về cách giao diện và hệ thống hoạt động. |
| **Critical Analysis vs. Review** | Phân tích mổ xẻ cơ chế cho người làm nghề (*Critique*) khác với đánh giá khuyên mua cho người chơi (*Review*). |

---

## 🔗 Liên kết liên quan

- **Module trước:** [[20-Sources/Books-and-Courses/module-4-narrative-and-nonlinear-storytelling|Module 4 – Cốt truyện & Kể chuyện Phi tuyến tính (Levels 9–10)]]
- **Trụ cột liên quan:** [[10-Atoms/11-Game-Concepts/06-Balancing-Math/transitive-vs-intransitive-relationships|Transitive vs Intransitive]] · [[10-Atoms/11-Game-Concepts/08-UI-UX/quality-of-life-and-friction-reduction|Quality of Life & Friction Reduction]]
- **Nguồn gốc:** Ian Schreiber ([Level 11](https://gamedesignconcepts.wordpress.com/2009/08/03/level-11-design-project-overview/) – [Level 20](https://gamedesignconcepts.wordpress.com/2009/09/03/level-20-course-summary-and-next-steps/)), lưu trữ qua [Ludo School](https://lab.ludo.school).
