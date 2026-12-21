---
title: "Quality of Life and Friction Reduction"
aliases:
  - Chất lượng Trải nghiệm và Giảm Ma sát
  - Quality of Life
  - QoL
  - Friction Reduction
type: concept
section: 10-Atoms
pillar: "08"
status: scaffold
reviewed: false
tags:
  - game-design
  - ui-ux
  - quality-of-life
  - friction
  - player-respect
sources:
  - "NOBL Games"
  - "Game Maker's Toolkit"
  - "Design Doc"
  - "Razbuten"
  - "Advanced Game Design (Sellers).pdf"
  - "The Art of Game Design (Schell, 3rd ed).pdf"
  - "Game Feel (Swink).pdf"
  - "GDC stuffs"
  - "Juniper Dev"
  - "Masahiro Sakurai on Creating Games (B-14, C-30, D-17, J-1, J-3, J-09, J-10, J-11, J-12, J-13, J-14)"
  - "Design Doc – What's the Deal with Fast Travel? (YouTube, 2023)"
  - "Design Doc – How Can You Make Backtracking Fun? (YouTube, 2023)"
  - "Design Doc – How Can I Stop Item Hoarding In Games? (YouTube, 2020)"
created: 2026-12-12
updated: 2026-12-19
---
# Quality of Life and Friction Reduction

↑ [[10-Atoms/11-Game-Concepts/08-UI-UX/{index}|08 · UI/UX & Accessibility]]

> [!abstract] Tóm tắt cốt lõi
> **Quality of Life (QoL)** là tập hợp các giải pháp giao diện và hệ thống nhằm loại bỏ **ma sát không cần thiết (unnecessary friction)** và **thời gian chết (dead time)** khỏi vòng lặp chơi. Mục tiêu cốt lõi của QoL là giúp người chơi tập trung toàn bộ ngân sách nhận thức vào các **quyết định có ý nghĩa (meaningful choices)** và niềm vui cốt lõi, thay vì phải vật lộn với menu rườm rà, công cụ tra cứu thiếu hụt hay quãng đường di chuyển vô hồn.

---

## 💡 Tình huống áp dụng (Ví dụ mở đầu)

> [!example] Bài toán đặt ra
> Một studio phát triển tựa game nhập vai hành động thế giới mở (Open-world Action RPG). Trò chơi có hệ thống chế tạo đồ phong phú và bản đồ rộng lớn, nhưng sau đợt chơi thử đầu tiên, người chơi liên tục bỏ dở giữa chừng với hàng loạt phàn nàn:
> 1. Mỗi lần muốn ghép một món vũ khí mới, người chơi phải mở tới 4 tầng menu khác nhau để kiểm tra nguyên liệu, rồi lại thoát game lên Google tra xem con quái nào rơi ra loại đá hiếm cần tìm.
> 2. Điểm dịch chuyển nhanh (Fast Travel) đặt cách xa ngôi làng chính khiến người chơi cứ mỗi lần xong nhiệm vụ lại phải chạy bộ mất 3 phút qua một cánh đồng trống không có gì tương tác.
> 3. Giao diện bảng chỉ số hiển thị dày đặc chữ viết khiến người chơi mất hàng chục giây dò tìm xem chỉ số "May mắn" nằm ở đâu mỗi khi lên cấp.
>
> Đội ngũ thiết kế lúng túng: *Làm thế nào để cắt giảm toàn bộ sự mệt mỏi này mà vẫn giữ được tính thử thách và chiều sâu nhập vai của thế giới game?*

---

## Cơ chế / Nguyên lý

### 1. Ranh giới: Ma sát Có chủ đích vs. Ma sát Thừa
Không phải mọi sự bất tiện trong game đều xấu. Thiết kế QoL đòi hỏi phải phân biệt rạch ròi hai loại ma sát:
* **Ma sát Có chủ đích (Intended Challenge / Gulf of Execution):** Trong thiết kế phần mềm thông thường, người ta cố xóa bỏ hoàn toàn *Gulf of Execution* (khoảng cách giữa ý định và thao tác). Nhưng trong game, một mức độ cản trở có tính toán lại là nguồn gốc tạo nên thử thách, rủi ro và khoái cảm làm chủ kỹ năng. Ví dụ: sức chứa túi đồ giới hạn trong *Resident Evil 4* buộc người chơi phải cân nhắc xem món đồ nào đáng giữ lại; hay trạm nâng cấp vũ khí cố định (*Upgrade Benches*) trong *The Last of Us* tạo nhịp nghỉ và ép người chơi lập kế hoạch dài hạn thay vì nâng cấp bừa bãi ngay trong menu.
* **Ma sát Thừa (Unnecessary Friction & Dead Time):** Là mọi rào cản không phục vụ mục tiêu trải nghiệm mà chỉ gây ức chế hoặc lãng phí thời gian — *"friction kills"*. Điển hình là việc phải chờ đợi không có nội dung mới (*dead time*), menu nhiều lớp bắt thao tác lặp lại (*Skyrim* trên PC đòi hỏi quá nhiều cú click và cuộn chuột), hay việc bắt người chơi dừng mạch hành động tốc độ cao để đọc bảng kỹ năng trông như đang điền đơn mua bảo hiểm.
* **Thấu kính Tính trong suốt (*Lens #62 - Transparency*):** Giao diện tốt nhất là giao diện biến mất khỏi ý thức người chơi, rút ngắn tối đa *Khoảng cách Thao tác (Articulatory Distance)* và *Khoảng cách Ngữ nghĩa (Semantic Distance)* để người chơi tương tác với thế giới game chứ không phải "chơi với giao diện".

### 2. Bốn Trụ cột Thiết kế Quality of Life

#### A. Tinh giản Luồng Menu & Nhóm Thông tin (UI Streamlining & Chunking)
* **Cắt giảm bước thừa theo nhịp game:** Game hành động nhanh như *Doom* không thể dùng chung kiểu bảng nâng cấp dài dòng của game nhập vai. *Downwell* giải quyết bằng cách hiện ngay 3 lựa chọn nâng cấp chớp nhoáng giữa màn chơi, còn *Red Dead Redemption 2* tự động mở khóa nâng cấp thể lực theo quá trình chơi để không ngắt nhịp. Tương tự, *Chained Echoes* tối giản menu JRPG để việc so sánh chỉ số và vào trận diễn ra tức thì.
* **Bố cục thuận luồng mắt & Định luật Fitts (Fitts's Law):** Sắp xếp nút bấm theo tần suất sử dụng và thói quen đọc (như *Balatro* đặt nút Play ở cực trái thay vì căn giữa để khớp hướng nhìn từ trái sang phải). *Roundabout* chia menu chính thành 2 hàng (hàng gameplay riêng, hàng cài đặt riêng) để đẩy các nút ra rìa màn hình, tận dụng Định luật Fitts giúp trỏ chuột dễ dàng hơn.
* **Gom nhóm & Mã hóa Biểu tượng (Chunking & Iconography):** Thay vì liệt kê danh sách chữ dài dòng, việc gắn biểu tượng (icon) và tách nhóm rõ ràng (như bảng chỉ số chia 5 cụm của *Vampire Survivors*, hay biểu tượng thanh kiếm thay cho chữ "W") giúp giảm tải nhận thức và rút ngắn thời gian đọc lướt xuống tích tắc.

#### B. Tri thức Tại chỗ (In-Game Reference & Zero-Wiki Principle)
* Nhiều tựa game hiện đại mắc lỗi phụ thuộc vào Wiki ngoài, buộc người chơi phải thoát game ra Google tìm hiểu công thức hoặc cách dùng vật phẩm.
* **Giải pháp QoL tại chỗ:**
  * **Tooltips lồng nhau (Nested Tooltips) & Từ điển thuật ngữ:** Cho phép di chuột vào từ khóa ngay trong hộp thoại giải thích để xem tiếp định nghĩa tầng sâu hơn, kèm từ điển thuật ngữ có thể mở mọi lúc.
  * **Minh bạch nguồn rơi & độ hiếm:** Việc hiển thị rõ độ hiếm, vị trí rơi và tỷ lệ rơi ngay trong game (như cuốn *Monster Field Guide* trong *Monster Hunter World*, hay hiển thị thông tin trên giao diện ở *Terraria*, *Kingdom Hearts 3*) giúp người chơi an tâm sử dụng vật phẩm thay vì lo sợ khan hiếm rồi tích trữ đến hết game (*Item Hoarding*).
  * **Hình ảnh hóa thay cho văn bản:** Cửa sổ xem trước hiệu ứng vũ khí bằng ảnh động ngắn trong *Into the Breach* truyền đạt cơ chế đẩy ô nhanh và chính xác hơn gấp nhiều lần một đoạn mô tả dài dòng.

#### C. Cân bằng Dịch chuyển Nhanh (Fast Travel & Traversal QoL)
* Dịch chuyển nhanh là con dao hai lưỡi ("giống như một chiếc cờ lê: có thể siết chặt bu-lông hoặc làm hỏng cả động cơ"). Nó cắt giảm chi phí thời gian và không gian ở giai đoạn dọn dẹp bản đồ cuối game hoặc cứu người chơi khi kẹt địa hình, nhưng nếu lạm dụng sẽ thu nhỏ thế giới mở thành một danh sách menu và vô hiệu hóa các cơ chế như giới hạn trọng lượng.
* **Nguyên tắc triển khai QoL cho di chuyển:**
  1. **Gom cụm điểm dịch chuyển đúng nơi cần đến:** Đặt trạm dịch chuyển sát khu vực nhiệm vụ thường xuyên lui tới (tránh lỗi đặt trạm *Aetheryte* quá xa căn cứ *Waking Sands* khiến người chơi *Final Fantasy XIV* phải chạy bộ lặp đi lặp lại qua vùng đất trống).
  2. **Mở khóa có điều kiện (Earned Convenience):** Bắt buộc người chơi tự khám phá đến nơi ít nhất một lần trước khi cho dịch chuyển (*Pokémon*, *Elden Ring*, *Breath of the Wild*) để đảm bảo họ nắm được bối cảnh thế giới và độ khó khu vực.
  3. **Biến việc di chuyển thành niềm vui nội tại:** Khi chuyển động cơ bản đủ thú vị và có mật độ tương tác cao dọc đường (như đu tơ trong *Marvel's Spider-Man* hay ngựa *Torrent* linh hoạt trong *Elden Ring*), người chơi sẽ tự nguyện di chuyển tay thay vì bấm menu dịch chuyển.

#### D. Giảm Thời gian chết & Lưới An toàn (Checkpoints, Runbacks & Safety Nets)
* **Bỏ qua phần lặp lại vô nghĩa:** Cung cấp nút bỏ qua cắt cảnh (*skippable cutscenes*) cho những lần chơi lại (*Star Fox 64*, *Elden Ring*), hoặc tách bạch vòng lặp thử lại để không đẩy người chơi về màn hình chính gây tốn thời gian tải (bài học chỉnh sửa của *The Stanley Parable*).
* **Rút ngắn Runback & Thiết kế Safety Nets:** Các game *Souls* đời mới rút ngắn đáng kể quãng đường chạy từ điểm lưu tới phòng trùm so với các phần đầu để giảm sự mệt mỏi vô ích giữa các lần thử. Trong game đi cảnh, việc đặt *Safety Nets* (bệ đỡ phía dưới giúp người chơi leo lại thử thách thay vì chết ngay và hiện màn hình Game Over) giữ nguyên độ khó thử thách nhưng không làm đứt dòng chảy trải nghiệm.

---

## Trực quan hóa

```mermaid
flowchart TD
    Friction["MỌI RÀO CẢN TRONG GAME (FRICTION)"] --> Check{"Rào cản này có tạo ra<br/>Quyết định ý nghĩa hoặc<br/>Kỹ năng làm chủ?"}

    Check -- "CÓ (Intended Challenge)" --> Keep["BẢO TỒN<br/>- Giới hạn túi đồ (RE4)<br/>- Bàn nâng cấp cố định (The Last of Us)<br/>- Tự đi lần đầu trước khi Fast Travel"]

    Check -- "KHÔNG (Unnecessary Friction)" --> QoL["GIẢI PHÁP QUALITY OF LIFE (QoL)"]

    subgraph QoLPillars ["4 Trụ cột Loại bỏ Ma sát Thừa"]
        P1["1. Streamline UI<br/>- Chunking & Icon<br/>- Giảm tầng menu"]
        P2["2. Zero-Wiki<br/>- Nested Tooltips<br/>- Bảng drop rate tại chỗ"]
        P3["3. Smart Travel<br/>- Hub sát điểm quest<br/>- Shortcuts & Traversal"]
        P4["4. Flow Protection<br/>- Skippable Cutscenes<br/>- Rút ngắn Runback / Safety Nets"]
    end

    QoL --> QoLPillars
```

---

## Ứng dụng & Ví dụ thực tế

- **The Witcher 3 (Bản vá đại tu UI/UX):** Khi mới ra mắt, giao diện túi đồ và phân loại nhiệm vụ của game rất rối rắm; các bản cập nhật sau đó đã đơn giản hóa túi đồ, tách mục rõ ràng và làm sạch HUD, nâng cao rõ rệt chất lượng trải nghiệm tổng thể.
- **Monster Hunter World (Monster Field Guide):** Thay vì bắt người chơi mở hàng chục tab trình duyệt để tra xem bộ phận nào của quái vật rơi ra nguyên liệu cần thiết, cuốn sổ tay trong game hiển thị trực quan điểm yếu và tỷ lệ rơi đồ, triệt tiêu sự mơ hồ khi chế tạo.
- **Final Fantasy XIV (Khắc phục điểm Fast Travel):** Ở phiên bản 2013, người chơi phải liên tục dịch chuyển tới _Horizon_ rồi chạy bộ một đoạn dài trống trải tới _Waking Sands_; ở các bản mở rộng sau, Square Enix đã đặt các tinh thể _Aetheryte_ bám sát các cụm nhiệm vụ trọng tâm, tuân theo nguyên lý quy hoạch giao thông công cộng.
- **Vampire Survivors & Balatro (UX cho Game Thiên về Số liệu):** _Vampire Survivors_ gắn icon phân biệt và chia bảng chỉ số thành 5 khu vực tách biệt để mắt đọc lướt ngay lập tức; _Balatro_ đặt nút hành động chính ở cực trái để khớp luồng đọc tự nhiên của người chơi.
- **The Last of Us (Giải quyết vấn đề UI bằng Thiết kế Thế giới):** Ban đầu game cho phép nâng cấp vũ khí ngay trong menu túi đồ ở mọi lúc, khiến giao diện bị rối và người chơi hay nâng cấp vội vàng món rẻ nhất; đội ngũ đã dời tính năng này ra bàn chế tạo (_Upgrade Benches_) ngoài thế giới thực để vừa làm sạch UI vừa tạo nhịp lập kế hoạch chiến thuật.

---

### 3. Góc nhìn thực chiến từ [[20-Sources/Video-Essays-and-Talks/masahiro-sakurai-on-creating-games|Masahiro Sakurai (*Creating Games*)]]
* **Tôn trọng thời gian người chơi (*[C-30](https://www.youtube.com/watch?v=-49L25Q0YAU), [B-14](https://www.youtube.com/watch?v=oSi0wEJHLuA), [D-17](https://www.youtube.com/watch?v=9ic7LEHtekM)*):** Thời lượng chơi trước khi bắt đầu được người chơi cảm nhận như một *chi phí*. Do đó **mọi chuyển cảnh (screen transitions) phải thật nhanh** (*[D-17](https://www.youtube.com/watch?v=9ic7LEHtekM)* — *"gần như không thể làm quá nhanh"*) và **thời gian chơi lại sau khi thua (retry) phải cực ngắn** (*[B-14](https://www.youtube.com/watch?v=oSi0wEJHLuA)*) để hứng thú không kịp nguội lạnh, qua đó tăng sức chịu đựng của người chơi trước độ khó cao.
* **Cho phép bỏ qua & tạm dừng mọi lúc (*[J-10](https://www.youtube.com/watch?v=Y4-eS6Ezui8) & [J-12](https://www.youtube.com/watch?v=CkXSIUX5l_s)*):** Logo hãng, đoạn phim mở đầu, cắt cảnh và hội thoại cần cho phép bỏ qua (*skip*) hoặc tua nhanh từng dòng (*[J-12](https://www.youtube.com/watch?v=CkXSIUX5l_s)*) bất cứ khi nào có thể — vì người chơi có thể đang chơi lại lần hai hoặc đã xem ở nơi khác.
* **UI như một ngăn kéo gọn gàng (*[J-1](https://www.youtube.com/watch?v=UjW_TTNtXEM) & [J-09](https://www.youtube.com/watch?v=-_3ZnSiwlnc)*):** Giữa *Clarity* (rõ ràng) và *Style* (phong cách như *Persona*), UI tốt phải giống một ngăn kéo sắp xếp ngăn nắp để mở ra là chọn được ngay lập tức. Sakurai thậm chí nhiều lần đề xuất thêm bánh xe cuộn (*scroll wheel / jog dial*) lên tay cầm console chỉ để rút ngắn thời gian chọn menu (*[J-09](https://www.youtube.com/watch?v=-_3ZnSiwlnc)*).
* **Chú giải không lặp tên, Key Config trực quan & Icon vượt rào cản ngôn ngữ (*[J-11](https://www.youtube.com/watch?v=8nfMt4oG6hg), [J-13](https://www.youtube.com/watch?v=mWIbb1l7Wlw), [J-14](https://www.youtube.com/watch?v=psGx8fOlus0), [J-3](https://www.youtube.com/watch?v=j2BX4yw8Z4Y)*):**
  * **Help Text (*[J-13](https://www.youtube.com/watch?v=mWIbb1l7Wlw)*):** Quy tắc bất di bất dịch là **không bao giờ dùng lại đúng tên mục chọn để giải thích công dụng của nó**.
  * **Key Config (*[J-11](https://www.youtube.com/watch?v=8nfMt4oG6hg)*):** Mọi game dù đơn giản đều nên cho đổi nút, và nên hiển thị **hình minh họa tay cầm trực quan** thay vì chỉ liệt kê danh sách chữ dọc.
  * **Dễ hiểu ngay cả khi không biết ngôn ngữ (*[J-14](https://www.youtube.com/watch?v=psGx8fOlus0)*):** Gắn hình ảnh/biểu tượng vào từng nút menu để người chơi đoán được chức năng kể cả khi chuyển sang ngôn ngữ lạ; đồng thời tham chiếu chuẩn mực tiếp cận (Accessibility) toàn diện như *The Last of Us Part I* (*[J-3](https://www.youtube.com/watch?v=j2BX4yw8Z4Y)*).

---

## 📖 Chú thích thuật ngữ (Glossary)

> [!info] Giải thích nhanh cho người mới đọc
>
> - **Quality of Life (QoL):** Các tính năng hoặc tinh chỉnh giao diện/hệ thống giúp thao tác trong game thuận tiện, mượt mà và tôn trọng thời gian của người chơi hơn mà không làm thay đổi luật chơi cốt lõi.
> - **Unnecessary Friction (Ma sát thừa):** Những rào cản kỹ thuật hoặc giao diện (menu chậm, chữ khó đọc, chạy bộ lặp lại vô nghĩa) làm người chơi khó chịu mà không đóng góp giá trị thử thách.
> - **Dead Time (Thời gian chết):** Khoảng thời gian người chơi bị buộc phải chờ đợi (màn hình tải, hoạt ảnh lặp lại không thể bỏ qua, đi bộ qua vùng trống) mà không nhận được thông tin hay tương tác mới nào.
> - **Chunking (Gom nhóm thông tin):** Kỹ thuật chia nhỏ và nhóm các dữ liệu liên quan thành từng cụm trực quan (thường kèm icon và khoảng trắng) giúp não bộ quét và ghi nhớ nhanh hơn.
> - **Nested Tooltips (Chú giải lồng nhau):** Hộp thông tin giải thích thuật ngữ cho phép người chơi di chuột vào các từ khóa bên trong để mở tiếp tầng giải thích chi tiết hơn mà không cần rời màn hình hiện tại.
> - **Safety Net (Lưới an toàn):** Bố cục màn chơi cho phép người chơi khi thất bại (như rơi hụt) chỉ bị tụt xuống tầng thấp hơn để thử lại ngay, thay vì chết tức thì và phải tải lại từ đầu.

---

## 🛠️ Xử lý tình huống

> [!success] Giải quyết bài toán mở đầu
> Để dứt điểm 3 vấn đề gây ức chế cho người chơi ở tựa game Open-world Action RPG mà vẫn giữ nguyên chiều sâu nhập vai:
>
> 1. **Gỡ bỏ rào cản 4 tầng Menu & Xóa nhu cầu tra Google (_Zero-Wiki_):**
>    - Cho phép ghim công thức chế tạo lên màn hình (Recipe Pinning) và nhấn 1 phím tắt để xem nguyên liệu thiếu.
>    - Tích hợp một cuốn **Sổ tay Sinh vật (Field Guide)** tương tự _Monster Hunter World_: hễ người chơi từng chạm trán một loại quái vật, sổ tay sẽ tự động ghi lại vùng sinh sống và tỷ lệ rơi nguyên liệu của chúng. Nếu thiếu nguyên liệu, người chơi có thể bấm trực tiếp vào tên nguyên liệu trong bảng chế tạo để bản đồ đánh dấu vùng săn tương ứng.
> 2. **Tái quy hoạch Fast Travel & Tận dụng Đường tắt (_Shortcuts_):**
>    - Áp dụng quy tắc quy hoạch của _Final Fantasy XIV_: dời điểm dịch chuyển nhanh vào ngay quảng trường trung tâm của ngôi làng thay vì đặt cách xa 3 phút chạy bộ.
>    - Giữ nguyên yêu cầu tự khám phá lần đầu trước khi mở khóa điểm dịch chuyển để bảo toàn cảm giác phiêu lưu, đồng thời tăng mật độ tương tác nhỏ hoặc tốc độ di chuyển của thú cưỡi trên các tuyến đường mòn.
> 3. **Cấu trúc lại Bảng chỉ số bằng Chunking & Icon:**
>    - Học tập _Vampire Survivors_: gán biểu tượng trực quan cho từng chỉ số (cỏ bốn lá cho May mắn, khiên cho Giáp, kiếm cho Sát thương) và tách bảng chỉ số khổng lồ thành 3–4 nhóm riêng biệt có khoảng trắng rõ ràng.
>    - Bổ sung **Nested Tooltips** khi di chuột vào bất kỳ chỉ số nào để giải thích công thức tác động ngay tại chỗ, giúp người chơi đưa ra quyết định nâng cấp trong vài giây thay vì dò chữ.

---

## 🔗 Liên kết liên quan

- **MOC:** [[10-Atoms/11-Game-Concepts/08-UI-UX/{index}|MOC - UI/UX & Accessibility]]
- **Cơ chế liên quan trong Game Design:**
  - [[10-Atoms/11-Game-Concepts/08-UI-UX/diegetic-ui-and-information-channels|Diegetic UI & Information Channels]]
  - [[10-Atoms/11-Game-Concepts/08-UI-UX/onboarding-tutorials-and-cognitive-ease|Onboarding, Tutorials & Cognitive Ease]]
  - [[10-Atoms/11-Game-Concepts/08-UI-UX/accessibility-and-assist-modes|Accessibility & Assist Modes]]
  - [[10-Atoms/11-Game-Concepts/03-Player-Psychology/attentional-hierarchy-and-cognitive-load|Attentional Hierarchy & Cognitive Load]]
  - [[10-Atoms/11-Game-Concepts/03-Player-Psychology/loss-aversion-and-endowment-effect|Loss Aversion & Item Hoarding]]
  - [[10-Atoms/11-Game-Concepts/05-Level-Spatial/puzzle-design-and-lock-key-logic|Shortcuts & Safety Nets in Level Design]]
- **Cầu nối Đa ngành:**
  - [[10-Atoms/13-Foundational-Sciences/Physics-HCI/human-information-processing-thresholds|Fitts's Law & Human Information Processing]]
  - `[[HCI - Articulatory and Semantic Distance (Donald Norman)]]`
- **Case study phân tích:**
  - `[[Case Study - The Witcher 3 (Post-Launch UI Overhaul)]]`
  - `[[Case Study - Monster Hunter World (In-Game Knowledge Systems)]]`

## Đối chiếu trường phái & Nguồn gốc

| Tác giả / Nguồn | Trọng tâm / Định nghĩa riêng | Tọa độ |
|---|---|---|
| **Design Doc** · *What's the Deal with Fast Travel?* | Fast travel chỉ có nghĩa khi di chuyển tốn thời gian và không gian. Trước khi cắt chi phí đó, phải hỏi nó được đặt vào để làm gì. | [[20-Sources/Video-Essays-and-Talks/design-doc-video-series\|Design Doc]] · [`2:21`](https://www.youtube.com/watch?v=eDSL6fNk758&t=141s) |
| **Design Doc** · *What's the Deal with Fast Travel?* | Phổ giải pháp: teleport, mạng lưới có phí, shortcut trong level design, làm cho việc di chuyển tự nó vui. | [[20-Sources/Video-Essays-and-Talks/design-doc-video-series\|Design Doc]] · [`8:30`](https://www.youtube.com/watch?v=eDSL6fNk758&t=510s) |
| **Design Doc** · *How Can You Make Backtracking Fun?* | Backtracking nhàm là lỗi thiết kế nhiệm vụ (fetch quest không có gì mới), không phải lỗi địa lý. | [[20-Sources/Video-Essays-and-Talks/design-doc-video-series\|Design Doc]] · [`2:46`](https://www.youtube.com/watch?v=wM4WF4MnZCc&t=166s) |
| **Design Doc** · *How Can I Stop Item Hoarding In Games?* | Minh bạch thông tin trong game (nơi rơi, tỉ lệ rơi) giảm bớt tích trữ và việc phải tra wiki. | [[20-Sources/Video-Essays-and-Talks/design-doc-video-series\|Design Doc]] · [`11:21`](https://www.youtube.com/watch?v=HT-Z03YVBPI&t=681s) |

- **Điểm hội tụ:** _(chưa có nguồn thứ hai để đối chiếu)_
- **Điểm va chạm (Tension):** _(chưa có)_
- **Góc nhìn áp dụng của tôi:** _(liên kết sang `50-Synthesis-and-My-Lenses/` khi đã chốt)_
