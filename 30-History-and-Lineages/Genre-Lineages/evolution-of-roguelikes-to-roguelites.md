---
title: "Evolution of Roguelikes to Roguelites"
aliases:
  - Roguelike & Roguelites
  - Thể loại Roguelike và Roguelite
  - Roguelike vs Roguelite
  - Procedural Permadeath Loops
type: concept
section: 30-History-and-Lineages
pillar: "07"
status: landmark
reviewed: false
tags:
  - game-design
  - genre-evolution
  - systems-thinking
  - game-economy
sources:
  - "Game Maker's Toolkit"
  - "Advanced Game Design (Sellers)"
  - "Adam Millard - The Architect of Games"
  - "Mild Conviction"
created: 2026-12-03
updated: 2026-12-27
---
# Evolution of Roguelikes to Roguelites
↑ [[30-History-and-Lineages/Genre-Lineages/{index}|02 · Genre Lineages]]

> [!abstract] Tóm tắt cốt lõi
> Khởi nguồn từ tựa game *Rogue* (1980), thể loại này vận hành dựa trên hai cột trụ không thể tách rời: [[#📖 Chú thích thuật ngữ (Glossary)|🎲 **Bản đồ tạo ngẫu nhiên theo thủ tục (Procedural Generation)**]] và [[#📖 Chú thích thuật ngữ (Glossary)|💀 **Cái chết vĩnh viễn (Permadeath)**]]. Điểm khác biệt sống còn nằm ở cấu trúc tiến trình: **Roguelike thuần túy** đòi hỏi người chơi làm chủ cơ chế và tích lũy tri thức nội tại (*Knowledge-based mastery*) với độ khó phẳng; trong khi **Roguelite** tích hợp hệ thống [[#📖 Chú thích thuật ngữ (Glossary)|📈 **tiến trình vĩnh viễn (Persistent Meta-progression)**]], biến đổi thời gian cày cuốc thành chỉ số để kéo độ khó của game giảm dần theo từng lượt chơi.
---
## 💡Tình huống áp dụng (Ví dụ mở đầu)

>[!example] Bài toán đặt ra
>Một studio độc lập phát triển một game hành động chặt chém. Sau mỗi lần chết, nhân vật bị xóa sạch đồ và bắt đầu lại từ đầu. Sau một tuần playtest, dev nhận thấy tỷ lệ người chơi từ bỏ game (*drop rate*) lên tới 80% ngay ở giờ chơi thứ hai. Người chơi than phiền: *"Mỗi lần chết cảm giác như vừa bị cướp mất 40 phút cuộc đời mà chẳng đọng lại được gì, quá bất công và vô nghĩa"*.
>
>Nhóm thiết kế tranh cãi kịch liệt: Nên giữ nguyên sự trừng phạt nghiệt ngã của Roguelike truyền thống để tôn vinh kỹ năng thuần túy, hay thêm cơ chế nâng cấp chỉ số vĩnh viễn (*Meta-progression*) của Roguelite? Và làm thế nào để việc nâng cấp chỉ số không biến game thành một cái máy cày cuốc vô hồn?

---
## Cơ chế / Nguyên lý

### 1. Nguồn gốc & Bản sắc "Berlin Interpretation" (1980 – 2008)
* Xuất phát từ *Rogue* (1980) khi hai nhà thiết kế Michael Toy và Glenn Wichman muốn tạo ra một hầm ngục mà chính tác giả chơi cũng bị bất ngờ.
* Năm 2008, Hội nghị Quốc tế về Roguelike tại Berlin đã chuẩn hóa các tiêu chí của một Roguelike cổ điển:
  * [[#📖 Chú thích thuật ngữ (Glossary)|🎲 Tạo màn theo thuật toán ngẫu nhiên (*Procedural generation*)]].
  * [[#📖 Chú thích thuật ngữ (Glossary)|💀 Cái chết vĩnh viễn, không điểm lưu game (*Permadeath*)]].
  * Di chuyển theo ô lưới (*Grid-based*) và hành động theo lượt (*Turn-based*).
  * Quản lý tài nguyên sinh tồn ngặt nghèo (đói khát, máu, trang bị hỏng).

### 2. Sự Tiến hóa: Vụ nổ Spelunky & Sự trỗi dậy của Roguelite
* Năm 2008, Derek Yu tạo ra *Spelunky*: tác phẩm mang tính cách mạng khi ghép nối cấu trúc [[#📖 Chú thích thuật ngữ (Glossary)|💀 Permadeath]] + [[#📖 Chú thích thuật ngữ (Glossary)|🎲 Procedural Generation]] của *Hack/Rogue* vào thể loại đi cảnh hành động thời gian thực (*Platformer*) của *Super Mario Bros*.
* Từ hạt giống *Spelunky*, thể loại này bùng nổ sang mọi phân nhánh: *The Binding of Isaac* (Shooter), *FTL* (Không gian), *Slay the Spire* (Deckbuilder).
* **Roguelike vs. Roguelite:**
  * **Roguelike thuần túy:** Mỗi lượt chơi (*run*) đều bắt đầu từ con số không tròn trĩnh. Tiến trình duy nhất được lưu giữ nằm trong **não bộ người chơi** (thuộc lòng hành vi quái, hiểu sâu hiệp đồng trang bị).
  * **Roguelite:** Cung cấp "lưới an toàn" qua [[#📖 Chú thích thuật ngữ (Glossary)|📈 Meta-progression]]. Tiền vàng nhặt được sau mỗi run thất bại được dùng để mua vĩnh viễn: tăng lượng máu khởi đầu, sát thương cơ bản hoặc mở khóa kỹ năng nội tại.

### 3. Vấn đề Nghịch lý Độ khó của Roguelite (Reverse Difficulty Curve)
Theo phân tích của Mark Brown (GMTK) và Adam Millard:
* Game thông thường có độ khó tăng dần tỉ lệ thuận với kỹ năng người chơi.
* Ngược lại, Roguelite có **Đường cong Độ khó Đảo ngược (Reverse Difficulty Curve)**: Game khó nhất và gây ức chế nhất ở phút đầu tiên (khi nhân vật yếu đuối nhất), và càng chơi lâu game càng trở nên dễ dãi do chỉ số [[#📖 Chú thích thuật ngữ (Glossary)|📈 *meta-progression*]] gánh bớt kỹ năng.
* Nếu lạm dụng, người chơi sẽ không thèm học hỏi cơ chế mà chỉ chăm chăm cày tiền để nâng chỉ số *brute-force* vượt qua màn.

### 4. Giải pháp Thiết kế: Tiến trình Ngang (Horizontal Meta-progression)
Để giảm bớt sự cay đắng khi chết mà không phá hủy tính thử thách của kỹ năng, các nhà thiết kế hiện đại sử dụng các thủ pháp:
* **Mở khóa Biến số thay vì Sức mạnh (Enter the Gungeon):** Tiền tệ kiếm được không dùng để tăng máu hay sát thương gốc, mà dùng để mở khóa các loại súng mới vào danh mục rơi đồ ngẫu nhiên. Súng mới mang lại cách chơi lạ, không biến game thành sàn đấu dễ dãi.
* **Thanh lọc Tiền tệ nghiêm ngặt (Rogue Legacy):** Người lái đò Charon thu sạch toàn bộ số tiền vàng còn thừa trước khi người chơi bước vào lượt chơi mới. Bạn buộc phải sống đủ lâu trong 1 run để gom đủ tiền mua nâng cấp lớn, ngăn chặn việc chết liên tục để tích cóp tiền lẻ.
* **Kể chuyện Thẩm thấu theo Lượt chết (Hades):** Thất bại được gắn chặt vào tự sự. Mỗi lần Zagreus ngoi lên từ bể máu là một cơ hội để đối thoại với các vị thần, biến cái chết từ sự trừng phạt thành một phần thưởng thưởng thức cốt truyện.

### 5. Độ khó tự chọn gắn Rủi ro – Phần thưởng (Hades & BlazBlue Entropy Effect)
Kế thừa triết lý *Fiend's Cauldron* của Masahiro Sakurai (xem [[10-Atoms/11-Game-Concepts/06-Balancing-Math/dynamic-difficulty-adjustment-mechanisms|Dynamic Difficulty Adjustment Mechanisms]]), các tựa Roguelite hiện đại trao cho người chơi quyền tự thiết lập độ khó để kéo dài thử thách ở giai đoạn cuối game:

* **Hades (*Pact of Punishment* — ==🔴 Heat==):** Để có cơ hội lấy được phần thưởng có ý nghĩa (*Diamond / Titan Blood*), người chơi buộc phải tăng **Heat**, lao vào những trận chiến cam go hơn lần chơi trước đó để kiếm nguyên liệu nâng cấp vũ khí và duy trì sự tiến triển. Hệ thống này cải tiến hơn *Fiend's Cauldron* ở chỗ người chơi có thể tự chọn từng điều kiện độ khó cụ thể, từ đó phần nào chủ động điều chỉnh được độ khó của mỗi lượt chơi (*session*).

<div class="html-viz" style="margin:10px 0 16px;padding:10px;background:var(--panel-2,rgb(18,20,26));border:1px solid var(--line,rgba(255,255,255,0.14));border-radius:4px;">
  <img src="99-Files/Images/Pasted%20image%2020261213173955.png" alt="Hades – Pact of Punishment (Heat)" loading="lazy" style="width:100%;max-width:760px;height:auto;display:block;margin:0 auto;border-radius:2px;">
  <div style="font-size:11.5px;color:var(--muted,rgb(156,163,175));text-align:center;margin-top:6px;">Hades — Pact of Punishment: chủ động chọn từng điều kiện tăng Heat để đổi lấy Diamond / Titan Blood</div>
</div>

* **BlazBlue Entropy Effect (Hệ thống *Entropy*):** Khác với *Hades*, BBEE dùng hệ thống **Entropy**. Càng nâng nhiều Entropy thì thử thách và phần thưởng càng lớn, tuy nhiên máu và sát thương của quái cũng tăng tỉ lệ thuận tương ứng. Vì vậy, người chơi buộc phải cân nhắc kỹ và cam kết với mức độ khó mà chính mình đã đặt ra.

<div class="html-viz" style="margin:10px 0 16px;padding:10px;background:var(--panel-2,rgb(18,20,26));border:1px solid var(--line,rgba(255,255,255,0.14));border-radius:4px;">
  <div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;">
    <img src="99-Files/Images/205F0C~1.jpg" alt="BlazBlue Entropy Effect – Entropy 1" loading="lazy" style="width:100%;height:auto;display:block;border-radius:2px;">
    <img src="99-Files/Images/202612~4.jpg" alt="BlazBlue Entropy Effect – Entropy 2" loading="lazy" style="width:100%;height:auto;display:block;border-radius:2px;">
  </div>
  <div style="font-size:11.5px;color:var(--muted,rgb(156,163,175));text-align:center;margin-top:6px;">BlazBlue Entropy Effect — Hệ thống Entropy buộc người chơi tự cam kết mức độ khó tương ứng với scale máu &amp; sát thương quái</div>
</div>

---

## Trực quan hóa

```mermaid
graph TD
    subgraph PureRoguelike ["VÒNG LẶP ROGUELIKE (Kỹ năng Thuần túy)"]
        direction TB
        RunStart1["Bắt đầu Run (Chỉ số Cơ bản = 0)"] --> Action1["Chiến đấu & Quản lý Tài nguyên"]
        Action1 --> Death1{"Cái chết (Permadeath)"}
        Death1 -- "Reset về 0 hoàn toàn" --> RunStart1
        Death1 -. "DỮ LIỆU DUY NHẤT LƯU GIỮ" .-> Mental["Tri thức & Kỹ năng trong Não người chơi"]
        Mental -. "Giúp sống sót lâu hơn" .-> Action1
    end

    subgraph Roguelite ["VÒNG LẶP ROGUELITE (Tiến trình Kép)"]
        direction TB
        RunStart2["Bắt đầu Run"] --> Action2["Khai thác Tài nguyên in-run"]
        Action2 --> Death2{"Cái chết (Permadeath)"}
        Death2 --> Hub["Trở về Hub an toàn"]
        Hub --> MetaEconomy["Tiêu thụ Meta-currency:<br/>- Mở khóa Talent Tree vĩnh viễn<br/>- Nâng Máu/Sát thương gốc<br/>- Mở khóa Vũ khí mới vào Loot Table"]
        MetaEconomy --> RunStart2
    end
```

---

## Ứng dụng & Ví dụ thực tế

* **Spelunky 1 & 2 (Đỉnh cao Roguelike):** Không có bất kỳ nâng cấp chỉ số nào giữa các lần chơi. Người chơi vượt qua Mines, Jungle, Ice Caves hoàn toàn nhờ sự cẩn trọng, hiểu biết về bẫy và khả năng ứng biến vật lý.
* **Dead Cells & Rogue Legacy (Roguelite Mẫu mực):** Cơ chế tế bào (*Cells*) trong *Dead Cells* buộc người chơi phải sống sót qua từng khu vực mới có thể nạp điểm nâng cấp bình máu hoặc tỉ lệ rớt đồ xịn.
* **Slay the Spire (Deckbuilder Roguelike):** Tận dụng [[#📖 Chú thích thuật ngữ (Glossary)|🎯 tính ngẫu nhiên đầu vào (*Input Randomness*)]]: game đưa ra bài ngẫu nhiên và hiển thị rõ ràng ý định tấn công của quái vật (*telegraphed intent*). Người chơi đóng vai trò là nhà chiến thuật giải bài toán rủi ro.
* **Darkest Dungeon ([[#📖 Chú thích thuật ngữ (Glossary)|💀 Permadeath]] cấp Tổ đội):** Nhân vật có thể phát điên vì căng thẳng (*Stress*) hoặc chết vĩnh viễn, nhưng căn cứ Hamlet và các bản nâng cấp công trình vẫn trường tồn, cân bằng giữa mất mát cá nhân và sự phát triển của cả chiến dịch.
* **BlazBlue Entropy Effect (Evotype Inheritance & Fighting-Game Roguelite):** Tách biệt rõ *Potential* (mở rộng moveset đối kháng) và *Tactics* (hiệp đồng nguyên tố), đồng thời biến kết quả mỗi run thành một *Evotype* có thể lắp ghép cho nhân vật khác ở run sau kết hợp hệ thống *Entropy* tự điều chỉnh độ khó — giải quyết hiệu quả nghịch lý đường cong độ khó đảo ngược.

---

## 📖 Chú thích thuật ngữ (Glossary)

> [!info] Giải thích nhanh cho người mới đọc
> Bảng đối chiếu đồng bộ icon và định nghĩa cho toàn bộ thuật ngữ dùng trong bài:

| Icon | Thuật ngữ | Giải thích nhanh |
| :---: | :--- | :--- |
| 💀 | **Permadeath (Cái chết vĩnh viễn)** | Cơ chế khi nhân vật cạn máu, toàn bộ tiến trình của lượt chơi đó kết thúc và người chơi phải bắt đầu lại từ vạch xuất phát. |
| 🎲 | **Procedural Generation (Tạo theo thủ tục)** | Việc sử dụng các thuật toán máy tính để tự động sinh ra màn chơi, bố cục phòng ốc, vị trí kẻ thù và vật phẩm một cách ngẫu nhiên có kiểm soát. |
| 📈 | **Meta-progression (Tiến trình siêu cấu trúc)** | Hệ thống tích lũy điểm số, tài nguyên hoặc mở khóa tồn tại xuyên suốt qua các cái chết và áp dụng vĩnh viễn cho các lượt chơi sau. |
| 🎯 | **Input vs. Output Randomness** | Tính ngẫu nhiên đầu vào (ngẫu nhiên xảy ra trước khi người chơi ra quyết định, như rút bài hay tạo địa hình) và tính ngẫu nhiên đầu ra (người chơi ra quyết định rồi xúc xắc mới lăn, như tỉ lệ bắn trúng % trong *XCOM*). |

---

## 🛠️ Xử lý tình huống

> [!success] Giải quyết bài toán mở đầu
> Để khắc phục tỷ lệ bỏ game 80% mà không biến trò chơi thành một cái máy cày cuốc mất chất:
>
> 1. **Áp dụng Tiến trình Ngang (Horizontal Unlocks):** Cho phép người chơi giữ lại một loại cổ vật sau khi chết để mở khóa các lớp nhân vật mới hoặc các phong cách combo mới ở Hub, tạo sự tò mò muốn thử nghiệm lượt chơi kế tiếp.
> 2. **Bảo tồn Tri thức Người chơi (Shortcuts qua Nhiệm vụ):** Học tập cơ chế *Tunnel Man* của *Spelunky*: cho phép mở khóa các đường hầm đi tắt thẳng đến màn sâu hơn nếu người chơi hoàn thành các thử thách đặc biệt trong một lần chơi, biến việc chơi lại thành thử thách tay nghề.
> 3. **Phần thưởng Tự sự Vi mô:** Mỗi khi chết và hồi sinh ở phòng số 1, kích hoạt một đoạn hội thoại mới hoặc mở một căn phòng ký ức giải thích nguyên nhân thế giới bị sụp đổ, biến cái chết thành một nhịp nghỉ tiêu hóa thông tin.

---

## Nguồn & Tọa độ GMTK

| Video | Dùng cho | Tọa độ |
| :--- | :--- | :--- |
| *Roguelikes, Persistency, and Progression* | Like và lite, đường cong khó ngược, mở khóa theo chiều ngang, Charon của *Rogue Legacy* | [[20-Sources/Video-Essays-and-Talks/game-makers-toolkit-video-series\|GMTK]] · [`0:56`](https://www.youtube.com/watch?v=G9FB5R4wVno&t=56s) [`2:16`](https://www.youtube.com/watch?v=G9FB5R4wVno&t=136s) [`3:22`](https://www.youtube.com/watch?v=G9FB5R4wVno&t=202s) [`4:23`](https://www.youtube.com/watch?v=G9FB5R4wVno&t=263s) [`7:22`](https://www.youtube.com/watch?v=G9FB5R4wVno&t=442s) [`9:12`](https://www.youtube.com/watch?v=G9FB5R4wVno&t=552s) |
| *The History of Every Video Game Genre* | *Rogue* sinh bản đồ để chính tác giả cũng bất ngờ; *Spelunky* đưa luật roguelike sang thể loại khác; năm 2025 thể loại đồng hạng nhất trong bộ dữ liệu | [[20-Sources/Video-Essays-and-Talks/game-makers-toolkit-video-series\|GMTK]] · [`2:01:32`](https://www.youtube.com/watch?v=Dbgdi7BzMR0&t=7292s) [`2:03:02`](https://www.youtube.com/watch?v=Dbgdi7BzMR0&t=7382s) [`2:05:11`](https://www.youtube.com/watch?v=Dbgdi7BzMR0&t=7511s) |
| *The Two Types of Random in Game Design* | Ngẫu nhiên đầu vào và đầu ra | [[20-Sources/Video-Essays-and-Talks/game-makers-toolkit-video-series\|GMTK]] · [`6:06`](https://www.youtube.com/watch?v=dwI5b-wRLic&t=366s) [`8:20`](https://www.youtube.com/watch?v=dwI5b-wRLic&t=500s) |

- **Điểm va chạm (Tension):** năm 2019 GMTK tách rõ like và lite. Năm 2026 chính kênh này nói không còn chắc hai chữ khác nhau ở đâu, vì cửa hàng gắn cả hai nhãn cho cùng một game. [`2:03:02`](https://www.youtube.com/watch?v=Dbgdi7BzMR0&t=7382s) Vault giữ cách tách theo **có hay không nâng cấp vĩnh viễn**, vì nó hữu ích khi thiết kế.

---

## 🔗 Liên kết liên quan

- **MOC:** [[30-History-and-Lineages/Genre-Lineages/{index}|02 · Genre Lineages]]
- **Cơ chế liên quan trong Game Design:**
  - [[10-Atoms/11-Game-Concepts/01-Systems-Economy/system-dynamics-and-parts|System Dynamics & Parts]]
  - [[10-Atoms/11-Game-Concepts/01-Systems-Economy/positive-and-negative-feedback-loops|Feedback Loops]]
  - [[10-Atoms/11-Game-Concepts/03-Player-Psychology/loss-aversion-and-endowment-effect|Loss Aversion & Endowment Effect]]
  - [[10-Atoms/11-Game-Concepts/06-Balancing-Math/triangularity-and-meaningful-risk|Triangularity & Meaningful Risk]]
  - [[10-Atoms/11-Game-Concepts/06-Balancing-Math/input-vs-output-randomness|Input vs. Output Randomness]]
  - [[10-Atoms/11-Game-Concepts/06-Balancing-Math/failure-spectrum-and-consequence|Failure Spectrum & Consequence]]
- **Cầu nối Đa ngành:**
  - [[10-Atoms/11-Game-Concepts/01-Systems-Economy/state-space-and-emergence|Complex Adaptive Systems & Emergence]]
  - `[[Mathematics - Stochastic Systems & Markov Chains]]`
  - [[10-Atoms/11-Game-Concepts/03-Player-Psychology/operant-conditioning-and-reward-schedules|Operant Conditioning]]
- **Case study phân tích:**
  - [[40-Case-Studies-and-Analysis/Game-Case-Studies/case-study-blazblue-entropy-effect|Case Study: BlazBlue Entropy Effect (Evotype Inheritance & Fighting-Game Roguelite)]]
  - `[[Case Study - Spelunky (The Geometry of Pure Mastery)]]`
  - `[[Case Study - Hades (Narrative Subsidy in Meta-progression)]]`
