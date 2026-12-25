---
title: "Stocks, Flows & Buffer Thresholds"
aliases:
  - Kho, Dòng chảy và Ngưỡng đệm
type: concept
section: 10-Atoms
status: scaffold
reviewed: false
tags: [cybernetics, systems-theory]
sources:
  - "Michael Sellers – Advanced Game Design (2018)"
created: 2026-11-29
updated: 2026-12-25
---

# Stocks, Flows & Buffer Thresholds

↑ [[10-Atoms/13-Foundational-Sciences/Cybernetics-Systems/{index}|Cybernetics & Systems Theory]]

> [!abstract] Tóm tắt cốt lõi
> Mọi hệ có tài nguyên đều vẽ được bằng vài ký hiệu: **nguồn** bơm vào, **kho** giữ lại, **ống xả** lấy đi, và các **dòng chảy** nối chúng. Kho làm hệ thống có **trí nhớ** và **độ trễ**. Kho to thì hệ êm nhưng phản ứng chậm, kho nhỏ thì nhạy nhưng dễ vỡ.

---

## Bộ ký hiệu

| Bộ phận | Việc nó làm | Ví dụ trong game |
| :--- | :--- | :--- |
| **Nguồn** (*source*) | Sinh tài nguyên | Mỏ vàng, quái rơi tiền |
| **Kho** (*stock*) | Giữ một lượng, có thể có trần | Thanh máu, túi đồ, ví |
| **Ống xả** (*sink*) | Xóa tài nguyên khỏi hệ | Phí sửa đồ, đạn đã bắn |
| **Bộ chuyển** (*converter*) | Đổi tài nguyên này thành tài nguyên khác | Lò rèn: quặng thành kiếm |
| **Bộ quyết định** (*decider*) | Rẽ dòng theo điều kiện | "Nếu kho đầy thì ngừng khai thác" |
| **Dòng chảy** (*flow*) | Lượng trên đơn vị thời gian | 5 vàng mỗi giây |

Phân biệt hai con số hay bị lẫn: **kho** là "đang có bao nhiêu", **dòng** là "mỗi giây thêm bớt bao nhiêu". Bồn tắm đầy dần khi vòi chảy mạnh hơn lỗ thoát, dù cả hai đang chạy.

## Kho là bộ đệm
- **Trần kho** biến một dòng chảy đều thành quyết định: đầy rồi thì phải tiêu, nếu không sẽ phí.
- **Độ trễ:** đổi dòng vào hôm nay, mức kho rất lâu mới đổi rõ. Người chỉnh nóng vội sẽ chỉnh quá tay rồi phải chỉnh ngược.
- **Ngưỡng:** gắn sự kiện vào mức kho, như máu dưới 20% thì đổi nhạc, để con số thành cảm giác.
- **Bền hay giòn:** hệ bền chịu được cú lệch lớn rồi tự về. Hệ giòn hoạt động đẹp tới khi vượt ngưỡng thì gãy. Khóa cứng mọi giá trị cũng là một dạng giòn.

## Cách dùng
1. Vẽ hệ bằng sáu ký hiệu trên trước khi mở bảng tính.
2. Kiểm tra mỗi kho có cả đường vào và đường ra. Kho chỉ có vào sẽ gây lạm phát.
3. Chạy thử trên giấy năm phút chơi, ghi mức kho từng phút.
4. Tìm kho nào chạm 0 hoặc chạm trần, đó là chỗ người chơi cảm thấy có chuyện.

Phần áp dụng chi tiết cho kinh tế game nằm ở [[10-Atoms/11-Game-Concepts/01-Systems-Economy/virtual-faucets-drains-and-inflation|Virtual Faucets, Drains & Inflation]].

---

## Đối chiếu trường phái & Nguồn gốc

| Tác giả / Nguồn | Trọng tâm / Định nghĩa riêng | Tọa độ |
| :--- | :--- | :--- |
| **Michael Sellers** · *Advanced Game Design* | Giới thiệu bộ ký hiệu, ví dụ bồn tắm và *Ultima Online*, rồi hệ bền và hệ giòn. | [[20-Sources/Books-and-Courses/michael-sellers-advanced-game-design\|Sellers]] *(tr. 54–57, 221–224, 250–251)* |

- **Điểm hội tụ:** _(chưa có nguồn thứ hai để đối chiếu; Donella Meadows là nguồn gốc nên đọc thêm)_
- **Điểm va chạm (Tension):** _(chưa có)_
- **Góc nhìn áp dụng của tôi:** _(liên kết sang `50-Synthesis-and-My-Lenses/` khi đã chốt)_

---

## 🔗 Liên kết liên quan
- [[10-Atoms/11-Game-Concepts/01-Systems-Economy/system-dynamics-and-parts|System Dynamics & Parts]]
- [[10-Atoms/11-Game-Concepts/01-Systems-Economy/interconnected-production-chains|Interconnected Production Chains]]
- [[10-Atoms/13-Foundational-Sciences/Economics-Markets/economic-stagnation-and-hoarding|Economic Stagnation & Hoarding]]
