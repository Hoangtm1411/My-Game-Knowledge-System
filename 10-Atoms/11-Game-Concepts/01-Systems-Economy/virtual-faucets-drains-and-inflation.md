---
title: "Virtual Faucets, Drains & Inflation"
aliases:
  - Resource Faucets, Drains & Inflation
  - Virtual Faucets, Drains and Inflation
  - Vòi cấp, Ống thoát và Lạm phát ảo
  - Faucet and Drain Economy
  - Game Inflation
  - Currency Sinks
type: concept
section: 10-Atoms
pillar: "01"
status: landmark
reviewed: false
tags:
  - game-design
  - systems-thinking
  - game-economy
  - inflation
  - balancing
cover: ""
sources:
  - "Advanced Game Design (Sellers)"
  - "Game Maker's Toolkit"
  - "The Art of Game Design (Schell, 3rd ed)"
  - "GDC"
  - "Design Doc"
  - "Làm game Hiện đại"
  - "Game Maker's Toolkit – How Video Game Economies are Designed (YouTube, 2022)"
created: 2026-11-29
updated: 2026-12-27
---
# Virtual Faucets, Drains & Inflation
↑ [[10-Atoms/11-Game-Concepts/01-Systems-Economy/{index}|01 · Systems Thinking & Economy]]
> [!abstract] Tóm tắt cốt lõi
> Trong các nền kinh tế ảo, tài nguyên được bơm vào từ [[#📖 Chú thích thuật ngữ (Glossary)|🚰 **Vòi cấp (Faucets / Sources / Taps)**]], lưu trữ trong **Kho chứa (Stocks)** và bị triệt tiêu qua [[#📖 Chú thích thuật ngữ (Glossary)|🕳️ **Ống thoát (Drains / Sinks)**]]. **Lạm phát (Inflation)** xảy ra khi tốc độ bơm tài nguyên từ vòi cấp vượt xa khả năng tiêu thụ của ống thoát (*"more faucets than drains"*), khiến lượng cung dư thừa và làm sụp đổ giá trị nội sinh của tiền tệ đối với người chơi. Tuy nhiên, nếu triệt tiêu vòi cấp quá mức để chống lạm phát, nền kinh tế sẽ rơi vào [[#📖 Chú thích thuật ngữ (Glossary)|🧊 **Trì trệ (Economic Stagnation)**]] và tâm lý tích trữ.

---
## 💡 Tình huống áp dụng (Ví dụ mở đầu)
> [!example] Bài toán đặt ra
> Một tựa game nhập vai trực tuyến (MMORPG) ra mắt được 6 tháng. Để người chơi mới lẫn người chơi cũ luôn thấy hào hứng khi lên cấp, đội ngũ thiết kế liên tục tăng lượng vàng rơi ra từ quái vật và nhiệm vụ ở các vùng đất cấp cao. Ngoài ra, người chơi có thể bán mọi món rác nhặt được cho NPC để lấy vàng vô hạn.
>
> Sau vài tháng, nền kinh tế trong game rơi vào khủng hoảng:
> 1. Giá cả trên sàn giao dịch người chơi (*Auction House*) tăng phi mã gấp hàng trăm lần, khiến người chơi mới không thể mua nổi trang bị cơ bản.
> 2. Vàng mất sạch giá trị, người chơi ngừng sử dụng vàng để giao dịch mà chuyển sang trao đổi bằng các vật phẩm hiếm.
> 3. Khi nhà phát triển vội vã cắt giảm mạnh lượng vàng rơi ra và tăng thuế sửa đồ lên gấp 5 lần, người chơi lại quay sang tích trữ tài nguyên, không dám chi tiêu và dần bỏ game.
>
> Đội ngũ thiết kế đối mặt với bài toán hóc búa: *Tại sao lạm phát lại tất yếu xảy ra trong game, và làm thế nào để rút tiền ra khỏi hệ thống một cách tự nhiên mà không làm đóng băng nền kinh tế?*

---
## Cơ chế / Nguyên lý

### 1. Kiến trúc Dòng chảy: [[#📖 Chú thích thuật ngữ (Glossary)|🚰 Faucets]], Stocks và [[#📖 Chú thích thuật ngữ (Glossary)|🕳️ Drains]]
* [[#📖 Chú thích thuật ngữ (Glossary)|🚰 **Faucets / Sources / Taps (Vòi cấp):**]] Là các điểm khởi phát tạo ra tài nguyên mới vào nền kinh tế — thường là tạo ra [[#📖 Chú thích thuật ngữ (Glossary)|✨ từ hư không (*ex nihilo*)]] như quái vật rớt vàng/XP khi bị hạ gục, NPC trả tiền khi người chơi bán vật phẩm, mỏ tài nguyên tự tái tạo, hoặc thanh máu tự hồi. Taps còn là công cụ điều hướng hành vi: muốn người chơi đánh quái thì gắn loot vào quái, muốn họ khám phá thế giới thì rải nguyên liệu độc bản ở từng vùng đất.
* **Stocks (Kho chứa):** Là nơi tích lũy tài nguyên chảy ra từ các nguồn (túi đồ, tài khoản ngân hàng, thanh máu), có thể bị giới hạn sức chứa tối đa hoặc không giới hạn.
* [[#📖 Chú thích thuật ngữ (Glossary)|🕳️ **Drains / Sinks (Ống thoát):**]] Là điểm đầu ra loại bỏ vĩnh viễn tài nguyên khỏi nền kinh tế (như tiêu thụ đạn, vũ khí bị hỏng, mất tiền mua đồ từ NPC, đóng thuế, hoặc rơi mất kinh nghiệm khi chết). Sinks buộc người chơi phải quay lại tương tác với các [[#📖 Chú thích thuật ngữ (Glossary)|🚰 Faucets]] để bù đắp tổn thất, đồng thời tạo ra cảm giác rủi ro và thúc đẩy hành động.
### 2. Nguyên nhân Sâu xa Gây Lạm phát (Inflation)
Hiện tượng lạm phát trong game không chỉ đến từ lỗi tính toán số học mà bắt nguồn từ cả **tâm lý học người chơi** lẫn **lỗ hổng hệ thống**:
* [[#📖 Chú thích thuật ngữ (Glossary)|🥱 **Sự quen thuộc và Mệt mỏi Khoái cảm (Habituation / Hedonic Fatigue):**]] Theo quy luật độ thỏa dụng biên (*marginal utility*), phần thưởng giống nhau lặp đi lặp lại sẽ nhanh chóng mất đi sức hấp dẫn. Để giữ người chơi tiếp tục gắn kết, nhà thiết kế buộc phải tăng dần giá trị phần thưởng theo cấp độ. Ví dụ, trong *World of Warcraft*, lượng tiền kiếm được từ mỗi quái vật ở cấp 60 cao gấp hơn 750 lần so với cấp 1. Nếu các [[#📖 Chú thích thuật ngữ (Glossary)|🕳️ *sinks*]] không phình to tương ứng, lượng tiền bơm vào theo đường cong hàm mũ này chắc chắn tạo ra lạm phát.
* **Bất cân xứng [[#📖 Chú thích thuật ngữ (Glossary)|🚰 Vòi cấp]] – [[#📖 Chú thích thuật ngữ (Glossary)|🕳️ Ống thoát]] (*"More Faucets than Drains"*):** Khi người chơi cấp cao tích lũy lượng tiền khổng lồ nhưng không còn nội dung hoặc mục tiêu tiêu tiền có ý nghĩa, dòng tiền bị ứ đọng và mất giá trị.
* [[#📖 Chú thích thuật ngữ (Glossary)|💱 **Kinh doanh Chênh lệch giá (Arbitrage)**]] & **Lỗi Khai thác (Exploits):** Lỗi định giá giữa điểm bán và điểm mua cho phép người chơi tạo ra vòng lặp in tiền vô hạn. Kinh điển là sự cố năm 1987 trong *Habitat* khi người chơi mua búp bê giá 75 tokens ở máy bán hàng và bán lại cho tiệm cầm đồ giá 100 tokens, rồi dùng vốn đó mua quả cầu pha lê giá 18.000 bán lại 30.000 tokens, làm cung tiền toàn server tăng gấp 5 lần chỉ sau một đêm. Tương tự là lỗi giết bò ở White Orchard rồi thiền định cho bò hồi sinh để cày tiền vô hạn trong *The Witcher 3*.
* **Vấn đề Hàng hóa hóa Phần thưởng (Commodified Reward Problem):** Việc đưa vào một sàn giao dịch quá hiệu quả (như *Diablo III Auction House*) khiến mọi trang bị đều quy đổi được thành tiền tệ chung (*fungible*). Lúc này, mọi con quái vật trong game biến thành máy in tiền, phá hủy cảm giác hưng phấn khi tự tay nhặt được đồ hiếm.
### 3. Các Cơ chế Kiểm soát Lạm phát & Rủi ro [[#📖 Chú thích thuật ngữ (Glossary)|🧊 Trì trệ]]
Để cân bằng lạm phát mà không phá hủy trải nghiệm, các nhà thiết kế áp dụng 5 chiến lược chính:
1. **Gia tăng [[#📖 Chú thích thuật ngữ (Glossary)|🕳️ Sinks]] tự nhiên (Hao mòn & Tiêu hao):** Thiết kế trang bị có độ bền và bị phá hủy vĩnh viễn (như vũ khí gãy trong *The Legend of Zelda: Breath of the Wild*) giúp vật phẩm luôn giữ nguyên độ hữu dụng biên và liên tục rút tài nguyên khỏi hệ thống.
2. **Giới hạn [[#📖 Chú thích thuật ngữ (Glossary)|🚰 Sources]] và Stocks:** Giảm tỷ lệ rơi, tăng độ khó sở hữu ở cấp cao, hoặc giới hạn sức chứa túi đồ (như *World of Warcraft*, *Diablo*) để tạo thành hệ sinh thái cân bằng giữa "đồ đang giữ" và "chỗ trống còn lại".
3. **Thiết lập Kênh Thị trường và Biên độ Giá (Market Channel & Price Boundaries):** Áp dụng mô hình xuất/nhập khẩu ảo như *Albion Online*. Giá sàn (*Export* – bán cho hệ thống) được neo ở mức thấp (ví dụ 50% giá trị theo đường cong độ hiếm) và giá trần (*Import* – mua từ hệ thống) neo ở mức cao (ví dụ 200%). Người chơi tự do định giá ở khoảng giữa, ngăn chặn lạm phát cực đoan hoặc đầu cơ thâu tóm thị trường.
4. **Cơ chế Vòng lặp Uy tín (Prestige Loop):** Đối với các game có đường cong tăng trưởng hàm mũ (như *AdVenture Capitalist*), khi các con số phình to đến mức vô nghĩa, người chơi được phép reset toàn bộ tiền và tài sản về 0 để đổi lấy tài nguyên Prestige (hệ số nhân tốc độ cho lượt chơi mới).
5. **Tránh bẫy [[#📖 Chú thích thuật ngữ (Glossary)|🧊 Trì trệ Kinh tế (Economic Stagnation)]]:** Nếu nhà phát triển quá sợ lạm phát mà bóp nghẹt [[#📖 Chú thích thuật ngữ (Glossary)|🚰 Faucets]] hoặc đặt chi phí duy trì quá cao, tốc độ lưu thông tiền tệ (*economic velocity*) sẽ chậm lại. Người chơi rơi vào trạng thái sợ mất mát và tích trữ (*hoarding*), ngừng giao dịch và bỏ game vì không còn cảm giác tiến triển.

---

## Trực quan hóa

```mermaid
flowchart LR
    subgraph Faucets ["VÒI CẤP (FAUCETS / SOURCES)"]
        F1["Quái vật rớt Vàng/XP"]
        F2["Bán đồ cho NPC"]
        F3["Lỗ hổng Arbitrage / Exploits"]
    end

    subgraph Economy ["KHO CHỨA & LƯU THÔNG (STOCKS & MARKET)"]
        Stock["Túi đồ & Ngân hàng Người chơi"]
        Trade["Giao dịch Tự do (Player-to-Player)"]
        Channel["Biên độ Thị trường (Price Boundaries:<br/>50% Export ≤ Giá ≤ 200% Import)"]
    end

    subgraph Drains ["ỐNG THOÁT (DRAINS / SINKS)"]
        D1["Sửa chữa / Vũ khí bị gãy"]
        D2["Tiêu hao (Đạn, Thuốc, Thuế sàn)"]
        D3["Rủi ro Tử vong (Mất XP/Loot)"]
        D4["Prestige Reset (Xóa sạch tài sản)"]
    end

    F1 --> Stock
    F2 --> Stock
    F3 -- "Bơm tiền quá mức" --> Stock

    Stock <--> Trade
    Trade -. "Kiểm soát lạm phát" .-> Channel

    Stock -- "Nếu Faucets ≫ Drains<br/>→ LẠM PHÁT (Mất giá trị)" --> Trade
    Stock -- "Nếu Drains ≫ Faucets<br/>→ TRÌ TRỆ (Tích trữ & Bỏ game)" --> Trade

    Stock --> D1
    Stock --> D2
    Stock --> D3
    Stock --> D4
```

---

## Ứng dụng & Ví dụ thực tế

* **Diablo II (Sự thay thế Tiền tệ do Lạm phát):** Vì vàng rơi ra quá nhiều từ quái vật và thiếu các [[#📖 Chú thích thuật ngữ (Glossary)|🕳️ *sinks*]] đủ lớn để rút ra, vàng nhanh chóng trở nên vô giá trị trong giao dịch giữa người chơi. Cộng đồng tự động chuyển sang dùng đá quý (*gems*), rồi đến chiếc nhẫn *Stone of Jordan (SOJ)*, và cuối cùng là *High Runes* làm đơn vị tiền tệ quy chuẩn vì chúng nhỏ gọn, hiếm và có giá trị sử dụng thực tế cao.
* **The Legend of Zelda: Breath of the Wild ([[#📖 Chú thích thuật ngữ (Glossary)|🕳️ Sink]] qua Độ bền Vũ khí):** Việc vũ khí bị hỏng sau một số lần đánh đóng vai trò là một ống thoát trực tiếp. Nhờ vậy, việc nhặt được một thanh kiếm tốt ở cuối game không bao giờ trở nên thừa thãi mà luôn giữ nguyên giá trị hữu dụng.
* **Albion Online (Tách biệt Đường cong Sức mạnh & Độ hiếm + Kênh Thị trường):** Trò chơi tách rời đường cong tăng sức mạnh và đường cong độ hiếm của vật phẩm, đồng thời áp dụng biên độ giá trần/sàn gắn với độ hiếm để duy trì một nền kinh tế do người chơi tự vận hành mà không bị lạm phát nhấn chìm.
* **The Witcher 3 & Moonlighter (Xử lý Khai thác & Cung Cầu):** CD Projekt Red từng phải tung bản vá tạo ra quái vật cấp 27 (*Bovine Defense Force Initiative*) để trừng phạt những người chơi giết bò cày tiền ở White Orchard. Trong khi đó, *Moonlighter* giải quyết việc bán lặp lại một món đồ để làm giàu bằng cách mô phỏng quy luật cung – cầu: nếu bạn bán quá nhiều một loại vật phẩm, giá trị của nó trên thị trường lập tức sụt giảm.
---
## 📖 Chú thích thuật ngữ (Glossary)

> [!info] Giải thích nhanh cho người mới đọc
> Bảng đối chiếu đồng bộ icon và định nghĩa cho toàn bộ thuật ngữ dùng trong bài:

| Icon | Thuật ngữ                                             | Giải thích nhanh                                                                                                                                                |
| :--: | :---------------------------------------------------- | :-------------------------------------------------------------------------------------------------------------------------------------------------------------- |
|  🚰  | **Faucets / Sources / Taps (Vòi cấp)**                | Bất kỳ cơ chế nào sinh ra tiền tệ hoặc tài nguyên mới đưa vào nền kinh tế game.                                                                                 |
| 🕳️  | **Drains / Sinks (Ống thoát)**                        | Bất kỳ cơ chế nào tiêu hủy hoặc rút vĩnh viễn tiền tệ/tài nguyên ra khỏi nền kinh tế game.                                                                      |
|  ✨   | **Ex Nihilo (Từ hư không)**                           | Việc hệ thống tự tạo ra tài nguyên mới mà không cần lấy từ một kho chứa có sẵn nào (ví dụ: quái vật sinh ra vàng khi chết).                                     |
|  🥱  | **Habituation / Hedonic Fatigue (Mệt mỏi khoái cảm)** | Hiện tượng tâm lý khiến người chơi cảm thấy nhàm chán khi nhận phần thưởng có giá trị không đổi lặp đi lặp lại.                                                 |
|  💱  | **Arbitrage (Kinh doanh chênh lệch giá)**             | Hành vi mua tài nguyên ở nơi có giá thấp và bán lại ngay lập tức ở nơi khác với giá cao hơn để kiếm lời.                                                        |
|  🧊  | **Economic Stagnation (Trì trệ kinh tế)**             | Tình trạng dòng chảy tài nguyên bị đóng băng do nguồn cung quá khan hiếm hoặc chi phí duy trì quá đắt đỏ, khiến người chơi sợ hãi và tích trữ thay vì chi tiêu. |

---
## 🛠️ Xử lý tình huống

> [!success] Giải quyết bài toán mở đầu
> Để khắc phục cuộc khủng hoảng kép (lạm phát rồi sụp đổ sang [[#📖 Chú thích thuật ngữ (Glossary)|🧊 trì trệ]]) của tựa game MMORPG:
>
> 1. **Gỡ bỏ [[#📖 Chú thích thuật ngữ (Glossary)|🚰 Vòi cấp]] Vô hạn & Ngừa [[#📖 Chú thích thuật ngữ (Glossary)|💱 Arbitrage]]:** Giới hạn lượng tiền mặt hoặc nhu cầu mua đồ của các NPC (tương tự cơ chế ví tiền có hạn của thương nhân trong *The Witcher 3*), đồng thời kiểm tra chéo bảng giá mua/bán giữa các thành phố để triệt tiêu các vòng lặp chênh lệch giá.
> 2. **Thiết kế [[#📖 Chú thích thuật ngữ (Glossary)|🕳️ Sinks]] Gắn liền với Khát vọng và Tiêu hao (Aspirational & Consumable Sinks):** Thay vì tăng thuế sửa đồ một cách thô bạo (dễ gây ức chế và tích trữ), hãy tạo ra các *sinks* mang tính tự nguyện và danh vọng (như nâng cấp trang trí nhà cửa, guild hall, vật phẩm ngoại trang, hoặc nguyên liệu tiêu hao cho các hoạt động cấp cao).
> 3. **Thiết lập Kênh Thị trường (Market Channel):** Áp dụng mô hình giá sàn/trần theo độ hiếm vật phẩm (như *Albion Online*) và đánh thuế giao dịch nhỏ trên sàn đấu giá để liên tục rút một phần tiền tệ dư thừa khỏi lưu thông, giúp người chơi mới vẫn có cơ hội tiếp cận trang bị cơ bản.
> 4. **Khôi phục Tốc độ Lưu thông (Economic Velocity):** Mở lại các [[#📖 Chú thích thuật ngữ (Glossary)|🚰 *faucets*]] ở mức vừa phải cho người chơi mới để đảm bảo họ luôn cảm thấy có tiến triển, tránh việc thắt chặt quá tay làm thị trường chết đứng.

---

## 🧬 Gốc khoa học

- **Economics & Market Systems:** Lý thuyết lưu thông tiền tệ: khi tiền bơm vào nhanh hơn hàng hóa, giá tăng (phương trình trao đổi Fisher, $M \cdot V = P \cdot Q$). Xem cả ngành tại [[10-Atoms/13-Foundational-Sciences/Economics-Markets/{index}|Economics & Market Systems MOC]].

## Đối chiếu trường phái & Nguồn gốc

| Tác giả / Nguồn | Trọng tâm / Định nghĩa riêng | Tọa độ |
| :--- | :--- | :--- |
| **GMTK** · *How Video Game Economies are Designed* | Năm bộ phận: **vòi**, **kho**, **bộ chuyển đổi**, **ống thoát**, **người buôn**. Vòi đặt ở đâu thì người chơi làm việc ở đó. Kho hẹp thì phải chọn. | [[20-Sources/Video-Essays-and-Talks/game-makers-toolkit-video-series\|GMTK]] · [`1:18`](https://www.youtube.com/watch?v=Zrf1cou_yVo&t=78s) [`1:54`](https://www.youtube.com/watch?v=Zrf1cou_yVo&t=114s) [`3:04`](https://www.youtube.com/watch?v=Zrf1cou_yVo&t=184s) [`3:46`](https://www.youtube.com/watch?v=Zrf1cou_yVo&t=226s) [`9:18`](https://www.youtube.com/watch?v=Zrf1cou_yVo&t=558s) [`12:09`](https://www.youtube.com/watch?v=Zrf1cou_yVo&t=729s) |
| **GMTK** · *How Video Game Economies are Designed* | Ít loại tiền mà nhiều công dụng thì sinh **quyết định** (*Metro*), nhiều loại tiền thì thúc **khám phá** (*Ghost of Tsushima*). | [[20-Sources/Video-Essays-and-Talks/game-makers-toolkit-video-series\|GMTK]] · [`4:44`](https://www.youtube.com/watch?v=Zrf1cou_yVo&t=284s) |
| **Michael Sellers** · *Advanced Game Design* | Nhìn nền kinh tế như dòng chảy giữa nguồn, kho và chỗ thoát trong một hệ có phản hồi. | [[20-Sources/Books-and-Courses/michael-sellers-advanced-game-design\|Sellers]] |

- **Điểm hội tụ:** cả hai vẽ kinh tế game thành **dòng chảy**, rồi mới bàn tới giá.
- **Điểm va chạm (Tension):** ống thoát hay được coi là thuốc chữa lạm phát. GMTK nhắc rằng nó cũng đẩy người nghèo vào vòng xuống dốc, như tiền thuê trong *Monopoly*. [`10:36`](https://www.youtube.com/watch?v=Zrf1cou_yVo&t=636s)
- **Góc nhìn áp dụng của tôi:** _(liên kết sang `50-Synthesis-and-My-Lenses/` khi đã chốt)_

## 🔗 Liên kết liên quan

- **MOC:** [[10-Atoms/11-Game-Concepts/01-Systems-Economy/{index}|01 · Systems Thinking & Economy]]
- **Cơ chế liên quan trong Game Design:**
  - [[10-Atoms/11-Game-Concepts/01-Systems-Economy/system-dynamics-and-parts|System Dynamics & Parts]]
  - [[10-Atoms/11-Game-Concepts/01-Systems-Economy/positive-and-negative-feedback-loops|Positive & Negative Feedback Loops]]
  - [[10-Atoms/11-Game-Concepts/01-Systems-Economy/interconnected-production-chains|Interconnected Production Chains]]
  - [[10-Atoms/11-Game-Concepts/06-Balancing-Math/progression-curves-and-diminishing-returns|Progression Curves & Diminishing Returns]]
- **Cầu nối Đa ngành:**
  - [[10-Atoms/13-Foundational-Sciences/Economics-Markets/price-equilibrium-and-arbitrage|Price Equilibrium & Arbitrage]]
  - [[10-Atoms/13-Foundational-Sciences/Economics-Markets/economic-stagnation-and-hoarding|Economic Stagnation & Hoarding]]
  - [[10-Atoms/13-Foundational-Sciences/Cybernetics-Systems/stocks-flows-and-buffer-thresholds|Stocks, Flows & Buffer Thresholds]]
- **Case study phân tích:**
  - [[40-Case-Studies-and-Analysis/Game-Case-Studies/case-study-zelda-breath-of-the-wild|Case Study: Zelda – Breath of the Wild (Weapon Durability Sink)]]