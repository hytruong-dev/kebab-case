// Auto-generated Episode EP09 shots (55 shots) — continuous flow [TASTE-38], Gemini assets [TASTE-35].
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
  hook_argument_rush: ({ t, d }) => (
    <>
      <Hero n="H1_courtroom_brain" t={t} d={d} from={1.0} to={1.08} />
      <div style={{ position: "absolute", inset: 0, background: "rgba(15,23,42,0.22)" }} />
      <Drift t={t} d={d}>
        <Tag x={960} y={105} text="INSIDE THE BRAIN COURTROOM" bg={C.coral} k={pop(t, 0.15)} size={28} />
        <GlassCard x={110} y={200} w={690} h={340} k={pop(t, 0.3)} accent={C.coral}>
          <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 36, color: C.coral, marginBottom: 14 }}>HUNTING FOR A COMEBACK</div>
          <div style={{ fontFamily: FONT, fontSize: 28, color: C.text, lineHeight: 1.4 }}>A fact quietly proves you wrong—yet your chest tightens and your mind races for a defense.</div>
        </GlassCard>
        <Tag x={960} y={870} text="Ego triggers defense lawyer" bg={C.coral} k={pop(t, 0.55)} size={28} />
      </Drift>
    </>
  ),
  hook_weird_reward: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M02_pointing" t={t} x={310} y={690} size={700} at={0.1} />
      <Title x={1120} y={140} text="STRANGE VICTORY RUSH" color={C.amber} k={pop(t, 0.1)} />
      <S>
        <Ico name="GavelShield" x={820} y={470} s={1.05} k={pop(t, 0.2)} t={t} />
        <HArrow x={1010} y={470} len={170} p={ramp(t, 0.45, 0.55)} color={C.coral} />
        <Ico name="ExcusePill" x={1380} y={470} s={1.05} k={pop(t, 0.55)} t={t} />
      </S>
      <Tag x={1120} y={840} text="Defending shaky logic feels rewarding" bg={C.coral} k={pop(t, 0.8)} size={28} />
    </Drift>
  ),
  hook_not_stubborn: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M02_pointing" t={t} x={320} y={690} size={700} at={0.1} />
      <GlassCard x={640} y={140} w={1120} h={320} k={pop(t, 0.2)} accent={C.amber}>
        <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 22, color: C.amber, letterSpacing: 2, marginBottom: 10 }}>TWO BUILT-IN ENGINES</div>
        <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 42, color: C.text, marginBottom: 12 }}>Dunning-Kruger + Motivated Reasoning</div>
        <div style={{ fontFamily: FONT, fontSize: 28, color: C.dim, lineHeight: 1.4 }}>You aren't uniquely stubborn—every human brain runs two error-hiding illusions.</div>
      </GlassCard>
      <S><Ico name="DissonanceCrack" x={1200} y={660} s={0.95} k={pop(t, 0.45)} t={t} /></S>
      <Tag x={1200} y={875} text="Two universal brain glitches" bg={C.amber} k={pop(t, 0.75)} size={28} />
    </Drift>
  ),
  hook_promise: ({ t, d }) => (
    <Drift t={t} d={d}>
      <Tag x={960} y={125} text="EPISODE 09 · CORNELL + EMORY" bg={C.teal} k={pop(t, 0.1)} size={28} />
      <S>
        <Ico name="PercentileBar" x={440} y={440} s={0.95} k={pop(t, 0.2)} t={t} />
        <Ico name="FmriDarkFront" x={960} y={440} s={0.95} k={pop(t, 0.4)} t={t} />
        <Ico name="SoftwareV1" x={1480} y={440} s={0.95} k={pop(t, 0.6000000000000001)} t={t} />
      </S>
      <Tag x={440} y={665} text="12% vs 62%" bg={C.amber} k={pop(t, 0.3)} size={26} />
      <Tag x={960} y={665} text="Emory fMRI" bg={C.coral} k={pop(t, 0.5)} size={26} />
      <Tag x={1480} y={665} text="4 Scout Habits" bg={C.teal} k={pop(t, 0.7)} size={26} />
      <Tag x={960} y={860} text="Turn wrong turns into speed" bg={C.amber} k={pop(t, 0.85)} size={28} />
    </Drift>
  ),
  hook_cost_blindness: ({ t, d }) => (
    <Drift t={t} d={d}>
      <Title x={960} y={135} text="COST OF EGO DEFENSE" color={C.coral} k={pop(t, 0.1)} />
      <HBar x={260} y={300} w={1400} p={ramp(t, 0.35, 0.85) * 0.94} color={C.coral} label="Confidence In Stale Maps" val="100%" />
      <HBar x={260} y={480} w={1400} p={ramp(t, 0.6, 0.85) * 0.2} color={C.teal} label="Real Skill Growth After 25" val="STALLED" />
      <Tag x={960} y={850} text="Ego armor freezes growth" bg={C.coral} k={pop(t, 0.85)} size={28} />
    </Drift>
  ),
  hook_preview_map: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M07_eureka" t={t} x={320} y={690} size={700} at={0.1} />
      <GlassCard x={640} y={140} w={1120} h={320} k={pop(t, 0.2)} accent={C.teal}>
        <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 22, color: C.teal, letterSpacing: 2, marginBottom: 10 }}>BRAIN'S HIDDEN COURTROOM</div>
        <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 42, color: C.text, marginBottom: 12 }}>Truth vs Tribal Identity</div>
        <div style={{ fontFamily: FONT, fontSize: 28, color: C.dim, lineHeight: 1.4 }}>Let's see why ignorance feels like certainty—and why excuses literally release dopamine.</div>
      </GlassCard>
      <S><Ico name="GavelShield" x={1200} y={660} s={0.95} k={pop(t, 0.45)} t={t} /></S>
      <Tag x={1200} y={875} text="Why ignorance feels certain" bg={C.teal} k={pop(t, 0.75)} size={28} />
    </Drift>
  ),
  hook_comment_wars: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M04_overthinking" t={t} x={310} y={690} size={700} at={0.1} />
      <Title x={1120} y={140} text="NO PAUSE TO FACT-CHECK" color={C.coral} k={pop(t, 0.1)} />
      <S>
        <Ico name="DissonanceCrack" x={820} y={470} s={1.05} k={pop(t, 0.2)} t={t} />
        <HArrow x={1010} y={470} len={170} p={ramp(t, 0.45, 0.55)} color={C.coral} />
        <Ico name="GavelShield" x={1380} y={470} s={1.05} k={pop(t, 0.55)} t={t} />
      </S>
      <Tag x={1120} y={840} text="Nobody pauses mid-debate" bg={C.coral} k={pop(t, 0.8)} size={28} />
    </Drift>
  ),
  hook_why_study: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M10_victorious" t={t} x={320} y={690} size={700} at={0.1} />
      <GlassCard x={640} y={140} w={1120} h={320} k={pop(t, 0.2)} accent={C.teal}>
        <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 22, color: C.teal, letterSpacing: 2, marginBottom: 10 }}>THE JUDGMENT EDGE</div>
        <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 42, color: C.text, marginBottom: 12 }}>Spot Blind Spots Early</div>
        <div style={{ fontFamily: FONT, fontSize: 28, color: C.dim, lineHeight: 1.4 }}>Knowing how certainty tricks you is the fastest way to outlearn peers.</div>
      </GlassCard>
      <S><Ico name="ForecasterChart" x={1200} y={660} s={0.95} k={pop(t, 0.45)} t={t} /></S>
      <Tag x={1200} y={875} text="Spot errors before they cost" bg={C.teal} k={pop(t, 0.75)} size={28} />
    </Drift>
  ),
  dunning_kruger_1999: ({ t, d }) => (
    <>
      <Hero n="H2_dunning_curve" t={t} d={d} from={1.0} to={1.08} />
      <div style={{ position: "absolute", inset: 0, background: "rgba(15,23,42,0.22)" }} />
      <Drift t={t} d={d}>
        <Tag x={960} y={105} text="DUNNING & KRUGER · CORNELL (1999)" bg={C.amber} k={pop(t, 0.15)} size={28} />
        <GlassCard x={110} y={200} w={690} h={340} k={pop(t, 0.3)} accent={C.amber}>
          <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 36, color: C.amber, marginBottom: 14 }}>WHY BEGINNERS FEEL LIKE EXPERTS</div>
          <div style={{ fontFamily: FONT, fontSize: 28, color: C.text, lineHeight: 1.4 }}>Cornell tested humor, logic, and grammar—and uncovered a massive confidence inversion.</div>
        </GlassCard>
        <Tag x={960} y={870} text="Cornell 1999 landmark study" bg={C.amber} k={pop(t, 0.55)} size={28} />
      </Drift>
    </>
  ),
  bottom_quartile_stat: ({ t, d }) => (
    <Drift t={t} d={d}>
      <Title x={960} y={135} text="CORNELL LOGIC TEST GAP" color={C.amber} k={pop(t, 0.1)} />
      <HBar x={260} y={300} w={1400} p={ramp(t, 0.35, 0.85) * 0.12} color={C.coral} label="Actual Score (Bottom Quartile)" val="12th %ile" />
      <HBar x={260} y={480} w={1400} p={ramp(t, 0.6, 0.85) * 0.62} color={C.amber} label="Self-Estimated Rank" val="62nd %ile" />
      <Tag x={960} y={850} text="Overshot reality by 50 points" bg={C.amber} k={pop(t, 0.85)} size={28} />
    </Drift>
  ),
  double_curse: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M02_pointing" t={t} x={320} y={690} size={700} at={0.1} />
      <GlassCard x={640} y={140} w={1120} h={320} k={pop(t, 0.2)} accent={C.coral}>
        <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 22, color: C.coral, letterSpacing: 2, marginBottom: 10 }}>THE DOUBLE CURSE</div>
        <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 42, color: C.text, marginBottom: 12 }}>Blind To Your Own Errors</div>
        <div style={{ fontFamily: FONT, fontSize: 28, color: C.dim, lineHeight: 1.4 }}>The exact skill needed to get the right answer is the skill needed to spot a bad one.</div>
      </GlassCard>
      <S><Ico name="PercentileBar" x={1200} y={660} s={0.95} k={pop(t, 0.45)} t={t} /></S>
      <Tag x={1200} y={875} text="Missing skill hides the flaw" bg={C.coral} k={pop(t, 0.75)} size={28} />
    </Drift>
  ),
  mount_stupid_curve: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M02_pointing" t={t} x={310} y={690} size={700} at={0.1} />
      <Title x={1120} y={140} text="MOUNT CONFIDENCE" color={C.amber} k={pop(t, 0.1)} />
      <S>
        <Ico name="PercentileBar" x={820} y={470} s={1.05} k={pop(t, 0.2)} t={t} />
        <HArrow x={1010} y={470} len={170} p={ramp(t, 0.45, 0.55)} color={C.amber} />
        <Ico name="ForecasterChart" x={1380} y={470} s={1.05} k={pop(t, 0.55)} t={t} />
      </S>
      <Tag x={1120} y={840} text="Early jargon spawns false peak" bg={C.amber} k={pop(t, 0.8)} size={28} />
    </Drift>
  ),
  expert_underestimate: ({ t, d }) => (
    <Drift t={t} d={d}>
      <Title x={960} y={135} text="TOP QUARTILE CALIBRATION" color={C.teal} k={pop(t, 0.1)} />
      <HBar x={260} y={300} w={1400} p={ramp(t, 0.35, 0.85) * 0.88} color={C.teal} label="Actual Score" val="88th %ile" />
      <HBar x={260} y={480} w={1400} p={ramp(t, 0.6, 0.85) * 0.72} color={C.sky} label="Self-Estimate" val="72nd %ile" />
      <Tag x={960} y={850} text="Experts assume tasks are easy for all" bg={C.teal} k={pop(t, 0.85)} size={28} />
    </Drift>
  ),
  metacognition_gap: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M01_explaining" t={t} x={320} y={690} size={700} at={0.1} />
      <GlassCard x={640} y={140} w={1120} h={320} k={pop(t, 0.2)} accent={C.teal}>
        <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 22, color: C.teal, letterSpacing: 2, marginBottom: 10 }}>METACOGNITION UNLOCK</div>
        <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 42, color: C.text, marginBottom: 12 }}>Feedback Turns On Self-Audit</div>
        <div style={{ fontFamily: FONT, fontSize: 28, color: C.dim, lineHeight: 1.4 }}>You only see the ocean of nuance once real scars map your blind spots.</div>
      </GlassCard>
      <S><Ico name="ForecasterChart" x={1200} y={660} s={0.95} k={pop(t, 0.45)} t={t} /></S>
      <Tag x={1200} y={875} text="Feedback builds calibration" bg={C.teal} k={pop(t, 0.75)} size={28} />
    </Drift>
  ),
  lemon_juice_origin: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M04_overthinking" t={t} x={310} y={690} size={700} at={0.1} />
      <Title x={1120} y={140} text="1995 BANK ROBBER CASE" color={C.amber} k={pop(t, 0.1)} />
      <S>
        <Ico name="LemonCamera" x={820} y={470} s={1.05} k={pop(t, 0.2)} t={t} />
        <HArrow x={1010} y={470} len={170} p={ramp(t, 0.45, 0.55)} color={C.coral} />
        <Ico name="Cross" x={1380} y={470} s={1.05} k={pop(t, 0.55)} t={t} />
      </S>
      <Tag x={1120} y={840} text="Thought lemon juice hid his face" bg={C.coral} k={pop(t, 0.8)} size={28} />
    </Drift>
  ),
  calibration_unlock: ({ t, d }) => (
    <Drift t={t} d={d}>
      <Title x={960} y={135} text="AFTER BRIEF LOGIC TRAINING" color={C.teal} k={pop(t, 0.1)} />
      <HBar x={260} y={300} w={1400} p={ramp(t, 0.35, 0.85) * 0.76} color={C.teal} label="Logic Accuracy" val="ROSE" />
      <HBar x={260} y={480} w={1400} p={ramp(t, 0.6, 0.85) * 0.48} color={C.amber} label="Inflated Self-Estimate" val="DROPPED" />
      <Tag x={960} y={850} text="Competence cured overconfidence" bg={C.teal} k={pop(t, 0.85)} size={28} />
    </Drift>
  ),
  social_media_echo: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M06_distracted" t={t} x={320} y={690} size={700} at={0.1} />
      <GlassCard x={640} y={140} w={1120} h={320} k={pop(t, 0.2)} accent={C.amber}>
        <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 22, color: C.amber, letterSpacing: 2, marginBottom: 10 }}>30-SECOND JARGON TRAP</div>
        <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 42, color: C.text, marginBottom: 12 }}>Vocabulary Without Scars</div>
        <div style={{ fontFamily: FONT, fontSize: 28, color: C.dim, lineHeight: 1.4 }}>Short clips hand everyone expert buzzwords without real-world calibration.</div>
      </GlassCard>
      <S><Ico name="ZipperDiagram" x={1200} y={660} s={0.95} k={pop(t, 0.45)} t={t} /></S>
      <Tag x={1200} y={875} text="Jargon ≠ Deep understanding" bg={C.amber} k={pop(t, 0.75)} size={28} />
    </Drift>
  ),
  illusion_of_depth: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M01_explaining" t={t} x={310} y={690} size={700} at={0.1} />
      <Title x={1120} y={140} text="FRANK KEIL · YALE" color={C.sky} k={pop(t, 0.1)} />
      <S>
        <Ico name="ZipperDiagram" x={820} y={470} s={1.05} k={pop(t, 0.2)} t={t} />
        <HArrow x={1010} y={470} len={170} p={ramp(t, 0.45, 0.55)} color={C.coral} />
        <Ico name="PercentileBar" x={1380} y={470} s={1.05} k={pop(t, 0.55)} t={t} />
      </S>
      <Tag x={1120} y={840} text="7/10 confidence until asked to draw" bg={C.coral} k={pop(t, 0.8)} size={28} />
    </Drift>
  ),
  four_quartiles_chart: ({ t, d }) => (
    <Drift t={t} d={d}>
      <Title x={960} y={135} text="ALL FOUR QUARTILES (CORNELL)" color={C.amber} k={pop(t, 0.1)} />
      <HBar x={260} y={300} w={1400} p={ramp(t, 0.35, 0.85) * 0.9} color={C.coral} label="Bottom 25% Gap" val="+50 PTS" />
      <HBar x={260} y={480} w={1400} p={ramp(t, 0.6, 0.85) * 0.26} color={C.teal} label="Top 25% Gap" val="-14 PTS" />
      <Tag x={960} y={850} text="Lowest skill = Highest over-estimate" bg={C.amber} k={pop(t, 0.85)} size={28} />
    </Drift>
  ),
  jargon_trap: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M02_pointing" t={t} x={320} y={690} size={700} at={0.1} />
      <GlassCard x={640} y={140} w={1120} h={320} k={pop(t, 0.2)} accent={C.amber}>
        <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 22, color: C.amber, letterSpacing: 2, marginBottom: 10 }}>FAMILIARITY ILLUSION</div>
        <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 42, color: C.text, marginBottom: 12 }}>Recognizing Words ≠ Mechanics</div>
        <div style={{ fontFamily: FONT, fontSize: 28, color: C.dim, lineHeight: 1.4 }}>Hearing a term ten times makes your brain mistake familiarity for mastery.</div>
      </GlassCard>
      <S><Ico name="ZipperDiagram" x={1200} y={660} s={0.95} k={pop(t, 0.45)} t={t} /></S>
      <Tag x={1200} y={875} text="Familiar ≠ Understood" bg={C.amber} k={pop(t, 0.75)} size={28} />
    </Drift>
  ),
  keil_helicopter_test: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M04_overthinking" t={t} x={310} y={690} size={700} at={0.1} />
      <Title x={1120} y={140} text="HELICOPTER & TOILET TEST" color={C.sky} k={pop(t, 0.1)} />
      <S>
        <Ico name="ZipperDiagram" x={820} y={470} s={1.05} k={pop(t, 0.2)} t={t} />
        <HArrow x={1010} y={470} len={170} p={ramp(t, 0.45, 0.55)} color={C.coral} />
        <Ico name="Cross" x={1380} y={470} s={1.05} k={pop(t, 0.55)} t={t} />
      </S>
      <Tag x={1120} y={840} text="Drawing steps exposes blank spots" bg={C.coral} k={pop(t, 0.8)} size={28} />
    </Drift>
  ),
  rehook_smart_people: ({ t, d }) => (
    <>
      <Hero n="H3_fmri_rationalize" t={t} d={d} from={1.0} to={1.08} />
      <div style={{ position: "absolute", inset: 0, background: "rgba(15,23,42,0.22)" }} />
      <Drift t={t} d={d}>
        <Tag x={960} y={105} text="RE-HOOK · EMORY fMRI" bg={C.coral} k={pop(t, 0.15)} size={28} />
        <GlassCard x={110} y={200} w={690} h={340} k={pop(t, 0.3)} accent={C.coral}>
          <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 36, color: C.coral, marginBottom: 14 }}>WHY SMART BRAINS DOUBLE DOWN</div>
          <div style={{ fontFamily: FONT, fontSize: 28, color: C.text, lineHeight: 1.4 }}>If Dunning-Kruger hits beginners, why do brilliant experts also defend obvious falsehoods?</div>
        </GlassCard>
        <Tag x={960} y={870} text="Inside the partisan fMRI scan" bg={C.coral} k={pop(t, 0.55)} size={28} />
      </Drift>
    </>
  ),
  westen_2006_fmri: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M02_pointing" t={t} x={320} y={690} size={700} at={0.1} />
      <GlassCard x={640} y={140} w={1120} h={320} k={pop(t, 0.2)} accent={C.coral}>
        <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 22, color: C.coral, letterSpacing: 2, marginBottom: 10 }}>DREW WESTEN · EMORY (2006)</div>
        <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 42, color: C.text, marginBottom: 12 }}>Contradictions In The Scanner</div>
        <div style={{ fontFamily: FONT, fontSize: 28, color: C.dim, lineHeight: 1.4 }}>Committed partisans read blatant contradictions from their own leaders inside an fMRI.</div>
      </GlassCard>
      <S><Ico name="FmriDarkFront" x={1200} y={660} s={0.95} k={pop(t, 0.45)} t={t} /></S>
      <Tag x={1200} y={875} text="2006 Emory fMRI experiment" bg={C.coral} k={pop(t, 0.75)} size={28} />
    </Drift>
  ),
  dlpfc_silent: ({ t, d }) => (
    <Drift t={t} d={d}>
      <Title x={960} y={135} text="EMORY BRAIN REGION ACTIVITY" color={C.coral} k={pop(t, 0.1)} />
      <HBar x={260} y={300} w={1400} p={ramp(t, 0.35, 0.85) * 0.1} color={C.teal} label="DLPFC Cold Logic Cortex" val="SILENT" />
      <HBar x={260} y={480} w={1400} p={ramp(t, 0.6, 0.85) * 0.9} color={C.coral} label="Amygdala & Insula Threat" val="SURGED" />
      <Tag x={960} y={850} text="Cold reasoning shut off completely" bg={C.coral} k={pop(t, 0.85)} size={28} />
    </Drift>
  ),
  amygdala_striatum: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M04_overthinking" t={t} x={310} y={690} size={700} at={0.1} />
      <Title x={1120} y={140} text="EXCUSE DOPAMINE SURGE" color={C.coral} k={pop(t, 0.1)} />
      <S>
        <Ico name="FmriDarkFront" x={820} y={470} s={1.05} k={pop(t, 0.2)} t={t} />
        <HArrow x={1010} y={470} len={170} p={ramp(t, 0.45, 0.55)} color={C.amber} />
        <Ico name="ExcusePill" x={1380} y={470} s={1.05} k={pop(t, 0.55)} t={t} />
      </S>
      <Tag x={1120} y={840} text="Excuse fired ventral striatum reward" bg={C.amber} k={pop(t, 0.8)} size={28} />
    </Drift>
  ),
  rationalization_drug: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M06_distracted" t={t} x={320} y={690} size={700} at={0.1} />
      <GlassCard x={640} y={140} w={1120} h={320} k={pop(t, 0.2)} accent={C.coral}>
        <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 22, color: C.coral, letterSpacing: 2, marginBottom: 10 }}>BIOLOGICAL REWARD FOR DENIAL</div>
        <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 42, color: C.text, marginBottom: 12 }}>Dopamine Protects Tribal Ego</div>
        <div style={{ fontFamily: FONT, fontSize: 28, color: C.dim, lineHeight: 1.4 }}>Your brain releases relief dopamine not for truth—but for dodging embarrassment.</div>
      </GlassCard>
      <S><Ico name="ExcusePill" x={1200} y={660} s={0.95} k={pop(t, 0.45)} t={t} /></S>
      <Tag x={1200} y={875} text="Excuses feel chemically good" bg={C.coral} k={pop(t, 0.75)} size={28} />
    </Drift>
  ),
  festinger_1957: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M02_pointing" t={t} x={310} y={690} size={700} at={0.1} />
      <Title x={1120} y={140} text="LEON FESTINGER (1957)" color={C.amber} k={pop(t, 0.1)} />
      <S>
        <Ico name="DissonanceCrack" x={820} y={470} s={1.05} k={pop(t, 0.2)} t={t} />
        <HArrow x={1010} y={470} len={170} p={ramp(t, 0.45, 0.55)} color={C.coral} />
        <Ico name="GavelShield" x={1380} y={470} s={1.05} k={pop(t, 0.55)} t={t} />
      </S>
      <Tag x={1120} y={840} text="Cognitive dissonance = Painful clash" bg={C.coral} k={pop(t, 0.8)} size={28} />
    </Drift>
  ),
  lawyer_brain_mode: ({ t, d }) => (
    <>
      <Hero n="H4_soldier_vs_scout" t={t} d={d} from={1.0} to={1.08} />
      <div style={{ position: "absolute", inset: 0, background: "rgba(15,23,42,0.22)" }} />
      <Drift t={t} d={d}>
        <Tag x={960} y={105} text="JULIA GALEF · MINDSET" bg={C.amber} k={pop(t, 0.15)} size={28} />
        <GlassCard x={110} y={200} w={690} h={340} k={pop(t, 0.3)} accent={C.amber}>
          <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 36, color: C.amber, marginBottom: 14 }}>SOLDIER VS SCOUT</div>
          <div style={{ fontFamily: FONT, fontSize: 28, color: C.text, lineHeight: 1.4 }}>Soldier Mindset turns your IQ into a defense lawyer burying counter-evidence.</div>
        </GlassCard>
        <Tag x={960} y={870} text="Lawyer vs Scientist mode" bg={C.amber} k={pop(t, 0.55)} size={28} />
      </Drift>
    </>
  ),
  identity_fusion: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M04_overthinking" t={t} x={320} y={690} size={700} at={0.1} />
      <GlassCard x={640} y={140} w={1120} h={320} k={pop(t, 0.2)} accent={C.coral}>
        <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 22, color: C.coral, letterSpacing: 2, marginBottom: 10 }}>IDENTITY FUSION</div>
        <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 42, color: C.text, marginBottom: 12 }}>Status Badges Lock Beliefs</div>
        <div style={{ fontFamily: FONT, fontSize: 28, color: C.dim, lineHeight: 1.4 }}>When a belief ties to your career or friends, your amygdala guards it like survival.</div>
      </GlassCard>
      <S><Ico name="GavelShield" x={1200} y={660} s={0.95} k={pop(t, 0.45)} t={t} /></S>
      <Tag x={1200} y={875} text="Identity locks courtroom doors" bg={C.coral} k={pop(t, 0.75)} size={28} />
    </Drift>
  ),
  smart_rationalizer: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M02_pointing" t={t} x={310} y={690} size={700} at={0.1} />
      <Title x={1120} y={140} text="THE HIGH-IQ TRAP" color={C.amber} k={pop(t, 0.1)} />
      <S>
        <Ico name="IqMaze" x={820} y={470} s={1.05} k={pop(t, 0.2)} t={t} />
        <HArrow x={1010} y={470} len={170} p={ramp(t, 0.45, 0.55)} color={C.coral} />
        <Ico name="GavelShield" x={1380} y={470} s={1.05} k={pop(t, 0.55)} t={t} />
      </S>
      <Tag x={1120} y={840} text="Smarter brains build prettier excuses" bg={C.coral} k={pop(t, 0.8)} size={28} />
    </Drift>
  ),
  cost_of_defending: ({ t, d }) => (
    <Drift t={t} d={d}>
      <Tag x={960} y={115} text="90-SECOND WIN VS YEARS LOST" bg={C.amber} k={pop(t, 0.1)} size={28} />
      <GlassCard x={160} y={230} w={740} h={440} k={pop(t, 0.25)} accent={C.coral}>
        <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 22, color: C.coral, letterSpacing: 2, marginBottom: 10 }}>SOLDIER WIN</div>
        <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 42, color: C.text, marginBottom: 14 }}>90s Pride Rush</div>
        <div style={{ fontFamily: FONT, fontSize: 28, color: C.dim, lineHeight: 1.45 }}>Feels good tonight; keeps broken map.</div>
      </GlassCard>
      <GlassCard x={1020} y={230} w={740} h={440} k={pop(t, 0.45)} accent={C.teal}>
        <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 22, color: C.teal, letterSpacing: 2, marginBottom: 10 }}>SCOUT UPDATE</div>
        <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 42, color: C.text, marginBottom: 14 }}>Years Of Better Bets</div>
        <div style={{ fontFamily: FONT, fontSize: 28, color: C.dim, lineHeight: 1.45 }}>Brief humility buys compounding accuracy.</div>
      </GlassCard>
      <Tag x={960} y={840} text="Trade ego rush for real gains" bg={C.teal} k={pop(t, 0.75)} size={28} />
    </Drift>
  ),
  tribal_brain_ancestry: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M01_explaining" t={t} x={320} y={690} size={700} at={0.1} />
      <GlassCard x={640} y={140} w={1120} h={320} k={pop(t, 0.2)} accent={C.amber}>
        <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 22, color: C.amber, letterSpacing: 2, marginBottom: 10 }}>ANCESTRAL SURVIVAL RULE</div>
        <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 42, color: C.text, marginBottom: 12 }}>Tribal Loyalty Beats Physics</div>
        <div style={{ fontFamily: FONT, fontSize: 28, color: C.dim, lineHeight: 1.4 }}>On the savannah, getting exiled for disagreeing hurt worse than holding a bad theory.</div>
      </GlassCard>
      <S><Ico name="DissonanceCrack" x={1200} y={660} s={0.95} k={pop(t, 0.45)} t={t} /></S>
      <Tag x={1200} y={875} text="Tribe loyalty once beat accuracy" bg={C.amber} k={pop(t, 0.75)} size={28} />
    </Drift>
  ),
  motivate_search_bias: ({ t, d }) => (
    <Drift t={t} d={d}>
      <Tag x={960} y={115} text="DOUBLE STANDARD FILTER" bg={C.amber} k={pop(t, 0.1)} size={28} />
      <GlassCard x={160} y={230} w={740} h={440} k={pop(t, 0.25)} accent={C.amber}>
        <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 22, color: C.amber, letterSpacing: 2, marginBottom: 10 }}>FRIENDLY CLAIM</div>
        <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 42, color: C.text, marginBottom: 14 }}>'Can I believe this?'</div>
        <div style={{ fontFamily: FONT, fontSize: 28, color: C.dim, lineHeight: 1.45 }}>One weak anecdote passes easily.</div>
      </GlassCard>
      <GlassCard x={1020} y={230} w={740} h={440} k={pop(t, 0.45)} accent={C.coral}>
        <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 22, color: C.coral, letterSpacing: 2, marginBottom: 10 }}>THREATENING FACT</div>
        <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 42, color: C.text, marginBottom: 14 }}>'Must I believe this?'</div>
        <div style={{ fontFamily: FONT, fontSize: 28, color: C.dim, lineHeight: 1.45 }}>Demands impossible perfection.</div>
      </GlassCard>
      <Tag x={960} y={840} text="Two different evidence bars" bg={C.coral} k={pop(t, 0.75)} size={28} />
    </Drift>
  ),
  backfire_friction: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M04_overthinking" t={t} x={310} y={690} size={700} at={0.1} />
      <Title x={1120} y={140} text="RAW STATS BACKFIRE" color={C.coral} k={pop(t, 0.1)} />
      <S>
        <Ico name="GavelShield" x={820} y={470} s={1.05} k={pop(t, 0.2)} t={t} />
        <HArrow x={1010} y={470} len={170} p={ramp(t, 0.45, 0.55)} color={C.coral} />
        <Ico name="DissonanceCrack" x={1380} y={470} s={1.05} k={pop(t, 0.55)} t={t} />
      </S>
      <Tag x={1120} y={840} text="Attacking ego makes lawyer stronger" bg={C.coral} k={pop(t, 0.8)} size={28} />
    </Drift>
  ),
  cortisol_ego_hit: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M15_sleepless" t={t} x={320} y={690} size={700} at={0.1} />
      <GlassCard x={640} y={140} w={1120} h={320} k={pop(t, 0.2)} accent={C.coral}>
        <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 22, color: C.coral, letterSpacing: 2, marginBottom: 10 }}>INSULA PAIN FLARE</div>
        <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 42, color: C.text, marginBottom: 12 }}>Why 'I Was Wrong' Stings</div>
        <div style={{ fontFamily: FONT, fontSize: 28, color: C.dim, lineHeight: 1.4 }}>Admitting error triggers a brief somatic sting—unless you reframe what updates mean.</div>
      </GlassCard>
      <S><Ico name="FmriDarkFront" x={1200} y={660} s={0.95} k={pop(t, 0.45)} t={t} /></S>
      <Tag x={1200} y={875} text="Reframe updates as upgrades" bg={C.coral} k={pop(t, 0.75)} size={28} />
    </Drift>
  ),
  rehook_flip_soldier: ({ t, d }) => (
    <>
      <Hero n="H5_software_patch" t={t} d={d} from={1.0} to={1.08} />
      <div style={{ position: "absolute", inset: 0, background: "rgba(15,23,42,0.22)" }} />
      <Drift t={t} d={d}>
        <Tag x={960} y={105} text="LATE RE-HOOK · 4 SCOUT HABITS" bg={C.teal} k={pop(t, 0.15)} size={28} />
        <GlassCard x={110} y={200} w={690} h={340} k={pop(t, 0.3)} accent={C.teal}>
          <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 36, color: C.teal, marginBottom: 14 }}>MAKE UPDATES FEEL LIKE UPGRADES</div>
          <div style={{ fontFamily: FONT, fontSize: 28, color: C.text, lineHeight: 1.4 }}>How do you train your brain to feel curious—not threatened—when proven wrong?</div>
        </GlassCard>
        <Tag x={960} y={870} text="4 Scout Mindset habits" bg={C.teal} k={pop(t, 0.55)} size={28} />
      </Drift>
    </>
  ),
  step1_detach_ego: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M07_eureka" t={t} x={310} y={690} size={700} at={0.1} />
      <Title x={1120} y={140} text="HABIT 1 · SOFTWARE PATCH" color={C.teal} k={pop(t, 0.1)} />
      <S>
        <Ico name="SoftwareV1" x={820} y={470} s={1.05} k={pop(t, 0.2)} t={t} />
        <HArrow x={1010} y={470} len={170} p={ramp(t, 0.45, 0.55)} color={C.teal} />
        <Ico name="HappyPatch" x={1380} y={470} s={1.05} k={pop(t, 0.55)} t={t} />
      </S>
      <Tag x={1120} y={840} text="Opinions = v1.0 software, not tattoo" bg={C.teal} k={pop(t, 0.8)} size={28} />
    </Drift>
  ),
  version_language: ({ t, d }) => (
    <Drift t={t} d={d}>
      <Tag x={960} y={115} text="WORDING FLIPS CORTEX" bg={C.amber} k={pop(t, 0.1)} size={28} />
      <GlassCard x={160} y={230} w={740} h={440} k={pop(t, 0.25)} accent={C.coral}>
        <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 22, color: C.coral, letterSpacing: 2, marginBottom: 10 }}>EGO LOCK</div>
        <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 42, color: C.text, marginBottom: 14 }}>'I am the kind of person...'</div>
        <div style={{ fontFamily: FONT, fontSize: 28, color: C.dim, lineHeight: 1.45 }}>Locks courtroom doors immediately.</div>
      </GlassCard>
      <GlassCard x={1020} y={230} w={740} h={440} k={pop(t, 0.45)} accent={C.teal}>
        <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 22, color: C.teal, letterSpacing: 2, marginBottom: 10 }}>OPEN PATCH</div>
        <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 42, color: C.text, marginBottom: 14 }}>'My working hypothesis is...'</div>
        <div style={{ fontFamily: FONT, fontSize: 28, color: C.dim, lineHeight: 1.45 }}>Keeps prefrontal curiosity alive.</div>
      </GlassCard>
      <Tag x={960} y={840} text="Language unlocks updating" bg={C.teal} k={pop(t, 0.75)} size={28} />
    </Drift>
  ),
  step2_steelman: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M10_victorious" t={t} x={310} y={690} size={700} at={0.1} />
      <Title x={1120} y={140} text="HABIT 2 · STEELMAN TEST" color={C.teal} k={pop(t, 0.1)} />
      <S>
        <Ico name="SteelmanGear" x={820} y={470} s={1.05} k={pop(t, 0.2)} t={t} />
        <HArrow x={1010} y={470} len={170} p={ramp(t, 0.45, 0.55)} color={C.teal} />
        <Ico name="Check" x={1380} y={470} s={1.05} k={pop(t, 0.55)} t={t} />
      </S>
      <Tag x={1120} y={840} text="State their best case before replying" bg={C.teal} k={pop(t, 0.8)} size={28} />
    </Drift>
  ),
  steelman_proof: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M10_victorious" t={t} x={320} y={690} size={700} at={0.1} />
      <GlassCard x={640} y={140} w={1120} h={320} k={pop(t, 0.2)} accent={C.teal}>
        <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 22, color: C.teal, letterSpacing: 2, marginBottom: 10 }}>HIGH-STATUS SIGNAL</div>
        <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 42, color: C.text, marginBottom: 12 }}>Strength Without Defensiveness</div>
        <div style={{ fontFamily: FONT, fontSize: 28, color: C.dim, lineHeight: 1.4 }}>Articulating the other side clearly tells your amygdala you aren't cornered.</div>
      </GlassCard>
      <S><Ico name="SteelmanGear" x={1200} y={660} s={0.95} k={pop(t, 0.45)} t={t} /></S>
      <Tag x={1200} y={875} text="Steelmanning calms threat" bg={C.teal} k={pop(t, 0.75)} size={28} />
    </Drift>
  ),
  step3_falsify: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M07_eureka" t={t} x={310} y={690} size={700} at={0.1} />
      <Title x={1120} y={140} text="HABIT 3 · KARL POPPER RULE" color={C.sky} k={pop(t, 0.1)} />
      <S>
        <Ico name="FalsifyTarget" x={820} y={470} s={1.05} k={pop(t, 0.2)} t={t} />
        <HArrow x={1010} y={470} len={170} p={ramp(t, 0.45, 0.55)} color={C.teal} />
        <Ico name="Check" x={1380} y={470} s={1.05} k={pop(t, 0.55)} t={t} />
      </S>
      <Tag x={1120} y={840} text="Name what evidence would prove you wrong" bg={C.teal} k={pop(t, 0.8)} size={28} />
    </Drift>
  ),
  unfalsifiable_trap: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M02_pointing" t={t} x={320} y={690} size={700} at={0.1} />
      <GlassCard x={640} y={140} w={1120} h={320} k={pop(t, 0.2)} accent={C.coral}>
        <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 22, color: C.coral, letterSpacing: 2, marginBottom: 10 }}>TRIBAL BADGE CHECK</div>
        <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 42, color: C.text, marginBottom: 12 }}>Zero Falsifier = Dogma</div>
        <div style={{ fontFamily: FONT, fontSize: 28, color: C.dim, lineHeight: 1.4 }}>If nothing could ever change your mind, you are guarding a badge, not a map.</div>
      </GlassCard>
      <S><Ico name="FalsifyTarget" x={1200} y={660} s={0.95} k={pop(t, 0.45)} t={t} /></S>
      <Tag x={1200} y={875} text="No falsifier = Tribal badge" bg={C.coral} k={pop(t, 0.75)} size={28} />
    </Drift>
  ),
  step4_probability: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M01_explaining" t={t} x={310} y={690} size={700} at={0.1} />
      <Title x={1120} y={140} text="HABIT 4 · % PROBABILITIES" color={C.teal} k={pop(t, 0.1)} />
      <S>
        <Ico name="PercentDial" x={820} y={470} s={1.05} k={pop(t, 0.2)} t={t} />
        <HArrow x={1010} y={470} len={170} p={ramp(t, 0.45, 0.55)} color={C.teal} />
        <Ico name="ForecasterChart" x={1380} y={470} s={1.05} k={pop(t, 0.55)} t={t} />
      </S>
      <Tag x={1120} y={840} text="Say '70% confident' not '100% certain'" bg={C.teal} k={pop(t, 0.8)} size={28} />
    </Drift>
  ),
  tetlock_superforecasters: ({ t, d }) => (
    <Drift t={t} d={d}>
      <Title x={960} y={135} text="PHILIP TETLOCK · SUPERFORECASTERS" color={C.teal} k={pop(t, 0.1)} />
      <HBar x={260} y={300} w={1400} p={ramp(t, 0.35, 0.85) * 0.38} color={C.coral} label="Rigid Binary Experts" val="WORSE" />
      <HBar x={260} y={480} w={1400} p={ramp(t, 0.6, 0.85) * 0.9} color={C.teal} label="Small 3–5% Incremental Updaters" val="TOP ACCURACY" />
      <Tag x={960} y={850} text="Small % updates crush rigid experts" bg={C.teal} k={pop(t, 0.85)} size={28} />
    </Drift>
  ),
  celebrate_update: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M10_victorious" t={t} x={310} y={690} size={700} at={0.1} />
      <Title x={1120} y={140} text="TAG ERRORS WITH DOPAMINE" color={C.amber} k={pop(t, 0.1)} />
      <S>
        <Ico name="HappyPatch" x={820} y={470} s={1.05} k={pop(t, 0.2)} t={t} />
        <HArrow x={1010} y={470} len={170} p={ramp(t, 0.45, 0.55)} color={C.teal} />
        <Ico name="Check" x={1380} y={470} s={1.05} k={pop(t, 0.55)} t={t} />
      </S>
      <Tag x={1120} y={840} text="Smile when catching a flaw early" bg={C.teal} k={pop(t, 0.8)} size={28} />
    </Drift>
  ),
  scout_curiosity_shift: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M07_eureka" t={t} x={320} y={690} size={700} at={0.1} />
      <GlassCard x={640} y={140} w={1120} h={320} k={pop(t, 0.2)} accent={C.teal}>
        <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 22, color: C.teal, letterSpacing: 2, marginBottom: 10 }}>SCOUT PURPOSE</div>
        <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 42, color: C.text, marginBottom: 12 }}>Accurate Map Before Crossing</div>
        <div style={{ fontFamily: FONT, fontSize: 28, color: C.dim, lineHeight: 1.4 }}>A Scout doesn't care which side wins—only whether the bridge actually holds.</div>
      </GlassCard>
      <S><Ico name="ForecasterChart" x={1200} y={660} s={0.95} k={pop(t, 0.45)} t={t} /></S>
      <Tag x={1200} y={875} text="Accuracy beats winning debate" bg={C.teal} k={pop(t, 0.75)} size={28} />
    </Drift>
  ),
  pre_mortem_tool: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M02_pointing" t={t} x={310} y={690} size={700} at={0.1} />
      <Title x={1120} y={140} text="GARY KLEIN · PRE-MORTEM" color={C.amber} k={pop(t, 0.1)} />
      <S>
        <Ico name="FalsifyTarget" x={820} y={470} s={1.05} k={pop(t, 0.2)} t={t} />
        <HArrow x={1010} y={470} len={170} p={ramp(t, 0.45, 0.55)} color={C.teal} />
        <Ico name="SoftwareV1" x={1380} y={470} s={1.05} k={pop(t, 0.55)} t={t} />
      </S>
      <Tag x={1120} y={840} text="Imagine failure before launch" bg={C.teal} k={pop(t, 0.8)} size={28} />
    </Drift>
  ),
  brier_score_habit: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M01_explaining" t={t} x={320} y={690} size={700} at={0.1} />
      <GlassCard x={640} y={140} w={1120} h={320} k={pop(t, 0.2)} accent={C.sky}>
        <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 22, color: C.sky, letterSpacing: 2, marginBottom: 10 }}>CALIBRATE INTUITION</div>
        <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 42, color: C.text, marginBottom: 12 }}>Log Predictions Privately</div>
        <div style={{ fontFamily: FONT, fontSize: 28, color: C.dim, lineHeight: 1.4 }}>Tracking real outcomes in notes reveals where your gut shines or runs hot.</div>
      </GlassCard>
      <S><Ico name="PercentDial" x={1200} y={660} s={0.95} k={pop(t, 0.45)} t={t} /></S>
      <Tag x={1200} y={875} text="Private logs sharpen gut" bg={C.sky} k={pop(t, 0.75)} size={28} />
    </Drift>
  ),
  gratitude_for_catch: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M10_victorious" t={t} x={310} y={690} size={700} at={0.1} />
      <Title x={1120} y={140} text="'GOOD CATCH — THANKS!'" color={C.teal} k={pop(t, 0.1)} />
      <S>
        <Ico name="HappyPatch" x={820} y={470} s={1.05} k={pop(t, 0.2)} t={t} />
        <HArrow x={1010} y={470} len={170} p={ramp(t, 0.45, 0.55)} color={C.teal} />
        <Ico name="SteelmanGear" x={1380} y={470} s={1.05} k={pop(t, 0.55)} t={t} />
      </S>
      <Tag x={1120} y={840} text="Turns embarrassment into calm status" bg={C.teal} k={pop(t, 0.8)} size={28} />
    </Drift>
  ),
  scout_payoff: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M10_victorious" t={t} x={320} y={690} size={700} at={0.1} />
      <GlassCard x={640} y={140} w={1120} h={320} k={pop(t, 0.2)} accent={C.teal}>
        <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 22, color: C.teal, letterSpacing: 2, marginBottom: 10 }}>2× FASTER SKILL GROWTH</div>
        <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 42, color: C.text, marginBottom: 12 }}>Updates Compound Quietly</div>
        <div style={{ fontFamily: FONT, fontSize: 28, color: C.dim, lineHeight: 1.4 }}>Treating errors like software patches cuts friction and doubles learning speed.</div>
      </GlassCard>
      <S><Ico name="HappyPatch" x={1200} y={660} s={0.95} k={pop(t, 0.45)} t={t} /></S>
      <Tag x={1200} y={875} text="2× faster updates" bg={C.teal} k={pop(t, 0.75)} size={28} />
    </Drift>
  ),
  invisible_traps_wait: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M02_pointing" t={t} x={320} y={690} size={700} at={0.1} />
      <GlassCard x={640} y={140} w={1120} h={320} k={pop(t, 0.2)} accent={C.amber}>
        <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 22, color: C.amber, letterSpacing: 2, marginBottom: 10 }}>HARDWARE SHORTCUTS</div>
        <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 42, color: C.text, marginBottom: 12 }}>Numbers & Fear Still Ambush You</div>
        <div style={{ fontFamily: FONT, fontSize: 28, color: C.dim, lineHeight: 1.4 }}>Even calm Scouts get hijacked by random anchors, sunk costs, and vivid headlines.</div>
      </GlassCard>
      <S><Ico name="AnchorWheel" x={1200} y={660} s={0.95} k={pop(t, 0.45)} t={t} /></S>
      <Tag x={1200} y={875} text="5 built-in hardware traps" bg={C.amber} k={pop(t, 0.75)} size={28} />
    </Drift>
  ),
  five_traps_teaser: ({ t, d }) => (
    <Drift t={t} d={d}>
      <Tag x={960} y={125} text="COMING IN EPISODE 10" bg={C.teal} k={pop(t, 0.1)} size={28} />
      <S>
        <Ico name="AnchorWheel" x={440} y={440} s={0.95} k={pop(t, 0.2)} t={t} />
        <Ico name="PuppetStrings" x={960} y={440} s={0.95} k={pop(t, 0.4)} t={t} />
        <Ico name="FalsifyTarget" x={1480} y={440} s={0.95} k={pop(t, 0.6000000000000001)} t={t} />
      </S>
      <Tag x={440} y={665} text="Random Anchors" bg={C.amber} k={pop(t, 0.3)} size={26} />
      <Tag x={960} y={665} text="5 Puppet Strings" bg={C.coral} k={pop(t, 0.5)} size={26} />
      <Tag x={1480} y={665} text="60s Hygiene" bg={C.teal} k={pop(t, 0.7)} size={26} />
      <Tag x={960} y={860} text="Why smart spreadsheets still fail" bg={C.amber} k={pop(t, 0.85)} size={28} />
    </Drift>
  ),
  bridge_ep10: ({ t, d }) => (
    <>
      <Hero n="H6_five_strings_ep10" t={t} d={d} from={1.0} to={1.08} />
      <div style={{ position: "absolute", inset: 0, background: "rgba(15,23,42,0.22)" }} />
      <Drift t={t} d={d}>
        <Tag x={960} y={105} text="NEXT · SEASON 2 FINALE (EP10)" bg={C.amber} k={pop(t, 0.15)} size={28} />
        <GlassCard x={110} y={200} w={690} h={340} k={pop(t, 0.3)} accent={C.amber}>
          <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 36, color: C.amber, marginBottom: 14 }}>5 MENTAL TRAPS DAILY</div>
          <div style={{ fontFamily: FONT, fontSize: 28, color: C.text, lineHeight: 1.4 }}>Confirmation Bias, Sunk Cost, Anchoring, Vivid Fear, Attribution—and a 60s checklist.</div>
        </GlassCard>
        <Tag x={960} y={870} text="Watch EP10 Finale →" bg={C.amber} k={pop(t, 0.55)} size={28} />
      </Drift>
    </>
  ),
  map_over_ego: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M10_victorious" t={t} x={310} y={690} size={700} at={0.1} />
      <Title x={1120} y={140} text="COMPOUNDING CLARITY" color={C.teal} k={pop(t, 0.1)} />
      <S>
        <Ico name="ForecasterChart" x={820} y={470} s={1.05} k={pop(t, 0.2)} t={t} />
        <HArrow x={1010} y={470} len={170} p={ramp(t, 0.45, 0.55)} color={C.teal} />
        <Ico name="Check" x={1380} y={470} s={1.05} k={pop(t, 0.55)} t={t} />
      </S>
      <Tag x={1120} y={840} text="Sharper maps win over decades" bg={C.teal} k={pop(t, 0.8)} size={28} />
    </Drift>
  ),
  smart_blunders_still: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M06_distracted" t={t} x={310} y={690} size={700} at={0.1} />
      <Title x={1120} y={140} text="THE NEXT AMBUSH" color={C.amber} k={pop(t, 0.1)} />
      <S>
        <Ico name="AnchorWheel" x={820} y={470} s={1.05} k={pop(t, 0.2)} t={t} />
        <HArrow x={1010} y={470} len={170} p={ramp(t, 0.45, 0.55)} color={C.coral} />
        <Ico name="PuppetStrings" x={1380} y={470} s={1.05} k={pop(t, 0.55)} t={t} />
      </S>
      <Tag x={1120} y={840} text="Even Scouts hit hidden shortcuts" bg={C.coral} k={pop(t, 0.8)} size={28} />
    </Drift>
  ),
};
