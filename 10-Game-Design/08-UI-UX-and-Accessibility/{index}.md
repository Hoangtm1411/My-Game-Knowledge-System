---
title: "MOC - UI/UX & Accessibility"
aliases:
  - Giao diện, Trải nghiệm và Khả năng Tiếp cận
  - UI UX and Accessibility MOC
type: moc
section: 10-Game-Design
pillar: "08"
status: landmark
tags:
  - game-design
  - moc
  - ui-ux
  - accessibility
  - quality-of-life
sources:
  - "The Art of Game Design (Schell, 3rd ed).pdf"
  - "Advanced Game Design (Sellers).pdf"
  - "Game Maker's Toolkit"
  - "NOBL Games"
  - "Design Doc"
  - "Juniper Dev"
created: 2026-12-12
updated: 2026-12-12
---

# 🎛️ 08 · UI/UX & Accessibility

↑ [[10-Game-Design/{index}|Game Design MOC]]

> [!abstract] Tóm tắt cốt lõi
> Giao diện (UI) và Trải nghiệm người dùng (UX) là cầu nối trực tiếp giữa người chơi và thế giới game. Một hệ thống UI/UX xuất sắc giúp người chơi nắm bắt trạng thái game chỉ trong nháy mắt, thao tác tự nhiên và giữ quyền kiểm soát trải nghiệm (*Lens #59: Control*), tiến tới trạng thái lý tưởng khi giao diện trở nên gần như vô hình (*Lens #62: Transparency*). Nhánh này tập trung vào việc loại bỏ ma sát thừa (Quality of Life), tối ưu hóa kênh truyền tải thông tin, thiết kế quy trình làm quen (onboarding) và mở rộng khả năng tiếp cận (accessibility) mà không đánh mất ý đồ nghệ thuật gốc.

---

## 🗺️ Bản đồ Cấu trúc Nhánh `08-UI-UX-and-Accessibility`

```mermaid
graph TD
    Root["08-UI-UX-and-Accessibility"]

    Root --> QoL["[[quality-of-life-and-friction-reduction|1. Quality of Life & Friction Reduction]]<br/>Menu flow, Fast Travel, In-game Wiki, Checkpoints"]
    Root --> Diegetic["[[diegetic-ui-and-information-channels|2. Diegetic UI & Information Channels]]<br/>HUD tối giản, Chunking, Định luật Fitts"]
    Root --> Onboarding["[[onboarding-tutorials-and-cognitive-ease|3. Onboarding & Tutorials]]<br/>Chia nhỏ bài học, Kinesthetic Learning, Affordances"]
    Root --> Access["[[accessibility-and-assist-modes|4. Accessibility & Assist Modes]]<br/>Tách độ khó thao tác khỏi thử thách cốt lõi"]

    QoL -. "Giảm tải nhận thức" .-> Psy["03: Attentional Hierarchy & Cognitive Load"]
    Access -. "Phối hợp 4 lớp Độ khó" .-> Diff["01: Systems / 03: Psychology / 06: Balancing"]
    Diegetic -. "Phản hồi Đa giác quan" .-> Feel["02: Game Feel & Juice"]
```

---

## 📚 Danh mục Ghi chú Trọng tâm

1. **[[10-Game-Design/08-UI-UX-and-Accessibility/quality-of-life-and-friction-reduction|Quality of Life & Friction Reduction]]:** Phân biệt ma sát có chủ đích (thử thách) với ma sát thừa (lỗi giao diện, thời gian chết); tối ưu luồng menu, công cụ tra cứu tại chỗ (nested tooltips, monster guide) và thiết kế Fast Travel.
2. **[[10-Game-Design/08-UI-UX-and-Accessibility/diegetic-ui-and-information-channels|Diegetic UI & Information Channels]]:** Sắp xếp thứ tự ưu tiên thông tin, ánh xạ kênh hiển thị (_The Legend of Zelda_), tích hợp giao diện vào thế giới (_Dead Space_, _Kingdom Come_, _Ghost of Tsushima_) và kỹ thuật nhóm thông tin (_Chunking_ trong _Vampire Survivors_, _Balatro_).
3. **[[10-Game-Design/08-UI-UX-and-Accessibility/onboarding-tutorials-and-cognitive-ease|Onboarding, Tutorials & Cognitive Ease]]:** Tách nhỏ hướng dẫn theo tiến độ đầu tư cảm xúc của người chơi, dạy thông qua hành động thay vì chữ (_Portal_, _Threes_, _Into the Breach_) và dùng _UI tiến hóa_ (_Mini Metro_).
4. **[[10-Game-Design/08-UI-UX-and-Accessibility/accessibility-and-assist-modes|Accessibility & Assist Modes]]:** Tùy chỉnh vi mô tách rời khỏi nhãn Easy/Normal/Hard (_Celeste Assist Mode_, _Forza Horizon 4_ driving assists, _Tunic_), phụ đề và tín hiệu đa kênh cho người khuyết tật.

---

## 🔗 Liên kết Hệ sinh thái Độ khó (4 Lớp)

- **Lớp Giao diện & Tùy biến (`08`):** [[10-Game-Design/08-UI-UX-and-Accessibility/accessibility-and-assist-modes|Accessibility & Assist Modes]] — _Cung cấp công cụ tự điều chỉnh trải nghiệm._
- **Lớp Tâm lý (`03`):** [[10-Game-Design/03-Player-Psychology-Behavior/flow-channel-and-anxiety-boredom-balance|Flow Channel & Ego Stigma]] — _Xử lý lo âu, chán nản và rào cản cái tôi._
- **Lớp Kiến trúc Hệ thống (`01`):** [[10-Game-Design/01-Systems-Thinking-Economy/positive-and-negative-feedback-loops|Dynamic Difficulty & Balancing Loops]] — _Cân bằng động và độ khó nội tại từ build/tài nguyên._
- **Lớp Toán học & Không gian (`05`, `06`):** [[10-Game-Design/06-Game-Balancing-Decision-Math/progression-curves-and-diminishing-returns|Difficulty Curves & Budgets]] — _Đường cong độ khó và điểm hồi sinh (Safety Nets)._
