---
title: "Template – 3 Layout Điều khiển (Gamepad · Steam Controller · Keyboard & Mouse)"
aliases:
  - Control Layouts Template
  - Template Layout Tay cầm & Bàn phím
  - Input Mapping Template
type: template
section: 40-Case-Studies-and-Analysis
status: landmark
reviewed: false
tags:
  - template
  - field-notes
  - controls
  - hci
  - game-review
cover: ""
sources:
  - "Personal Review System"
created: 2026-12-10
updated: 2026-12-10
---

# Template — 3 Layout Điều khiển cho Review Game

↑ [[40-Case-Studies-and-Analysis/{index}|40 · Case Studies & Analysis]]

> [!abstract] Cách sử dụng Template
> Bộ khung vector (SVG) vẽ lại **3 kiểu bố cục điều khiển chuẩn** để copy thẳng vào các bài review / case study game về sau:
> 1. **Layout 1 — Standard Gamepad:** Tay cầm phổ thông (LT/RT, LB/RB, D-Pad, 4 nút mặt, LS/RS, Menu).
> 2. **Layout 2 — Steam Controller (Mặt trước & Mặt sau):** Bố cục 2 trackpad vuông + 4 nút lưng (`L4/L5/R4/R5`) + cảm biến cầm nắm.
> 3. **Layout 3 — Keyboard & Mouse (Kiểu PC Options / DMC5):** Cột ánh xạ hành động bên trái + sơ đồ bàn phím TKL & chuột 5 nút bên phải.
> - **Cách điền nhanh:** Tìm các ô `[ ... ]` trong từng SVG và thay bằng tên tính năng của tựa game đang review. Với bàn phím/chuột, đổi `fill` của phím đang dùng sang `rgba(92,225,230,0.32)` và `stroke` sang `rgb(92,225,230)` để làm nổi bật phím đã gán.

---

## 🎮 Layout 1 · Standard Gamepad (Controller)

<div class="html-viz" style="margin:14px 0;padding:18px 20px;background:var(--panel-2,rgb(18,20,26));border:1px solid var(--line,rgba(255,255,255,0.14));border-radius:4px;">
  <div style="display:flex;justify-content:space-between;align-items:baseline;flex-wrap:wrap;gap:8px;margin-bottom:10px;">
    <strong style="font-size:13px;color:var(--text,rgb(243,244,246));letter-spacing:.04em;">LAYOUT 1 · STANDARD GAMEPAD (TEMPLATE TRỐNG)</strong>
    <span style="font-size:11px;color:var(--muted,rgb(156,163,175));">Thay các nhãn [ ... ] bằng tính năng tương ứng</span>
  </div>
  <svg viewBox="0 0 800 440" role="img" aria-label="Template sơ đồ nút tay cầm chuẩn" style="width:100%;max-width:800px;height:auto;display:block;margin:0 auto;font-family:var(--font-body,system-ui,sans-serif);">
    <!-- Triggers LT / RT -->
    <path d="M 272 118 L 272 68 C 272 42, 316 42, 316 68 L 316 118 Z" fill="rgba(92,225,230,0.16)" stroke="rgb(92,225,230)" stroke-width="2.2"/>
    <text x="294" y="102" text-anchor="middle" fill="rgb(175,240,242)" font-size="14" font-weight="700">LT</text>
    <path d="M 484 118 L 484 68 C 484 42, 528 42, 528 68 L 528 118 Z" fill="rgba(92,225,230,0.16)" stroke="rgb(92,225,230)" stroke-width="2.2"/>
    <text x="506" y="102" text-anchor="middle" fill="rgb(175,240,242)" font-size="14" font-weight="700">RT</text>

    <!-- Bumpers LB / RB -->
    <path d="M 244 148 C 254 126, 296 120, 326 128 L 326 142 C 296 138, 268 144, 244 156 Z" fill="rgba(92,225,230,0.20)" stroke="rgb(92,225,230)" stroke-width="2"/>
    <text x="287" y="140" text-anchor="middle" fill="rgb(175,240,242)" font-size="11" font-weight="700">LB</text>
    <path d="M 556 148 C 546 126, 504 120, 474 128 L 474 142 C 504 138, 532 144, 556 156 Z" fill="rgba(92,225,230,0.20)" stroke="rgb(92,225,230)" stroke-width="2"/>
    <text x="513" y="140" text-anchor="middle" fill="rgb(175,240,242)" font-size="11" font-weight="700">RB</text>

    <!-- Controller Body -->
    <path d="M 244 156 C 282 136, 340 134, 400 134 C 460 134, 518 136, 556 156 C 584 176, 608 266, 614 334 C 618 378, 594 404, 566 402 C 534 398, 504 334, 476 318 C 454 306, 346 306, 324 318 C 296 334, 266 398, 234 402 C 206 404, 182 378, 186 334 C 192 266, 216 176, 244 156 Z" fill="rgba(13,18,26,0.92)" stroke="rgb(92,225,230)" stroke-width="2.6"/>

    <!-- Center View & Menu Buttons -->
    <circle cx="362" cy="196" r="10" fill="rgba(92,225,230,0.18)" stroke="rgb(92,225,230)" stroke-width="2"/>
    <circle cx="438" cy="196" r="10" fill="rgba(92,225,230,0.18)" stroke="rgb(92,225,230)" stroke-width="2"/>

    <!-- Left D-Pad (4 Directional Pills) -->
    <g fill="rgba(92,225,230,0.18)" stroke="rgb(92,225,230)" stroke-width="2">
      <circle cx="278" cy="184" r="13"/>
      <circle cx="252" cy="210" r="13"/>
      <circle cx="304" cy="210" r="13"/>
      <circle cx="278" cy="236" r="13"/>
    </g>
    <g fill="rgb(175,240,242)" font-size="9" text-anchor="middle">
      <text x="278" y="187">▲</text>
      <text x="252" y="213">◀</text>
      <text x="304" y="213">▶</text>
      <text x="278" y="239">▼</text>
    </g>

    <!-- Right Face Buttons (4 Circles) -->
    <g fill="rgba(92,225,230,0.18)" stroke="rgb(92,225,230)" stroke-width="2">
      <circle cx="522" cy="184" r="14"/>
      <circle cx="494" cy="212" r="14"/>
      <circle cx="550" cy="212" r="14"/>
      <circle cx="522" cy="240" r="14"/>
    </g>
    <g fill="rgb(175,240,242)" font-size="10" font-weight="700" text-anchor="middle">
      <text x="522" y="188">Y</text>
      <text x="494" y="216">X</text>
      <text x="550" y="216">B</text>
      <text x="522" y="244">A</text>
    </g>

    <!-- Analog Sticks LS / RS -->
    <circle cx="338" cy="264" r="24" fill="rgba(92,225,230,0.12)" stroke="rgb(92,225,230)" stroke-width="2.2"/>
    <circle cx="338" cy="264" r="16" fill="rgba(92,225,230,0.20)" stroke="rgb(92,225,230)" stroke-width="1.6"/>
    <text x="338" y="268" text-anchor="middle" fill="rgb(175,240,242)" font-size="11" font-weight="700">LS</text>

    <circle cx="462" cy="264" r="24" fill="rgba(92,225,230,0.12)" stroke="rgb(92,225,230)" stroke-width="2.2"/>
    <circle cx="462" cy="264" r="16" fill="rgba(92,225,230,0.20)" stroke="rgb(92,225,230)" stroke-width="1.6"/>
    <text x="462" y="268" text-anchor="middle" fill="rgb(175,240,242)" font-size="11" font-weight="700">RS</text>

    <!-- LEFT CALLOUT LINES & BLANK SLOTS -->
    <g stroke="rgba(220,245,246,0.75)" stroke-width="1.6" fill="none">
      <polyline points="154,84 264,84"/>
      <polyline points="154,126 244,126 254,136"/>
      <polyline points="154,184 260,184"/>
      <polyline points="154,210 236,210"/>
      <polyline points="154,236 226,236 242,222"/>
      <polyline points="154,262 252,262 266,248"/>
      <polyline points="154,334 252,334 314,278"/>
    </g>
    <g font-size="12" fill="rgb(230,238,244)" text-anchor="end">
      <text x="144" y="88">[ LT · ... ]</text>
      <text x="144" y="130">[ LB · ... ]</text>
      <text x="144" y="188">[ D-Up · ... ]</text>
      <text x="144" y="214">[ D-Left · ... ]</text>
      <text x="144" y="240">[ D-Right · ... ]</text>
      <text x="144" y="266">[ D-Down · ... ]</text>
      <text x="144" y="338">[ LS · ... ]</text>
    </g>

    <!-- RIGHT CALLOUT LINES & BLANK SLOTS -->
    <g stroke="rgba(220,245,246,0.75)" stroke-width="1.6" fill="none">
      <polyline points="646,84 536,84"/>
      <polyline points="646,126 556,126 546,136"/>
      <polyline points="646,158 468,158 446,186"/>
      <polyline points="646,184 542,184"/>
      <polyline points="646,212 568,212"/>
      <polyline points="646,240 572,240 560,228"/>
      <polyline points="646,266 552,266 538,252"/>
      <polyline points="646,334 548,334 486,278"/>
    </g>
    <g font-size="12" fill="rgb(230,238,244)" text-anchor="start">
      <text x="656" y="88">[ RT · ... ]</text>
      <text x="656" y="130">[ RB · ... ]</text>
      <text x="656" y="162">[ Menu · ... ]</text>
      <text x="656" y="188">[ Y / ▲ · ... ]</text>
      <text x="656" y="216">[ B / ● · ... ]</text>
      <text x="656" y="244">[ X / ■ · ... ]</text>
      <text x="656" y="270">[ A / ✕ · ... ]</text>
      <text x="656" y="338">[ RS · ... ]</text>
    </g>
  </svg>
</div>
---
## 🕹️ Layout 2 · Steam Controller / Dual-Trackpad (Mặt trước & Mặt sau)

<div class="html-viz" style="margin:14px 0;padding:18px 20px;background:var(--panel-2,rgb(18,20,26));border:1px solid var(--line,rgba(255,255,255,0.14));border-radius:4px;">
  <div style="display:flex;justify-content:space-between;align-items:baseline;flex-wrap:wrap;gap:8px;margin-bottom:10px;">
    <strong style="font-size:13px;color:var(--text,rgb(243,244,246));letter-spacing:.04em;">LAYOUT 2 · STEAM CONTROLLER FRONT &amp; BACK (TEMPLATE TRỐNG)</strong>
    <span style="font-size:11px;color:var(--muted,rgb(156,163,175));">Bao gồm 2 Trackpad, L3/R3, nút lưng L4/L5/R4/R5 &amp; Grip Sense</span>
  </div>
  <svg viewBox="0 0 960 430" role="img" aria-label="Template sơ đồ Steam Controller mặt trước và mặt sau" style="width:100%;max-width:960px;height:auto;display:block;margin:0 auto;font-family:var(--font-body,system-ui,sans-serif);">
    <!-- ===== LEFT: FRONT VIEW (center x=230) ===== -->
    <text x="230" y="22" text-anchor="middle" fill="rgb(247,217,23)" font-size="11" font-weight="700" letter-spacing="0.08em">MẶT TRƯỚC (FRONT)</text>

    <!-- Front Body Outline -->
    <path d="M 118 148 C 122 126, 168 122, 230 122 C 292 122, 338 126, 342 148 C 358 190, 370 278, 366 322 C 362 346, 334 348, 314 334 C 298 322, 286 296, 230 296 C 174 296, 162 322, 146 334 C 126 348, 98 346, 94 322 C 90 278, 102 190, 118 148 Z" fill="rgba(16,18,22,0.95)" stroke="rgba(220,226,234,0.65)" stroke-width="1.8"/>

    <!-- D-Pad (Front Left) -->
    <path d="M 134 150 H 146 V 162 H 158 V 174 H 146 V 186 H 134 V 174 H 122 V 162 H 134 Z" fill="rgba(255,255,255,0.06)" stroke="rgba(220,226,234,0.65)" stroke-width="1.4"/>

    <!-- View & Menu Pills -->
    <rect x="166" y="142" width="18" height="7" rx="3.5" fill="rgba(255,255,255,0.08)" stroke="rgba(220,226,234,0.65)" stroke-width="1.2"/>
    <rect x="276" y="142" width="18" height="7" rx="3.5" fill="rgba(255,255,255,0.08)" stroke="rgba(220,226,234,0.65)" stroke-width="1.2"/>

    <!-- Indicator LED & Steam Center Button -->
    <circle cx="230" cy="144" r="2.2" fill="rgb(92,225,230)"/>
    <circle cx="230" cy="170" r="10" fill="rgba(255,255,255,0.06)" stroke="rgba(220,226,234,0.7)" stroke-width="1.4"/>

    <!-- Thumbsticks L3 & R3 -->
    <circle cx="188" cy="190" r="18" fill="rgba(255,255,255,0.05)" stroke="rgba(220,226,234,0.75)" stroke-width="1.5"/>
    <circle cx="188" cy="190" r="12" fill="rgba(255,255,255,0.04)" stroke="rgba(220,226,234,0.5)" stroke-width="1.2"/>
    <circle cx="272" cy="190" r="18" fill="rgba(255,255,255,0.05)" stroke="rgba(220,226,234,0.75)" stroke-width="1.5"/>
    <circle cx="272" cy="190" r="12" fill="rgba(255,255,255,0.04)" stroke="rgba(220,226,234,0.5)" stroke-width="1.2"/>

    <!-- ABXY Cluster (Front Right) -->
    <g fill="rgba(255,255,255,0.06)" stroke="rgba(220,226,234,0.65)" stroke-width="1.4">
      <circle cx="320" cy="152" r="8"/>
      <circle cx="305" cy="167" r="8"/>
      <circle cx="335" cy="167" r="8"/>
      <circle cx="320" cy="182" r="8"/>
    </g>

    <!-- Dual Square Trackpads -->
    <rect x="142" y="218" width="60" height="60" rx="10" transform="rotate(8 172 248)" fill="rgba(255,255,255,0.04)" stroke="rgba(220,226,234,0.55)" stroke-width="1.4"/>
    <rect x="258" y="218" width="60" height="60" rx="10" transform="rotate(-8 288 248)" fill="rgba(255,255,255,0.04)" stroke="rgba(220,226,234,0.55)" stroke-width="1.4"/>

    <!-- Quick Access Menu Pill -->
    <rect x="218" y="244" width="24" height="9" rx="4.5" fill="rgba(255,255,255,0.08)" stroke="rgba(220,226,234,0.65)" stroke-width="1.2"/>

    <!-- Front Callout Lines -->
    <g stroke="rgba(220,226,234,0.65)" stroke-width="1.2">
      <line x1="140" y1="150" x2="140" y2="104"/>
      <line x1="175" y1="142" x2="175" y2="108"/>
      <line x1="196" y1="174" x2="196" y2="62"/>
      <line x1="230" y1="140" x2="230" y2="86"/>
      <line x1="230" y1="180" x2="230" y2="210"/>
      <line x1="264" y1="174" x2="264" y2="62"/>
      <line x1="285" y1="142" x2="285" y2="108"/>
      <line x1="320" y1="144" x2="320" y2="104"/>
      <line x1="170" y1="278" x2="170" y2="372"/>
      <line x1="230" y1="254" x2="230" y2="324"/>
      <line x1="290" y1="278" x2="290" y2="372"/>
    </g>

    <!-- Front Blank Labels -->
    <g font-size="10.5" fill="rgb(230,236,242)" text-anchor="middle">
      <text x="140" y="84">D-Pad</text>
      <text x="140" y="96" fill="rgb(156,163,175)" font-size="9.5">[ ... ]</text>
      <text x="175" y="102">View</text>
      <text x="196" y="48">L3 · [ ... ]</text>
      <text x="230" y="78">LED</text>
      <text x="230" y="224" font-size="9">Steam · [...]</text>
      <text x="264" y="48">R3 · [ ... ]</text>
      <text x="285" y="102">Menu</text>
      <text x="320" y="84">ABXY</text>
      <text x="320" y="96" fill="rgb(156,163,175)" font-size="9.5">[ ... ]</text>
      <text x="170" y="388">Trackpad L</text>
      <text x="170" y="402" fill="rgb(156,163,175)" font-size="9.5">[ ... ]</text>
      <text x="230" y="338" font-size="9.5">Quick Access · [ ... ]</text>
      <text x="290" y="388">Trackpad R</text>
      <text x="290" y="402" fill="rgb(156,163,175)" font-size="9.5">[ ... ]</text>
    </g>

    <!-- Divider -->
    <line x1="460" y1="36" x2="460" y2="404" stroke="rgba(255,255,255,0.12)" stroke-dasharray="4 4"/>

    <!-- ===== RIGHT: BACK VIEW (center x=690) ===== -->
    <text x="690" y="22" text-anchor="middle" fill="rgb(247,217,23)" font-size="11" font-weight="700" letter-spacing="0.08em">MẶT SAU (BACK)</text>

    <!-- Back Body Outline -->
    <path d="M 578 148 C 582 126, 628 122, 690 122 C 752 122, 798 126, 802 148 C 818 190, 830 278, 826 322 C 822 346, 794 348, 774 334 C 758 322, 746 296, 690 296 C 634 296, 622 322, 606 334 C 586 348, 558 346, 554 322 C 550 278, 562 190, 578 148 Z" fill="rgba(16,18,22,0.95)" stroke="rgba(220,226,234,0.65)" stroke-width="1.8"/>

    <!-- Back Triggers R2/R1 (Left side of back view) & L1/L2 (Right side of back view) -->
    <rect x="582" y="130" width="46" height="24" rx="8" fill="rgba(255,255,255,0.06)" stroke="rgba(220,226,234,0.7)" stroke-width="1.4"/>
    <rect x="752" y="130" width="46" height="24" rx="8" fill="rgba(255,255,255,0.06)" stroke="rgba(220,226,234,0.7)" stroke-width="1.4"/>

    <!-- Magnetic Puck Connector -->
    <rect x="674" y="150" width="32" height="10" rx="5" fill="rgba(255,255,255,0.06)" stroke="rgba(220,226,234,0.6)" stroke-width="1.2"/>
    <circle cx="682" cy="155" r="2" fill="rgba(220,226,234,0.7)"/>
    <circle cx="690" cy="155" r="2" fill="rgba(220,226,234,0.7)"/>
    <circle cx="698" cy="155" r="2" fill="rgba(220,226,234,0.7)"/>

    <!-- Back Grip Paddles R4 / R5 (left) & L4 / L5 (right) -->
    <ellipse cx="614" cy="242" rx="10" ry="16" transform="rotate(-12 614 242)" fill="rgba(92,225,230,0.14)" stroke="rgb(92,225,230)" stroke-width="1.5"/>
    <ellipse cx="604" cy="284" rx="9" ry="15" transform="rotate(-8 604 284)" fill="rgba(92,225,230,0.14)" stroke="rgb(92,225,230)" stroke-width="1.5"/>
    <ellipse cx="766" cy="242" rx="10" ry="16" transform="rotate(12 766 242)" fill="rgba(92,225,230,0.14)" stroke="rgb(92,225,230)" stroke-width="1.5"/>
    <ellipse cx="776" cy="284" rx="9" ry="15" transform="rotate(8 776 284)" fill="rgba(92,225,230,0.14)" stroke="rgb(92,225,230)" stroke-width="1.5"/>

    <!-- Back Callout Lines -->
    <g stroke="rgba(220,226,234,0.65)" stroke-width="1.2">
      <line x1="594" y1="130" x2="594" y2="72"/>
      <line x1="620" y1="130" x2="620" y2="72"/>
      <line x1="690" y1="122" x2="690" y2="82"/>
      <line x1="760" y1="130" x2="760" y2="72"/>
      <line x1="786" y1="130" x2="786" y2="72"/>
      <line x1="690" y1="162" x2="690" y2="216"/>
      <line x1="538" y1="242" x2="600" y2="242"/>
      <line x1="538" y1="264" x2="572" y2="264"/>
      <line x1="538" y1="286" x2="592" y2="286"/>
      <line x1="842" y1="242" x2="780" y2="242"/>
      <line x1="842" y1="264" x2="808" y2="264"/>
      <line x1="842" y1="286" x2="788" y2="286"/>
    </g>

    <!-- Back Blank Labels -->
    <g font-size="10.5" fill="rgb(230,236,242)">
      <text x="594" y="54" text-anchor="middle">R2</text>
      <text x="594" y="66" text-anchor="middle" fill="rgb(156,163,175)" font-size="9">[ ... ]</text>
      <text x="620" y="54" text-anchor="middle">R1</text>
      <text x="620" y="66" text-anchor="middle" fill="rgb(156,163,175)" font-size="9">[ ... ]</text>
      <text x="690" y="74" text-anchor="middle" fill="rgb(156,163,175)">USB-C</text>
      <text x="760" y="54" text-anchor="middle">L1</text>
      <text x="760" y="66" text-anchor="middle" fill="rgb(156,163,175)" font-size="9">[ ... ]</text>
      <text x="786" y="54" text-anchor="middle">L2</text>
      <text x="786" y="66" text-anchor="middle" fill="rgb(156,163,175)" font-size="9">[ ... ]</text>

      <text x="690" y="232" text-anchor="middle" fill="rgb(156,163,175)" font-size="9.5">Magnetic Puck</text>

      <text x="532" y="246" text-anchor="end">R4 · [ ... ]</text>
      <text x="532" y="268" text-anchor="end" fill="rgb(156,163,175)" font-size="9.5">Grip Sense · [ ... ]</text>
      <text x="532" y="290" text-anchor="end">R5 · [ ... ]</text>

      <text x="848" y="246" text-anchor="start">L4 · [ ... ]</text>
      <text x="848" y="268" text-anchor="start" fill="rgb(156,163,175)" font-size="9.5">Grip Sense · [ ... ]</text>
      <text x="848" y="290" text-anchor="start">L5 · [ ... ]</text>
    </g>
  </svg>
</div>

---

## ⌨️ Layout 3 · Keyboard & Mouse (Kiểu PC Options / DMC5)

<div class="html-viz" style="margin:14px 0;padding:18px 20px;background:var(--panel-2,rgb(18,20,26));border:1px solid var(--line,rgba(255,255,255,0.14));border-radius:4px;">
  <div style="display:flex;justify-content:space-between;align-items:baseline;flex-wrap:wrap;gap:8px;margin-bottom:12px;">
    <strong style="font-size:13px;color:var(--text,rgb(243,244,246));letter-spacing:.04em;">LAYOUT 3 · KEYBOARD &amp; MOUSE — PC CONTROLS (TEMPLATE TRỐNG)</strong>
    <span style="font-size:11px;color:var(--muted,rgb(156,163,175));">Trái: Danh sách Action → Keybind · Phải: Sơ đồ bàn phím TKL + Chuột</span>
  </div>
  <svg viewBox="0 0 920 380" role="img" aria-label="Template sơ đồ bàn phím và chuột kiểu PC Options" style="width:100%;max-width:920px;height:auto;display:block;margin:0 auto;font-family:var(--font-mono,monospace);">
    <!-- ===== LEFT PANEL: ACTION -> KEYBIND LIST ===== -->
    <rect x="10" y="10" width="286" height="360" rx="4" fill="rgba(12,15,22,0.9)" stroke="rgba(92,225,230,0.35)" stroke-width="1.4"/>
    <rect x="10" y="10" width="286" height="28" rx="4" fill="rgba(92,225,230,0.14)"/>
    <text x="22" y="28" fill="rgb(92,225,230)" font-size="10.5" font-weight="700">ACTION / TÍNH NĂNG</text>
    <text x="284" y="28" text-anchor="end" fill="rgb(92,225,230)" font-size="10.5" font-weight="700">PHÍM</text>

    <!-- 12 Blank Action Rows -->
    <g font-size="10.5" fill="rgb(225,232,240)">
      <line x1="18" y1="64" x2="288" y2="64" stroke="rgba(255,255,255,0.07)"/>
      <text x="22" y="56">01 · [ ... ]</text><rect x="224" y="42" width="60" height="18" rx="2" fill="rgba(92,225,230,0.12)" stroke="rgba(92,225,230,0.5)"/><text x="254" y="55" text-anchor="middle" fill="rgb(175,240,242)" font-size="9.5">[ KEY ]</text>

      <line x1="18" y1="91" x2="288" y2="91" stroke="rgba(255,255,255,0.07)"/>
      <text x="22" y="83">02 · [ ... ]</text><rect x="224" y="69" width="60" height="18" rx="2" fill="rgba(92,225,230,0.12)" stroke="rgba(92,225,230,0.5)"/><text x="254" y="82" text-anchor="middle" fill="rgb(175,240,242)" font-size="9.5">[ KEY ]</text>

      <line x1="18" y1="118" x2="288" y2="118" stroke="rgba(255,255,255,0.07)"/>
      <text x="22" y="110">03 · [ ... ]</text><rect x="224" y="96" width="60" height="18" rx="2" fill="rgba(92,225,230,0.12)" stroke="rgba(92,225,230,0.5)"/><text x="254" y="109" text-anchor="middle" fill="rgb(175,240,242)" font-size="9.5">[ KEY ]</text>

      <line x1="18" y1="145" x2="288" y2="145" stroke="rgba(255,255,255,0.07)"/>
      <text x="22" y="137">04 · [ ... ]</text><rect x="224" y="123" width="60" height="18" rx="2" fill="rgba(92,225,230,0.12)" stroke="rgba(92,225,230,0.5)"/><text x="254" y="136" text-anchor="middle" fill="rgb(175,240,242)" font-size="9.5">[ KEY ]</text>

      <line x1="18" y1="172" x2="288" y2="172" stroke="rgba(255,255,255,0.07)"/>
      <text x="22" y="164">05 · [ ... ]</text><rect x="224" y="150" width="60" height="18" rx="2" fill="rgba(92,225,230,0.12)" stroke="rgba(92,225,230,0.5)"/><text x="254" y="163" text-anchor="middle" fill="rgb(175,240,242)" font-size="9.5">[ KEY ]</text>

      <line x1="18" y1="199" x2="288" y2="199" stroke="rgba(255,255,255,0.07)"/>
      <text x="22" y="191">06 · [ ... ]</text><rect x="224" y="177" width="60" height="18" rx="2" fill="rgba(92,225,230,0.12)" stroke="rgba(92,225,230,0.5)"/><text x="254" y="190" text-anchor="middle" fill="rgb(175,240,242)" font-size="9.5">[ KEY ]</text>

      <line x1="18" y1="226" x2="288" y2="226" stroke="rgba(255,255,255,0.07)"/>
      <text x="22" y="218">07 · [ ... ]</text><rect x="224" y="204" width="60" height="18" rx="2" fill="rgba(92,225,230,0.12)" stroke="rgba(92,225,230,0.5)"/><text x="254" y="217" text-anchor="middle" fill="rgb(175,240,242)" font-size="9.5">[ KEY ]</text>

      <line x1="18" y1="253" x2="288" y2="253" stroke="rgba(255,255,255,0.07)"/>
      <text x="22" y="245">08 · [ ... ]</text><rect x="224" y="231" width="60" height="18" rx="2" fill="rgba(92,225,230,0.12)" stroke="rgba(92,225,230,0.5)"/><text x="254" y="244" text-anchor="middle" fill="rgb(175,240,242)" font-size="9.5">[ KEY ]</text>

      <line x1="18" y1="280" x2="288" y2="280" stroke="rgba(255,255,255,0.07)"/>
      <text x="22" y="272">09 · [ ... ]</text><rect x="224" y="258" width="60" height="18" rx="2" fill="rgba(92,225,230,0.12)" stroke="rgba(92,225,230,0.5)"/><text x="254" y="271" text-anchor="middle" fill="rgb(175,240,242)" font-size="9.5">[ KEY ]</text>

      <line x1="18" y1="307" x2="288" y2="307" stroke="rgba(255,255,255,0.07)"/>
      <text x="22" y="299">10 · [ ... ]</text><rect x="224" y="285" width="60" height="18" rx="2" fill="rgba(92,225,230,0.12)" stroke="rgba(92,225,230,0.5)"/><text x="254" y="298" text-anchor="middle" fill="rgb(175,240,242)" font-size="9.5">[ KEY ]</text>

      <line x1="18" y1="334" x2="288" y2="334" stroke="rgba(255,255,255,0.07)"/>
      <text x="22" y="326">11 · [ ... ]</text><rect x="224" y="312" width="60" height="18" rx="2" fill="rgba(92,225,230,0.12)" stroke="rgba(92,225,230,0.5)"/><text x="254" y="325" text-anchor="middle" fill="rgb(175,240,242)" font-size="9.5">[ KEY ]</text>

      <text x="22" y="353">12 · [ ... ]</text><rect x="224" y="339" width="60" height="18" rx="2" fill="rgba(92,225,230,0.12)" stroke="rgba(92,225,230,0.5)"/><text x="254" y="352" text-anchor="middle" fill="rgb(175,240,242)" font-size="9.5">[ KEY ]</text>
    </g>

    <!-- ===== RIGHT PANEL: TKL KEYBOARD (x=314..910, y=10..226) ===== -->
    <rect x="312" y="10" width="598" height="222" rx="4" fill="rgba(12,15,22,0.9)" stroke="rgba(92,225,230,0.35)" stroke-width="1.4"/>
    <g fill="rgba(28,36,48,0.9)" stroke="rgba(92,225,230,0.45)" stroke-width="1.1" font-size="9" text-anchor="middle">
      <!-- Row 0: Esc + F1..F12 -->
      <rect x="324" y="22" width="28" height="24" rx="2"/><text x="338" y="37" fill="rgb(210,225,235)" stroke="none">Esc</text>
      <rect x="372" y="22" width="26" height="24" rx="2"/><text x="385" y="37" fill="rgb(210,225,235)" stroke="none">F1</text>
      <rect x="402" y="22" width="26" height="24" rx="2"/><text x="415" y="37" fill="rgb(210,225,235)" stroke="none">F2</text>
      <rect x="432" y="22" width="26" height="24" rx="2"/><text x="445" y="37" fill="rgb(210,225,235)" stroke="none">F3</text>
      <rect x="462" y="22" width="26" height="24" rx="2"/><text x="475" y="37" fill="rgb(210,225,235)" stroke="none">F4</text>
      <rect x="502" y="22" width="26" height="24" rx="2"/><text x="515" y="37" fill="rgb(210,225,235)" stroke="none">F5</text>
      <rect x="532" y="22" width="26" height="24" rx="2"/><text x="545" y="37" fill="rgb(210,225,235)" stroke="none">F6</text>
      <rect x="562" y="22" width="26" height="24" rx="2"/><text x="575" y="37" fill="rgb(210,225,235)" stroke="none">F7</text>
      <rect x="592" y="22" width="26" height="24" rx="2"/><text x="605" y="37" fill="rgb(210,225,235)" stroke="none">F8</text>
      <rect x="632" y="22" width="26" height="24" rx="2"/><text x="645" y="37" fill="rgb(210,225,235)" stroke="none">F9</text>
      <rect x="662" y="22" width="26" height="24" rx="2"/><text x="675" y="37" fill="rgb(210,225,235)" stroke="none">F10</text>
      <rect x="692" y="22" width="26" height="24" rx="2"/><text x="705" y="37" fill="rgb(210,225,235)" stroke="none">F11</text>
      <rect x="722" y="22" width="26" height="24" rx="2"/><text x="735" y="37" fill="rgb(210,225,235)" stroke="none">F12</text>

      <!-- Row 1: Numbers -->
      <rect x="324" y="56" width="28" height="28" rx="2"/><text x="338" y="74" fill="rgb(210,225,235)" stroke="none">~</text>
      <rect x="356" y="56" width="28" height="28" rx="2"/><text x="370" y="74" fill="rgb(210,225,235)" stroke="none">1</text>
      <rect x="388" y="56" width="28" height="28" rx="2"/><text x="402" y="74" fill="rgb(210,225,235)" stroke="none">2</text>
      <rect x="420" y="56" width="28" height="28" rx="2"/><text x="434" y="74" fill="rgb(210,225,235)" stroke="none">3</text>
      <rect x="452" y="56" width="28" height="28" rx="2"/><text x="466" y="74" fill="rgb(210,225,235)" stroke="none">4</text>
      <rect x="484" y="56" width="28" height="28" rx="2"/><text x="498" y="74" fill="rgb(210,225,235)" stroke="none">5</text>
      <rect x="516" y="56" width="28" height="28" rx="2"/><text x="530" y="74" fill="rgb(210,225,235)" stroke="none">6</text>
      <rect x="548" y="56" width="28" height="28" rx="2"/><text x="562" y="74" fill="rgb(210,225,235)" stroke="none">7</text>
      <rect x="580" y="56" width="28" height="28" rx="2"/><text x="594" y="74" fill="rgb(210,225,235)" stroke="none">8</text>
      <rect x="612" y="56" width="28" height="28" rx="2"/><text x="626" y="74" fill="rgb(210,225,235)" stroke="none">9</text>
      <rect x="644" y="56" width="28" height="28" rx="2"/><text x="658" y="74" fill="rgb(210,225,235)" stroke="none">0</text>
      <rect x="676" y="56" width="28" height="28" rx="2"/><text x="690" y="74" fill="rgb(210,225,235)" stroke="none">-</text>
      <rect x="708" y="56" width="28" height="28" rx="2"/><text x="722" y="74" fill="rgb(210,225,235)" stroke="none">=</text>
      <rect x="740" y="56" width="54" height="28" rx="2"/><text x="767" y="74" fill="rgb(210,225,235)" stroke="none">Bksp</text>

      <!-- Row 2: Tab + QWERTY -->
      <rect x="324" y="88" width="42" height="28" rx="2"/><text x="345" y="106" fill="rgb(210,225,235)" stroke="none">Tab</text>
      <rect x="370" y="88" width="28" height="28" rx="2"/><text x="384" y="106" fill="rgb(210,225,235)" stroke="none">Q</text>
      <rect x="402" y="88" width="28" height="28" rx="2"/><text x="416" y="106" fill="rgb(210,225,235)" stroke="none">W</text>
      <rect x="434" y="88" width="28" height="28" rx="2"/><text x="448" y="106" fill="rgb(210,225,235)" stroke="none">E</text>
      <rect x="466" y="88" width="28" height="28" rx="2"/><text x="480" y="106" fill="rgb(210,225,235)" stroke="none">R</text>
      <rect x="498" y="88" width="28" height="28" rx="2"/><text x="512" y="106" fill="rgb(210,225,235)" stroke="none">T</text>
      <rect x="530" y="88" width="28" height="28" rx="2"/><text x="544" y="106" fill="rgb(210,225,235)" stroke="none">Y</text>
      <rect x="562" y="88" width="28" height="28" rx="2"/><text x="576" y="106" fill="rgb(210,225,235)" stroke="none">U</text>
      <rect x="594" y="88" width="28" height="28" rx="2"/><text x="608" y="106" fill="rgb(210,225,235)" stroke="none">I</text>
      <rect x="626" y="88" width="28" height="28" rx="2"/><text x="640" y="106" fill="rgb(210,225,235)" stroke="none">O</text>
      <rect x="658" y="88" width="28" height="28" rx="2"/><text x="672" y="106" fill="rgb(210,225,235)" stroke="none">P</text>
      <rect x="690" y="88" width="28" height="28" rx="2"/><text x="704" y="106" fill="rgb(210,225,235)" stroke="none">[</text>
      <rect x="722" y="88" width="28" height="28" rx="2"/><text x="736" y="106" fill="rgb(210,225,235)" stroke="none">]</text>
      <rect x="754" y="88" width="40" height="28" rx="2"/><text x="774" y="106" fill="rgb(210,225,235)" stroke="none">\</text>

      <!-- Row 3: Caps + ASDF -->
      <rect x="324" y="120" width="50" height="28" rx="2"/><text x="349" y="138" fill="rgb(210,225,235)" stroke="none">Caps</text>
      <rect x="378" y="120" width="28" height="28" rx="2"/><text x="392" y="138" fill="rgb(210,225,235)" stroke="none">A</text>
      <rect x="410" y="120" width="28" height="28" rx="2"/><text x="424" y="138" fill="rgb(210,225,235)" stroke="none">S</text>
      <rect x="442" y="120" width="28" height="28" rx="2"/><text x="456" y="138" fill="rgb(210,225,235)" stroke="none">D</text>
      <rect x="474" y="120" width="28" height="28" rx="2"/><text x="488" y="138" fill="rgb(210,225,235)" stroke="none">F</text>
      <rect x="506" y="120" width="28" height="28" rx="2"/><text x="520" y="138" fill="rgb(210,225,235)" stroke="none">G</text>
      <rect x="538" y="120" width="28" height="28" rx="2"/><text x="552" y="138" fill="rgb(210,225,235)" stroke="none">H</text>
      <rect x="570" y="120" width="28" height="28" rx="2"/><text x="584" y="138" fill="rgb(210,225,235)" stroke="none">J</text>
      <rect x="602" y="120" width="28" height="28" rx="2"/><text x="616" y="138" fill="rgb(210,225,235)" stroke="none">K</text>
      <rect x="634" y="120" width="28" height="28" rx="2"/><text x="648" y="138" fill="rgb(210,225,235)" stroke="none">L</text>
      <rect x="666" y="120" width="28" height="28" rx="2"/><text x="680" y="138" fill="rgb(210,225,235)" stroke="none">;</text>
      <rect x="698" y="120" width="28" height="28" rx="2"/><text x="712" y="138" fill="rgb(210,225,235)" stroke="none">'</text>
      <rect x="730" y="120" width="64" height="28" rx="2"/><text x="762" y="138" fill="rgb(210,225,235)" stroke="none">Enter</text>

      <!-- Row 4: Shift + ZXCV -->
      <rect x="324" y="152" width="64" height="28" rx="2"/><text x="356" y="170" fill="rgb(210,225,235)" stroke="none">Shift</text>
      <rect x="392" y="152" width="28" height="28" rx="2"/><text x="406" y="170" fill="rgb(210,225,235)" stroke="none">Z</text>
      <rect x="424" y="152" width="28" height="28" rx="2"/><text x="438" y="170" fill="rgb(210,225,235)" stroke="none">X</text>
      <rect x="456" y="152" width="28" height="28" rx="2"/><text x="470" y="170" fill="rgb(210,225,235)" stroke="none">C</text>
      <rect x="488" y="152" width="28" height="28" rx="2"/><text x="502" y="170" fill="rgb(210,225,235)" stroke="none">V</text>
      <rect x="520" y="152" width="28" height="28" rx="2"/><text x="534" y="170" fill="rgb(210,225,235)" stroke="none">B</text>
      <rect x="552" y="152" width="28" height="28" rx="2"/><text x="566" y="170" fill="rgb(210,225,235)" stroke="none">N</text>
      <rect x="584" y="152" width="28" height="28" rx="2"/><text x="598" y="170" fill="rgb(210,225,235)" stroke="none">M</text>
      <rect x="616" y="152" width="28" height="28" rx="2"/><text x="630" y="170" fill="rgb(210,225,235)" stroke="none">,</text>
      <rect x="648" y="152" width="28" height="28" rx="2"/><text x="662" y="170" fill="rgb(210,225,235)" stroke="none">.</text>
      <rect x="680" y="152" width="28" height="28" rx="2"/><text x="694" y="170" fill="rgb(210,225,235)" stroke="none">/</text>
      <rect x="712" y="152" width="82" height="28" rx="2"/><text x="753" y="170" fill="rgb(210,225,235)" stroke="none">R-Shift</text>

      <!-- Row 5: Modifiers + Space -->
      <rect x="324" y="184" width="42" height="28" rx="2"/><text x="345" y="202" fill="rgb(210,225,235)" stroke="none">Ctrl</text>
      <rect x="370" y="184" width="36" height="28" rx="2"/><text x="388" y="202" fill="rgb(210,225,235)" stroke="none">Win</text>
      <rect x="410" y="184" width="38" height="28" rx="2"/><text x="429" y="202" fill="rgb(210,225,235)" stroke="none">Alt</text>
      <rect x="452" y="184" width="212" height="28" rx="2"/><text x="558" y="202" fill="rgb(210,225,235)" stroke="none">Space</text>
      <rect x="668" y="184" width="38" height="28" rx="2"/><text x="687" y="202" fill="rgb(210,225,235)" stroke="none">Alt</text>
      <rect x="710" y="184" width="38" height="28" rx="2"/><text x="729" y="202" fill="rgb(210,225,235)" stroke="none">Fn</text>
      <rect x="752" y="184" width="42" height="28" rx="2"/><text x="773" y="202" fill="rgb(210,225,235)" stroke="none">Ctrl</text>

      <!-- Nav Cluster & Arrow Keys -->
      <rect x="808" y="56" width="28" height="28" rx="2"/><text x="822" y="74" fill="rgb(210,225,235)" stroke="none" font-size="8">Ins</text>
      <rect x="840" y="56" width="28" height="28" rx="2"/><text x="854" y="74" fill="rgb(210,225,235)" stroke="none" font-size="8">Hm</text>
      <rect x="872" y="56" width="28" height="28" rx="2"/><text x="886" y="74" fill="rgb(210,225,235)" stroke="none" font-size="8">PU</text>
      <rect x="808" y="88" width="28" height="28" rx="2"/><text x="822" y="106" fill="rgb(210,225,235)" stroke="none" font-size="8">Del</text>
      <rect x="840" y="88" width="28" height="28" rx="2"/><text x="854" y="106" fill="rgb(210,225,235)" stroke="none" font-size="8">End</text>
      <rect x="872" y="88" width="28" height="28" rx="2"/><text x="886" y="106" fill="rgb(210,225,235)" stroke="none" font-size="8">PD</text>

      <rect x="840" y="152" width="28" height="28" rx="2"/><text x="854" y="170" fill="rgb(210,225,235)" stroke="none">▲</text>
      <rect x="808" y="184" width="28" height="28" rx="2"/><text x="822" y="202" fill="rgb(210,225,235)" stroke="none">◀</text>
      <rect x="840" y="184" width="28" height="28" rx="2"/><text x="854" y="202" fill="rgb(210,225,235)" stroke="none">▼</text>
      <rect x="872" y="184" width="28" height="28" rx="2"/><text x="886" y="202" fill="rgb(210,225,235)" stroke="none">▶</text>
    </g>

    <!-- ===== BOTTOM RIGHT: 5-BUTTON MOUSE + BLANK SLOTS ===== -->
    <rect x="312" y="246" width="598" height="124" rx="4" fill="rgba(12,15,22,0.9)" stroke="rgba(92,225,230,0.35)" stroke-width="1.4"/>
    <text x="328" y="268" fill="rgb(247,217,23)" font-size="10.5" font-weight="700">MOUSE / CHUỘT (TEMPLATE TRỐNG)</text>

    <!-- Mouse Silhouette (centered at x=608, y=308) -->
    <g transform="translate(576, 260)">
      <path d="M 32 4 C 12 4, 4 18, 4 40 L 4 72 C 4 92, 16 102, 32 102 C 48 102, 60 92, 60 72 L 60 40 C 60 18, 52 4, 32 4 Z" fill="rgba(28,36,48,0.9)" stroke="rgb(92,225,230)" stroke-width="1.8"/>
      <!-- LMB / RMB divider -->
      <line x1="32" y1="4" x2="32" y2="44" stroke="rgb(92,225,230)" stroke-width="1.5"/>
      <line x1="4" y1="44" x2="60" y2="44" stroke="rgba(92,225,230,0.55)" stroke-width="1.2"/>
      <!-- Scroll Wheel -->
      <rect x="28" y="14" width="8" height="18" rx="4" fill="rgba(92,225,230,0.35)" stroke="rgb(92,225,230)" stroke-width="1.2"/>
      <!-- Side buttons M4 / M5 -->
      <rect x="0" y="42" width="4" height="14" rx="1.5" fill="rgb(247,217,23)"/>
      <rect x="0" y="60" width="4" height="14" rx="1.5" fill="rgb(247,217,23)"/>
      <text x="17" y="32" text-anchor="middle" fill="rgb(175,240,242)" font-size="8.5" font-weight="700">LMB</text>
      <text x="47" y="32" text-anchor="middle" fill="rgb(175,240,242)" font-size="8.5" font-weight="700">RMB</text>
    </g>

    <!-- Mouse Blank Labels -->
    <g stroke="rgba(220,245,246,0.65)" stroke-width="1.2" fill="none">
      <polyline points="528,286 580,286"/>
      <polyline points="528,312 574,312"/>
      <polyline points="528,338 574,338"/>
      <polyline points="692,286 636,286"/>
      <polyline points="692,312 652,312 652,272 612,272"/>
      <polyline points="692,338 638,338"/>
    </g>
    <g font-size="10.5" fill="rgb(230,238,244)">
      <text x="520" y="290" text-anchor="end">LMB · [ ... ]</text>
      <text x="520" y="316" text-anchor="end">Side M4 · [ ... ]</text>
      <text x="520" y="342" text-anchor="end">Side M5 · [ ... ]</text>
      <text x="700" y="290" text-anchor="start">RMB · [ ... ]</text>
      <text x="700" y="316" text-anchor="start">MMB / Scroll · [ ... ]</text>
      <text x="700" y="342" text-anchor="start">Mouse Move · [ ... ]</text>
    </g>
  </svg>
</div>

---

## 📋 Bảng điền nhanh (Quick Control Mapping Table)

> [!tip] Dùng kèm hoặc thay thế SVG khi ghi chú nhanh
> Khi cần viết review nhanh mà chưa kịp sửa nhãn trong SVG, copy bảng trống bên dưới:

| Hành động / Tính năng | Gamepad (Standard) | Steam Controller | Keyboard & Mouse |
| :--- | :---: | :---: | :---: |
| `[ ... ]` | `LS` | `Thumbstick L3 / Trackpad L` | `W A S D` |
| `[ ... ]` | `RS` | `Thumbstick R3 / Trackpad R` | `Mouse` |
| `[ ... ]` | `A / ✕` | `A` | `Space` |
| `[ ... ]` | `B / ●` | `B` | `Shift / Ctrl` |
| `[ ... ]` | `X / ■` | `X` | `LMB` |
| `[ ... ]` | `Y / ▲` | `Y` | `RMB` |
| `[ ... ]` | `LB / RB` | `L1 / R1` | `Q / E` |
| `[ ... ]` | `LT / RT` | `L2 / R2` | `R / F` |
| `[ ... ]` | `—` | `L4 / L5 / R4 / R5` | `M4 / M5` |
