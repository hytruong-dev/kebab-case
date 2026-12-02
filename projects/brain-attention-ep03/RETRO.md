# RETRO — brain-attention-ep03

> Bước 8 (/retro). Kênh CurioShift (`@CurioShiftMind`) · Season 1 Episode 03.

## 1. Kết quả
- File: `out/brain-attention-ep03.mp4` (`466,212,112` bytes) · Subtitle: `out/brain-attention-ep03.srt` (`148 cues`) · Thumbnail: `out/thumbnails/curioshift_ep03_thumbnail_final.jpg`
- Thời lượng: `616.30s` (`10:16.30` vs expected `616.21s`) · `1920x1080 @ 60 fps`
- LUFS / True Peak: `-14.0 LUFS` / `-1.7 dBTP` (mastered with `node scripts/master-audio.mjs out/brain-attention-ep03.mp4 --tp -2.0`) · Mean visual activity: `3.97` · **QA: PASS**
- Số beat/nhịp: `62 beats` (`c1`–`c7`, `c6` `[BRIDGE_TRANSITION]` → Episode 04 Analysis Paralysis, `c7` `[SINGLE_OUTRO]`)
- Assets dùng: `89` total files (`24` new custom Gemini assets: `H1`–`H6`, `T1`–`T3`, `O80`–`O94` + shared mascot/props copied from EP02)
- Thời gian render: `~45 min` (`render.mjs` 60fps 36,973 frames + `master-audio.mjs` + `qa-video.mjs`)

## 2. Chủ dự án đã góp ý gì (nguyên văn) → quy tắc
| Góp ý | Quy tắc rút ra (cụ thể, có số) | Đã ghi? |
| --- | --- | --- |
| *"sản xuất video thứ 3 cho tôi đầy đủ như video 1 và 2"* | Tiếp tục chu trình chuẩn CurioShift (Season 1 chain, 62 beats, 10–11 phút, Thumbnail ≤ 3 từ không trùng Title, không tự đăng nếu chưa có lệnh `[TASTE-16]`) | Có (`TASTE-34`–`TASTE-41`, `TASTE-16`) |

## 3. Lỗi đã gặp → cách sửa đã kiểm chứng
| Triệu chứng | Đã thử mà sai | Cách đúng | Đã ghi? |
| --- | --- | --- | --- |
| `brain-motion-check.mjs --min 9` báo `✗ step_bookmark 10.2s longest still run 8s` trước khi render MP4 | Dùng `<HeroOr dim={0.28}>` với overlay chỉ `pop()` tới `t=1.5s`, phần còn lại đứng yên | Bọc nội dung overlay trong `<Drift t={t} d={d} amt={0.12}>`, thêm thanh tiến trình `<HBar>` chạy tới `d - 1.2` và nhãn/biểu tượng bật muộn ở `t=4.2s / 6.2s` → đạt `longest still run 0s`, `activity 5.9` | Đã áp dụng (`LESSON-44`) |
| TubeLab MCP offline trong phiên | Không | Báo cáo trung thực là TubeLab MCP offline, giữ nguyên góc tiếp cận đã nghiên cứu trong `PLAN_owner.md` & Playbook (`Outlier` + rotating Title shape), không bịa số liệu | Đã áp dụng (`AGENTS.md`) |

## 4. Cảnh/kỹ thuật đáng giữ
- Mẫu hình ảnh đáng giữ: Bộ hero `H1_tab_storm` (xoáy tab trình duyệt), `H2_rail_bridge` (não ping-pong trên cầu đường ray), `H3_filter_jam` (phễu lọc quá tải tam giác đỏ), `H4_residue_tether` (sợi dây đỏ kéo ngược về email cũ), `H5_clear_protocol` (bàn làm việc ấm áp với bookmark 10s), `H6_paralysis_bridge` (ngã tư biển chỉ đường rối cho Tập 04), kết hợp `O84_sticky_thread` & `O88_flow_wave`.
- Gate pre-render kết hợp `brain-stills.mjs` (soát đủ `sheet01`–`sheet07`) + `brain-motion-check.mjs --min 9` tiếp tục chặn đứng lỗi đứng hình `8s` trước khi bỏ 45 phút render full 60fps.

## 5. Lần sau làm khác đi
- Khi dùng `<HeroOr>` cho các nhịp dài `>= 9s`, mặc định bọc phần overlay trong `<Drift>` và đặt ít nhất 1 `ramp(t, ...)` hoặc mốc `pop()` ở nửa sau beat (`t >= 5s`) để không bao giờ rớt `brain-motion-check`.
- Nếu cần làm thêm Video Short 03 cho Tập 03 hoặc lên lịch đăng giờ vàng US cho Tập 03, chỉ thực hiện sau khi chủ dự án xác nhận.

## 6. Thu hoạch (chạy các lệnh này)
```bash
node scripts/memory.mjs log-video brain-attention-ep03 "The Attention Residue Trap: Why Multitasking Destroys IQ" 616.3 "EP03 completed cleanly: 62 beats, 89 assets (24 new Gemini arts + H1..H6 + T1..T3 + O80..O94), QA PASS -14.0 LUFS / -1.7 dBTP. brain-motion-check --min 9 caught still HeroOr beat step_bookmark before render."
node scripts/memory.mjs sync
```
