---
title: "Các thành phần của Game & Cái \"Chất\" Cốt lõi"
aliases:
  - Game Elements & Core Essence
  - Mô hình 3 Vùng và Cái Chất của Game
  - My Lens - Game Elements
type: concept
section: 50-Synthesis-and-My-Lenses
pillar: "09"
status: scaffold
reviewed: false
tags:
  - game-design
  - lens-system
  - elemental-tetrad
  - aesthetics
  - mechanics
  - narrative
cover: ""
sources:
  - "The Art of Game Design (Schell, 3rd ed)"
  - "Personal Framework"
created: 2026-12-09
updated: 2026-12-27
---

# Các thành phần của Game & Cái "Chất" Cốt lõi

↑ [[50-Synthesis-and-My-Lenses/{index}|09 · My Lens System]]

> [!abstract] Tóm tắt cốt lõi
> Khởi nguồn từ 4 thành phần cơ bản của một tựa game theo **Jesse Schell** (*Cốt truyện*, *Gameplay*, *Cơ chế*, *Thẩm mỹ – Đồ họa & Âm nhạc*), mô hình cá nhân này tổ chức lại chúng theo cấu trúc **đồng tâm**: 3 vùng ngoài cùng gồm **Cơ chế**, **Thẩm mỹ** và **Cốt truyện**; ở giữa là **Vòng vàng** *(lớp liên kết đang để mở để phát triển tiếp)*; và sâu nhất ở tâm là **Cái "Chất" của game** — bản sắc độc bản mà không ai có thể sao chép được.

---

## 🔭 Mô hình Đồng tâm: 3 Vùng Ngoài · Vòng Vàng · Cái "Chất"

<div class="html-viz" style="margin:14px 0;padding:18px 20px;background:var(--panel-2,#12141a);border:1px solid var(--line,rgba(255,255,255,0.14));border-radius:4px;">
  <div style="display:flex;justify-content:space-between;align-items:baseline;flex-wrap:wrap;gap:8px;margin-bottom:12px;">
    <strong style="font-size:13.5px;color:var(--text,#f3f4f6);letter-spacing:.03em;">MÔ HÌNH CẤU TRÚC THÀNH PHẦN GAME (MY LENS SYSTEM)</strong>
    <span style="font-size:11.5px;color:var(--muted,#9ca3af);">Tham chiếu gốc: Jesse Schell · 4 Thành phần Game</span>
  </div>
  <svg viewBox="0 0 640 440" role="img" aria-label="Sơ đồ đồng tâm 3 vùng Cơ chế, Thẩm mỹ, Cốt truyện, vòng vàng và lõi Cái Chất của game" style="width:100%;max-width:640px;height:auto;display:block;margin:0 auto;font-family:var(--font-body,system-ui,sans-serif);">
    <defs>
      <radialGradient id="coreGlow" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="rgba(255,88,85,0.34)"/>
        <stop offset="100%" stop-color="rgba(255,88,85,0.08)"/>
      </radialGradient>
      <radialGradient id="yellowGlow" cx="50%" cy="50%" r="50%">
        <stop offset="65%" stop-color="rgba(247,217,23,0.03)"/>
        <stop offset="100%" stop-color="rgba(247,217,23,0.16)"/>
      </radialGradient>
    </defs>
    <!-- 3 Outer Sectors (R=192, center 320,220) -->
    <!-- Top-Left Sector: Cơ chế (150° to 270°) -->
    <path d="M 320 220 L 153.7 316 A 192 192 0 0 1 320 28 Z" fill="rgba(92,225,230,0.09)" stroke="rgba(255,255,255,0.35)" stroke-width="1.6">
      <title>Cơ chế (Mechanics) — Luật chơi, hệ thống tương tác và động học gameplay</title>
    </path>
    <!-- Top-Right Sector: Thẩm mỹ (270° to 30°) -->
    <path d="M 320 220 L 320 28 A 192 192 0 0 1 486.3 316 Z" fill="rgba(185,104,255,0.10)" stroke="rgba(255,255,255,0.35)" stroke-width="1.6">
      <title>Thẩm mỹ (Aesthetics) — Đồ họa (Visuals) và Âm nhạc (Audio / Soundscape)</title>
    </path>
    <!-- Bottom Sector: Cốt truyện (30° to 150°) -->
    <path d="M 320 220 L 486.3 316 A 192 192 0 0 1 153.7 316 Z" fill="rgba(57,229,140,0.09)" stroke="rgba(255,255,255,0.35)" stroke-width="1.6">
      <title>Cốt truyện (Story) — Tự sự, thế giới quan, nhân vật và nhịp cảm xúc</title>
    </path>
    <!-- Outer circle crisp border -->
    <circle cx="320" cy="220" r="192" fill="none" stroke="rgba(255,255,255,0.65)" stroke-width="2"/>
    <!-- Radial divider lines from yellow ring (r=92) to outer ring (r=192) -->
    <g stroke="rgba(255,255,255,0.65)" stroke-width="2">
      <!-- Top (270°) -->
      <line x1="320" y1="128" x2="320" y2="28"/>
      <!-- Bottom-Right (30°) -->
      <line x1="399.7" y1="266" x2="486.3" y2="316"/>
      <!-- Bottom-Left (150°) -->
      <line x1="240.3" y1="266" x2="153.7" y2="316"/>
    </g>
    <!-- Yellow Middle Ring (WIP / Open Layer, r=92) -->
    <circle cx="320" cy="220" r="92" fill="var(--panel,#0d0f14)" stroke="#f7d917" stroke-width="3.2"/>
    <circle cx="320" cy="220" r="92" fill="url(#yellowGlow)" pointer-events="none"/>
    <text x="320" y="147" text-anchor="middle" fill="#f7d917" font-size="9.5" font-weight="700" letter-spacing="0.06em">VÒNG VÀNG (WIP)</text>
    <!-- Innermost Core Circle (r=64): Cái "Chất" -->
    <circle cx="320" cy="220" r="64" fill="var(--panel-2,#151820)" stroke="rgba(255,255,255,0.82)" stroke-width="2.2"/>
    <circle cx="320" cy="220" r="64" fill="url(#coreGlow)" pointer-events="none"/>
    <text x="320" y="212" text-anchor="middle" fill="var(--text,#f3f4f6)" font-size="14" font-weight="800" letter-spacing="0.04em">CÁI "CHẤT"</text>
    <text x="320" y="230" text-anchor="middle" fill="#ff8f8c" font-size="11" font-weight="600">của Game</text>
    <text x="320" y="246" text-anchor="middle" fill="var(--muted,#9ca3af)" font-size="9.5">(Không thể sao chép)</text>
    <!-- Sector Labels (positioned cleanly in open outer sector space) -->
    <!-- Top-Left: Cơ chế -->
    <text x="200" y="132" text-anchor="middle" fill="#5ce1e6" font-size="15.5" font-weight="700">CƠ CHẾ</text>
    <text x="200" y="150" text-anchor="middle" fill="var(--muted,#9ca3af)" font-size="11">Mechanics</text>
    <text x="184" y="168" text-anchor="middle" fill="var(--muted,#9ca3af)" font-size="10.5">Luật · Hệ thống</text>
    <text x="180" y="184" text-anchor="middle" fill="var(--muted,#9ca3af)" font-size="10.5">&amp; Gameplay</text>
    <!-- Top-Right: Thẩm mỹ -->
    <text x="440" y="132" text-anchor="middle" fill="#d09bff" font-size="15.5" font-weight="700">THẨM MỸ</text>
    <text x="440" y="150" text-anchor="middle" fill="var(--muted,#9ca3af)" font-size="11">Aesthetics</text>
    <text x="454" y="168" text-anchor="middle" fill="var(--muted,#9ca3af)" font-size="10.5">Đồ họa</text>
    <text x="458" y="184" text-anchor="middle" fill="var(--muted,#9ca3af)" font-size="10.5">&amp; Âm nhạc</text>
    <!-- Bottom: Cốt truyện -->
    <text x="320" y="352" text-anchor="middle" fill="#39e58c" font-size="15.5" font-weight="700">CỐT TRUYỆN</text>
    <text x="320" y="370" text-anchor="middle" fill="var(--muted,#9ca3af)" font-size="11">Story &amp; World</text>
    <text x="320" y="387" text-anchor="middle" fill="var(--muted,#9ca3af)" font-size="10.5">Tự sự · Nhân vật · Bối cảnh</text>
  </svg>
  <div style="display:flex;flex-wrap:wrap;justify-content:center;gap:14px;margin-top:10px;font-size:11.5px;color:var(--muted,#9ca3af);">
    <span><i style="display:inline-block;width:9px;height:9px;border-radius:50%;background:#5ce1e6;margin-right:5px;"></i>Cơ chế (Mechanics)</span>
    <span><i style="display:inline-block;width:9px;height:9px;border-radius:50%;background:#d09bff;margin-right:5px;"></i>Thẩm mỹ (Đồ họa &amp; Âm nhạc)</span>
    <span><i style="display:inline-block;width:9px;height:9px;border-radius:50%;background:#39e58c;margin-right:5px;"></i>Cốt truyện (Story)</span>
    <span><i style="display:inline-block;width:9px;height:9px;border-radius:50%;background:#f7d917;margin-right:5px;"></i>Vòng vàng (Đang phát triển)</span>
    <span><i style="display:inline-block;width:9px;height:9px;border-radius:50%;background:#ff5855;margin-right:5px;"></i>Lõi: Cái "Chất"</span>
  </div>
</div>

---

## 🧩 Giải phẫu các Lớp & Liên kết

### 1. Vòng Ngoài — 3 Trụ Biểu hiện (Có thể quan sát & phân tích)
Dựa trên 4 thành phần kinh điển của **Jesse Schell** (*Cốt truyện*, *Gameplay*, *Cơ chế*, *Thẩm mỹ*):
- **⚙️ Cơ chế (Mechanics):** Luật chơi, vòng lặp tương tác, tài nguyên, điều kiện thắng – thua và cách gameplay vận hành → dẫn tới [[10-Atoms/12-Atomic-Mechanics/{index}|12 · Atomic Mechanics]].
- **🎨 Thẩm mỹ (Aesthetics):** Toàn bộ lớp biểu đạt giác quan — **Đồ họa** (*visual direction, animation, UI*) và **Âm nhạc** (*soundtrack, SFX, âm thanh không gian*). *(Phần này hiện **không được cover** trong hệ thống Knowledge System.)*
- **📖 Cốt truyện (Story):** Mạch tự sự, nhân vật, bối cảnh thế giới và hành trình cảm xúc mà trò chơi kể cho người chơi → dẫn tới [[10-Atoms/11-Game-Concepts/04-Narrative/{index}|04 · Narrative Architecture]] (đang viết).

### 2. Vòng Trong Cùng — 🔥 Cái "Chất" của Game *(The Uncopyable Core)*
- Là **linh hồn và bản sắc độc bản** của một tựa game — thứ kết tinh khi các lớp bên ngoài hòa quyện theo một tỷ lệ và tầm nhìn nghệ thuật riêng.
- Người khác có thể sao chép gần giống **Cơ chế**, bắt chước phong cách **Đồ họa / Âm nhạc**, hoặc mượn mô-típ **Cốt truyện**, nhưng **không ai sao chép được Cái "Chất"** nằm ở lõi trong cùng.
- Cái "Chất" của game có thể được tìm thấy qua **ngôn ngữ thiết kế xuyên suốt** của game, từ **văn hóa làm việc của công ty**, hay thậm chí là từ **những cái hạt sạn không thể tránh trong quá trình phát triển game**.

---

## 🔗 Liên kết liên quan

- **MOC:** [[50-Synthesis-and-My-Lenses/{index}|09 · My Lens System]]
- **Lý thuyết nền tảng (Jesse Schell):**
  - [[10-Atoms/11-Game-Concepts/05-Level-Spatial/the-elemental-tetrad-framework|The Elemental Tetrad Framework]]
  - [[10-Atoms/11-Game-Concepts/04-Narrative/ludonarrative-dissonance-and-harmony|Ludonarrative Dissonance & Harmony]]
  - [[10-Atoms/11-Game-Concepts/02-Game-Feel/sensory-polish-and-juice|Sensory Polish & Juice]]
