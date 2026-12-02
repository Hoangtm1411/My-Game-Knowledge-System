---
title: "Genres Taxonomy"
aliases:
  - Phân loại & Phả hệ Thể loại Game
  - Genre Taxonomy
  - MOC - Game Genres & Taxonomy
type: moc
section: 10-Game-Design
pillar: "07"
status: sprout
tags:
  - moc
  - game-design
  - genre-taxonomy
  - gmtk
sources:
  - "Game Maker's Toolkit"
  - "Advanced Game Design (Sellers)"
  - "Design Doc"
  - "Mild Conviction"
created: 2026-12-03
updated: 2026-12-03
---

# 🗂️ 07 · Genres Taxonomy

> [!abstract] Phạm vi
> Thư mục này đóng vai trò là **Bản vẽ Lắp ráp (Assembly Layer)** của Digital Garden: nơi các nguyên lý hạt nhân từ 6 trụ cột cơ bản (`01` đến `06`) kết hợp lại thành những **khuôn mẫu thiết kế thực tế (Genre Archetypes)** đã được định hình qua lịch sử phát triển của ngành công nghiệp game.

↑ [[10-Game-Design/{index}|Game Design MOC]]

## 🎯 Định nghĩa & Vai trò

- **Định nghĩa:** Hệ thống phân loại và giải phẫu các thể loại game theo cấu trúc cơ chế cốt lõi (core loops, không gian, tiến trình, kinh tế, động học), thay vì chỉ gọi tên theo cảm tính thị trường.
- **Vai trò:** Làm cầu nối trực tiếp giữa lý thuyết nguyên tử (`01`–`06`) và thực tiễn thiết kế sản phẩm, giúp tra cứu nhanh *"thể loại X được lắp ráp từ những nguyên lý nào và giải quyết bài toán gì"*.

```mermaid
graph TD
    Root["10 · Game Design"] --> Foundational["Trụ cột Nguyên lý (01 – 06)"]
    Root --> Taxonomy["07 · Genres Taxonomy (Lớp Lắp ráp)"]

    Taxonomy --> MV["Metroidvania<br/>(Ability-Gating & Backtracking)"]
    Taxonomy --> RL["Roguelike & Roguelite<br/>(Permadeath & Procedural Gen)"]
    Taxonomy --> IS["Immersive Sim<br/>(Systemic Reactivity & Permeability)"]
    Taxonomy --> CA["Beat 'em Up & Character Action<br/>(Combos & Animation Priority)"]
    Taxonomy --> SL["Soulslike<br/>(Stamina Ecology & Corpse Run)"]

    MV -.-> P05["05 · Level Design: Metrics & Gating"]
    RL -.-> P03["03 · Player Psychology: Loss Aversion"]
    RL -.-> P01["01 · Systems: Run-based Economy"]
    CA -.-> P06["06 · Balancing: Frame Data & Cancel"]
    SL -.-> P06
```

## ❓ Câu hỏi then chốt
1. Một thể loại game được định nghĩa bởi **tổ hợp cơ chế lõi** nào chứ không chỉ bởi bối cảnh hay góc nhìn?
2. Khi lai ghép thể loại (genre hybrid), nguyên lý nào xung đột nhau (ví dụ: nhịp độ hành động vs. tải nhận thức) và nguyên lý nào cộng hưởng?
3. Các biến thể hiện đại (Metroidbrainia, Roguelite, Action-Soulslike) đã giải quyết điểm yếu kinh điển của thể loại gốc ra sao?

## 📄 Ghi chú trong nhánh

| Ghi chú | Nội dung cốt lõi | Trực quan hóa |
| :--- | :--- | :--- |
| [[10-Game-Design/07-Genres-Taxonomy/metroidvania\|Metroidvania]] | Ability-Gating, Backtracking hữu cơ, bản đồ liên hoàn & van một chiều | Mermaid `flowchart TD` 3 giai đoạn |
| [[10-Game-Design/07-Genres-Taxonomy/roguelike-and-roguelites\|Roguelike & Roguelites]] | Permadeath, Procedural Generation, đường cong độ khó đảo ngược & Meta-progression | Mermaid `graph TD` so sánh 2 vòng lặp |
| [[10-Game-Design/07-Genres-Taxonomy/beat-em-up-and-hack-and-slash\|Beat 'em Up & Character Action]] | Crowd control, combo expression, frame data & animation priority | Bảng phân tích nhịp chiến đấu |
| [[10-Game-Design/07-Genres-Taxonomy/immersive-sim\|Immersive Sim]] | Tính thẩm thấu không gian, tương tác hệ thống nhất quán & đa giải pháp | Sơ đồ phân nhánh giải pháp |
| [[10-Game-Design/07-Genres-Taxonomy/soulslike\|Soulslike]] | Sinh thái thể lực (Stamina), rủi ro Corpse Run & kể chuyện môi trường | Vòng lặp rủi ro – phần thưởng |

## 🌉 Liên kết sang 6 Trụ cột & Đa ngành
- [[10-Game-Design/01-Systems-Thinking-Economy/{index}|01 · Systems Thinking & Economy]]
- [[10-Game-Design/02-Game-Feel-Kinesthetics/{index}|02 · Game Feel & Kinesthetics]]
- [[10-Game-Design/03-Player-Psychology-Behavior/{index}|03 · Player Psychology & Behavior]]
- [[10-Game-Design/05-Level-Design-Spatial-Aesthetics/{index}|05 · Level Design & Spatial Aesthetics]]
- [[10-Game-Design/06-Game-Balancing-Decision-Math/{index}|06 · Game Balancing & Decision Math]]

## 🎯 Case study liên quan
- [[70-Field-Notes-Reviews/case-study-hollow-knight]]
- [[70-Field-Notes-Reviews/case-study-dark-souls]]
- [[70-Field-Notes-Reviews/case-study-blazblue-entropy-effect]]
