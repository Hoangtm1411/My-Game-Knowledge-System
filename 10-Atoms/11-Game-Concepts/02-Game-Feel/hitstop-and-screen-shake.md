---
title: "Hitstop"
aliases:
  - Hitstop & Screen Shake
  - Dừng hình khi va chạm
  - Hit Pause
type: concept
section: 10-Atoms
pillar: "02"
status: scaffold
reviewed: false
tags: [game-design, game-feel, kinesthetics]
sources:
  - "Masahiro Sakurai on Creating Games (D-1, D-4)"
created: 2026-11-29
updated: 2026-12-25
---

# Hitstop

↑ [[10-Atoms/11-Game-Concepts/02-Game-Feel/{index}|02 · Game Feel & Kinesthetics]]

> [!abstract] Tóm tắt cốt lõi
> **Hitstop** là kỹ thuật tạm dừng hình trong vài frame ngay khoảnh khắc va chạm để truyền tải **trọng lượng** và **xung lực**. Nó không mô phỏng vật lý; nó cho mắt người chơi đủ thời gian ghi nhận cú đánh đã trúng và mạnh tới đâu.

---

## Cơ chế cốt lõi
- **Nguyên lý:** Tạm dừng chuyển động của nhân vật ra đòn và mục tiêu trúng đòn trong vài frame ngay tại thời điểm hitbox chạm hurtbox. Không có hitstop, vũ khí trông như chém xuyên qua không khí.
- **Tỷ lệ thời lượng:** Thời gian dừng tỷ lệ thuận với uy lực đòn đánh — đòn nhẹ chỉ cần 2–4 frame, đòn nặng có thể kéo dài 8–15 frame, còn các khoảnh khắc kết liễu cao trào (*Boss Stop* / *Finish Zoom*) có thể dừng dài hơn hẳn để não bộ kịp "tiêu hóa" cú chốt hạ.
- **Rung vi mô bất đối xứng:** Hitstop hiệu quả nhất không phải là đứng im tuyệt đối mà có thêm độ rung nhỏ (*micro-shake*), trong đó **mục tiêu chịu đòn rung mạnh hơn người ra đòn** để mắt phân biệt tức thì bên nào đang áp đảo.
- **Tư thế điểm chạm (*Attack Pose*):** Vì frame bị đóng băng sẽ lưu lại trong mắt người chơi lâu nhất, tư thế đúng khoảnh khắc đó cần có dáng (*silhouette*) rõ nét và phóng đại.

---

## Các bẫy thường gặp khi áp dụng

- **Hitstop làm đứt nhịp trong game đông người:** Trong game co-op hoặc đối kháng nhiều người chơi, dừng toàn bộ thế giới (*global hitstop*) vì đòn đánh của 1 người sẽ làm giật nhịp của tất cả người còn lại — lúc đó chỉ nên dừng cục bộ hai đối tượng tham gia va chạm (*local hitstop*).

---

## Nguồn & Đối chiếu

- **Masahiro Sakurai:** Phân tích chi tiết *Hitstop & Boss Stop* ([D-1](https://www.youtube.com/watch?v=OdVkEOzdCPw)) và rung bất đối xứng trong hitstop ([D-4](https://www.youtube.com/watch?v=tycbMSjDDLg)) — xem tại [[20-Sources/Video-Essays-and-Talks/masahiro-sakurai-on-creating-games|Masahiro Sakurai on Creating Games (D-1, D-4)]].

---

## 🔗 Liên kết liên quan
- [[10-Atoms/11-Game-Concepts/02-Game-Feel/screen-shake|Screen Shake]]
- [[10-Atoms/11-Game-Concepts/02-Game-Feel/sensory-polish-and-juice|Sensory Polish & Juice]]
- [[10-Atoms/11-Game-Concepts/06-Balancing-Math/frame-data-and-animation-priority|Frame Data & Animation Priority]]
- [[40-Case-Studies-and-Analysis/Game-Case-Studies/case-study-street-fighter-ii|Case Study – Street Fighter II]]
