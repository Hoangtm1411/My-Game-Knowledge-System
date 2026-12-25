---
title: "Attentional Hierarchy & Cognitive Load"
aliases:
  - Cognitive Load & Attentional Budget
  - Phân tầng chú ý và Tải nhận thức
  - Ngân sách tương tác
  - Interactivity Budget
  - Attention Budget
  - Cognitive Load
type: concept
section: 10-Atoms
pillar: "03"
status: landmark
reviewed: false
tags:
  - game-design
  - psychology
  - cognitive-science
  - systems-thinking
  - ui-ux
sources:
  - "Advanced Game Design (Sellers)"
  - "The Art of Game Design (Schell, 3rd ed)"
  - "Game Feel (Swink)"
  - "Quantic Foundry (Gamer Motivation Survey)"
  - "Extra Credits"
  - "GDC"
created: 2026-11-29
updated: 2026-12-25
---

# Attentional Hierarchy & Cognitive Load

↑ [[10-Atoms/11-Game-Concepts/03-Player-Psychology/{index}|03 · Player Psychology & Behavior]]

> [!abstract] Tóm tắt cốt lõi
> Não bộ người chơi có một [[#📖 Chú thích thuật ngữ (Glossary)|🔋 **Ngân sách Nhận thức (Mental Load / Interactivity Budget)**]] hữu hạn được điều phối bởi **Hệ phân tầng Chú ý (Attentional Hierarchy)**: [[#📖 Chú thích thuật ngữ (Glossary)|⚡ *Chú ý Phản xạ (Reflexive / Exogenous)*]] luôn chiếm quyền ưu tiên tuyệt đối trước [[#📖 Chú thích thuật ngữ (Glossary)|🎯 *Chú ý Điều hành (Executive)*]] và [[#📖 Chú thích thuật ngữ (Glossary)|💭 *Chú ý Phản tư (Reflective)*]] ("cái nhanh xua đuổi cái chậm"). Thiết kế game đòi hỏi phân bổ ngân sách này hợp lý, cắt giảm [[#📖 Chú thích thuật ngữ (Glossary)|🕹️ khoảng cách thao tác]] và [[#📖 Chú thích thuật ngữ (Glossary)|💬 khoảng cách ngữ nghĩa]] nhằm tối đa hóa độ sâu (*depth*) mà không gây [[#📖 Chú thích thuật ngữ (Glossary)|🪫 kiệt sức nhận thức (*cognitive overload / burnout*)]].

---

## 💡 Tình huống áp dụng (Ví dụ mở đầu)

> [!example] Bài toán đặt ra
> Một studio phát triển một tựa game chiến thuật không gian thời gian thực (RTS lai Action). Nhà thiết kế muốn game vừa có những màn cận chiến tốc độ cao (điều khiển phi thuyền né đạn đan xen nhau dày đặc), vừa yêu cầu người chơi phải liên tục quản lý cây công nghệ phức tạp, đọc các đoạn hội thoại chính trị ngoại giao dài của các phe phái và tính toán chuỗi sản xuất kinh tế vĩ mô ngay trong lúc giao tranh.
>
> Khi đưa vào thử nghiệm (playtest), kết quả hoàn toàn thất bại:
> 1. Người chơi liên tục bỏ qua toàn bộ cốt truyện và các lựa chọn ngoại giao.
> 2. Các chỉ số kinh tế bị bỏ quên dẫn đến sụp đổ đế chế mà người chơi không hề hay biết.
> 3. Sau khoảng 15 phút, người chơi than phiền bị nhức đầu, hoảng loạn, ức chế và thoát game.
>
> Đội ngũ thiết kế rơi vào bế tắc: Làm thế nào để kết hợp chiều sâu chiến thuật với nhịp độ hành động mà không làm người chơi bị quá tải nhận thức?

---

## Cơ chế / Nguyên lý

### 1. Giới hạn Nhận thức và [[#📖 Chú thích thuật ngữ (Glossary)|🧠 Tải Nhận thức (Cognitive Load Theory)]]
* **Bản chất của [[#📖 Chú thích thuật ngữ (Glossary)|🧠 Tải nhận thức]] (John Sweller, 1988):** Là tổng lượng tài nguyên chú ý và nỗ lực xử lý thông tin mà bộ nhớ làm việc (*working memory*) của một cá nhân phải gánh chịu tại một thời điểm nhất định mà không rơi vào trạng thái căng thẳng hay suy giảm hiệu suất.
* **Quy luật Chunks trong trí nhớ ngắn hạn (George Miller & Herbert Simon):** Trí nhớ ngắn hạn của con người chỉ có thể duy trì từ $5$ đến $9$ đối tượng đơn lẻ ($7 \pm 2$). Tuy nhiên, Herbert Simon chỉ ra rằng không gian này được tối ưu hóa tốt nhất khi dữ liệu được gom thành các "khối" (*chunks*) gồm khoảng $3$ đơn vị thông tin.
* **Chiều sâu vs. Sự phức tạp (Depth vs. Complexity – Extra Credits):**
  * *Độ sâu (Depth):* Số lượng lựa chọn có ý nghĩa và khả năng trải nghiệm phong phú sinh xuất từ một hệ luật.
  * *Độ phức tạp (Complexity):* Gánh nặng tinh thần đặt lên vai người chơi (dữ liệu phải ghi nhớ, luật ngoại lệ phải xử lý, tính toán phải thực hiện).
  * Nhiệm vụ của nhà thiết kế là tạo ra **Độ sâu tối đa với Độ phức tạp tối thiểu**.

### 2. Hệ phân tầng Chú ý: "Cái nhanh xua đuổi cái chậm"
Michael Sellers phân loại 3 tầng xử lý chú ý trong não bộ tương ứng với các vòng lặp tương tác (*Interactive Loops*) có thang thời gian từ mili-giây đến nhiều tuần:

| Tầng Chú ý | Cơ chế Thần kinh | Thang thời gian | Dạng Vòng lặp Tương tác | Biểu hiện trong Gameplay |
| :--- | :--- | :--- | :--- | :--- |
| [[#📖 Chú thích thuật ngữ (Glossary)\|⚡ **1. Chú ý Phản xạ (Reflexive / Exogenous)**]] | Vô thức, phản xạ sinh học kích hoạt bởi kích thích bên ngoài (thị giác ngoại vi, âm thanh lớn, màu sắc rực rỡ, mối đe dọa tức thì). | $< 1\text{ giây}$ đến vài giây | **Action / Feedback Loop** | Né đạn, đỡ đòn, vung kiếm, phản ứng trước hiệu ứng "Juicy" (rung màn hình, nổ hạt). |
| [[#📖 Chú thích thuật ngữ (Glossary)\|🎯 **2. Chú ý Điều hành (Executive / Endogenous)**]] | Ý thức chủ động, tư duy lý tính, kiểm soát chú ý để giải quyết vấn đề và lên kế hoạch. | Vài giây đến hàng giờ | **Short-term & Long-term Cognitive Loop** | Giải câu đố chiến thuật (*tactics*), cân đối nâng cấp nhánh kỹ năng, quy hoạch căn cứ (*strategy*). |
| [[#📖 Chú thích thuật ngữ (Glossary)\|💭 **3. Chú ý Phản tư (Reflective)**]] | Cảm xúc lắng đọng, xử lý giá trị bản thân, đồng cảm xã hội, văn hóa và đạo đức. | Vài giờ, nhiều ngày đến nhiều tuần | **Social, Emotional & Cultural Loop** | Suy ngẫm về quyết định đạo đức (như trong *Papers, Please*), gắn kết cộng đồng guild, đối thoại nội tâm. |

> [!important] Nguyên lý Chiếm quyền Ưu tiên (Priority Precedence)
> [[#📖 Chú thích thuật ngữ (Glossary)|⚡ **Chú ý Phản xạ**]] luôn được ưu tiên xử lý trước, sau đó mới tới [[#📖 Chú thích thuật ngữ (Glossary)|🎯 **Chú ý Điều hành**]], và cuối cùng là [[#📖 Chú thích thuật ngữ (Glossary)|💭 **Chú ý Phản tư**]].
> Theo cơ chế tiến hóa sinh học, khi có mối đe dọa tức thời (đạn bay tới, kẻ địch áp sát), não bộ tự động đình chỉ các hoạt động tư duy chiến lược dài hạn và phản tư cảm xúc để dồn toàn bộ năng lượng sinh học cho phản xạ sinh tồn.

### 3. [[#📖 Chú thích thuật ngữ (Glossary)|🔋 Ngân sách Tương tác]] và Ngưỡng Nhận thức (Interactivity Budget & Cognitive Threshold)
* **Dữ liệu Khảo sát Quantic Foundry (~300.000 game thủ):** Khi đối chiếu hai trục **Hưng phấn (Excitement / Action – [[#📖 Chú thích thuật ngữ (Glossary)|⚡ Chú ý phản xạ]])** và **Chiến thuật (Strategy – [[#📖 Chú thích thuật ngữ (Glossary)|🎯 Chú ý điều hành]])**, góc phần tư phía trên bên phải (vừa High-Excitement vừa High-Strategy) **hoàn toàn trống rỗng**.
* **Ngưỡng Nhận thức (Cognitive Threshold):** Không một người chơi nào có thể duy trì việc xử lý chiến thuật vĩ mô sâu sắc cùng lúc với việc thực hiện các thao tác phản xạ cơ bắp cường độ cao liên tục. Một game cố nhồi nhét cả hai cùng lúc sẽ vượt quá [[#📖 Chú thích thuật ngữ (Glossary)|🔋 Ngân sách Tương tác]], dẫn đến kiệt quệ nhận thức (*burnout*).
* **Chu kỳ Căng thẳng & Thả lỏng (Stacking Waves of Engagement):** Để giữ người chơi trong trạng thái gắn kết mà không bị [[#📖 Chú thích thuật ngữ (Glossary)|🪫 kiệt sức chú ý (*attentional fatigue*)]], nhà thiết kế phải xếp chồng các vòng lặp tương tác như những lớp sóng có tần số khác nhau: các đợt hành động nhanh (tần số cao) phải được ngắt quãng bởi các khoảng lặng nghỉ ngơi (tần số thấp) để não bộ tái tạo năng lượng chú ý.

### 4. Thu hẹp Khoảng cách Nhận thức (HCI Framework)
Theo Donald Norman và Michael Sellers, [[#📖 Chú thích thuật ngữ (Glossary)|🧠 tải nhận thức]] ngoại sinh có thể được giảm thiểu thông qua việc rút ngắn hai khoảng cách:
1. [[#📖 Chú thích thuật ngữ (Glossary)|🕹️ **Khoảng cách Thao tác (Articulatory Distance):**]] Mức độ trực tiếp giữa ý định của người chơi và hành động cơ học (ví dụ: chạm màn hình hoặc dùng cần xoay tương tự *direct control* có khoảng cách ngắn hơn việc gõ lệnh tọa độ $x, y$).
2. [[#📖 Chú thích thuật ngữ (Glossary)|💬 **Khoảng cách Ngữ nghĩa (Semantic Distance):**]] Mức độ trực quan của phản hồi từ game đối với mô hình tư duy của người chơi. Biểu tượng thanh kiếm trực quan hơn chữ `"W"`; một hoạt ảnh tòa nhà đang xây dễ tiếp nhận hơn dòng chữ `"563/989 viên gạch đã đặt"`.

---

## Trực quan hóa

### 1. Phân tầng Chú ý và Quy luật "Chiếm quyền Ưu tiên"

```mermaid
flowchart TD
    Stimulus["Kích thích từ Thế giới Game<br/>(Visuals / Sounds / Threats)"]

    subgraph AttentionFilter ["BỘ LỌC CHÚ Ý (NGÂN SÁCH NHẬN THỨC CÓ HẠN)"]
        direction TB
        Reflexive["1. Chú ý Phản xạ (Reflexive / Exogenous)<br/>Né đòn, phản xạ cơ bắp, âm thanh giật mình<br/>ƯU TIÊN TUYỆT ĐỐI (< 1 giây)"]

        Executive["2. Chú ý Điều hành (Executive / Endogenous)<br/>Giải đố, tính toán tài nguyên, lập chiến lược<br/>ƯU TIÊN THỨ HAI (Vài giây – vài phút)"]

        Reflective["3. Chú ý Phản tư (Reflective)<br/>Thấu cảm nhân vật, suy ngẫm đạo đức, gắn kết xã hội<br/>ƯU TIÊN CUỐI CÙNG (Hàng giờ – hàng tuần)"]
    end

    Stimulus --> Reflexive
    Reflexive -- "Quá tải (High Intensity) → ĐÓNG BĂNG" --> Executive
    Executive -- "Cạn kiệt tài nguyên → TRIỆT TIÊU" --> Reflective
```

### 2. Biểu đồ Ma trận Ngưỡng Nhận thức (Quantic Foundry)

<div class="html-viz" style="margin:14px 0;padding:16px 18px;background:var(--panel-2,#12141a);border:1px solid var(--line,rgba(255,255,255,0.14));border-radius:4px;">
  <div style="display:flex;justify-content:space-between;align-items:baseline;flex-wrap:wrap;gap:8px;margin-bottom:10px;">
    <strong style="font-size:13.5px;color:var(--text,#f3f4f6);letter-spacing:.02em;">Ma trận Ngưỡng Nhận thức: Hưng phấn (Reflexive) vs. Chiến thuật (Executive)</strong>
    <span style="font-size:11.5px;color:var(--muted,#9ca3af);">Nguồn: Quantic Foundry (~300.000 game thủ)</span>
  </div>
  <svg viewBox="0 0 680 400" role="img" aria-label="Biểu đồ scatter Ma trận Ngưỡng Nhận thức Quantic Foundry" style="width:100%;height:auto;display:block;font-family:var(--font-body,system-ui,sans-serif);">
    <defs>
      <pattern id="qf-hatch" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
        <line x1="0" y1="0" x2="0" y2="8" stroke="rgba(255,88,85,0.22)" stroke-width="2"/>
      </pattern>
      <linearGradient id="qf-danger" x1="0" y1="1" x2="1" y2="0">
        <stop offset="0%" stop-color="rgba(255,88,85,0.04)"/>
        <stop offset="100%" stop-color="rgba(255,88,85,0.20)"/>
      </linearGradient>
    </defs>
    <!-- Grid lines -->
    <g stroke="rgba(255,255,255,0.08)" stroke-width="1">
      <line x1="80" y1="50" x2="630" y2="50"/>
      <line x1="80" y1="120" x2="630" y2="120"/>
      <line x1="80" y1="190" x2="630" y2="190"/>
      <line x1="80" y1="260" x2="630" y2="260"/>
      <line x1="190" y1="30" x2="190" y2="330"/>
      <line x1="300" y1="30" x2="300" y2="330"/>
      <line x1="410" y1="30" x2="410" y2="330"/>
      <line x1="520" y1="30" x2="520" y2="330"/>
    </g>
    <!-- Impossible zone (top-right above cognitive threshold) -->
    <path d="M 275 30 L 630 30 L 630 245 Q 480 220 395 140 Q 335 85 275 30 Z" fill="url(#qf-danger)"/>
    <path d="M 275 30 L 630 30 L 630 245 Q 480 220 395 140 Q 335 85 275 30 Z" fill="url(#qf-hatch)"/>
    <!-- Cognitive Threshold frontier curve -->
    <path d="M 275 30 Q 335 85 395 140 Q 480 220 630 245" fill="none" stroke="#ff5855" stroke-width="2" stroke-dasharray="6 5"/>
    <text x="505" y="92" text-anchor="middle" fill="#ff7b78" font-size="13" font-weight="700" letter-spacing="0.06em">VÙNG BẤT KHẢ THI</text>
    <text x="505" y="111" text-anchor="middle" fill="rgba(255,160,158,0.9)" font-size="11.5">(Vượt ngưỡng nhận thức · Trống rỗng)</text>
    <text x="458" y="168" fill="#ff8f8c" font-size="10.5" font-style="italic" transform="rotate(28 458 168)">Ngưỡng Ngân sách Tương tác</text>
    <!-- Axes -->
    <g stroke="rgba(255,255,255,0.45)" stroke-width="1.5">
      <line x1="80" y1="330" x2="640" y2="330"/>
      <line x1="80" y1="330" x2="80" y2="22"/>
    </g>
    <polygon points="644,330 634,325 634,335" fill="rgba(255,255,255,0.6)"/>
    <polygon points="80,18 75,28 85,28" fill="rgba(255,255,255,0.6)"/>
    <!-- Axis labels -->
    <text x="360" y="378" text-anchor="middle" fill="var(--text,#f3f4f6)" font-size="12.5" font-weight="600">MỨC ĐỘ CHIẾN THUẬT (Strategy / Executive)</text>
    <text x="90" y="350" fill="var(--muted,#9ca3af)" font-size="11">Thấp</text>
    <text x="625" y="350" text-anchor="end" fill="var(--muted,#9ca3af)" font-size="11">Cao</text>
    <text x="24" y="182" text-anchor="middle" fill="var(--text,#f3f4f6)" font-size="12.5" font-weight="600" transform="rotate(-90 24 182)">MỨC ĐỘ HƯNG PHẤN (Action / Reflexive)</text>
    <text x="70" y="325" text-anchor="end" fill="var(--muted,#9ca3af)" font-size="11">Thấp</text>
    <text x="70" y="42" text-anchor="end" fill="var(--muted,#9ca3af)" font-size="11">Cao</text>
    <!-- Game data points -->
    <!-- Counter-Strike (High Action, Low-Mid Strategy) -->
    <g>
      <title>Counter-Strike — Chú ý Phản xạ rất cao, chiến thuật tức thời</title>
      <circle cx="195" cy="64" r="11" fill="rgba(255,88,85,0.22)"/>
      <circle cx="195" cy="64" r="5.5" fill="#ff5855" stroke="#fff" stroke-width="1.5"/>
      <text x="208" y="68" fill="var(--text,#f3f4f6)" font-size="12" font-weight="600">Counter-Strike</text>
    </g>
    <!-- League of Legends (High Action, Mid Strategy) -->
    <g>
      <title>League of Legends — Cận ngưỡng: phản xạ giao tranh + chiến thuật tổ đội</title>
      <circle cx="295" cy="96" r="11" fill="rgba(255,140,66,0.22)"/>
      <circle cx="295" cy="96" r="5.5" fill="#ff8c42" stroke="#fff" stroke-width="1.5"/>
      <text x="282" y="114" text-anchor="end" fill="var(--text,#f3f4f6)" font-size="12" font-weight="600">League of Legends</text>
    </g>
    <!-- StarCraft (Sát đường ngưỡng: APM + Macro) -->
    <g>
      <title>StarCraft — Đỉnh điểm cận ngưỡng nhận thức (APM phản xạ + kinh tế vĩ mô)</title>
      <circle cx="372" cy="154" r="12" fill="rgba(243,210,79,0.22)"/>
      <circle cx="372" cy="154" r="6" fill="#f3d24f" stroke="#fff" stroke-width="1.5"/>
      <text x="358" y="158" text-anchor="end" fill="#f3d24f" font-size="12" font-weight="700">StarCraft</text>
    </g>
    <!-- Civilization (Low-Mid Action, High Strategy) -->
    <g>
      <title>Civilization — Theo lượt, dồn ngân sách cho Chú ý Điều hành</title>
      <circle cx="495" cy="242" r="11" fill="rgba(92,225,230,0.20)"/>
      <circle cx="495" cy="242" r="5.5" fill="#5ce1e6" stroke="#fff" stroke-width="1.5"/>
      <text x="508" y="246" fill="var(--text,#f3f4f6)" font-size="12" font-weight="600">Civilization</text>
    </g>
    <!-- Europa Universalis (Very High Strategy, Low Action) -->
    <g>
      <title>Europa Universalis — Đại chiến thuật, có thể tạm dừng bất kỳ lúc nào</title>
      <circle cx="570" cy="278" r="11" fill="rgba(92,225,230,0.20)"/>
      <circle cx="570" cy="278" r="5.5" fill="#5ce1e6" stroke="#fff" stroke-width="1.5"/>
      <text x="558" y="297" text-anchor="end" fill="var(--text,#f3f4f6)" font-size="12" font-weight="600">Europa Universalis</text>
    </g>
    <!-- Cities: Skylines (Mid-High Strategy, Very Low Action) -->
    <g>
      <title>Cities: Skylines — Quy hoạch hệ thống dài hạn, không áp lực phản xạ</title>
      <circle cx="432" cy="296" r="11" fill="rgba(92,225,230,0.20)"/>
      <circle cx="432" cy="296" r="5.5" fill="#5ce1e6" stroke="#fff" stroke-width="1.5"/>
      <text x="418" y="300" text-anchor="end" fill="var(--text,#f3f4f6)" font-size="12" font-weight="600">Cities: Skylines</text>
    </g>
    <!-- Candy Crush (Low Action, Low Strategy) -->
    <g>
      <title>Candy Crush — Tải nhận thức thấp, chơi thư giãn</title>
      <circle cx="165" cy="292" r="11" fill="rgba(57,229,140,0.20)"/>
      <circle cx="165" cy="292" r="5.5" fill="#39e58c" stroke="#fff" stroke-width="1.5"/>
      <text x="178" y="296" fill="var(--text,#f3f4f6)" font-size="12" font-weight="600">Candy Crush</text>
    </g>
  </svg>
  <div style="display:flex;flex-wrap:wrap;gap:14px;margin-top:8px;font-size:11.5px;color:var(--muted,#9ca3af);">
    <span><i style="display:inline-block;width:9px;height:9px;border-radius:50%;background:#ff5855;margin-right:5px;"></i>Phản xạ cao (Action)</span>
    <span><i style="display:inline-block;width:9px;height:9px;border-radius:50%;background:#f3d24f;margin-right:5px;"></i>Lai cận ngưỡng (RTS/MOBA)</span>
    <span><i style="display:inline-block;width:9px;height:9px;border-radius:50%;background:#5ce1e6;margin-right:5px;"></i>Chiến thuật sâu (Strategy)</span>
    <span><i style="display:inline-block;width:9px;height:9px;border-radius:50%;background:#39e58c;margin-right:5px;"></i>Thư giãn (Casual)</span>
  </div>
</div>

---

## Ứng dụng & Ví dụ thực tế

* **Stellaris & Europa Universalis (Tối đa hóa Chú ý Điều hành):** Các game đại chiến thuật này gần như triệt tiêu hoàn toàn yếu tố đòi hỏi phản xạ tay nhanh (không có combo, không né đạn real-time). Trận chiến không gian trong *Stellaris* diễn ra tự động; người chơi có thể tạm dừng (*pause*) bất kỳ lúc nào để dồn 100% ngân sách nhận thức cho việc cân đối kinh tế và ngoại giao.
* **Left 4 Dead & Doom Eternal (Điều tiết bằng Nhịp Sóng):**
  * *Left 4 Dead:* Hệ thống AI Director liên tục theo dõi tải nhận thức và căng thẳng của người chơi để luân phiên giữa các đỉnh cao trào (*horde* tấn công dồn dập) và các thung lũng an toàn (nhạc dịu xuống, cung cấp phòng an toàn) nhằm hồi phục ngân sách chú ý.
  * *Doom Eternal:* Dù là game bắn súng tốc độ cao, các hành vi phục hồi tài nguyên được mã hóa trực quan bằng màu sắc chuẩn (Glory Kill ra máu, Cưa máy ra đạn, Phun lửa ra giáp) để người chơi ra quyết định chiến thuật trong phần nghìn giây mà không tốn công suy nghĩ.
* **Papers, Please & Train (Bảo tồn Chú ý Phản tư):** Cả hai tựa game đều sử dụng giao diện tối giản, hình ảnh mộc mạc và cơ chế thao tác tĩnh. Bằng cách không đánh đố phản xạ cơ bắp, game giải phóng toàn bộ năng lượng tâm trí để người chơi đối mặt với sự giằng xé đạo đức và phản tư nhân tính.
* **World of Warcraft & MMORPGs (Tách biệt Không gian):** Tách bạch rõ ràng giữa thời điểm chiến đấu căng thẳng trong hầm ngục (dồn chú ý phản xạ và điều hành chiến thuật) và thời gian thư giãn trong quán trọ/thành phố (dành cho chú ý phản tư và tương tác xã hội).

---

## 📖 Chú thích thuật ngữ (Glossary)

> [!info] Giải thích nhanh cho người mới đọc
> Bảng đối chiếu đồng bộ icon và định nghĩa cho toàn bộ thuật ngữ dùng trong bài:

| Icon | Thuật ngữ | Giải thích nhanh |
| :---: | :--- | :--- |
| 🧠 | **Cognitive Load (Tải nhận thức)** | Tổng lượng tài nguyên xử lý của tâm trí cần thiết để tiếp nhận thông tin, ghi nhớ và đưa ra quyết định tại một thời điểm. |
| 🔋 | **Interactivity Budget (Ngân sách tương tác)** | Giới hạn tối đa về năng lượng thể chất và tinh thần mà người chơi sẵn lòng hoặc có khả năng chi trả cho một trải nghiệm chơi. |
| ⚡ | **Exogenous / Reflexive Attention (Chú ý ngoại sinh / phản xạ)** | Sự chú ý bị giật dây một cách vô thức bởi các kích thích cảm giác đột ngột từ môi trường bên ngoài. |
| 🎯 | **Endogenous / Executive Attention (Chú ý nội sinh / điều hành)** | Sự tập trung có chủ đích do ý chí người chơi điều khiển nhằm hướng tới một mục tiêu cụ thể. |
| 💭 | **Reflective Attention (Chú ý phản tư)** | Tầng xử lý cảm xúc lắng đọng, suy ngẫm giá trị đạo đức, thấu cảm nhân vật và gắn kết xã hội theo thang thời gian dài. |
| 🪫 | **Attentional Fatigue (Kiệt sức chú ý)** | Trạng thái não bộ bị bão hòa kích thích, dẫn đến mất khả năng tập trung, phán đoán sai lệch và suy giảm hứng thú chơi. |
| 🕹️ | **Articulatory Distance (Khoảng cách thao tác)** | Mức độ chênh lệch giữa ý nghĩ muốn làm gì và thao tác cơ bắp trên thiết bị điều khiển để thực hiện điều đó. |
| 💬 | **Semantic Distance (Khoảng cách ngữ nghĩa)** | Mức độ trực quan và dễ hiểu của hình ảnh/âm thanh phản hồi so với mô hình tư duy trong đầu người chơi. |

---

## 🛠️ Xử lý tình huống

> [!success] Giải quyết bài toán mở đầu
> Áp dụng [[#📖 Chú thích thuật ngữ (Glossary)|🔋 **Nguyên lý Ngân sách Tương tác**]] và **Phân tầng Chú ý** của Michael Sellers để tái cấu trúc tựa game RTS lai Action:
>
> 1. **Phân tách rạch ròi hai pha Gameplay (Temporal Decoupling):** Không bắt người chơi vừa né đạn vừa quản lý ngoại giao. Chia game thành hai pha rõ rệt:
>    - *Pha Chiến dịch Vĩ mô (Strategic Phase):* Người chơi tự do lên kế hoạch, đọc lore phe phái, điều chỉnh kinh tế bằng [[#📖 Chú thích thuật ngữ (Glossary)|🎯 Chú ý Điều hành]] mà không có mối đe dọa sinh tử tức thời.
>    - *Pha Đột kích Chiến thuật (Tactical Engagement):* Khi bước vào giao tranh, khóa các bảng số liệu kinh tế phức tạp, chỉ hiển thị thông tin sống còn (máu, đạn, khiên).
> 2. **Cắt giảm [[#📖 Chú thích thuật ngữ (Glossary)|💬 Khoảng cách Ngữ nghĩa]] trên giao diện (HUD Simplification):**
>    - Thay thế các bảng số liệu văn bản dài bằng các thanh tín hiệu màu và tín hiệu âm thanh định vị.
>    - Nhóm các tùy chọn nâng cấp thành các khối 3 đơn vị (*Chunks of 3*) theo mô hình của Herbert Simon thay vì trải dài hàng chục lựa chọn cùng lúc.
> 3. **Tự động hóa hành vi cấp thấp (Delegation / Automation):** Cung cấp cơ chế AI ủy thác (ví dụ: bổ nhiệm thống đốc tự quản lý hậu cần kinh tế), cho phép người chơi tập trung toàn bộ [[#📖 Chú thích thuật ngữ (Glossary)|⚡ Chú ý Phản xạ]] vào việc lái tàu nếu họ thích phong cách hành động.

## 🧬 Gốc khoa học

- **Psychology & Cognitive Science:** Giới hạn trí nhớ làm việc (Miller) và lý thuyết tải nhận thức (Sweller). Xem cả ngành tại [[10-Atoms/13-Foundational-Sciences/Psychology-Cognitive/{index}|Psychology & Cognitive Science MOC]].

---

## 🔗 Liên kết liên quan

- **MOC:** [[10-Atoms/11-Game-Concepts/03-Player-Psychology/{index}|03 · Player Psychology & Behavior]]
- **Cơ chế liên quan trong Game Design:**
  - [[10-Atoms/11-Game-Concepts/01-Systems-Economy/interconnected-production-chains|Interconnected Production Chains]]
  - [[10-Atoms/11-Game-Concepts/02-Game-Feel/real-time-interactivity-loop|Real-Time Interactivity Loop]]
  - [[10-Atoms/11-Game-Concepts/02-Game-Feel/sensory-polish-and-juice|Sensory Polish & Juice]]
  - [[10-Atoms/11-Game-Concepts/03-Player-Psychology/flow-channel-and-anxiety-boredom-balance|Flow Channel & Anxiety-Boredom Balance]]
  - [[10-Atoms/11-Game-Concepts/05-Level-Spatial/interest-curves-and-scene-pacing|Interest Curves & Scene Pacing]]
- **Cầu nối Đa ngành:**
  - [[10-Atoms/13-Foundational-Sciences/Physics-HCI/human-information-processing-thresholds|Human Information Processing Thresholds]]
  - `[[HCI - Norman's Gulf of Execution and Evaluation]]`
- **Case study phân tích:**
  - [[40-Case-Studies-and-Analysis/Game-Case-Studies/case-study-super-mario-64|Case Study: Super Mario 64 (Natural Mapping)]]
  - `[[Case Study - Doom Eternal (Cognitive Management in High-Speed Action)]]`
