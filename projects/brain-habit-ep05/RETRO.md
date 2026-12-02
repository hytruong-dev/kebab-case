# RETRO — brain-habit-ep05

## 1. Kết quả
- File: `out/brain-habit-ep05.mp4` · Thời lượng: `595.50s` (`expect 595.45s`) · Size: `1920x1080` (`450.4 MB`) · LUFS / TP: `-14.0 LUFS` / `-1.9 dBTP` · Activity: `4.00` · QA: **PASS**
- SRT: `out/brain-habit-ep05.srt` (`148 cues`) · Thumbnail: `out/thumbnails/curioshift_ep05_thumbnail_final.jpg` (`HABIT / TRAP.`)
- Số beat: `60` beats (`EP05`) + `3` bridge (`EP04`) + `3` outro (`EP06`), `144` assets.

## 2. Chủ dự án đã góp ý gì (nguyên văn) → quy tắc
| Góp ý | Quy tắc rút ra | Đã ghi? |
| --- | --- | --- |
| "làm nội dung hay hơn cho tôi, nhiều điểm mới hơn" | Áp dụng dữ liệu YouTube Studio Research (`research_ep05_10_studio.md`), đặt Hook 30s khớp Title + 2 late re-hooks, tránh lặp shape tiêu đề | Đã áp dụng |

## 3. Lỗi đã gặp → cách sửa đã kiểm chứng
| Triệu chứng | Đã thử mà sai | Cách đúng | Đã ghi? |
| --- | --- | --- | --- |
| `chrome-profile-2` (port 9334) timeout khi click `rich-textarea` trên Gemini | Chạy lại trên 9334 | Chạy trên `9333` / `9335` và tắt 3 Chrome CDP trước khi render Remotion | Có |
| `render.mjs` thiếu `film` chỉ build props | `node scripts/brain/render.mjs <slug>` | Luôn truyền `film`: `node scripts/brain/render.mjs <slug> film` | Có |

## 4. Cảnh/kỹ thuật đáng giữ
- 6 hero scenes (`H1..H6`) + 16 custom icons (`O110..O125`) + 60 beats `BrainEpisode` (`CONCURRENCY=4` ổn định, zero EPIPE).

## 5. Lần sau làm khác đi
- Copy shared `M*`/`C*`/`O*` icons từ tất cả `ep01..ep0(n-1)` (không chỉ `ep04`) vào folder tập mới.
