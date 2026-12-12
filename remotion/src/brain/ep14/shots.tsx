// Auto-generated Episode EP14 shots (58 shots) — continuous flow [TASTE-38], Gemini assets [TASTE-35].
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
  hook_top_kid_freeze: ({ t, d }) => (
    <>
      <Hero n="H1_cracked_smart_badge" t={t} d={d} from={1.0} to={1.08} />
      <div style={{ position: "absolute", inset: 0, background: "rgba(15,23,42,0.22)" }} />
      <Drift t={t} d={d}>
        <Tag x={960} y={105} text="THE GIFTED-KID PARADOX" bg={C.coral} k={pop(t, 0.15)} size={28} />
        <GlassCard x={110} y={200} w={690} h={340} k={pop(t, 0.3)} accent={C.coral}>
          <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 36, color: C.coral, marginBottom: 14 }}>EFFORTLESS AT 13 · FROZEN AT 25</div>
          <div style={{ fontFamily: FONT, fontSize: 28, color: C.text, lineHeight: 1.4 }}>You sailed through exams without opening books—now one blank doc locks up your chest.</div>
        </GlassCard>
        <Tag x={960} y={870} text="Why former top kids stall later" bg={C.coral} k={pop(t, 0.55)} size={28} />
      </Drift>
    </>
  ),
  hook_hobbies_numb: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M15_sleepless" t={t} x={310} y={690} size={700} at={0.1} />
      <Title x={1120} y={140} text="LOVED HOBBIES TURN FLAT" color={C.coral} k={pop(t, 0.1)} />
      <S>
        <Ico name="FlatDopamine" x={820} y={470} s={1.05} k={pop(t, 0.2)} t={t} />
        <HArrow x={1010} y={470} len={170} p={ramp(t, 0.45, 0.55)} color={C.coral} />
        <Ico name="CriticLoupe" x={1380} y={470} s={1.05} k={pop(t, 0.55)} t={t} />
      </S>
      <Tag x={1120} y={840} text="Anhedonia drains natural spark" bg={C.coral} k={pop(t, 0.8)} size={28} />
    </Drift>
  ),
  hook_not_lazy_burnout: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M02_pointing" t={t} x={320} y={690} size={700} at={0.1} />
      <GlassCard x={640} y={140} w={1120} h={320} k={pop(t, 0.2)} accent={C.amber}>
        <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 22, color: C.amber, letterSpacing: 2, marginBottom: 10 }}>EFFORT = IDENTITY DANGER</div>
        <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 42, color: C.text, marginBottom: 12 }}>Not Dull—Danger-Conditioned</div>
        <div style={{ fontFamily: FONT, fontSize: 28, color: C.dim, lineHeight: 1.4 }}>Your nervous system wired beginner clumsiness directly into smart-identity threat.</div>
      </GlassCard>
      <S><Ico name="GoldAPlus" x={1200} y={660} s={0.95} k={pop(t, 0.45)} t={t} /></S>
      <Tag x={1200} y={875} text="Smart badge made trying risky" bg={C.amber} k={pop(t, 0.75)} size={28} />
    </Drift>
  ),
  hook_promise: ({ t, d }) => (
    <Drift t={t} d={d}>
      <Tag x={960} y={125} text="EPISODE 14 · COLUMBIA + CAMBRIDGE" bg={C.teal} k={pop(t, 0.1)} size={28} />
      <S>
        <Ico name="PraiseBubbles" x={440} y={440} s={0.95} k={pop(t, 0.2)} t={t} />
        <Ico name="FlatDopamine" x={960} y={440} s={0.95} k={pop(t, 0.4)} t={t} />
        <Ico name="DraftZeroPad" x={1480} y={440} s={0.95} k={pop(t, 0.6000000000000001)} t={t} />
      </S>
      <Tag x={440} y={665} text="1998 Praise Trap" bg={C.coral} k={pop(t, 0.3)} size={26} />
      <Tag x={960} y={665} text="Reward Error" bg={C.amber} k={pop(t, 0.5)} size={26} />
      <Tag x={1480} y={665} text="4 Unfreeze Habits" bg={C.teal} k={pop(t, 0.7)} size={26} />
      <Tag x={960} y={860} text="Unlock fearless messy play again" bg={C.amber} k={pop(t, 0.85)} size={28} />
    </Drift>
  ),
  hook_smart_curse: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M04_overthinking" t={t} x={310} y={690} size={700} at={0.1} />
      <Title x={1120} y={140} text="EARLY EASE HIDES STRUGGLE" color={C.coral} k={pop(t, 0.1)} />
      <S>
        <Ico name="EasyVsSteep" x={820} y={470} s={1.05} k={pop(t, 0.2)} t={t} />
        <HArrow x={1010} y={470} len={170} p={ramp(t, 0.45, 0.55)} color={C.coral} />
        <Ico name="BlankPageLock" x={1380} y={470} s={1.05} k={pop(t, 0.55)} t={t} />
      </S>
      <Tag x={1120} y={840} text="Challenge triggers false panic" bg={C.coral} k={pop(t, 0.8)} size={28} />
    </Drift>
  ),
  hook_cost_potential: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M15_sleepless" t={t} x={270} y={690} size={680} at={0.15} />
      <Title x={960} y={135} text="HIDDEN COST OF PROTECTING EGO" color={C.coral} k={pop(t, 0.1)} />
      <HBar x={540} y={300} w={1160} p={ramp(t, 0.35, 0.85) * 0.85} color={C.amber} label="Safe Mediocre Comfort" val="KEPT" />
      <HBar x={540} y={480} w={1160} p={ramp(t, 0.6, 0.85) * 0.18} color={C.coral} label="Bold Mastery Attempts" val="SKIPPED" />
      <Tag x={960} y={850} text="Genius badge shrinks real growth" bg={C.coral} k={pop(t, 0.85)} size={28} />
    </Drift>
  ),
  hook_imposter_night: ({ t, d }) => (
    <Drift t={t} d={d}>
      <Tag x={960} y={115} text="STEADY PEERS VS FROZEN PERFECTIONIST" bg={C.amber} k={pop(t, 0.1)} size={28} />
      <GlassCard x={160} y={230} w={740} h={440} k={pop(t, 0.25)} accent={C.teal}>
        <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 22, color: C.teal, letterSpacing: 2, marginBottom: 10 }}>STEADY STRUGGLERS</div>
        <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 42, color: C.text, marginBottom: 14 }}>Move Faster</div>
        <div style={{ fontFamily: FONT, fontSize: 28, color: C.dim, lineHeight: 1.45 }}>Used to ugly rough drafts; ignore ego hits.</div>
      </GlassCard>
      <GlassCard x={1020} y={230} w={740} h={440} k={pop(t, 0.45)} accent={C.coral}>
        <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 22, color: C.coral, letterSpacing: 2, marginBottom: 10 }}>GIFTED BADGE</div>
        <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 42, color: C.text, marginBottom: 14 }}>Stuck Protecting</div>
        <div style={{ fontFamily: FONT, fontSize: 28, color: C.dim, lineHeight: 1.45 }}>Hesitates to start without instant polish.</div>
      </GlassCard>
      <Tag x={960} y={840} text="Action tolerators outpace talent" bg={C.coral} k={pop(t, 0.75)} size={28} />
    </Drift>
  ),
  hook_roadmap_gifted: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M07_eureka" t={t} x={320} y={690} size={700} at={0.1} />
      <GlassCard x={640} y={140} w={1120} h={320} k={pop(t, 0.2)} accent={C.teal}>
        <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 22, color: C.teal, letterSpacing: 2, marginBottom: 10 }}>UNTANGLING THE CODE</div>
        <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 42, color: C.text, marginBottom: 12 }}>1 Sentence Changed Kids' Brains</div>
        <div style={{ fontFamily: FONT, fontSize: 28, color: C.dim, lineHeight: 1.4 }}>Let's inspect the famous 1998 Columbia study revealing how one phrase breaks grit.</div>
      </GlassCard>
      <S><Ico name="PraiseBubbles" x={1200} y={660} s={0.95} k={pop(t, 0.45)} t={t} /></S>
      <Tag x={1200} y={875} text="1998 Columbia experiment" bg={C.teal} k={pop(t, 0.75)} size={28} />
    </Drift>
  ),
  hook_open_loop: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M01_explaining" t={t} x={310} y={690} size={700} at={0.1} />
      <Title x={1120} y={140} text="ONE PRAISE PHRASE SPLIT" color={C.amber} k={pop(t, 0.1)} />
      <S>
        <Ico name="PraiseBubbles" x={820} y={470} s={1.05} k={pop(t, 0.2)} t={t} />
        <HArrow x={1010} y={470} len={170} p={ramp(t, 0.45, 0.55)} color={C.teal} />
        <Ico name="NinetyDial" x={1380} y={470} s={1.05} k={pop(t, 0.55)} t={t} />
      </S>
      <Tag x={1120} y={840} text="90% grit vs sudden crash" bg={C.teal} k={pop(t, 0.8)} size={28} />
    </Drift>
  ),
  mueller_dweck_1998: ({ t, d }) => (
    <>
      <Hero n="H2_dweck_split_paths" t={t} d={d} from={1.0} to={1.08} />
      <div style={{ position: "absolute", inset: 0, background: "rgba(15,23,42,0.22)" }} />
      <Drift t={t} d={d}>
        <Tag x={960} y={105} text="MUELLER & DWECK · COLUMBIA (1998)" bg={C.amber} k={pop(t, 0.15)} size={28} />
        <GlassCard x={110} y={200} w={690} h={340} k={pop(t, 0.3)} accent={C.amber}>
          <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 36, color: C.amber, marginBottom: 14 }}>400+ STUDENTS · ONE PHRASE SPLIT</div>
          <div style={{ fontFamily: FONT, fontSize: 28, color: C.text, lineHeight: 1.4 }}>Half heard 'You must be smart'; half heard 'You must have worked really hard.'</div>
        </GlassCard>
        <Tag x={960} y={870} text="Classic praise mindset study" bg={C.amber} k={pop(t, 0.55)} size={28} />
      </Drift>
    </>
  ),
  one_sentence_split: ({ t, d }) => (
    <Drift t={t} d={d}>
      <Tag x={960} y={115} text="IDENTICAL SCORES · TWO PHRASES" bg={C.amber} k={pop(t, 0.1)} size={28} />
      <GlassCard x={160} y={230} w={740} h={440} k={pop(t, 0.25)} accent={C.coral}>
        <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 22, color: C.coral, letterSpacing: 2, marginBottom: 10 }}>INTELLIGENCE PRAISE</div>
        <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 42, color: C.text, marginBottom: 14 }}>'You Must Be Smart'</div>
        <div style={{ fontFamily: FONT, fontSize: 28, color: C.dim, lineHeight: 1.45 }}>Ties score to fixed innate talent.</div>
      </GlassCard>
      <GlassCard x={1020} y={230} w={740} h={440} k={pop(t, 0.45)} accent={C.teal}>
        <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 22, color: C.teal, letterSpacing: 2, marginBottom: 10 }}>PROCESS PRAISE</div>
        <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 42, color: C.text, marginBottom: 14 }}>'You Worked Hard'</div>
        <div style={{ fontFamily: FONT, fontSize: 28, color: C.dim, lineHeight: 1.45 }}>Ties score to adjustable effort.</div>
      </GlassCard>
      <Tag x={960} y={840} text="One phrase flipped brain goals" bg={C.teal} k={pop(t, 0.75)} size={28} />
    </Drift>
  ),
  challenge_rejection: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M04_overthinking" t={t} x={310} y={690} size={700} at={0.1} />
      <Title x={1120} y={140} text="SAFE EASY VS TOUGH PUZZLES" color={C.coral} k={pop(t, 0.1)} />
      <S>
        <Ico name="EasyVsSteep" x={820} y={470} s={1.05} k={pop(t, 0.2)} t={t} />
        <HArrow x={1010} y={470} len={170} p={ramp(t, 0.45, 0.55)} color={C.coral} />
        <Ico name="Cross" x={1380} y={470} s={1.05} k={pop(t, 0.55)} t={t} />
      </S>
      <Tag x={1120} y={840} text="Smart-praised refused hard path" bg={C.coral} k={pop(t, 0.8)} size={28} />
    </Drift>
  ),
  effort_loves_hard: ({ t, d }) => (
    <Drift t={t} d={d}>
      <Title x={960} y={135} text="WHO CHOSE HARD CHALLENGE NEXT?" color={C.teal} k={pop(t, 0.1)} />
      <HBar x={260} y={300} w={1400} p={ramp(t, 0.35, 0.85) * 0.9} color={C.teal} label="Effort-Praised Students" val="90% YES" />
      <HBar x={260} y={480} w={1400} p={ramp(t, 0.6, 0.85) * 0.34} color={C.coral} label="Intelligence-Praised Kids" val="MAJORITY NO" />
      <Tag x={960} y={850} text="90% effort-praised craved challenge" bg={C.teal} k={pop(t, 0.85)} size={28} />
    </Drift>
  ),
  hard_trial_crash: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M05_panicked" t={t} x={310} y={690} size={700} at={0.1} />
      <Title x={1120} y={140} text="ONE TOUGH SET CRUSHED HOPE" color={C.coral} k={pop(t, 0.1)} />
      <S>
        <Ico name="GoldAPlus" x={820} y={470} s={1.05} k={pop(t, 0.2)} t={t} />
        <HArrow x={1010} y={470} len={170} p={ramp(t, 0.45, 0.55)} color={C.coral} />
        <Ico name="ImposterScale" x={1380} y={470} s={1.05} k={pop(t, 0.55)} t={t} />
      </S>
      <Tag x={1120} y={840} text="Struggle read as sudden stupidity" bg={C.coral} k={pop(t, 0.8)} size={28} />
    </Drift>
  ),
  final_easy_drop: ({ t, d }) => (
    <Drift t={t} d={d}>
      <Title x={960} y={135} text="FINAL EASY TEST RECOVERY SCORE" color={C.coral} k={pop(t, 0.1)} />
      <HBar x={260} y={300} w={1400} p={ramp(t, 0.35, 0.85) * 0.86} color={C.teal} label="Effort-Praised Improvement" val="CLIMBED UP" />
      <HBar x={260} y={480} w={1400} p={ramp(t, 0.6, 0.85) * 0.28} color={C.coral} label="Smart-Praised Post-Struggle" val="FELL BELOW R1" />
      <Tag x={960} y={850} text="Self-doubt erased easy ability" bg={C.coral} k={pop(t, 0.85)} size={28} />
    </Drift>
  ),
  lying_about_scores: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M03_shocked" t={t} x={310} y={690} size={700} at={0.1} />
      <Title x={1120} y={140} text="GUARDING THE FRAGILE BADGE" color={C.coral} k={pop(t, 0.1)} />
      <S>
        <Ico name="HiddenScorecard" x={820} y={470} s={1.05} k={pop(t, 0.2)} t={t} />
        <HArrow x={1010} y={470} len={170} p={ramp(t, 0.45, 0.55)} color={C.coral} />
        <Ico name="GoldAPlus" x={1380} y={470} s={1.05} k={pop(t, 0.55)} t={t} />
      </S>
      <Tag x={1120} y={840} text="~40% inflated anonymous scores" bg={C.coral} k={pop(t, 0.8)} size={28} />
    </Drift>
  ),
  effort_equals_dumb: ({ t, d }) => (
    <Drift t={t} d={d}>
      <Tag x={960} y={115} text="THE SECRET ADULT EQUATION" bg={C.amber} k={pop(t, 0.1)} size={28} />
      <GlassCard x={160} y={230} w={740} h={440} k={pop(t, 0.25)} accent={C.amber}>
        <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 22, color: C.amber, letterSpacing: 2, marginBottom: 10 }}>CHILDHOOD RULE</div>
        <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 42, color: C.text, marginBottom: 14 }}>Smart = Zero Sweat</div>
        <div style={{ fontFamily: FONT, fontSize: 28, color: C.dim, lineHeight: 1.45 }}>Aced without studying at school.</div>
      </GlassCard>
      <GlassCard x={1020} y={230} w={740} h={440} k={pop(t, 0.45)} accent={C.coral}>
        <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 22, color: C.coral, letterSpacing: 2, marginBottom: 10 }}>ADULT LIE</div>
        <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 42, color: C.text, marginBottom: 14 }}>Struggle = Imposter</div>
        <div style={{ fontFamily: FONT, fontSize: 28, color: C.dim, lineHeight: 1.45 }}>Normal difficulty feels disqualifying.</div>
      </GlassCard>
      <Tag x={960} y={840} text="Upgrade equation: Sweat builds wiring" bg={C.coral} k={pop(t, 0.75)} size={28} />
    </Drift>
  ),
  early_ease_curse: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M04_overthinking" t={t} x={310} y={690} size={700} at={0.1} />
      <Title x={1120} y={140} text="ZERO NOVICE TOLERANCE" color={C.coral} k={pop(t, 0.1)} />
      <S>
        <Ico name="EasyVsSteep" x={820} y={470} s={1.05} k={pop(t, 0.2)} t={t} />
        <HArrow x={1010} y={470} len={170} p={ramp(t, 0.45, 0.55)} color={C.coral} />
        <Ico name="ImposterScale" x={1380} y={470} s={1.05} k={pop(t, 0.55)} t={t} />
      </S>
      <Tag x={1120} y={840} text="Never practiced ugly Day One" bg={C.coral} k={pop(t, 0.8)} size={28} />
    </Drift>
  ),
  amygdala_draft_zero: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M15_sleepless" t={t} x={310} y={690} size={700} at={0.1} />
      <Title x={1120} y={140} text="BLANK PAGE = THREAT ALARM" color={C.coral} k={pop(t, 0.1)} />
      <S>
        <Ico name="BlankPageLock" x={820} y={470} s={1.05} k={pop(t, 0.2)} t={t} />
        <HArrow x={1010} y={470} len={170} p={ramp(t, 0.45, 0.55)} color={C.coral} />
        <Ico name="AmygdalaFlare" x={1380} y={470} s={1.05} k={pop(t, 0.55)} t={t} />
      </S>
      <Tag x={1120} y={840} text="Hands freeze before word one" bg={C.coral} k={pop(t, 0.8)} size={28} />
    </Drift>
  ),
  trait_vs_process: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M01_explaining" t={t} x={320} y={690} size={700} at={0.1} />
      <GlassCard x={640} y={140} w={1120} h={320} k={pop(t, 0.2)} accent={C.amber}>
        <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 22, color: C.amber, letterSpacing: 2, marginBottom: 10 }}>TRAIT BADGE VS PROCESS LEVER</div>
        <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 42, color: C.text, marginBottom: 12 }}>Permanent Labels Are Fragile</div>
        <div style={{ fontFamily: FONT, fontSize: 28, color: C.dim, lineHeight: 1.4 }}>When identity depends on looking effortless, any normal stumble feels humiliating.</div>
      </GlassCard>
      <S><Ico name="PraiseBubbles" x={1200} y={660} s={0.95} k={pop(t, 0.45)} t={t} /></S>
      <Tag x={1200} y={875} text="Fixed badges trigger defense" bg={C.amber} k={pop(t, 0.75)} size={28} />
    </Drift>
  ),
  fixed_growth_scans: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M02_pointing" t={t} x={310} y={690} size={700} at={0.1} />
      <Title x={1120} y={140} text="EEG BRAIN FEEDBACK SCANS" color={C.coral} k={pop(t, 0.1)} />
      <S>
        <Ico name="FlatDopamine" x={820} y={470} s={1.05} k={pop(t, 0.2)} t={t} />
        <HArrow x={1010} y={470} len={170} p={ramp(t, 0.45, 0.55)} color={C.coral} />
        <Ico name="GoldAPlus" x={1380} y={470} s={1.05} k={pop(t, 0.55)} t={t} />
      </S>
      <Tag x={1120} y={840} text="Trait minds mute mistake data" bg={C.coral} k={pop(t, 0.8)} size={28} />
    </Drift>
  ),
  silent_quitting_early: ({ t, d }) => (
    <Drift t={t} d={d}>
      <Title x={960} y={135} text="SELF-HANDICAPPING LOGIC" color={C.coral} k={pop(t, 0.1)} />
      <HBar x={260} y={300} w={1400} p={ramp(t, 0.35, 0.85) * 0.82} color={C.amber} label="Zero Attempt ('Could If Tried')" val="SAFER" />
      <HBar x={260} y={480} w={1400} p={ramp(t, 0.6, 0.85) * 0.25} color={C.coral} label="Full Effort + B- Grade" val="TOO RISKY" />
      <Tag x={960} y={850} text="'Didn't try' shields fragile ego" bg={C.coral} k={pop(t, 0.85)} size={28} />
    </Drift>
  ),
  avoiding_loved_craft: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M04_overthinking" t={t} x={320} y={690} size={700} at={0.1} />
      <GlassCard x={640} y={140} w={1120} h={320} k={pop(t, 0.2)} accent={C.coral}>
        <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 22, color: C.coral, letterSpacing: 2, marginBottom: 10 }}>PASSION PARALYSIS PARADOX</div>
        <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 42, color: C.text, marginBottom: 12 }}>Higher Love = Higher Freeze</div>
        <div style={{ fontFamily: FONT, fontSize: 28, color: C.dim, lineHeight: 1.4 }}>You scroll past casual errands easily—yet stall hardest on your deepest creative craft.</div>
      </GlassCard>
      <S><Ico name="CriticLoupe" x={1200} y={660} s={0.95} k={pop(t, 0.45)} t={t} /></S>
      <Tag x={1200} y={875} text="Caring more raises identity risk" bg={C.coral} k={pop(t, 0.75)} size={28} />
    </Drift>
  ),
  rehook_flat_anhedonia: ({ t, d }) => (
    <>
      <Hero n="H3_flat_spark_meter" t={t} d={d} from={1.0} to={1.08} />
      <div style={{ position: "absolute", inset: 0, background: "rgba(15,23,42,0.22)" }} />
      <Drift t={t} d={d}>
        <Tag x={960} y={105} text="RE-HOOK · DOPAMINE BLUNTING" bg={C.coral} k={pop(t, 0.15)} size={28} />
        <GlassCard x={110} y={200} w={690} h={340} k={pop(t, 0.3)} accent={C.coral}>
          <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 36, color: C.coral, marginBottom: 14 }}>WHY EVEN FUN FEELS FLAT</div>
          <div style={{ fontFamily: FONT, fontSize: 28, color: C.text, lineHeight: 1.4 }}>Beyond fear, why do books, hobbies, and big plans taste completely numb and gray?</div>
        </GlassCard>
        <Tag x={960} y={870} text="Anhedonia mechanism explained" bg={C.coral} k={pop(t, 0.55)} size={28} />
      </Drift>
    </>
  ),
  schultz_rpe_scan: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M01_explaining" t={t} x={310} y={690} size={700} at={0.1} />
      <Title x={1120} y={140} text="WOLFRAM SCHULTZ · CAMBRIDGE" color={C.amber} k={pop(t, 0.1)} />
      <S>
        <Ico name="FlatDopamine" x={820} y={470} s={1.05} k={pop(t, 0.2)} t={t} />
        <HArrow x={1010} y={470} len={170} p={ramp(t, 0.45, 0.55)} color={C.amber} />
        <Ico name="OneMmWin" x={1380} y={470} s={1.05} k={pop(t, 0.55)} t={t} />
      </S>
      <Tag x={1120} y={840} text="Dopamine fires on beat expectations" bg={C.amber} k={pop(t, 0.8)} size={28} />
    </Drift>
  ),
  high_bar_zero_joy: ({ t, d }) => (
    <Drift t={t} d={d}>
      <Title x={960} y={135} text="IMPOSSIBLE BAR BREAKS REWARD" color={C.coral} k={pop(t, 0.1)} />
      <HBar x={260} y={300} w={1400} p={ramp(t, 0.35, 0.85) * 0.95} color={C.coral} label="Day-1 Expectation Bar" val="MASTERPIECE" />
      <HBar x={260} y={480} w={1400} p={ramp(t, 0.6, 0.85) * 0.1} color={C.teal} label="Dopamine Fired At Reality" val="ZERO SPARK" />
      <Tag x={960} y={850} text="Unfair standards zero out joy" bg={C.coral} k={pop(t, 0.85)} size={28} />
    </Drift>
  ),
  chronic_anhedonia: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M15_sleepless" t={t} x={310} y={690} size={700} at={0.1} />
      <Title x={1120} y={140} text="CHRONIC GRAY FLATNESS" color={C.coral} k={pop(t, 0.1)} />
      <S>
        <Ico name="FlatDopamine" x={820} y={470} s={1.05} k={pop(t, 0.2)} t={t} />
        <HArrow x={1010} y={470} len={170} p={ramp(t, 0.45, 0.55)} color={C.coral} />
        <Ico name="CriticLoupe" x={1380} y={470} s={1.05} k={pop(t, 0.55)} t={t} />
      </S>
      <Tag x={1120} y={840} text="Perfectionism starves delight" bg={C.coral} k={pop(t, 0.8)} size={28} />
    </Drift>
  ),
  cheap_scroll_contrast: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M06_distracted" t={t} x={310} y={690} size={700} at={0.1} />
      <Title x={1120} y={140} text="2s SCROLL VS SLOW CRAFT" color={C.coral} k={pop(t, 0.1)} />
      <S>
        <Ico name="ScrollFeed" x={820} y={470} s={1.05} k={pop(t, 0.2)} t={t} />
        <HArrow x={1010} y={470} len={170} p={ramp(t, 0.45, 0.55)} color={C.amber} />
        <Ico name="EasyVsSteep" x={1380} y={470} s={1.05} k={pop(t, 0.55)} t={t} />
      </S>
      <Tag x={1120} y={840} text="Fake spikes make real work sting" bg={C.amber} k={pop(t, 0.8)} size={28} />
    </Drift>
  ),
  passive_critic_voice: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M04_overthinking" t={t} x={310} y={690} size={700} at={0.1} />
      <Title x={1120} y={140} text="CURIOUS KID → HARSH CRITIC" color={C.coral} k={pop(t, 0.1)} />
      <S>
        <Ico name="CriticLoupe" x={820} y={470} s={1.05} k={pop(t, 0.2)} t={t} />
        <HArrow x={1010} y={470} len={170} p={ramp(t, 0.45, 0.55)} color={C.coral} />
        <Ico name="DraftZeroPad" x={1380} y={470} s={1.05} k={pop(t, 0.55)} t={t} />
      </S>
      <Tag x={1120} y={840} text="Inner judge blocks playful reps" bg={C.coral} k={pop(t, 0.8)} size={28} />
    </Drift>
  ),
  amabile_progress: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M07_eureka" t={t} x={310} y={690} size={700} at={0.1} />
      <Title x={1120} y={140} text="TERESA AMABILE · HARVARD" color={C.teal} k={pop(t, 0.1)} />
      <S>
        <Ico name="OneMmWin" x={820} y={470} s={1.05} k={pop(t, 0.2)} t={t} />
        <HArrow x={1010} y={470} len={170} p={ramp(t, 0.45, 0.55)} color={C.teal} />
        <Ico name="RepGrid30" x={1380} y={470} s={1.05} k={pop(t, 0.55)} t={t} />
      </S>
      <Tag x={1120} y={840} text="12,000 diaries: Tiny wins drive joy" bg={C.teal} k={pop(t, 0.8)} size={28} />
    </Drift>
  ),
  hidden_micro_wins: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M04_overthinking" t={t} x={310} y={690} size={700} at={0.1} />
      <Title x={1120} y={140} text="BLIND TO SMALL STEPS" color={C.amber} k={pop(t, 0.1)} />
      <S>
        <Ico name="OneMmWin" x={820} y={470} s={1.05} k={pop(t, 0.2)} t={t} />
        <HArrow x={1010} y={470} len={170} p={ramp(t, 0.45, 0.55)} color={C.coral} />
        <Ico name="CriticLoupe" x={1380} y={470} s={1.05} k={pop(t, 0.55)} t={t} />
      </S>
      <Tag x={1120} y={840} text="Demanding leaps starves reward" bg={C.coral} k={pop(t, 0.8)} size={28} />
    </Drift>
  ),
  comparison_spotlight: ({ t, d }) => (
    <Drift t={t} d={d}>
      <Tag x={960} y={115} text="UNFAIR COMPARISON LENS" bg={C.amber} k={pop(t, 0.1)} size={28} />
      <GlassCard x={160} y={230} w={740} h={440} k={pop(t, 0.25)} accent={C.coral}>
        <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 22, color: C.coral, letterSpacing: 2, marginBottom: 10 }}>YOUR DAY ONE</div>
        <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 42, color: C.text, marginBottom: 14 }}>Ugly Rough Draft</div>
        <div style={{ fontFamily: FONT, fontSize: 28, color: C.dim, lineHeight: 1.45 }}>Behind-the-scenes first messy hours.</div>
      </GlassCard>
      <GlassCard x={1020} y={230} w={740} h={440} k={pop(t, 0.45)} accent={C.amber}>
        <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 22, color: C.amber, letterSpacing: 2, marginBottom: 10 }}>THEIR YEAR TEN</div>
        <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 42, color: C.text, marginBottom: 14 }}>Polished Highlight</div>
        <div style={{ fontFamily: FONT, fontSize: 28, color: C.dim, lineHeight: 1.45 }}>Only final edited triumphs shown.</div>
      </GlassCard>
      <Tag x={960} y={840} text="Compare Day 1 vs Day 1 only" bg={C.amber} k={pop(t, 0.75)} size={28} />
    </Drift>
  ),
  identity_armor_heavy: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M15_sleepless" t={t} x={310} y={690} size={700} at={0.1} />
      <Title x={1120} y={140} text="HEAVY GENIUS ARMOR" color={C.coral} k={pop(t, 0.1)} />
      <S>
        <Ico name="ArmorShed" x={820} y={470} s={1.05} k={pop(t, 0.2)} t={t} />
        <HArrow x={1010} y={470} len={170} p={ramp(t, 0.45, 0.55)} color={C.coral} />
        <Ico name="GoldAPlus" x={1380} y={470} s={1.05} k={pop(t, 0.55)} t={t} />
      </S>
      <Tag x={1120} y={840} text="Perfection armor drains energy" bg={C.coral} k={pop(t, 0.8)} size={28} />
    </Drift>
  ),
  novelty_mismatch_work: ({ t, d }) => (
    <Drift t={t} d={d}>
      <Tag x={960} y={115} text="SCHOOL WORKSHEETS VS REALITY" bg={C.amber} k={pop(t, 0.1)} size={28} />
      <GlassCard x={160} y={230} w={740} h={440} k={pop(t, 0.25)} accent={C.amber}>
        <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 22, color: C.amber, letterSpacing: 2, marginBottom: 10 }}>TIDY SCHOOL EXAM</div>
        <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 42, color: C.text, marginBottom: 14 }}>Instant Gold Star</div>
        <div style={{ fontFamily: FONT, fontSize: 28, color: C.dim, lineHeight: 1.45 }}>Answers graded clearly within 24h.</div>
      </GlassCard>
      <GlassCard x={1020} y={230} w={740} h={440} k={pop(t, 0.45)} accent={C.teal}>
        <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 22, color: C.teal, letterSpacing: 2, marginBottom: 10 }}>REAL MASTERY</div>
        <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 42, color: C.text, marginBottom: 14 }}>6-Month Fuzzy Climb</div>
        <div style={{ fontFamily: FONT, fontSize: 28, color: C.dim, lineHeight: 1.45 }}>Long silent stretches before payoff.</div>
      </GlassCard>
      <Tag x={960} y={840} text="Real craft lacks instant stars" bg={C.teal} k={pop(t, 0.75)} size={28} />
    </Drift>
  ),
  joyless_scroll_dodge: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M06_distracted" t={t} x={310} y={690} size={700} at={0.1} />
      <Title x={1120} y={140} text="SCROLLING PROTECTS EGO" color={C.coral} k={pop(t, 0.1)} />
      <S>
        <Ico name="ScrollFeed" x={820} y={470} s={1.05} k={pop(t, 0.2)} t={t} />
        <HArrow x={1010} y={470} len={170} p={ramp(t, 0.45, 0.55)} color={C.coral} />
        <Ico name="HiddenScorecard" x={1380} y={470} s={1.05} k={pop(t, 0.55)} t={t} />
      </S>
      <Tag x={1120} y={840} text="Scrolling dodges messy verdict" bg={C.coral} k={pop(t, 0.8)} size={28} />
    </Drift>
  ),
  boredom_masks_fear: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M02_pointing" t={t} x={320} y={690} size={700} at={0.1} />
      <GlassCard x={640} y={140} w={1120} h={320} k={pop(t, 0.2)} accent={C.amber}>
        <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 22, color: C.amber, letterSpacing: 2, marginBottom: 10 }}>BOREDOM OFTEN DISGUISES FEAR</div>
        <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 42, color: C.text, marginBottom: 12 }}>'Not In The Mood' = Shield</div>
        <div style={{ fontFamily: FONT, fontSize: 28, color: C.dim, lineHeight: 1.4 }}>What feels like sudden boredom right before starting often masks fear of an ugly draft.</div>
      </GlassCard>
      <S><Ico name="ArmorShed" x={1200} y={660} s={0.95} k={pop(t, 0.45)} t={t} /></S>
      <Tag x={1200} y={875} text="Name hidden perfectionist fear" bg={C.amber} k={pop(t, 0.75)} size={28} />
    </Drift>
  ),
  need_safe_play: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M10_victorious" t={t} x={320} y={690} size={700} at={0.1} />
      <GlassCard x={640} y={140} w={1120} h={320} k={pop(t, 0.2)} accent={C.teal}>
        <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 22, color: C.teal, letterSpacing: 2, marginBottom: 10 }}>NEED SAFE CLUMSINESS</div>
        <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 42, color: C.text, marginBottom: 12 }}>Permission To Look Silly</div>
        <div style={{ fontFamily: FONT, fontSize: 28, color: C.dim, lineHeight: 1.4 }}>Excitement restarts the moment experiments stop grading your permanent worth.</div>
      </GlassCard>
      <S><Ico name="DraftZeroPad" x={1200} y={660} s={0.95} k={pop(t, 0.45)} t={t} /></S>
      <Tag x={1200} y={875} text="Safe messy reps reignite spark" bg={C.teal} k={pop(t, 0.75)} size={28} />
    </Drift>
  ),
  rehook_restart_joy: ({ t, d }) => (
    <>
      <Hero n="H4_draft_zero_desk" t={t} d={d} from={1.0} to={1.08} />
      <div style={{ position: "absolute", inset: 0, background: "rgba(15,23,42,0.22)" }} />
      <Drift t={t} d={d}>
        <Tag x={960} y={105} text="LATE RE-HOOK · 4 UNFREEZE HABITS" bg={C.teal} k={pop(t, 0.15)} size={28} />
        <GlassCard x={110} y={200} w={690} h={340} k={pop(t, 0.3)} accent={C.teal}>
          <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 36, color: C.teal, marginBottom: 14 }}>ENJOY BEING A BEGINNER AGAIN</div>
          <div style={{ fontFamily: FONT, fontSize: 28, color: C.text, lineHeight: 1.4 }}>Four simple practical habits untangle identity fear and restart daily dopamine joy.</div>
        </GlassCard>
        <Tag x={960} y={870} text="4 unfreeze mindset habits" bg={C.teal} k={pop(t, 0.55)} size={28} />
      </Drift>
    </>
  ),
  habit1_draft_zero: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M07_eureka" t={t} x={310} y={690} size={700} at={0.1} />
      <Title x={1120} y={140} text="HABIT 1 · UGLY DRAFT ZERO" color={C.teal} k={pop(t, 0.1)} />
      <S>
        <Ico name="DraftZeroPad" x={820} y={470} s={1.05} k={pop(t, 0.2)} t={t} />
        <HArrow x={1010} y={470} len={170} p={ramp(t, 0.45, 0.55)} color={C.teal} />
        <Ico name="BlankPageLock" x={1380} y={470} s={1.05} k={pop(t, 0.55)} t={t} />
      </S>
      <Tag x={1120} y={840} text="Aim for 50% terrible first 20m" bg={C.teal} k={pop(t, 0.8)} size={28} />
    </Drift>
  ),
  neff_compassion: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M10_victorious" t={t} x={320} y={690} size={700} at={0.1} />
      <GlassCard x={640} y={140} w={1120} h={320} k={pop(t, 0.2)} accent={C.teal}>
        <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 22, color: C.teal, letterSpacing: 2, marginBottom: 10 }}>KRISTIN NEFF · UT AUSTIN</div>
        <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 42, color: C.text, marginBottom: 12 }}>Curiosity Beats Self-Attack</div>
        <div style={{ fontFamily: FONT, fontSize: 28, color: C.dim, lineHeight: 1.4 }}>Warm matter-of-fact curiosity after errors sustains effort higher than self-shame.</div>
      </GlassCard>
      <S><Ico name="DraftZeroPad" x={1200} y={660} s={0.95} k={pop(t, 0.45)} t={t} /></S>
      <Tag x={1200} y={875} text="Gentle tone keeps action alive" bg={C.teal} k={pop(t, 0.75)} size={28} />
    </Drift>
  ),
  habit2_rep_counter: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M10_victorious" t={t} x={310} y={690} size={700} at={0.1} />
      <Title x={1120} y={140} text="HABIT 2 · SCORE REPS ONLY" color={C.amber} k={pop(t, 0.1)} />
      <S>
        <Ico name="RepGrid30" x={820} y={470} s={1.05} k={pop(t, 0.2)} t={t} />
        <HArrow x={1010} y={470} len={170} p={ramp(t, 0.45, 0.55)} color={C.amber} />
        <Ico name="NinetyDial" x={1380} y={470} s={1.05} k={pop(t, 0.55)} t={t} />
      </S>
      <Tag x={1120} y={840} text="Tick 30-day grid by effort minutes" bg={C.amber} k={pop(t, 0.8)} size={28} />
    </Drift>
  ),
  dweck_process_loop: ({ t, d }) => (
    <Drift t={t} d={d}>
      <Title x={960} y={135} text="SCORING EFFORT VS SMART BADGE" color={C.teal} k={pop(t, 0.1)} />
      <HBar x={260} y={300} w={1400} p={ramp(t, 0.35, 0.85) * 0.9} color={C.teal} label="Fearless Attempt Rate" val="HIGH" />
      <HBar x={260} y={480} w={1400} p={ramp(t, 0.6, 0.85) * 0.16} color={C.coral} label="Draft Paralysis Freeze" val="MELTS" />
      <Tag x={960} y={850} text="Rep counting mirrors Dweck effort fix" bg={C.teal} k={pop(t, 0.85)} size={28} />
    </Drift>
  ),
  habit3_micro_win_log: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M10_victorious" t={t} x={310} y={690} size={700} at={0.1} />
      <Title x={1120} y={140} text="HABIT 3 · 4 PM MICRO-WIN" color={C.amber} k={pop(t, 0.1)} />
      <S>
        <Ico name="OneMmWin" x={820} y={470} s={1.05} k={pop(t, 0.2)} t={t} />
        <HArrow x={1010} y={470} len={170} p={ramp(t, 0.45, 0.55)} color={C.teal} />
        <Ico name="SparkBulb" x={1380} y={470} s={1.05} k={pop(t, 0.55)} t={t} />
      </S>
      <Tag x={1120} y={840} text="Log 1 untangled knot daily" bg={C.teal} k={pop(t, 0.8)} size={28} />
    </Drift>
  ),
  rebuild_rpe_curve: ({ t, d }) => (
    <Drift t={t} d={d}>
      <Title x={960} y={135} text="LOWERING DAY-1 EXPECTATION" color={C.teal} k={pop(t, 0.1)} />
      <HBar x={260} y={300} w={1400} p={ramp(t, 0.35, 0.85) * 0.88} color={C.teal} label="1mm Step Reward Spike" val="FIRES AGAIN" />
      <HBar x={260} y={480} w={1400} p={ramp(t, 0.6, 0.85) * 0.18} color={C.coral} label="All-Or-Nothing Paralysis" val="DROPPED" />
      <Tag x={960} y={850} text="Tiny real progress fires RPE spark" bg={C.teal} k={pop(t, 0.85)} size={28} />
    </Drift>
  ),
  habit4_unwatched_craft: ({ t, d }) => (
    <>
      <Hero n="H5_unwatched_play_glow" t={t} d={d} from={1.0} to={1.08} />
      <div style={{ position: "absolute", inset: 0, background: "rgba(15,23,42,0.22)" }} />
      <Drift t={t} d={d}>
        <Tag x={960} y={105} text="HABIT 4 · ZERO-AUDIENCE PLAY" bg={C.amber} k={pop(t, 0.15)} size={28} />
        <GlassCard x={110} y={200} w={690} h={340} k={pop(t, 0.3)} accent={C.amber}>
          <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 36, color: C.amber, marginBottom: 14 }}>ONE CRAFT NOBODY GRADES</div>
          <div style={{ fontFamily: FONT, fontSize: 28, color: C.text, lineHeight: 1.4 }}>Pick chess, pottery, or sketching strictly with zero followers, bosses, or metrics.</div>
        </GlassCard>
        <Tag x={960} y={870} text="Private play heals career shame" bg={C.amber} k={pop(t, 0.55)} size={28} />
      </Drift>
    </>
  ),
  beginner_mind_heal: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M07_eureka" t={t} x={310} y={690} size={700} at={0.1} />
      <Title x={1120} y={140} text="PRIVATE PLAY HEALS WORK" color={C.teal} k={pop(t, 0.1)} />
      <S>
        <Ico name="PrivateClay" x={820} y={470} s={1.05} k={pop(t, 0.2)} t={t} />
        <HArrow x={1010} y={470} len={170} p={ramp(t, 0.45, 0.55)} color={C.teal} />
        <Ico name="ArmorShed" x={1380} y={470} s={1.05} k={pop(t, 0.55)} t={t} />
      </S>
      <Tag x={1120} y={840} text="Safe mistakes dissolve old shame" bg={C.teal} k={pop(t, 0.8)} size={28} />
    </Drift>
  ),
  celebrate_stumble: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M07_eureka" t={t} x={320} y={690} size={700} at={0.1} />
      <GlassCard x={640} y={140} w={1120} h={320} k={pop(t, 0.2)} accent={C.amber}>
        <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 22, color: C.amber, letterSpacing: 2, marginBottom: 10 }}>CONFUSION = MYELIN TRIGGER</div>
        <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 42, color: C.text, marginBottom: 12 }}>Smile When Stumbling</div>
        <div style={{ fontFamily: FONT, fontSize: 28, color: C.dim, lineHeight: 1.4 }}>'Good—my brain only wraps thicker myelin onto circuits struggling just a little.'</div>
      </GlassCard>
      <S><Ico name="SparkBulb" x={1200} y={660} s={0.95} k={pop(t, 0.45)} t={t} /></S>
      <Tag x={1200} y={875} text="Friction signals real growth" bg={C.amber} k={pop(t, 0.75)} size={28} />
    </Drift>
  ),
  timer_ugly_twenty: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M07_eureka" t={t} x={310} y={690} size={700} at={0.1} />
      <Title x={1120} y={140} text="20-MIN KITCHEN TIMER STOP" color={C.amber} k={pop(t, 0.1)} />
      <S>
        <Ico name="Clock" x={820} y={470} s={1.05} k={pop(t, 0.2)} t={t} />
        <HArrow x={1010} y={470} len={170} p={ramp(t, 0.45, 0.55)} color={C.teal} />
        <Ico name="DraftZeroPad" x={1380} y={470} s={1.05} k={pop(t, 0.55)} t={t} />
      </S>
      <Tag x={1120} y={840} text="Stop on bell · Build zero-fear trust" bg={C.teal} k={pop(t, 0.8)} size={28} />
    </Drift>
  ),
  bad_sketchbook_rule: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M07_eureka" t={t} x={310} y={690} size={700} at={0.1} />
      <Title x={1120} y={140} text="UGLY EXPERIMENTS PAD" color={C.teal} k={pop(t, 0.1)} />
      <S>
        <Ico name="DraftZeroPad" x={820} y={470} s={1.05} k={pop(t, 0.2)} t={t} />
        <HArrow x={1010} y={470} len={170} p={ramp(t, 0.45, 0.55)} color={C.teal} />
        <Ico name="Check" x={1380} y={470} s={1.05} k={pop(t, 0.55)} t={t} />
      </S>
      <Tag x={1120} y={840} text="One cheap pad strictly for rough errors" bg={C.teal} k={pop(t, 0.8)} size={28} />
    </Drift>
  ),
  share_process_early: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M10_victorious" t={t} x={310} y={690} size={700} at={0.1} />
      <Title x={1120} y={140} text="BREAK PERFECTION SECRECY" color={C.teal} k={pop(t, 0.1)} />
      <S>
        <Ico name="DraftZeroPad" x={820} y={470} s={1.05} k={pop(t, 0.2)} t={t} />
        <HArrow x={1010} y={470} len={170} p={ramp(t, 0.45, 0.55)} color={C.teal} />
        <Ico name="GratitudeBadge" x={1380} y={470} s={1.05} k={pop(t, 0.55)} t={t} />
      </S>
      <Tag x={1120} y={840} text="Share ugly step with 1 ally" bg={C.teal} k={pop(t, 0.8)} size={28} />
    </Drift>
  ),
  compassion_bounce: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M10_victorious" t={t} x={310} y={690} size={700} at={0.1} />
      <Title x={1120} y={140} text="HEAVIER COGNITIVE WEIGHTS" color={C.teal} k={pop(t, 0.1)} />
      <S>
        <Ico name="Dumbbell" x={820} y={470} s={1.05} k={pop(t, 0.2)} t={t} />
        <HArrow x={1010} y={470} len={170} p={ramp(t, 0.45, 0.55)} color={C.teal} />
        <Ico name="SparkBulb" x={1380} y={470} s={1.05} k={pop(t, 0.55)} t={t} />
      </S>
      <Tag x={1120} y={840} text="Slow speed ≠ Broken brain" bg={C.teal} k={pop(t, 0.8)} size={28} />
    </Drift>
  ),
  two_week_unfreeze: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M10_victorious" t={t} x={310} y={690} size={700} at={0.1} />
      <Title x={1120} y={140} text="DROP THE HEAVY ARMOR" color={C.teal} k={pop(t, 0.1)} />
      <S>
        <Ico name="ArmorShed" x={820} y={470} s={1.05} k={pop(t, 0.2)} t={t} />
        <HArrow x={1010} y={470} len={170} p={ramp(t, 0.45, 0.55)} color={C.teal} />
        <Ico name="Check" x={1380} y={470} s={1.05} k={pop(t, 0.55)} t={t} />
      </S>
      <Tag x={1120} y={840} text="Desks feel lighter within 14 days" bg={C.teal} k={pop(t, 0.8)} size={28} />
    </Drift>
  ),
  spark_returns: ({ t, d }) => (
    <Drift t={t} d={d}>
      <Title x={960} y={135} text="2 WEEKS OF PROCESS REPS" color={C.teal} k={pop(t, 0.1)} />
      <HBar x={260} y={300} w={1400} p={ramp(t, 0.35, 0.85) * 0.88} color={C.teal} label="Creative Excitement Returned" val="88%" />
      <HBar x={260} y={480} w={1400} p={ramp(t, 0.6, 0.85) * 0.16} color={C.coral} label="Blank-Page Dread" val="FADED" />
      <Tag x={960} y={850} text="Joy comes back via honest play" bg={C.teal} k={pop(t, 0.85)} size={28} />
    </Drift>
  ),
  growth_joy_unlock: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M10_victorious" t={t} x={320} y={690} size={700} at={0.1} />
      <GlassCard x={640} y={140} w={1120} h={320} k={pop(t, 0.2)} accent={C.teal}>
        <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 22, color: C.teal, letterSpacing: 2, marginBottom: 10 }}>CREATIVE HUNGER RETURNS</div>
        <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 42, color: C.text, marginBottom: 12 }}>Mistakes Become Raw Fuel</div>
        <div style={{ fontFamily: FONT, fontSize: 28, color: C.dim, lineHeight: 1.4 }}>Once stumbles stop feeling like permanent personal verdicts, curiosity quietly surges back.</div>
      </GlassCard>
      <S><Ico name="SparkBulb" x={1200} y={660} s={0.95} k={pop(t, 0.45)} t={t} /></S>
      <Tag x={1200} y={875} text="Mistakes turn into pure fuel" bg={C.teal} k={pop(t, 0.75)} size={28} />
    </Drift>
  ),
  page_blank_still_blurry: ({ t, d }) => (
    <>
      <Hero n="H6_blurry_book_ep15" t={t} d={d} from={1.0} to={1.08} />
      <div style={{ position: "absolute", inset: 0, background: "rgba(15,23,42,0.22)" }} />
      <Drift t={t} d={d}>
        <Tag x={960} y={105} text="WAIT · ONE FINAL OBSTACLE" bg={C.coral} k={pop(t, 0.15)} size={28} />
        <GlassCard x={110} y={200} w={690} h={340} k={pop(t, 0.3)} accent={C.coral}>
          <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 36, color: C.coral, marginBottom: 14 }}>WHY WON'T WORDS STICK?</div>
          <div style={{ fontFamily: FONT, fontSize: 28, color: C.text, lineHeight: 1.4 }}>Once curiosity returns, why do dense books still feel like reading hazy cement?</div>
        </GlassCard>
        <Tag x={960} y={870} text="Scroll feeds damaged deep recall" bg={C.coral} k={pop(t, 0.55)} size={28} />
      </Drift>
    </>
  ),
  reread_four_times: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M03_shocked" t={t} x={310} y={690} size={700} at={0.1} />
      <Title x={1120} y={140} text="READ 4× · RETAINED 0%" color={C.coral} k={pop(t, 0.1)} />
      <S>
        <Ico name="BlurryTextPage" x={820} y={470} s={1.05} k={pop(t, 0.2)} t={t} />
        <HArrow x={1010} y={470} len={170} p={ramp(t, 0.45, 0.55)} color={C.coral} />
        <Ico name="Cross" x={1380} y={470} s={1.05} k={pop(t, 0.55)} t={t} />
      </S>
      <Tag x={1120} y={840} text="Eyes scan words · Brain keeps zero" bg={C.coral} k={pop(t, 0.8)} size={28} />
    </Drift>
  ),
  digital_dementia_teaser: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M04_overthinking" t={t} x={310} y={690} size={700} at={0.1} />
      <Title x={1120} y={140} text="SHORT FEEDS OVERWROTE READING" color={C.coral} k={pop(t, 0.1)} />
      <S>
        <Ico name="ScrollFeed" x={820} y={470} s={1.05} k={pop(t, 0.2)} t={t} />
        <HArrow x={1010} y={470} len={170} p={ramp(t, 0.45, 0.55)} color={C.coral} />
        <Ico name="BlurryTextPage" x={1380} y={470} s={1.05} k={pop(t, 0.55)} t={t} />
      </S>
      <Tag x={1120} y={840} text="Can 8 minutes rebuild recall?" bg={C.coral} k={pop(t, 0.8)} size={28} />
    </Drift>
  ),
  bridge_ep15: ({ t, d }) => (
    <>
      <Hero n="H6_blurry_book_ep15" t={t} d={d} from={1.0} to={1.08} />
      <div style={{ position: "absolute", inset: 0, background: "rgba(15,23,42,0.22)" }} />
      <Drift t={t} d={d}>
        <Tag x={960} y={105} text="NEXT FINALE · EPISODE 15" bg={C.amber} k={pop(t, 0.15)} size={28} />
        <GlassCard x={110} y={200} w={690} h={340} k={pop(t, 0.3)} accent={C.amber}>
          <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 36, color: C.amber, marginBottom: 14 }}>FIX SCROLL-BROKEN MEMORY</div>
          <div style={{ fontFamily: FONT, fontSize: 28, color: C.text, lineHeight: 1.4 }}>171,000-reader study + the 2-Minute Rewire Protocol to remember effortlessly.</div>
        </GlassCard>
        <Tag x={960} y={870} text="Watch EP15 Finale →" bg={C.amber} k={pop(t, 0.55)} size={28} />
      </Drift>
    </>
  ),
};
