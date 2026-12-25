---
title: "MOC - UI/UX & Accessibility"
aliases:
  - Giao diện, Trải nghiệm và Khả năng Tiếp cận
  - UI UX and Accessibility MOC
type: moc
section: 10-Atoms
pillar: "08"
status: landmark
reviewed: false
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
updated: 2026-12-25
---

# 🎛️ 08 · UI/UX & Accessibility

↑ [[10-Atoms/11-Game-Concepts/{index}|Game Design MOC]]

> [!abstract] Tóm tắt cốt lõi
> Giao diện (UI) và Trải nghiệm người dùng (UX) là cầu nối trực tiếp giữa người chơi và thế giới game. Một hệ thống UI/UX xuất sắc giúp người chơi nắm bắt trạng thái game chỉ trong nháy mắt, thao tác tự nhiên và giữ quyền kiểm soát trải nghiệm (*Lens #59: Control*), tiến tới trạng thái lý tưởng khi giao diện trở nên gần như vô hình (*Lens #62: Transparency*). Nhánh này tập trung vào việc loại bỏ ma sát thừa (Quality of Life), tối ưu hóa kênh truyền tải thông tin, thiết kế quy trình làm quen (onboarding) và mở rộng khả năng tiếp cận (accessibility) mà không đánh mất ý đồ nghệ thuật gốc.

---

## 🗺️ Bản đồ Cấu trúc Nhánh `08-UI-UX-and-Accessibility`

```mermaid
graph TD
    Root["08-UI-UX-and-Accessibility"]

    Root --> QoL["1. Quality of Life & Friction Reduction<br/>Menu flow, In-game Wiki, Checkpoints"]
    Root --> Diegetic["2. Diegetic UI & Information Channels<br/>Vị trí của thông tin, kênh nghe – nhìn – rung"]
    Root --> Travel["3. Fast Travel & Traversal<br/>Chi phí di chuyển, mạng lưới, đường tắt"]

    QoL -. "Giảm tải nhận thức" .-> Psy["03: Attentional Hierarchy & Cognitive Load"]
    Diegetic -. "Phản hồi Đa giác quan" .-> Feel["02: Game Feel & Juice"]
```

---

## 📚 Danh mục Ghi chú Trọng tâm

1. **[[10-Atoms/11-Game-Concepts/08-UI-UX/quality-of-life-and-friction-reduction|Quality of Life & Friction Reduction]]:** Phân biệt ma sát có chủ đích (thử thách) với ma sát thừa (lỗi giao diện, thời gian chết); tối ưu luồng menu, công cụ tra cứu tại chỗ (nested tooltips, monster guide) và lưới an toàn.
2. **[[10-Atoms/11-Game-Concepts/08-UI-UX/diegetic-ui-and-information-channels|Diegetic UI & Information Channels]]:** Vật mang tin có thuộc hư cấu và có nằm trong không gian 3D không; khi nào dùng HUD, vật trong thế giới (_Dead Space_), âm thanh hay rung.
3. **[[10-Atoms/11-Game-Concepts/08-UI-UX/fast-travel-and-traversal|Fast Travel & Traversal]]:** Chi phí di chuyển để làm gì, và các cách cắt giảm mà không thu nhỏ thế giới.

### 📝 Sẽ viết (chưa có bài)
- **Onboarding, Tutorials & Cognitive Ease:** Tách nhỏ hướng dẫn theo tiến độ đầu tư cảm xúc của người chơi, dạy thông qua hành động thay vì chữ (_Portal_, _Threes_, _Into the Breach_) và dùng _UI tiến hóa_ (_Mini Metro_).
- **Accessibility & Assist Modes:** Tùy chỉnh vi mô tách rời khỏi nhãn Easy/Normal/Hard (_Celeste Assist Mode_, _Forza Horizon 4_ driving assists, _Tunic_), phụ đề và tín hiệu đa kênh cho người khuyết tật.

---

## 🔗 Liên kết Hệ sinh thái Độ khó (4 Lớp)

- **Lớp Giao diện & Tùy biến (`08`):** Accessibility & Assist Modes _(sẽ viết)_ — _Cung cấp công cụ tự điều chỉnh trải nghiệm._
- **Lớp Tâm lý (`03`):** [[10-Atoms/11-Game-Concepts/03-Player-Psychology/flow-channel-and-anxiety-boredom-balance|Flow Channel & Ego Stigma]] — _Xử lý lo âu, chán nản và rào cản cái tôi._
- **Lớp Kiến trúc Hệ thống (`01`):** [[10-Atoms/11-Game-Concepts/01-Systems-Economy/positive-and-negative-feedback-loops|Dynamic Difficulty & Balancing Loops]] — _Cân bằng động và độ khó nội tại từ build/tài nguyên._
- **Lớp Toán học & Không gian (`05`, `06`):** [[10-Atoms/11-Game-Concepts/06-Balancing-Math/progression-curves-and-diminishing-returns|Difficulty Curves & Budgets]] — _Đường cong độ khó và điểm hồi sinh (Safety Nets)._
