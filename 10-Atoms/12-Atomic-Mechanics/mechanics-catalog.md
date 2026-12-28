---
title: "Kho Cơ chế Nguyên tử (Atomic Mechanics Catalog)"
aliases:
  - Mechanics Catalog
  - Danh mục Cơ chế Nguyên tử
type: reference
section: 10-Atoms
pillar: "11"
status: scaffold
reviewed: false
tags:
  - game-design
  - mechanics
  - atomic-mechanics
  - catalog
created: 2026-12-19
updated: 2026-12-28
---

# ⚙ Kho Cơ chế Nguyên tử (Atomic Mechanics Catalog)

↑ [[10-Atoms/12-Atomic-Mechanics/{index}|11 · Atomic Mechanics MOC]]

> [!note] Nguồn chân lý (Source of Truth — Chỉ chủ Vault chỉnh sửa)
> **Mechanics Crafting** (trong tab **GDD Crafting**) trên `Knowledge-Dashboard.html` tự động đọc khối dữ liệu `mechanics-catalog` bên dưới (và mọi ghi chú khác trong Vault có `type: mechanic`). Người xem trên web chỉ có thể dùng kho này để lắp ghép, không thể tự thêm cơ chế mới.

## 🧭 Hệ tọa độ Cảm xúc MDA (Điểm neo cho Game Design Brief)

> [!info] Ghi chú phương pháp (khuynh hướng gốc `0–2`, không phải cảm xúc tuyệt đối)
> Theo khung **MDA** (*Hunicke, LeBlanc, Zubek, 2004*), cảm xúc cuối cùng nảy sinh ở tầng **Dynamics** khi nhiều cơ chế tương tác với nhau. Mỗi cơ chế trong kho chỉ gắn **khuynh hướng gốc (`0`: không · `1`: hỗ trợ · `2`: tạo mạnh)** để hỗ trợ gợi ý khi bạn viết *Game Design Brief*:
> - **5 trục chính (dẫn dắt trực tiếp bởi cơ chế nguyên tử):** `challenge` *(Thử thách / Kỷ luật)* · `tension` *(Căng thẳng / Rủi ro)* · `flow` *(Trơn tru / Quyền năng)* · `discovery` *(Khám phá / Tò mò)* · `expression` *(Biểu đạt / Sáng tạo)*.
> - **3 trục phụ (MDA mở rộng — phụ thuộc ngữ cảnh/thẩm mỹ/xã hội):** `fellowship` *(Kết nối xã hội)* · `submission` *(Thư giãn / Lặp êm dịu)* · `sensation` *(Cảm giác giác quan / Juice)*.
> - *(Hai trục `Narrative` và `Fantasy` thuộc lớp Cốt truyện & Thẩm mỹ — nằm ngoài phạm vi của Mechanics Crafting. Cốt truyện dựng ở **Narrative Crafting**.)*

## 📋 Bảng tra cứu nhanh & Liên kết Lịch sử

| Mã | Cơ chế | Nhóm | Phạm vi | Độ nặng | Khởi nguồn | Dòng Lịch sử |
| :--- | :--- | :--- | :--- | :---: | :--- | :--- |
| `MEC-01` | **Ability-Gated Progression** *(Mở khóa bản đồ bằng kỹ năng)* | Tiến trình | ⚙ Cơ chế | 3đ | Metroid (1986) | [[30-History-and-Lineages/Genre-Lineages/evolution-of-metroidvania\|Evolution of Metroidvania]] |
| `MEC-02` | **Coyote Time & Jump Buffering** *(Ân hạn mép vực & Đệm nút nhảy)* | Di chuyển | ⚙ Cơ chế | 1đ | Donkey Kong Country (1994) | [[30-History-and-Lineages/Genre-Lineages/evolution-of-platformers\|Evolution of Platformers]] |
| `MEC-03` | **Air Dash / Directional Boost** *(Lướt định hướng trên không)* | Di chuyển | ⚙ Cơ chế | 2đ | Mega Man X (1993) | [[30-History-and-Lineages/Genre-Lineages/evolution-of-platformers\|Evolution of Platformers]] |
| `MEC-04` | **Pogo / Downward Bounce** *(Chém nảy xuống)* | Di chuyển | ⚙ Cơ chế | 1đ | DuckTales (1989) | [[30-History-and-Lineages/Genre-Lineages/evolution-of-platformers\|Evolution of Platformers]] |
| `MEC-05` | **Stamina Management** *(Quản lý Thể lực)* | Tài nguyên | ⚙ Cơ chế | 2đ | Demon's Souls (2009) | [[30-History-and-Lineages/Genre-Lineages/evolution-of-soulsborne\|Evolution of Soulsborne]] |
| `MEC-06` | **I-Frame Dodge Roll** *(Né có khung hình bất tử)* | Chiến đấu | ⚙ Cơ chế | 2đ | Monster Hunter / Demon's Souls (2004) | [[30-History-and-Lineages/Genre-Lineages/evolution-of-soulsborne\|Evolution of Soulsborne]] |
| `MEC-07` | **Corpse Run (Soul Retrieval)** *(Nhặt lại tài nguyên tại nơi chết)* | Tài nguyên | ⚙ Cơ chế | 1đ | Demon's Souls (2009) | [[30-History-and-Lineages/Genre-Lineages/evolution-of-soulsborne\|Evolution of Soulsborne]] |
| `MEC-08` | **Hitstop & Frame Advantage** *(Khựng đòn & Lợi thế Frame)* | Chiến đấu | ⚙ Cơ chế | 1đ | Street Fighter II (1991) | [[30-History-and-Lineages/Genre-Lineages/evolution-of-fighting-games\|Evolution of Fighting Games]] |
| `MEC-09` | **Animation Cancel / Combo Link** *(Hủy động tác nối chuỗi)* | Chiến đấu | ⚙ Cơ chế | 3đ | Street Fighter II (1991) | [[30-History-and-Lineages/Genre-Lineages/evolution-of-fighting-games\|Evolution of Fighting Games]] |
| `MEC-10` | **Style / Rank Feedback Meter** *(Thước đo Phong cách)* | Hệ thống | ⚙ Cơ chế | 2đ | Devil May Cry (2001) | [[30-History-and-Lineages/Genre-Lineages/evolution-of-beat-em-ups-to-stylish-action\|Beat 'em Ups → Stylish Action]] |
| `MEC-11` | **Permadeath + Meta-Progression** *(Chết mất lượt + Tích lũy vĩnh viễn)* | Tiến trình | ⚙ Cơ chế | 3đ | Spelunky / Rogue Legacy (2008) | [[30-History-and-Lineages/Genre-Lineages/evolution-of-roguelikes-to-roguelites\|Roguelikes → Roguelites]] |
| `MEC-12` | **Draft / Boon Build Synergy** *(Chọn 1 trong 3 nâng cấp)* | Hệ thống | ⚙ Cơ chế | 2đ | Slay the Spire / Hades (2017) | [[30-History-and-Lineages/Genre-Lineages/evolution-of-roguelikes-to-roguelites\|Roguelikes → Roguelites]] |
| `MEC-13` | **Procedural Level Generation** *(Sinh màn chơi bằng thuật toán)* | Công nghệ | ⚡ Công nghệ | 3đ | Rogue (1980) | [[30-History-and-Lineages/Genre-Lineages/evolution-of-roguelikes-to-roguelites\|Roguelikes → Roguelites]] |
| `MEC-14` | **Systemic Physics & Chemistry Engine** *(Mô phỏng Vật lý & Nguyên tố)* | Công nghệ | ⚡ Công nghệ | 3đ | System Shock / Thief (1994) | [[30-History-and-Lineages/Genre-Lineages/evolution-of-immersive-sims\|Evolution of Immersive Sims]] |
| `MEC-15` | **3D Lock-On Camera (Z-Targeting)** *(Khóa mục tiêu Camera 3D)* | Công nghệ | ⚡ Công nghệ | 2đ | Zelda: Ocarina of Time (1998) | [[30-History-and-Lineages/Genre-Lineages/evolution-of-soulsborne\|Evolution of Soulsborne]] |
| `MEC-16` | **Turn-Based Grid & Action Points** *(Lượt đi theo ô & Điểm hành động)* | Hệ thống | ⚙ Cơ chế | 2đ | Little Wars (1913) | [[30-History-and-Lineages/Genre-Lineages/hg-wells-little-wars-and-tabletop-wargaming\|Little Wars & Tabletop Wargaming]] |

---

## 🧬 Dữ liệu cấu trúc (Dashboard Catalog Data)

```json mechanics-catalog
[
  {
    "id": "MEC-01",
    "name": "Ability-Gated Progression",
    "viName": "Mở khóa bản đồ bằng kỹ năng",
    "category": "Tiến trình",
    "scope": "mechanic",
    "cost": 3,
    "short": "Kỹ năng di chuyển/tương tác mới đóng vai trò như chìa khóa mở khu vực bị khóa trước đó.",
    "atomicTest": "Đứng độc lập được chỉ với bản đồ liên kết + chướng ngại vật (không cần chiến đấu hay cốt truyện).",
    "originYear": 1986,
    "originGame": "Metroid",
    "historyNote": "30-History-and-Lineages/Genre-Lineages/evolution-of-metroidvania",
    "historyLabel": "Evolution of Metroidvania",
    "games": ["Metroid", "Castlevania: SotN", "Hollow Knight", "Ori", "Zelda: A Link to the Past"],
    "mda": { "challenge": 1, "tension": 0, "flow": 1, "discovery": 2, "expression": 0, "fellowship": 0, "submission": 0, "sensation": 0 }
  },
  {
    "id": "MEC-02",
    "name": "Coyote Time & Jump Buffering",
    "viName": "Ân hạn mép vực & Đệm nút nhảy",
    "category": "Di chuyển",
    "scope": "mechanic",
    "cost": 1,
    "short": "Cho phép nhảy trong vài frame sau khi rời mép bục, và ghi nhớ nút nhảy bấm sớm trước khi chạm đất.",
    "atomicTest": "Chỉ cần 1 nhân vật nhảy qua bục là cơ chế đã vận hành trọn vẹn.",
    "originYear": 1994,
    "originGame": "Donkey Kong Country",
    "historyNote": "30-History-and-Lineages/Genre-Lineages/evolution-of-platformers",
    "historyLabel": "Evolution of Platformers",
    "games": ["Celeste", "Hollow Knight", "Super Meat Boy", "Donkey Kong Country"],
    "mda": { "challenge": 0, "tension": 0, "flow": 2, "discovery": 0, "expression": 0, "fellowship": 0, "submission": 1, "sensation": 1 }
  },
  {
    "id": "MEC-03",
    "name": "Air Dash / Directional Boost",
    "viName": "Lướt định hướng trên không",
    "category": "Di chuyển",
    "scope": "mechanic",
    "cost": 2,
    "short": "Đoạn bứt tốc ngắn theo 4 hoặc 8 hướng trên không, thường có giới hạn số lần cho tới khi chạm đất.",
    "atomicTest": "Độc lập hoàn toàn: biến không gian 2D/3D thành bài toán quỹ đạo và căn thời điểm.",
    "originYear": 1993,
    "originGame": "Mega Man X",
    "historyNote": "30-History-and-Lineages/Genre-Lineages/evolution-of-platformers",
    "historyLabel": "Evolution of Platformers",
    "games": ["Celeste", "Mega Man X", "Hollow Knight", "Hades", "Hyper Light Drifter"],
    "mda": { "challenge": 1, "tension": 0, "flow": 2, "discovery": 1, "expression": 2, "fellowship": 0, "submission": 0, "sensation": 1 }
  },
  {
    "id": "MEC-04",
    "name": "Pogo / Downward Bounce",
    "viName": "Chém nảy xuống (Pogo)",
    "category": "Di chuyển",
    "scope": "mechanic",
    "cost": 1,
    "short": "Tấn công hướng xuống dưới lên gai hoặc kẻ địch để bật ngược lên trên và làm mới trạng thái trên không.",
    "atomicTest": "Vừa là công cụ vượt địa hình vừa là đòn đánh, hoạt động độc lập chỉ với hitbox hướng xuống.",
    "originYear": 1989,
    "originGame": "DuckTales (NES)",
    "historyNote": "30-History-and-Lineages/Genre-Lineages/evolution-of-platformers",
    "historyLabel": "Evolution of Platformers",
    "games": ["DuckTales", "Shovel Knight", "Hollow Knight", "Zelda II"],
    "mda": { "challenge": 2, "tension": 1, "flow": 2, "discovery": 1, "expression": 1, "fellowship": 0, "submission": 0, "sensation": 1 }
  },
  {
    "id": "MEC-05",
    "name": "Stamina Management",
    "viName": "Quản lý Thể lực (Stamina)",
    "category": "Tài nguyên",
    "scope": "mechanic",
    "cost": 2,
    "short": "Mọi hành động tấn công, né tránh, đỡ đòn tiêu hao chung một thanh tài nguyên tự hồi nhanh.",
    "atomicTest": "Tự tạo ra nhịp đánh – nghỉ và áp lực quản trị rủi ro mà không cần thêm hệ thống phụ.",
    "originYear": 2009,
    "originGame": "Demon's Souls",
    "historyNote": "30-History-and-Lineages/Genre-Lineages/evolution-of-soulsborne",
    "historyLabel": "Evolution of Soulsborne",
    "games": ["Dark Souls", "Elden Ring", "Monster Hunter", "Zelda: BotW", "Nioh"],
    "mda": { "challenge": 2, "tension": 2, "flow": 0, "discovery": 0, "expression": 0, "fellowship": 0, "submission": 0, "sensation": 0 }
  },
  {
    "id": "MEC-06",
    "name": "I-Frame Dodge Roll",
    "viName": "Né có khung hình bất tử (I-Frames)",
    "category": "Chiến đấu",
    "scope": "mechanic",
    "cost": 2,
    "short": "Hành động né tránh vô hiệu hóa sát thương trong một cửa sổ frame chính xác để xuyên qua đòn đánh.",
    "atomicTest": "Đứng 1 mình biến mọi va chạm thành bài toán đọc nhịp (timing) thay vì chỉ né vị trí.",
    "originYear": 2004,
    "originGame": "Monster Hunter / Demon's Souls",
    "historyNote": "30-History-and-Lineages/Genre-Lineages/evolution-of-soulsborne",
    "historyLabel": "Evolution of Soulsborne",
    "games": ["Dark Souls", "Hades", "Enter the Gungeon", "Monster Hunter", "Bayonetta"],
    "mda": { "challenge": 2, "tension": 2, "flow": 2, "discovery": 0, "expression": 1, "fellowship": 0, "submission": 0, "sensation": 1 }
  },
  {
    "id": "MEC-07",
    "name": "Corpse Run (Soul Retrieval)",
    "viName": "Nhặt lại tài nguyên tại nơi chết",
    "category": "Tài nguyên",
    "scope": "mechanic",
    "cost": 1,
    "short": "Chết làm rơi toàn bộ tiền/điểm tích lũy tại vị trí cũ; có đúng 1 cơ hội quay lại nhặt trước khi mất vĩnh viễn.",
    "atomicTest": "Hoạt động độc lập ở mọi thể loại có điểm hồi sinh và tài nguyên tích lũy.",
    "originYear": 2009,
    "originGame": "Demon's Souls",
    "historyNote": "30-History-and-Lineages/Genre-Lineages/evolution-of-soulsborne",
    "historyLabel": "Evolution of Soulsborne",
    "games": ["Dark Souls", "Hollow Knight", "Shovel Knight", "Nioh", "Minecraft (drop items)"],
    "mda": { "challenge": 1, "tension": 2, "flow": 0, "discovery": 0, "expression": 0, "fellowship": 0, "submission": 0, "sensation": 0 }
  },
  {
    "id": "MEC-08",
    "name": "Hitstop & Frame Advantage",
    "viName": "Khựng đòn (Hitstop) & Lợi thế Frame",
    "category": "Chiến đấu",
    "scope": "mechanic",
    "cost": 1,
    "short": "Đóng băng hoạt ảnh vài frame ngay khoảnh khắc va chạm để nhấn mạnh lực đánh và tạo cửa sổ phản ứng.",
    "atomicTest": "Độc lập trên mọi hệ thống va chạm cận chiến hoặc đối kháng.",
    "originYear": 1991,
    "originGame": "Street Fighter II",
    "historyNote": "30-History-and-Lineages/Genre-Lineages/evolution-of-fighting-games",
    "historyLabel": "Evolution of Fighting Games",
    "games": ["Street Fighter II", "Guilty Gear", "Hollow Knight", "Devil May Cry 5", "Monster Hunter"],
    "mda": { "challenge": 1, "tension": 0, "flow": 2, "discovery": 0, "expression": 0, "fellowship": 0, "submission": 0, "sensation": 2 }
  },
  {
    "id": "MEC-09",
    "name": "Animation Cancel / Combo Link",
    "viName": "Hủy động tác nối chuỗi (Cancel)",
    "category": "Chiến đấu",
    "scope": "mechanic",
    "cost": 3,
    "short": "Ngắt phần thu đòn (recovery) của một chiêu để chuyển thẳng sang chiêu khác, tạo chuỗi combo tự do.",
    "atomicTest": "Chỉ cần 2 động tác trở lên là đã tạo ra chiều sâu biểu đạt và kỹ năng thực thi.",
    "originYear": 1991,
    "originGame": "Street Fighter II",
    "historyNote": "30-History-and-Lineages/Genre-Lineages/evolution-of-fighting-games",
    "historyLabel": "Evolution of Fighting Games",
    "games": ["Street Fighter II", "Devil May Cry 5", "Guilty Gear Strive", "BlazBlue Entropy Effect"],
    "mda": { "challenge": 2, "tension": 0, "flow": 2, "discovery": 0, "expression": 2, "fellowship": 0, "submission": 0, "sensation": 1 }
  },
  {
    "id": "MEC-10",
    "name": "Style / Rank Feedback Meter",
    "viName": "Thước đo Phong cách (Style Rank)",
    "category": "Hệ thống",
    "scope": "mechanic",
    "cost": 2,
    "short": "Chấm điểm liên tục sự đa dạng đòn đánh và việc không bị trúng đòn, khuyến khích chơi sáng tạo thay vì lặp 1 chiêu tối ưu.",
    "atomicTest": "Có thể gắn lên bất kỳ vòng lặp hành động nào để đổi mục tiêu từ 'thắng' sang 'thắng đẹp'.",
    "originYear": 2001,
    "originGame": "Devil May Cry",
    "historyNote": "30-History-and-Lineages/Genre-Lineages/evolution-of-beat-em-ups-to-stylish-action",
    "historyLabel": "Beat 'em Ups → Stylish Action",
    "games": ["Devil May Cry", "Bayonetta", "Ultrakill", "Hi-Fi Rush"],
    "mda": { "challenge": 2, "tension": 1, "flow": 1, "discovery": 0, "expression": 2, "fellowship": 0, "submission": 0, "sensation": 1 }
  },
  {
    "id": "MEC-11",
    "name": "Permadeath + Meta-Progression",
    "viName": "Chết mất lượt + Tích lũy vĩnh viễn",
    "category": "Tiến trình",
    "scope": "mechanic",
    "cost": 3,
    "short": "Mỗi lượt chơi bắt đầu lại từ đầu khi thua, nhưng giữ lại một phần tài nguyên mở khóa nâng cấp dài hạn.",
    "atomicTest": "Tự tạo ra cấu trúc vòng lặp ngắn (run) lồng trong vòng lặp dài (meta).",
    "originYear": 2008,
    "originGame": "Spelunky / Rogue Legacy",
    "historyNote": "30-History-and-Lineages/Genre-Lineages/evolution-of-roguelikes-to-roguelites",
    "historyLabel": "Roguelikes → Roguelites",
    "games": ["Hades", "Dead Cells", "BlazBlue Entropy Effect", "Rogue Legacy", "Slay the Spire"],
    "mda": { "challenge": 2, "tension": 2, "flow": 0, "discovery": 1, "expression": 0, "fellowship": 0, "submission": 0, "sensation": 0 }
  },
  {
    "id": "MEC-12",
    "name": "Draft / Boon Build Synergy",
    "viName": "Chọn 1 trong 3 nâng cấp (Draft)",
    "category": "Hệ thống",
    "scope": "mechanic",
    "cost": 2,
    "short": "Sau mỗi chặng, người chơi chọn 1 trong số ít lựa chọn ngẫu nhiên để cộng hưởng dần thành build riêng.",
    "atomicTest": "Độc lập ở cả game hành động, thẻ bài lẫn chiến thuật tự động.",
    "originYear": 2017,
    "originGame": "Slay the Spire / Hades",
    "historyNote": "30-History-and-Lineages/Genre-Lineages/evolution-of-roguelikes-to-roguelites",
    "historyLabel": "Roguelikes → Roguelites",
    "games": ["Slay the Spire", "Hades", "Vampire Survivors", "BlazBlue Entropy Effect"],
    "mda": { "challenge": 1, "tension": 0, "flow": 1, "discovery": 2, "expression": 2, "fellowship": 0, "submission": 1, "sensation": 0 }
  },
  {
    "id": "MEC-13",
    "name": "Procedural Level Generation",
    "viName": "Sinh màn chơi bằng thuật toán",
    "category": "Công nghệ",
    "scope": "tech",
    "cost": 3,
    "short": "Thuật toán ghép phòng/địa hình theo quy tắc mỗi lượt chơi, biến đọc-thuộc-lòng thành ứng biến trực tiếp.",
    "atomicTest": "Cần phần Công nghệ (thuật toán sinh & kiểm chứng đường đi) để vận hành luật tái chơi vô hạn.",
    "originYear": 1980,
    "originGame": "Rogue",
    "historyNote": "30-History-and-Lineages/Genre-Lineages/evolution-of-roguelikes-to-roguelites",
    "historyLabel": "Roguelikes → Roguelites",
    "games": ["Rogue", "Spelunky", "Hades", "Dead Cells", "Minecraft"],
    "mda": { "challenge": 1, "tension": 1, "flow": 0, "discovery": 2, "expression": 0, "fellowship": 0, "submission": 1, "sensation": 0 }
  },
  {
    "id": "MEC-14",
    "name": "Systemic Physics & Chemistry Engine",
    "viName": "Mô phỏng Vật lý & Tương tác Nguyên tố",
    "category": "Công nghệ",
    "scope": "tech",
    "cost": 3,
    "short": "Luật lửa–gió–nước–điện–trọng lực chạy nhất quán trên mọi vật thể, tạo lời giải nảy sinh ngoài kịch bản.",
    "atomicTest": "Gắn chặt với Công nghệ engine mô phỏng; chỉ cần 1 phòng trống có vật thể là đã chơi được.",
    "originYear": 1994,
    "originGame": "System Shock / Thief",
    "historyNote": "30-History-and-Lineages/Genre-Lineages/evolution-of-immersive-sims",
    "historyLabel": "Evolution of Immersive Sims",
    "games": ["Zelda: Breath of the Wild", "Deus Ex", "Prey", "Noita", "Divinity: OS2"],
    "mda": { "challenge": 1, "tension": 1, "flow": 1, "discovery": 2, "expression": 2, "fellowship": 0, "submission": 1, "sensation": 1 }
  },
  {
    "id": "MEC-15",
    "name": "3D Lock-On Camera (Z-Targeting)",
    "viName": "Khóa mục tiêu Camera 3D",
    "category": "Công nghệ",
    "scope": "tech",
    "cost": 2,
    "short": "Neo góc quay camera vào mục tiêu trong không gian 3D, đổi trục di chuyển sang quỹ đạo tròn quanh địch.",
    "atomicTest": "Giải quyết bài toán công nghệ camera 3D, làm nền cho chiến đấu cận chiến 3D hiện đại.",
    "originYear": 1998,
    "originGame": "Zelda: Ocarina of Time",
    "historyNote": "30-History-and-Lineages/Genre-Lineages/evolution-of-soulsborne",
    "historyLabel": "Evolution of Soulsborne",
    "games": ["Zelda: Ocarina of Time", "Dark Souls", "Devil May Cry", "Sekiro"],
    "mda": { "challenge": 1, "tension": 1, "flow": 2, "discovery": 0, "expression": 0, "fellowship": 0, "submission": 0, "sensation": 0 }
  },
  {
    "id": "MEC-16",
    "name": "Turn-Based Grid & Action Points",
    "viName": "Lượt đi theo ô & Điểm hành động",
    "category": "Hệ thống",
    "scope": "mechanic",
    "cost": 2,
    "short": "Không gian chia lưới và thời gian chia lượt với ngân sách điểm hành động cố định mỗi lượt.",
    "atomicTest": "Cơ chế nguyên thủy độc lập từ wargame bàn cờ tới chiến thuật số hiện đại.",
    "originYear": 1913,
    "originGame": "Little Wars (H.G. Wells)",
    "historyNote": "30-History-and-Lineages/Genre-Lineages/hg-wells-little-wars-and-tabletop-wargaming",
    "historyLabel": "Little Wars & Tabletop Wargaming",
    "games": ["XCOM", "Into the Breach", "Fire Emblem", "Baldur's Gate 3"],
    "mda": { "challenge": 2, "tension": 2, "flow": 0, "discovery": 1, "expression": 1, "fellowship": 1, "submission": 1, "sensation": 0 }
  }
]
```
