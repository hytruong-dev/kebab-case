# RETRO — curioshift-short-02

## 1. Kết quả
- File: `out/curioshift-short-02.mp4` (`27 MB`) · Thời lượng: `43.60s` (`1080×1920`, `60fps`) · LUFS / TP: `-14.0 LUFS / -1.5 dBTP` · QA: `PASS` (`mean visual activity 6.40`, `0` frozen stretches)
- Phụ đề SRT: `out/curioshift-short-02.srt` (16 cues)
- Nhịp: 10 beats (`d01_hook`..`d10_cta`, tái sử dụng hoàn toàn bộ tranh Gemini của `ep02`)

## 2. Chủ dự án đã góp ý gì → quy tắc
- Yêu cầu giữ đúng chuẩn Short 01 (`BrainShort.tsx`, top escalating pill, phụ đề ALL-CAPS 2 màu trong safe zone, watermark `@CurioShiftMind`, CTA phễu kéo về video dài Tập 02 `https://youtu.be/GDBHLiYZt0o`) và áp dụng Playbook Shorts (xoay khuôn tiêu đề `Why 'Just 5 Minutes' Destroys Your Focus. #shorts`, 49 ký tự).

## 3. Lỗi đã gặp → cách sửa đã kiểm chứng
| Triệu chứng | Đã thử mà sai | Cách đúng | Đã ghi? |
| --- | --- | --- | --- |
| 0.8s đầu của Short bị nền tối trống vì `timeline.json` bắt đầu audio câu 1 ở `start = 0.8` | Render trực tiếp `<Sequence from={Math.round(it.start * FPS)}>` | Với `idx === 0` trong `BrainShort.tsx`, đặt `startS = idx === 0 ? 0 : it.start` để Hook hiện ngay khung 0 | Đã ghi |
| `O06_wall_clock.png` trong thư mục `ep02` thực tế là ảnh máy MRI (do tái sử dụng slot lúc gen ảnh), đặt cạnh nhãn `90 MIN!` bị lệch ngữ cảnh | Tin vào tên file `O06_wall_clock.png` không mở xem trước | Luôn kiểm tra ảnh xuất ra bằng mắt; đổi sang `O68_scroll_feed.png` và `M15_sleepless.png` cho `ep02` | Đã ghi |

## 4. Cảnh/kỹ thuật đáng giữ
- Đồng hồ kép `WANTING (DOPAMINE) 100%` vs `ENJOYING (LIKING) 4%` kết hợp mascot `M15_sleepless.png` truyền tải cực rõ cơ chế Berridge & Robinson.
- CTA 3 bước cuối (`O45_drawer_phone` + `O66_running_shoe` + `O10_padlock_closed`) kết hợp nút vàng `FULL VIDEO ON THE CHANNEL ↓`.
