---
title: "Case Study – BlazBlue Entropy Effect"
aliases:
  - BlazBlue Entropy Effect
  - BBEE
type: case-study
section: 70-Field-Notes-Reviews
status: scaffold
tags:
  - case-study
  - field-notes
  - roguelite
  - action
  - game-feel
game: "BlazBlue Entropy Effect"
sources:
  - "After 30h playing – Review on Steam (https://steamcommunity.com/profiles/76561199178474066/recommended/2273430/)"
  - "Playthrough & Systems Analysis"
created: 2026-12-03
updated: 2026-12-11
---
# Case Study – BlazBlue Entropy Effect

↑ [[70-Field-Notes-Reviews/{index}|70 · Field Notes & Reviews]] · ↔ [[10-Game-Design/07-Gaming-Evolution-History/02-Genre-Lineages/evolution-of-roguelikes-to-roguelites|Evolution of Roguelikes to Roguelites]]

> [!abstract] Trọng tâm phân tích
> *BlazBlue Entropy Effect* (91Act) là ví dụ xuất sắc về việc lai ghép **ADN game đối kháng 2D** (moveset sâu, cancel, frame data, game feel sắc bén) vào cấu trúc **Action Roguelite**, đồng thời giải quyết hai bài toán kinh điển của Roguelite bằng hệ thống **Evotype Inheritance** (tiến trình ngang theo tổ hợp build) và **Entropy** (chủ động tái cân bằng đường cong độ khó).
>
> 🔗 **Nguồn neo trải nghiệm thực tế:** [After 30h playing – Review on Steam](https://steamcommunity.com/profiles/76561199178474066/recommended/2273430/)

---
## Bối cảnh & Mục tiêu thiết kế

Phần lớn Action Roguelite gặp phải hai điểm nghẽn:
1. **Combat nông ở đầu game:** Nhân vật thường chỉ có 1–2 đòn đánh cơ bản và dựa chủ yếu vào chỉ số/hiệu ứng thụ động rơi ngẫu nhiên.
2. **Nghịch lý độ khó đảo ngược (Reverse Difficulty Curve):** Meta-progression theo kiểu tăng máu/sát thương gốc khiến lượt chơi về sau trở nên dễ dãi và mất động lực rèn kỹ năng.

*BlazBlue Entropy Effect* kế thừa dàn nhân vật và cảm giác đánh từ dòng game đối kháng *BlazBlue*, rồi đặt họ vào vòng lặp *run-based* của Roguelite để người chơi vừa có **độ sâu thao tác (kinesthetic expression)** vừa có **độ sâu tổ hợp hệ thống (buildcraft)**.

---
## Cơ chế nổi bật

### 1. Tách đôi nâng cấp in-run: `Potential` vs. `Tactics`
- **Potential (Mở rộng Moveset / Động học):** Mở khóa và biến đổi trực tiếp bộ chiêu thức đặc thù của từng nhân vật (đòn trên không, chuỗi combo mới, cơ chế *cancel*, khung bất tử khi *dash*). Đây là lớp nâng cấp **Game Feel & Character Action**.
- **Tactics (Hiệu ứng Nguyên tố & Hiệp đồng):** Các nhánh hiệu ứng chung (Lửa, Băng, Lôi, Độc, Ánh sáng, Bóng tối, Umbra, Blade...) kích hoạt theo điều kiện tấn công/né đòn và ghép cặp thành *Dual Tactics*. Đây là lớp nâng cấp **Buildcraft & Emergence**.

> [!Abstract] Game cho tôi 2 cách để đánh thắng game:
> - Thuộc moveset từng nhân vật, ko dựa quá nhiều vào Tactic (Kiểu chơi thuần game đối kháng)
> - Build nguyên tố và sự thể nghiệm với nhiều kiểu build khác nhau
### 2. Kế thừa `Evotype` (Evotype Inheritance — Tiến trình Ngang)
- Khi kết thúc một run, toàn bộ bộ *Potential* và *Tactics* bạn đã lắp ráp được đóng gói thành một **Evotype** (bản ghi dữ liệu tiến hóa của nhân vật đó).
- Ở các run tiếp theo, người chơi có thể gắn tối đa **2 Evotype** từ các nhân vật khác để thừa hưởng *Legacy Skills* (kỹ năng gọi hỗ trợ) và *Tactics* khởi đầu.
- Thay vì chỉ cộng `+5% HP` nhàm chán, mỗi run thành công trở thành một **"viên gạch xây dựng" (building block)** cho các tổ hợp lai giữa nhiều nhân vật ở run sau.
### 3. Hệ thống `Entropy` (Điều chỉnh Độ khó Chủ động)
- Sau khi làm chủ vòng lặp cơ bản, người chơi tự chọn kích hoạt các mức **Entropy** (tăng độ hung hãn/biến thể chiêu thức của boss, giảm hồi máu, thêm bẫy môi trường...) để đổi lấy cấp *Evotype* cao hơn và phần thưởng tốt hơn.
- Cơ chế này (tương đồng *Heat* của *Hades* hay *Boss Stem Cells* của *Dead Cells*) triệt tiêu hiện tượng game trở nên quá dễ khi đã mở khóa nhiều nâng cấp.

```mermaid
flowchart LR
    Run["Run với Prototype A"] --> Build["Lắp ráp Potential (Moveset)<br/>+ Tactics (Synergy)"]
    Build --> Finish{"Hoàn thành Run"}
    Finish --> Evotype["Đóng gói thành Evotype A"]
    Evotype -- "Kế thừa Legacy Skills & Tactics" --> NextRun["Run mới với Prototype B"]
    Entropy["Bật mức Entropy cao hơn"] -. "Tái cân bằng độ khó" .-> NextRun
```

---

## Phân tích theo lý thuyết

- **Horizontal Meta-progression ([[10-Game-Design/07-Gaming-Evolution-History/02-Genre-Lineages/evolution-of-roguelikes-to-roguelites|Evolution of Roguelikes to Roguelites]]):** *Evotype* biến tiến trình giữa các run thành bài toán mở rộng **không gian trạng thái (State Space)** và tổ hợp kỹ năng, giữ cho người chơi luôn muốn thử nghiệm nhân vật mới để "chế" Evotype cho nhân vật khác.
- **Game Feel & Frame Priority ([[10-Game-Design/02-Game-Feel-Kinesthetics/hitstop-and-screen-shake|Hitstop & Screen Shake]], [[10-Game-Design/06-Game-Balancing-Decision-Math/frame-data-and-animation-priority|Frame Data]]):** Thừa hưởng trực tiếp từ game đối kháng 2D — *hitstop* sắc nét, tín hiệu chiêu thức (*telegraph*) rõ ràng và khả năng *dash-cancel* giúp người chơi kiểm soát rủi ro trong nhịp chiến đấu tốc độ cao.
- **Duy trì Kênh Flow ([[10-Game-Design/03-Player-Psychology-Behavior/flow-channel-and-anxiety-boredom-balance|Flow Channel]]):** Hệ thống *Entropy* trao cho người chơi quyền tự căn chỉnh độ thử thách phù hợp với trình độ thực tế, tránh rơi vào vùng nhàm chán (*boredom*) ở giai đoạn *endgame*.

---

## Bài học rút ra

1. **Tách rõ "cảm giác đánh" khỏi "chỉ số build":** Chia nâng cấp thành *Potential* (làm nhân vật đánh sướng hơn, đa dạng hơn) và *Tactics* (tạo hiệp đồng hệ thống) giúp game giữ được bản sắc hành động ngay cả khi người chơi build theo hiệu ứng thụ động.
2. **Biến thành quả của run cũ thành công cụ sáng tạo cho run mới:** *Evotype Inheritance* là một hình mẫu tiến trình ngang giàu chiều sâu, khuyến khích người chơi luân phiên nhiều nhân vật thay vì chỉ chơi mãi một nhân vật tủ.
3. **Trao quyền tự điều chỉnh độ khó (Opt-in Difficulty):** Mọi Roguelite có meta-progression mạnh đều cần một van xả áp độ khó như *Entropy* để bảo vệ giá trị kỹ năng ở cuối game.

---

## Liên kết liên quan

- **MOC:** [[70-Field-Notes-Reviews/{index}|70 · Field Notes & Reviews]]
- **Studio / IP gốc:**
  - [[10-Game-Design/07-Gaming-Evolution-History/04-Auteurs-and-Studios/arc-system-works|Arc System Works (Chủ sở hữu IP BlazBlue)]]
- **Thể loại:**
  - [[10-Game-Design/07-Gaming-Evolution-History/02-Genre-Lineages/evolution-of-roguelikes-to-roguelites|Evolution of Roguelikes to Roguelites]]
  - [[10-Game-Design/07-Gaming-Evolution-History/02-Genre-Lineages/evolution-of-beat-em-ups-to-stylish-action|Evolution of Beat 'em Ups to Stylish Action]]
- **Cơ chế liên quan:**
  - [[10-Game-Design/01-Systems-Thinking-Economy/state-space-and-emergence|State Space & Emergence]]
  - [[10-Game-Design/02-Game-Feel-Kinesthetics/hitstop-and-screen-shake|Hitstop & Screen Shake]]
  - [[10-Game-Design/03-Player-Psychology-Behavior/flow-channel-and-anxiety-boredom-balance|Flow Channel & Anxiety-Boredom Balance]]
  - [[10-Game-Design/06-Game-Balancing-Decision-Math/frame-data-and-animation-priority|Frame Data & Animation Priority]]
