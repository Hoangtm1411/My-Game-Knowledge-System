---
title: Game Design MOC
type: moc
section: 10-Game-Design
status: scaffold
tags: [moc, game-design]
created: 2026-11-29
updated: 2026-12-15
---

# 🎮 Game Design – Map of Content

> [!abstract] Tổng quan
> Toàn bộ tri thức Game Design được chuẩn hóa thành **6 trụ cột bản chất**. Mỗi trụ cột là một thư mục con có MOC riêng, đồng thời chuẩn bị sẵn **cầu nối liên kết** sang các lĩnh vực khoa học khác (nhánh `20`–`60`).
>
> Nguồn chính: Sellers, Swink, Schell, McKee, Sakurai, GMTK, Core-A Gaming, GDC.

↑ Về [[00-Meta/{index}|Cổng chào]]

## 🎯 Định nghĩa & Vai trò

- **Định nghĩa:** 
- **Vai trò:** 

```mermaid
graph TD
    GD["Game Design"] --> P1["01 · Systems Thinking & Economy"]
    GD --> P2["02 · Game Feel & Kinesthetics"]
    GD --> P3["03 · Player Psychology & Behavior"]
    GD --> P4["04 · Narrative Architecture"]
    GD --> P5["05 · Level Design & Spatial Aesthetics"]
    GD --> P6["06 · Game Balancing & Decision Math"]
    GD --> P7["07 · Gaming Evolution & History"]
    GD --> P8["08 · UI/UX & Accessibility"]
    GD --> P9["09 · My Lens System"]
    GD --> P10["10 · Game Design Concepts (Ian Schreiber)"]
    P8 -.-> HCI["60 · HCI"]
    P1 -.-> CYB["40 · Cybernetics"]
    P1 -.-> ECO["30 · Economics"]
    P2 -.-> HCI["60 · HCI"]
    P3 -.-> PSY["20 · Psychology"]
    P4 -.-> NAR["50 · Narratology"]
```

## 🏛️ 6 Trụ cột

### 1. [[10-Game-Design/01-Systems-Thinking-Economy/{index}|Systems Thinking & Economy]]
Thiết kế hệ thống & kinh tế game: parts, vòng phản hồi, faucets/drains, chuỗi sản xuất.
- *Câu hỏi then chốt:* Cân đối nguồn cấp (faucets) và nguồn tiêu thụ (sinks) thế nào để triệt tiêu lạm phát và đóng băng kinh tế?

### 2. [[10-Game-Design/02-Game-Feel-Kinesthetics/{index}|Game Feel & Kinesthetics]]
Cảm giác game & cơ học giác quan: vòng tương tác, ngưỡng trễ, ADSR, juice.
- *Câu hỏi then chốt:* Duy trì độ trễ dưới ngưỡng sinh học (50–100ms, < 240ms) để tạo cảm giác kiểm soát thời gian thực ra sao?

### 3. [[10-Game-Design/03-Player-Psychology-Behavior/{index}|Player Psychology & Behavior]]
Tâm lý học & động lực người chơi: SDT, ngân sách chú ý, Flow, magic circle.
- *Câu hỏi then chốt:* Thỏa mãn đồng thời Tự chủ – Năng lực – Kết nối bằng cơ chế nào?

### 4. [[10-Game-Design/04-Narrative-Architecture/{index}|Narrative Architecture]]
Cấu trúc tự sự & kịch bản: khoảng cách kỳ vọng – thực tế, cấu trúc 5 phần, ludonarrative.
- *Câu hỏi then chốt:* Tạo bước ngoặt qua khoảng cách kỳ vọng – kết quả dưới áp lực lựa chọn như thế nào?

### 5. [[10-Game-Design/05-Level-Design-Spatial-Aesthetics/{index}|Level Design & Spatial Aesthetics]]
Không gian & tứ diện nguyên tố: Kishōtenketsu, metrics, landmarks, puzzle.
- *Câu hỏi then chốt:* Đồng bộ Cơ chế – Công nghệ – Mỹ thuật – Cốt truyện để tạo trải nghiệm toàn vẹn?

### 6. [[10-Game-Design/06-Game-Balancing-Decision-Math/{index}|Game Balancing & Decision Math]]
Cân bằng game & toán học ra quyết định: transitive/intransitive, đường cong tiến trình, frame data.
- *Câu hỏi then chốt:* Triệt tiêu chiến thuật thống trị (dominant strategies) bằng ma trận tương khắc ra sao?

### 7. [[10-Game-Design/07-Gaming-Evolution-History/{index}|Gaming Evolution & History]] *(Cuộn phim tiến hóa động)*
Lịch sử & tiến trình tiến hóa ngành game qua 4 trục: Kỷ nguyên & Bước ngoặt (`01-Eras-and-Pivots`), Phả hệ Thể loại (`02-Genre-Lineages`), Hệ hình Công nghệ & Điều khiển (`03-Paradigms-and-Shifts`), và Tác giả & Studio (`04-Auteurs-and-Studios`).
- *Câu hỏi then chốt:* Những giới hạn phần cứng, biến động văn hóa và đột phá tư duy nào đã định hình nên các thể loại và ngôn ngữ thiết kế ngày nay?

### 8. [[10-Game-Design/08-UI-UX-and-Accessibility/{index}|UI/UX & Accessibility]]
Giao diện, trải nghiệm người dùng và khả năng tiếp cận: Quality of Life, Diegetic UI, Onboarding & Assist Modes.
- *Câu hỏi then chốt:* Làm thế nào loại bỏ ma sát thừa (unnecessary friction) và mở rộng khả năng tiếp cận mà vẫn bảo toàn thử thách cốt lõi?

### 9. [[10-Game-Design/09-My-Lens-System/{index}|My Lens System]] *(Khung tư duy cá nhân)*
Bộ thấu kính phân tích game phát triển riêng từ nền tảng lý thuyết (Jesse Schell…) — bắt đầu với mô hình đồng tâm 3 vùng ngoài (*Cơ chế*, *Thẩm mỹ*, *Cốt truyện*), vòng vàng mở và lõi *Cái "Chất"* không thể sao chép.
- *Câu hỏi then chốt:* Điều gì kết nối các thành phần hữu hình thành cái "Chất" độc bản của một tựa game?

### 10. [[10-Game-Design/10-Game-Design-Foundations-Course/{index}|Game Design Concepts (Ian Schreiber)]] *(Giáo trình nền tảng 20 Levels)*
Trọn bộ khóa học mở kinh điển của **Ian Schreiber** (`gamedesignconcepts.wordpress.com`, nguồn từ `lab.ludo.school`), hệ thống hóa thành 5 module: Nền tảng & Prototyping, MDA & Nghệ thuật, Quyết định & Flow, Kể chuyện Phi tuyến tính, và Playtesting – Cân bằng – UI – Phê bình.
- *Câu hỏi then chốt:* Quy trình khép kín từ 1 ý tưởng sơ khai trên giấy đến bản game cân bằng, dễ hiểu và qua được Blindtest diễn ra như thế nào?

## 🌉 Điểm giao thoa đa ngành

| Khái niệm Game Design | Gốc rễ đa ngành | Atomic Note |
| :--- | :--- | :--- |
| Systemic Loops & Feedback | Điều khiển học | [[40-Cybernetics-Systems-Theory/positive-and-negative-feedback-dynamics]] |
| Faucet, Drain & Inflation | Kinh tế học vĩ mô | [[30-Economics-Market-Systems/resource-faucets-drains-and-inflation]] |
| Arbitrage & Price Floating | Lý thuyết giá cả | [[30-Economics-Market-Systems/price-equilibrium-and-arbitrage]] |
| Attentional Budget | Tâm lý học nhận thức | [[20-Psychology-Cognitive-Science/cognitive-load-and-attentional-budget]] |
| Human Perceptual Processor | HCI / Công thái học | [[60-Physics-Ergonomics-HCI/human-information-processing-thresholds]] |
| The Gap & Turning Points | Tự sự học | [[50-Narratology-Dramaturgy/the-narrative-gap-and-turning-points]] |

## 🕳️ Lỗ hổng tri thức cần bổ sung
- **Toán xác suất & kinh tế lượng game:** Poisson, chuỗi Markov trong loot table, hệ số Gini cho kinh tế ảo.
- **Diegetic & Spatial UI/UX:** giao diện hòa nhập, accessibility, VR/AR.
- **Động lực học xã hội quy mô lớn:** guild, anti-toxicity, live-service cadence.
