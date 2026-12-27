---
title: Game Balancing & Decision Math
type: moc
section: 10-Atoms
pillar: 06
status: blueprint
reviewed: false
tags: [moc, game-design, balancing, math]
created: 2026-11-29
updated: 2026-12-27
---

# ⚖️ 06 · Game Balancing & Decision Math

> [!abstract] Phạm vi
> Bản đồ toán học cân bằng game, lý thuyết quyết định và dữ liệu thời gian thực theo **Jesse Schell**, **Sakurai** và **Core-A Gaming**.

↑ [[10-Atoms/11-Game-Concepts/{index}|Game Design MOC]]

## 🎯 Định nghĩa & Vai trò

- **Định nghĩa:** 
- **Vai trò:** 

```mermaid
graph TD
    A["Transitive vs. Intransitive"] --> B["Dominant Strategies & Counterplay"]
    C["Triangularity & Meaningful Risk"] --> B
    D["Progression Curves"] --> B
    E["Frame Data & Priority"] --> F["Yomi & Imperfect Information"]
    E --> H["Hitbox & Hurtbox"]
    E --> I["Parry & Deflect"]
    F --> B
    G["Dynamic Difficulty Adjustment"] --- J["Handicap & Catch-up"]
    G --- K["Player-Chosen Difficulty"]
    C --> K
    G --- L["Perceived Fairness"]
    L --> M["Boss Complexity, Demand & Depth"]
    I --> M
    D --> N["Skill Tree Design"]
    F --- O["Input vs. Output Randomness"]
    O --> L
    P["Health & Regeneration"] --> Q["Failure Spectrum"]
    L --- Q
```

## ❓ Câu hỏi then chốt
1. Thiết kế ma trận tương khắc đa phần tử để triệt tiêu dominant strategies?
2. Dùng hàm sigmoid/logistic xếp chồng để kiểm soát diminishing returns?
3. Cân bằng an toàn/thưởng thấp vs. rủi ro/thưởng lớn để tối ưu expected value?

Hàm tiến trình logistic tham chiếu:

$$P(x) = \frac{L}{1 + e^{-k(x - x_0)}}$$

## 📄 Ghi chú trong nhánh

| Ghi chú | Nội dung cốt lõi | Trực quan hóa |
| :--- | :--- | :--- |
| [[10-Atoms/11-Game-Concepts/06-Balancing-Math/transitive-vs-intransitive-relationships\|Transitive vs. Intransitive]] | Tiến hóa tuyến tính vs. kéo – búa – bao | Sơ đồ ngũ giác tương khắc |
| [[10-Atoms/11-Game-Concepts/06-Balancing-Math/triangularity-and-meaningful-risk\|Triangularity & Meaningful Risk]] | Đánh đổi an toàn vs. rủi ro | Risk vs. Reward plot |
| [[10-Atoms/11-Game-Concepts/06-Balancing-Math/progression-curves-and-diminishing-returns\|Progression Curves]] | Tuyến tính, mũ, sigmoid | Công thức LaTeX |
| [[10-Atoms/11-Game-Concepts/06-Balancing-Math/frame-data-and-animation-priority\|Frame Data & Animation Priority]] | Startup, Active, Recovery, cancel | Frame bar |
| [[10-Atoms/11-Game-Concepts/06-Balancing-Math/hitbox-and-hurtbox\|Hitbox & Hurtbox]] | Các hộp va chạm và cách dùng để cân bằng | Bảng phân loại |
| [[10-Atoms/11-Game-Concepts/06-Balancing-Math/parry-and-deflect\|Parry & Deflect]] | Phòng thủ căn nhịp giành quyền chủ động | Bảng đối chiếu |
| [[10-Atoms/11-Game-Concepts/06-Balancing-Math/yomi-and-imperfect-information-play\|Yomi & Imperfect Information]] | Đọc vị, mind games | Bảng lớp đọc vị |
| [[10-Atoms/11-Game-Concepts/06-Balancing-Math/dominant-strategies-and-counterplay\|Dominant Strategies & Counterplay]] | Degenerate strategies & phản đòn | Bảng chiến thuật vs. khắc chế |
| [[10-Atoms/11-Game-Concepts/06-Balancing-Math/dynamic-difficulty-adjustment-mechanisms\|Dynamic Difficulty Adjustment]] | DDA ẩn duy trì kênh Flow | Sơ đồ luồng DDA |
| [[10-Atoms/11-Game-Concepts/06-Balancing-Math/handicap-and-catch-up\|Handicap & Catch-up]] | Chấp điểm và bắt kịp công khai | Bảng nguồn |
| [[10-Atoms/11-Game-Concepts/06-Balancing-Math/player-chosen-difficulty\|Player-Chosen Difficulty]] | Người chơi đặt cược độ khó lấy phần thưởng | Bảng nguồn |
| [[10-Atoms/11-Game-Concepts/06-Balancing-Math/perceived-fairness\|Perceived Fairness]] | Luật hay tùy tiện, đường thắng ổn định | Bảng hai định nghĩa |
| [[10-Atoms/11-Game-Concepts/06-Balancing-Math/boss-complexity-demand-and-depth\|Boss Complexity, Demand & Depth]] | Ba trục đo một trận trùm | Bảng ba trục |
| [[10-Atoms/11-Game-Concepts/06-Balancing-Math/input-vs-output-randomness\|Input vs. Output Randomness]] | May rủi trước hay sau quyết định | Bảng so sánh |
| [[10-Atoms/11-Game-Concepts/06-Balancing-Math/failure-spectrum-and-consequence\|Failure Spectrum & Consequence]] | Các bậc giữa thắng và chết | Bậc thang thất bại |
| [[10-Atoms/11-Game-Concepts/06-Balancing-Math/health-and-regeneration-models\|Health & Regeneration Models]] | Thanh máu là ngân sách cho lỗi | Bảng ba mô hình |
| [[10-Atoms/11-Game-Concepts/06-Balancing-Math/skill-tree-design\|Skill Tree Design]] | Chọn con đường, không chỉ chọn thứ tự | Bảng chẩn đoán |

## 🔗 Liên kết nội ngành
- [[10-Atoms/11-Game-Concepts/03-Player-Psychology/loss-aversion-and-endowment-effect]]
- [[10-Atoms/11-Game-Concepts/03-Player-Psychology/flow-channel-and-anxiety-boredom-balance]]
- [[10-Atoms/11-Game-Concepts/02-Game-Feel/hitstop-and-screen-shake]]

## 🎯 Case study liên quan
- [[40-Case-Studies-and-Analysis/Game-Case-Studies/case-study-street-fighter-ii]]
- [[40-Case-Studies-and-Analysis/Game-Case-Studies/case-study-dark-souls]]
- [[40-Case-Studies-and-Analysis/Game-Case-Studies/case-study-celeste]]
