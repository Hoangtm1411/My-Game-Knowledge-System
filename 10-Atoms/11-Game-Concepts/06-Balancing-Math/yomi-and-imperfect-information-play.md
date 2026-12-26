---
title: "Yomi & Imperfect Information"
aliases:
  - Yomi
  - Đọc vị đối thủ
  - Thông tin không hoàn hảo
type: concept
section: 10-Atoms
pillar: "06"
status: scaffold
reviewed: false
tags: [game-design, balancing, math]
sources:
  - "David Sirlin – Playing to Win: Spies of the Mind (sirlin.net)"
  - "Fractal Philosophy – Rock Paper Scissors 2 (YouTube, 2026)"
  - "Surnex – Once you see this, You'll see Competitive Games Differently (YouTube, 2026)"
  - 'GenIsTalking – A Better Definition of "Fair" (YouTube, 2026)'
  - "Eddventure – Could There Ever Be a Fourth Core Character Class? (YouTube, 2024)"
created: 2026-11-29
updated: 2026-12-27
---

# Yomi & Imperfect Information

↑ [[10-Atoms/11-Game-Concepts/06-Balancing-Math/{index}|Game Balancing & Decision Math]]

> [!abstract] Tóm tắt cốt lõi
> **Yomi** (tiếng Nhật, nghĩa là "đọc") là đoán đúng điều đối thủ sắp làm. Nó chỉ có đất sống khi hai bên quyết định **cùng lúc** hoặc giấu một phần thông tin. Oẳn tù tì trần trụi chỉ là may rủi. Nó thành trò đọc vị khi người chơi có **manh mối** để đoán và **cái giá khác nhau** cho mỗi lần đoán sai.

---

## Các lớp đọc vị

| Lớp | Suy nghĩ | Nước đi |
| :-: | :--- | :--- |
| **0** | "Chiêu này mạnh nhất" | Dùng chiêu mạnh A |
| **1** | "Hắn sẽ dùng A" | Dùng B để khắc A |
| **2** | "Hắn biết tôi chờ A" | Dùng C để khắc B |
| **3** | "Hắn đoán tôi dùng C" | Dùng D để khắc C |
| **4** | Quay về A, vì A lại thắng D | Vòng khép kín |

Vì vòng khép lại, người thiết kế chỉ cần xây **tới lớp 3**. Thêm nữa chỉ làm rối.

## Ba thứ biến may rủi thành đọc vị
1. **Phần thưởng lệch nhau.** Phải có một nước đi hấp dẫn rõ rệt để cả hai cùng biết nó đang nằm trong đầu đối phương.
2. **Kênh thông tin.** Lịch sử các ván trước, tài nguyên còn lại, vị trí đứng, lời nói dối. Câu "tôi sẽ ra búa" đã đổi câu hỏi từ *ra gì* thành *tin hay không*.
3. **Đủ nhiều lần gặp.** Một ván là tung xúc xắc. Ba, năm ván bắt đầu lộ thói quen.

### Ví dụ: bảng lợi ích bị lệch
Phòng thủ trước một đòn quật và một đòn đánh, các con số là máu của ta thay đổi:

| | Địch quật | Địch đánh |
| :--- | :-: | :-: |
| **Ta đỡ** | −15 | 0 |
| **Ta nhảy lùi** | 0 | −30 |

Nhảy lùi sai đắt gấp đôi đỡ sai, nên người chơi nghiêng về đỡ, và địch biết điều đó nên quật nhiều hơn. Trò đọc vị sinh ra từ chính độ lệch này. *(Số minh họa của vault.)*

## Thiết kế cho đọc vị
- **Giữ mạng lựa chọn nhỏ.** Nhiều lựa chọn hơn không làm trò đọc vị sâu hơn, chỉ khó nhớ hơn.
- **Phạt vừa phải khi đoán sai.** Một lần đoán sai mà thua cả trận thì người chơi thấy may rủi.
- **Phân biệt lúc đoán và lúc phản ứng.** Người chơi giỏi biết đâu là tình huống phải đoán, rồi chọn phương án che được nhiều khả năng nhất hoặc mất ít nhất khi sai.
- **Vai trinh sát** chỉ có giá trị khi game thật sự giấu thông tin.

## Bẫy thường gặp
- Máy ra đòn ngẫu nhiên không tạo được yomi. Không có ý định thì không có gì để đọc.
- Khi khả năng của đối thủ đã được lập thành bảng xác suất, trò đọc vị biến thành bài toán tối ưu.

---

## Đối chiếu trường phái & Nguồn gốc

| Tác giả / Nguồn | Trọng tâm / Định nghĩa riêng | Tọa độ |
| :--- | :--- | :--- |
| **David Sirlin** · *Playing to Win* | Mô hình các lớp yomi; chỉ cần hỗ trợ tới lớp 3; nếu mọi nước mạnh ngang nhau thì đọc vị sụp đổ. | [Spies of the Mind (bản lưu)](https://www.gwern.net/docs/www/www.sirlin.net/c86d4e92f616d6acbf8c65cd5c57484967b1d6eb.html) |
| **Fractal Philosophy** · *Rock Paper Scissors 2* | Oẳn tù tì là trò dự đoán; làm nó hay hơn bằng cách thêm nguồn tin và đổi kiểu dự đoán, không bằng thêm lựa chọn. | [[20-Sources/Video-Essays-and-Talks/small-creators-game-design-essays\|Tản mạn]] · [`7:18`](https://www.youtube.com/watch?v=r2whuz6tkb0&t=438s) [`9:06`](https://www.youtube.com/watch?v=r2whuz6tkb0&t=546s) [`10:19`](https://www.youtube.com/watch?v=r2whuz6tkb0&t=619s) [`11:41`](https://www.youtube.com/watch?v=r2whuz6tkb0&t=701s) [`12:07`](https://www.youtube.com/watch?v=r2whuz6tkb0&t=727s) |
| **Surnex** · *Micro, meso, macro* | Đọc người là một tầng kỹ năng riêng (*meso*): thứ mà kẻ nhìn trộm màn hình phá được, còn aimbot thì không. | [[20-Sources/Video-Essays-and-Talks/small-creators-game-design-essays\|Tản mạn]] · [`2:15`](https://www.youtube.com/watch?v=NgHvdCcmQ4o&t=135s) [`5:59`](https://www.youtube.com/watch?v=NgHvdCcmQ4o&t=359s) |
| **GenIsTalking** · *A Better Definition of "Fair"* | Trong game đối kháng không thể phản ứng với mọi thứ; kỹ năng là quản lý hậu quả khi đoán sai. | [[20-Sources/Video-Essays-and-Talks/small-creators-game-design-essays\|Tản mạn]] · [`7:19`](https://www.youtube.com/watch?v=ZNVC_ZRi4NI&t=439s) |
| **Eddventure** · *Lớp nhân vật thứ tư* | Thông tin có thể là trụ sức mạnh thứ tư, và nó kéo theo cả một nhánh chống trinh sát. | [[20-Sources/Video-Essays-and-Talks/small-creators-game-design-essays\|Tản mạn]] · [`15:04`](https://www.youtube.com/watch?v=IcZeFfT9ycM&t=904s) [`17:44`](https://www.youtube.com/watch?v=IcZeFfT9ycM&t=1064s) |

- **Điểm hội tụ:** chiều sâu nằm ở **thông tin**, không ở số lượng nước đi.
- **Điểm va chạm (Tension):** Sirlin đòi các nước **lệch** giá trị, còn Fractal Philosophy bắt đầu từ một mạng **cân** hoàn toàn. Hai ý nằm ở hai tầng: mạng khắc chế nên cân, nhưng cái giá của từng tình huống nên lệch.
- **Góc nhìn áp dụng của tôi:** _(liên kết sang `50-Synthesis-and-My-Lenses/` khi đã chốt)_

---

## 🔗 Liên kết liên quan
- [[10-Atoms/11-Game-Concepts/06-Balancing-Math/transitive-vs-intransitive-relationships|Transitive vs. Intransitive]]
- [[10-Atoms/11-Game-Concepts/06-Balancing-Math/dominant-strategies-and-counterplay|Dominant Strategies & Counterplay]]
- [[10-Atoms/11-Game-Concepts/06-Balancing-Math/frame-data-and-animation-priority|Frame Data & Animation Priority]]
- [[40-Case-Studies-and-Analysis/Game-Case-Studies/case-study-street-fighter-ii|Case Study – Street Fighter II]]
