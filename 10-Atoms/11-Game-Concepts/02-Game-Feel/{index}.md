---
title: Game Feel & Kinesthetics
type: moc
section: 10-Atoms
pillar: 02
status: blueprint
reviewed: false
tags: [moc, game-design, game-feel, kinesthetics]
created: 2026-11-29
updated: 2026-12-27
---

# 🕹️ 02 · Game Feel & Kinesthetics

> [!abstract] Phạm vi
> Cấu trúc điều hướng về cảm giác game, động học và ảo giác xúc giác số theo **Steve Swink** và **Masahiro Sakurai**: vòng tương tác thời gian thực, ngưỡng trễ sinh học, đường cong ADSR và "juice".

↑ [[10-Atoms/11-Game-Concepts/{index}|Game Design MOC]] · ↔ [[10-Atoms/13-Foundational-Sciences/Physics-HCI/{index}|HCI MOC]]

## 🎯 Định nghĩa & Vai trò

- **Định nghĩa:** 
- **Vai trò:** 

```mermaid
graph TD
    A["Real-time Interactivity Loop"] --> B["Input Latency Chain"]
    A --> C["Input Sensitivity & Filtering"]
    C --> D["ADSR Response Envelopes"]
    D --> E["Tactile Metaphors & Proprioception"]
    A --> F["Sensory Polish & Juice"]
    F --> G["Hitstop"]
    F --> H["Screen Shake"]
```

## ❓ Câu hỏi then chốt
1. Duy trì chu trình input → xử lý → phản hồi dưới ngưỡng 50–100ms (đáp ứng) và < 240ms (ngắt quãng) thế nào?
2. Ánh xạ tín hiệu vật lý từ controller thành tham số chuyển động bằng cơ chế lọc nào?
3. Thiết kế ADSR để phân biệt cảm giác *twitchy*, *stiff*, *loose/fluid*?
4. Hiệu ứng phi mô phỏng gán trọng lượng, khối lượng cho vật thể ảo ra sao?

## 📄 Ghi chú trong nhánh

| Ghi chú | Nội dung cốt lõi | Trực quan hóa |
| :--- | :--- | :--- |
| [[10-Atoms/11-Game-Concepts/02-Game-Feel/real-time-interactivity-loop\|Real-time Interactivity Loop]] | Dự định → Thao tác → Xử lý → Phản hồi | Mermaid vòng lặp |
| [[10-Atoms/11-Game-Concepts/02-Game-Feel/input-latency-chain\|Input Latency Chain]] | Độ trễ cộng dồn từ nút bấm tới màn hình | Chuỗi 4 khâu |
| [[10-Atoms/11-Game-Concepts/02-Game-Feel/input-sensitivity-and-filtering\|Input Sensitivity & Filtering]] | Deadzone, smoothing, ánh xạ độ nhạy | Biểu đồ input–output |
| [[10-Atoms/11-Game-Concepts/02-Game-Feel/adsr-response-envelopes\|ADSR Response Envelopes]] | Attack, Decay, Sustain, Release cho chuyển động | Chart.js / SVG |
| [[10-Atoms/11-Game-Concepts/02-Game-Feel/sensory-polish-and-juice\|Sensory Polish & Juice]] | Squash & stretch, hạt, âm va đập | Checklist "Juice" |
| [[10-Atoms/11-Game-Concepts/02-Game-Feel/hitstop-and-screen-shake\|Hitstop]] | Dừng hình theo frame khi va chạm | Bảng frame data |
| [[10-Atoms/11-Game-Concepts/02-Game-Feel/screen-shake\|Screen Shake]] | Hai cách rung khung hình và giới hạn | Bảng so sánh |
| [[10-Atoms/11-Game-Concepts/02-Game-Feel/tactile-metaphors-and-proprioception\|Tactile Metaphors & Proprioception]] | Ảo giác khối lượng, ma sát, cảm thụ bản thể ảo | Sơ đồ đa giác quan |
| [[10-Atoms/11-Game-Concepts/02-Game-Feel/camera-design\|Camera Design]] | Góc máy cho gì, lấy đi gì, và phải bù ra sao | Bảng đánh đổi |

## 🌉 Cầu nối đa ngành
- [[10-Atoms/13-Foundational-Sciences/Physics-HCI/human-information-processing-thresholds]]
- [[10-Atoms/13-Foundational-Sciences/Physics-HCI/input-transposition-and-control-mapping]]
- [[10-Atoms/13-Foundational-Sciences/Physics-HCI/cross-modal-sensory-illusions]]

## 🎯 Case study liên quan
- [[40-Case-Studies-and-Analysis/Game-Case-Studies/case-study-super-mario-64]]
- [[40-Case-Studies-and-Analysis/Game-Case-Studies/case-study-celeste]]
- [[40-Case-Studies-and-Analysis/Game-Case-Studies/case-study-street-fighter-ii]]
