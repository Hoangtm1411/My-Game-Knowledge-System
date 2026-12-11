---
title: Game Feel & Kinesthetics
type: moc
section: 10-Game-Design
pillar: 02
status: blueprint
tags: [moc, game-design, game-feel, kinesthetics]
created: 2026-11-29
updated: 2026-11-29
---

# 🕹️ 02 · Game Feel & Kinesthetics

> [!abstract] Phạm vi
> Cấu trúc điều hướng về cảm giác game, động học và ảo giác xúc giác số theo **Steve Swink** và **Masahiro Sakurai**: vòng tương tác thời gian thực, ngưỡng trễ sinh học, đường cong ADSR và "juice".

↑ [[10-Game-Design/{index}|Game Design MOC]] · ↔ [[60-Physics-Ergonomics-HCI/{index}|HCI MOC]]

## 🎯 Định nghĩa & Vai trò

- **Định nghĩa:** 
- **Vai trò:** 

```mermaid
graph TD
    A["Real-time Interactivity Loop"] --> B["Perceptual Processor Latency"]
    A --> C["Input Sensitivity & Filtering"]
    C --> D["ADSR Response Envelopes"]
    D --> E["Tactile Metaphors & Proprioception"]
    A --> F["Sensory Polish & Juice"]
    F --> G["Hitstop & Screen Shake"]
```

## ❓ Câu hỏi then chốt
1. Duy trì chu trình input → xử lý → phản hồi dưới ngưỡng 50–100ms (đáp ứng) và < 240ms (ngắt quãng) thế nào?
2. Ánh xạ tín hiệu vật lý từ controller thành tham số chuyển động bằng cơ chế lọc nào?
3. Thiết kế ADSR để phân biệt cảm giác *twitchy*, *stiff*, *loose/fluid*?
4. Hiệu ứng phi mô phỏng gán trọng lượng, khối lượng cho vật thể ảo ra sao?

## 📄 Ghi chú trong nhánh

| Ghi chú | Nội dung cốt lõi | Trực quan hóa |
| :--- | :--- | :--- |
| [[10-Game-Design/02-Game-Feel-Kinesthetics/real-time-interactivity-loop\|Real-time Interactivity Loop]] | Dự định → Thao tác → Xử lý → Phản hồi | Mermaid vòng lặp |
| [[10-Game-Design/02-Game-Feel-Kinesthetics/human-perceptual-processor-latency\|Human Perceptual Processor Latency]] | Chu kỳ 50–100ms, ngưỡng 240ms | Bảng ngưỡng (ms) |
| [[10-Game-Design/02-Game-Feel-Kinesthetics/input-sensitivity-and-filtering\|Input Sensitivity & Filtering]] | Deadzone, smoothing, ánh xạ độ nhạy | Biểu đồ input–output |
| [[10-Game-Design/02-Game-Feel-Kinesthetics/adsr-response-envelopes\|ADSR Response Envelopes]] | Attack, Decay, Sustain, Release cho chuyển động | Chart.js / SVG |
| [[10-Game-Design/02-Game-Feel-Kinesthetics/sensory-polish-and-juice\|Sensory Polish & Juice]] | Squash & stretch, hạt, âm va đập | Checklist "Juice" |
| [[10-Game-Design/02-Game-Feel-Kinesthetics/hitstop-and-screen-shake\|Hitstop & Screen Shake]] | Dừng hình theo frame, rung màn hình | Bảng frame data |
| [[10-Game-Design/02-Game-Feel-Kinesthetics/tactile-metaphors-and-proprioception\|Tactile Metaphors & Proprioception]] | Ảo giác khối lượng, ma sát, cảm thụ bản thể ảo | Sơ đồ đa giác quan |

## 🌉 Cầu nối đa ngành
- [[60-Physics-Ergonomics-HCI/human-information-processing-thresholds]]
- [[60-Physics-Ergonomics-HCI/input-transposition-and-control-mapping]]
- [[60-Physics-Ergonomics-HCI/cross-modal-sensory-illusions]]

## 🎯 Case study liên quan
- [[70-Field-Notes-Reviews/case-study-super-mario-64]]
- [[70-Field-Notes-Reviews/case-study-celeste]]
- [[70-Field-Notes-Reviews/case-study-street-fighter-ii]]
