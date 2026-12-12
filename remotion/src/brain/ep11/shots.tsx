// Auto-generated Episode EP11 shots (59 shots) — continuous flow [TASTE-38], Gemini assets [TASTE-35].
import React from "react";
import { Arrow, BottomMascot, C, FONT, GlassCard, Hero, Pic, S, Tag, Title, pop, ramp } from "../kit";
import * as Icons from "../iconsImg";
import type { ShotProps } from "../kit";

const HArrow: React.FC<{ x: number; y: number; len?: number; p: number; color: string }> = ({ x, y, len = 180, p, color }) => (
  <Arrow x1={x} y1={y} x2={x + len} y2={y} p={p} color={color} w={9} />
);

const HBar: React.FC<{ x: number; y: number; w: number; p: number; color: string; label: string; val?: string }> = ({
  x, y, w, p, color, label, val,
}) => (
  <div style={{ position: "absolute", left: x, top: y, width: w }}>
    <div style={{ display: "flex", justifyContent: "space-between", fontFamily: FONT, fontWeight: 800, fontSize: 28, marginBottom: 12 }}>
      <span style={{ color: C.text }}>{label}</span>
      {val && <span style={{ color }}>{val}</span>}
    </div>
    <div style={{ width: w, height: 34, borderRadius: 18, background: C.panel, border: `2px solid ${C.line}` }}>
      <div style={{ width: Math.max(8, w * p), height: 30, borderRadius: 16, background: color, boxShadow: `0 0 20px ${color}88` }} />
    </div>
  </div>
);

const M: React.FC<{ n: string; t: number; x?: number; y?: number; size?: number; at?: number; flip?: boolean }> = ({
  n, t, x = 400, y = 640, size = 780, at = 0, flip,
}) => {
  const safeN = n === "M08_burnout" ? "M15_sleepless" : n === "M11_polishing" ? "M06_distracted" : n;
  if (safeN !== "M12_running" && safeN !== "M13_relaxing" && safeN !== "M14_stressed_papers" && y >= 560 && size >= 520) {
    return <BottomMascot n={safeN} x={x} size={size} t={t} at={at} flip={flip} />;
  }
  return <Pic n={safeN} cx={x} cy={y} size={size} k={pop(t, at, 0.45)} t={t} float={6} flip={flip} />;
};

const Drift: React.FC<{ t: number; d: number; children: React.ReactNode }> = ({ t, d, children }) => {
  const p = Math.min(1, t / Math.max(1, d));
  return (
    <div style={{
      position: "absolute", inset: 0,
      transform: `scale(${1 + 0.06 * p}) translate(${Math.sin(t * 0.4) * 10}px, ${Math.cos(t * 0.35) * 6}px)`,
      transformOrigin: "50% 45%",
    }}>
      {children}
    </div>
  );
};

const Ico: React.FC<{ name: keyof typeof Icons; x: number; y: number; s?: number; k?: number; t?: number }> = ({ name, x, y, s = 1, k = 1, t }) => {
  const Comp = Icons[name] as React.FC<{ x: number; y: number; s?: number; k?: number; t?: number }>;
  return <Comp x={x} y={y} s={s} k={k} t={t} />;
};

export const SHOTS: Record<string, React.FC<ShotProps>> = {
  hook_two_sec_room: ({ t, d }) => (
    <>
      <Hero n="H1_two_second_halo" t={t} d={d} from={1.0} to={1.08} />
      <div style={{ position: "absolute", inset: 0, background: "rgba(15,23,42,0.22)" }} />
      <Drift t={t} d={d}>
        <Tag x={960} y={105} text="SEASON 3 · THE 2-SECOND VERDICT" bg={C.coral} k={pop(t, 0.15)} size={28} />
        <GlassCard x={110} y={200} w={690} h={340} k={pop(t, 0.3)} accent={C.coral}>
          <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 36, color: C.coral, marginBottom: 14 }}>GRADED BEFORE SAYING HELLO</div>
          <div style={{ fontFamily: FONT, fontSize: 28, color: C.text, lineHeight: 1.4 }}>Within two seconds, strangers' brains quietly score competence, composure, and standing.</div>
        </GlassCard>
        <Tag x={960} y={870} text="Snap judgment filter" bg={C.coral} k={pop(t, 0.55)} size={28} />
      </Drift>
    </>
  ),
  hook_ideas_ignored: ({ t, d }) => (
    <Drift t={t} d={d}>
      <Tag x={960} y={115} text="SAME IDEA · DIFFERENT REACTION" bg={C.amber} k={pop(t, 0.1)} size={28} />
      <GlassCard x={160} y={230} w={740} h={440} k={pop(t, 0.25)} accent={C.coral}>
        <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 22, color: C.coral, letterSpacing: 2, marginBottom: 10 }}>YOUR CALM POINT</div>
        <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 42, color: C.text, marginBottom: 14 }}>Brushed Aside</div>
        <div style={{ fontFamily: FONT, fontSize: 28, color: C.dim, lineHeight: 1.45 }}>Soft phrasing leaves room for doubt.</div>
      </GlassCard>
      <GlassCard x={1020} y={230} w={740} h={440} k={pop(t, 0.45)} accent={C.teal}>
        <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 22, color: C.teal, letterSpacing: 2, marginBottom: 10 }}>LOUDER PEER</div>
        <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 42, color: C.text, marginBottom: 14 }}>Instant Nods</div>
        <div style={{ fontFamily: FONT, fontSize: 28, color: C.dim, lineHeight: 1.45 }}>Confident framing triggers Halo bias.</div>
      </GlassCard>
      <Tag x={960} y={840} text="Delivery tilts perceived truth" bg={C.teal} k={pop(t, 0.75)} size={28} />
    </Drift>
  ),
  hook_halo_system: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M02_pointing" t={t} x={310} y={690} size={700} at={0.1} />
      <Title x={1120} y={140} text="2-SECOND SNAP SHORTCUT" color={C.amber} k={pop(t, 0.1)} />
      <S>
        <Ico name="TwoSecTimer" x={820} y={470} s={1.05} k={pop(t, 0.2)} t={t} />
        <HArrow x={1010} y={470} len={170} p={ramp(t, 0.45, 0.55)} color={C.amber} />
        <Ico name="HaloLens" x={1380} y={470} s={1.05} k={pop(t, 0.55)} t={t} />
      </S>
      <Tag x={1120} y={840} text="Thin-Slicing + Halo Effect" bg={C.amber} k={pop(t, 0.8)} size={28} />
    </Drift>
  ),
  hook_promise: ({ t, d }) => (
    <Drift t={t} d={d}>
      <Tag x={960} y={125} text="EPISODE 11 · HARVARD + MICHIGAN" bg={C.teal} k={pop(t, 0.1)} size={28} />
      <S>
        <Ico name="TwoSecTimer" x={440} y={440} s={0.95} k={pop(t, 0.2)} t={t} />
        <Ico name="SorryStamp" x={960} y={440} s={0.95} k={pop(t, 0.4)} t={t} />
        <Ico name="GratitudeBadge" x={1480} y={440} s={0.95} k={pop(t, 0.6000000000000001)} t={t} />
      </S>
      <Tag x={440} y={665} text="2s Thin-Slice" bg={C.amber} k={pop(t, 0.3)} size={26} />
      <Tag x={960} y={665} text="5 Power Leaks" bg={C.coral} k={pop(t, 0.5)} size={26} />
      <Tag x={1480} y={665} text="5 Calm Resets" bg={C.teal} k={pop(t, 0.7)} size={26} />
      <Tag x={960} y={860} text="Seal silent status leaks daily" bg={C.amber} k={pop(t, 0.85)} size={28} />
    </Drift>
  ),
  hook_not_arrogance: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M10_victorious" t={t} x={320} y={690} size={700} at={0.1} />
      <GlassCard x={640} y={140} w={1120} h={320} k={pop(t, 0.2)} accent={C.teal}>
        <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 22, color: C.teal, letterSpacing: 2, marginBottom: 10 }}>CALM &gt; LOUD EGO</div>
        <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 42, color: C.text, marginBottom: 12 }}>Zero Fake Alpha Posturing</div>
        <div style={{ fontFamily: FONT, fontSize: 28, color: C.dim, lineHeight: 1.4 }}>Trying to sound aggressive triggers social distrust immediately; calm clarity wins cleanly.</div>
      </GlassCard>
      <S><Ico name="WarmthCompass" x={1200} y={660} s={0.95} k={pop(t, 0.45)} t={t} /></S>
      <Tag x={1200} y={875} text="Calm composure wins trust" bg={C.teal} k={pop(t, 0.75)} size={28} />
    </Drift>
  ),
  hook_cost_career: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M15_sleepless" t={t} x={270} y={690} size={680} at={0.15} />
      <Title x={960} y={135} text="COST OF SILENT STATUS LEAKS" color={C.coral} k={pop(t, 0.1)} />
      <HBar x={540} y={300} w={1160} p={ramp(t, 0.35, 0.85) * 0.9} color={C.coral} label="Daily Effort Expended" val="2X HARD" />
      <HBar x={540} y={480} w={1160} p={ramp(t, 0.6, 0.85) * 0.32} color={C.amber} label="Credit & Listening Time" val="HALVED" />
      <Tag x={960} y={850} text="Silent leaks discount good work" bg={C.coral} k={pop(t, 0.85)} size={28} />
    </Drift>
  ),
  hook_video_box: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M06_distracted" t={t} x={310} y={690} size={700} at={0.1} />
      <Title x={1120} y={140} text="VIDEO CALLS DECIDE FAST" color={C.sky} k={pop(t, 0.1)} />
      <S>
        <Ico name="MuteScreen" x={820} y={470} s={1.05} k={pop(t, 0.2)} t={t} />
        <HArrow x={1010} y={470} len={170} p={ramp(t, 0.45, 0.55)} color={C.amber} />
        <Ico name="HaloLens" x={1380} y={470} s={1.05} k={pop(t, 0.55)} t={t} />
      </S>
      <Tag x={1120} y={840} text="Tone beats slides before sharing" bg={C.amber} k={pop(t, 0.8)} size={28} />
    </Drift>
  ),
  hook_roadmap_halo: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M07_eureka" t={t} x={320} y={690} size={700} at={0.1} />
      <GlassCard x={640} y={140} w={1120} h={320} k={pop(t, 0.2)} accent={C.teal}>
        <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 22, color: C.teal, letterSpacing: 2, marginBottom: 10 }}>INSIDE PERCEPTION</div>
        <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 42, color: C.text, marginBottom: 12 }}>How 2.0s Shapes Whole Meetings</div>
        <div style={{ fontFamily: FONT, fontSize: 28, color: C.dim, lineHeight: 1.4 }}>Let's walk inside classic psychology experiments exposing why small cues dominate logic.</div>
      </GlassCard>
      <S><Ico name="TwoSecTimer" x={1200} y={660} s={0.95} k={pop(t, 0.45)} t={t} /></S>
      <Tag x={1200} y={875} text="Harvard + Michigan findings" bg={C.teal} k={pop(t, 0.75)} size={28} />
    </Drift>
  ),
  hook_open_loop: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M01_explaining" t={t} x={310} y={690} size={700} at={0.1} />
      <Title x={1120} y={140} text="FIRST 2.0 SECONDS COUNT" color={C.amber} k={pop(t, 0.1)} />
      <S>
        <Ico name="TwoSecTimer" x={820} y={470} s={1.05} k={pop(t, 0.2)} t={t} />
        <HArrow x={1010} y={470} len={170} p={ramp(t, 0.45, 0.55)} color={C.teal} />
        <Ico name="VerdictCard" x={1380} y={470} s={1.05} k={pop(t, 0.55)} t={t} />
      </S>
      <Tag x={1120} y={840} text="What strangers scan first" bg={C.teal} k={pop(t, 0.8)} size={28} />
    </Drift>
  ),
  ambady_1993: ({ t, d }) => (
    <>
      <Hero n="H2_ambady_warm_cold" t={t} d={d} from={1.0} to={1.08} />
      <div style={{ position: "absolute", inset: 0, background: "rgba(15,23,42,0.22)" }} />
      <Drift t={t} d={d}>
        <Tag x={960} y={105} text="AMBADY & ROSENTHAL · HARVARD (1993)" bg={C.amber} k={pop(t, 0.15)} size={28} />
        <GlassCard x={110} y={200} w={690} h={340} k={pop(t, 0.3)} accent={C.amber}>
          <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 36, color: C.amber, marginBottom: 14 }}>MUTE 2-SECOND THIN-SLICING</div>
          <div style={{ fontFamily: FONT, fontSize: 28, color: C.text, lineHeight: 1.4 }}>Strangers watched tiny silent teacher clips with zero slides or words audible.</div>
        </GlassCard>
        <Tag x={960} y={870} text="Harvard Thin-Slicing study" bg={C.amber} k={pop(t, 0.55)} size={28} />
      </Drift>
    </>
  ),
  two_second_match: ({ t, d }) => (
    <Drift t={t} d={d}>
      <Title x={960} y={135} text="MUTE CLIP VS FULL SEMESTER" color={C.teal} k={pop(t, 0.1)} />
      <HBar x={260} y={300} w={1400} p={ramp(t, 0.35, 0.85) * 0.88} color={C.teal} label="2-Second Silent Clip Rating" val="NEAR IDENTICAL" />
      <HBar x={260} y={480} w={1400} p={ramp(t, 0.6, 0.85) * 0.9} color={C.amber} label="Full-Semester Student Score" val="BASELINE" />
      <Tag x={960} y={850} text="2s mute clip matched whole term" bg={C.teal} k={pop(t, 0.85)} size={28} />
    </Drift>
  ),
  zero_audio_cues: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M02_pointing" t={t} x={310} y={690} size={700} at={0.1} />
      <Title x={1120} y={140} text="ZERO WORDS · INSTANT SCORE" color={C.amber} k={pop(t, 0.1)} />
      <S>
        <Ico name="MuteScreen" x={820} y={470} s={1.05} k={pop(t, 0.2)} t={t} />
        <HArrow x={1010} y={470} len={170} p={ramp(t, 0.45, 0.55)} color={C.amber} />
        <Ico name="TwoSecTimer" x={1380} y={470} s={1.05} k={pop(t, 0.55)} t={t} />
      </S>
      <Tag x={1120} y={840} text="Posture & ease predict scores" bg={C.amber} k={pop(t, 0.8)} size={28} />
    </Drift>
  ),
  nisbett_wilson_1977: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M01_explaining" t={t} x={320} y={690} size={700} at={0.1} />
      <GlassCard x={640} y={140} w={1120} h={320} k={pop(t, 0.2)} accent={C.amber}>
        <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 22, color: C.amber, letterSpacing: 2, marginBottom: 10 }}>NISBETT &amp; WILSON (1977)</div>
        <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 42, color: C.text, marginBottom: 12 }}>Michigan Belgian Lecturer Test</div>
        <div style={{ fontFamily: FONT, fontSize: 28, color: C.dim, lineHeight: 1.4 }}>Students rated the exact same professor on warm vs tense video clips.</div>
      </GlassCard>
      <S><Ico name="WarmColdReel" x={1200} y={660} s={0.95} k={pop(t, 0.45)} t={t} /></S>
      <Tag x={1200} y={875} text="Famous Halo Effect study" bg={C.amber} k={pop(t, 0.75)} size={28} />
    </Drift>
  ),
  belgian_professor: ({ t, d }) => (
    <Drift t={t} d={d}>
      <Tag x={960} y={115} text="IDENTICAL PERSON · TWO REELS" bg={C.amber} k={pop(t, 0.1)} size={28} />
      <GlassCard x={160} y={230} w={740} h={440} k={pop(t, 0.25)} accent={C.teal}>
        <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 22, color: C.teal, letterSpacing: 2, marginBottom: 10 }}>WARM &amp; UNHURRIED</div>
        <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 42, color: C.text, marginBottom: 14 }}>Glowing Halo</div>
        <div style={{ fontFamily: FONT, fontSize: 28, color: C.dim, lineHeight: 1.45 }}>High energy, relaxed pace, warm tone.</div>
      </GlassCard>
      <GlassCard x={1020} y={230} w={740} h={440} k={pop(t, 0.45)} accent={C.coral}>
        <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 22, color: C.coral, letterSpacing: 2, marginBottom: 10 }}>COLD &amp; RUSHED</div>
        <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 42, color: C.text, marginBottom: 14 }}>Harsh Horns</div>
        <div style={{ fontFamily: FONT, fontSize: 28, color: C.dim, lineHeight: 1.45 }}>Tight shoulders, irritated rush.</div>
      </GlassCard>
      <Tag x={960} y={840} text="Only opening warmth changed" bg={C.coral} k={pop(t, 0.75)} size={28} />
    </Drift>
  ),
  halo_distortion: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M10_victorious" t={t} x={310} y={690} size={700} at={0.1} />
      <Title x={1120} y={140} text="WARM HALO LIFTS ALL SCORES" color={C.teal} k={pop(t, 0.1)} />
      <S>
        <Ico name="HaloLens" x={820} y={470} s={1.05} k={pop(t, 0.2)} t={t} />
        <HArrow x={1010} y={470} len={170} p={ramp(t, 0.45, 0.55)} color={C.teal} />
        <Ico name="VerdictCard" x={1380} y={470} s={1.05} k={pop(t, 0.55)} t={t} />
      </S>
      <Tag x={1120} y={840} text="Boosted looks, logic & voice" bg={C.teal} k={pop(t, 0.8)} size={28} />
    </Drift>
  ),
  horn_effect_flip: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M04_overthinking" t={t} x={310} y={690} size={700} at={0.1} />
      <Title x={1120} y={140} text="TENSE TONE DROPS ALL" color={C.coral} k={pop(t, 0.1)} />
      <S>
        <Ico name="WarmColdReel" x={820} y={470} s={1.05} k={pop(t, 0.2)} t={t} />
        <HArrow x={1010} y={470} len={170} p={ramp(t, 0.45, 0.55)} color={C.coral} />
        <Ico name="AccentWave" x={1380} y={470} s={1.05} k={pop(t, 0.55)} t={t} />
      </S>
      <Tag x={1120} y={840} text="Identical accent rated harsher" bg={C.coral} k={pop(t, 0.8)} size={28} />
    </Drift>
  ),
  blind_to_bias: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M04_overthinking" t={t} x={320} y={690} size={700} at={0.1} />
      <GlassCard x={640} y={140} w={1120} h={320} k={pop(t, 0.2)} accent={C.coral}>
        <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 22, color: C.coral, letterSpacing: 2, marginBottom: 10 }}>UNCONSCIOUS BLIND SPOT</div>
        <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 42, color: C.text, marginBottom: 12 }}>Reviewers Denied Any Bias</div>
        <div style={{ fontFamily: FONT, fontSize: 28, color: C.dim, lineHeight: 1.4 }}>Listeners insisted their accent rating was purely objective while Halo steered them.</div>
      </GlassCard>
      <S><Ico name="Cross" x={1200} y={660} s={0.95} k={pop(t, 0.45)} t={t} /></S>
      <Tag x={1200} y={875} text="Brains hide snap shortcuts" bg={C.coral} k={pop(t, 0.75)} size={28} />
    </Drift>
  ),
  asch_central_traits: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M01_explaining" t={t} x={310} y={690} size={700} at={0.1} />
      <Title x={1120} y={140} text="SOLOMON ASCH (1946)" color={C.amber} k={pop(t, 0.1)} />
      <S>
        <Ico name="WarmthCompass" x={820} y={470} s={1.05} k={pop(t, 0.2)} t={t} />
        <HArrow x={1010} y={470} len={170} p={ramp(t, 0.45, 0.55)} color={C.teal} />
        <Ico name="Check" x={1380} y={470} s={1.05} k={pop(t, 0.55)} t={t} />
      </S>
      <Tag x={1120} y={840} text="One warm trait anchors sketch" bg={C.teal} k={pop(t, 0.8)} size={28} />
    </Drift>
  ),
  energy_saving_brain: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M01_explaining" t={t} x={310} y={690} size={700} at={0.1} />
      <Title x={1120} y={140} text="WHY SYSTEM 1 GAMBLES" color={C.teal} k={pop(t, 0.1)} />
      <S>
        <Ico name="HeuristicBolt" x={820} y={470} s={1.05} k={pop(t, 0.2)} t={t} />
        <HArrow x={1010} y={470} len={170} p={ramp(t, 0.45, 0.55)} color={C.amber} />
        <Ico name="TwoSecTimer" x={1380} y={470} s={1.05} k={pop(t, 0.55)} t={t} />
      </S>
      <Tag x={1120} y={840} text="Snap filter saves glucose" bg={C.amber} k={pop(t, 0.8)} size={28} />
    </Drift>
  ),
  thorndike_1920: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M02_pointing" t={t} x={320} y={690} size={700} at={0.1} />
      <GlassCard x={640} y={140} w={1120} h={320} k={pop(t, 0.2)} accent={C.amber}>
        <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 22, color: C.amber, letterSpacing: 2, marginBottom: 10 }}>EDWARD THORNDIKE (1920)</div>
        <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 42, color: C.text, marginBottom: 12 }}>Origin of Halo Spillover</div>
        <div style={{ fontFamily: FONT, fontSize: 28, color: C.dim, lineHeight: 1.4 }}>Evaluators rated officers uniformly across unrelated traits off one initial impression.</div>
      </GlassCard>
      <S><Ico name="HaloRing" x={1200} y={660} s={0.95} k={pop(t, 0.45)} t={t} /></S>
      <Tag x={1200} y={875} text="Spillover distorts later traits" bg={C.amber} k={pop(t, 0.75)} size={28} />
    </Drift>
  ),
  silence_reads_truth: ({ t, d }) => (
    <Drift t={t} d={d}>
      <Title x={960} y={135} text="WHEN DO INTERVIEWERS DECIDE?" color={C.amber} k={pop(t, 0.1)} />
      <HBar x={260} y={300} w={1400} p={ramp(t, 0.35, 0.85) * 0.9} color={C.coral} label="First Gut Verdict Formed" val="90% EARLY" />
      <HBar x={260} y={480} w={1400} p={ramp(t, 0.6, 0.85) * 0.25} color={C.teal} label="Analytical Q&A Leftover" val="10% LATE" />
      <Tag x={960} y={850} text="90% gut impression locks early" bg={C.amber} k={pop(t, 0.85)} size={28} />
    </Drift>
  ),
  first_second_multiplier: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M07_eureka" t={t} x={310} y={690} size={700} at={0.1} />
      <Title x={1120} y={140} text="OPENING FILTER MULTIPLIER" color={C.teal} k={pop(t, 0.1)} />
      <S>
        <Ico name="TwoSecTimer" x={820} y={470} s={1.05} k={pop(t, 0.2)} t={t} />
        <HArrow x={1010} y={470} len={170} p={ramp(t, 0.45, 0.55)} color={C.teal} />
        <Ico name="HaloLens" x={1380} y={470} s={1.05} k={pop(t, 0.55)} t={t} />
      </S>
      <Tag x={1120} y={840} text="Calm multiplies later logic" bg={C.teal} k={pop(t, 0.8)} size={28} />
    </Drift>
  ),
  rehook_five_leaks: ({ t, d }) => (
    <>
      <Hero n="H3_five_power_leaks" t={t} d={d} from={1.0} to={1.08} />
      <div style={{ position: "absolute", inset: 0, background: "rgba(15,23,42,0.22)" }} />
      <Drift t={t} d={d}>
        <Tag x={960} y={105} text="RE-HOOK · 5 SILENT LEAKS" bg={C.coral} k={pop(t, 0.15)} size={28} />
        <GlassCard x={110} y={200} w={690} h={340} k={pop(t, 0.3)} accent={C.coral}>
          <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 36, color: C.coral, marginBottom: 14 }}>WHY SMART IDEAS SOUND SMALL</div>
          <div style={{ fontFamily: FONT, fontSize: 28, color: C.text, lineHeight: 1.4 }}>Five micro-habits drain credibility unconsciously before your evidence even arrives.</div>
        </GlassCard>
        <Tag x={960} y={870} text="Spot 5 silent power leaks" bg={C.coral} k={pop(t, 0.55)} size={28} />
      </Drift>
    </>
  ),
  leak1_apologize: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M04_overthinking" t={t} x={310} y={690} size={700} at={0.1} />
      <Title x={1120} y={140} text="LEAK 1 · PRE-APOLOGIES" color={C.coral} k={pop(t, 0.1)} />
      <S>
        <Ico name="SorryStamp" x={820} y={470} s={1.05} k={pop(t, 0.2)} t={t} />
        <HArrow x={1010} y={470} len={170} p={ramp(t, 0.45, 0.55)} color={C.coral} />
        <Ico name="DownwardArrow" x={1380} y={470} s={1.05} k={pop(t, 0.55)} t={t} />
      </S>
      <Tag x={1120} y={840} text="'Sorry to bother' begs space" bg={C.coral} k={pop(t, 0.8)} size={28} />
    </Drift>
  ),
  apology_cost: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M02_pointing" t={t} x={320} y={690} size={700} at={0.1} />
      <GlassCard x={640} y={140} w={1120} h={320} k={pop(t, 0.2)} accent={C.coral}>
        <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 22, color: C.coral, letterSpacing: 2, marginBottom: 10 }}>COST OF NEEDLESS SORRIES</div>
        <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 42, color: C.text, marginBottom: 12 }}>Frames Ideas As An Intrusion</div>
        <div style={{ fontFamily: FONT, fontSize: 28, color: C.dim, lineHeight: 1.4 }}>Saying sorry when zero harm occurred lowers perceived standing before speaking.</div>
      </GlassCard>
      <S><Ico name="SorryStamp" x={1200} y={660} s={0.95} k={pop(t, 0.45)} t={t} /></S>
      <Tag x={1200} y={875} text="Save sorry for real mistakes" bg={C.coral} k={pop(t, 0.75)} size={28} />
    </Drift>
  ),
  leak2_hedging: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M06_distracted" t={t} x={310} y={690} size={700} at={0.1} />
      <Title x={1120} y={140} text="LEAK 2 · 'JUST' + UPTALK" color={C.coral} k={pop(t, 0.1)} />
      <S>
        <Ico name="UptalkCurve" x={820} y={470} s={1.05} k={pop(t, 0.2)} t={t} />
        <HArrow x={1010} y={470} len={170} p={ramp(t, 0.45, 0.55)} color={C.amber} />
        <Ico name="HedgeScissors" x={1380} y={470} s={1.05} k={pop(t, 0.55)} t={t} />
      </S>
      <Tag x={1120} y={840} text="Turning facts into nervous questions" bg={C.amber} k={pop(t, 0.8)} size={28} />
    </Drift>
  ),
  linguistics_uptalk: ({ t, d }) => (
    <Drift t={t} d={d}>
      <Title x={960} y={135} text="VOCAL SIGNAL CREDIBILITY" color={C.coral} k={pop(t, 0.1)} />
      <HBar x={260} y={300} w={1400} p={ramp(t, 0.35, 0.85) * 0.88} color={C.teal} label="Clean Falling Cadence" val="HIGH WEIGHT" />
      <HBar x={260} y={480} w={1400} p={ramp(t, 0.6, 0.85) * 0.28} color={C.coral} label="Excessive Hedges & Uptalk" val="LOW TRUST" />
      <Tag x={960} y={850} text="Rising pitch invites interruptions" bg={C.coral} k={pop(t, 0.85)} size={28} />
    </Drift>
  ),
  leak3_fear_pause: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M05_panicked" t={t} x={310} y={690} size={700} at={0.1} />
      <Title x={1120} y={140} text="LEAK 3 · SPRINTING SILENCE" color={C.coral} k={pop(t, 0.1)} />
      <S>
        <Ico name="SilentPauseOrb" x={820} y={470} s={1.05} k={pop(t, 0.2)} t={t} />
        <HArrow x={1010} y={470} len={170} p={ramp(t, 0.45, 0.55)} color={C.coral} />
        <Ico name="TwoSecTimer" x={1380} y={470} s={1.05} k={pop(t, 0.55)} t={t} />
      </S>
      <Tag x={1120} y={840} text="180 wpm rush kills calm weight" bg={C.coral} k={pop(t, 0.8)} size={28} />
    </Drift>
  ),
  rushing_cortisol: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M15_sleepless" t={t} x={320} y={690} size={700} at={0.1} />
      <GlassCard x={640} y={140} w={1120} h={320} k={pop(t, 0.2)} accent={C.coral}>
        <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 22, color: C.coral, letterSpacing: 2, marginBottom: 10 }}>ADRENALINE TEMPO TRAP</div>
        <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 42, color: C.text, marginBottom: 12 }}>Pleading For Quick Approval</div>
        <div style={{ fontFamily: FONT, fontSize: 28, color: C.dim, lineHeight: 1.4 }}>Stress tightens vocal cords and makes rushed answers sound unconfident.</div>
      </GlassCard>
      <S><Ico name="AccentWave" x={1200} y={660} s={0.95} k={pop(t, 0.45)} t={t} /></S>
      <Tag x={1200} y={875} text="Fast panic reads defensive" bg={C.coral} k={pop(t, 0.75)} size={28} />
    </Drift>
  ),
  leak4_overexplain: ({ t, d }) => (
    <Drift t={t} d={d}>
      <Tag x={960} y={115} text="LEAK 4 · OVER-EXPLAINING 'NO'" bg={C.amber} k={pop(t, 0.1)} size={28} />
      <GlassCard x={160} y={230} w={740} h={440} k={pop(t, 0.25)} accent={C.coral}>
        <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 22, color: C.coral, letterSpacing: 2, marginBottom: 10 }}>NEEDLESS TRIAL</div>
        <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 42, color: C.text, marginBottom: 14 }}>4-Sentence Defense</div>
        <div style={{ fontFamily: FONT, fontSize: 28, color: C.dim, lineHeight: 1.45 }}>Furnishes unsolicited excuses &amp; guilt.</div>
      </GlassCard>
      <GlassCard x={1020} y={230} w={740} h={440} k={pop(t, 0.45)} accent={C.teal}>
        <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 22, color: C.teal, letterSpacing: 2, marginBottom: 10 }}>CALM BOUNDARY</div>
        <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 42, color: C.text, marginBottom: 14 }}>Clean 1-Line Answer</div>
        <div style={{ fontFamily: FONT, fontSize: 28, color: C.dim, lineHeight: 1.45 }}>'Thursday is full; Friday works.'</div>
      </GlassCard>
      <Tag x={960} y={840} text="Alibis imply weak standing" bg={C.teal} k={pop(t, 0.75)} size={28} />
    </Drift>
  ),
  self_defense_trial: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M04_overthinking" t={t} x={310} y={690} size={700} at={0.1} />
      <Title x={1120} y={140} text="THREE UNASKED ALIBIS" color={C.coral} k={pop(t, 0.1)} />
      <S>
        <Ico name="OverexplainStack" x={820} y={470} s={1.05} k={pop(t, 0.2)} t={t} />
        <HArrow x={1010} y={470} len={170} p={ramp(t, 0.45, 0.55)} color={C.coral} />
        <Ico name="VerdictCard" x={1380} y={470} s={1.05} k={pop(t, 0.55)} t={t} />
      </S>
      <Tag x={1120} y={840} text="Only nervous standing over-defends" bg={C.coral} k={pop(t, 0.8)} size={28} />
    </Drift>
  ),
  leak5_fidget_shrink: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M06_distracted" t={t} x={310} y={690} size={700} at={0.1} />
      <Title x={1120} y={140} text="LEAK 5 · PERMISSION SCAN" color={C.coral} k={pop(t, 0.1)} />
      <S>
        <Ico name="ShrinkingChair" x={820} y={470} s={1.05} k={pop(t, 0.2)} t={t} />
        <HArrow x={1010} y={470} len={170} p={ramp(t, 0.45, 0.55)} color={C.coral} />
        <Ico name="CrowdConform" x={1380} y={470} s={1.05} k={pop(t, 0.55)} t={t} />
      </S>
      <Tag x={1120} y={840} text="Darting eyes shrink your seat" bg={C.coral} k={pop(t, 0.8)} size={28} />
    </Drift>
  ),
  treadmill_compliance: ({ t, d }) => (
    <Drift t={t} d={d}>
      <Title x={960} y={135} text="COMBINED LEAK SIGNAL" color={C.coral} k={pop(t, 0.1)} />
      <HBar x={260} y={300} w={1400} p={ramp(t, 0.35, 0.85) * 0.24} color={C.coral} label="Authority Perceived" val="LOW" />
      <HBar x={260} y={480} w={1400} p={ramp(t, 0.6, 0.85) * 0.86} color={C.amber} label="Listener Interruption Rate" val="HIGH" />
      <Tag x={960} y={850} text="5 micro-leaks invite interruptions" bg={C.coral} k={pop(t, 0.85)} size={28} />
    </Drift>
  ),
  micro_qualifier_cost: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M04_overthinking" t={t} x={310} y={690} size={700} at={0.1} />
      <Title x={1120} y={140} text="SLIDE HEDGE PENALTY" color={C.coral} k={pop(t, 0.1)} />
      <S>
        <Ico name="UptalkCurve" x={820} y={470} s={1.05} k={pop(t, 0.2)} t={t} />
        <HArrow x={1010} y={470} len={170} p={ramp(t, 0.45, 0.55)} color={C.coral} />
        <Ico name="OverexplainStack" x={1380} y={470} s={1.05} k={pop(t, 0.55)} t={t} />
      </S>
      <Tag x={1120} y={840} text="Shrinking words shrink buy-in" bg={C.coral} k={pop(t, 0.8)} size={28} />
    </Drift>
  ),
  breathless_rush_pitch: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M04_overthinking" t={t} x={310} y={690} size={700} at={0.1} />
      <Title x={1120} y={140} text="SKIPPING BREATH AT PERIODS" color={C.amber} k={pop(t, 0.1)} />
      <S>
        <Ico name="AccentWave" x={820} y={470} s={1.05} k={pop(t, 0.2)} t={t} />
        <HArrow x={1010} y={470} len={170} p={ramp(t, 0.45, 0.55)} color={C.coral} />
        <Ico name="SilentPauseOrb" x={1380} y={470} s={1.05} k={pop(t, 0.55)} t={t} />
      </S>
      <Tag x={1120} y={840} text="No breathing signals expectation of loss" bg={C.coral} k={pop(t, 0.8)} size={28} />
    </Drift>
  ),
  head_nod_excess: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M02_pointing" t={t} x={320} y={690} size={700} at={0.1} />
      <GlassCard x={640} y={140} w={1120} h={320} k={pop(t, 0.2)} accent={C.coral}>
        <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 22, color: C.coral, letterSpacing: 2, marginBottom: 10 }}>SUBMISSIVE OVER-NODDING</div>
        <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 42, color: C.text, marginBottom: 12 }}>Signaling Plea Over Conviction</div>
        <div style={{ fontFamily: FONT, fontSize: 28, color: C.dim, lineHeight: 1.4 }}>Compulsive rapid nodding while stating flat facts signals anxious deference.</div>
      </GlassCard>
      <S><Ico name="ShrinkingChair" x={1200} y={660} s={0.95} k={pop(t, 0.45)} t={t} /></S>
      <Tag x={1200} y={875} text="Hold steady head stillness" bg={C.coral} k={pop(t, 0.75)} size={28} />
    </Drift>
  ),
  spotlight_overlap: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M04_overthinking" t={t} x={320} y={690} size={700} at={0.1} />
      <GlassCard x={640} y={140} w={1120} h={320} k={pop(t, 0.2)} accent={C.amber}>
        <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 22, color: C.amber, letterSpacing: 2, marginBottom: 10 }}>SPOTLIGHT ANXIETY LINK</div>
        <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 42, color: C.text, marginBottom: 12 }}>Over-Managing Others' Mood</div>
        <div style={{ fontFamily: FONT, fontSize: 28, color: C.dim, lineHeight: 1.4 }}>From EP07: internal anxiety pushes you to volunteer low-status disclaimers.</div>
      </GlassCard>
      <S><Ico name="StageCone" x={1200} y={660} s={0.95} k={pop(t, 0.45)} t={t} /></S>
      <Tag x={1200} y={875} text="Internal spotlight fuels leaks" bg={C.amber} k={pop(t, 0.75)} size={28} />
    </Drift>
  ),
  rehook_calm_flip: ({ t, d }) => (
    <>
      <Hero n="H4_fiske_warm_strong" t={t} d={d} from={1.0} to={1.08} />
      <div style={{ position: "absolute", inset: 0, background: "rgba(15,23,42,0.22)" }} />
      <Drift t={t} d={d}>
        <Tag x={960} y={105} text="LATE RE-HOOK · CALM POWER" bg={C.teal} k={pop(t, 0.15)} size={28} />
        <GlassCard x={110} y={200} w={690} h={340} k={pop(t, 0.3)} accent={C.teal}>
          <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 36, color: C.teal, marginBottom: 14 }}>HOW QUIET MINDS OWN ROOMS</div>
          <div style={{ fontFamily: FONT, fontSize: 28, color: C.text, lineHeight: 1.4 }}>Acting loud triggers distrust; five gentle calibration shifts restore effortless respect.</div>
        </GlassCard>
        <Tag x={960} y={870} text="5 calm authority resets" bg={C.teal} k={pop(t, 0.55)} size={28} />
      </Drift>
    </>
  ),
  fix1_gratitude_swap: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M07_eureka" t={t} x={310} y={690} size={700} at={0.1} />
      <Title x={1120} y={140} text="SHIFT 1 · GRATITUDE SWAP" color={C.teal} k={pop(t, 0.1)} />
      <S>
        <Ico name="SorryStamp" x={820} y={470} s={1.05} k={pop(t, 0.2)} t={t} />
        <HArrow x={1010} y={470} len={170} p={ramp(t, 0.45, 0.55)} color={C.amber} />
        <Ico name="GratitudeBadge" x={1380} y={470} s={1.05} k={pop(t, 0.55)} t={t} />
      </S>
      <Tag x={1120} y={840} text="'Thank you for patience' > 'Sorry'" bg={C.amber} k={pop(t, 0.8)} size={28} />
    </Drift>
  ),
  gratitude_status: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M10_victorious" t={t} x={320} y={690} size={700} at={0.1} />
      <GlassCard x={640} y={140} w={1120} h={320} k={pop(t, 0.2)} accent={C.teal}>
        <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 22, color: C.teal, letterSpacing: 2, marginBottom: 10 }}>SYMMETRIC ELEVATION</div>
        <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 42, color: C.text, marginBottom: 12 }}>Lifts Both Sides Cleanly</div>
        <div style={{ fontFamily: FONT, fontSize: 28, color: C.dim, lineHeight: 1.4 }}>Appreciation honors time without lowering your own value inside the room.</div>
      </GlassCard>
      <S><Ico name="GratitudeBadge" x={1200} y={660} s={0.95} k={pop(t, 0.45)} t={t} /></S>
      <Tag x={1200} y={875} text="Symmetry beats self-shrinking" bg={C.teal} k={pop(t, 0.75)} size={28} />
    </Drift>
  ),
  fix2_clean_period: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M02_pointing" t={t} x={310} y={690} size={700} at={0.1} />
      <Title x={1120} y={140} text="SHIFT 2 · LAND DOWNWARD" color={C.teal} k={pop(t, 0.1)} />
      <S>
        <Ico name="HedgeScissors" x={820} y={470} s={1.05} k={pop(t, 0.2)} t={t} />
        <HArrow x={1010} y={470} len={170} p={ramp(t, 0.45, 0.55)} color={C.teal} />
        <Ico name="DownwardArrow" x={1380} y={470} s={1.05} k={pop(t, 0.55)} t={t} />
      </S>
      <Tag x={1120} y={840} text="Delete 'just' · Drop final note" bg={C.teal} k={pop(t, 0.8)} size={28} />
    </Drift>
  ),
  cialdini_pre_suasion: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M01_explaining" t={t} x={320} y={690} size={700} at={0.1} />
      <GlassCard x={640} y={140} w={1120} h={320} k={pop(t, 0.2)} accent={C.amber}>
        <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 22, color: C.amber, letterSpacing: 2, marginBottom: 10 }}>ROBERT CIALDINI · PRE-SUASION</div>
        <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 42, color: C.text, marginBottom: 12 }}>Clean Opening Frames Weight</div>
        <div style={{ fontFamily: FONT, fontSize: 28, color: C.dim, lineHeight: 1.4 }}>Unhedged first phrases prime listeners to weigh your next evidence seriously.</div>
      </GlassCard>
      <S><Ico name="VerdictCard" x={1200} y={660} s={0.95} k={pop(t, 0.45)} t={t} /></S>
      <Tag x={1200} y={875} text="Clean frame primes respect" bg={C.amber} k={pop(t, 0.75)} size={28} />
    </Drift>
  ),
  fix3_two_sec_pause: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M10_victorious" t={t} x={310} y={690} size={700} at={0.1} />
      <Title x={1120} y={140} text="SHIFT 3 · 2-SEC CROWN PAUSE" color={C.teal} k={pop(t, 0.1)} />
      <S>
        <Ico name="SilentPauseOrb" x={820} y={470} s={1.05} k={pop(t, 0.2)} t={t} />
        <HArrow x={1010} y={470} len={170} p={ramp(t, 0.45, 0.55)} color={C.teal} />
        <Ico name="TwoSecTimer" x={1380} y={470} s={1.05} k={pop(t, 0.55)} t={t} />
      </S>
      <Tag x={1120} y={840} text="Breathe calmly · Speak 10% slower" bg={C.teal} k={pop(t, 0.8)} size={28} />
    </Drift>
  ),
  pause_confidence: ({ t, d }) => (
    <Drift t={t} d={d}>
      <Title x={960} y={135} text="3-SECOND PAUSE IN NEGOTIATION" color={C.teal} k={pop(t, 0.1)} />
      <HBar x={260} y={300} w={1400} p={ramp(t, 0.35, 0.85) * 0.9} color={C.teal} label="Perceived Composure" val="HIGH" />
      <HBar x={260} y={480} w={1400} p={ramp(t, 0.6, 0.85) * 0.12} color={C.coral} label="Self-Bidding Panic" val="ZERO" />
      <Tag x={960} y={850} text="Calm speakers own silence" bg={C.teal} k={pop(t, 0.85)} size={28} />
    </Drift>
  ),
  fix4_verdict_first: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M07_eureka" t={t} x={310} y={690} size={700} at={0.1} />
      <Title x={1120} y={140} text="SHIFT 4 · VERDICT FIRST" color={C.teal} k={pop(t, 0.1)} />
      <S>
        <Ico name="VerdictCard" x={820} y={470} s={1.05} k={pop(t, 0.2)} t={t} />
        <HArrow x={1010} y={470} len={170} p={ramp(t, 0.45, 0.55)} color={C.teal} />
        <Ico name="OverexplainStack" x={1380} y={470} s={1.05} k={pop(t, 0.55)} t={t} />
      </S>
      <Tag x={1120} y={840} text="State answer first · Keep reasons brief" bg={C.teal} k={pop(t, 0.8)} size={28} />
    </Drift>
  ),
  economy_of_words: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M01_explaining" t={t} x={320} y={690} size={700} at={0.1} />
      <GlassCard x={640} y={140} w={1120} h={320} k={pop(t, 0.2)} accent={C.teal}>
        <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 22, color: C.teal, letterSpacing: 2, marginBottom: 10 }}>ECONOMY OF WORDS</div>
        <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 42, color: C.text, marginBottom: 12 }}>Short Sentences Pull Focus</div>
        <div style={{ fontFamily: FONT, fontSize: 28, color: C.dim, lineHeight: 1.4 }}>One crisp unpadded boundary lets listeners lean forward naturally.</div>
      </GlassCard>
      <S><Ico name="DownwardArrow" x={1200} y={660} s={0.95} k={pop(t, 0.45)} t={t} /></S>
      <Tag x={1200} y={875} text="Crisp clarity beats rambling" bg={C.teal} k={pop(t, 0.75)} size={28} />
    </Drift>
  ),
  fix5_open_warmth: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M10_victorious" t={t} x={310} y={690} size={700} at={0.1} />
      <Title x={1120} y={140} text="SHIFT 5 · CALM WARMTH" color={C.amber} k={pop(t, 0.1)} />
      <S>
        <Ico name="WarmthCompass" x={820} y={470} s={1.05} k={pop(t, 0.2)} t={t} />
        <HArrow x={1010} y={470} len={170} p={ramp(t, 0.45, 0.55)} color={C.amber} />
        <Ico name="GratitudeBadge" x={1380} y={470} s={1.05} k={pop(t, 0.55)} t={t} />
      </S>
      <Tag x={1120} y={840} text="Relaxed shoulders + Steady gaze" bg={C.amber} k={pop(t, 0.8)} size={28} />
    </Drift>
  ),
  amy_warmth_trust: ({ t, d }) => (
    <>
      <Hero n="H5_crown_pause_calm" t={t} d={d} from={1.0} to={1.08} />
      <div style={{ position: "absolute", inset: 0, background: "rgba(15,23,42,0.22)" }} />
      <Drift t={t} d={d}>
        <Tag x={960} y={105} text="SUSAN FISKE · PRINCETON" bg={C.amber} k={pop(t, 0.15)} size={28} />
        <GlassCard x={110} y={200} w={690} h={340} k={pop(t, 0.3)} accent={C.amber}>
          <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 36, color: C.amber, marginBottom: 14 }}>WARMTH × COMPETENCE MATRIX</div>
          <div style={{ fontFamily: FONT, fontSize: 28, color: C.text, lineHeight: 1.4 }}>Strength without warmth reads cold; warmth paired with calm composure wins deep trust.</div>
        </GlassCard>
        <Tag x={960} y={870} text="Balanced calm authority" bg={C.amber} k={pop(t, 0.55)} size={28} />
      </Drift>
    </>
  ),
  silence_power_shift: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M02_pointing" t={t} x={310} y={690} size={700} at={0.1} />
      <Title x={1120} y={140} text="HOLD 3s AFTER YOUR NUMBER" color={C.teal} k={pop(t, 0.1)} />
      <S>
        <Ico name="SilentPauseOrb" x={820} y={470} s={1.05} k={pop(t, 0.2)} t={t} />
        <HArrow x={1010} y={470} len={170} p={ramp(t, 0.45, 0.55)} color={C.amber} />
        <Ico name="VerdictCard" x={1380} y={470} s={1.05} k={pop(t, 0.55)} t={t} />
      </S>
      <Tag x={1120} y={840} text="Never rush to fill quiet air" bg={C.amber} k={pop(t, 0.8)} size={28} />
    </Drift>
  ),
  vocal_chest_drop: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M10_victorious" t={t} x={320} y={690} size={700} at={0.1} />
      <GlassCard x={640} y={140} w={1120} h={320} k={pop(t, 0.2)} accent={C.teal}>
        <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 22, color: C.teal, letterSpacing: 2, marginBottom: 10 }}>RELAXED EXHALE CUE</div>
        <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 42, color: C.text, marginBottom: 12 }}>Drops Tension Automatically</div>
        <div style={{ fontFamily: FONT, fontSize: 28, color: C.dim, lineHeight: 1.4 }}>One calm nose breath and mouth exhale before speaking deepens natural tone.</div>
      </GlassCard>
      <S><Ico name="BreathLungs" x={1200} y={660} s={0.95} k={pop(t, 0.45)} t={t} /></S>
      <Tag x={1200} y={875} text="Calm breath relaxes vocal cords" bg={C.teal} k={pop(t, 0.75)} size={28} />
    </Drift>
  ),
  boundary_no_padding: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M10_victorious" t={t} x={310} y={690} size={700} at={0.1} />
      <Title x={1120} y={140} text="CALM CALENDAR BOUNDARY" color={C.teal} k={pop(t, 0.1)} />
      <S>
        <Ico name="Calendar" x={820} y={470} s={1.05} k={pop(t, 0.2)} t={t} />
        <HArrow x={1010} y={470} len={170} p={ramp(t, 0.45, 0.55)} color={C.teal} />
        <Ico name="Check" x={1380} y={470} s={1.05} k={pop(t, 0.55)} t={t} />
      </S>
      <Tag x={1120} y={840} text="Structured time commands respect" bg={C.teal} k={pop(t, 0.8)} size={28} />
    </Drift>
  ),
  record_ten_seconds: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M07_eureka" t={t} x={310} y={690} size={700} at={0.1} />
      <Title x={1120} y={140} text="30s AUDIO SELF-AUDIT" color={C.teal} k={pop(t, 0.1)} />
      <S>
        <Ico name="AccentWave" x={820} y={470} s={1.05} k={pop(t, 0.2)} t={t} />
        <HArrow x={1010} y={470} len={170} p={ramp(t, 0.45, 0.55)} color={C.teal} />
        <Ico name="HedgeScissors" x={1380} y={470} s={1.05} k={pop(t, 0.55)} t={t} />
      </S>
      <Tag x={1120} y={840} text="Cut hedges · Hear presence jump" bg={C.teal} k={pop(t, 0.8)} size={28} />
    </Drift>
  ),
  calm_room_payoff: ({ t, d }) => (
    <Drift t={t} d={d}>
      <Title x={960} y={135} text="AFTER SEALING 5 LEAKS" color={C.teal} k={pop(t, 0.1)} />
      <HBar x={260} y={300} w={1400} p={ramp(t, 0.35, 0.85) * 0.88} color={C.teal} label="Idea Uptake Rate" val="HIGH" />
      <HBar x={260} y={480} w={1400} p={ramp(t, 0.6, 0.85) * 0.22} color={C.coral} label="Meeting Exhaustion" val="LOW" />
      <Tag x={960} y={850} text="Halo bias now works FOR you" bg={C.teal} k={pop(t, 0.85)} size={28} />
    </Drift>
  ),
  s3_map_open: ({ t, d }) => (
    <Drift t={t} d={d}>
      <Tag x={960} y={125} text="SEASON 3 · SOCIAL INFLUENCE" bg={C.teal} k={pop(t, 0.1)} size={28} />
      <S>
        <Ico name="HaloLens" x={440} y={440} s={0.95} k={pop(t, 0.2)} t={t} />
        <Ico name="CrowdConform" x={960} y={440} s={0.95} k={pop(t, 0.4)} t={t} />
        <Ico name="BatteryHundred" x={1480} y={440} s={0.95} k={pop(t, 0.6000000000000001)} t={t} />
      </S>
      <Tag x={440} y={665} text="EP11 Halo Power" bg={C.amber} k={pop(t, 0.3)} size={26} />
      <Tag x={960} y={665} text="EP12 Herd Trap" bg={C.coral} k={pop(t, 0.5)} size={26} />
      <Tag x={1480} y={665} text="EP13 Real Rest" bg={C.teal} k={pop(t, 0.7)} size={26} />
      <Tag x={960} y={860} text="5 social & cognitive superpowers" bg={C.amber} k={pop(t, 0.85)} size={28} />
    </Drift>
  ),
  room_compound_week: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M10_victorious" t={t} x={320} y={690} size={700} at={0.1} />
      <GlassCard x={640} y={140} w={1120} h={320} k={pop(t, 0.2)} accent={C.teal}>
        <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 22, color: C.teal, letterSpacing: 2, marginBottom: 10 }}>30-MEETING COMPOUNDING</div>
        <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 42, color: C.text, marginBottom: 12 }}>Effortless Credibility Gains</div>
        <div style={{ fontFamily: FONT, fontSize: 28, color: C.dim, lineHeight: 1.4 }}>Two calm opening seconds compound across every interview, pitch, and team.</div>
      </GlassCard>
      <S><Ico name="VerdictCard" x={1200} y={660} s={0.95} k={pop(t, 0.45)} t={t} /></S>
      <Tag x={1200} y={875} text="Early Halo compounds all year" bg={C.teal} k={pop(t, 0.75)} size={28} />
    </Drift>
  ),
  wait_crowd_pressure: ({ t, d }) => (
    <>
      <Hero n="H6_crowd_line_ep12" t={t} d={d} from={1.0} to={1.08} />
      <div style={{ position: "absolute", inset: 0, background: "rgba(15,23,42,0.22)" }} />
      <Drift t={t} d={d}>
        <Tag x={960} y={105} text="WAIT · WHAT WHEN ALL AGREE?" bg={C.coral} k={pop(t, 0.15)} size={28} />
        <GlassCard x={110} y={200} w={690} h={340} k={pop(t, 0.3)} accent={C.coral}>
          <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 36, color: C.coral, marginBottom: 14 }}>75% OBEY AN OBVIOUS LIE</div>
          <div style={{ fontFamily: FONT, fontSize: 28, color: C.text, lineHeight: 1.4 }}>What happens inside your skull when six peers point confidently at the wrong answer?</div>
        </GlassCard>
        <Tag x={960} y={870} text="Crowd pressure bends sight" bg={C.coral} k={pop(t, 0.55)} size={28} />
      </Drift>
    </>
  ),
  asch_teaser_visual: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M03_shocked" t={t} x={310} y={690} size={700} at={0.1} />
      <Title x={1120} y={140} text="SOLOMON ASCH SHOCK" color={C.coral} k={pop(t, 0.1)} />
      <S>
        <Ico name="AschCards" x={820} y={470} s={1.05} k={pop(t, 0.2)} t={t} />
        <HArrow x={1010} y={470} len={170} p={ramp(t, 0.45, 0.55)} color={C.coral} />
        <Ico name="SeventyFiveRing" x={1380} y={470} s={1.05} k={pop(t, 0.55)} t={t} />
      </S>
      <Tag x={1120} y={840} text="3 out of 4 bowed at least once" bg={C.coral} k={pop(t, 0.8)} size={28} />
    </Drift>
  ),
  berns_fmri_teaser: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M04_overthinking" t={t} x={310} y={690} size={700} at={0.1} />
      <Title x={1120} y={140} text="EMORY fMRI SCAN TEASER" color={C.coral} k={pop(t, 0.1)} />
      <S>
        <Ico name="CrowdConform" x={820} y={470} s={1.05} k={pop(t, 0.2)} t={t} />
        <HArrow x={1010} y={470} len={170} p={ramp(t, 0.45, 0.55)} color={C.coral} />
        <Ico name="OpticWarp" x={1380} y={470} s={1.05} k={pop(t, 0.55)} t={t} />
      </S>
      <Tag x={1120} y={840} text="Visual cortex literally twisted" bg={C.coral} k={pop(t, 0.8)} size={28} />
    </Drift>
  ),
  bridge_ep12: ({ t, d }) => (
    <>
      <Hero n="H6_crowd_line_ep12" t={t} d={d} from={1.0} to={1.08} />
      <div style={{ position: "absolute", inset: 0, background: "rgba(15,23,42,0.22)" }} />
      <Drift t={t} d={d}>
        <Tag x={960} y={105} text="NEXT · EPISODE 12" bg={C.amber} k={pop(t, 0.15)} size={28} />
        <GlassCard x={110} y={200} w={690} h={340} k={pop(t, 0.3)} accent={C.amber}>
          <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 36, color: C.amber, marginBottom: 14 }}>THE HERD CONFORMITY TRAP</div>
          <div style={{ fontFamily: FONT, fontSize: 28, color: C.text, lineHeight: 1.4 }}>Why smart brains confess to lies under pressure—plus 4 shields against manipulation.</div>
        </GlassCard>
        <Tag x={960} y={870} text="Watch EP12 next →" bg={C.amber} k={pop(t, 0.55)} size={28} />
      </Drift>
    </>
  ),
};
