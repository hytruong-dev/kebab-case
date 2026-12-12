# RETRO — brain-gifted-ep14

> Bước 8 (/retro). Đã hoàn tất QA và lưu nhật ký sản xuất Season 3.

## 1. Kết quả
- File: \out/brain-gifted-ep14.mp4\ · Thời lượng: 585.80 s · LUFS / TP: -14.0 LUFS / -2.0 dBTP · QA: PASS
- Số cảnh: 58 · Engine: Remotion (\BrainEpisode\) · Visual activity TB: 3.40
- Audio master: ode scripts/master-audio.mjs out/brain-gifted-ep14.mp4 --tp -2.0\ -> \qa-video.mjs\ PASS

## 2. Chủ dự án đã góp ý gì (nguyên văn) → quy tắc
| Góp ý | Quy tắc rút ra (cụ thể, có số) | Đã ghi? |
| --- | --- | --- |
| Đề tài #4 Outlier Studio Research + A/B Thumbnail + Short phễu | Áp dụng Mueller & Dweck + Schultz RPE + Neff, xoay khuôn tiêu đề Why Former ..., A/B thumbs + Short 14 | [x] |

## 3. Lỗi đã gặp → cách sửa đã kiểm chứng
| Triệu chứng | Đã thử mà sai | Cách đúng | Đã ghi? |
| --- | --- | --- | --- |
| \O259_hidden_scorecard\ lần đầu chạm mép trên-phải (khung đỏ \sheet_all.jpg\) | Prompt dùng \curtain corner\ dính góc | Đổi sang 5% scale in center, eye-mask shield, wide #00FF00 margins\ -> 0 khung đỏ | [x] |

## 4. Cảnh/kỹ thuật đáng giữ
- Tất cả 58 cảnh kiểm tra \sheet01..07.jpg\ + \--min 11.5\ đạt \longest still run 0s\.

## 5. Lần sau làm khác đi
- Tránh từ khóa \corner\/\edge\ trong prompt icon :1\ để không bị khung đỏ \ssets.py\.

## 6. Thu hoạch (đã chạy)
- Logged via ode scripts/memory.mjs log-video brain-gifted-ep14