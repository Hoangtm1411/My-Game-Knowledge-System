---
title: "Module 4 – Cốt truyện & Kể chuyện Phi tuyến tính (Levels 9–10)"
aliases:
  - Game Design Concepts Levels 9-10
  - Stories and Nonlinear Storytelling in Games
type: concept
section: 20-Sources
pillar: "10"
status: evergreen
reviewed: false
tags: [game-design, narrative, storytelling, nonlinear, branching, hero-journey, ludology]
sources:
  - "Ian Schreiber – Game Design Concepts, Levels 9–10 (2009), https://gamedesignconcepts.wordpress.com"
  - "Aristotle – Poetics"
  - "Robert McKee – Story"
  - "Joseph Campbell – The Hero with a Thousand Faces"
  - "Scott McCloud – Understanding Comics"
  - "Ernest Adams – Interactive Storytelling"
  - "Ludo School Library (https://lab.ludo.school)"
  - "Ian Schreiber – Các khái niệm thiết kế game (bản dịch tiếng Việt, Ludo School, CC BY 3.0), Level 9–10, tr. 170–214"
created: 2026-12-15
updated: 2026-12-19
---
# Module 4 – Cốt truyện & Kể chuyện Phi tuyến tính (Levels 9–10)
↑ [[20-Sources/Books-and-Courses/{index}|10 · Game Design Concepts (Ian Schreiber)]]

> [!abstract] Tóm tắt cốt lõi
> **Level 9** đặt cuộc tranh luận **Ludology vs. Narratology** lên bàn và rút ra các nguyên lý kể chuyện kinh điển từ Aristotle, Robert McKee, Joseph Campbell, Scott McCloud và Ernest Adams. **Level 10** đi thẳng vào kỹ thuật **kể chuyện phi tuyến tính (Nonlinear Storytelling)** đặc thù của game: 5 cấu trúc rẽ nhánh, góc nhìn, hệ thống cờ/thiện cảm nhân vật và cách giữ nguyên tính "chơi được".

## Level 9: Stories and Games (Cốt truyện & Trò chơi)

Trước Level 9, khóa học nhìn game theo góc độ **Ludology** (game là hệ thống luật, cốt truyện chỉ là lớp sơn ngoài). Level 9 mở sang góc độ **Narratology** (game là phương tiện kể chuyện) và tổng hợp 5 trụ cột lý thuyết:

1. **Aristotle (*Poetics*):** Cấu trúc 3 hồi kinh điển (Mở đầu – Thắt nút – Cao trào/Giải quyết) và **Catharsis** (sự giải tỏa cảm xúc khi nút thắt được tháo gỡ).
2. **Robert McKee (*Story*):** Mọi câu chuyện hấp dẫn đều đi theo một quỹ đạo chung: **Inciting Incident** (sự cố châm ngòi phá vỡ cân bằng cũ) → **Progressive Complications** (khó khăn leo thang) → **Crisis** (lựa chọn sinh tử) → **Climax** (cao trào) → **Resolution** (kết cục mới).
3. **Joseph Campbell (*The Hero's Journey* / Hành trình Anh hùng):** Mô-típ thần thoại 12 chặng (Thế giới bình thường → Tiếng gọi phiêu lưu → Từ chối → Gặp người dẫn đường → Vượt ngưỡng → Thử thách → Hang sâu → Khổ nạn → Phần thưởng → Đường về → Tái sinh → Trở về mang báu vật). Như **Bob Bates** lưu ý, đừng sao chép máy móc từng bước mà hãy dùng nó như bộ khung kiểm tra nhịp cảm xúc.
4. **Scott McCloud (*Understanding Comics*):** Hai khái niệm cực kỳ đắt giá cho game:
   - **Iconic Abstraction:** Nhân vật càng tối giản/trừu tượng (như Link hay Mario), người chơi càng dễ "chiếu" bản thân mình vào vai nhân vật đó.
   - **Closure (Lấp khoảng trống):** Khoảng trống giữa hai khung tranh (hoặc giữa hai cảnh game) chính là nơi não người chơi tự dệt nên câu chuyện sống động nhất.
5. **Ernest Adams:** Chỉ ra xung đột cốt lõi giữa **tự do của người chơi (Interactivity)** và **kiểm soát nhịp kịch tính của tác giả (Narrative)**. Muốn dung hòa, cốt truyện game phải được thiết kế *song hành với cơ chế* thay vì cắt ngang gameplay bằng phim cắt cảnh dài dằng dặc.

---

## Level 10: Nonlinear Storytelling (Kể chuyện Phi tuyến tính)

### 1. Năm Cấu trúc Cốt truyện trong Game
| Cấu trúc | Cách vận hành | Ưu / Nhược điểm thực chiến |
| :--- | :--- | :--- |
| **1. Linear (Tuyến tính)** | Đi thẳng từ A → B → C theo đúng một đường | Dễ kiểm soát nhịp kịch tính, ít tốn tài nguyên; nhưng ít quyền quyết định cốt truyện |
| **2. Branching (Rẽ nhánh cây)** | Mỗi lựa chọn tách hẳn sang một nhánh cốt truyện mới | Tự do cực cao; nhưng **bùng nổ tổ hợp** (chỉ 4 lần chọn 2 nhánh đã ra 16 cái kết — tốn chi phí sản xuất khủng khiếp) |
| **3. Parallel Paths (Nhánh gộp / Foldback)** | Rẽ ra nhiều nhánh nhỏ nhưng đều **hội tụ lại** ở các mốc cốt truyện chính (*choke points*) | Cân bằng tốt nhất giữa cảm giác tự do và ngân sách sản xuất (*Mass Effect*, *Telltale Games*) |
| **4. Threaded (Đa tuyến song song)** | Nhiều mạch truyện phụ chạy độc lập, người chơi tự chọn thứ tự giải quyết (như nhiệm vụ phụ RPG thế giới mở) | Tạo cảm giác thế giới rộng lớn; nhưng khó giữ nhịp căng thẳng cho tuyến chính |
| **5. Dynamic Object-Oriented Narrative** | Không viết kịch bản cứng — gán tính cách, mục tiêu và luật phản ứng cho từng nhân vật/vật thể để câu chuyện **tự nảy sinh** | Giá trị chơi lại vô hạn (*The Sims*, *RimWorld*, *Dwarf Fortress*); nhưng khó tạo cao trào điện ảnh chuẩn mực |

### 2. Góc nhìn (Points of View)
Ian Schreiber tách rõ hai lớp góc nhìn hay bị đánh đồng:
- **Camera Views (Góc máy):** Thứ nhất (FPS), thứ ba qua vai, góc nhìn từ trên xuống (Top-down / Isometric).
- **Story Views (Góc kể chuyện):** Gắn với nhân vật chính (biết đúng những gì nhân vật biết), toàn tri (biết cả âm mưu của phản diện), hay đa góc nhìn chuyển vai giữa nhiều nhân vật.

### 3. Xây dựng Nhân vật Tương tác (Interactive Characters)
- **Flags (Cờ trạng thái):** Biến đúng/sai ghi nhớ sự kiện (*"Đã cứu dân làng hay chưa?"*) để NPC phản ứng khác đi về sau.
- **Affinity (Điểm thiện cảm):** Thang đo liên tục thể hiện mức độ tin tưởng/thù địch của NPC hoặc phe phái, mở khóa hội thoại và kết cục riêng.
- **Archetypes vs. Stereotypes:** Dùng **Nguyên mẫu (Archetype)** (như người dẫn đường thông thái, kẻ nổi loạn) làm điểm tựa để người chơi nhận diện nhanh, rồi thêm chi tiết mâu thuẫn riêng để tránh biến thành **khuôn mẫu sáo rỗng (Stereotype)**.
- **Tam giác Freytag (Freytag's Triangle):** Kiểm soát độ dốc căng thẳng từ Mở màn → Thắt nút → Đỉnh điểm → Hạ nhiệt → Kết thúc.

> [!important] Nguyên tắc chốt của Level 10: *"It's Still a Game"*
> Cốt truyện có hay đến đâu mà tước quyền tương tác quá lâu hoặc biến người chơi thành khán giả thụ động thì vẫn là thiết kế yếu. Lựa chọn cốt truyện nên gắn trực tiếp với gameplay và hệ quả thật.

---

## 📖 Chú thích thuật ngữ (Glossary)

| Thuật ngữ | Giải thích nhanh |
| :--- | :--- |
| **Ludology vs. Narratology** | Hai trường phái nghiên cứu game: coi game trước hết là hệ thống luật (*Ludology*) vs coi game là phương tiện kể chuyện (*Narratology*). |
| **Foldback / Parallel Paths** | Cấu trúc cốt truyện cho rẽ nhánh tự do từng đoạn rồi gom lại tại các điểm nút cố định để kiểm soát chi phí sản xuất. |
| **Flags & Affinity** | Hai kỹ thuật theo dõi lựa chọn người chơi: biến trạng thái sự kiện (*Flags*) và thang điểm quan hệ nhân vật (*Affinity*). |

---

## 🔗 Liên kết liên quan

- **Module trước / sau:** [[20-Sources/Books-and-Courses/module-3-decisions-flow-and-player-typologies|Module 3 (Levels 7–8)]] · [[20-Sources/Books-and-Courses/module-5-playtesting-balance-ui-and-criticism|Module 5 (Levels 11–20)]]
- **Trụ cột liên quan:** [[10-Atoms/11-Game-Concepts/04-Narrative/{index}|04 · Narrative Architecture]] · [[10-Atoms/11-Game-Concepts/04-Narrative/five-part-dramatic-structure|Five-Part Dramatic Structure]]
- **Nguồn gốc:** Ian Schreiber ([Level 9](https://gamedesignconcepts.wordpress.com/2009/07/27/level-9-stories-and-games/), [Level 10](https://gamedesignconcepts.wordpress.com/2009/07/30/level-10-nonlinear-storytelling/)), lưu trữ qua [Ludo School](https://lab.ludo.school).
