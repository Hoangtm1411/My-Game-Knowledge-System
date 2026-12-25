---
title: "Fagerholt & Lorentzon – Beyond the HUD (Source Map)"
aliases:
  - Beyond the HUD
  - Luận văn Beyond the HUD
  - Diegetic UI thesis
type: source
section: 20-Sources
status: blueprint
reviewed: false
tags: [source, paper, game-design, ui-ux, immersion]
author: "Erik Fagerholt, Magnus Lorentzon"
edition_or_year: "Luận văn thạc sĩ, Chalmers University of Technology (2009)"
sources:
  - "Erik Fagerholt & Magnus Lorentzon – Beyond the HUD (Master of Science Thesis, Chalmers University of Technology, 2009)"
created: 2026-12-25
updated: 2026-12-25
---

# Fagerholt & Lorentzon – Beyond the HUD (Source Map)

↑ [[20-Sources/Books-and-Courses/{index}|Books & Courses MOC]]

> **Luận điểm trung tâm:** Bỏ HUD không tự động làm game nhập vai hơn. Thông tin trong game bắn súng góc nhìn thứ nhất (FPS) có thể đặt ở nhiều vị trí, tùy nó có thuộc hư cấu và có nằm trong không gian 3D hay không. Chọn vị trí nào phải tùy vào loại game.

> [!info] Phạm vi nạp
> **Mức 1** (1 file). Bản quyền thuộc hai tác giả, Chalmers chỉ có quyền đăng phi thương mại và luận văn không có giấy phép mở, nên đây là bản tóm tắt diễn đạt lại, không chép nguyên văn. **Đã đọc trọn luận văn.** Tọa độ là số trang in trong luận văn.

## Bản đồ Cụm Nội dung (Source Map)

### Cụm 1 — UI trong FPS đang truyền tải gì *(tr. 30–34)*
- **Hai loại thông tin:** trạng thái game (bên trong nhân vật, bên ngoài nhân vật, hệ thống) và gợi ý hành động (*affordance*).
- **Thực trạng khảo sát:** gần 4/5 yếu tố UI là hình ảnh, âm thanh khoảng 14%, rung khoảng 9%. Phần lớn hình ảnh là lớp phủ 2D. Âm thanh và xúc giác còn nhiều chỗ trống.
- **Liên kết Atom:** [[10-Atoms/11-Game-Concepts/03-Player-Psychology/attentional-hierarchy-and-cognitive-load|Attention & Cognitive Load]] · [[10-Atoms/13-Foundational-Sciences/Physics-HCI/cross-modal-sensory-illusions|Cross-modal Illusions]]

### Cụm 2 — Không gian thiết kế UI *(tr. 51–52, 72–76)*

| Loại | Thuộc hư cấu? | Nằm trong không gian 3D? | Ví dụ |
|---|:-:|:-:|---|
| **Non-diegetic** | Không | Không | HUD truyền thống |
| **Geometric** (hình học) | Không | Có | Viền đồng đội trong *Left 4 Dead*, vật tô đỏ trong *Mirror's Edge* |
| **Meta-perception** | Thường không | Không | Viền đỏ, tiếng tim đập khi bị thương |
| **Meta-representation** | Có | Không | Điện thoại trong *GTA IV* |
| **Diegetic** | Có | Có | Giao diện trên bộ giáp trong *Dead Space*, bản đồ cầm tay trong *Far Cry 2* |

- **Signifier** là nhóm con của diegetic: khói, vệt máu. Người chơi phải tự suy ra ý nghĩa.
- **Hai loại meta khác nhau:** một loại bù tri giác mà người chơi thiếu, loại kia là đồ vật của câu chuyện được vẽ phẳng lên màn hình. Killzone 2 dùng vệt máu nên nằm giữa hai loại.
- **Mỗi loại có việc riêng:** non-diegetic hợp với số liệu chi tiết, còn diegetic mạnh khi thông tin vốn có lý do tồn tại trong thế giới game.
- **Liên kết Atom:** [[10-Atoms/11-Game-Concepts/08-UI-UX/quality-of-life-and-friction-reduction|Quality of Life]] · [[10-Atoms/11-Game-Concepts/08-UI-UX/diegetic-ui-and-information-channels|Diegetic UI & Channels]] · [[10-Atoms/11-Game-Concepts/04-Narrative/indirect-control-and-environmental-storytelling|Environmental Storytelling]]

### Cụm 3 — Nhập vai là gì *(tr. 58–61, 69–71)*
- **Định nghĩa của tác giả:** nhập vai là những lúc người chơi dùng tri giác, suy luận hoặc cảm xúc đời thật để chơi, thay vì tra theo luật.
- **Phá nhập vai nhanh nhất là sự bất nhất:** hàng rào này nhảy được, hàng rào giống hệt lại không. Thế giới không cần giống thật, chỉ cần giữ luật của nó.
- **Hai đường vào:** qua suy luận (thế giới nhất quán) và qua tri giác (cảm nhận như có mặt ở đó).
- **Sáu yếu tố chi phối:** mức cạnh tranh, sức thuyết phục của hư cấu, độ thật khi tương tác không gian, vai trò của định hướng, độ rõ của luật, và cảm giác chóng mặt (*vertigo*).
- **Liên kết Atom:** [[10-Atoms/11-Game-Concepts/03-Player-Psychology/magic-circle-and-endogenous-value|Magic Circle]] · [[10-Atoms/11-Game-Concepts/04-Narrative/ludonarrative-dissonance-and-harmony|Ludonarrative Harmony]]

### Cụm 4 — Bốn hướng dẫn thiết kế *(tr. 72–92)*
- **Biết không gian thiết kế** (tr. 72): cân nhắc mọi loại UI, không mặc định diegetic là tốt nhất.
- **Biết game của mình** (tr. 76–80): game cạnh tranh cần HUD rõ hoặc hình học, game kể chuyện hợp với diegetic và signifier. Có thể đổi luật cho khớp hư cấu, ví dụ thay lá cờ bằng giếng dầu.
- **Tạo quyền chủ động** (tr. 80–88): làm nổi hành động làm được, làm chìm hành động không làm được, gợi ý tăng dần khi cần. Ranh giới bản đồ nên có lý do trong thế giới, như vùng pháo kích của *Battlefield: Bad Company*.
- **Nối tri giác người chơi với nhân vật** (tr. 88–92): truyền trạng thái cơ thể nhân vật qua âm thanh và rung, và hỗ trợ định hướng.
- **Liên kết Atom:** [[10-Atoms/11-Game-Concepts/03-Player-Psychology/player-agency-and-autotelic-goals|Player Agency]] · [[10-Atoms/11-Game-Concepts/05-Level-Spatial/visual-landmarks-and-weaning-guidance|Visual Landmarks]] · [[10-Atoms/11-Game-Concepts/02-Game-Feel/tactile-metaphors-and-proprioception|Proprioception]] · [[10-Atoms/11-Game-Concepts/05-Level-Spatial/immersive-sim-and-spatial-permeability|Immersive Sim]]

## Phần bỏ qua / Chỉ lưu tên chương
- **Đã đọc, chỉ lưu tên:** lịch sử HUD (tr. 6–8), khảo sát từng game (tr. 34–45), vòng thiết kế đầu bị bỏ (tr. 53–58).

## Điểm đặc thù & Phản biện cá nhân
- **Sắc bén hơn các nguồn khác ở:** hệ tọa độ hai trục cho UI, lấp đúng khoảng trống về giao diện diegetic trong vault.
- **Giới hạn do chính tác giả nêu** (tr. 96–99): các hướng dẫn cuối chưa được kiểm chứng, chỉ ba trong sáu giả thuyết được thử, mỗi thử nghiệm 5 người, chỉ xét FPS console năm 2009 và không xét độ dễ dùng.
- **Kết quả đáng nhớ từ thử nghiệm** (tr. 62–66): cả 5 người thấy chơi không trợ giúp định hướng là trải nghiệm mạnh nhất, nhưng khi tắt gợi ý thì họ dùng ít kiểu di chuyển hơn hẳn. Không ai nói HUD làm hỏng trải nghiệm.
- **Cần đối chiếu thêm:** [[20-Sources/Books-and-Courses/jesse-schell-the-art-of-game-design|Schell]] đòi giao diện trong suốt nhờ người chơi quen tay, còn luận văn này hỏi thông tin có thuộc về thế giới game hay không. Hai câu hỏi khác nhau, một HUD phẳng vẫn có thể trong suốt theo Schell.
