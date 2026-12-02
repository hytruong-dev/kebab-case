// Episode 02 "How Cheap Dopamine Hijacks Your Brain" — 64 shots, one per narration beat
// (10+ min episode, continuous flow without PART cards [TASTE-38], modular [BRIDGE_TRANSITION] + [SINGLE_OUTRO]).
// All objects/characters are Gemini illustrations from iconsImg.tsx (TASTE-35); motion uses Drift + Kick + timed reveals (LESSON-40).
import React from "react";
import { interpolate } from "remotion";
import { Arrow, BottomMascot, C, Count, FONT, GlassCard, Glow, Hero, Meter, Pic, S, Stage, Tag, Title, lerp, pop, ramp, useHas } from "../kit";
import {
  AlarmButton, BatteryFull, BatteryLow, Bell, Book, Brain, Calendar, Ceo, Check, Clock, CoffeeCup, CoinFlip, Cookie, Cross,
  DecoyEgg, Donut, Door, Flame, Flask, Gremlin, Head, Heart, IceTub, Laptop, Lock, MemoryCubes,
  NotebookWindow, Papers, Pebble, Person, Phone, PlayCard, Receptor, RunningShoe, Scale, Scanner, ScrollFeed, SlotMachine,
  Thermostat, Weight,
} from "../iconsImg";
import type { ShotProps } from "../kit";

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

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

const M: React.FC<{ n: string; t: number; x?: number; y?: number; size?: number; at?: number; flip?: boolean }> = ({
  n, t, x = 400, y = 640, size = 780, at = 0, flip,
}) => {
  const safeN = n === "M08_burnout" ? "M15_sleepless" : n === "M11_polishing" ? "M06_distracted" : n;
  if (safeN !== "M12_running" && safeN !== "M13_relaxing" && safeN !== "M14_stressed_papers" && y >= 560 && size >= 520) {
    return <BottomMascot n={safeN} x={x} size={size} t={t} at={at} flip={flip} />;
  }
  return <Pic n={safeN} cx={x} cy={y} size={size} k={pop(t, at, 0.45)} t={t} float={6} flip={flip} />;
};

const Sub: React.FC<{ x: number; y: number; text: string; k: number; color?: string; size?: number; w?: number }> = ({
  x, y, text, k, color = C.dim, size = 34, w,
}) =>
  k <= 0.01 ? null : (
    <div style={{
      position: "absolute", left: x, top: y, width: w, transform: `translate(-50%, -50%) translateY(${(1 - k) * 18}px)`,
      opacity: k, fontFamily: FONT, fontWeight: 700, fontSize: size, color, textAlign: "center", lineHeight: 1.25,
    }}>
      {text}
    </div>
  );

/** Slow camera drift over the beat so no long beat ever trips the frozen-frame gate (LESSON-40). */
const Drift: React.FC<{ t: number; d: number; children: React.ReactNode; amt?: number }> = ({ t, d, children, amt = 0.07 }) => {
  const p = Math.min(1, t / Math.max(1, d));
  return (
    <div style={{
      position: "absolute", inset: 0,
      transform: `scale(${1 + amt * p}) translate(${Math.sin(t * 0.4) * 14}px, ${Math.cos(t * 0.35) * 8}px)`,
      transformOrigin: "50% 45%",
    }}>
      {children}
    </div>
  );
};

/** Late-beat kinetic pills safely above the bottom caption pill (`left` shifts right when mascot stands at left). */
const Kick: React.FC<{ t: number; d: number; a: string; b?: string; y?: number; right?: boolean }> = ({ t, d, a, b, y = 835, right }) => (
  <>
    <Tag x={b ? (right ? 1020 : 720) : (right ? 1280 : 960)} y={y} text={a} bg={C.amber} k={pop(t, d * 0.55) * (0.94 + 0.06 * Math.sin(t * 4))} size={28} />
    {b && <Tag x={right ? 1480 : 1250} y={y} text={b} bg={C.teal} k={pop(t, d * 0.8) * (0.94 + 0.06 * Math.sin(t * 4 + 1))} size={28} />}
  </>
);

const HeroOr: React.FC<{ n: string; t: number; d?: number; dim?: number; children?: React.ReactNode; fallback: React.ReactNode }> = ({
  n, t, d = 8, dim = 0, children, fallback,
}) => {
  const has = useHas();
  if (!has.has(n)) return <>{fallback}</>;
  return (
    <>
      <Hero n={n} t={t} d={d} from={1.0} to={1.09} />
      {dim > 0 && <div style={{ position: "absolute", inset: 0, background: `rgba(15,23,42,${dim})` }} />}
      {children}
    </>
  );
};

/* ================= c1 · The 5-Minute Scroll Trap ================= */

export const hook_scroll: React.FC<ShotProps> = ({ t, d }) => (
  <HeroOr n="H1_scroll_trap" t={t} d={d} fallback={<Stage mood="alert" t={t} d={d}><M n="M06_distracted" t={t} x={460} /><S><Phone x={1280} y={480} s={1.4} k={pop(t, 0.4)} glow={1} /></S></Stage>}>
    <div style={{ position: "absolute", inset: 0, background: "linear-gradient(100deg, rgba(7,11,24,0.78) 0%, rgba(7,11,24,0.18) 52%, rgba(7,11,24,0.45) 100%)" }} />
    <Tag x={300} y={135} text="THE 5-MINUTE LIE" bg={C.amber} k={pop(t, 0.5)} size={36} />
    <Title x={120} y={255} text="“JUST 5 MIN.”" color={C.text} size={88} align="left" k={pop(t, 1.3)} />
    <div style={{ position: "absolute", left: 120, top: 325, width: 470 * ramp(t, 1.6, 0.5), height: 6, background: `linear-gradient(90deg, ${C.amber}, ${C.coral})`, borderRadius: 4 }} />
    <Sub x={345} y={385} text="Before starting real work..." k={pop(t, 2.8)} color="#CBD5E1" size={30} />
  </HeroOr>
);

export const hook_vanish: React.FC<ShotProps> = ({ t, d }) => {
  const mins = Math.round(interpolate(t, [0.3, Math.max(4, d * 0.72)], [5, 90], clamp));
  const clips = Math.round(interpolate(t, [1.2, Math.max(4.5, d * 0.8)], [1, 40], clamp));
  return (
    <Drift t={t} d={d}>
      <Glow cx={430} cy={620} r={360} color={C.coral} op={0.22 + 0.08 * Math.sin(t * 4)} />
      <M n="M15_sleepless" t={t} x={420} />
      <GlassCard x={840} y={150} w={920} h={220} k={pop(t, 0.3)} accent={C.coral}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div>
            <div style={{ fontSize: 22, fontWeight: 800, color: C.dim, letterSpacing: 1.5 }}>TIME LOST IN THE FEED</div>
            <div style={{ fontSize: 42, fontWeight: 900, color: C.text, marginTop: 8 }}>{clips} random clips watched</div>
          </div>
          <div style={{ fontSize: 82, fontWeight: 900, color: C.coral }}>{mins} MIN</div>
        </div>
      </GlassCard>
      <S>
        <ScrollFeed x={1020} y={590} s={0.9} k={pop(t, 1.8)} />
        <PlayCard x={1350} y={520} s={0.85} k={pop(t, 2.8)} rot={-7 + Math.sin(t * 2) * 3} />
        <Clock x={1650} y={580} s={0.95} k={pop(t, 3.8)} m={t * 45} h={1 + t * 0.3} red />
      </S>
      <Kick t={t} d={d} a="90 minutes vanished" b="More exhausted than before" />
    </Drift>
  );
};

export const hook_pain: React.FC<ShotProps> = ({ t, d }) => (
  <Drift t={t} d={d}>
    <Glow cx={1260} cy={470} r={420} color={C.coral} op={0.2 + 0.08 * Math.sin(t * 5)} />
    <M n="M05_panicked" t={t} x={400} />
    <S>
      <Laptop x={1150} y={450} s={1.15} k={pop(t, 0.4)} t={t} />
      <Book x={1560} y={470} s={1.1} k={pop(t, 1.6)} />
    </S>
    <Meter x={900} y={670} w={760} p={ramp(t, 1.5, 3.0)} color={C.coral} label="MENTAL FRICTION SPIKE" h={34} />
    <Tag x={1280} y={190} text="30 SECONDS TO QUIT" bg={C.coral} color={C.text} k={pop(t, 4.0)} size={38} />
    <Kick t={t} d={d} a="Chest tightens" b="Urge to escape" right />
  </Drift>
);

export const hook_broken: React.FC<ShotProps> = ({ t, d }) => (
  <Drift t={t} d={d}>
    <Title x={960} y={120} text="IS YOUR FOCUS BROKEN?" size={68} color={C.text} k={pop(t, 0.2)} />
    <GlassCard x={140} y={240} w={760} h={460} k={pop(t, 0.8)} accent={C.coral}>
      <div style={{ fontSize: 32, fontWeight: 900, color: C.coral }}>2 PAGES OF A BOOK</div>
      <div style={{ fontSize: 26, color: C.dim, marginTop: 8 }}>Feels impossible after 90 seconds</div>
    </GlassCard>
    <GlassCard x={1020} y={240} w={760} h={460} k={pop(t, 2.8)} accent={C.teal}>
      <div style={{ fontSize: 32, fontWeight: 900, color: C.teal }}>6-HOUR BINGE SERIES</div>
      <div style={{ fontSize: 26, color: C.dim, marginTop: 8 }}>Effortless attention without blinking</div>
    </GlassCard>
    <S>
      <Book x={520} y={530} s={0.95} k={pop(t, 1.2)} />
      <PlayCard x={1400} y={530} s={1.1} k={pop(t, 3.2)} />
      <Cross x={740} y={320} s={1.1} k={pop(t, 2.0)} />
      <Check x={1620} y={320} s={1.1} k={pop(t, 4.0)} />
    </S>
    <Kick t={t} d={d} a="Focus isn't broken" b="It's misdirected" />
  </Drift>
);

export const hook_thermostat: React.FC<ShotProps> = ({ t, d }) => (
  <Drift t={t} d={d}>
    <M n="M02_pointing" t={t} x={390} />
    <Title x={1280} y={150} text="REWARD THERMOSTAT" size={64} color={C.amber} k={pop(t, 0.3)} />
    <S>
      <Thermostat x={1100} y={470} s={1.4} k={pop(t, 0.6)} heat={ramp(t, 1.4, 3.5)} />
      <Flask x={1560} y={480} s={1.2} k={pop(t, 1.8)} t={t} />
    </S>
    <Meter x={900} y={710} w={760} p={lerp(0.28, 0.94, ramp(t, 1.8, 3.5))} color={C.coral} label="ARTIFICIAL THRESHOLD PUSHED UP" h={32} />
    <Kick t={t} d={d} a="Willpower intact" b="Baseline shifted high" right />
  </Drift>
);

export const hook_cost: React.FC<ShotProps> = ({ t, d }) => (
  <Drift t={t} d={d}>
    <HBar x={880} y={320} w={740} p={ramp(t, 0.6, 1.5)} color={C.coral} label="Short-form digital novelty" val="EXTREME" />
    <HBar x={880} y={530} w={740} p={lerp(0.55, 0.14, ramp(t, 2.2, 2.0))} color={C.dim} label="Quiet long-term goals" val="DULL" />
    <S>
      <ScrollFeed x={420} y={480} s={1.3} k={pop(t, 0.4)} />
      <BatteryLow x={1700} y={480} s={1.0} k={pop(t, 3.4)} />
    </S>
    <Kick t={t} d={d} a="Cheap peaks" b="Gray everyday life" />
  </Drift>
);

export const hook_promise: React.FC<ShotProps> = ({ t, d }) => (
  <HeroOr n="H2_slot_brain" t={t} d={d} dim={0.22} fallback={<Stage mood="mind" t={t} d={d}><S><Head x={960} y={500} s={1.4} k={1} front={1} deep={1} /></S></Stage>}>
    <Tag x={960} y={115} text="INSIDE YOUR MIDBRAIN" bg={C.amber} k={pop(t, 0.4)} size={38} />
    <GlassCard x={80} y={205} w={540} h={175} k={pop(t, 1.5)} accent={C.amber}>
      <div style={{ fontSize: 28, fontWeight: 900, color: C.amber }}>01 · SLOT-MACHINE CIRCUIT</div>
      <div style={{ fontSize: 24, color: C.text, marginTop: 8 }}>Why random hits lock your thumb in</div>
    </GlassCard>
    <GlassCard x={1300} y={205} w={540} h={175} k={pop(t, 3.4)} accent={C.coral}>
      <div style={{ fontSize: 28, fontWeight: 900, color: C.coral }}>02 · PLEASURE-PAIN SEESAW</div>
      <div style={{ fontSize: 24, color: C.text, marginTop: 8 }}>Why cheap highs trigger crashes</div>
    </GlassCard>
  </HeroOr>
);

export const hook_loop: React.FC<ShotProps> = ({ t, d }) => (
  <Drift t={t} d={d}>
    <M n="M07_eureka" t={t} x={380} />
    <Title x={1280} y={135} text="THE 3-STEP RESET PROTOCOL" size={58} color={C.teal} k={pop(t, 0.2)} />
    {[
      { at: 0.9, c: C.amber, n: "STEP 01", l: "Low-Dopamine Morning Window" },
      { at: 2.8, c: C.sky, n: "STEP 02", l: "Randomize Your Focus Rewards" },
      { at: 5.0, c: C.teal, n: "STEP 03 ★", l: "The 15-Minute Boredom Twist" },
    ].map((x, i) => (
      <GlassCard key={x.n} x={820} y={230 + i * 190} w={920} h={150} k={pop(t, x.at)} accent={x.c}>
        <div style={{ fontSize: 22, fontWeight: 900, color: x.c }}>{x.n}</div>
        <div style={{ fontSize: 36, fontWeight: 900, color: C.text, marginTop: 6 }}>{x.l}</div>
      </GlassCard>
    ))}
    <Kick t={t} d={d} a="No cave required" b="Notice Step 03's twist" />
  </Drift>
);

/* ================= c2 · Wanting vs. Liking & The Slot Machine ================= */

export const myth_pleasure: React.FC<ShotProps> = ({ t, d }) => {
  const strike = ramp(t, 3.6, 0.45);
  return (
    <Drift t={t} d={d}>
      <M n="M01_explaining" t={t} x={390} />
      <S><Flask x={1280} y={380} s={1.35} k={pop(t, 0.4)} t={t} /></S>
      <Title x={1280} y={640} text="“THE PLEASURE CHEMICAL”" size={64} color={C.coral} k={pop(t, 1.4)} />
      {strike > 0.02 && (
        <div style={{ position: "absolute", left: 820, top: 640, width: 920 * strike, height: 10, background: C.coral, borderRadius: 5 }} />
      )}
      <Tag x={1280} y={760} text="MOST COMMON MYTH IN POP SCIENCE" bg={C.panel} color={C.text} k={pop(t, 4.3)} size={32} />
    </Drift>
  );
};

export const vta_pump: React.FC<ShotProps> = ({ t, d }) => (
  <Drift t={t} d={d}>
    <S>
      <Head x={520} y={500} s={1.25} k={pop(t, 0.3)} deep={ramp(t, 1.0, 1.5)} front={ramp(t, 2.5, 1.5)} />
      <Arrow x1={760} y1={480} x2={1060} y2={480} p={ramp(t, 2.0, 0.7)} color={C.amber} />
      <Donut x={1350} y={320} s={0.9} k={pop(t, 2.4)} />
      <Phone x={1620} y={340} s={0.85} k={pop(t, 3.2)} glow={1} />
    </S>
    <GlassCard x={1060} y={540} w={740} h={210} k={pop(t, 1.4)} accent={C.amber}>
      <div style={{ fontSize: 24, fontWeight: 800, color: C.dim }}>REAL JOB OF DOPAMINE</div>
      <div style={{ fontSize: 48, fontWeight: 900, color: C.amber, marginTop: 8 }}>CRAVING & PURSUIT</div>
      <div style={{ fontSize: 26, color: C.text, marginTop: 8 }}>The chemistry that drives you toward action.</div>
    </GlassCard>
    <Kick t={t} d={d} a="Anticipation engine" b="Not satisfaction itself" />
  </Drift>
);

export const berridge_split: React.FC<ShotProps> = ({ t, d }) => (
  <Drift t={t} d={d}>
    <Tag x={960} y={115} text="Kent Berridge & Terry Robinson · Univ. of Michigan" bg={C.panel} color={C.text} k={pop(t, 0.2)} size={34} />
    <GlassCard x={140} y={240} w={740} h={460} k={pop(t, 1.2)} accent={C.amber}>
      <div style={{ fontSize: 52, fontWeight: 900, color: C.amber }}>WANTING</div>
      <div style={{ fontSize: 28, color: C.dim, marginTop: 12 }}>Incentive Salience · Mesolimbic Dopamine</div>
    </GlassCard>
    <GlassCard x={1040} y={240} w={740} h={460} k={pop(t, 3.0)} accent={C.teal}>
      <div style={{ fontSize: 52, fontWeight: 900, color: C.teal }}>LIKING</div>
      <div style={{ fontSize: 28, color: C.dim, marginTop: 12 }}>Hedonic Pleasure · Opioid Hotspots</div>
    </GlassCard>
    <Title x={960} y={480} text="≠" size={120} color={C.coral} k={pop(t, 4.4)} />
    <S>
      <Flask x={510} y={550} s={0.9} k={pop(t, 1.8)} t={t} />
      <Heart x={1410} y={550} s={0.9} k={pop(t, 3.6)} glow={0.9} />
    </S>
    <Kick t={t} d={d} a="Two separate circuits" />
  </Drift>
);

export const berridge_proof: React.FC<ShotProps> = ({ t, d }) => (
  <Drift t={t} d={d}>
    <S>
      <Brain x={500} y={480} s={1.5} k={pop(t, 0.3)} deep={ramp(t, 1.2, 1.2)} front={ramp(t, 3.2, 1.2)} />
    </S>
    <GlassCard x={920} y={190} w={840} h={240} k={pop(t, 0.8)} accent={C.amber}>
      <div style={{ fontSize: 32, fontWeight: 900, color: C.amber }}>1. MESOLIMBIC PATHWAY</div>
      <div style={{ fontSize: 28, color: C.text, marginTop: 10 }}>Creates the physical urge to grab your phone or snack.</div>
    </GlassCard>
    <GlassCard x={920} y={490} w={840} h={240} k={pop(t, 3.8)} accent={C.coral}>
      <div style={{ fontSize: 32, fontWeight: 900, color: C.coral }}>2. TINY OPIOID HOTSPOTS</div>
      <div style={{ fontSize: 28, color: C.text, marginTop: 10 }}>Actually register enjoyment once you receive it.</div>
    </GlassCard>
    <Kick t={t} d={d} a="Urge ≠ Enjoyment" />
  </Drift>
);

export const zombie_scroll: React.FC<ShotProps> = ({ t, d }) => (
  <Drift t={t} d={d}>
    <Glow cx={430} cy={620} r={340} color={C.sky} op={0.22 + 0.06 * Math.sin(t * 4)} />
    <M n="M06_distracted" t={t} x={430} />
    <Tag x={1280} y={140} text="1:00 AM · STILL SCROLLING" bg={C.coral} color={C.text} k={pop(t, 0.4)} size={38} />
    <HBar x={880} y={320} w={780} p={ramp(t, 1.2, 1.6)} color={C.amber} label="WANTING (DOPAMINE URGE)" val="100%" />
    <HBar x={880} y={530} w={780} p={lerp(0.45, 0.05, ramp(t, 3.2, 2.2))} color={C.dim} label="LIKING (ENJOYMENT)" val="~0%" />
    <S><Clock x={1650} y={150} s={0.7} k={pop(t, 0.6)} h={1} m={t * 15} /></S>
    <Kick t={t} d={d} a="No laughs left" b="Thumb keeps swiping" />
  </Drift>
);

export const schultz_1997: React.FC<ShotProps> = ({ t, d }) => (
  <Drift t={t} d={d}>
    <Tag x={960} y={120} text="Wolfram Schultz · 1997 · Science" bg={C.panel} color={C.text} k={pop(t, 0.2)} size={38} />
    <S>
      <Head x={520} y={510} s={1.3} k={pop(t, 0.5)} deep={1} />
      <Scanner x={1350} y={480} s={1.05} k={pop(t, 1.4)} scan={(t * 0.35) % 1} />
    </S>
    <Title x={1350} y={760} text="VTA REWARD NEURONS" size={50} color={C.amber} k={pop(t, 3.2)} />
    <Kick t={t} d={d} a="Recorded millisecond spikes" b="Directly inside midbrain" />
  </Drift>
);

export const schultz_prediction: React.FC<ShotProps> = ({ t, d }) => (
  <Drift t={t} d={d}>
    <Title x={960} y={135} text="REWARD PREDICTION ERROR" size={66} color={C.amber} k={pop(t, 0.2)} />
    <GlassCard x={220} y={300} w={620} h={245} k={pop(t, 1.4)} accent={C.sky}>
      <div style={{ fontSize: 28, fontWeight: 800, color: C.dim }}>WHAT YOU EXPECTED</div>
      <div style={{ fontSize: 52, fontWeight: 900, color: C.sky, marginTop: 14 }}>BASELINE</div>
      <div style={{ fontSize: 24, color: C.text, marginTop: 14 }}>Brain's forecast before reward</div>
    </GlassCard>
    <Title x={960} y={422} text="VS" size={76} color={C.coral} k={pop(t, 2.5)} />
    <GlassCard x={1080} y={300} w={620} h={245} k={pop(t, 3.0)} accent={C.amber}>
      <div style={{ fontSize: 28, fontWeight: 800, color: C.dim }}>WHAT ACTUALLY HAPPENED</div>
      <div style={{ fontSize: 52, fontWeight: 900, color: C.amber, marginTop: 14 }}>SURPRISE GAP!</div>
      <div style={{ fontSize: 24, color: C.text, marginTop: 14 }}>Triggers immediate VTA burst</div>
    </GlassCard>
    <Kick t={t} d={d} a="Neurons measure surprise" b="Not raw value" />
  </Drift>
);

export const schultz_cue: React.FC<ShotProps> = ({ t, d }) => {
  const prog = ramp(t, 0.8, 4.5);
  return (
    <Drift t={t} d={d}>
      <GlassCard x={160} y={140} w={1600} h={620} k={pop(t, 0.2)} accent={C.amber}>
        <div style={{ fontSize: 36, fontWeight: 900, color: C.text }}>PREDICTABLE TREAT vs. SURPRISE HIT</div>
        <svg viewBox="0 0 1400 420" style={{ width: "100%", height: 420, marginTop: 20 }}>
          <line x1={60} y1={260} x2={1340} y2={260} stroke="#334155" strokeWidth={3} strokeDasharray="10 8" />
          <path d={`M 60 260 L 280 260 Q 340 ${lerp(260, 215, prog)} 400 260 L 650 260`} fill="none" stroke={C.sky} strokeWidth={8} />
          <path d={`M 750 260 L 920 260 Q 980 ${lerp(260, 40, prog)} 1040 260 L 1320 260`} fill="none" stroke={C.amber} strokeWidth={10} />
        </svg>
      </GlassCard>
      <Tag x={520} y={660} text="EXPECTED → tiny flicker" bg={C.sky} k={pop(t, 2.0)} size={32} />
      <Tag x={1350} y={660} text="SURPRISE → EXPLOSION" bg={C.amber} k={pop(t, 3.8)} size={34} />
    </Drift>
  );
};

export const schultz_dip: React.FC<ShotProps> = ({ t, d }) => {
  const dip = ramp(t, 1.5, 2.5);
  return (
    <Drift t={t} d={d}>
      <M n="M04_overthinking" t={t} x={390} />
      <GlassCard x={800} y={180} w={960} h={520} k={pop(t, 0.4)} accent={C.coral}>
        <div style={{ fontSize: 34, fontWeight: 900, color: C.coral }}>PROMISED REWARD MISSING</div>
        <svg viewBox="0 0 880 340" style={{ width: "100%", height: 340, marginTop: 18 }}>
          <line x1={40} y1={120} x2={840} y2={120} stroke="#475569" strokeWidth={3} strokeDasharray="8 8" />
          <path d={`M 40 120 L 280 120 Q 380 ${lerp(120, 310, dip)} 480 120 L 820 120`} fill="none" stroke={C.coral} strokeWidth={10} />
        </svg>
      </GlassCard>
      <Kick t={t} d={d} a="Below baseline sting" b="Urge to fix it fast" />
    </Drift>
  );
};

export const skinner_ratio: React.FC<ShotProps> = ({ t, d }) => {
  const rate = ramp(t, 1.2, 4.0);
  return (
    <Drift t={t} d={d}>
      <Tag x={960} y={120} text="B. F. Skinner · Variable-Ratio Schedule" bg={C.panel} color={C.text} k={pop(t, 0.2)} size={36} />
      <HBar x={280} y={320} w={760} p={0.35 * ramp(t, 0.8, 1.5)} color={C.sky} label="Fixed reward every press" val="CALM" />
      <HBar x={280} y={530} w={760} p={lerp(0.2, 0.98, rate)} color={C.coral} label="Random unpredictable payout" val="COMPULSIVE" />
      <S><SlotMachine x={1440} y={480} s={1.3} k={pop(t, 1.4)} pull={Math.sin(t * 6) * 0.5 + 0.5} /></S>
      <Kick t={t} d={d} a="Randomness beats certainty" />
    </Drift>
  );
};

export const slot_pull: React.FC<ShotProps> = ({ t, d }) => (
  <HeroOr n="H2_slot_brain" t={t} d={d} dim={0.18} fallback={<Stage mood="alert" t={t} d={d}><S><SlotMachine x={960} y={480} s={1.5} k={1} pull={1} /></S></Stage>}>
    <Tag x={350} y={145} text="PULL TO REFRESH" bg={C.coral} color={C.text} k={pop(t, 0.5)} size={38} />
    <GlassCard x={120} y={240} w={620} h={340} k={pop(t, 1.6)} accent={C.amber}>
      <div style={{ fontSize: 28, fontWeight: 700, color: C.dim }}>• 3 boring clips</div>
      <div style={{ fontSize: 28, fontWeight: 700, color: C.dim, marginTop: 14 }}>• 2 annoying ads</div>
      <div style={{ fontSize: 34, fontWeight: 900, color: C.amber, marginTop: 18 }}>★ 1 HILARIOUS JACKPOT!</div>
    </GlassCard>
    <Kick t={t} d={d} a="A casino in your pocket" />
  </HeroOr>
);

export const rehook_drain: React.FC<ShotProps> = ({ t, d }) => (
  <Drift t={t} d={d}>
    <Glow cx={410} cy={620} r={340} color={C.coral} op={0.18 + 0.08 * Math.sin(t * 4)} />
    <M n="M03_shocked" t={t} x={410} />
    <GlassCard x={820} y={210} w={940} h={420} k={pop(t, 0.4)} accent={C.coral}>
      <div style={{ fontSize: 26, fontWeight: 900, color: C.coral, letterSpacing: 1.5 }}>THE PARADOX</div>
      <div style={{ fontSize: 50, fontWeight: 900, color: C.text, marginTop: 18, lineHeight: 1.2 }}>
        If random hits feel exciting... WHY do you feel hollow right after closing the app?
      </div>
    </GlassCard>
    <S><BatteryLow x={1600} y={660} s={0.75} k={pop(t, 2.5)} /></S>
    <Kick t={t} d={d} a="Drained & irritable" b="Here's why" />
  </Drift>
);

/* ================= c3 · The Pleasure-Pain Seesaw ================= */

export const seesaw_intro: React.FC<ShotProps> = ({ t, d }) => (
  <Drift t={t} d={d}>
    <M n="M01_explaining" t={t} x={390} />
    <Title x={1280} y={160} text="RULE #1: HOMEOSTASIS" size={62} color={C.teal} k={pop(t, 0.3)} />
    <S><Scale x={1280} y={480} s={1.25} k={pop(t, 0.8)} tilt={Math.sin(t * 2.2) * 0.25} /></S>
    <Tag x={1280} y={760} text="Your nervous system fights to stay level" bg={C.panel} color={C.text} k={pop(t, 2.5)} size={32} />
    <Kick t={t} d={d} a="Just like body temperature" />
  </Drift>
);

export const solomon_1974: React.FC<ShotProps> = ({ t, d }) => (
  <Drift t={t} d={d}>
    <Tag x={960} y={120} text="Solomon & Corbit (1974) · Dr. Anna Lembke" bg={C.panel} color={C.text} k={pop(t, 0.2)} size={34} />
    <GlassCard x={180} y={290} w={740} h={280} k={pop(t, 0.9)} accent={C.sky}>
      <div style={{ fontSize: 38, fontWeight: 900, color: C.sky }}>OPPONENT-PROCESS THEORY</div>
      <div style={{ fontSize: 28, color: C.text, marginTop: 18, lineHeight: 1.35 }}>Every strong emotional tilt triggers an automatic equal counter-force.</div>
    </GlassCard>
    <GlassCard x={1000} y={290} w={740} h={280} k={pop(t, 2.8)} accent={C.amber}>
      <div style={{ fontSize: 38, fontWeight: 900, color: C.amber }}>DOPAMINE NATION</div>
      <div style={{ fontSize: 28, color: C.text, marginTop: 18, lineHeight: 1.35 }}>Stanford psychiatry's vivid metaphor: the Pleasure–Pain Balance beam.</div>
    </GlassCard>
    <Kick t={t} d={d} a="Same neurons process pleasure & pain" />
  </Drift>
);

export const seesaw_level: React.FC<ShotProps> = ({ t, d }) => (
  <Drift t={t} d={d}>
    <Title x={960} y={135} text="THE PLEASURE — PAIN SEESAW" size={64} color={C.text} k={pop(t, 0.2)} />
    <S>
      <Scale
        x={960} y={500} s={1.45} k={pop(t, 0.4)} tilt={Math.sin(t * 1.5) * 0.15}
        left={<Heart x={0} y={-20} s={0.7} k={pop(t, 1.4)} glow={0.7} />}
        right={<Weight x={0} y={-20} s={0.7} k={pop(t, 2.4)} label="PAIN" />}
      />
    </S>
    <Tag x={620} y={760} text="LEFT: PLEASURE" bg={C.amber} k={pop(t, 1.6)} size={34} />
    <Tag x={1300} y={760} text="RIGHT: PAIN" bg={C.coral} color={C.text} k={pop(t, 2.6)} size={34} />
  </Drift>
);

export const seesaw_cheap: React.FC<ShotProps> = ({ t, d }) => {
  const tilt = lerp(0, -1.8, ramp(t, 1.0, 2.0));
  return (
    <Drift t={t} d={d}>
      <S>
        <Scale
          x={960} y={480} s={1.45} k={pop(t, 0.2)} tilt={tilt}
          left={
            <g>
              <Phone x={-40} y={-40} s={0.5} k={pop(t, 0.8)} glow={1} />
              <Donut x={45} y={-20} s={0.55} k={pop(t, 1.4)} />
            </g>
          }
          right={<Pebble x={0} y={-10} s={0.6} k={1} />}
        />
      </S>
      <Title x={960} y={145} text="CHEAP SPIKE SLAMS PLEASURE DOWN" size={58} color={C.amber} k={pop(t, 0.5)} />
      <Kick t={t} d={d} a="Snacks · Reels · Pings" b="Heavy artificial tilt" />
    </Drift>
  );
};

export const gremlins_pain: React.FC<ShotProps> = ({ t, d }) => {
  const push = lerp(-1.8, 0.1, ramp(t, 2.2, 2.5));
  return (
    <Drift t={t} d={d}>
      <Title x={960} y={135} text="BRAIN GREMLINS FIGHT BACK" size={62} color={C.coral} k={pop(t, 0.2)} />
      <S>
        <Scale
          x={960} y={490} s={1.4} k={1} tilt={push}
          left={<Phone x={0} y={-30} s={0.6} k={1} />}
          right={
            <g>
              <Gremlin x={-45} y={-40} s={0.7} k={pop(t, 1.0)} t={t} />
              <Gremlin x={45} y={-40} s={0.7} k={pop(t, 1.6)} t={t + 1} />
            </g>
          }
        />
      </S>
      <Kick t={t} d={d} a="Gremlins pile onto Pain" b="Restoring level balance" />
    </Drift>
  );
};

export const seesaw_crash: React.FC<ShotProps> = ({ t, d }) => (
  <HeroOr n="H3_seesaw_crash" t={t} d={d} dim={0.18} fallback={<Stage mood="alert" t={t} d={d}><S><Gremlin x={1250} y={480} s={1.5} k={1} t={t} /></S></Stage>}>
    <Tag x={350} y={140} text="PHONE LOCKED" bg={C.coral} color={C.text} k={pop(t, 0.4)} size={38} />
    <GlassCard x={120} y={240} w={640} h={310} k={pop(t, 1.4)} accent={C.coral}>
      <div style={{ fontSize: 34, fontWeight: 900, color: C.coral }}>THE CRASH</div>
      <div style={{ fontSize: 28, color: C.text, marginTop: 12 }}>
        Pleasure weight disappears instantly—but the pain gremlins stay on the beam!
      </div>
    </GlassCard>
    <Kick t={t} d={d} a="Craving · Restlessness · Fog" />
  </HeroOr>
);

export const volkow_d2: React.FC<ShotProps> = ({ t, d }) => (
  <Drift t={t} d={d}>
    <Tag x={960} y={120} text="Dr. Nora Volkow · NIH / Brookhaven PET Scans" bg={C.panel} color={C.text} k={pop(t, 0.2)} size={36} />
    <S>
      <Scanner x={540} y={490} s={1.1} k={pop(t, 0.5)} scan={(t * 0.4) % 1} />
      <Brain x={1360} y={480} s={1.55} k={pop(t, 1.2)} deep={ramp(t, 2.0, 2.0)} />
    </S>
    <Kick t={t} d={d} a="Chronic overstimulation" b="Visible in brain imaging" />
  </Drift>
);

export const receptor_pruning: React.FC<ShotProps> = ({ t, d }) => (
  <Drift t={t} d={d}>
    <M n="M05_panicked" t={t} x={380} />
    <Title x={1280} y={140} text="D2 RECEPTOR TOLERANCE" size={62} color={C.coral} k={pop(t, 0.2)} />
    <S>
      <Receptor x={1060} y={450} s={1.15} k={pop(t, 0.5)} />
      <Receptor x={1560} y={450} s={1.15} k={pop(t, 2.0)} dim={ramp(t, 2.6, 1.5)} />
    </S>
    <Meter x={880} y={700} w={780} p={lerp(0.9, 0.28, ramp(t, 2.2, 3.0))} color={C.coral} label="D2 RECEPTOR SENSITIVITY" h={32} />
    <Kick t={t} d={d} a="Volume turned down" />
  </Drift>
);

export const gray_world: React.FC<ShotProps> = ({ t, d }) => (
  <Drift t={t} d={d}>
    <S>
      <Book x={420} y={450} s={1.1} k={pop(t, 0.5)} />
      <Papers x={960} y={480} s={1.0} k={pop(t, 1.5)} />
      <Person x={1500} y={450} s={1.3} k={pop(t, 2.5)} color={C.dim} />
    </S>
    <Tag x={960} y={160} text="BELOW YOUR DETECTION THRESHOLD" bg={C.coral} color={C.text} k={pop(t, 3.0)} size={38} />
    <Kick t={t} d={d} a="Need louder hits" b="Normal goals feel gray" />
  </Drift>
);

export const earned_contrast: React.FC<ShotProps> = ({ t, d }) => (
  <Drift t={t} d={d}>
    <Title x={960} y={125} text="CHEAP vs. EARNED DOPAMINE" size={64} color={C.text} k={pop(t, 0.2)} />
    <S>
      <Donut x={460} y={440} s={1.1} k={pop(t, 0.8)} />
      <ScrollFeed x={460} y={620} s={0.6} k={pop(t, 1.2)} />
      <RunningShoe x={1440} y={420} s={1.15} k={pop(t, 2.2)} />
      <IceTub x={1440} y={640} s={0.85} k={pop(t, 3.0)} />
    </S>
    <Tag x={460} y={240} text="CHEAP = Spike then Crash" bg={C.coral} color={C.text} k={pop(t, 1.4)} size={32} />
    <Tag x={1440} y={240} text="EARNED = Effort then Calm High" bg={C.teal} k={pop(t, 3.2)} size={32} />
  </Drift>
);

export const ice_rebound: React.FC<ShotProps> = ({ t, d }) => (
  <Drift t={t} d={d}>
    <S>
      <Scale
        x={960} y={500} s={1.4} k={pop(t, 0.2)}
        tilt={lerp(1.7, -0.7, ramp(t, 3.2, 2.2))}
        left={<Gremlin x={0} y={-40} s={0.7} k={pop(t, 3.4)} t={t} />}
        right={<IceTub x={0} y={-35} s={0.7} k={pop(t, 0.8)} />}
      />
    </S>
    <Title x={960} y={135} text="PRESS PAIN FIRST → PLEASURE REBOUNDS" size={56} color={C.teal} k={pop(t, 1.4)} />
    <Kick t={t} d={d} a="Natural homeostasis works FOR you" />
  </Drift>
);

export const steady_curve: React.FC<ShotProps> = ({ t, d }) => {
  const prog = ramp(t, 0.6, 3.8);
  return (
    <Drift t={t} d={d}>
      <GlassCard x={180} y={150} w={1560} h={600} k={pop(t, 0.2)} accent={C.teal}>
        <div style={{ fontSize: 34, fontWeight: 900, color: C.text }}>DOPAMINE TRAJECTORY OVER 3 HOURS</div>
        <svg viewBox="0 0 1400 400" style={{ width: "100%", height: 400, marginTop: 20 }}>
          <line x1={60} y1={210} x2={1340} y2={210} stroke="#475569" strokeWidth={3} strokeDasharray="10 8" />
          <path d={`M 60 210 Q 180 ${lerp(210, 45, prog)} 320 210 T 680 ${lerp(210, 355, prog)} L 1320 ${lerp(210, 310, prog)}`} fill="none" stroke={C.coral} strokeWidth={8} />
          <path d={`M 60 210 Q 180 ${lerp(210, 290, prog)} 360 210 T 900 ${lerp(210, 120, prog)} L 1320 ${lerp(210, 140, prog)}`} fill="none" stroke={C.teal} strokeWidth={10} />
        </svg>
      </GlassCard>
      <Tag x={520} y={660} text="Cheap spike → deep hangover" bg={C.coral} color={C.text} k={pop(t, 2.0)} size={30} />
      <Tag x={1350} y={660} text="Effort → steady high, zero crash" bg={C.teal} k={pop(t, 3.5)} size={30} />
    </Drift>
  );
};

export const rehook_detox_fail: React.FC<ShotProps> = ({ t, d }) => (
  <Drift t={t} d={d}>
    <M n="M03_shocked" t={t} x={390} />
    <GlassCard x={820} y={200} w={940} h={430} k={pop(t, 0.4)} accent={C.amber}>
      <div style={{ fontSize: 26, fontWeight: 900, color: C.amber }}>THE DETOX TRAP</div>
      <div style={{ fontSize: 50, fontWeight: 900, color: C.text, marginTop: 18, lineHeight: 1.2 }}>
        Why do 80% of extreme 24-hour “dopamine detoxes” collapse by Day Two?
      </div>
    </GlassCard>
    <S><Calendar x={1560} y={650} s={0.8} k={pop(t, 2.6)} label="DAY 2 FAIL" mark={1} /></S>
    <Kick t={t} d={d} a="Willpower burns out" b="See why next" />
  </Drift>
);

/* ================= c4 · Supernormal Stimuli & Brain Drain ================= */

export const tinbergen_eggs: React.FC<ShotProps> = ({ t, d }) => (
  <Drift t={t} d={d}>
    <Tag x={960} y={120} text="Nikolaas Tinbergen · Nobel Biology Experiment (1951)" bg={C.panel} color={C.text} k={pop(t, 0.2)} size={34} />
    <S>
      <DecoyEgg x={960} y={470} s={1.85} k={pop(t, 0.7)} />
    </S>
    <Kick t={t} d={d} a="Real instinct" b="Hijacked by fake exaggeration" />
  </Drift>
);

export const decoy_egg: React.FC<ShotProps> = ({ t, d }) => (
  <Drift t={t} d={d}>
    <M n="M02_pointing" t={t} x={380} />
    <S><DecoyEgg x={1280} y={430} s={1.6} k={pop(t, 0.3)} /></S>
    <Tag x={1280} y={710} text="BIRDS ABANDONED REAL EGGS FOR GIANT DECOYS" bg={C.amber} k={pop(t, 2.4)} size={32} />
    <Kick t={t} d={d} a="Called: Supernormal Stimuli" />
  </Drift>
);

export const ancestral_dose: React.FC<ShotProps> = ({ t, d }) => (
  <Drift t={t} d={d}>
    <Title x={960} y={135} text="ANCESTRAL SCARCITY vs. TODAY" size={60} color={C.text} k={pop(t, 0.2)} />
    <S>
      <Person x={460} y={470} s={1.4} k={pop(t, 0.6)} color={C.teal} />
      <Flame x={960} y={480} s={1.1} k={pop(t, 1.4)} t={t} />
      <Cookie x={1480} y={480} s={1.4} k={pop(t, 2.2)} />
    </S>
    <Kick t={t} d={d} a="Slow stories" b="Rare calories · Small tribes" />
  </Drift>
);

export const feed_dose: React.FC<ShotProps> = ({ t, d }) => (
  <Drift t={t} d={d}>
    <S>
      <ScrollFeed x={500} y={480} s={1.4} k={pop(t, 0.4)} />
      <Bell x={1000} y={320} s={0.95} k={pop(t, 1.4)} ring={Math.sin(t * 14)} />
      <PlayCard x={1420} y={360} s={1.1} k={pop(t, 2.2)} />
      <Donut x={1250} y={620} s={0.9} k={pop(t, 3.0)} />
    </S>
    <Tag x={1250} y={150} text="60 SECONDS = AN ENTIRE VILLAGE OF NOVELTY" bg={C.coral} color={C.text} k={pop(t, 1.0)} size={34} />
    <Kick t={t} d={d} a="Gossip · Comedy · Shock · Applause" />
  </Drift>
);

export const gloria_mark_span: React.FC<ShotProps> = ({ t, d }) => (
  <Drift t={t} d={d}>
    <Tag x={960} y={120} text="Dr. Gloria Mark · UC Irvine Attention Telemetry" bg={C.panel} color={C.text} k={pop(t, 0.2)} size={36} />
    <S>
      <Laptop x={620} y={480} s={1.25} k={pop(t, 0.6)} t={t} fill={ramp(t, 1.0, 2.5)} />
      <Clock x={1420} y={470} s={1.4} k={pop(t, 1.6)} m={t * 36} h={12} />
    </S>
    <Kick t={t} d={d} a="Measured real screen switching" />
  </Drift>
);

export const span_drop: React.FC<ShotProps> = ({ t, d }) => (
  <Drift t={t} d={d}>
    <Title x={960} y={130} text="SCREEN ATTENTION COLLAPSE" size={64} color={C.coral} k={pop(t, 0.2)} />
    <GlassCard x={240} y={240} w={620} h={420} k={pop(t, 0.8)} accent={C.teal}>
      <div style={{ fontSize: 30, fontWeight: 800, color: C.dim }}>YEAR 2004</div>
      <div style={{ fontSize: 92, fontWeight: 900, color: C.teal, marginTop: 24 }}>2.5 MIN</div>
      <div style={{ fontSize: 26, color: C.text, marginTop: 12 }}>Per screen before switching</div>
    </GlassCard>
    <GlassCard x={1060} y={240} w={620} h={420} k={pop(t, 2.6)} accent={C.coral}>
      <div style={{ fontSize: 30, fontWeight: 800, color: C.dim }}>MODERN FEEDS</div>
      <Count x={310} y={205} to={47} t={t} at={2.8} dur={1.4} suffix=" s" size={96} color={C.coral} />
      <div style={{ fontSize: 26, color: C.text, marginTop: 225 }}>Median screen duration today</div>
    </GlassCard>
    <Kick t={t} d={d} a="3x faster fragmentation" />
  </Drift>
);

export const recovery_23: React.FC<ShotProps> = ({ t, d }) => (
  <Drift t={t} d={d}>
    <Tag x={1320} y={200} text="COST OF ONE INTERRUPTION" bg={C.panel} color={C.text} k={pop(t, 0.7)} size={32} />
    <S>
      <Bell x={440} y={460} s={1.3} k={pop(t, 0.4)} ring={Math.sin(t * 16)} />
      <Arrow x1={620} y1={460} x2={920} y2={460} p={ramp(t, 1.4, 0.8)} color={C.coral} />
      <Clock x={1440} y={460} s={1.45} k={pop(t, 1.6)} m={t * 60} h={0} red />
    </S>
    <GlassCard x={940} y={660} w={760} h={155} k={pop(t, 2.5)} accent={C.coral}>
      <div style={{ fontSize: 42, fontWeight: 900, color: C.coral }}>23m 15s LOST PER PING</div>
      <div style={{ fontSize: 24, color: C.text }}>Average time to recover original depth</div>
    </GlassCard>
  </Drift>
);

export const kushlev_alerts: React.FC<ShotProps> = ({ t, d }) => (
  <Drift t={t} d={d}>
    <Tag x={960} y={120} text="Kostadin Kushlev et al. (2016) · Notifications Experiment" bg={C.panel} color={C.text} k={pop(t, 0.2)} size={34} />
    <M n="M05_panicked" t={t} x={410} />
    <S>
      <Phone x={1150} y={480} s={1.35} k={pop(t, 0.6)} glow={1} />
      <AlarmButton x={1560} y={480} s={1.0} k={pop(t, 1.6)} flash={Math.abs(Math.sin(t * 7))} />
    </S>
    <Kick t={t} d={d} a="1 week of max alerts" />
  </Drift>
);

export const kushlev_result: React.FC<ShotProps> = ({ t, d }) => (
  <Drift t={t} d={d}>
    <HBar x={360} y={290} w={1180} p={ramp(t, 0.8, 1.8)} color={C.coral} label="Inattention & distractibility" val="SPIKED" />
    <HBar x={360} y={490} w={1180} p={ramp(t, 2.4, 1.8)} color={C.amber} label="Restlessness in healthy adults" val="UP" />
    <Tag x={960} y={710} text="Even WITHOUT any prior attention diagnosis" bg={C.panel} color={C.text} k={pop(t, 4.2)} size={34} />
    <Kick t={t} d={d} a="Measurable in 1 week" />
  </Drift>
);

export const ward_2017: React.FC<ShotProps> = ({ t, d }) => (
  <Drift t={t} d={d}>
    <Tag x={960} y={120} text="Adrian F. Ward et al. (2017) · 'Brain Drain' Study" bg={C.panel} color={C.text} k={pop(t, 0.2)} size={36} />
    <S>
      <Head x={520} y={490} s={1.25} k={pop(t, 0.4)} deep={0.7} />
      <Phone x={1100} y={490} s={1.0} k={pop(t, 1.4)} glow={0} />
      <MemoryCubes x={1550} y={490} s={1.1} k={pop(t, 2.2)} pull={Math.sin(t * 2.5) * 0.25} />
    </S>
    <Kick t={t} d={d} a="Phone silenced & face-down" b="Still tested cognition" />
  </Drift>
);

export const ward_desks: React.FC<ShotProps> = ({ t, d }) => (
  <Drift t={t} d={d}>
    {[
      { at: 0.6, x: 380, label: "1. FACE-DOWN ON DESK", col: C.coral, el: (k: number) => <Phone x={380} y={440} s={0.9} k={k} /> },
      { at: 2.4, x: 960, label: "2. ZIPPED IN POCKET", col: C.amber, el: (k: number) => <Lock x={960} y={440} s={1.0} k={k} /> },
      { at: 4.2, x: 1540, label: "3. IN ANOTHER ROOM", col: C.teal, el: (k: number) => <Door x={1540} y={440} s={1.25} k={k} open={ramp(t, 4.6, 0.8)} /> },
    ].map((c) => (
      <React.Fragment key={c.label}>
        <S>{c.el(pop(t, c.at))}</S>
        <Tag x={c.x} y={670} text={c.label} bg={c.col} color={c.col === C.coral ? C.text : C.bg} k={pop(t, c.at + 0.3)} size={28} />
      </React.Fragment>
    ))}
    <Kick t={t} d={d} a="Three exact test conditions" />
  </Drift>
);

export const ward_cubes: React.FC<ShotProps> = ({ t, d }) => (
  <HeroOr n="H4_brain_drain" t={t} d={d} dim={0.2} fallback={<Stage mood="mind" t={t} d={d}><S><MemoryCubes x={960} y={480} s={1.5} k={1} /></S></Stage>}>
    <Tag x={960} y={130} text="BRAIN DRAIN RESULT: ANOTHER ROOM WINS" bg={C.teal} k={pop(t, 0.5)} size={36} />
    <GlassCard x={70} y={230} w={570} h={285} k={pop(t, 1.8)} accent={C.coral}>
      <div style={{ fontSize: 32, fontWeight: 900, color: C.coral }}>THE HIDDEN COST</div>
      <div style={{ fontSize: 27, color: C.text, marginTop: 12, lineHeight: 1.35 }}>
        Just seeing your silenced phone burns working memory trying NOT to check it.
      </div>
    </GlassCard>
    <Kick t={t} d={d} a="Out of sight = Full cognitive capacity" />
  </HeroOr>
);

export const rehook_reset: React.FC<ShotProps> = ({ t, d }) => (
  <Drift t={t} d={d}>
    <M n="M07_eureka" t={t} x={390} />
    <GlassCard x={820} y={200} w={940} h={430} k={pop(t, 0.4)} accent={C.teal}>
      <div style={{ fontSize: 26, fontWeight: 900, color: C.teal }}>SO HOW DO WE RESET?</div>
      <div style={{ fontSize: 48, fontWeight: 900, color: C.text, marginTop: 18, lineHeight: 1.2 }}>
        Without extreme “monk mode” rules, how do you re-sensitize your receptors in real daily life?
      </div>
    </GlassCard>
    <Kick t={t} d={d} a="Real-world protocol" b="3 steps ahead" />
  </Drift>
);

/* ================= c5 · The 3-Step Baseline Reset ================= */

export const myth_zero: React.FC<ShotProps> = ({ t, d }) => {
  const cross = pop(t, 2.8);
  return (
    <Drift t={t} d={d}>
      <S>
        <Flask x={720} y={460} s={1.35} k={pop(t, 0.4)} t={t} />
        <Cross x={720} y={460} s={1.9} k={cross} />
        <Ceo x={1350} y={480} s={1.45} k={pop(t, 1.8)} />
      </S>
      <Tag x={960} y={145} text="ZERO DOPAMINE = IMPOSSIBLE & UNHEALTHY" bg={C.coral} color={C.text} k={pop(t, 1.2)} size={36} />
      <Kick t={t} d={d} a="Drives movement & agency" b="Never aim for zero" />
    </Drift>
  );
};

export const calibrate_contrast: React.FC<ShotProps> = ({ t, d }) => (
  <Drift t={t} d={d}>
    <M n="M01_explaining" t={t} x={380} />
    <HBar x={840} y={300} w={840} p={lerp(0.95, 0.25, ramp(t, 1.2, 2.2))} color={C.coral} label="1. Remove artificial supernormal peaks" val="LOWER" />
    <HBar x={840} y={510} w={840} p={lerp(0.25, 0.88, ramp(t, 2.4, 2.4))} color={C.teal} label="2. Rebuild natural contrast & friction" val="RESTORE" />
    <Kick t={t} d={d} a="Contrast makes effort feel rewarding" right />
  </Drift>
);

export const morning_window: React.FC<ShotProps> = ({ t, d }) => (
  <Drift t={t} d={d}>
    <Tag x={960} y={120} text="STEP 1 · PROTECT THE FIRST 45 MINUTES" bg={C.amber} k={pop(t, 0.2)} size={38} />
    <S>
      <Clock x={540} y={480} s={1.4} k={pop(t, 0.5)} m={t * 36} h={7} />
      <Phone x={1060} y={480} s={1.0} k={pop(t, 2.0)} glow={1} />
      <Cross x={1060} y={480} s={1.5} k={pop(t, 3.2)} />
      <CoffeeCup x={1520} y={480} s={1.2} k={pop(t, 3.8)} />
    </S>
    <Kick t={t} d={d} a="Don't start the day with a scroll" />
  </Drift>
);

export const morning_contrast: React.FC<ShotProps> = ({ t, d }) => (
  <HeroOr n="H5_reset_protocol" t={t} d={d} dim={0.22} fallback={<Stage mood="warm" t={t} d={d}><S><CoffeeCup x={600} y={500} s={1.5} k={1} /><Book x={1200} y={500} s={1.4} k={1} /></S></Stage>}>
    <GlassCard x={160} y={220} w={740} h={310} k={pop(t, 1.0)} accent={C.amber}>
      <div style={{ fontSize: 34, fontWeight: 900, color: C.amber }}>7:00 AM CHOICE</div>
      <div style={{ fontSize: 28, color: C.text, marginTop: 12 }}>
        Delaying feeds 45 minutes keeps quiet morning reading, coffee, and planning genuinely engaging.
      </div>
    </GlassCard>
    <Kick t={t} d={d} a="Protect tonic baseline early" />
  </HeroOr>
);

export const intermittent_intro: React.FC<ShotProps> = ({ t, d }) => (
  <Drift t={t} d={d}>
    <Tag x={960} y={120} text="STEP 2 · USE SCHULTZ'S DISCOVERY FOR WORK" bg={C.sky} k={pop(t, 0.2)} size={36} />
    <S>
      <SlotMachine x={540} y={490} s={1.25} k={pop(t, 0.6)} />
      <Arrow x1={820} y1={490} x2={1120} y2={490} p={ramp(t, 1.8, 0.8)} color={C.teal} />
      <Laptop x={1440} y={490} s={1.2} k={pop(t, 2.2)} t={t} fill={ramp(t, 2.8, 2.0)} />
    </S>
    <Kick t={t} d={d} a="Flip prediction error" b="Reward focus blocks randomly" />
  </Drift>
);

export const coin_flip: React.FC<ShotProps> = ({ t, d }) => (
  <Drift t={t} d={d}>
    <Title x={960} y={135} text="COIN-FLIP FOCUS PROTOCOL" size={62} color={C.amber} k={pop(t, 0.2)} />
    <S><CoinFlip x={960} y={390} s={1.25} k={pop(t, 0.5)} spin={ramp(t, 0.8, 2.2)} /></S>
    <GlassCard x={200} y={560} w={680} h={210} k={pop(t, 2.6)} accent={C.amber}>
      <div style={{ fontSize: 34, fontWeight: 900, color: C.amber }}>HEADS (50%)</div>
      <div style={{ fontSize: 26, color: C.text, marginTop: 10 }}>Favorite snack, playlist, or treat</div>
    </GlassCard>
    <GlassCard x={1040} y={560} w={680} h={210} k={pop(t, 4.4)} accent={C.teal}>
      <div style={{ fontSize: 34, fontWeight: 900, color: C.teal }}>TAILS (50%)</div>
      <div style={{ fontSize: 26, color: C.text, marginTop: 10 }}>Quiet 5-minute walk + cold water</div>
    </GlassCard>
  </Drift>
);

export const coin_why: React.FC<ShotProps> = ({ t, d }) => (
  <Drift t={t} d={d}>
    <M n="M10_victorious" t={t} x={390} />
    <S>
      <BatteryFull x={1020} y={460} s={1.25} k={pop(t, 0.8)} />
      <Receptor x={1520} y={470} s={1.25} k={pop(t, 2.2)} />
    </S>
    <Tag x={1260} y={720} text="HUNGRY MOTIVATION WITHOUT D2 BURNOUT" bg={C.teal} k={pop(t, 3.8)} size={34} />
    <Kick t={t} d={d} a="Uncertainty sustains drive" />
  </Drift>
);

export const boredom_intro: React.FC<ShotProps> = ({ t, d }) => (
  <Drift t={t} d={d}>
    <Tag x={960} y={120} text="STEP 3 · THE BOREDOM TWIST" bg={C.teal} k={pop(t, 0.2)} size={40} />
    <S><Clock x={620} y={470} s={1.35} k={pop(t, 0.6)} m={t * 24} h={3} /></S>
    <Count x={1350} y={440} to={15} t={t} at={1.2} dur={1.5} suffix=" MIN" size={120} color={C.amber} />
    <Title x={1350} y={580} text="ZERO-INPUT BOREDOM DAILY" size={46} color={C.text} k={pop(t, 2.8)} />
  </Drift>
);

export const sandi_mann: React.FC<ShotProps> = ({ t, d }) => (
  <Drift t={t} d={d}>
    <Tag x={960} y={120} text="Sandi Mann & Rebekah Cadman (2014) · Univ. of Central Lancashire" bg={C.panel} color={C.text} k={pop(t, 0.2)} size={32} />
    <S>
      <Book x={520} y={480} s={1.2} k={pop(t, 0.6)} />
      <Papers x={1020} y={500} s={1.1} k={pop(t, 1.8)} />
      <NotebookWindow x={1520} y={480} s={1.2} k={pop(t, 3.0)} />
    </S>
    <Kick t={t} d={d} a="Copying numbers = peak boredom" />
  </Drift>
);

export const mann_creativity: React.FC<ShotProps> = ({ t, d }) => (
  <Drift t={t} d={d}>
    <S><Brain x={520} y={480} s={1.45} k={pop(t, 0.4)} front={ramp(t, 1.2, 2.0)} deep={ramp(t, 1.2, 2.0)} /></S>
    <HBar x={880} y={320} w={800} p={0.35 * ramp(t, 0.8, 1.4)} color={C.dim} label="Stimulated / distracted controls" val="LOW" />
    <HBar x={880} y={530} w={800} p={ramp(t, 2.0, 2.0)} color={C.teal} label="Bored group (Default Mode Network)" val="HIGHER CREATIVITY" />
    <Kick t={t} d={d} a="Default Mode Network links ideas" b="Seesaw resets level" />
  </Drift>
);

export const boredom_apply: React.FC<ShotProps> = ({ t, d }) => (
  <Drift t={t} d={d}>
    <M n="M01_explaining" t={t} x={390} />
    <S>
      <RunningShoe x={960} y={420} s={1.05} k={pop(t, 0.6)} />
      <NotebookWindow x={1480} y={430} s={1.2} k={pop(t, 2.0)} />
    </S>
    <Tag x={1220} y={690} text="NO EARBUDS · NO FEED · LET YOUR MIND WANDER" bg={C.teal} k={pop(t, 3.4)} size={34} />
    <Kick t={t} d={d} a="Compulsive craving fades fast" />
  </Drift>
);

export const reset_summary: React.FC<ShotProps> = ({ t, d }) => (
  <Drift t={t} d={d}>
    <Title x={960} y={130} text="DEEP WORK FEELS NATURAL AGAIN" size={62} color={C.teal} k={pop(t, 0.2)} />
    {[
      { at: 0.7, x: 380, t: "1. Guard Mornings", c: C.amber, el: (k: number) => <CoffeeCup x={380} y={440} s={1.1} k={k} /> },
      { at: 2.2, x: 960, t: "2. Coin-Flip Rewards", c: C.sky, el: (k: number) => <CoinFlip x={960} y={440} s={1.1} k={k} spin={t * 0.4} /> },
      { at: 3.7, x: 1540, t: "3. 15m Boredom", c: C.teal, el: (k: number) => <NotebookWindow x={1540} y={440} s={1.1} k={k} /> },
    ].map((x) => (
      <React.Fragment key={x.t}>
        <S>{x.el(pop(t, x.at))}</S>
        <Tag x={x.x} y={670} text={x.t} bg={x.c} k={pop(t, x.at + 0.3)} size={32} />
      </React.Fragment>
    ))}
    <Kick t={t} d={d} a="Zero cliff to climb" />
  </Drift>
);

/* ================= c6 · [BRIDGE_TRANSITION] -> Episode 03 ================= */

export const bridge_recap: React.FC<ShotProps> = ({ t, d }) => (
  <Drift t={t} d={d}>
    <M n="M02_pointing" t={t} x={380} />
    <GlassCard x={800} y={190} w={960} h={460} k={pop(t, 0.4)} accent={C.amber}>
      <div style={{ fontSize: 28, fontWeight: 900, color: C.amber }}>CHAPTER 2 RECAP</div>
      <div style={{ fontSize: 42, fontWeight: 900, color: C.text, marginTop: 18, lineHeight: 1.3 }}>
        Cheap dopamine exploits Prediction Error & tips your Pleasure–Pain Seesaw into chronic deficit.
      </div>
    </GlassCard>
    <Kick t={t} d={d} a="Now you know the circuit" />
  </Drift>
);

export const bridge_habits: React.FC<ShotProps> = ({ t, d }) => (
  <Drift t={t} d={d}>
    <S>
      <BatteryLow x={460} y={480} s={1.1} k={pop(t, 0.3)} />
      <Arrow x1={680} y1={480} x2={1160} y2={480} p={ramp(t, 1.0, 1.2)} color={C.teal} />
      <BatteryFull x={1440} y={480} s={1.25} k={pop(t, 1.4)} />
    </S>
    <Tag x={960} y={740} text="NATURAL DRIVE ROARS BACK" bg={C.teal} k={pop(t, 2.6)} size={38} />
  </Drift>
);

export const bridge_catch: React.FC<ShotProps> = ({ t, d }) => (
  <Drift t={t} d={d}>
    <M n="M03_shocked" t={t} x={420} />
    <Title x={1280} y={380} text="ONE HIDDEN TRAP REMAINS..." size={62} color={C.coral} k={pop(t, 0.5)} />
    <S><Lock x={1280} y={560} s={1.0} k={pop(t, 1.8)} /></S>
  </Drift>
);

export const bridge_ep03: React.FC<ShotProps> = ({ t, d }) => (
  <Drift t={t} d={d} amt={0.06}>
    <HeroOr n="H6_attention_bridge" t={t} d={d} dim={0.22} fallback={<Stage mood="mind" t={t} d={d}><S><MemoryCubes x={960} y={480} s={1.4} k={1} /></S></Stage>}>
      <Glow cx={1480} cy={360} r={420} color={C.coral} op={0.2 + 0.14 * Math.sin(t * 4.5)} />
      <Tag x={960} y={135} text="NEXT IN SERIES: EPISODE 03" bg={C.coral} color={C.text} k={pop(t, 0.6)} size={36} />
      <GlassCard x={110} y={240} w={570} h={300} k={pop(t, 2.2)} accent={C.coral}>
        <div style={{ fontSize: 34, fontWeight: 900, color: C.amber }}>ATTENTION RESIDUE</div>
        <div style={{ fontSize: 25, color: C.text, marginTop: 14, lineHeight: 1.35 }}>
          Every time you glance at an email or switch tabs, working memory stays stuck behind on the unfinished task.
        </div>
      </GlassCard>
      <Meter x={110} y={595} w={570} p={ramp(t, 3.0, Math.max(4, d - 4.0))} color={C.coral} label="COGNITIVE RESIDUE BUILDUP" h={28} />
      <Kick t={t} d={d} a="Why multitasking destroys IQ" b="Watch Episode 03 next →" />
    </HeroOr>
  </Drift>
);

/* ================= c7 · [SINGLE_OUTRO] ================= */

export const outro_ep03: React.FC<ShotProps> = ({ t, d }) => (
  <Drift t={t} d={d}>
    <M n="M02_pointing" t={t} x={380} />
    <GlassCard x={840} y={240} w={900} h={310} k={pop(t, 0.3)} accent={C.amber}>
      <div style={{ fontSize: 26, fontWeight: 900, color: C.amber }}>UP NEXT · EPISODE 03</div>
      <div style={{ fontSize: 48, fontWeight: 900, color: C.text, marginTop: 14 }}>The Attention Residue Trap</div>
      <div style={{ fontSize: 28, color: C.dim, marginTop: 14 }}>Why Multitasking Silently Shreds Your Effective IQ</div>
    </GlassCard>
    <S><Arrow x1={740} y1={395} x2={830} y2={395} p={ramp(t, 1.0, 0.8)} color={C.amber} /></S>
    <Kick t={t} d={d} a="Episode 03 continues the chain →" right />
  </Drift>
);

export const outro_signoff: React.FC<ShotProps> = ({ t, d }) => (
  <Drift t={t} d={d}>
    <M n="M10_victorious" t={t} x={430} />
    <Title x={1240} y={420} text="SEE YOU IN EPISODE 03." size={72} color={C.amber} k={pop(t, 0.3)} />
    <Tag x={1240} y={560} text="CURIOSHIFT" bg={C.teal} k={pop(t, 1.2)} size={42} />
  </Drift>
);

export const SHOTS: Record<string, React.FC<ShotProps>> = {
  hook_scroll, hook_vanish, hook_pain, hook_broken, hook_thermostat, hook_cost, hook_promise, hook_loop,
  myth_pleasure, vta_pump, berridge_split, berridge_proof, zombie_scroll, schultz_1997, schultz_prediction, schultz_cue, schultz_dip, skinner_ratio, slot_pull, rehook_drain,
  seesaw_intro, solomon_1974, seesaw_level, seesaw_cheap, gremlins_pain, seesaw_crash, volkow_d2, receptor_pruning, gray_world, earned_contrast, ice_rebound, steady_curve, rehook_detox_fail,
  tinbergen_eggs, decoy_egg, ancestral_dose, feed_dose, gloria_mark_span, span_drop, recovery_23, kushlev_alerts, kushlev_result, ward_2017, ward_desks, ward_cubes, rehook_reset,
  myth_zero, calibrate_contrast, morning_window, morning_contrast, intermittent_intro, coin_flip, coin_why, boredom_intro, sandi_mann, mann_creativity, boredom_apply, reset_summary,
  bridge_recap, bridge_habits, bridge_catch, bridge_ep03, outro_ep03, outro_signoff,
};
