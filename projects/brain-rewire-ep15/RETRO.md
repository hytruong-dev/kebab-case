# RETRO — brain-rewire-ep15

> Bước 8 (/retro). Đã hoàn tất QA và lưu nhật ký sản xuất Season 3.

## 1. Kết quả
- File: `out/brain-rewire-ep15.mp4` (433,725,738 B) · Thời lượng: 572.70 s (expect 572.661 s) · LUFS / TP: -14.0 LUFS / -1.9 dBTP · QA: PASS
- Số cảnh: 58 · Engine: Remotion (`BrainEpisode`, 1920x1080 @ 60fps) · Visual activity TB: 3.61
- Audio master: `node scripts/master-audio.mjs out/brain-rewire-ep15.mp4 --tp -2.0` -> `qa-video.mjs` PASS (longest still run 0s)

## 2. Chủ dự án đã góp ý gì (nguyên văn) → quy tắc
| Góp ý | Quy tắc rút ra (cụ thể, có số) | Đã ghi? |
| --- | --- | --- |
| Đề tài #5 Outlier Studio Research (Short-broken reading & 2-Minute Rewire) + A/B Thumbnail + Short phễu | Áp dụng Pablo Delgado (171,000+ readers), Maryanne Wolf, Betsy Sparrow, Roediger Testing Effect (+50%), Feynman + 2-Minute Rewire + A/B thumbs (`2-MIN REWIRE.` / `SCREEN ROT.`) + Short 15 | [x] |

## 3. Lỗi đã gặp → cách sửa đã kiểm chứng
| Triệu chứng | Đã thử mà sai | Cách đúng | Đã ghi? |
| --- | --- | --- | --- |
| Lần `master-audio.mjs` chạy trùng tiến trình gây `EBUSY` khi đổi tên `.mastering.tmp.mp4` | Chạy song song render/master thứ 2 đè lên cùng đích MP4 | Kiểm tra `Get-CimInstance Win32_Process` trước khi khởi chạy lại render; đợi tiến trình đang chạy (`finish_ep15.ps1`) xong rồi kiểm lại bằng `qa-video.mjs` | [x] |

## 4. Cảnh/kỹ thuật đáng giữ
- Tất cả 58 cảnh kiểm tra `sheet01..07.jpg` + `brain-motion-check.mjs --min 11.5` đạt `longest still run 0s` (`motion OK`).
- Đã kiểm tra trực quan 6 frame MP4 trích xuất (`5s`, `95s`, `210s`, `330s`, `450s`, `535s`): bố cục sạch, mascot neo đáy mượt, 0 cắt chữ/trùng hình.

## 5. Lần sau làm khác đi
- Khi máy chủ vừa khởi động lại, luôn kiểm tra `Get-CimInstance Win32_Process` xem script nền (`render.mjs`/`master-audio.mjs`) còn sống không trước khi khởi chạy bản thứ hai tránh tranh chấp file output.

## 6. Thu hoạch (đã chạy)
- Logged via `node scripts/memory.mjs log-video brain-rewire-ep15`
