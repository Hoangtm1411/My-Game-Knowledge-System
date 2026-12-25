---
title: "Price Equilibrium & Arbitrage"
aliases:
  - Cân bằng Giá
  - Ăn chênh lệch giá
type: concept
section: 10-Atoms
status: scaffold
reviewed: false
tags: [economics, markets]
sources:
  - "Michael Sellers – Advanced Game Design (2018)"
  - "Jesse Schell – The Art of Game Design, 3rd ed. (2020)"
created: 2026-11-29
updated: 2026-12-25
---

# Price Equilibrium & Arbitrage

↑ [[10-Atoms/13-Foundational-Sciences/Economics-Markets/{index}|Economics & Market Systems]]

> [!abstract] Tóm tắt cốt lõi
> **Giá cân bằng** hình thành khi nhiều người mua và bán gặp nhau đủ thường xuyên. **Ăn chênh lệch giá** (*arbitrage*) là mua ở chỗ rẻ rồi bán ngay ở chỗ đắt. Ngoài đời, việc này kéo giá các nơi lại gần nhau. Trong game có NPC tiền vô hạn và kho vô hạn, chênh lệch không bao giờ khép lại, nên nó thành **máy in tiền**.

---

## Giá hình thành thế nào
- **Giá không phải giá trị.** Giá trị là món đồ giúp được bao nhiêu, giá là con số người ta chịu trả. Tách hai cột này trong bảng tính.
- **Mỗi người định giá khác nhau.** Người thừa gỗ thiếu bánh mì và người thừa bánh mì thiếu gỗ đều có lợi khi đổi. Không có khác biệt đó thì không có giao dịch.
- **Nhiều giao dịch, giá ổn định.** Ít giao dịch thì một người cũng đẩy được giá.
- **Khóa giá cố định** cho sự nhất quán nhưng biến chợ thành máy bán hàng.

## Khi chênh lệch thành lỗ hổng
Năm 1987, thế giới ảo *Habitat* thấy lượng tiền tăng gấp năm sau một đêm mà không có lỗi phần mềm nào. Một máy bán búp bê giá 75, trong khi tiệm khác thu mua giá 100. Người chơi mua hết búp bê, bán lấy lời, rồi lặp lại trò đó với quả cầu pha lê có khoảng lời lớn hơn nhiều.

**Điều kiện để thành máy in tiền:** bên mua là NPC, có tiền vô hạn, và giá không giảm khi bị bán dồn.

## Làm chợ sống mà không vỡ
- **Đặt sàn và trần.** Chợ xuất khẩu NPC thu mua giá thấp làm sàn, chợ nhập khẩu NPC bán giá cao làm trần. Người chơi tự do định giá ở giữa.
- **Buộc sàn và trần vào cùng một công thức độ hiếm,** ví dụ sàn 50% và trần 200% giá trị. Đồ càng hiếm thì khoảng tự do càng rộng. Các tỉ lệ này phải chỉnh qua playtest.
- **Cho giá NPC phản ứng:** bị bán nhiều thì mua rẻ dần.
- **Quét chênh lệch tự động:** liệt kê mọi cặp điểm bán và điểm mua, báo động nếu giá mua của NPC cao hơn giá bán ở bất kỳ đâu.

## Bẫy thường gặp
- Kiểm tra từng cửa hàng riêng lẻ. Lỗ hổng luôn nằm **giữa** hai cửa hàng.
- Chặn hết chênh lệch. Buôn đường dài có rủi ro và thời gian là lối chơi hay, chỉ chênh lệch **tức thì và không rủi ro** mới phá kinh tế.
- Siết quá tay để chống lạm phát, làm chợ [[10-Atoms/13-Foundational-Sciences/Economics-Markets/economic-stagnation-and-hoarding|đình trệ]].

---

## Đối chiếu trường phái & Nguồn gốc

| Tác giả / Nguồn | Trọng tâm / Định nghĩa riêng | Tọa độ |
| :--- | :--- | :--- |
| **Michael Sellers** · *Advanced Game Design* | Cung cầu trong kinh tế game, vụ *Habitat*, và kênh giá có sàn, có trần. | [[20-Sources/Books-and-Courses/michael-sellers-advanced-game-design\|Sellers]] *(tr. 243–248, 332–347)* |
| **Jesse Schell** · *The Art of Game Design* | Kinh tế trong game cần hai lựa chọn có ý nghĩa: kiếm bằng cách nào và tiêu vào đâu. | [[20-Sources/Books-and-Courses/jesse-schell-the-art-of-game-design\|Schell]] *(Ch. 13, PDF tr. 408–409)* |

- **Điểm hội tụ:** giá chỉ đáng quan tâm khi nó tạo ra quyết định cho người chơi.
- **Điểm va chạm (Tension):** _(chưa có)_
- **Góc nhìn áp dụng của tôi:** _(liên kết sang `50-Synthesis-and-My-Lenses/` khi đã chốt)_

---

## 🔗 Liên kết liên quan
- [[10-Atoms/11-Game-Concepts/01-Systems-Economy/virtual-faucets-drains-and-inflation|Virtual Faucets, Drains & Inflation]]
- [[10-Atoms/11-Game-Concepts/01-Systems-Economy/system-engines-economies-ecologies|Engines, Economies & Ecologies]]
- [[10-Atoms/11-Game-Concepts/06-Balancing-Math/progression-curves-and-diminishing-returns|Progression Curves & Diminishing Returns]]
