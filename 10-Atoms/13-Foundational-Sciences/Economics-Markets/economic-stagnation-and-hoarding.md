---
title: "Economic Stagnation & Hoarding"
aliases:
  - Đình trệ kinh tế
  - Tích trữ
type: concept
section: 10-Atoms
status: scaffold
reviewed: false
tags: [economics, markets]
sources:
  - "Design Doc – How Can I Stop Item Hoarding In Games? (YouTube, 2020)"
  - "Michael Sellers – Advanced Game Design (2018)"
  - "Econlib – Saving is not a… (2016)"
created: 2026-11-29
updated: 2026-12-27
---

# Economic Stagnation & Hoarding

↑ [[10-Atoms/13-Foundational-Sciences/Economics-Markets/{index}|Economics & Market Systems]]

> [!abstract] Tóm tắt cốt lõi
> **Tích trữ** (*hoarding*) là giữ tài nguyên lại vì sợ sau này thiếu. **Đình trệ** (*stagnation*) là khi nhiều người cùng làm vậy, hoặc luật quá siết, nên **không còn ai trao đổi**: tiền và đồ vẫn còn đó nhưng đứng yên. Lạm phát là bệnh của dòng chảy quá mạnh, đình trệ là bệnh của dòng chảy tắc.

---

## Từ một người giữ tới cả hệ đứng

```mermaid
flowchart LR
    A["Thấy khan hiếm"] --> B["Giữ lại, không tiêu"]
    B --> C["Ít giao dịch"]
    C --> D["Khó mua thứ cần"]
    D --> A
```

Đây là một [[10-Atoms/11-Game-Concepts/01-Systems-Economy/positive-and-negative-feedback-loops|vòng phản hồi dương]]: ai cũng làm điều hợp lý cho riêng mình, và cả hệ cùng thiệt.

**Tích trữ khác tiết kiệm.** Tiết kiệm có đích, như để dành mua thanh kiếm, nên cuối cùng vẫn tiêu. Tích trữ không có đích, nên tài nguyên coi như đã rời khỏi hệ.

## Hai bệnh, hai cách chữa

| | Lạm phát | Đình trệ |
| :--- | :--- | :--- |
| **Dấu hiệu** | Giá leo thang, tiền thành giấy | Chợ vắng, ít đơn, đồ nằm trong kho |
| **Nguyên nhân** | Nguồn vào nhiều hơn đường ra | Siết quá tay, hoặc không ai thấy đổi là có lợi |
| **Đo bằng** | Giá trung bình theo tuần | **Tốc độ lưu thông:** mỗi đồng tiền đổi chủ mấy lần một tuần |
| **Chữa bằng** | Thêm đường ra | Thêm lý do để đổi, hạ phí, tăng nguồn vào |

Chữa lạm phát quá tay thường tạo ra đình trệ, nên phải theo dõi cả hai con số cùng lúc.

## Trong game một người chơi
Hoarding là đình trệ thu nhỏ: người chơi qua màn cuối với 99 bình máu chưa mở. Bảy đòn bẩy, xếp từ nhẹ tới mạnh:

| Đòn bẩy | Vì sao có tác dụng | Ví dụ |
| :--- | :--- | :--- |
| **Nói rõ độ hiếm và nơi rơi** | Hết đoán mò, hết sợ | *Monster Hunter World* |
| **Phát đều tay** | Tin rằng sẽ còn nữa | *Resident Evil 4* |
| **Giới hạn kho** | Đầy rồi thì phải dùng hoặc bỏ | *Shin Megami Tensei IV* |
| **Đến nhanh đi nhanh** | Ép đổi qua đổi lại | Đạn trong *DOOM* 2016 |
| **Đồ hết hạn** | Giữ lại cũng mất | *Don't Starve* |
| **Chơi theo lượt** | Hết lượt là mất, để dành vô nghĩa | Roguelike |
| **Bỏ hẳn đồ tiêu hao** | Không còn gì để giữ | *Xenoblade* |

## Trong game nhiều người chơi
- **Tạo khác biệt:** hai người có cùng nhu cầu và cùng nguồn thì không có lý do để đổi.
- **Giảm ma sát:** chợ dễ tìm, phí thấp, giá tham khảo rõ.
- **Cho tài nguyên mục dần hoặc tốn phí giữ,** để đứng yên cũng mất tiền.
- **Mở nhu cầu theo đợt:** sự kiện hoặc công trình chung hút đúng thứ đang ứ.

## Bẫy thường gặp
- **Gắn sức mạnh vào lượng đồ đang giữ.** Hệ *junction* của *Final Fantasy VIII* cộng chỉ số theo số phép tích được, nên dùng phép là tự làm mình yếu đi.
- **Trao vật phẩm quá mạnh mà không nói lúc nào nên dùng.** Người chơi sẽ chờ một lúc "xứng đáng" không bao giờ tới.
- **Chữa bằng cách phát thêm đồ.** Nếu gốc là nỗi sợ thì kho chỉ to thêm.

---

## Đối chiếu trường phái & Nguồn gốc

| Tác giả / Nguồn | Trọng tâm / Định nghĩa riêng | Tọa độ |
|---|---|---|
| **Design Doc** · *How Can I Stop Item Hoarding In Games?* | Hoarding trong game là né dùng tài nguyên có hạn vì sợ thiếu. Gốc rễ là sự khan hiếm được cảm nhận. | [[20-Sources/Video-Essays-and-Talks/design-doc-video-series\|Design Doc]] · [`2:41`](https://www.youtube.com/watch?v=HT-Z03YVBPI&t=161s) |
| **Design Doc** · *How Can I Stop Item Hoarding In Games?* | Đòn bẩy chữa: giới hạn kho, nhịp phát vật phẩm đều, ép tiêu dùng, minh bạch thông tin, run-based, đồ hết hạn, bỏ consumable. | [[20-Sources/Video-Essays-and-Talks/design-doc-video-series\|Design Doc]] · [`6:21`](https://www.youtube.com/watch?v=HT-Z03YVBPI&t=381s) |
| **Michael Sellers** · *Advanced Game Design* | Đình trệ xảy ra khi siết quá tay tới mức không ai thấy trao đổi có lợi. Nhìn nó qua tốc độ lưu thông của tiền. | [[20-Sources/Books-and-Courses/michael-sellers-advanced-game-design\|Sellers]] *(tr. 248, 342–344)* |
| **Econlib** (blog kinh tế học) | Tách tiết kiệm khỏi tích trữ: tích trữ là tăng nhu cầu giữ tiền và làm chi tiêu của cả nền kinh tế co lại. | [Econlib, 2016](https://www.econlib.org/archives/2016/08/saving_is_not_a.html) |

- **Điểm hội tụ:** cả ba coi tài nguyên đứng yên là vấn đề của **luồng**, không phải của số lượng.
- **Điểm va chạm (Tension):** Design Doc chữa từ phía **tâm lý** một người chơi (bớt sợ thiếu). Sellers chữa từ phía **cấu trúc** (làm cho việc đổi có lời). Game một người nghiêng về cách đầu, chợ người chơi nghiêng về cách sau.
- **Góc nhìn áp dụng của tôi:** _(liên kết sang `50-Synthesis-and-My-Lenses/` khi đã chốt)_

---

## 🔗 Liên kết liên quan
- [[10-Atoms/11-Game-Concepts/01-Systems-Economy/virtual-faucets-drains-and-inflation|Virtual Faucets, Drains & Inflation]]
- [[10-Atoms/13-Foundational-Sciences/Economics-Markets/price-equilibrium-and-arbitrage|Price Equilibrium & Arbitrage]]
- [[10-Atoms/13-Foundational-Sciences/Cybernetics-Systems/stocks-flows-and-buffer-thresholds|Stocks, Flows & Buffer Thresholds]]
- [[10-Atoms/11-Game-Concepts/03-Player-Psychology/loss-aversion-and-endowment-effect|Loss Aversion & Endowment Effect]]
