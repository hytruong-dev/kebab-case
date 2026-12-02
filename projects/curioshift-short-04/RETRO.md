# RETRO — curioshift-short-04

> Bước 8 (/retro). Đã hoàn thành render, master audio, kiểm tra QA & 10/10 nhịp từ MP4.

## 1. Kết quả
- File: `out/curioshift-short-04.mp4` (`33.1 MB` / `32,538,816` bytes sau master) · Thời lượng: `57.10 s` (`expect 57.01 s`, chuẩn `[25–59.5s]`) · LUFS / TP: `-14.0 LUFS / -2.0 dBTP` · QA: **QA PASS**
- Subtitle: `out/curioshift-short-04.srt` (`12` cues)
- Số beats: `10` beats (`p01_hook..p10_cta`) · TTS: Kokoro `am_michael` (`speed: 1.14`, `tempo: 1.08`)

## 2. Chủ dự án đã góp ý gì (nguyên văn) → quy tắc
| Góp ý | Quy tắc rút ra (cụ thể, có số) | Đã ghi? |
| --- | --- | --- |
| *"mỗi lần làm tập mới làm 1 video dài và 1 video shorts cho tôi"* | `[TASTE-42]` Đã đồng bộ vào quy trình chuẩn mỗi tập mới | Đã ghi (`TASTE-42`) |

## 3. Lỗi đã gặp → cách sửa đã kiểm chứng
| Triệu chứng | Đã thử mà sai | Cách đúng | Đã ghi? |
| --- | --- | --- | --- |
| Port mặc định 3000 dễ xung đột khi render song song hoặc có server nền | Chạy không ghim cổng | Ghim `--port=3312` trong `scripts/brain/render-short.mjs` | Đã ghi (`LESSON-47`) |

## 4. Cảnh/kỹ thuật đáng giữ
- Bộ `p01_hook..p10_cta` dùng trực tiếp icon tùy biến của EP04 (`JamJars24`, `JamJars6`, `RamChipFull`, `BrainFreezeIce`, `ScaleOverload`, `TwoDoors`, `FunnelTwo`) giúp Short 04 có nhận diện hình ảnh đồng nhất 100% với Tập 04.
- Mọi phụ đề giữ gọn 2 dòng căn giữa trong Safe Zone trên `@CurioShiftMind`, không che nút CTA dưới đáy.

## 5. Lần sau làm khác đi
- Duy trì ngân sách câu thoại Short ~52–57s (dưới trần `59.5s`) để chừa đuôi an toàn khi ffmpeg mux AAC/master audio (`±0.1s`).
