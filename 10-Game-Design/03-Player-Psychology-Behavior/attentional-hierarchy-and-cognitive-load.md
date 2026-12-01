---
title: "Attentional Hierarchy & Cognitive Load"
aliases:
  - Phân tầng chú ý và Tải nhận thức
  - Ngân sách tương tác
  - Interactivity Budget
  - Attention Budget
  - Cognitive Load
type: concept
section: 10-Game-Design
pillar: "03"
status: evergreen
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
updated: 2026-12-02
---

# Attentional Hierarchy & Cognitive Load

↑ [[10-Game-Design/03-Player-Psychology-Behavior/{index}|03 · Player Psychology & Behavior]]

> [!abstract] Tóm tắt cốt lõi
> Não bộ người chơi có một **Ngân sách Nhận thức (Mental Load / Interactivity Budget)** hữu hạn được điều phối bởi **Hệ phân tầng Chú ý (Attentional Hierarchy)**: *Chú ý Phản xạ (Reflexive / Exogenous)* luôn chiếm quyền ưu tiên tuyệt đối trước *Chú ý Điều hành (Executive)* và *Chú ý Phản tư (Reflective)* ("cái nhanh xua đuổi cái chậm"). Thiết kế game đòi hỏi phân bổ ngân sách này hợp lý, cắt giảm khoảng cách thao tác và khoảng cách ngữ nghĩa nhằm tối đa hóa độ sâu (*depth*) mà không gây kiệt sức nhận thức (*cognitive overload / burnout*).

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

### 1. Giới hạn Nhận thức và Tải Nhận thức (Cognitive Load Theory)
* **Bản chất của Tải nhận thức (John Sweller, 1988):** Là tổng lượng tài nguyên chú ý và nỗ lực xử lý thông tin mà bộ nhớ làm việc (*working memory*) của một cá nhân phải gánh chịu tại một thời điểm nhất định mà không rơi vào trạng thái căng thẳng hay suy giảm hiệu suất.
* **Quy luật Chunks trong trí nhớ ngắn hạn (George Miller & Herbert Simon):** Trí nhớ ngắn hạn của con người chỉ có thể duy trì từ $5$ đến $9$ đối tượng đơn lẻ ($7 \pm 2$). Tuy nhiên, Herbert Simon chỉ ra rằng không gian này được tối ưu hóa tốt nhất khi dữ liệu được gom thành các "khối" (*chunks*) gồm khoảng $3$ đơn vị thông tin.
* **Chiều sâu vs. Sự phức tạp (Depth vs. Complexity – Extra Credits):**
  * *Độ sâu (Depth):* Số lượng lựa chọn có ý nghĩa và khả năng trải nghiệm phong phú sinh xuất từ một hệ luật.
  * *Độ phức tạp (Complexity):* Gánh nặng tinh thần đặt lên vai người chơi (dữ liệu phải ghi nhớ, luật ngoại lệ phải xử lý, tính toán phải thực hiện).
  * Nhiệm vụ của nhà thiết kế là tạo ra **Độ sâu tối đa với Độ phức tạp tối thiểu**.

### 2. Hệ phân tầng Chú ý: "Cái nhanh xua đuổi cái chậm"
Michael Sellers phân loại 3 tầng xử lý chú ý trong não bộ tương ứng với các vòng lặp tương tác (*Interactive Loops*) có thang thời gian từ mili-giây đến nhiều tuần:

| Tầng Chú ý | Cơ chế Thần kinh | Thang thời gian | Dạng Vòng lặp Tương tác | Biểu hiện trong Gameplay |
| :--- | :--- | :--- | :--- | :--- |
| **1. Chú ý Phản xạ (Reflexive / Exogenous)** | Vô thức, phản xạ sinh học kích hoạt bởi kích thích bên ngoài (thị giác ngoại vi, âm thanh lớn, màu sắc rực rỡ, mối đe dọa tức thì). | $< 1\text{ giây}$ đến vài giây | **Action / Feedback Loop** | Né đạn, đỡ đòn, vung kiếm, phản ứng trước hiệu ứng "Juicy" (rung màn hình, nổ hạt). |
| **2. Chú ý Điều hành (Executive / Endogenous)** | Ý thức chủ động, tư duy lý tính, kiểm soát chú ý để giải quyết vấn đề và lên kế hoạch. | Vài giây đến hàng giờ | **Short-term & Long-term Cognitive Loop** | Giải câu đố chiến thuật (*tactics*), cân đối nâng cấp nhánh kỹ năng, quy hoạch căn cứ (*strategy*). |
| **3. Chú ý Phản tư (Reflective)** | Cảm xúc lắng đọng, xử lý giá trị bản thân, đồng cảm xã hội, văn hóa và đạo đức. | Vài giờ, nhiều ngày đến nhiều tuần | **Social, Emotional & Cultural Loop** | Suy ngẫm về quyết định đạo đức (như trong *Papers, Please*), gắn kết cộng đồng guild, đối thoại nội tâm. |

> [!important] Nguyên lý Chiếm quyền Ưu tiên (Priority Precedence)
> **Chú ý Phản xạ luôn được ưu tiên xử lý trước, sau đó mới tới Chú ý Điều hành, và cuối cùng là Chú ý Phản tư.**
> Theo cơ chế tiến hóa sinh học, khi có mối đe dọa tức thời (đạn bay tới, kẻ địch áp sát), não bộ tự động đình chỉ các hoạt động tư duy chiến lược dài hạn và phản tư cảm xúc để dồn toàn bộ năng lượng sinh học cho phản xạ sinh tồn.

### 3. Ngân sách Tương tác và Ngưỡng Nhận thức (Interactivity Budget & Cognitive Threshold)
* **Dữ liệu Khảo sát Quantic Foundry (~300.000 game thủ):** Khi đối chiếu hai trục **Hưng phấn (Excitement / Action – Chú ý phản xạ)** và **Chiến thuật (Strategy – Chú ý điều hành)**, góc phần tư phía trên bên phải (vừa High-Excitement vừa High-Strategy) **hoàn toàn trống rỗng**.
* **Ngưỡng Nhận thức (Cognitive Threshold):** Không một người chơi nào có thể duy trì việc xử lý chiến thuật vĩ mô sâu sắc cùng lúc với việc thực hiện các thao tác phản xạ cơ bắp cường độ cao liên tục. Một game cố nhồi nhét cả hai cùng lúc sẽ vượt quá Ngân sách Tương tác, dẫn đến kiệt quệ nhận thức (*burnout*).
* **Chu kỳ Căng thẳng & Thả lỏng (Stacking Waves of Engagement):** Để giữ người chơi trong trạng thái gắn kết mà không bị kiệt sức (*attentional fatigue*), nhà thiết kế phải xếp chồng các vòng lặp tương tác như những lớp sóng có tần số khác nhau: các đợt hành động nhanh (tần số cao) phải được ngắt quãng bởi các khoảng lặng nghỉ ngơi (tần số thấp) để não bộ tái tạo năng lượng chú ý.

### 4. Thu hẹp Khoảng cách Nhận thức (HCI Framework)
Theo Donald Norman và Michael Sellers, tải nhận thức ngoại sinh có thể được giảm thiểu thông qua việc rút ngắn hai khoảng cách:
1. **Khoảng cách Thao tác (Articulatory Distance):** Mức độ trực tiếp giữa ý định của người chơi và hành động cơ học (ví dụ: chạm màn hình hoặc dùng cần xoay tương tự *direct control* có khoảng cách ngắn hơn việc gõ lệnh tọa độ $x, y$).
2. **Khoảng cách Ngữ nghĩa (Semantic Distance):** Mức độ trực quan của phản hồi từ game đối với mô hình tư duy của người chơi. Biểu tượng thanh kiếm trực quan hơn chữ `"W"`; một hoạt ảnh tòa nhà đang xây dễ tiếp nhận hơn dòng chữ `"563/989 viên gạch đã đặt"`.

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

```text
MỨC ĐỘ HƯNG PHẤN
(Action / Reflexive)
      ▲
  Cao │  [Counter-Strike]
      │  [League of Legends]            VÙNG BẤT KHẢ THI
      │                                (Vượt ngưỡng nhận thức)
      │          [StarCraft]                 [TRỐNG RỖNG]
      │
      │                  [Civilization]
      │                  [Europa Universalis]
  Thấp│  [Candy Crush]   [Cities: Skylines]
      └────────────────────────────────────────► MỨC ĐỘ CHIẾN THUẬT
        Thấp                                Cao   (Strategy / Executive)
```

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
> - **Cognitive Load (Tải nhận thức):** Tổng lượng tài nguyên xử lý của tâm trí cần thiết để tiếp nhận thông tin, ghi nhớ và đưa ra quyết định tại một thời điểm.
> - **Interactivity Budget (Ngân sách tương tác):** Giới hạn tối đa về năng lượng thể chất và tinh thần mà người chơi sẵn lòng hoặc có khả năng chi trả cho một trải nghiệm chơi.
> - **Exogenous / Reflexive Attention (Chú ý ngoại sinh / phản xạ):** Sự chú ý bị giật dây một cách vô thức bởi các kích thích cảm giác đột ngột từ môi trường bên ngoài.
> - **Endogenous / Executive Attention (Chú ý nội sinh / điều hành):** Sự tập trung có chủ đích do ý chí người chơi điều khiển nhằm hướng tới một mục tiêu cụ thể.
> - **Attentional Fatigue (Kiệt sức chú ý):** Trạng thái não bộ bị bão hòa kích thích, dẫn đến mất khả năng tập trung, phán đoán sai lệch và suy giảm hứng thú chơi.
> - **Articulatory Distance (Khoảng cách thao tác):** Mức độ chênh lệch giữa ý nghĩ muốn làm gì và thao tác cơ bắp trên thiết bị điều khiển để thực hiện điều đó.
> - **Semantic Distance (Khoảng cách ngữ nghĩa):** Mức độ trực quan và dễ hiểu của hình ảnh/âm thanh phản hồi so với mô hình tư duy trong đầu người chơi.

---

## 🛠️ Xử lý tình huống

> [!success] Giải quyết bài toán mở đầu
> Áp dụng **Nguyên lý Ngân sách Tương tác** và **Phân tầng Chú ý** của Michael Sellers để tái cấu trúc tựa game RTS lai Action:
>
> 1. **Phân tách rạch ròi hai pha Gameplay (Temporal Decoupling):** Không bắt người chơi vừa né đạn vừa quản lý ngoại giao. Chia game thành hai pha rõ rệt:
>    - *Pha Chiến dịch Vĩ mô (Strategic Phase):* Người chơi tự do lên kế hoạch, đọc lore phe phái, điều chỉnh kinh tế mà không có mối đe dọa sinh tử tức thời.
>    - *Pha Đột kích Chiến thuật (Tactical Engagement):* Khi bước vào giao tranh, khóa các bảng số liệu kinh tế phức tạp, chỉ hiển thị thông tin sống còn (máu, đạn, khiên).
> 2. **Cắt giảm Khoảng cách Ngữ nghĩa trên giao diện (HUD Simplification):**
>    - Thay thế các bảng số liệu văn bản dài bằng các thanh tín hiệu màu và tín hiệu âm thanh định vị.
>    - Nhóm các tùy chọn nâng cấp thành các khối 3 đơn vị (*Chunks of 3*) theo mô hình của Herbert Simon thay vì trải dài hàng chục lựa chọn cùng lúc.
> 3. **Tự động hóa hành vi cấp thấp (Delegation / Automation):** Cung cấp cơ chế AI ủy thác (ví dụ: bổ nhiệm thống đốc tự quản lý hậu cần kinh tế), cho phép người chơi tập trung toàn bộ Chú ý Phản xạ vào việc lái tàu nếu họ thích phong cách hành động.

---

## 🔗 Liên kết liên quan

- **MOC:** [[10-Game-Design/03-Player-Psychology-Behavior/{index}|03 · Player Psychology & Behavior]]
- **Cơ chế liên quan trong Game Design:**
  - [[10-Game-Design/01-Systems-Thinking-Economy/interconnected-production-chains|Interconnected Production Chains]]
  - [[10-Game-Design/02-Game-Feel-Kinesthetics/real-time-interactivity-loop|Real-Time Interactivity Loop]]
  - [[10-Game-Design/02-Game-Feel-Kinesthetics/sensory-polish-and-juice|Sensory Polish & Juice]]
  - [[10-Game-Design/03-Player-Psychology-Behavior/flow-channel-and-anxiety-boredom-balance|Flow Channel & Anxiety-Boredom Balance]]
  - [[10-Game-Design/05-Level-Design-Spatial-Aesthetics/interest-curves-and-scene-pacing|Interest Curves & Scene Pacing]]
- **Cầu nối Đa ngành:**
  - [[20-Psychology-Cognitive-Science/cognitive-load-and-attentional-budget|Cognitive Load & Attentional Budget]]
  - [[60-Physics-Ergonomics-HCI/human-information-processing-thresholds|Human Information Processing Thresholds]]
  - `[[HCI - Norman's Gulf of Execution and Evaluation]]`
- **Case study phân tích:**
  - [[70-Field-Notes-Reviews/case-study-super-mario-64|Case Study: Super Mario 64 (Natural Mapping)]]
  - `[[Case Study - Doom Eternal (Cognitive Management in High-Speed Action)]]`
