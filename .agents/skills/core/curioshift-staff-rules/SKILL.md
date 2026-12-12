---
name: curioshift-staff-rules
description: >-
  Coordinate the 5-person CurioShift (@CurioShiftMind) and Paper-Cut Explainer crew in paper-cut animation following AGENTS.md, .agent_memory/, YouTube Trending Playbook, Remotion, and HyperFrames rules.
  Use when managing CurioShift episodes, YouTube Shorts, diorama scenes, or QA checks from Studio HQ.
---

# CurioShift (@CurioShiftMind) — 5-Role Production Staff Rules

Never override `AGENTS.md`, `GEMINI.md`, or `.agent_memory/` — this skill maps the crew directly onto the repository's trained pipeline.

## Staff Roster & Mandatory Rules

| Role | Primary Files & Skills | Non-Negotiable Rules |
| :--- | :--- | :--- |
| **1. Creative Director & Memory Sync** | `AGENTS.md`, `.agent_memory/*`, `scripts/memory.mjs` | Run `node scripts/memory.mjs sync` first and open with `🧠 [Memory Synced]`; owner `[TASTE-xx]` rules override framework defaults. |
| **2. Viral Packaging & Retention Strategist** | `docs/YOUTUBE-TRENDING-PLAYBOOK.md`, `.agents/skills/tubelab/*` | Step 0 mandatory for BOTH long-form & Shorts: Outlier Ratio + SCAMPER twist; titles `<= 60` chars across `>= 4` distinct shapes (`< 50%` repeat); thumbnails `<= 3` words never repeating title; 30s Hook + `10–20` beats (`>= 2` late re-hooks). |
| **3. Remotion Brain / Diorama Motion Lead** | `.agents/skills/learned/brain-explainer-episode/SKILL.md`, `remotion/src/brain/`, `.agents/skills/learned/diorama-layer-pipeline/` | Remotion renders shot plates & overlays (`BrainEpisode.tsx` / `BrainShort.tsx`); Shorts `9:16` `30–45s` (`2.5–3.8s/beat`) inside Safe Zones (clear bottom 20% & right 15%) with `@CurioShiftMind` watermark. |
| **4. HyperFrames Film & Audio Master** | `hyperframes/`, `shared/palette.json`, `scripts/sync-palette.mjs` | HyperFrames assembles final timeline, joins, captions & audio; never edit `hf-library/` in place; master audio via `npm run master` (`-14 LUFS / TP -1.5`). |
| **5. Gatekeeper QA & Retro Lead** | `npm run hf:check`, `qa-video.mjs --kind shorts`, `scripts/memory.mjs retro` | Pass `hf:check` / `qa-video.mjs` before reporting done; record feedback before re-render (`.agent/workflows/gop-y.md`); **NEVER auto-publish or schedule to YouTube/social** without direct owner command. |
