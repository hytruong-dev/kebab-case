# NHẬT KÝ SẢN XUẤT (PRODUCTION LOG)
> Mỗi video xong ghi 1 mục bằng `node scripts/memory.mjs log-video …` (bước /retro). Đọc để biết lần trước làm gì, mất bao lâu, rút ra gì.

### Video: paper-cut-film - "Remotion × HyperFrames paper-cut demo" (2026-11-18 17:30)
- **Thời lượng:** 17.4s | 1920x1080 @ 30fps | H.264 + AAC | -31.9 dB mean, -2.8 dB max (chưa master LUFS)
- **Cấu trúc:** collage reveal (HF) → plate ngày (Remotion) → torn-paper-rip (HF, slot = khung Remotion) → plate hoàng hôn + confetti alpha (Remotion) → scribble (HF) → outro stop-motion + hw-title (HF) + grain + 5 SFX.
- **Bài học rút ra:** LESSON-01..08. `hf:check` PASS lần đầu sau khi dời slot template. Chưa có giọng đọc/nhạc nền → lần sau master về -14 LUFS (TASTE-13).

### Video: eilean-mor - "Ngọn hải đăng Eilean Mor: Bí ẩn 3 người gác đèn biến mất" (2026-11-18 15:42)
- **Thời lượng:** 232.6s
- **Bài học rút ra:** 7 chương, 51 câu = 51 cảnh paper-cut (Remotion 15fps on twos), 6 thẻ chương xé giấy (HyperFrames), phụ đề 149 nhóm, giọng OmniVoice tempo 1.08, nhạc nền tự sinh (sóng + drone) ducking. QA PASS -14.0 LUFS TP -1.5, không đoạn đứng hình. Bản YouTube CRF18 384MB.

### Video: eilean-wave-scene - "Con sóng ở bến phía tây (màn chuyển động 12 lớp giấy Gemini)" (2026-11-19 02:54)
- **Thời lượng:** 26.5s
- **Bài học rút ra:** 12 prompt theo lớp, tạo qua Playwright MCP ~30s/ảnh, tải bản 2752px, khử logo 12/12, tách nền 4 lớp iso; 6 beat; QA PASS -14.0 LUFS.

### Video: eilean-assemble - "Lắp ráp cảnh mở đầu Eilean Mòr (học từ clip mẫu)" (2026-11-19 03:20)
- **Thời lượng:** 9.0s
- **Bài học rút ra:** 22 mảnh, 4 nhóm, camera đứng yên, idle motion, đèn bật là phần thưởng cuối. Component dùng chung remotion/src/paper/Assemble.tsx.

### Video: eilean-layer-assemble - "Lắp ráp cảnh mở đầu bằng 22 lớp giấy Gemini" (2026-11-19 03:50)
- **Thời lượng:** 9.5s
- **Bài học rút ra:** 22 prompt từng mảnh (nền trắng) qua Playwright MCP, khử logo 22/22, tách nền 22/22, lắp theo 4 nhóm, 22 tiếng giấy, đèn bật cuối. QA PASS -14.0 LUFS.

### Video: eilean-director-opening - "Màn mở đầu Eilean Mòr - diorama 5 lớp phông xanh (bản huấn luyện)" (2026-11-19 07:44)
- **Thời lượng:** 10.0s
- **Bài học rút ra:** Từ bản 22 mảnh bị chê rối -> sổ đạo diễn + 1 chat Gemini + khung master + 5 lớp full-bleed phông xanh (trời, biển, vách xa, đảo, hải đăng), chroma_key, khớp master ECC 0.95-0.99, mở bằng màn trắng. Skill learned/diorama-layer-pipeline. Chưa có âm thanh/QA.

### Video: transistor-1947 - "Khoảnh khắc khai sinh bóng bán dẫn tại Bell Labs (1947)" (2026-11-19 08:14)
- **Thời lượng:** 30.0s
- **Bài học rút ra:** 6 prompt theo luồng 1 chat Gemini Pro, tải bản 2752px, khử watermark 6/6, Remotion stop-motion on-twos 15fps, audio sfx mux + master -14 LUFS TP -1.5, QA PASS.

### Video: transistor-diorama - "Màn lắp ráp diorama transistor 1947 từ 5 lớp phông xanh" (2026-11-19 08:33)
- **Thời lượng:** 12.0s
- **Bài học rút ra:** Lắp ráp từng thành phần từ nền trắng: L1 nền -> L2 bệ -> L3 dây -> L4 đèn -> L5 transistor core. Khử viền 4 cạnh = 0, đèn dây tóc bừng sáng ở 6.8s, QA PASS -14 LUFS.

### Video: transistor-crystal-diorama - "Tinh the Gecmani Bell Labs 1947" (2026-11-19 10:39)
- **Thời lượng:** 12.0s
- **Bài học rút ra:** Tach lop truc tiep tu master artwork loai bo hoan toan vien xanh chroma key; tung thanh phan lap rap theo thu tu lop do sau Remotion; visual inspection tung frame.

### Video: wagon-wheel-effect - "Ảo giác Bánh xe ma: Tại sao xe chạy tới mà bánh lại quay giật lùi?" (2026-11-20 03:11)
- **Thời lượng:** 34.0s
- **Bài học rút ra:** Cấu trúc video khoa học giải thích nghịch lý: Hook xe chạy -> Phân tích nan hoa cận cảnh -> Mô hình cửa chập 24 FPS -> Sơ đồ góc quay 350 vs 10 độ -> Đèn đường 50Hz đời thực

### Video: wagon-wheel-effect - "Ao giac banh xe ma v2 (15 cau, moi cau 1 hinh)" (2026-11-20 04:20)
- **Thời lượng:** 95.3s
- **Bài học rút ra:** Video giai thich phai ve tung buoc lap luan; thi nghiem nan do 30/360/350 lam ro aliasing; giu dai an toan phu de

### Video: wagon-wheel-effect - "Ao giac banh xe ma v3 (24 asset Gemini cua chu nhan + bai giang 15 buoc)" (2026-11-20 07:20)
- **Thời lượng:** 95.7s
- **Bài học rút ra:** Asset Gemini phai do lai hinh hoc; noi Chrome thuong qua CDP de dung tai khoan khac

### Video: wagon-wheel-effect - "Ao giac banh xe ma v4 (them 8 nen boi canh + 10 dao cu)" (2026-11-20 08:07)
- **Thời lượng:** 95.7s
- **Bài học rút ra:** Moi canh 1 nen boi canh rieng + dao cu chuyen dong phu; giua nen de tron cho so do

### Video: brain-procrastination-ep01 - "Why Your Brain Loves Procrastinating (EP01, English, Brain & Psychology)" (2026-11-20 09:09)
- **Thời lượng:** 376.0s
- **Bài học rút ra:** English Kokoro voice; Gemini quota ~14 imgs -> mascot via Gemini, rest as SVG icons; 51 one-line beats; -14.0 LUFS QA PASS

### Video: brain-procrastination-ep01-v2 - "EP01 v2 — fully illustrated with Gemini (64 images, 3 accounts)" (2026-11-20 10:40)
- **Thời lượng:** 376.0s
- **Bài học rút ra:** Each icon reads public/brain/ep01/<id>.png via AssetCtx (fallback to vector); 6 hero images used as backdrops; 3 thumbnails in out/thumbnails; QA PASS -14.0 LUFS

### Video: brain-procrastination-ep01-v2b - "S1E01 rebuilt from owner doc v2 — 10:22, 60 fps, modular bridge + single outro" (2026-11-20 19:23)
- **Thời lượng:** 622.0s
- **Bài học rút ra:** Doc voiceover verbatim + 21 sourced research beats to hit 10-11 min; 77 Gemini imgs via 3 parallel accounts; motion-check gate before the 20-min render; QA PASS -14.0 LUFS

### Video: brain-procrastination-ep01-v2c - "S1E01 v2 — all objects are Gemini images (strict asset mode)" (2026-11-21 04:51)
- **Thời lượng:** 622.0s
- **Bài học rút ra:** Owner: vector head/brain not allowed -> iconsImg strict (throws on missing asset), +8 Gemini objects (flame, weight, knot, stranger, fist, video card, door, moon); assets.py suffix bug fixed; QA PASS

### Video: brain-procrastination-ep01-v3 - "S1E01 Studio Full-Bleed Edition (10:22, 60fps, Stage + BottomMascot + GlassCard + asset audit)" (2026-11-22 16:15)
- **Thời lượng:** 622.3s
- **Bài học rút ra:** TASTE-36/37 + LESSON-43: full-bleed Stage backdrop across all 72 beats, zero bottom strip, BottomMascot flush to y=1080, fixed swapped Gemini assets (Clock/Heart/Lock/Cookie/Scanner/Crt/Briefcase/Bell), varied transitions, QA PASS -14.0 LUFS TP -1.4

### Video: curioshift-short-01 - "Stop Calling Yourself Lazy. It's a Brain Glitch. #shorts" (2026-11-27 07:20)
- **Thời lượng:** 38.0s
- **Bài học rút ra:** IfverseTales-inspired 9:16 60fps Short with top escalating status pill, bold 2-color ALL-CAPS captions above safe zone, @CurioShiftMind watermark, and EP01 Related Video funnel

### Video: brain-dopamine-ep02 - "How Cheap Dopamine Hijacks Your Brain (S1E02 — CurioShift)" (2026-11-27 10:02)
- **Thời lượng:** 647.2s
- **Bài học rút ra:** 64 scenes, 24 new Gemini assets (6 heroes, 3 thumbs, 15 props) + 50 verified EP01 assets, single-bundle brain-stills, motion-check caught bridge_ep03 pre-render, mastered -14.0 LUFS / -2.0 dBTP QA PASS

### Video: curioshift-short-02 - "43.6" (2026-11-28 01:53)
- **Thời lượng:** -14.0s
- **Bài học rút ra:** -1.5

### Video: brain-attention-ep03 - "The Attention Residue Trap: Why Multitasking Destroys IQ" (2026-11-28 03:49)
- **Thời lượng:** 616.3s
- **Bài học rút ra:** EP03 completed cleanly: 62 beats, 89 assets (24 new Gemini arts + H1..H6 + T1..T3 + O80..O94), QA PASS -14.0 LUFS / -1.7 dBTP. brain-motion-check --min 9 caught still HeroOr beat step_bookmark before render.

### Video: curioshift-short-03 - "Your Brain Loses 10 IQ Points Switching Tabs #shorts" (2026-11-29 06:02)
- **Thời lượng:** 48.0s
- **Bài học rút ra:** Short 03 completed: 10 beats, 15 SRT cues, QA PASS -14.0 LUFS / -2.0 dBTP, activity 6.74. Visual check caught 3-line subtitle wraps and pointing mascot reuse before shipping.

### Video: brain-paralysis-ep04 - "Analysis Paralysis: Why Too Many Goals Freeze Your Brain" (2026-11-30 11:37)
- **Thời lượng:** 617.3s
- **Bài học rút ra:** Fixed Title align-center offsets & lowered Remotion render concurrency=4 to eliminate ffmpeg EPIPE

### Video: curioshift-short-04 - "24 Choices Made People Buy 10x Less Jam #shorts" (2026-11-30 11:37)
- **Thời lượng:** 57.1s
- **Bài học rút ra:** Custom EP04 Jam/RAM/Door icons inside BrainShort 10-beat funnel staying under 59.5s QA cap

### Video: brain-habit-ep05 - "The Habit Loop: Why You Avoid Goals You Actually Love" (2026-12-01 05:14)
- **Thời lượng:** 595.5s
- **Bài học rút ra:** 60-beat MIT Graybiel/Schultz/Wood/Milkman/Fogg/Lally explainer + 2 late re-hooks + H1..H6/O110..O125; QA PASS -14.0 LUFS / -1.9 dBTP

### Video: curioshift-short-05 - "Motivation vs Habit Loop: Why Discipline Fails #shorts" (2026-12-01 05:14)
- **Thời lượng:** 50.1s
- **Bài học rút ra:** 10-beat 9:16 Short funneling to EP05; trimmed AAC tail to 50.11s for QA PASS

### Video: brain-reset-ep06 - "The 7-Day Neuroplasticity Reset That Rewires Your Brain" (2026-12-01 05:14)
- **Thời lượng:** 569.4s
- **Bài học rút ra:** 56-beat Season 1 Finale (Merzenich/Lembke/Mark/Buzsaki/Walker/Stanford/Scullin) + Season 2 EP07 Spotlight Effect bridge; QA PASS -14.0 LUFS / -2.0 dBTP

### Video: curioshift-short-06 - "10 Minutes of Boredom Rewires Your Dopamine #shorts" (2026-12-01 05:14)
- **Thời lượng:** 51.8s
- **Bài học rút ra:** 10-beat 9:16 Short funneling to EP06; QA PASS -14.0 LUFS / -2.0 dBTP

### Video: brain-spotlight-ep07 - "EP07: Why You Feel Watched (The Spotlight Effect)" (2026-12-03 06:11)
- **Thời lượng:** 513.6s
- **Bài học rút ra:** Sync O/M/C shared icons across ep07-10; master-audio EPERM retry safe

### Video: curioshift-short-07 - "Short 07: Nobody Is Watching Like You Think" (2026-12-03 06:11)
- **Thời lượng:** 48.0s
- **Bài học rút ra:** Match qa-video --expect to rendered BrainShort duration

### Video: brain-zeigarnik-ep08 - "EP08: Why Your Brain Loops at 2 AM (Zeigarnik Effect)" (2026-12-03 06:11)
- **Thời lượng:** 513.1s
- **Bài học rút ra:** Shorten wide Title strings (<24 chars) to avoid 1920px edge clipping

### Video: curioshift-short-08 - "Short 08: Why Your Brain Loops at 2 AM" (2026-12-03 06:11)
- **Thời lượng:** 46.3s
- **Bài học rút ra:** Copy O*/M*/C* across ep07-10 so Shorts cross-refs never 404

### Video: brain-dunning-ep09 - "EP09: Why Being Wrong Feels Right (Dunning-Kruger)" (2026-12-03 06:11)
- **Thời lượng:** 535.6s
- **Bài học rút ra:** Patched thumbnail corner + clean 1080p render QA PASS

### Video: curioshift-short-09 - "Short 09: Why Your Brain Defends Errors" (2026-12-03 06:11)
- **Thời lượng:** 47.3s
- **Bài học rút ra:** 9:16 safe zones + 2-color CAPS captions + @CurioShiftMind watermark

### Video: brain-traps-ep10 - "EP10: 5 Mental Traps Smart Brains Fall For" (2026-12-03 06:11)
- **Thời lượng:** 517.5s
- **Bài học rút ra:** Trim +0.10s AAC muxing tail with ffmpeg -t <expect> -c copy before QA

### Video: curioshift-short-10 - "Short 10: 4 Traps Your Brain Was Never Built For" (2026-12-03 06:11)
- **Thời lượng:** 47.5s
- **Bài học rút ra:** Season 2 Finale funnel CTA Short QA PASS

### Video: brain-halo-ep11 - "5 Tiny Ways Your Brain Leaks Power In 2 Seconds" (2026-12-04 15:21)
- **Thời lượng:** 553.2s
- **Bài học rút ra:** EP11 Season 3 Premiere (Thin-Slicing & Halo): 59 continuous-flow shots, 24 custom Gemini assets + A/B thumbs, QA PASS 553.20s @ -14.0 LUFS.

### Video: brain-herd-ep12 - "Why Smart Brains Confess To Lies Under Social Pressure" (2026-12-04 15:21)
- **Thời lượng:** 551.8s
- **Bài học rút ra:** EP12 Conformity & Manipulation Defense (Asch/Berns/Freedman): 57 shots, regenerated O226/O227 clean margins, QA PASS 551.80s @ -14.0 LUFS.

### Video: brain-fakerest-ep13 - "If You Feel Exhausted After Resting, Watch This" (2026-12-04 15:21)
- **Thời lượng:** 559.1s
- **Bài học rút ra:** EP13 Functional Freeze & NSDR Reset: 58 shots, fixed O238/O246/O248 isolation with positive margin prompts, QA PASS 559.10s @ -14.0 LUFS.

### Video: curioshift-short-11 - "Short 11 — Your Brain Leaks Power In 2.0 Seconds" (2026-12-04 15:21)
- **Thời lượng:** 43.8s
- **Bài học rút ra:** Short 11 9:16 funnel for EP11: audioDir=short11, 10 fast beats + Related Video CTA, QA PASS 43.80s @ -14.1 LUFS.

### Video: curioshift-short-12 - "Short 12 — Why 75% Confess To An Obvious Lie" (2026-12-04 15:21)
- **Thời lượng:** 46.5s
- **Bài học rút ra:** Short 12 9:16 funnel for EP12: audioDir=short12, 10 fast beats + Related Video CTA, QA PASS 46.50s @ -14.1 LUFS.

### Video: curioshift-short-13 - "Short 13 — Rested All Weekend Yet Battery At 12%?" (2026-12-04 15:21)
- **Thời lượng:** 47.3s
- **Bài học rút ra:** Short 13 9:16 funnel for EP13: audioDir=short13, 10 fast beats + Related Video CTA, QA PASS 47.30s @ -14.0 LUFS.

### Video: curioshift-short-14 - "Short 14 — Former Smart Kids Who Freeze At 25" (2026-12-04 15:21)
- **Thời lượng:** 46.2s
- **Bài học rút ra:** Short 14 9:16 funnel for EP14: audioDir=short14, AAC tail trimmed 46.30->46.21s, QA PASS 46.21s @ -14.1 LUFS.

### Video: curioshift-short-15 - "Short 15 — Fix Scroll-Broken Memory In 8 Minutes" (2026-12-04 15:21)
- **Thời lượng:** 46.7s
- **Bài học rút ra:** Short 15 9:16 funnel for EP15: audioDir=short15, 10 fast beats + Related Video CTA, QA PASS 46.70s @ -14.0 LUFS.

### Video: brain-gifted-ep14 - "Why Former Smart Kids Freeze When Work Matters" (2026-12-04 15:38)
- **Thời lượng:** 585.8s
- **Bài học rút ra:** EP14 Gifted-Kid Burnout & Anhedonia: 58 shots, fixed O259 edge clipping via centered mask prompt, QA PASS 585.80s @ -14.0 LUFS.

### Video: brain-rewire-ep15 - "Give Me 8 Minutes: Fix Your Scroll-Broken Memory" (2026-12-04 16:42)
- **Thời lượng:** 572.7s
- **Bài học rút ra:** EP15 Season 3 Finale (Delgado 171k/Wolf/Sparrow/Roediger/Feynman): 58 continuous-flow shots, full-bleed heroes + A/B thumbs + Short 15 funnel, QA PASS 572.70s @ -14.0 LUFS / -1.9 dBTP.
