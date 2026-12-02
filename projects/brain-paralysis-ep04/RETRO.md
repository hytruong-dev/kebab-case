# RETRO — brain-paralysis-ep04

> Bước 8 (/retro). Đã hoàn thành render, master audio, kiểm tra QA & 8 khung hình thực tế từ MP4.

## 1. Kết quả
- File: `out/brain-paralysis-ep04.mp4` (`517.1 MB`) · Thời lượng: `617.30 s` (`expect 617.2 s`) · LUFS / TP: `-14.0 LUFS / -1.7 dBTP` · QA: **QA PASS**
- Subtitle: `out/brain-paralysis-ep04.srt` (`140` cues) · Thumbnail: `out/thumbnails/curioshift_ep04_thumbnail_final.jpg`
- Số cảnh / beats: `66` beats · Bộ ảnh ep04: `105` assets (bao gồm `6` hero + `3` thumb + `15` icon mới vẽ bằng Gemini, dùng lại bộ mascot/icons chuẩn)
- Motion gate (`brain-motion-check.mjs --min 9`): `29` beats ≥ 9s đạt `longest still run 0s`, `motion OK`.

## 2. Chủ dự án đã góp ý gì (nguyên văn) → quy tắc
| Góp ý | Quy tắc rút ra (cụ thể, có số) | Đã ghi? |
| --- | --- | --- |
| *"Tôi cần bạn mỗi lần làm tập mới làm 1 video dài và 1 video shorts cho tôi"* | `[TASTE-42]` Mỗi lần sản xuất tập mới cho CurioShift mặc định đi trọn cặp 1 tập dài (`BrainEpisode`, 10–11 phút) + 1 Short (`BrainShort`, 30–59s) phễu kéo về tập dài | Đã ghi (`TASTE-42`) |

## 3. Lỗi đã gặp → cách sửa đã kiểm chứng
| Triệu chứng | Đã thử mà sai | Cách đúng | Đã ghi? |
| --- | --- | --- | --- |
| `<Title>` mặc định `align="center"` ở bên trái bị cắt chữ; `<HBar>` trên nền Hero hẹp đè chữ `val` | Đặt `<Title x={380..430}>` không có `align="left"`; đặt `<Sub x={375}>` cạnh lề trái | Dùng `x={960}` (toàn khung), `x={1255..1275}` (bên phải mascot), hoặc `align="left"` với `x >= 120` & `<Sub x >= 430>`; rút gọn label `<HBar>` ngắn trên Hero | Đang ghi |
| Render dài 37,032 frame với `--concurrency=8` bị `prespawn-ffmpeg write EPIPE` | Chạy lại nguyên `--concurrency=8 --log=error` | Giảm mặc định `--concurrency=4` và bật `--log=info` trong `scripts/brain/render.mjs` | Đã ghi (`LESSON-48`) |
| Port 3000 đụng dev server gây lỗi asset khi render | Render không ghim `--port` | Ghim `--port=3311` (`render.mjs`) và `--port=3312` (`render-short.mjs`) | Đã ghi (`LESSON-47`) |

## 4. Cảnh/kỹ thuật đáng giữ
- Bộ `brain-stills.mjs <slug> 1,8,21,30` cho phép re-render chỉ các frame vừa chỉnh sửa trong ~15 giây thay vì chờ toàn bộ 66 stills.
- Thumbnail `curioshift_ep04_thumbnail_final.jpg` dùng nền sạch `T2` + chữ `CHOICE TRAP.` (2 từ, 0 trùng chữ tiêu đề) đặt vùng trống góc trái/trên.

## 5. Lần sau làm khác đi
- Khi viết `epNN/shots.tsx`, chạy `Select-String -Pattern '<Title|<HBar|<Sub'` rà tọa độ ngay trước lần chạy `brain-stills.mjs` đầu tiên.
- Luôn kiểm tra port `3311/3312` trống trước khi chạy lại render sau sự cố.
