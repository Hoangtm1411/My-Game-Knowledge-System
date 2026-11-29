Dưới vai trò là một **Kiến trúc sư Thông tin (Information Architect)** chuyên sâu về hệ thống xuất bản số Obsidian + Quartz, tôi đã hoàn thiện bản thiết kế chi tiết cho cây thư mục và danh mục các tệp ghi chú (`.md`). 

Toàn bộ các khái niệm, cơ chế, thông số kỹ thuật và nghiên cứu điển hình dưới đây được trích xuất trực tiếp từ 35 tài liệu nguồn của bạn (Sellers, Swink, Schell, McKee, Sakurai, GMTK, Core-A Gaming, GDC...).

---

# PHẦN 1: CÂY THƯ MỤC CHI TIẾT (FILE TREE)

```text
📁 digital-garden/
├── 📁 00-Meta/
│   ├── index.md
│   ├── about-this-garden.md
│   ├── digital-gardening-philosophy.md
│   └── taxonomy-and-reading-guide.md
├── 📁 10-Game-Design/
│   ├── 📁 01-Systems-Thinking-Economy/
│   │   ├── index.md
│   │   ├── system-dynamics-and-parts.md
│   │   ├── positive-and-negative-feedback-loops.md
│   │   ├── system-engines-economies-ecologies.md
│   │   ├── virtual-faucets-drains-and-inflation.md
│   │   ├── interconnected-production-chains.md
│   │   ├── state-space-and-emergence.md
│   │   └── system-archetypes-in-games.md
│   ├── 📁 02-Game-Feel-Kinesthetics/
│   │   ├── index.md
│   │   ├── real-time-interactivity-loop.md
│   │   ├── human-perceptual-processor-latency.md
│   │   ├── input-sensitivity-and-filtering.md
│   │   ├── adsr-response-envelopes.md
│   │   ├── sensory-polish-and-juice.md
│   │   ├── hitstop-and-screen-shake.md
│   │   └── tactile-metaphors-and-proprioception.md
│   ├── 📁 03-Player-Psychology-Behavior/
│   │   ├── index.md
│   │   ├── self-determination-theory-in-games.md
│   │   ├── attentional-hierarchy-and-cognitive-load.md
│   │   ├── flow-channel-and-anxiety-boredom-balance.md
│   │   ├── operant-conditioning-and-reward-schedules.md
│   │   ├── magic-circle-and-endogenous-value.md
│   │   ├── player-agency-and-autotelic-goals.md
│   │   └── loss-aversion-and-endowment-effect.md
│   ├── 📁 04-Narrative-Architecture/
│   │   ├── index.md
│   │   ├── the-expectation-reality-gap.md
│   │   ├── five-part-dramatic-structure.md
│   │   ├── progressive-complications-and-turning-points.md
│   │   ├── character-vs-characterization-under-pressure.md
│   │   ├── indirect-control-and-environmental-storytelling.md
│   │   ├── ludonarrative-dissonance-and-harmony.md
│   │   └── beats-scenes-and-value-charges.md
│   ├── 📁 05-Level-Design-Spatial-Aesthetics/
│   │   ├── index.md
│   │   ├── the-elemental-tetrad-framework.md
│   │   ├── four-step-level-design-kishotenketsu.md
│   │   ├── spatial-metrics-and-avatar-kinetics.md
│   │   ├── visual-landmarks-and-weaning-guidance.md
│   │   ├── puzzle-design-and-lock-key-logic.md
│   │   ├── immersive-sim-and-spatial-permeability.md
│   │   └── interest-curves-and-scene-pacing.md
│   └── 📁 06-Game-Balancing-Decision-Math/
│       ├── index.md
│       ├── transitive-vs-intransitive-relationships.md
│       ├── triangularity-and-meaningful-risk.md
│       ├── progression-curves-and-diminishing-returns.md
│       ├── frame-data-and-animation-priority.md
│       ├── yomi-and-imperfect-information-play.md
│       ├── dominant-strategies-and-counterplay.md
│       └── dynamic-difficulty-adjustment-mechanisms.md
├── 📁 20-Psychology-Cognitive-Science/
│   ├── index.md
│   ├── self-determination-theory.md
│   ├── cognitive-load-and-attentional-budget.md
│   ├── flow-state-and-optimal-arousal.md
│   └── operant-conditioning-and-reinforcement-schedules.md
├── 📁 30-Economics-Market-Systems/
│   ├── index.md
│   ├── resource-faucets-drains-and-inflation.md
│   ├── price-equilibrium-and-arbitrage.md
│   └── economic-stagnation-and-hoarding.md
├── 📁 40-Cybernetics-Systems-Theory/
│   ├── index.md
│   ├── positive-and-negative-feedback-dynamics.md
│   ├── complex-adaptive-systems-and-emergence.md
│   └── stocks-flows-and-buffer-thresholds.md
├── 📁 50-Narratology-Dramaturgy/
│   ├── index.md
│   ├── the-narrative-gap-and-turning-points.md
│   ├── dramatic-value-charges-and-scene-beats.md
│   └── character-dilemma-under-pressure.md
├── 📁 60-Physics-Ergonomics-HCI/
│   ├── index.md
│   ├── human-information-processing-thresholds.md
│   ├── input-transposition-and-control-mapping.md
│   └── cross-modal-sensory-illusions.md
└── 📁 70-Field-Notes-Reviews/
    ├── index.md
    ├── case-study-super-mario-64.md
    ├── case-study-dark-souls.md
    ├── case-study-celeste.md
    ├── case-study-hollow-knight.md
    ├── case-study-street-fighter-ii.md
    └── case-study-zelda-breath-of-the-wild.md
```

---

# PHẦN 2: BẢNG ĐẶC TẢ CHI TIẾT TỪNG FILE

## Nhánh `10-Game-Design/01-Systems-Thinking-Economy/`
| Tên file (.md) | Vai trò | Nội dung cốt lõi từ nguồn | Trực quan hóa đề xuất | Gợi ý `[[Backlink]]` |
| :--- | :--- | :--- | :--- | :--- |
| `index.md` | MOC | Bản đồ tư duy tổng quan về tư duy hệ thống và kinh tế học game theo Sellers. | Mermaid (`graph TD`) | `[[10-Game-Design/index]]`, `[[40-Cybernetics-Systems-Theory/index]]` |
| `system-dynamics-and-parts.md` | Khái niệm | Quy tắc cấu thành hệ thống gồm parts, tokens, states, attributes và behaviors tạo nên tính toàn vẹn (integrity). | Bảng phân tích 5 thành phần | `[[state-space-and-emergence]]`, `[[40-Cybernetics-Systems-Theory/complex-adaptive-systems-and-emergence]]` |
| `positive-and-negative-feedback-loops.md` | Khái niệm | Vòng lặp tăng cường (boosting engines) thúc đẩy bùng nổ và vòng lặp cân bằng (braking engines) giữ ổn định hệ thống. | Mermaid (`flowchart LR` với dấu +/-) | `[[40-Cybernetics-Systems-Theory/positive-and-negative-feedback-dynamics]]`, `[[system-engines-economies-ecologies]]` |
| `system-engines-economies-ecologies.md` | Khái niệm | Ba cấu trúc hệ thống: Engine (tăng trưởng tích lũy), Economy (trao đổi/giao dịch), Ecology (cân bằng tài nguyên tương hỗ). | Bảng so sánh 3 cấu trúc hệ thống | `[[virtual-faucets-drains-and-inflation]]`, `[[case-study-zelda-breath-of-the-wild]]` |
| `virtual-faucets-drains-and-inflation.md` | Khái niệm | Điều tiết nguồn cấp (faucets) và nguồn tiêu thụ (sinks/drains) nhằm triệt tiêu lạm phát và đóng băng kinh tế ảo. | Mermaid (`flowchart TD` luồng tài nguyên) | `[[30-Economics-Market-Systems/resource-faucets-drains-and-inflation]]`, `[[interconnected-production-chains]]` |
| `interconnected-production-chains.md` | Khái niệm | Chuỗi biến đổi tài nguyên bậc cao (nguyên liệu thô $\rightarrow$ tinh chế $\rightarrow$ hàng hóa) kích thích mở rộng mô hình tư duy. | Mermaid (`flowchart LR`) | `[[virtual-faucets-drains-and-inflation]]`, `[[30-Economics-Market-Systems/price-equilibrium-and-arbitrage]]` |
| `state-space-and-emergence.md` | Khái niệm | Mối quan hệ giữa không gian trạng thái (state space), luật chơi cục bộ và hiện tượng sinh xuất hành vi (emergence). | Biểu đồ vùng khả năng (Venn Diagram / SVG) | `[[system-dynamics-and-parts]]`, `[[40-Cybernetics-Systems-Theory/complex-adaptive-systems-and-emergence]]` |
| `system-archetypes-in-games.md` | Ma trận | Tổng hợp các khuôn mẫu cấu trúc kinh điển (Tragedy of the Commons, Success to the Successful, Fixes that Fail). | Bảng Ma trận Đối chiếu (Archetype vs. Biểu hiện trong Game) | `[[positive-and-negative-feedback-loops]]`, `[[dominant-strategies-and-counterplay]]` |

## Nhánh `10-Game-Design/02-Game-Feel-Kinesthetics/`
| Tên file (.md) | Vai trò | Nội dung cốt lõi từ nguồn | Trực quan hóa đề xuất | Gợi ý `[[Backlink]]` |
| :--- | :--- | :--- | :--- | :--- |
| `index.md` | MOC | Cấu trúc điều hướng tổng quan về cảm giác game, động học và ảo giác xúc giác số theo Swink. | Mermaid (`graph TD`) | `[[10-Game-Design/index]]`, `[[60-Physics-Ergonomics-HCI/index]]` |
| `real-time-interactivity-loop.md` | Khái niệm | Chu trình tương tác khép kín thời gian thực: Dự định $\rightarrow$ Thao tác $\rightarrow$ Xử lý $\rightarrow$ Tín hiệu phản hồi giác quan. | Mermaid (`flowchart TD` vòng lặp liên tục) | `[[human-perceptual-processor-latency]]`, `[[input-sensitivity-and-filtering]]` |
| `human-perceptual-processor-latency.md` | Khái niệm | Các ngưỡng sinh học xử lý: chu kỳ nhận thức 50–100ms, ngưỡng gián đoạn 240ms và thời gian phản ứng vận động. | Bảng thông số ngưỡng thời gian (ms) | `[[60-Physics-Ergonomics-HCI/human-information-processing-thresholds]]`, `[[frame-data-and-animation-priority]]` |
| `input-sensitivity-and-filtering.md` | Khái niệm | Kỹ thuật chuyển đổi tín hiệu phần cứng: deadzone, làm mịn (smoothing), ánh xạ độ nhạy trục xoay và ngưỡng nút bấm. | Biểu đồ đường cong đầu vào - đầu ra (X/Y Plot) | `[[adsr-response-envelopes]]`, `[[60-Physics-Ergonomics-HCI/input-transposition-and-control-mapping]]` |
| `adsr-response-envelopes.md` | Khái niệm | Đường cong động học Attack, Decay, Sustain, Release áp dụng vào gia tốc, lực quán tính và vận tốc nhảy. | Biểu đồ đường bao ADSR (Chart.js / SVG) | `[[tactile-metaphors-and-proprioception]]`, `[[case-study-super-mario-64]]` |
| `sensory-polish-and-juice.md` | Khái niệm | Các hiệu ứng phi mô phỏng (squash & stretch, hạt bụi, âm thanh va đập) tạo độ nảy và sinh động cho thế giới ảo. | Bảng kiểm kê checklist "Juice" | `[[hitstop-and-screen-shake]]`, `[[case-study-celeste]]` |
| `hitstop-and-screen-shake.md` | Khái niệm | Kỹ thuật dừng hình (hitstop) theo frame và rung lắc màn hình (screen shake) của Sakurai để truyền tải uy lực đòn đánh. | Bảng phân tích Frame Data va chạm | `[[sensory-polish-and-juice]]`, `[[case-study-street-fighter-ii]]` |
| `tactile-metaphors-and-proprioception.md` | Khái niệm | Kỹ thuật đánh lừa nhận thức tạo ảo giác về khối lượng, ma sát và cảm thụ bản thể ảo (virtual proprioception). | Sơ đồ luồng đa giác quan | `[[60-Physics-Ergonomics-HCI/cross-modal-sensory-illusions]]`, `[[adsr-response-envelopes]]` |

## Nhánh `10-Game-Design/03-Player-Psychology-Behavior/`
| Tên file (.md) | Vai trò | Nội dung cốt lõi từ nguồn | Trực quan hóa đề xuất | Gợi ý `[[Backlink]]` |
| :--- | :--- | :--- | :--- | :--- |
| `index.md` | MOC | Bản đồ định vị tâm lý học người chơi, động lực học và mô hình nhận thức theo Schell & Daryl Talks Games. | Mermaid (`graph TD`) | `[[10-Game-Design/index]]`, `[[20-Psychology-Cognitive-Science/index]]` |
| `self-determination-theory-in-games.md` | Khái niệm | Ứng dụng thuyết tự quyết đáp ứng 3 nhu cầu cơ bản: Quyền tự chủ (Autonomy), Năng lực (Competence), Kết nối (Relatedness). | Bảng phân tích cơ chế game theo 3 nhu cầu | `[[20-Psychology-Cognitive-Science/self-determination-theory]]`, `[[player-agency-and-autotelic-goals]]` |
| `attentional-hierarchy-and-cognitive-load.md` | Khái niệm | Phân bổ ngân sách chú ý: chú ý phản xạ (ngoại sinh), chú ý điều hành và chú ý phản tư để tránh kiệt sức nhận thức. | Biểu đồ ma trận phân bổ ngân sách chú ý | `[[20-Psychology-Cognitive-Science/cognitive-load-and-attentional-budget]]`, `[[flow-channel-and-anxiety-boredom-balance]]` |
| `flow-channel-and-anxiety-boredom-balance.md` | Khái niệm | Trạng thái Dòng chảy Csikszentmihalyi, cân bằng thử thách/kỹ năng theo đường hình sóng căng thẳng - giải tỏa (tense & release). | Biểu đồ Kênh Dòng Chảy (Flow Channel) | `[[20-Psychology-Cognitive-Science/flow-state-and-optimal-arousal]]`, `[[dynamic-difficulty-adjustment-mechanisms]]` |
| `operant-conditioning-and-reward-schedules.md` | Khái niệm | Thao túng phản xạ có điều kiện qua lịch trình củng cố tỷ lệ biến đổi (variable ratio) và vòng lặp Dopamine. | Bảng phân loại lịch thưởng (Fixed vs. Variable) | `[[20-Psychology-Cognitive-Science/operant-conditioning-and-reinforcement-schedules]]`, `[[loss-aversion-and-endowment-effect]]` |
| `magic-circle-and-endogenous-value.md` | Khái niệm | Khái niệm Vòng tròn ma thuật của Huizinga và cách người chơi gán giá trị nội sinh cho đối tượng ảo trong game. | Sơ đồ ranh giới thực tế - ảo giác | `[[player-agency-and-autotelic-goals]]`, `[[the-elemental-tetrad-framework]]` |
| `player-agency-and-autotelic-goals.md` | Khái niệm | Quá trình chuyển dịch từ mục tiêu ngoại tại do game giao sang mục tiêu tự sinh (autotelic) như speedrun, self-imposed challenges. | Mermaid (`flowchart LR` tiến trình động lực) | `[[self-determination-theory-in-games]]`, `[[magic-circle-and-endogenous-value]]` |
| `loss-aversion-and-endowment-effect.md` | Khái niệm | Khai thác tâm lý sợ mất mát (Kahneman/Tversky) và hiệu ứng sở hữu để duy trì sự gắn bó và tỷ lệ giữ chân người chơi. | Công thức giá trị kỳ vọng bất cân xứng | `[[triangularity-and-meaningful-risk]]`, `[[case-study-dark-souls]]` |

## Nhánh `10-Game-Design/04-Narrative-Architecture/`
| Tên file (.md) | Vai trò | Nội dung cốt lõi từ nguồn | Trực quan hóa đề xuất | Gợi ý `[[Backlink]]` |
| :--- | :--- | :--- | :--- | :--- |
| `index.md` | MOC | Bản đồ cấu trúc kịch bản và tự sự game dựa trên lý thuyết của Robert McKee và Jesse Schell. | Mermaid (`graph TD`) | `[[10-Game-Design/index]]`, `[[50-Narratology-Dramaturgy/index]]` |
| `the-expectation-reality-gap.md` | Khái niệm | Cơ chế tạo bước ngoặt (turning point) khi hành động của nhân vật/người chơi mở ra khoảng cách bất ngờ giữa kỳ vọng và thực tế. | Sơ đồ phân kỳ Kỳ vọng - Kết quả (Gap diagram) | `[[50-Narratology-Dramaturgy/the-narrative-gap-and-turning-points]]`, `[[progressive-complications-and-turning-points]]` |
| `five-part-dramatic-structure.md` | Khái niệm | Cấu trúc 5 phần cổ điển: Sự cố khởi đầu (Inciting Incident), Biến chứng tăng tiến, Khủng hoảng (Crisis), Đỉnh điểm (Climax), Giải quyết. | Mermaid (`journey` hoặc đường cong xung đột) | `[[50-Narratology-Dramaturgy/the-narrative-gap-and-turning-points]]`, `[[interest-curves-and-scene-pacing]]` |
| `progressive-complications-and-turning-points.md` | Khái niệm | Kỹ thuật nâng cao cấp độ xung đột (nội tâm, cá nhân, xã hội/môi trường) khiến nhân vật không thể quay đầu. | Bảng phân cấp 3 tầng xung đột | `[[the-expectation-reality-gap]]`, `[[character-vs-characterization-under-pressure]]` |
| `character-vs-characterization-under-pressure.md` | Khái niệm | Phân biệt nét vẽ bề ngoài (characterization) với bản chất thực sự của nhân vật bộc lộ qua lựa chọn chịu áp lực (dilemma). | Bảng đối chiếu Bề ngoài vs. Bản chất | `[[50-Narratology-Dramaturgy/character-dilemma-under-pressure]]`, `[[the-expectation-reality-gap]]` |
| `indirect-control-and-environmental-storytelling.md` | Khái niệm | Kỹ thuật kiểm soát gián tiếp của Schell (collusion, visual breadcrumbs) và kể chuyện qua dấu vết không gian. | Sơ đồ kỹ thuật kiểm soát gián tiếp | `[[10-Game-Design/05-Level-Design-Spatial-Aesthetics/visual-landmarks-and-weaning-guidance]]`, `[[case-study-dark-souls]]` |
| `ludonarrative-dissonance-and-harmony.md` | Khái niệm | Sự xung đột giữa cơ chế gameplay và thông điệp cốt truyện (dissonance) và các phương pháp giải quyết để đạt hài hòa. | Bảng so sánh Dissonance vs. Harmony | `[[the-elemental-tetrad-framework]]`, `[[beats-scenes-and-value-charges]]` |
| `beats-scenes-and-value-charges.md` | Khái niệm | Cấu trúc hạt nhân của câu chuyện: Nhịp (beat), Cảnh (scene) và sự biến đổi điện tích giá trị (từ tích cực sang tiêu cực hoặc ngược lại). | Mermaid (`flowchart LR` biến thiên điện tích) | `[[50-Narratology-Dramaturgy/dramatic-value-charges-and-scene-beats]]`, `[[the-expectation-reality-gap]]` |

## Nhánh `10-Game-Design/05-Level-Design-Spatial-Aesthetics/`
| Tên file (.md) | Vai trò | Nội dung cốt lõi từ nguồn | Trực quan hóa đề xuất | Gợi ý `[[Backlink]]` |
| :--- | :--- | :--- | :--- | :--- |
| `index.md` | MOC | Bản đồ thiết kế cấp độ, hình học không gian và thẩm mỹ trò chơi theo Schell, GMTK và Christopher Alexander. | Mermaid (`graph TD`) | `[[10-Game-Design/index]]` |
| `the-elemental-tetrad-framework.md` | Khái niệm | Tứ diện nguyên tố của Jesse Schell: Cơ chế (Mechanics), Mỹ thuật (Aesthetics), Cốt truyện (Story), Công nghệ (Technology). | Sơ đồ hình học tứ diện (Tetrad Diagram) | `[[ludonarrative-dissonance-and-harmony]]`, `[[spatial-metrics-and-avatar-kinetics]]` |
| `four-step-level-design-kishotenketsu.md` | Khái niệm | Cấu trúc thiết kế màn 4 bước của Nintendo/GMTK: Giới thiệu (Ki), Phát triển (Shō), Biến tấu/Thử thách (Ten), Kết bài (Ketsu). | Bảng ma trận 4 giai đoạn thiết kế màn | `[[case-study-super-mario-64]]`, `[[puzzle-design-and-lock-key-logic]]` |
| `spatial-metrics-and-avatar-kinetics.md` | Khái niệm | Tính toán tỷ lệ hình học giữa chiều cao nhân vật, cự ly bước nhảy, góc quay camera và kích thước kiến trúc. | Bảng thông số đo đạc không gian (Metrics Table) | `[[10-Game-Design/02-Game-Feel-Kinesthetics/adsr-response-envelopes]]`, `[[case-study-celeste]]` |
| `visual-landmarks-and-weaning-guidance.md` | Khái niệm | Dẫn dắt người chơi tự nhiên bằng quy tắc "Đỉnh tam giác", ánh sáng tương phản và phương pháp cai dần chỉ dẫn (weaning). | Sơ đồ góc nhìn phối cảnh (Perspective diagram) | `[[10-Game-Design/04-Narrative-Architecture/indirect-control-and-environmental-storytelling]]`, `[[case-study-zelda-breath-of-the-wild]]` |
| `puzzle-design-and-lock-key-logic.md` | Khái niệm | Thiết kế câu đố: Logic khóa - chìa phân tán, khả năng suy đoán công dụng (affordance) và quy trình gỡ lỗi tư duy. | Mermaid (`flowchart TD` đồ thị trạng thái câu đố) | `[[four-step-level-design-kishotenketsu]]`, `[[state-space-and-emergence]]` |
| `immersive-sim-and-spatial-permeability.md` | Khái niệm | Thiết kế không gian mở đa giải pháp (thông khí, hacking, đối thoại) dựa trên các định luật hệ thống nhất quán. | Sơ đồ phân nhánh lộ trình không gian | `[[state-space-and-emergence]]`, `[[system-engines-economies-ecologies]]` |
| `interest-curves-and-scene-pacing.md` | Khái niệm | Đường cong hứng thú (Interest Curves): Điều phối đỉnh kích thích (hooks, climaxes) và thung lũng nghỉ ngơi theo thời gian. | Biểu đồ tọa độ Hứng thú vs. Thời gian | `[[five-part-dramatic-structure]]`, `[[flow-channel-and-anxiety-boredom-balance]]` |

## Nhánh `10-Game-Design/06-Game-Balancing-Decision-Math/`
| Tên file (.md) | Vai trò | Nội dung cốt lõi từ nguồn | Trực quan hóa đề xuất | Gợi ý `[[Backlink]]` |
| :--- | :--- | :--- | :--- | :--- |
| `index.md` | MOC | Bản đồ toán học cân bằng game, lý thuyết quyết định và dữ liệu thời gian thực theo Schell, Sakurai và Core-A Gaming. | Mermaid (`graph TD`) | `[[10-Game-Design/index]]` |
| `transitive-vs-intransitive-relationships.md` | Khái niệm | Cân bằng quan hệ bắc cầu (tiến hóa tuyến tính: cấp 2 > cấp 1) và không bắc cầu (kéo - búa - bao) để triệt tiêu chiến thuật độc tôn. | Sơ đồ ngũ giác tương khắc vòng tròn | `[[dominant-strategies-and-counterplay]]`, `[[triangularity-and-meaningful-risk]]` |
| `triangularity-and-meaningful-risk.md` | Khái niệm | Quy tắc tam giác hóa của Schell: Tương quan đánh đổi giữa lựa chọn an toàn/thưởng thấp và lựa chọn rủi ro/thưởng cao. | Biểu đồ giá trị kỳ vọng (Risk vs. Reward Plot) | `[[loss-aversion-and-endowment-effect]]`, `[[case-study-dark-souls]]` |
| `progression-curves-and-diminishing-returns.md` | Khái niệm | Mô hình hóa đường cong tăng trưởng kinh nghiệm và sức mạnh: hàm tuyến tính, hàm số mũ và hàm Sigmoid/Logistic. | Công thức LaTeX (\\[P(x) = \frac{L}{1 + e^{-k(x - x_0)}}\\]) | `[[10-Game-Design/01-Systems-Thinking-Economy/interconnected-production-chains]]`, `[[dominant-strategies-and-counterplay]]` |
| `frame-data-and-animation-priority.md` | Khái niệm | Cấu trúc vi mô của hành động: Startup, Active, Recovery frames, khả năng hủy chiêu (cancel) và ưu tiên đòn đánh. | Biểu đồ thanh tiến trình Frame Bar | `[[10-Game-Design/02-Game-Feel-Kinesthetics/hitstop-and-screen-shake]]`, `[[case-study-street-fighter-ii]]` |
| `yomi-and-imperfect-information-play.md` | Khái niệm | Khái niệm Yomi (đọc vị đối thủ) trong môi trường thông tin không hoàn hảo, tầng bậc suy đoán tâm lý (mind games). | Ma trận thanh toán lý thuyết trò chơi (Payoff Matrix) | `[[transitive-vs-intransitive-relationships]]`, `[[dominant-strategies-and-counterplay]]` |
| `dominant-strategies-and-counterplay.md` | Khái niệm | Phương pháp phát hiện "Degenerate Strategies" (chiến thuật rẻ tiền, vô đối) và thiết kế cơ chế phản đòn (counterplay). | Bảng phân tích Chiến thuật vs. Khắc chế | `[[transitive-vs-intransitive-relationships]]`, `[[yomi-and-imperfect-information-play]]` |
| `dynamic-difficulty-adjustment-mechanisms.md` | Khái niệm | Thuật toán và cơ chế điều chỉnh độ khó động (DDA) ẩn để âm thầm cứu trợ hoặc tăng thử thách nhằm duy trì Kênh Flow. | Sơ đồ luồng quyết định thuật toán DDA | `[[10-Game-Design/03-Player-Psychology-Behavior/flow-channel-and-anxiety-boredom-balance]]`, `[[case-study-resident-evil-4]]` |

## Nhánh `20-Psychology-Cognitive-Science/`
| Tên file (.md) | Vai trò | Nội dung cốt lõi từ nguồn | Trực quan hóa đề xuất | Gợi ý `[[Backlink]]` |
| :--- | :--- | :--- | :--- | :--- |
| `index.md` | MOC | Mục lục tổng hợp các nguyên lý tâm lý học hành vi và nhận thức được phát hiện từ dữ liệu game. | Mermaid (`graph LR`) | `[[00-Meta/index]]` |
| `self-determination-theory.md` | Khái niệm | Học thuyết tâm lý vĩ mô của Deci & Ryan về động lực nội tại dựa trên 3 nhu cầu sinh lý tâm thần cơ bản. | Sơ đồ tam giác nhu cầu tâm lý | `[[10-Game-Design/03-Player-Psychology-Behavior/self-determination-theory-in-games]]` |
| `cognitive-load-and-attentional-budget.md` | Khái niệm | Giới hạn dung lượng bộ nhớ làm việc (working memory) của Miller và cơ chế xử lý thông tin dưới áp lực thời gian. | Biểu đồ tải nhận thức (Sweller) | `[[10-Game-Design/03-Player-Psychology-Behavior/attentional-hierarchy-and-cognitive-load]]` |
| `flow-state-and-optimal-arousal.md` | Khái niệm | Lý thuyết dòng chảy của Mihaly Csikszentmihalyi và định luật Yerkes-Dodson về mức độ kích thích sinh lý tối ưu. | Biểu đồ đường cong chữ U ngược (Yerkes-Dodson) | `[[10-Game-Design/03-Player-Psychology-Behavior/flow-channel-and-anxiety-boredom-balance]]` |
| `operant-conditioning-and-reinforcement-schedules.md` | Khái niệm | Lý thuyết điều kiện hóa thao tác từ B.F. Skinner: Các kiểu phản xạ củng cố hành vi và cơ chế giải phóng Dopamine. | Bảng so sánh 4 chế độ củng cố hành vi | `[[10-Game-Design/03-Player-Psychology-Behavior/operant-conditioning-and-reward-schedules]]` |

## Nhánh `30-Economics-Market-Systems/`
| Tên file (.md) | Vai trò | Nội dung cốt lõi từ nguồn | Trực quan hóa đề xuất | Gợi ý `[[Backlink]]` |
| :--- | :--- | :--- | :--- | :--- |
| `index.md` | MOC | Mục lục các nguyên lý kinh tế học vĩ mô và cân bằng thị trường xuất hiện trong hệ thống game. | Mermaid (`graph LR`) | `[[00-Meta/index]]` |
| `resource-faucets-drains-and-inflation.md` | Khái niệm | Lý thuyết lưu thông tiền tệ, động lực học cung - cầu và hiện tượng lạm phát khi tốc độ bơm vượt quá tốc độ tiêu thụ. | Phương trình cân bằng tiền tệ Fisher (\\[M \cdot V = P \cdot Q\\]) | `[[10-Game-Design/01-Systems-Thinking-Economy/virtual-faucets-drains-and-inflation]]` |
| `price-equilibrium-and-arbitrage.md` | Khái niệm | Quy luật một giá, hiện tượng kinh doanh chênh lệch giá (arbitrage) và sự hình thành điểm cân bằng thị trường tự do. | Đồ thị giao điểm cung cầu Marshalls | `[[10-Game-Design/01-Systems-Thinking-Economy/interconnected-production-chains]]` |
| `economic-stagnation-and-hoarding.md` | Khái niệm | Bẫy thanh khoản và tâm lý tích trữ tư liệu sản xuất khi không có chi phí cơ hội hoặc thiếu động lực đầu tư rủi ro. | Mermaid (`flowchart TD` vòng xoáy trì trệ) | `[[10-Game-Design/01-Systems-Thinking-Economy/system-engines-economies-ecologies]]` |

## Nhánh `40-Cybernetics-Systems-Theory/`
| Tên file (.md) | Vai trò | Nội dung cốt lõi từ nguồn | Trực quan hóa đề xuất | Gợi ý `[[Backlink]]` |
| :--- | :--- | :--- | :--- | :--- |
| `index.md` | MOC | Mục lục lý thuyết điều khiển học, lý thuyết hệ thống phức hợp và động lực học phi tuyến. | Mermaid (`graph LR`) | `[[00-Meta/index]]` |
| `positive-and-negative-feedback-dynamics.md` | Khái niệm | Bản chất điều khiển học của vòng phản hồi: Tự khuếch đại làm mất ổn định (dương) và tự điều chỉnh giữ cân bằng (âm). | Mermaid (`flowchart LR` vòng điều khiển) | `[[10-Game-Design/01-Systems-Thinking-Economy/positive-and-negative-feedback-loops]]` |
| `complex-adaptive-systems-and-emergence.md` | Khái niệm | Các hệ thống thích ứng phức hợp: Cách các quy tắc tương tác cục bộ đơn giản sản sinh hành vi toàn cục khó dự đoán trước. | Sơ đồ phân tầng từ vi mô đến vĩ mô | `[[10-Game-Design/01-Systems-Thinking-Economy/state-space-and-emergence]]` |
| `stocks-flows-and-buffer-thresholds.md` | Khái niệm | Mô hình hóa hệ thống bằng Bể chứa (Stocks), Dòng chảy (Flows) và Độ trễ/Ngưỡng đệm (Buffers) theo Donella Meadows. | Sơ đồ Stock & Flow kinh điển | `[[10-Game-Design/01-Systems-Thinking-Economy/virtual-faucets-drains-and-inflation]]` |

## Nhánh `50-Narratology-Dramaturgy/`
| Tên file (.md) | Vai trò | Nội dung cốt lõi từ nguồn | Trực quan hóa đề xuất | Gợi ý `[[Backlink]]` |
| :--- | :--- | :--- | :--- | :--- |
| `index.md` | MOC | Mục lục các nguyên lý tự sự học, cấu trúc kịch bản và nghệ thuật kịch trường đại cương từ Robert McKee. | Mermaid (`graph LR`) | `[[00-Meta/index]]` |
| `the-narrative-gap-and-turning-points.md` | Khái niệm | Khoảng cách tự sự giữa mong muốn chủ quan của chủ thể và phản ứng thực tế khắc nghiệt từ thế giới khách quan. | Sơ đồ giải phẫu cú ngoặt tự sự | `[[10-Game-Design/04-Narrative-Architecture/the-expectation-reality-gap]]` |
| `dramatic-value-charges-and-scene-beats.md` | Khái niệm | Đơn vị nhỏ nhất cấu thành kịch bản: Nhịp hành động/phản ứng và sự chuyển dịch giá trị nhân sinh (sống/chết, yêu/ghét). | Bảng theo dõi biến chuyển điện tích giá trị | `[[10-Game-Design/04-Narrative-Architecture/beats-scenes-and-value-charges]]` |
| `character-dilemma-under-pressure.md` | Khái niệm | Sự lựa chọn đạo đức chân thực: Khi nhân vật phải chọn giữa hai điều cùng tốt hoặc chọn cái ít tồi tệ hơn trong hai thảm họa. | Ma trận lựa chọn tiến thoái lưỡng nan | `[[10-Game-Design/04-Narrative-Architecture/character-vs-characterization-under-pressure]]` |

## Nhánh `60-Physics-Ergonomics-HCI/`
| Tên file (.md) | Vai trò | Nội dung cốt lõi từ nguồn | Trực quan hóa đề xuất | Gợi ý `[[Backlink]]` |
| :--- | :--- | :--- | :--- | :--- |
| `index.md` | MOC | Mục lục công thái học nhận thức, tương tác người - máy (HCI) và cơ sở sinh học thần kinh của giác quan. | Mermaid (`graph LR`) | `[[00-Meta/index]]` |
| `human-information-processing-thresholds.md` | Khái niệm | Mô hình Bộ xử lý thông tin người (Model Human Processor): Thời gian chu kỳ của mắt, não xử lý nhận thức và phản xạ tay. | Bảng ngưỡng trễ thần kinh (Card, Moran, Newell) | `[[10-Game-Design/02-Game-Feel-Kinesthetics/human-perceptual-processor-latency]]` |
| `input-transposition-and-control-mapping.md` | Khái niệm | Lý thuyết ánh xạ công thái học: Chuyển đổi lực cơ học của ngón tay thành biến số điều khiển không gian số đa chiều. | Sơ đồ biến đổi tín hiệu từ phần cứng đến phần mềm | `[[10-Game-Design/02-Game-Feel-Kinesthetics/input-sensitivity-and-filtering]]` |
| `cross-modal-sensory-illusions.md` | Khái niệm | Hiện tượng kết hợp đa giác quan: Não bộ sử dụng thị giác và thính giác để bù trừ và kiến tạo cảm giác xúc giác ảo (tactile illusion). | Sơ đồ tích hợp giác quan vỏ não | `[[10-Game-Design/02-Game-Feel-Kinesthetics/tactile-metaphors-and-proprioception]]` |

## Nhánh `70-Field-Notes-Reviews/`
| Tên file (.md) | Vai trò | Nội dung cốt lõi từ nguồn | Trực quan hóa đề xuất | Gợi ý `[[Backlink]]` |
| :--- | :--- | :--- | :--- | :--- |
| `index.md` | MOC | Tổng hợp các bài mổ xẻ nghiên cứu điển hình (Case Studies) của những tựa game chuẩn mực trong tài liệu. | Mermaid (`graph TD`) | `[[00-Meta/index]]` |
| `case-study-super-mario-64.md` | Case Study | Phân tích nền tảng của Steve Swink về cảm giác điều khiển 3D: Cấu trúc gia tốc, quán tính xoay và sự vui thích khi di chuyển tự do. | Bảng bóc tách thông số chuyển động của Mario | `[[10-Game-Design/02-Game-Feel-Kinesthetics/adsr-response-envelopes]]`, `[[10-Game-Design/05-Level-Design-Spatial-Aesthetics/spatial-metrics-and-avatar-kinetics]]` |
| `case-study-dark-souls.md` | Case Study | Phân tích của Adam Millard, GMTK và Razbuten về cơ chế thể lực (stamina), kể chuyện qua môi trường và vòng lặp rủi ro - trừng phạt. | Mermaid (`flowchart TD` vòng lặp rủi ro) | `[[10-Game-Design/06-Game-Balancing-Decision-Math/triangularity-and-meaningful-risk]]`, `[[10-Game-Design/04-Narrative-Architecture/indirect-control-and-environmental-storytelling]]` |
| `case-study-celeste.md` | Case Study | Phân tích của GMTK và GDC về kỹ thuật hỗ trợ ẩn trong platformer: Coyote time, jump buffering, corner correction và thiết kế không ma sát. | Biểu đồ vùng can thiệp hỗ trợ ẩn (Pixel diagram) | `[[10-Game-Design/02-Game-Feel-Kinesthetics/sensory-polish-and-juice]]`, `[[10-Game-Design/06-Game-Balancing-Decision-Math/dynamic-difficulty-adjustment-mechanisms]]` |
| `case-study-hollow-knight.md` | Case Study | Mổ xẻ nhịp điệu Metroidvania: Kỹ thuật khóa kỹ năng, điểm nghỉ (benches) điều tiết nhịp căng - chùng và cơ chế nảy khi chém đinh (pogo). | Sơ đồ luồng căng thẳng - giải tỏa | `[[10-Game-Design/03-Player-Psychology-Behavior/flow-channel-and-anxiety-boredom-balance]]`, `[[10-Game-Design/02-Game-Feel-Kinesthetics/hitstop-and-screen-shake]]` |
| `case-study-street-fighter-ii.md` | Case Study | Phân tích của Core-A Gaming và Sakurai về nền móng game đối kháng: Đòn đánh theo frame, triệt tiêu động tác (cancel) và đọc vị yomi. | Bảng ma trận khắc chế đòn đánh | `[[10-Game-Design/06-Game-Balancing-Decision-Math/frame-data-and-animation-priority]]`, `[[10-Game-Design/06-Game-Balancing-Decision-Math/yomi-and-imperfect-information-play]]` |
| `case-study-zelda-breath-of-the-wild.md` | Case Study | Nghiên cứu của GMTK và GDC về động cơ hóa học (Chemistry Engine), tính sinh xuất và quy tắc hình học tam giác trong dẫn dắt thị giác. | Sơ đồ tương tác nguyên tố hóa học | `[[10-Game-Design/01-Systems-Thinking-Economy/system-engines-economies-ecologies]]`, `[[10-Game-Design/05-Level-Design-Spatial-Aesthetics/visual-landmarks-and-weaning-guidance]]` |

---

# PHẦN 3: KIỂM TOÁN CẤU TRÚC (ARCHITECTURE AUDIT)

## 1. Thống kê số lượng file từng thư mục
* `00-Meta/`: **4 file** (1 index + 3 file định hướng)
* `10-Game-Design/`:
  * `01-Systems-Thinking-Economy/`: **8 file** (1 index + 7 file nội dung) — *Đạt chuẩn (5–15)*
  * `02-Game-Feel-Kinesthetics/`: **8 file** (1 index + 7 file nội dung) — *Đạt chuẩn (5–15)*
  * `03-Player-Psychology-Behavior/`: **8 file** (1 index + 7 file nội dung) — *Đạt chuẩn (5–15)*
  * `04-Narrative-Architecture/`: **8 file** (1 index + 7 file nội dung) — *Đạt chuẩn (5–15)*
  * `05-Level-Design-Spatial-Aesthetics/`: **8 file** (1 index + 7 file nội dung) — *Đạt chuẩn (5–15)*
  * `06-Game-Balancing-Decision-Math/`: **8 file** (1 index + 7 file nội dung) — *Đạt chuẩn (5–15)*
* `20-Psychology-Cognitive-Science/`: **5 file** (1 index + 4 file nguyên lý)
* `30-Economics-Market-Systems/`: **4 file** (1 index + 3 file nguyên lý)
* `40-Cybernetics-Systems-Theory/`: **4 file** (1 index + 3 file nguyên lý)
* `50-Narratology-Dramaturgy/`: **4 file** (1 index + 3 file nguyên lý)
* `60-Physics-Ergonomics-HCI/`: **4 file** (1 index + 3 file nguyên lý)
* `70-Field-Notes-Reviews/`: **7 file** (1 index + 6 file Case Studies chuẩn mực)

**Tổng cộng:** **78 file Markdown**, phân bổ đều đặn và đảm bảo không có thư mục nào bị rỗng.

## 2. Cảnh báo cân bằng cấu trúc
* **Thư mục có nguy cơ mỏng (< 3 file nội dung ngoài index):** 
  * `30-Economics-Market-Systems/`, `40-Cybernetics-Systems-Theory/`, `50-Narratology-Dramaturgy/` và `60-Physics-Ergonomics-HCI/` hiện mỗi nơi chỉ có đúng **3 file nội dung nguyên tử**. 
  * *Đánh giá IA:* Đây là các nhánh "cầu nối liên ngành" được tinh lọc nghiêm ngặt từ tài liệu game hiện có để tránh tự bịa kiến thức. Tạm thời **giữ nguyên độc lập** vì các khái niệm này có tính phổ quát rất cao (đáp ứng Quy tắc bắt buộc 4). Tuy nhiên, nếu trên giao diện Quartz người dùng cảm thấy vụn vặt, bạn có thể thiết lập Quartz Explorer để ẩn tạm thời hoặc gộp hiển thị ở trang chủ cho tới khi bổ sung tài liệu ngoài game.
* **Thư mục vượt ngưỡng (> 15 file):** 
  * Không có thư mục nào vi phạm. Tất cả các thư mục từ `01` đến `06` đều dừng ở mức **7 file nội dung**, vừa vặn để một người đọc có thể tiếp cận trọn vẹn trong một phiên duyệt web mà không bị quá tải thông tin.

## 3. Đề xuất 4 file cốt lõi cho thư mục `00-Meta/`
Để một người lạ khi truy cập vào Digital Garden trên Quartz có thể hiểu ngay cấu trúc và cách đọc, thư mục `00-Meta/` cần các file sau:

1. **`index.md` (Cổng chào & Bản đồ Tri thức Tổng quan):**
   * *Nội dung:* Lời mở đầu giới thiệu về khu vườn tri thức, hiển thị cây MOC cấp cao và đồ thị liên kết (`graph view`) trực tiếp để người đọc bấm vào nhánh họ quan tâm.
2. **`about-this-garden.md` (Mục đích & Phạm vi):**
   * *Nội dung:* Tuyên ngôn tác giả, giải thích tại sao khu vườn bắt đầu từ Game Design và lộ trình mở rộng sang các hệ thống thế giới khác (Kinh tế, Điều khiển học, Tâm lý nhận thức).
3. **`digital-gardening-philosophy.md` (Quy ước Trạng thái Ghi chú):**
   * *Nội dung:* Giải thích quy ước canh tác tri thức theo 3 giai đoạn: Mầm cây (`#seed` - ghi chú thô), Cây non (`#sprout` - đang tổng hợp), Cây trưởng thành (`#evergreen` - ghi chú bền vững đã kiểm chứng qua thực tế).
4. **`taxonomy-and-reading-guide.md` (Hướng dẫn Đọc & Điều hướng Tuyến tính/Phi tuyến):**
   * *Nội dung:* Hướng dẫn cách sử dụng `[[Backlinks]]`, cách chuyển đổi qua lại giữa cơ chế game cụ thể (nhánh `10`) và các nguyên lý khoa học nền tảng (nhánh `20` - `60`), kèm 2 lộ trình đọc gợi ý: *Dành cho Nhà làm game thực chiến* và *Dành cho Nhà nghiên cứu hệ thống*.

---

🌿 Bạn có muốn tôi viết mẫu hoàn chỉnh nội dung Markdown cho một file cụ thể (ví dụ: file MOC `01-Systems-Thinking-Economy/index.md` kèm sơ đồ Mermaid, hoặc file nguyên lý phức tạp như `the-expectation-reality-gap.md`) không?