// Auto-generated Episode EP07 shots (54 shots) — continuous flow [TASTE-38], Gemini assets [TASTE-35].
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
  hook_awkward_room: ({ t, d }) => (
    <>
      <Hero n="H1_spotlight_crowd" t={t} d={d} from={1.0} to={1.08} />
      <div style={{ position: "absolute", inset: 0, background: "rgba(15,23,42,0.22)" }} />
      <Drift t={t} d={d}>
        <Tag x={960} y={105} text="THE SPOTLIGHT GLITCH" bg={C.coral} k={pop(t, 0.15)} size={28} />
        <GlassCard x={110} y={200} w={690} h={340} k={pop(t, 0.3)} accent={C.coral}>
          <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 36, color: C.coral, marginBottom: 14 }}>1 TINY SLIP · 2 HOURS OF DREAD</div>
          <div style={{ fontFamily: FONT, fontSize: 28, color: C.text, lineHeight: 1.4 }}>Dropped keys once—now your nervous system acts like an entire room is replaying it in 4K.</div>
        </GlassCard>
        <Tag x={960} y={870} text="Invisible jury illusion" bg={C.coral} k={pop(t, 0.55)} size={28} />
      </Drift>
    </>
  ),
  hook_social_drain: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M04_overthinking" t={t} x={310} y={690} size={700} at={0.1} />
      <Title x={1120} y={140} text="SOCIAL EXHAUSTION" color={C.coral} k={pop(t, 0.1)} />
      <S>
        <Ico name="PrHeadset" x={820} y={470} s={1.05} k={pop(t, 0.2)} t={t} />
        <HArrow x={1010} y={470} len={170} p={ramp(t, 0.45, 0.55)} color={C.coral} />
        <Ico name="BatterySocial" x={1380} y={470} s={1.05} k={pop(t, 0.55)} t={t} />
      </S>
      <Tag x={1120} y={840} text="Performing for nobody drains energy" bg={C.coral} k={pop(t, 0.8)} size={28} />
    </Drift>
  ),
  hook_not_shyness: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M02_pointing" t={t} x={320} y={690} size={700} at={0.1} />
      <GlassCard x={640} y={140} w={1120} h={320} k={pop(t, 0.2)} accent={C.amber}>
        <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 22, color: C.amber, letterSpacing: 2, marginBottom: 10 }}>EGOCENTRIC RENDERING</div>
        <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 42, color: C.text, marginBottom: 12 }}>Not Broken—Just Miscalibrated</div>
        <div style={{ fontFamily: FONT, fontSize: 28, color: C.dim, lineHeight: 1.4 }}>Your brain runs an ancient spotlight simulation that exaggerates how much strangers notice.</div>
      </GlassCard>
      <S><Ico name="StageCone" x={1200} y={660} s={0.95} k={pop(t, 0.45)} t={t} /></S>
      <Tag x={1200} y={875} text="Spotlight Effect glitch" bg={C.amber} k={pop(t, 0.75)} size={28} />
    </Drift>
  ),
  hook_promise: ({ t, d }) => (
    <Drift t={t} d={d}>
      <Tag x={960} y={125} text="EPISODE 07 · CORNELL + UCLA" bg={C.teal} k={pop(t, 0.1)} size={28} />
      <S>
        <Ico name="SplitPercent" x={440} y={440} s={0.95} k={pop(t, 0.2)} t={t} />
        <Ico name="DaccSpark" x={960} y={440} s={0.95} k={pop(t, 0.4)} t={t} />
        <Ico name="CameraFlip" x={1480} y={440} s={0.95} k={pop(t, 0.6000000000000001)} t={t} />
      </S>
      <Tag x={440} y={665} text="23% Reality" bg={C.teal} k={pop(t, 0.3)} size={26} />
      <Tag x={960} y={665} text="dACC Pain" bg={C.coral} k={pop(t, 0.5)} size={26} />
      <Tag x={1480} y={665} text="4 Resets" bg={C.amber} k={pop(t, 0.7)} size={26} />
      <Tag x={960} y={860} text="Evidence-backed social clarity" bg={C.amber} k={pop(t, 0.85)} size={28} />
    </Drift>
  ),
  hook_cost_silence: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M15_sleepless" t={t} x={270} y={690} size={680} at={0.15} />
      <Title x={960} y={135} text="COST OF SOCIAL HYPER-VIGILANCE" color={C.coral} k={pop(t, 0.1)} />
      <HBar x={540} y={300} w={1160} p={ramp(t, 0.35, 0.85) * 0.88} color={C.coral} label="Mental Bandwidth Burned" val="HIGH" />
      <HBar x={540} y={480} w={1160} p={ramp(t, 0.6, 0.85) * 0.25} color={C.amber} label="Spontaneous Confidence" val="SHRUNK" />
      <Tag x={960} y={850} text="Shrinks your voice in rooms" bg={C.coral} k={pop(t, 0.85)} size={28} />
    </Drift>
  ),
  hook_zoom_call: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M06_distracted" t={t} x={310} y={690} size={700} at={0.1} />
      <Title x={1120} y={140} text="SELF-VIEW TRAP" color={C.amber} k={pop(t, 0.1)} />
      <S>
        <Ico name="SelfMegaphone" x={820} y={470} s={1.05} k={pop(t, 0.2)} t={t} />
        <HArrow x={1010} y={470} len={170} p={ramp(t, 0.45, 0.55)} color={C.coral} />
        <Ico name="PrHeadset" x={1380} y={470} s={1.05} k={pop(t, 0.55)} t={t} />
      </S>
      <Tag x={1120} y={840} text="Staring at self-box kills focus" bg={C.coral} k={pop(t, 0.8)} size={28} />
    </Drift>
  ),
  hook_roadmap: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M07_eureka" t={t} x={320} y={690} size={700} at={0.1} />
      <GlassCard x={640} y={140} w={1120} h={320} k={pop(t, 0.2)} accent={C.teal}>
        <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 22, color: C.teal, letterSpacing: 2, marginBottom: 10 }}>INSIDE THE GLITCH</div>
        <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 42, color: C.text, marginBottom: 12 }}>Why Every Eye Feels Locked On</div>
        <div style={{ fontFamily: FONT, fontSize: 28, color: C.dim, lineHeight: 1.4 }}>Let's test how much people actually notice inside Thomas Gilovich's famous Cornell lab.</div>
      </GlassCard>
      <S><Ico name="NameTag" x={1200} y={660} s={0.95} k={pop(t, 0.45)} t={t} /></S>
      <Tag x={1200} y={875} text="Cornell 2000 proof" bg={C.teal} k={pop(t, 0.75)} size={28} />
    </Drift>
  ),
  gilovich_2000: ({ t, d }) => (
    <>
      <Hero n="H2_manilow_room" t={t} d={d} from={1.0} to={1.08} />
      <div style={{ position: "absolute", inset: 0, background: "rgba(15,23,42,0.22)" }} />
      <Drift t={t} d={d}>
        <Tag x={960} y={105} text="THOMAS GILOVICH · CORNELL (2000)" bg={C.amber} k={pop(t, 0.15)} size={28} />
        <GlassCard x={110} y={200} w={690} h={340} k={pop(t, 0.3)} accent={C.amber}>
          <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 36, color: C.amber, marginBottom: 14 }}>BARRY MANILOW EXPERIMENT</div>
          <div style={{ fontFamily: FONT, fontSize: 28, color: C.text, lineHeight: 1.4 }}>Students wore a loud bright-yellow shirt into a crowded room and estimated how many noticed.</div>
        </GlassCard>
        <Tag x={960} y={870} text="Cornell University study" bg={C.amber} k={pop(t, 0.55)} size={28} />
      </Drift>
    </>
  ),
  manilow_tshirt: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M04_overthinking" t={t} x={310} y={690} size={700} at={0.1} />
      <Title x={1120} y={140} text="LOUD SHIRT · CROWDED ROOM" color={C.amber} k={pop(t, 0.1)} />
      <S>
        <Ico name="ManilowShirt" x={820} y={470} s={1.05} k={pop(t, 0.2)} t={t} />
        <HArrow x={1010} y={470} len={170} p={ramp(t, 0.45, 0.55)} color={C.amber} />
        <Ico name="StageCone" x={1380} y={470} s={1.05} k={pop(t, 0.55)} t={t} />
      </S>
      <Tag x={1120} y={840} text="Felt painfully obvious walking in" bg={C.amber} k={pop(t, 0.8)} size={28} />
    </Drift>
  ),
  predicted_vs_actual: ({ t, d }) => (
    <Drift t={t} d={d}>
      <Title x={960} y={135} text="CORNELL SPOTLIGHT RESULT" color={C.teal} k={pop(t, 0.1)} />
      <HBar x={260} y={300} w={1400} p={ramp(t, 0.35, 0.85) * 0.5} color={C.coral} label="Wearer Predicted Noticed" val="50%" />
      <HBar x={260} y={480} w={1400} p={ramp(t, 0.6, 0.85) * 0.23} color={C.teal} label="Actual Roommates Who Noticed" val="23%" />
      <Tag x={960} y={850} text="Overestimated by more than 2×" bg={C.teal} k={pop(t, 0.85)} size={28} />
    </Drift>
  ),
  observer_anchor: ({ t, d }) => (
    <Drift t={t} d={d}>
      <Tag x={960} y={115} text="INSIDER VS OBSERVER" bg={C.amber} k={pop(t, 0.1)} size={28} />
      <GlassCard x={160} y={230} w={740} h={440} k={pop(t, 0.25)} accent={C.coral}>
        <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 22, color: C.coral, letterSpacing: 2, marginBottom: 10 }}>WEARING THE SHIRT</div>
        <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 42, color: C.text, marginBottom: 14 }}>50% Staring</div>
        <div style={{ fontFamily: FONT, fontSize: 28, color: C.dim, lineHeight: 1.45 }}>Internal embarrassment feels loud, so brain assumes others hear it.</div>
      </GlassCard>
      <GlassCard x={1020} y={230} w={740} h={440} k={pop(t, 0.45)} accent={C.teal}>
        <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 22, color: C.teal, letterSpacing: 2, marginBottom: 10 }}>OUTSIDE OBSERVER</div>
        <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 42, color: C.text, marginBottom: 14 }}>~23% Accurate</div>
        <div style={{ fontFamily: FONT, fontSize: 28, color: C.dim, lineHeight: 1.45 }}>Observers saw the exact room without internal panic.</div>
      </GlassCard>
      <Tag x={960} y={840} text="Distortion happens inside only" bg={C.teal} k={pop(t, 0.75)} size={28} />
    </Drift>
  ),
  ego_anchor_bias: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M02_pointing" t={t} x={320} y={690} size={700} at={0.1} />
      <GlassCard x={640} y={140} w={1120} h={320} k={pop(t, 0.2)} accent={C.amber}>
        <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 22, color: C.amber, letterSpacing: 2, marginBottom: 10 }}>ANCHORING & ADJUSTMENT</div>
        <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 42, color: C.text, marginBottom: 12 }}>100% Volume Inside Your Skull</div>
        <div style={{ fontFamily: FONT, fontSize: 28, color: C.dim, lineHeight: 1.4 }}>Because your own heartbeat and blush feel deafening to you, you fail to adjust down for others.</div>
      </GlassCard>
      <S><Ico name="SelfMegaphone" x={1200} y={660} s={0.95} k={pop(t, 0.45)} t={t} /></S>
      <Tag x={1200} y={875} text="100% internal ≠ external" bg={C.amber} k={pop(t, 0.75)} size={28} />
    </Drift>
  ),
  savitsky_transparency: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M01_explaining" t={t} x={310} y={690} size={700} at={0.1} />
      <Title x={1120} y={140} text="ILLUSION OF TRANSPARENCY" color={C.teal} k={pop(t, 0.1)} />
      <S>
        <Ico name="TransparentGlass" x={820} y={470} s={1.05} k={pop(t, 0.2)} t={t} />
        <HArrow x={1010} y={470} len={170} p={ramp(t, 0.45, 0.55)} color={C.teal} />
        <Ico name="ManilowShirt" x={1380} y={470} s={1.05} k={pop(t, 0.55)} t={t} />
      </S>
      <Tag x={1120} y={840} text="Nerves stay mostly invisible" bg={C.teal} k={pop(t, 0.8)} size={28} />
    </Drift>
  ),
  audience_busy_brain: ({ t, d }) => (
    <Drift t={t} d={d}>
      <Tag x={960} y={125} text="WHAT OTHERS ARE THINKING" bg={C.teal} k={pop(t, 0.1)} size={28} />
      <S>
        <Ico name="StageCone" x={440} y={440} s={0.95} k={pop(t, 0.2)} t={t} />
        <Ico name="Phone" x={960} y={440} s={0.95} k={pop(t, 0.4)} t={t} />
        <Ico name="Clock" x={1480} y={440} s={0.95} k={pop(t, 0.6000000000000001)} t={t} />
      </S>
      <Tag x={440} y={665} text="Their Hair" bg={C.amber} k={pop(t, 0.3)} size={26} />
      <Tag x={960} y={665} text="Their Inbox" bg={C.sky} k={pop(t, 0.5)} size={26} />
      <Tag x={1480} y={665} text="Next Task" bg={C.teal} k={pop(t, 0.7)} size={26} />
      <Tag x={960} y={860} text="Everyone watches their own stage" bg={C.amber} k={pop(t, 0.85)} size={28} />
    </Drift>
  ),
  half_second_forget: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M10_victorious" t={t} x={320} y={690} size={700} at={0.1} />
      <GlassCard x={640} y={140} w={1120} h={320} k={pop(t, 0.2)} accent={C.teal}>
        <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 22, color: C.teal, letterSpacing: 2, marginBottom: 10 }}>WORKING MEMORY REALITY</div>
        <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 42, color: C.text, marginBottom: 12 }}>Erased In Two Seconds</div>
        <div style={{ fontFamily: FONT, fontSize: 28, color: C.dim, lineHeight: 1.4 }}>What feels like a permanent stain vanishes from someone else's working memory almost instantly.</div>
      </GlassCard>
      <S><Ico name="Clock" x={1200} y={660} s={0.95} k={pop(t, 0.45)} t={t} /></S>
      <Tag x={1200} y={875} text="2-second memory in others" bg={C.teal} k={pop(t, 0.75)} size={28} />
    </Drift>
  ),
  bad_hair_day_test: ({ t, d }) => (
    <Drift t={t} d={d}>
      <Title x={960} y={135} text="BAD-HAIR-DAY FOLLOW-UP" color={C.coral} k={pop(t, 0.1)} />
      <HBar x={260} y={300} w={1400} p={ramp(t, 0.35, 0.85) * 0.84} color={C.coral} label="Perceived Judgment" val="2× HIGH" />
      <HBar x={260} y={480} w={1400} p={ramp(t, 0.6, 0.85) * 0.28} color={C.teal} label="Actual Scrutiny" val="LOW" />
      <Tag x={960} y={850} text="Self-monitoring doubles scrutiny" bg={C.coral} k={pop(t, 0.85)} size={28} />
    </Drift>
  ),
  savitsky_speech_stat: ({ t, d }) => (
    <Drift t={t} d={d}>
      <Title x={960} y={135} text="PUBLIC SPEAKING ANXIETY" color={C.amber} k={pop(t, 0.1)} />
      <HBar x={260} y={300} w={1400} p={ramp(t, 0.35, 0.85) * 0.82} color={C.coral} label="Speaker Felt Visible Shaking" val="2×" />
      <HBar x={260} y={480} w={1400} p={ramp(t, 0.6, 0.85) * 0.32} color={C.teal} label="Audience Detected Anxiety" val="LOW" />
      <Tag x={960} y={850} text="Savitsky: Speakers overestimated 2×" bg={C.amber} k={pop(t, 0.85)} size={28} />
    </Drift>
  ),
  illusion_of_asymmetry: ({ t, d }) => (
    <Drift t={t} d={d}>
      <Tag x={960} y={115} text="INTERNAL VS EXTERNAL" bg={C.amber} k={pop(t, 0.1)} size={28} />
      <GlassCard x={160} y={230} w={740} h={440} k={pop(t, 0.25)} accent={C.coral}>
        <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 22, color: C.coral, letterSpacing: 2, marginBottom: 10 }}>INSIDE YOUR SKIN</div>
        <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 42, color: C.text, marginBottom: 14 }}>Racing Pulse</div>
        <div style={{ fontFamily: FONT, fontSize: 28, color: C.dim, lineHeight: 1.45 }}>Sweaty palms, tight throat, loud inner critic.</div>
      </GlassCard>
      <GlassCard x={1020} y={230} w={740} h={440} k={pop(t, 0.45)} accent={C.teal}>
        <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 22, color: C.teal, letterSpacing: 2, marginBottom: 10 }}>OUTSIDE VIEW</div>
        <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 42, color: C.text, marginBottom: 14 }}>Calm Posture</div>
        <div style={{ fontFamily: FONT, fontSize: 28, color: C.dim, lineHeight: 1.45 }}>Listeners just see a normal person speaking.</div>
      </GlassCard>
      <Tag x={960} y={840} text="Asymmetry fuels anxiety" bg={C.teal} k={pop(t, 0.75)} size={28} />
    </Drift>
  ),
  cocktail_party_focus: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M02_pointing" t={t} x={310} y={690} size={700} at={0.1} />
      <Title x={1120} y={140} text="NOISY ROOM BANDWIDTH" color={C.sky} k={pop(t, 0.1)} />
      <S>
        <Ico name="PrHeadset" x={820} y={470} s={1.05} k={pop(t, 0.2)} t={t} />
        <HArrow x={1010} y={470} len={170} p={ramp(t, 0.45, 0.55)} color={C.teal} />
        <Ico name="SplitPercent" x={1380} y={470} s={1.05} k={pop(t, 0.55)} t={t} />
      </S>
      <Tag x={1120} y={840} text="Others' RAM is already full" bg={C.teal} k={pop(t, 0.8)} size={28} />
    </Drift>
  ),
  rehook_why_hurts: ({ t, d }) => (
    <>
      <Hero n="H3_dacc_pain_alarm" t={t} d={d} from={1.0} to={1.08} />
      <div style={{ position: "absolute", inset: 0, background: "rgba(15,23,42,0.22)" }} />
      <Drift t={t} d={d}>
        <Tag x={960} y={105} text="RE-HOOK · SOCIAL PAIN" bg={C.coral} k={pop(t, 0.15)} size={28} />
        <GlassCard x={110} y={200} w={690} h={340} k={pop(t, 0.3)} accent={C.coral}>
          <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 36, color: C.coral, marginBottom: 14 }}>WHY DOES IT STILL HURT?</div>
          <div style={{ fontFamily: FONT, fontSize: 28, color: C.text, lineHeight: 1.4 }}>If 77% didn't even notice, why does an awkward pause feel like a punch in the chest?</div>
        </GlassCard>
        <Tag x={960} y={870} text="Social pain = Physical alarm" bg={C.coral} k={pop(t, 0.55)} size={28} />
      </Drift>
    </>
  ),
  tribe_survival_math: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M04_overthinking" t={t} x={320} y={690} size={700} at={0.1} />
      <GlassCard x={640} y={140} w={1120} h={320} k={pop(t, 0.2)} accent={C.coral}>
        <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 22, color: C.coral, letterSpacing: 2, marginBottom: 10 }}>ANCESTRAL MATH</div>
        <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 42, color: C.text, marginBottom: 12 }}>150-Person Survival Tribe</div>
        <div style={{ fontFamily: FONT, fontSize: 28, color: C.dim, lineHeight: 1.4 }}>Being exiled from your village meant losing food, fire, and safety overnight.</div>
      </GlassCard>
      <S><Ico name="Cross" x={1200} y={660} s={0.95} k={pop(t, 0.45)} t={t} /></S>
      <Tag x={1200} y={875} text="Exile once meant physical death" bg={C.coral} k={pop(t, 0.75)} size={28} />
    </Drift>
  ),
  eisenberger_ucla: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M02_pointing" t={t} x={310} y={690} size={700} at={0.1} />
      <Title x={1120} y={140} text="NAOMI EISENBERGER · UCLA" color={C.coral} k={pop(t, 0.1)} />
      <S>
        <Ico name="DaccSpark" x={820} y={470} s={1.05} k={pop(t, 0.2)} t={t} />
        <HArrow x={1010} y={470} len={170} p={ramp(t, 0.45, 0.55)} color={C.coral} />
        <Ico name="Cyberball" x={1380} y={470} s={1.05} k={pop(t, 0.55)} t={t} />
      </S>
      <Tag x={1120} y={840} text="dACC fires physical pain alarm" bg={C.coral} k={pop(t, 0.8)} size={28} />
    </Drift>
  ),
  cyberball_scan: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M15_sleepless" t={t} x={320} y={690} size={700} at={0.1} />
      <GlassCard x={640} y={140} w={1120} h={320} k={pop(t, 0.2)} accent={C.coral}>
        <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 22, color: C.coral, letterSpacing: 2, marginBottom: 10 }}>CYBERBALL fMRI SCAN</div>
        <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 42, color: C.text, marginBottom: 12 }}>Even Digital Rejection Hurts</div>
        <div style={{ fontFamily: FONT, fontSize: 28, color: C.dim, lineHeight: 1.4 }}>Being left out of a virtual ball toss lit up somatic pain circuits within milliseconds.</div>
      </GlassCard>
      <S><Ico name="Cyberball" x={1200} y={660} s={0.95} k={pop(t, 0.45)} t={t} /></S>
      <Tag x={1200} y={875} text="Trivial exclusion triggers pain" bg={C.coral} k={pop(t, 0.75)} size={28} />
    </Drift>
  ),
  prefrontal_exhaustion: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M15_sleepless" t={t} x={270} y={690} size={680} at={0.15} />
      <Title x={960} y={135} text="INVISIBLE PR SIMULATION" color={C.amber} k={pop(t, 0.1)} />
      <HBar x={540} y={300} w={1160} p={ramp(t, 0.35, 0.85) * 0.9} color={C.coral} label="Predicting 30 Faces" val="MAX RAM" />
      <HBar x={540} y={480} w={1160} p={ramp(t, 0.6, 0.85) * 0.22} color={C.teal} label="Real Listening Left" val="LOW" />
      <Tag x={960} y={850} text="Inner PR team burns your battery" bg={C.amber} k={pop(t, 0.85)} size={28} />
    </Drift>
  ),
  self_monitoring_tax: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M04_overthinking" t={t} x={310} y={690} size={700} at={0.1} />
      <Title x={1120} y={140} text="DUAL-THREAD TAX" color={C.coral} k={pop(t, 0.1)} />
      <S>
        <Ico name="CameraFlip" x={820} y={470} s={1.05} k={pop(t, 0.2)} t={t} />
        <HArrow x={1010} y={470} len={170} p={ramp(t, 0.45, 0.55)} color={C.coral} />
        <Ico name="BatterySocial" x={1380} y={470} s={1.05} k={pop(t, 0.55)} t={t} />
      </S>
      <Tag x={1120} y={840} text="Self-watching splits focus" bg={C.coral} k={pop(t, 0.8)} size={28} />
    </Drift>
  ),
  camera_lens_trap: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M06_distracted" t={t} x={320} y={690} size={700} at={0.1} />
      <GlassCard x={640} y={140} w={1120} h={320} k={pop(t, 0.2)} accent={C.coral}>
        <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 22, color: C.coral, letterSpacing: 2, marginBottom: 10 }}>SELFIE-LENS FOCUS</div>
        <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 42, color: C.text, marginBottom: 12 }}>Locked Pointing Inward</div>
        <div style={{ fontFamily: FONT, fontSize: 28, color: C.dim, lineHeight: 1.4 }}>Instead of reading the room calmly, your camera stays zoomed in on every micro-flaw.</div>
      </GlassCard>
      <S><Ico name="StageCone" x={1200} y={660} s={0.95} k={pop(t, 0.45)} t={t} /></S>
      <Tag x={1200} y={875} text="Inward lens traps anxiety" bg={C.coral} k={pop(t, 0.75)} size={28} />
    </Drift>
  ),
  safety_behaviors: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M04_overthinking" t={t} x={310} y={690} size={700} at={0.1} />
      <Title x={1120} y={140} text="FALSE SAFETY HABITS" color={C.amber} k={pop(t, 0.1)} />
      <S>
        <Ico name="Phone" x={820} y={470} s={1.05} k={pop(t, 0.2)} t={t} />
        <HArrow x={1010} y={470} len={170} p={ramp(t, 0.45, 0.55)} color={C.coral} />
        <Ico name="Lock" x={1380} y={470} s={1.05} k={pop(t, 0.55)} t={t} />
      </S>
      <Tag x={1120} y={840} text="Hiding confirms false danger" bg={C.coral} k={pop(t, 0.8)} size={28} />
    </Drift>
  ),
  dunbar_150_group: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M01_explaining" t={t} x={320} y={690} size={700} at={0.1} />
      <GlassCard x={640} y={140} w={1120} h={320} k={pop(t, 0.2)} accent={C.amber}>
        <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 22, color: C.amber, letterSpacing: 2, marginBottom: 10 }}>ROBIN DUNBAR · OXFORD</div>
        <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 42, color: C.text, marginBottom: 12 }}>Built For 150 Faces</div>
        <div style={{ fontFamily: FONT, fontSize: 28, color: C.dim, lineHeight: 1.4 }}>Human social circuitry evolved to track reputation inside small bands—not giant cities.</div>
      </GlassCard>
      <S><Ico name="ThirdPerson" x={1200} y={660} s={0.95} k={pop(t, 0.45)} t={t} /></S>
      <Tag x={1200} y={875} text="150-person brain hardware" bg={C.amber} k={pop(t, 0.75)} size={28} />
    </Drift>
  ),
  modern_city_mismatch: ({ t, d }) => (
    <Drift t={t} d={d}>
      <Tag x={960} y={115} text="EVOLUTIONARY MISMATCH" bg={C.amber} k={pop(t, 0.1)} size={28} />
      <GlassCard x={160} y={230} w={740} h={440} k={pop(t, 0.25)} accent={C.teal}>
        <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 22, color: C.teal, letterSpacing: 2, marginBottom: 10 }}>ANCIENT VILLAGE</div>
        <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 42, color: C.text, marginBottom: 14 }}>150 Known Peers</div>
        <div style={{ fontFamily: FONT, fontSize: 28, color: C.dim, lineHeight: 1.45 }}>Reputation errors risked survival.</div>
      </GlassCard>
      <GlassCard x={1020} y={230} w={740} h={440} k={pop(t, 0.45)} accent={C.coral}>
        <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 22, color: C.coral, letterSpacing: 2, marginBottom: 10 }}>MODERN CROWD</div>
        <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 42, color: C.text, marginBottom: 14 }}>500+ Strangers</div>
        <div style={{ fontFamily: FONT, fontSize: 28, color: C.dim, lineHeight: 1.45 }}>Amygdala still fires maximum alarm.</div>
      </GlassCard>
      <Tag x={960} y={840} text="Ancient alarm in modern rooms" bg={C.coral} k={pop(t, 0.75)} size={28} />
    </Drift>
  ),
  cortisol_after_party: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M15_sleepless" t={t} x={310} y={690} size={700} at={0.1} />
      <Title x={1120} y={140} text="POST-EVENT REPLAY" color={C.coral} k={pop(t, 0.1)} />
      <S>
        <Ico name="TwoAmClock" x={820} y={470} s={1.05} k={pop(t, 0.2)} t={t} />
        <HArrow x={1010} y={470} len={170} p={ramp(t, 0.45, 0.55)} color={C.coral} />
        <Ico name="DaccSpark" x={1380} y={470} s={1.05} k={pop(t, 0.55)} t={t} />
      </S>
      <Tag x={1120} y={840} text="Midnight replays spike cortisol" bg={C.coral} k={pop(t, 0.8)} size={28} />
    </Drift>
  ),
  avoidance_shrinks_world: ({ t, d }) => (
    <Drift t={t} d={d}>
      <Title x={960} y={135} text="AVOIDANCE LOOP" color={C.coral} k={pop(t, 0.1)} />
      <HBar x={260} y={300} w={1400} p={ramp(t, 0.35, 0.85) * 0.78} color={C.amber} label="Staying Silent In Meetings" val="SAFE NOW" />
      <HBar x={260} y={480} w={1400} p={ramp(t, 0.6, 0.85) * 0.9} color={C.coral} label="Amygdala Fear Next Time" val="STRONGER" />
      <Tag x={960} y={850} text="Silence teaches brain to fear rooms" bg={C.coral} k={pop(t, 0.85)} size={28} />
    </Drift>
  ),
  rehook_flip_lens: ({ t, d }) => (
    <>
      <Hero n="H4_selfie_vs_outward" t={t} d={d} from={1.0} to={1.08} />
      <div style={{ position: "absolute", inset: 0, background: "rgba(15,23,42,0.22)" }} />
      <Drift t={t} d={d}>
        <Tag x={960} y={105} text="LATE RE-HOOK · 4 SOCIAL RESETS" bg={C.teal} k={pop(t, 0.15)} size={28} />
        <GlassCard x={110} y={200} w={690} h={340} k={pop(t, 0.3)} accent={C.teal}>
          <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 36, color: C.teal, marginBottom: 14 }}>SWITCH OFF THE CAMERA</div>
          <div style={{ fontFamily: FONT, fontSize: 28, color: C.text, lineHeight: 1.4 }}>How do you shut down self-watching mid-conversation without faking loud extroversion?</div>
        </GlassCard>
        <Tag x={960} y={870} text="4 science-backed lens flips" bg={C.teal} k={pop(t, 0.55)} size={28} />
      </Drift>
    </>
  ),
  step1_flip_outward: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M07_eureka" t={t} x={310} y={690} size={700} at={0.1} />
      <Title x={1120} y={140} text="RESET 1 · FLIP OUTWARD" color={C.teal} k={pop(t, 0.1)} />
      <S>
        <Ico name="CameraFlip" x={820} y={470} s={1.05} k={pop(t, 0.2)} t={t} />
        <HArrow x={1010} y={470} len={170} p={ramp(t, 0.45, 0.55)} color={C.teal} />
        <Ico name="ThirdPerson" x={1380} y={470} s={1.05} k={pop(t, 0.55)} t={t} />
      </S>
      <Tag x={1120} y={840} text="Spot 2 details about them in 5s" bg={C.teal} k={pop(t, 0.8)} size={28} />
    </Drift>
  ),
  curiosity_over_ego: ({ t, d }) => (
    <Drift t={t} d={d}>
      <Title x={960} y={135} text="SHARED ATTENTIONAL BANDWIDTH" color={C.teal} k={pop(t, 0.1)} />
      <HBar x={260} y={300} w={1400} p={ramp(t, 0.35, 0.85) * 0.88} color={C.teal} label="Outward Curiosity" val="ACTIVE" />
      <HBar x={260} y={480} w={1400} p={ramp(t, 0.6, 0.85) * 0.14} color={C.coral} label="Self-Conscious Rumination" val="STARVED" />
      <Tag x={960} y={850} text="Brain cannot run both at full power" bg={C.teal} k={pop(t, 0.85)} size={28} />
    </Drift>
  ),
  step2_name_the_spotlight: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M07_eureka" t={t} x={320} y={690} size={700} at={0.1} />
      <GlassCard x={640} y={140} w={1120} h={320} k={pop(t, 0.2)} accent={C.teal}>
        <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 22, color: C.teal, letterSpacing: 2, marginBottom: 10 }}>RESET 2 · LABEL THE GLITCH</div>
        <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 42, color: C.text, marginBottom: 12 }}>'77% Missed That Slip'</div>
        <div style={{ fontFamily: FONT, fontSize: 28, color: C.dim, lineHeight: 1.4 }}>Naming the Spotlight Effect pulls blood flow back into prefrontal calm immediately.</div>
      </GlassCard>
      <S><Ico name="NameTag" x={1200} y={660} s={0.95} k={pop(t, 0.45)} t={t} /></S>
      <Tag x={1200} y={875} text="Name it to tame the alarm" bg={C.teal} k={pop(t, 0.75)} size={28} />
    </Drift>
  ),
  kross_distanced_talk: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M01_explaining" t={t} x={310} y={690} size={700} at={0.1} />
      <Title x={1120} y={140} text="ETHAN KROSS · MICHIGAN" color={C.sky} k={pop(t, 0.1)} />
      <S>
        <Ico name="ThirdPerson" x={820} y={470} s={1.05} k={pop(t, 0.2)} t={t} />
        <HArrow x={1010} y={470} len={170} p={ramp(t, 0.45, 0.55)} color={C.teal} />
        <Ico name="TransparentGlass" x={1380} y={470} s={1.05} k={pop(t, 0.55)} t={t} />
      </S>
      <Tag x={1120} y={840} text="Third-person view drops threat" bg={C.teal} k={pop(t, 0.8)} size={28} />
    </Drift>
  ),
  step3_micro_flaw: ({ t, d }) => (
    <>
      <Hero n="H5_pratfall_warmth" t={t} d={d} from={1.0} to={1.08} />
      <div style={{ position: "absolute", inset: 0, background: "rgba(15,23,42,0.22)" }} />
      <Drift t={t} d={d}>
        <Tag x={960} y={105} text="RESET 3 · PRATFALL EFFECT" bg={C.amber} k={pop(t, 0.15)} size={28} />
        <GlassCard x={110} y={200} w={690} h={340} k={pop(t, 0.3)} accent={C.amber}>
          <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 36, color: C.amber, marginBottom: 14 }}>DROP TINY PERFECTION</div>
          <div style={{ fontFamily: FONT, fontSize: 28, color: C.text, lineHeight: 1.4 }}>A harmless smile after a small slip makes people warm up to you faster.</div>
        </GlassCard>
        <Tag x={960} y={870} text="Human flaws build trust" bg={C.amber} k={pop(t, 0.55)} size={28} />
      </Drift>
    </>
  ),
  pratfall_aronson: ({ t, d }) => (
    <Drift t={t} d={d}>
      <Title x={960} y={135} text="ELLIOT ARONSON STUDY" color={C.amber} k={pop(t, 0.1)} />
      <HBar x={260} y={300} w={1400} p={ramp(t, 0.35, 0.85) * 0.42} color={C.coral} label="Stiff 'Perfect' Performer" val="COLD" />
      <HBar x={260} y={480} w={1400} p={ramp(t, 0.6, 0.85) * 0.88} color={C.teal} label="Capable + Small Human Slip" val="WARMEST" />
      <Tag x={960} y={850} text="Small flaws boost likability" bg={C.amber} k={pop(t, 0.85)} size={28} />
    </Drift>
  ),
  step4_five_year_rule: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M02_pointing" t={t} x={320} y={690} size={700} at={0.1} />
      <GlassCard x={640} y={140} w={1120} h={320} k={pop(t, 0.2)} accent={C.teal}>
        <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 22, color: C.teal, letterSpacing: 2, marginBottom: 10 }}>RESET 4 · TIME HORIZON</div>
        <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 42, color: C.text, marginBottom: 12 }}>5-Day & 5-Year Filter</div>
        <div style={{ fontFamily: FONT, fontSize: 28, color: C.dim, lineHeight: 1.4 }}>Will anyone remember that awkward pause next Tuesday? Almost never.</div>
      </GlassCard>
      <S><Ico name="CalendarFive" x={1200} y={660} s={0.95} k={pop(t, 0.45)} t={t} /></S>
      <Tag x={1200} y={875} text="Time shrinks embarrassment" bg={C.teal} k={pop(t, 0.75)} size={28} />
    </Drift>
  ),
  benjamin_franklin_flip: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M10_victorious" t={t} x={310} y={690} size={700} at={0.1} />
      <Title x={1120} y={140} text="PRESENCE > POLISH" color={C.teal} k={pop(t, 0.1)} />
      <S>
        <Ico name="CoffeeSpill" x={820} y={470} s={1.05} k={pop(t, 0.2)} t={t} />
        <HArrow x={1010} y={470} len={170} p={ramp(t, 0.45, 0.55)} color={C.teal} />
        <Ico name="Check" x={1380} y={470} s={1.05} k={pop(t, 0.55)} t={t} />
      </S>
      <Tag x={1120} y={840} text="How they felt beside you matters" bg={C.teal} k={pop(t, 0.8)} size={28} />
    </Drift>
  ),
  step1_two_questions: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M10_victorious" t={t} x={320} y={690} size={700} at={0.1} />
      <GlassCard x={640} y={140} w={1120} h={320} k={pop(t, 0.2)} accent={C.teal}>
        <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 22, color: C.teal, letterSpacing: 2, marginBottom: 10 }}>FAST OUTWARD TOOL</div>
        <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 42, color: C.text, marginBottom: 12 }}>Ask 2 Curious Questions</div>
        <div style={{ fontFamily: FONT, fontSize: 28, color: C.dim, lineHeight: 1.4 }}>Curiosity instantly redirects neural energy out of your head and into the table.</div>
      </GlassCard>
      <S><Ico name="ThirdPerson" x={1200} y={660} s={0.95} k={pop(t, 0.45)} t={t} /></S>
      <Tag x={1200} y={875} text="2 questions = instant calm" bg={C.teal} k={pop(t, 0.75)} size={28} />
    </Drift>
  ),
  step2_spotlight_math: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M02_pointing" t={t} x={310} y={690} size={700} at={0.1} />
      <Title x={1120} y={140} text="THE 23% REALITY CHECK" color={C.teal} k={pop(t, 0.1)} />
      <S>
        <Ico name="SplitPercent" x={820} y={470} s={1.05} k={pop(t, 0.2)} t={t} />
        <HArrow x={1010} y={470} len={170} p={ramp(t, 0.45, 0.55)} color={C.teal} />
        <Ico name="Check" x={1380} y={470} s={1.05} k={pop(t, 0.55)} t={t} />
      </S>
      <Tag x={1120} y={840} text="77% missed what you replay" bg={C.teal} k={pop(t, 0.8)} size={28} />
    </Drift>
  ),
  step3_warm_openness: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M10_victorious" t={t} x={320} y={690} size={700} at={0.1} />
      <GlassCard x={640} y={140} w={1120} h={320} k={pop(t, 0.2)} accent={C.amber}>
        <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 22, color: C.amber, letterSpacing: 2, marginBottom: 10 }}>PSYCHOLOGICAL SAFETY</div>
        <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 42, color: C.text, marginBottom: 12 }}>Laugh Lightly At Slips</div>
        <div style={{ fontFamily: FONT, fontSize: 28, color: C.dim, lineHeight: 1.4 }}>Relaxing after a minor stumble gives everyone else permission to breathe too.</div>
      </GlassCard>
      <S><Ico name="CoffeeSpill" x={1200} y={660} s={0.95} k={pop(t, 0.45)} t={t} /></S>
      <Tag x={1200} y={875} text="Warmth beats stiff armor" bg={C.amber} k={pop(t, 0.75)} size={28} />
    </Drift>
  ),
  step4_ten_ten_ten: ({ t, d }) => (
    <Drift t={t} d={d}>
      <Tag x={960} y={125} text="SUZY WELCH · 10-10-10 RULE" bg={C.teal} k={pop(t, 0.1)} size={28} />
      <S>
        <Ico name="CalendarFive" x={440} y={440} s={0.95} k={pop(t, 0.2)} t={t} />
        <Ico name="Clock" x={960} y={440} s={0.95} k={pop(t, 0.4)} t={t} />
        <Ico name="BatterySocial" x={1480} y={440} s={0.95} k={pop(t, 0.6000000000000001)} t={t} />
      </S>
      <Tag x={440} y={665} text="10 Days" bg={C.teal} k={pop(t, 0.3)} size={26} />
      <Tag x={960} y={665} text="10 Months" bg={C.sky} k={pop(t, 0.5)} size={26} />
      <Tag x={1480} y={665} text="10 Years" bg={C.amber} k={pop(t, 0.7)} size={26} />
      <Tag x={960} y={860} text="Perspective dissolves panic" bg={C.amber} k={pop(t, 0.85)} size={28} />
    </Drift>
  ),
  exposure_rewires: ({ t, d }) => (
    <Drift t={t} d={d}>
      <Title x={960} y={135} text="PREDICTION ERROR REWIRING" color={C.teal} k={pop(t, 0.1)} />
      <HBar x={260} y={300} w={1400} p={ramp(t, 0.35, 0.85) * 0.85} color={C.teal} label="Speak Imperfectly + Survive" val="REP +1" />
      <HBar x={260} y={480} w={1400} p={ramp(t, 0.6, 0.85) * 0.22} color={C.coral} label="False Social Alarm" val="SHRINKS" />
      <Tag x={960} y={850} text="Imperfect reps delete threat" bg={C.teal} k={pop(t, 0.85)} size={28} />
    </Drift>
  ),
  quiet_room_win: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M10_victorious" t={t} x={310} y={690} size={700} at={0.1} />
      <Title x={1120} y={140} text="RECLAIMED BATTERY" color={C.teal} k={pop(t, 0.1)} />
      <S>
        <Ico name="BatterySocial" x={820} y={470} s={1.05} k={pop(t, 0.2)} t={t} />
        <HArrow x={1010} y={470} len={170} p={ramp(t, 0.45, 0.55)} color={C.teal} />
        <Ico name="Check" x={1380} y={470} s={1.05} k={pop(t, 0.55)} t={t} />
      </S>
      <Tag x={1120} y={840} text="Conversations feel lighter fast" bg={C.teal} k={pop(t, 0.8)} size={28} />
    </Drift>
  ),
  s2_arc_open: ({ t, d }) => (
    <Drift t={t} d={d}>
      <Tag x={960} y={125} text="SEASON 2 · SOCIAL & COGNITIVE TRAPS" bg={C.teal} k={pop(t, 0.1)} size={28} />
      <S>
        <Ico name="StageCone" x={440} y={440} s={0.95} k={pop(t, 0.2)} t={t} />
        <Ico name="OpenBrowserTab" x={960} y={440} s={0.95} k={pop(t, 0.4)} t={t} />
        <Ico name="CameraFlip" x={1480} y={440} s={0.95} k={pop(t, 0.6000000000000001)} t={t} />
      </S>
      <Tag x={440} y={665} text="EP07 Spotlight" bg={C.coral} k={pop(t, 0.3)} size={26} />
      <Tag x={960} y={665} text="EP08 2 AM Loops" bg={C.amber} k={pop(t, 0.5)} size={26} />
      <Tag x={1480} y={665} text="EP09-10 Biases" bg={C.teal} k={pop(t, 0.7)} size={26} />
      <Tag x={960} y={860} text="4 episodes decoding hidden traps" bg={C.amber} k={pop(t, 0.85)} size={28} />
    </Drift>
  ),
  bridge_night_noise: ({ t, d }) => (
    <>
      <Hero n="H6_midnight_tabs_ep08" t={t} d={d} from={1.0} to={1.08} />
      <div style={{ position: "absolute", inset: 0, background: "rgba(15,23,42,0.22)" }} />
      <Drift t={t} d={d}>
        <Tag x={960} y={105} text="WAIT · 2:00 AM NOISE" bg={C.coral} k={pop(t, 0.15)} size={28} />
        <GlassCard x={110} y={200} w={690} h={340} k={pop(t, 0.3)} accent={C.coral}>
          <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 36, color: C.coral, marginBottom: 14 }}>WHY WON'T BRAIN SHUT OFF?</div>
          <div style={{ fontFamily: FONT, fontSize: 28, color: C.text, lineHeight: 1.4 }}>Even alone in a dark quiet bedroom, why do 47 unfinished tabs keep screaming?</div>
        </GlassCard>
        <Tag x={960} y={870} text="Silence amplifies open loops" bg={C.coral} k={pop(t, 0.55)} size={28} />
      </Drift>
    </>
  ),
  zeigarnik_teaser: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M15_sleepless" t={t} x={310} y={690} size={700} at={0.1} />
      <Title x={1120} y={140} text="UNFINISHED LOOPS" color={C.coral} k={pop(t, 0.1)} />
      <S>
        <Ico name="TwoAmClock" x={820} y={470} s={1.05} k={pop(t, 0.2)} t={t} />
        <HArrow x={1010} y={470} len={170} p={ramp(t, 0.45, 0.55)} color={C.coral} />
        <Ico name="OpenBrowserTab" x={1380} y={470} s={1.05} k={pop(t, 0.55)} t={t} />
      </S>
      <Tag x={1120} y={840} text="1 open email > 10 finished wins" bg={C.coral} k={pop(t, 0.8)} size={28} />
    </Drift>
  ),
  bridge_ep08: ({ t, d }) => (
    <>
      <Hero n="H6_midnight_tabs_ep08" t={t} d={d} from={1.0} to={1.08} />
      <div style={{ position: "absolute", inset: 0, background: "rgba(15,23,42,0.22)" }} />
      <Drift t={t} d={d}>
        <Tag x={960} y={105} text="NEXT · EPISODE 08" bg={C.amber} k={pop(t, 0.15)} size={28} />
        <GlassCard x={110} y={200} w={690} h={340} k={pop(t, 0.3)} accent={C.amber}>
          <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 36, color: C.amber, marginBottom: 14 }}>THE ZEIGARNIK NOISE TRAP</div>
          <div style={{ fontFamily: FONT, fontSize: 28, color: C.text, lineHeight: 1.4 }}>Why your brain replays unfinished tasks & mistakes at 2 AM—and the 4-step Tab Closer.</div>
        </GlassCard>
        <Tag x={960} y={870} text="Watch EP08 next →" bg={C.amber} k={pop(t, 0.55)} size={28} />
      </Drift>
    </>
  ),
  confident_presence: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M10_victorious" t={t} x={320} y={690} size={700} at={0.1} />
      <GlassCard x={640} y={140} w={1120} h={320} k={pop(t, 0.2)} accent={C.teal}>
        <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 22, color: C.teal, letterSpacing: 2, marginBottom: 10 }}>QUIET CONFIDENCE</div>
        <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 42, color: C.text, marginBottom: 12 }}>Belong To The Moment</div>
        <div style={{ fontFamily: FONT, fontSize: 28, color: C.dim, lineHeight: 1.4 }}>You don't need to be loud—just present at the table instead of an imaginary jury.</div>
      </GlassCard>
      <S><Ico name="ThirdPerson" x={1200} y={660} s={0.95} k={pop(t, 0.45)} t={t} /></S>
      <Tag x={1200} y={875} text="Presence beats performance" bg={C.teal} k={pop(t, 0.75)} size={28} />
    </Drift>
  ),
  s2_social_freedom: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M07_eureka" t={t} x={310} y={690} size={700} at={0.1} />
      <Title x={1120} y={140} text="EVENING ENERGY SAVED" color={C.teal} k={pop(t, 0.1)} />
      <S>
        <Ico name="BatteryFull" x={820} y={470} s={1.05} k={pop(t, 0.2)} t={t} />
        <HArrow x={1010} y={470} len={170} p={ramp(t, 0.45, 0.55)} color={C.teal} />
        <Ico name="Check" x={1380} y={470} s={1.05} k={pop(t, 0.55)} t={t} />
      </S>
      <Tag x={1120} y={840} text="Hours saved for real deep work" bg={C.teal} k={pop(t, 0.8)} size={28} />
    </Drift>
  ),
  open_loop_transition: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M06_distracted" t={t} x={310} y={690} size={700} at={0.1} />
      <Title x={1120} y={140} text="WHEN THE ROOM EMPTIES" color={C.amber} k={pop(t, 0.1)} />
      <S>
        <Ico name="BatterySocial" x={820} y={470} s={1.05} k={pop(t, 0.2)} t={t} />
        <HArrow x={1010} y={470} len={170} p={ramp(t, 0.45, 0.55)} color={C.amber} />
        <Ico name="OpenBrowserTab" x={1380} y={470} s={1.05} k={pop(t, 0.55)} t={t} />
      </S>
      <Tag x={1120} y={840} text="Social noise → Unfinished loops" bg={C.amber} k={pop(t, 0.8)} size={28} />
    </Drift>
  ),
  preview_ep08_47_tabs: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M15_sleepless" t={t} x={320} y={690} size={700} at={0.1} />
      <GlassCard x={640} y={140} w={1120} h={320} k={pop(t, 0.2)} accent={C.amber}>
        <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 22, color: C.amber, letterSpacing: 2, marginBottom: 10 }}>MIDNIGHT CEILING</div>
        <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 42, color: C.text, marginBottom: 12 }}>47 Glowing Browser Tabs</div>
        <div style={{ fontFamily: FONT, fontSize: 28, color: C.dim, lineHeight: 1.4 }}>Why unresolved threads hijack your Default Mode Network right before deep sleep.</div>
      </GlassCard>
      <S><Ico name="OpenBrowserTab" x={1200} y={660} s={0.95} k={pop(t, 0.45)} t={t} /></S>
      <Tag x={1200} y={875} text="Zeigarnik Noise Trap" bg={C.amber} k={pop(t, 0.75)} size={28} />
    </Drift>
  ),
};
