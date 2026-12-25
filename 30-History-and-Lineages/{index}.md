---
title: "30 · History & Lineages – Lịch sử & Phả hệ Game"
aliases:
  - Lịch sử & Tiến trình Tiến hóa Game
  - Gaming History MOC
  - MOC - Gaming Evolution & History
type: moc
section: 30-History-and-Lineages
status: landmark
reviewed: false
tags:
  - moc
  - game-design
  - gaming-history
  - genre-evolution
  - gmtk
sources:
  - "Game Maker's Toolkit"
  - "Game Feel (Swink)"
  - "Advanced Game Design (Sellers)"
  - "Core-A Gaming"
  - "Masahiro Sakurai on Creating Games"
created: 2026-12-03
updated: 2026-12-25
---

# 🎞️ 30 · History & Lineages — Lịch sử & Phả hệ Game

> [!abstract] Tóm tắt cốt lõi
> **Lớp 3 (`30-History-and-Lineages`)** là **"Cuộn phim tiến hóa động"** của hệ thống, tập trung thuần túy vào 3 trục: **Phả hệ Thể loại game** (`Genre-Lineages`), **Hồ sơ Nhà làm game & Studio** (`Auteurs-and-Studios`) và **Thời kỳ & Bước ngoặt** (`Eras-and-Turning-Points`). Toàn bộ Kho Cơ chế Nguyên tử (`10-Atoms/12-Atomic-Mechanics`) đều nối trực tiếp về lớp này.

↑ [[00-Meta/{index}|00 · Meta – Cổng chào]]

## 🗺️ Bản đồ 3 Trục Nghiên cứu

```mermaid
graph TD
    Root["30 · History & Lineages"]

    subgraph Axis1 ["1. Trục Phả hệ Thể loại (Genre-Lineages)"]
        P2["Genre-Lineages"]
        P2 --> G0["Little Wars (1913) → Tabletop Wargaming"]
        P2 --> G1["Platformers"]
        P2 --> G2["Metroidvania"]
        P2 --> G3["Roguelikes → Roguelites"]
        P2 --> G4["Beat 'em Ups → Stylish Action"]
        P2 --> G5["Fighting Games"]
        P2 --> G6["Immersive Sims"]
        P2 --> G7["Soulsborne"]
    end

    subgraph Axis2 ["2. Trục Tác giả & Studio (Auteurs-and-Studios)"]
        P4["Auteurs-and-Studios"]
        P4 --> A1["Arc System Works"]
        P4 --> A2["Hideki Kamiya"]
        P4 --> A3["FromSoftware"]
    end

    subgraph Axis3 ["3. Trục Thời kỳ & Bước ngoặt (Eras-and-Turning-Points)"]
        P3["Eras-and-Turning-Points"]
        P3 --> E1["Arcade & Coin-Drop"]
        P3 --> E2["1983 Crash"]
        P3 --> E3["2D → 3D"]
        P3 --> E4["Indie 2008"]
    end

    Root --> P2
    Root --> P4
    Root --> P3
```

## 📂 3 Phân vùng con

| Phân vùng | Trục góc nhìn | Cổng vào (MOC) |
| :--- | :--- | :--- |
| `Genre-Lineages` | Cây tiến hóa & phân nhánh các thể loại game | [[30-History-and-Lineages/Genre-Lineages/{index}\|Genre Lineages MOC]] |
| `Auteurs-and-Studios` | Hồ sơ các tác giả và hãng game định hình lịch sử ngành | [[30-History-and-Lineages/Auteurs-and-Studios/{index}\|Auteurs & Studios MOC]] |
| `Eras-and-Turning-Points` | Thời kỳ, cú sốc thị trường và bước nhảy công nghệ | [[30-History-and-Lineages/Eras-and-Turning-Points/{index}\|Eras & Turning Points MOC]] |

## 🔗 Liên kết sang các Lớp khác
- **Cơ chế Nguyên tử (nối về đây):** [[10-Atoms/12-Atomic-Mechanics/{index}|12 · Atomic Mechanics MOC]]
- **Lý thuyết Game Design:** [[10-Atoms/11-Game-Concepts/{index}|11 · Game Concepts MOC]]
- **Case Studies thực địa:** [[40-Case-Studies-and-Analysis/Game-Case-Studies/{index}|Game Case Studies MOC]]
