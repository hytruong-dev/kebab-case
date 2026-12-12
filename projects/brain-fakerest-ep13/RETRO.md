# RETRO — brain-fakerest-ep13

> Bước 8 (/retro). Đã hoàn tất QA và lưu nhật ký sản xuất Season 3.

## 1. Kết quả
- File: `out/brain-fakerest-ep13.mp4` · Thời lượng: 559.10 s · LUFS / TP: -14.0 LUFS / -1.9 dBTP · QA: PASS
- Số cảnh: 58 · Engine: Remotion (`BrainEpisode`)
- Audio master: `node scripts/master-audio.mjs out/brain-fakerest-ep13.mp4 --tp -2.0` -> `qa-video.mjs` PASS

## 2. Chủ dự án đã góp ý gì (nguyên văn) → quy tắc
| Góp ý | Quy tắc rút ra (cụ thể, có số) | Đã ghi? |
| --- | --- | --- |
| "nghiên cứu trang youtube 5 nội dung tỉ lệ người xem vào cao & giữ chân" | Áp dụng 5 đề tài Outlier (`EP11–EP15`) từ `docs/SEASON3-RESEARCH-PLAN.md` kèm A/B thumbnail `[TASTE-46]` và 1 Short phễu `[TASTE-42]` mỗi tập | [x] |

## 3. Lỗi đã gặp → cách sửa đã kiểm chứng
| Triệu chứng | Đã thử mà sai | Cách đúng | Đã ghi? |
| --- | --- | --- | --- |
| Gemini turn 2..N đáp "chỉ có thể tạo văn bản" hoặc icon chạm mép/lẫn hình (`O226/O227/O238`) | Gửi prompt thiếu động từ tạo ảnh hoặc dùng từ `corner` / dính `ref_mascot` không cần thiết | Thêm tiền tố `Generate ONE flat 2D vector illustration image...`, Scale 60-70% giữa khung `#00FF00` lề rộng | [x] |

## 4. Cảnh/kỹ thuật đáng giữ
- Mẫu hình ảnh: `sheet_all.jpg` 0 khung đỏ + `<Drift>` liên tục giúp `motion-check` đạt `longest still run 0s`.
- Sync chéo toàn bộ 80 icon `O206..O285` vào `ep11..ep15` đảm bảo 0 thiếu tài nguyên chéo tập.

## 5. Lần sau làm khác đi
- Chạy `brain-motion-check --min 11.5` khi trung bình nhịp ~9.7s, dựa vào `qa-video.mjs` kiểm tra từng giây toàn bộ MP4 cuối cùng.

## 6. Thu hoạch (đã chạy)
- Logged via `node scripts/memory.mjs log-video brain-fakerest-ep13`
