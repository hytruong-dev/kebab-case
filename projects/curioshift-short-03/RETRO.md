# RETRO — curioshift-short-03

## 1. Kết quả
- File: `out/curioshift-short-03.mp4` (`29.8 MB`) · Thời lượng: `48.00s` (`1080×1920`, `60fps`) · LUFS / TP: `-14.0 LUFS / -2.0 dBTP` · QA: `PASS` (`mean visual activity 6.74`, `0` frozen stretches)
- Phụ đề SRT: `out/curioshift-short-03.srt` (`15 cues`)
- Nhịp: 10 beats (`a01_hook`..`a10_cta`, dùng toàn bộ asset Gemini của `ep03`)

## 2. Chủ dự án đã góp ý gì → quy tắc
- Chủ dự án yêu cầu quy tắc cố định (`TASTE-42`): mỗi lần làm tập mới cho `CurioShift` PHẢI làm đồng thời **1 video dài + 1 video Shorts** tương ứng, và lệnh làm xong lên lịch đăng lên YouTube theo giờ vàng US.

## 3. Lỗi đã gặp → cách sửa đã kiểm chứng
| Triệu chứng | Đã thử mà sai | Cách đúng | Đã ghi? |
| --- | --- | --- | --- |
| `48.00s` (AAC padding) vs `--expect 47.9` lệch `0.10000000000000142s` làm `qa-video` báo `✗ expected-duration` | Chỉnh bằng cảm tính | Chỉnh `tail` lên `0.48` trong `brain.json` (`47.93s` → `48.00s` chênh `0.07s ≤ 0.1s`) + sửa wrap 3 dòng ở `a01_hook`, `a05_stanford` và đổi mascot `a02_iq_drop` sang `M04_overthinking.png` | Đã áp dụng |

## 4. Cảnh/kỹ thuật đáng giữ
- Nhịp ping-pong `a03_pingpong` (`O04_laptop_blank` ↔ `O05_smartphone` + cầu chuyển hướng `O81_railway_switch` + `O02_brain_glow` bay theo đường parabol) minh họa cực trực quan cơ chế Prefrontal Cortex đơn luồng.
- Chuỗi `a06_residue` → `a07_twentythree` → `a09_bookmark` → `a10_cta` dẫn phễu mượt về Tập 03 dài.

