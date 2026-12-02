# RETRO — curioshift-short-05

## 1. Kết quả
- File: `out/curioshift-short-05.mp4` · Thời lượng: `50.11s` (`expect 50.09s`) · Size: `1080x1920` · LUFS / TP: `-14.0 LUFS` / `-2.0 dBTP` · Activity: `5.41` · QA: **PASS**
- SRT: `out/curioshift-short-05.srt` (`16 cues`) · Số beat: `10` (`s5_01_hook..s5_10_cta`), funnel → EP05.

## 2. Lỗi đã gặp → cách sửa đã kiểm chứng
| Triệu chứng | Đã thử mà sai | Cách đúng | Đã ghi? |
| --- | --- | --- | --- |
| `M08_burnout.png` 404 khi render Short 05 | Chỉ copy shared icons từ `ep04` | Copy `M*`/`C*`/`O*` từ cả `ep01..ep04` vào `ep05` | Có |
| `expected-duration` lệch `0.11s` (`50.20s vs 50.09s`) do AAC tail | Chạy trực tiếp | `ffmpeg -i out/curioshift-short-05.mp4 -t 50.10 -c copy` → `50.11s` (`QA PASS`) | Có |
