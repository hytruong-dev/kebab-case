# RETRO — brain-dopamine-ep02

> Hoàn thành Bước 8 (/retro) cho **CurioShift S1E02: How Cheap Dopamine Hijacks Your Brain**.

## 1. Kết quả
- File: `out/brain-dopamine-ep02.mp4` (`463.7 MB`) · Thời lượng: `647.18s` (`10:47`, `1920×1080`, `60 fps`) · LUFS / TP: `-14.0 LUFS` / `-2.0 dBTP` · **QA: PASS** (`frozen: 0`, `mean visual activity 4.31`)
- Phụ đề: `out/brain-dopamine-ep02.srt` (`15,643 bytes`, `160` cues)
- Thumbnail High-CTR: `out/thumbnails/curioshift_ep02_thumbnail_final.jpg` (`149,335 bytes`, `BASELINE CRASH.`)
- Số cảnh: `64` cảnh (`c1`–`c7`, gồm `[BRIDGE_TRANSITION]` sang EP03 và `[SINGLE_OUTRO]` mô-đun) · `74` tài nguyên hình ảnh Gemini (`24` ảnh mới EP02 + `50` ảnh sạch từ EP01)

## 2. Quy chuẩn đã áp dụng
- Xoay vòng công thức tiêu đề (`How Cheap Dopamine Hijacks Your Brain`, 37/60 ký tự) khác dạng với Tập 01 (`Why Your Brain...`) chống rủi ro lặp mẫu (`audit-channel-risk` / `[TASTE-39]`).
- Thumbnail `BASELINE CRASH.` (2 từ, 0 từ trùng tiêu đề) thống nhất phong cách chữ trắng/vàng/gạch san hô với Tập 01 (`NOT LAZY.`).
- `brain-motion-check.mjs` bắt sớm lỗi đứng hình `6s` ở `bridge_ep03` trước khi render 1080p 60fps (`[LESSON-40]`).

## 3. Lỗi đã gặp → cách sửa đã kiểm chứng
| Triệu chứng | Đã thử mà sai | Cách đúng | Đã ghi? |
| :--- | :--- | :--- | :--- |
| Render 64 ảnh tĩnh review mất ~10 phút qua CLI | Gọi `remotion-cli still` 64 lần (mỗi lần bundle lại) | `remotion/brain-stills.mjs` bundle 1 lần → `70s` cho 64 ảnh; thêm `--shot` vào `brain-motion-check.mjs` | LESSON-44 |
| AAC 320k overshoot true peak `-0.8 dBTP` sau `master-audio.mjs --tp -1.5` | Tin ngưỡng `-1.5` trước encode AAC | Dùng `--tp -2.0` khi master long-form → `-2.0 dBTP`, `-14.0 LUFS`, `QA PASS` | LESSON-45 |
| `run-thread.mjs` chờ 275s khi Gemini trả `"Sorry, something went wrong"` / `"I'm having a hard time..."` | Chỉ match `"limit/vi phạm"` | Mở rộng regex lỗi trong `tools/gemini-alt/run-thread.mjs` và mở chat mới khi bị từ chối | TASTE-14 |

## 4. Thu hoạch
Đã chạy `log-video`, `add-lesson` (`LESSON-44`, `LESSON-45`) và `node scripts/memory.mjs sync`.
