---
title: "Evolution of Metroidvania"
aliases:
  - Metroidvania
  - Thể loại Metroidvania
  - Ability-Gated Progression
  - Metroid-like
type: concept
section: 30-History-and-Lineages
pillar: "07"
status: landmark
reviewed: false
tags:
  - game-design
  - genre-evolution
  - level-design
  - spatial-design
sources:
  - "Game Maker's Toolkit"
  - "Design Doc"
  - "Mild Conviction"
  - "Game Feel (Swink)"
created: 2026-12-03
updated: 2026-12-27
---

# Evolution of Metroidvania

↑ [[30-History-and-Lineages/Genre-Lineages/{index}|02 · Genre Lineages]]

> [!abstract] Tóm tắt cốt lõi
> **Metroidvania** là thể loại game hành động – phiêu lưu phi tuyến tính (hợp lưu giữa *Metroid* và *Castlevania: Symphony of the Night*) đặc trưng bởi một thế giới rộng lớn, liên kết chặt chẽ (*interconnected map*), nơi lộ trình di chuyển bị phong tỏa bởi các chướng ngại vật đòi hỏi [[#📖 Chú thích thuật ngữ (Glossary)|🔑 **kỹ năng hoặc công cụ nâng cấp đặc thù (Ability-Gating)**]]. Khác với việc nhặt chìa khóa thông thường, chìa khóa trong Metroidvania chính là sự mở rộng trực tiếp vào bộ cơ chế động học (*kinesthetic moveset*) của nhân vật, biến việc quay lại khu vực cũ ([[#📖 Chú thích thuật ngữ (Glossary)|↩️ **Backtracking**]]) thành hành trình tái khám phá giàu giá trị.

---
## 💡 Tình huống áp dụng (Ví dụ mở đầu)

> [!example] Bài toán đặt ra
> Một nhà làm game thiết kế một game theo phong cách phiêu lưu. Để kéo dài thời lượng, game yêu cầu người chơi đi từ Làng A sang Hầm ngục B ở cuối bản đồ để lấy một chiếc "Chìa khóa", sau đó bắt player ==chạy ngược lại== toàn bộ quãng đường dài 15 phút về lại Làng A để mở một cánh cửa gỗ.
>
> Trong buổi chơi thử, người chơi vô cùng bực bội, gọi trải nghiệm này là *"nhiệm vụ chạy vặt tẻ nhạt (tedious fetch quest)"* và muốn bỏ game. Nhà thiết kế tự hỏi: *Làm thế nào để cơ chế quay lui (Backtracking) vốn dĩ bị ghét bỏ lại có thể trở thành linh hồn gây nghiện của dòng game Metroidvania?*

---
## Cơ chế / Nguyên lý
### 1. [[#📖 Chú thích thuật ngữ (Glossary)|🔑 Ability-Gating]]: Chìa khóa hóa thân vào Động lực học
* **Khóa và Chìa hữu cơ (Organic Lock and Key):** Trong các game phiêu lưu truyền thống, chìa khóa chỉ là một vật phẩm trừu tượng trong túi đồ (nhặt chìa A mở cửa A rồi biến mất). Trong Metroidvania, "chìa khóa" là một năng lực vận động mới: *Nhảy 2 lần (Double Jump), Bám tường (Wall Jump), Đu dây (Grapple Beam), hoặc Hóa cầu (Morph Ball)*.
* **Mở rộng Không gian Hành động:** Nhận được năng lực mới không chỉ mở ra cánh cửa trước mặt, mà lập tức tái định hình toàn bộ không gian di chuyển trên bản đồ:
  * Một vách đá cao trước đây là "bức tường chết" nay trở thành con đường cao tốc.
  * Vùng chất lỏng độc hại trở thành hồ nước bơi lội an toàn.
  * Các loại kẻ thù cũ vốn khó chịu nay bị tiêu diệt nhanh chóng nhờ đòn đánh mới.
### 2. Gieo mầm Tò mò (Planting the Seed)
* Theo phân tích của *Design Doc*, thiết kế Metroidvania kinh điển luôn bắt người chơi nhìn thấy vật cản **trước khi** họ có lời giải:
  1. Người chơi chạm trán một vết nứt kỳ lạ trên tường hoặc một gờ đá quá tầm với.
  2. Game gieo vào tâm trí người chơi một câu hỏi chưa có lời đáp: *"Đằng sau bức tường đó là gì? Cái gì có thể phá vỡ nó?"*
  3. Nhiều giờ sau, khi đánh bại một con trùm và nhận được *Bom*, khoảnh khắc "Aha!" bùng nổ: Người chơi lập tức nhớ lại vết nứt ở đầu game và tự nguyện quay trở lại.
### 3. Thiết kế Bản đồ Liên hoàn & [[#📖 Chú thích thuật ngữ (Glossary)|🚪 Van Một Chiều]] (Interconnected Topology)
* **Bản đồ Tổ ong (Interconnected Dungeon):** Toàn bộ thế giới là một hầm ngục thống nhất không màn hình tải.
* [[#📖 Chú thích thuật ngữ (Glossary)|🚪 **Van Một Chiều (One-way Valves):**]] Sử dụng các gờ đá rơi xuống không thể nhảy ngược lại để dồn người chơi vào khu vực thử thách mới, ngăn chặn việc quay đầu quá sớm làm loãng nhịp độ.
* **Đường tắt hồi hương (Shortcuts):** Khi vượt qua một chuỗi thử thách khó khăn và lấy được nâng cấp, game luôn mở ra một cửa tắt (thang máy, tường phá hủy) dẫn thẳng về trạm nghỉ hoặc khu vực trung tâm (*Hub*), triệt tiêu hoàn toàn sự mệt mỏi của việc lặp lại màn chơi.

---

## Trực quan hóa

```mermaid
flowchart TD
    subgraph ExplorationPhase ["1. Giai đoạn Khám phá"]
        StartNode["Khu vực A (Hub ban đầu)"] --> EncounterGate["Gặp Rào cản X (Khóa: Cần Nhảy Cao)"]
        EncounterGate -- "Bị chặn đường" --> PlantSeed["Gieo thắc mắc vào tâm trí (Cognitive Seed)"]
        PlantSeed --> DivertRoute["Chuyển hướng sang Khu vực B"]
    end

    subgraph AcquisitionPhase ["2. Giai đoạn Thu thập"]
        DivertRoute --> BossFight["Hạ Boss Khu vực B"]
        BossFight --> UnlockAbility["Nhận Kỹ năng mới: High Jump"]
    end

    subgraph ResolutionPhase ["3. Giai đoạn Giải phóng (Backtracking)"]
        UnlockAbility -- "Tự nguyện quay lại (Organic Backtracking)" --> EncounterGate
        EncounterGate -- "Sử dụng High Jump" --> ShatterGate["Vượt qua Rào cản X"]
        ShatterGate --> SecretZone["Mở khóa Khu vực C + Đường tắt về Hub"]
    end
```

---

## Ứng dụng & Ví dụ thực tế

* **Super Metroid & Metroid Dread (Chuẩn mực [[#📖 Chú thích thuật ngữ (Glossary)|🔑 Ability-Gating]]):** Lộ trình được định hướng bằng nhiệt độ môi trường, cổng từ tính và các khối gạch cần tia Plasma. *Metroid Dread* xuất sắc ở chỗ tinh tế cô lập người chơi vào các phân vùng vừa đủ lớn để khám phá, nhưng khéo léo dùng cửa dịch chuyển đưa họ về sát điểm rẽ tiếp theo mà không cần bản đồ chỉ dẫn thô thiển.
* **Hollow Knight (Biến đổi Thế giới khi [[#📖 Chú thích thuật ngữ (Glossary)|↩️ Backtrack]]):** Khu vực *Forgotten Crossroads* là tuyến đường trung tâm người chơi liên tục phải đi qua. Ở nửa sau game, khu vực này bị nhiễm khuẩn (*The Infected Crossroads*): các lối đi cũ bị chặn bằng kén dịch, quái vật đột biến hung hãn hơn và nổ tung khi chết, khiến việc quay lại một không gian cũ mang lại cảm giác sinh tồn căng thẳng hoàn toàn mới.
* **Tunic & Outer Wilds ([[#📖 Chú thích thuật ngữ (Glossary)|🧠 "Metroidbrainia"]]):** Một biến thể độc đáo được Mark Brown (GMTK) định nghĩa: Rào cản không bị khóa bằng vật phẩm in-game, mà bị khóa bởi **sự hiểu biết của chính người chơi (Knowledge-gated)**. Cánh cửa khổng lồ trên đỉnh núi trong *Tunic* luôn ở đó từ phút đầu tiên, bạn chỉ mở được nó khi học được ngôn ngữ và quy luật vũ trụ từ cuốn sách hướng dẫn.

---

## 📖 Chú thích thuật ngữ (Glossary)

> [!info] Giải thích nhanh cho người mới đọc
> Bảng đối chiếu đồng bộ icon và định nghĩa cho toàn bộ thuật ngữ dùng trong bài:

| Icon | Thuật ngữ | Giải thích nhanh |
| :---: | :--- | :--- |
| 🔑 | **Ability-Gating (Khóa bằng năng lực)** | Kỹ thuật thiết kế chặn đường đi bằng địa hình hoặc chướng ngại vật mà chỉ có thể vượt qua khi người chơi nhận được năng lực di chuyển/chiến đấu tương ứng. |
| ↩️ | **Backtracking (Quay lui)** | Hành vi người chơi phải di chuyển ngược lại qua những khu vực bản đồ đã từng đi qua trước đó. |
| 🚪 | **One-way Valve (Van một chiều)** | Cấu trúc hình học màn chơi (như vực sâu tụt dốc, cửa sập) cho phép người chơi đi qua một chiều nhưng không thể leo ngược lại cho đến khi tìm được đường tắt. |
| 🧠 | **Metroidbrainia** | Thuật ngữ do cộng đồng và GMTK đặt cho các game cấu trúc Metroidvania nhưng "chìa khóa" được lưu trong não bộ người chơi dưới dạng tri thức thay vì vật phẩm trong game. |

---

## 🛠️ Xử lý tình huống

> [!success] Giải quyết bài toán mở đầu
> Để cứu vãn nhiệm vụ chạy bộ tẻ nhạt từ Làng A sang Hầm ngục B:
>
> 1. **Thay thế Chìa khóa bằng Cơ chế Vận động (Kinesthetic Key):** Thay "Chìa khóa Đồng" bằng bảo vật *Giày Lướt Gió (Air Dash)*.
> 2. **Tái thiết kế chướng ngại vật:** Cánh cửa gỗ ở Làng A được thay bằng một hẻm núi gió xoáy rộng lớn mà bình thường nhảy qua sẽ rơi xuống vực chết. Người chơi từng nhìn thấy hẻm núi này và biết mình không thể qua được.
> 3. **Tối ưu hóa đường về bằng Năng lực mới:** Khi có *Air Dash*, đoạn đường 15 phút quay về làng được rút ngắn còn 4 phút vì người chơi có thể liên tục lướt qua các bãi chông, nhảy vượt qua các con sông và trừng phạt lũ quái vật từng bắt nạt họ ở đầu game. Hành trình quay lại biến thành một màn trình diễn phô diễn sức mạnh mới.

---

## Nguồn & Tọa độ GMTK

| Video | Dùng cho | Tọa độ |
| :--- | :--- | :--- |
| *What Makes a Game Feel Mysterious?* | Khóa bằng kiến thức, tường phá một chiều và bí mật cộng đồng trong *Animal Well* | [[20-Sources/Video-Essays-and-Talks/game-makers-toolkit-video-series\|GMTK]] · [`3:59`](https://www.youtube.com/watch?v=ilnq1ZNmhoM&t=239s) [`15:20`](https://www.youtube.com/watch?v=ilnq1ZNmhoM&t=920s) [`19:45`](https://www.youtube.com/watch?v=ilnq1ZNmhoM&t=1185s) |
| *The History of Every Video Game Genre* | *Metroid* tách khỏi game đi cảnh; tên *Metroidvania* ban đầu chỉ để phân biệt các bản *Castlevania* kiểu mới với bản cũ | [[20-Sources/Video-Essays-and-Talks/game-makers-toolkit-video-series\|GMTK]] · [`32:23`](https://www.youtube.com/watch?v=Dbgdi7BzMR0&t=1943s) [`34:08`](https://www.youtube.com/watch?v=Dbgdi7BzMR0&t=2048s) |

---

## 🔗 Liên kết liên quan

- **MOC:** [[30-History-and-Lineages/Genre-Lineages/{index}|02 · Genre Lineages]]
- **Cơ chế liên quan trong Game Design:**
  - [[10-Atoms/11-Game-Concepts/05-Level-Spatial/spatial-metrics-and-avatar-kinetics|Spatial Metrics & Avatar Kinetics]]
  - [[10-Atoms/11-Game-Concepts/05-Level-Spatial/puzzle-design-and-lock-key-logic|Puzzle Design & Lock-Key Logic]]
  - [[10-Atoms/11-Game-Concepts/03-Player-Psychology/mystery-and-curiosity-gaps|Mystery & Curiosity Gaps]]
  - [[10-Atoms/11-Game-Concepts/02-Game-Feel/adsr-response-envelopes|ADSR Response Envelopes]]
  - [[10-Atoms/11-Game-Concepts/03-Player-Psychology/flow-channel-and-anxiety-boredom-balance|Flow Channel Dynamics]]
- **Cầu nối Đa ngành:**
  - `[[Architecture - Christopher Alexander's Spatial Patterns]]`
  - [[10-Atoms/13-Foundational-Sciences/Physics-HCI/input-transposition-and-control-mapping|Input Transposition & Control Mapping]]
- **Case study phân tích:**
  - [[40-Case-Studies-and-Analysis/Game-Case-Studies/case-study-hollow-knight|Case Study: Hollow Knight (The Mastery of Interconnected Space)]]
