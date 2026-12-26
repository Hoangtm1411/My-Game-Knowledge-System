---
title: "Visual Landmarks & Weaning Guidance"
type: concept
section: 10-Atoms
pillar: "05"
status: scaffold
reviewed: false
tags: [game-design, level-design, visual-clarity, tutorials]
sources:
  - "Masahiro Sakurai on Creating Games (C-10, F-1, F-2, F-3)"
  - "Peter Field – Spatial Communication in Level Design (Develop Digital, YouTube, 2020)"
created: 2026-11-29
updated: 2026-12-27
---

# Visual Landmarks & Weaning Guidance

↑ [[10-Atoms/11-Game-Concepts/05-Level-Spatial/{index}|05 · Level Design & Spatial Aesthetics]]

> [!abstract] Tóm tắt cốt lõi
> **Visual Landmarks** (điểm mốc thị giác) và **Weaning Guidance** (dẫn dắt rồi giảm dần trợ giúp) giúp người chơi định hướng không gian và tự học luật chơi trực tiếp qua hình ảnh màn chơi — thay vì phải đọc tường chữ hướng dẫn hay phụ thuộc vào mũi tên chỉ đường.

---

## Nguyên lý phân cấp thị giác trong không gian chơi

### 1. Tách bạch tuyệt đối vật thể có Collision với hậu cảnh
- Trong góc nhìn phối cảnh 3D hoặc cảnh nền giàu chi tiết, ranh giới mặt sàn đứng được và chướng ngại vật rất dễ hòa lẫn vào phần trang trí.
- **Quy tắc nền tảng:** Đẩy cao độ tương phản, độ nét viền và độ bão hòa cho những đối tượng có tương tác/va chạm (*collision*); đồng thời chủ động làm dịu độ tương phản, độ sáng và mật độ chi tiết ở hậu cảnh không va chạm để người chơi không bao giờ phải đoán xem chân mình đang đứng ở đâu.

### 2. Dẫn mắt bằng ánh sáng phản xạ thay vì chỉ tô màu vật thể
- Mắt người không đọc "màu gốc" (*albedo*) của đồ vật mà đọc **ánh sáng phản xạ**, độ tương phản sáng–tối và bóng đổ.
- Đặt nguồn sáng hướng về cửa thoát, vật phẩm quan trọng hoặc điểm mốc lớn (*weenies / landmarks*) giúp định hướng người chơi một cách vô thức mà không cần giao diện nhắc nhở.

### 3. Phân bổ mật độ chi tiết theo vùng tập trung của mắt
- Ngân sách đồ họa và khả năng chú ý của người chơi đều có hạn.
- Cần tập trung độ rõ và chi tiết vào **vùng mắt thực sự nhìn** (khu vực nhân vật, sàn tương tác, tâm khung hình) và tiết giảm các phần rìa hoặc bệ móng thường khuất tầm nhìn.

---

## Dẫn dắt tự nhiên & Giảm dần trợ giúp (Weaning)

Thay vì nhốt người chơi vào phòng tập đánh hình nộm rồi bật liên tiếp bảng chữ hướng dẫn, màn chơi có thể dạy luật theo 3 bước giảm dần:

1. **Giới thiệu an toàn trong thực địa:** Đặt ngay một tình huống đơn giản, không có hình phạt nặng để người chơi tự thử thao tác (ví dụ xếp vật phẩm thu thập thành đường dẫn quỹ đạo nhảy hoặc hình nút bấm).
2. **Gợi ý môi trường thay cho chữ:** Dùng ánh sáng, màu sắc nhất quán, vật thể lặp lại để người chơi tự nhận ra quy luật.
3. **Tháo giàn giáo (Weaning):** Khi người chơi đã nắm quy tắc, bỏ dần gợi ý trực quan và nâng dần độ phức tạp hoặc ghép chung với cơ chế khác để kiểm tra khả năng vận dụng.

---

## Nguồn & Đối chiếu

- **Masahiro Sakurai:** Bàn về tách bạch vật thể có *collision* trong *Smash Bros.* ([F-2](https://www.youtube.com/watch?v=FfPN4ZGgBpo)), vẽ ánh sáng phản xạ ([F-1](https://www.youtube.com/watch?v=FuAtKjEuck8)), phân bổ chi tiết theo vùng nhìn ([F-3](https://www.youtube.com/watch?v=NBXt-Uq7dHg)) và dạy thao tác tự nhiên qua màn chơi như *Donkey Kong Country 3* ([C-10](https://www.youtube.com/watch?v=Xz53DEwuAcU)) — xem chi tiết tại [[20-Sources/Video-Essays-and-Talks/masahiro-sakurai-on-creating-games|Masahiro Sakurai on Creating Games (C-10, F-1, F-2, F-3)]].
- **Peter Field (Media Molecule):** đặt người chơi và mục tiêu trước rồi mới dàn đường nhìn [`2:16`](https://www.youtube.com/watch?v=AKeUZVikPV8&t=136s); hút mắt bằng chuyển động, tương phản sáng và âm thanh [`12:51`](https://www.youtube.com/watch?v=AKeUZVikPV8&t=771s); hình khối quen thuộc như cửa, bậc thang, cửa sổ tự nói cách dùng [`15:48`](https://www.youtube.com/watch?v=AKeUZVikPV8&t=948s); và chủ động để người chơi lạc một chút [`31:50`](https://www.youtube.com/watch?v=AKeUZVikPV8&t=1910s). Xem [[20-Sources/Video-Essays-and-Talks/small-creators-game-design-essays|Tản mạn]].
- **Điểm va chạm (Tension):** Sakurai muốn người chơi **không bao giờ phải đoán** mặt sàn ở đâu, còn Field coi lạc đường có chừng mực là một phần của khám phá. Hai ý hợp nhau khi tách lớp: thao tác phải rõ, lộ trình có thể mơ hồ.

---

## 🔗 Liên kết liên quan
- [[10-Atoms/11-Game-Concepts/04-Narrative/indirect-control-and-environmental-storytelling|Indirect Control & Environmental Storytelling]]
- [[10-Atoms/11-Game-Concepts/05-Level-Spatial/four-step-level-design-kishotenketsu|Four-Step Level Design (Kishōtenketsu)]]
- [[40-Case-Studies-and-Analysis/Game-Case-Studies/case-study-zelda-breath-of-the-wild|Case Study – Zelda: Breath of the Wild]]
