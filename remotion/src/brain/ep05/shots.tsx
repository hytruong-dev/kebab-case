// Episode 05 "The Habit Loop: Why You Avoid Goals You Actually Love" — 60 shots
// Continuous flow without PART cards [TASTE-38], modular [BRIDGE_TRANSITION] + [SINGLE_OUTRO].
// All objects/characters come from Gemini assets in iconsImg.tsx [TASTE-35], animated with Drift + Kick + timed reveals.
import React from "react";
import { Arrow, BottomMascot, C, FONT, GlassCard, Hero, Pic, S, Stage, Tag, Title, lerp, pop, ramp, useHas } from "../kit";
import {
  AlarmButton, AudioBook, BasalLoop, BatteryLow, Book, Brain,
  Calendar66, ChargerPlug, Check, Clock, CoffeeCup, CortisolDrop,
  Cross, CueChain, CueLightning, EgoMirror, FistCelebrate, FlowWave,
  GuitarSketch, Lock, NotebookWindow, OscilloscopeFlat,
  PenNote, Phone, PlasticSwitch, PopcornBucket, QuietFolder, RadarEye,
  SofaCouch, TMaze, TwoDoors, TwoMinSand,
} from "../iconsImg";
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

/* ================= c1 · Why You Dodge Goals You Love ================= */

export const hook_loved_goal: React.FC<ShotProps> = ({ t, d }) => (
  <HeroOr n="H1_loved_goal_dodge" t={t} d={d} dim={0.22} fallback={<Stage mood="alert" t={t} d={d}><M n="M01_explaining" t={t} x={430} /></Stage>}>
    <Drift t={t} d={d} amt={0.11}>
      <Tag x={340} y={130} text="THE PASSION PARADOX" bg={C.amber} k={pop(t, 0.3)} size={28} />
      <Title x={120} y={240} align="left" text="GOALS YOU LOVE" k={pop(t, 0.5)} size={78} />
      <Sub x={430} y={325} text="App · Guitar · Art · Side Business" k={pop(t, 0.7)} color={C.dim} size={30} />
      <S><GuitarSketch x={1500} y={450} s={1.3} k={pop(t, 0.9)} /></S>
      <Kick t={t} d={d} a="Zero external pressure" b="100% self-chosen" right />
    </Drift>
  </HeroOr>
);

export const hook_thumb_hijack: React.FC<ShotProps> = ({ t, d }) => (
  <Drift t={t} d={d}>
    <M n="M06_distracted" t={t} x={390} />
    <Title x={1265} y={115} text="THUMB ON AUTOPILOT" k={pop(t, 0.35)} size={64} color={C.coral} />
    <S>
      <SofaCouch x={1100} y={470} s={1.15} k={pop(t, 0.6)} />
      <Phone x={1520} y={470} s={1.1} k={pop(t, 1.2)} />
    </S>
    <Kick t={t} d={d} a="Tapped feed before thinking" right />
  </Drift>
);

export const hook_shame_lie: React.FC<ShotProps> = ({ t, d }) => (
  <Drift t={t} d={d}>
    <M n="M04_overthinking" t={t} x={390} />
    <GlassCard x={820} y={180} w={920} h={310} k={pop(t, 0.4)} accent={C.coral}>
      <div style={{ fontSize: 26, fontWeight: 900, color: C.coral }}>THE FALSE GUILT STORY</div>
      <div style={{ fontSize: 44, fontWeight: 900, color: C.text, marginTop: 12, lineHeight: 1.3 }}>
        “If I truly loved this goal, starting would feel effortless.”
      </div>
    </GlassCard>
    <Kick t={t} d={d} a="Blames discipline" b="Misses neural wiring" right />
  </Drift>
);

export const hook_months_lost: React.FC<ShotProps> = ({ t, d }) => (
  <Drift t={t} d={d}>
    <Title x={960} y={110} text="MONTHS OF ENDLESS PREP" k={pop(t, 0.3)} size={66} color={C.coral} />
    <S>
      <Book x={600} y={450} s={1.15} k={pop(t, 0.6)} />
      <HArrow x={850} y={450} len={170} p={pop(t, 1.1)} color={C.coral} />
      <NotebookWindow x={1290} y={450} s={1.15} k={pop(t, 1.4)} />
    </S>
    <Kick t={t} d={d} a="100 tutorials watched" b="Page 1 still blank" />
  </Drift>
);

export const hook_basal_reveal: React.FC<ShotProps> = ({ t, d }) => (
  <Drift t={t} d={d}>
    <M n="M07_eureka" t={t} x={390} />
    <Title x={1265} y={115} text="NOT LAZY — AUTOMATED" k={pop(t, 0.35)} size={64} color={C.amber} />
    <S>
      <Brain x={1080} y={470} s={1.15} k={pop(t, 0.7)} />
      <BasalLoop x={1510} y={470} s={1.2} k={pop(t, 1.2)} t={t} />
    </S>
    <Kick t={t} d={d} a="Basal Ganglia locked avoidance in" right />
  </Drift>
);

export const hook_promise: React.FC<ShotProps> = ({ t, d }) => (
  <Drift t={t} d={d}>
    <M n="M02_pointing" t={t} x={390} />
    <Tag x={1280} y={125} text="EPISODE 05 · INSIDE THE LOOP" bg={C.teal} k={pop(t, 0.3)} size={34} />
    <S>
      <TMaze x={1020} y={430} s={0.9} k={pop(t, 0.6)} />
      <CortisolDrop x={1320} y={430} s={0.9} k={pop(t, 1.1)} />
      <CueChain x={1620} y={430} s={0.9} k={pop(t, 1.6)} />
    </S>
    <Sub x={1020} y={620} text="MIT Chunking" k={pop(t, 0.8)} color={C.amber} size={26} />
    <Sub x={1320} y={620} text="Passion Threat" k={pop(t, 1.3)} color={C.coral} size={26} />
    <Sub x={1620} y={620} text="Loop Rewriter" k={pop(t, 1.8)} color={C.teal} size={26} />
    <Kick t={t} d={d} a="Zero willpower tricks required" right />
  </Drift>
);

/* ================= c2 · MIT's Maze & Basal Ganglia Chunking ================= */

export const graybiel_lab_2005: React.FC<ShotProps> = ({ t, d }) => (
  <HeroOr n="H2_mit_basal_maze" t={t} d={d} dim={0.25} fallback={<Stage mood="mind" t={t} d={d}><S><TMaze x={960} y={480} s={1.5} k={1} /></S></Stage>}>
    <Drift t={t} d={d} amt={0.11}>
      <Tag x={960} y={125} text="MIT MCGOVERN INSTITUTE · ANN GRAYBIEL" bg={C.amber} k={pop(t, 0.35)} size={34} />
      <GlassCard x={115} y={240} w={660} h={310} k={pop(t, 0.9)} accent={C.amber}>
        <div style={{ fontSize: 30, fontWeight: 900, color: C.amber }}>NEURAL CHUNKING LAB</div>
        <div style={{ fontSize: 28, color: C.text, marginTop: 14, lineHeight: 1.4 }}>
          Wired micro-electrodes directly into brains navigating a T-shaped chocolate reward maze.
        </div>
      </GlassCard>
      <S><TMaze x={1440} y={500} s={1.35} k={pop(t, 1.1)} /></S>
      <Kick t={t} d={d} a="Live spike recordings" b="Nature / PNAS" right />
    </Drift>
  </HeroOr>
);

export const maze_day_one: React.FC<ShotProps> = ({ t, d }) => (
  <Drift t={t} d={d}>
    <M n="M01_explaining" t={t} x={390} />
    <Title x={1265} y={115} text="DAY 1: FULL CORTEX LOAD" k={pop(t, 0.35)} size={62} color={C.coral} />
    <HBar x={830} y={310} w={850} p={0.94 * ramp(t, 0.5, 1.8)} color={C.coral} label="Prefrontal Cortex Spike Rate" val="MAXED" />
    <HBar x={830} y={485} w={850} p={0.2 * ramp(t, 1.2, 2.2)} color={C.dim} label="Striatum Autopilot Share" val="LOW" />
    <Kick t={t} d={d} a="Every turn feels exhausting" right />
  </Drift>
);

export const maze_day_ten: React.FC<ShotProps> = ({ t, d }) => (
  <Drift t={t} d={d}>
    <Title x={960} y={110} text="WEEK 2: THINKING GOES SILENT" k={pop(t, 0.3)} size={64} color={C.teal} />
    <S>
      <OscilloscopeFlat x={660} y={465} s={1.3} k={pop(t, 0.7)} />
      <HArrow x={910} y={465} len={170} p={pop(t, 1.2)} color={C.teal} />
      <QuietFolder x={1280} y={465} s={1.2} k={pop(t, 1.5)} />
    </S>
    <Kick t={t} d={d} a="Start spike → Silent cruise → End spike" />
  </Drift>
);

export const graybiel_maze_chunk: React.FC<ShotProps> = ({ t, d }) => (
  <Drift t={t} d={d}>
    <M n="M02_pointing" t={t} x={390} />
    <GlassCard x={820} y={150} w={920} h={310} k={pop(t, 0.4)} accent={C.amber}>
      <div style={{ fontSize: 26, fontWeight: 900, color: C.amber }}>DORSOLATERAL STRIATUM</div>
      <div style={{ fontSize: 44, fontWeight: 900, color: C.text, marginTop: 10 }}>Click → Silent Macro → Chocolate</div>
      <div style={{ fontSize: 28, color: C.dim, marginTop: 12 }}>
        Fired at the start cue, went dark mid-maze, and fired again only at the payoff.
      </div>
    </GlassCard>
    <S><BasalLoop x={1290} y={620} s={1.1} k={pop(t, 1.1)} t={t} /></S>
    <Kick t={t} d={d} a="Routine runs without conscious thought" right />
  </Drift>
);

export const chunking_power_save: React.FC<ShotProps> = ({ t, d }) => (
  <Drift t={t} d={d}>
    <Tag x={960} y={120} text="NEURAL CHUNKING COMPRESSION" bg={C.teal} k={pop(t, 0.3)} size={36} />
    <GlassCard x={170} y={240} w={720} h={380} k={pop(t, 0.7)} accent={C.coral}>
      <div style={{ fontSize: 58, fontWeight: 900, color: C.coral }}>50 MICRO-STEPS</div>
      <div style={{ fontSize: 32, fontWeight: 800, color: C.text, marginTop: 16 }}>Heavy Cortex Burn</div>
      <div style={{ fontSize: 26, color: C.dim, marginTop: 12 }}>Slow, deliberate decisions at every second.</div>
    </GlassCard>
    <GlassCard x={1030} y={240} w={720} h={380} k={pop(t, 1.5)} accent={C.teal}>
      <div style={{ fontSize: 58, fontWeight: 900, color: C.teal }}>1 NEURAL MACRO</div>
      <div style={{ fontSize: 32, fontWeight: 800, color: C.text, marginTop: 16 }}>Basal Ganglia Cruise</div>
      <div style={{ fontSize: 26, color: C.dim, marginTop: 12 }}>Triggers cleanly in 200 milliseconds.</div>
    </GlassCard>
    <Kick t={t} d={d} a="50 steps → 1 automatic script" />
  </Drift>
);

export const chunking_blindspot: React.FC<ShotProps> = ({ t, d }) => (
  <Drift t={t} d={d}>
    <M n="M03_shocked" t={t} x={390} />
    <Title x={1265} y={115} text="NO MORAL COMPASS INSIDE" k={pop(t, 0.35)} size={62} color={C.coral} />
    <S>
      <Phone x={1080} y={465} s={1.15} k={pop(t, 0.7)} />
      <BasalLoop x={1490} y={465} s={1.2} k={pop(t, 1.3)} t={t} />
    </S>
    <Kick t={t} d={d} a="Chunks bad loops identically to good ones" right />
  </Drift>
);

export const wood_43_percent: React.FC<ShotProps> = ({ t, d }) => (
  <Drift t={t} d={d}>
    <M n="M01_explaining" t={t} x={390} />
    <GlassCard x={820} y={145} w={920} h={300} k={pop(t, 0.4)} accent={C.amber}>
      <div style={{ fontSize: 24, fontWeight: 900, color: C.amber }}>WENDY WOOD · USC (JPSP)</div>
      <div style={{ fontSize: 64, fontWeight: 900, color: C.text, marginTop: 8 }}>~43% ON AUTOPILOT</div>
      <div style={{ fontSize: 28, color: C.dim, marginTop: 10 }}>
        Nearly half of everyday actions repeat in the exact same context without deliberation.
      </div>
    </GlassCard>
    <HBar x={820} y={530} w={920} p={0.43 * ramp(t, 1.1, 2.2)} color={C.amber} label="DAILY ACTIONS DRIVEN BY HABIT" val="43%" />
    <Kick t={t} d={d} a="Almost half your life is scripted" right />
  </Drift>
);

export const wood_stale_popcorn: React.FC<ShotProps> = ({ t, d }) => (
  <Drift t={t} d={d}>
    <Title x={960} y={110} text="THE STALE POPCORN PROOF" k={pop(t, 0.3)} size={66} color={C.amber} />
    <S>
      <PopcornBucket x={640} y={465} s={1.3} k={pop(t, 0.6)} />
      <HArrow x={890} y={465} len={170} p={pop(t, 1.2)} color={C.amber} />
      <Brain x={1270} y={465} s={1.2} k={pop(t, 1.5)} />
    </S>
    <Sub x={960} y={675} text="Habitual cinema goers ate 70% as much stale 7-day popcorn purely on room cue" k={pop(t, 1.9)} color={C.dim} size={30} />
  </Drift>
);

export const tired_pfc_yield: React.FC<ShotProps> = ({ t, d }) => (
  <Drift t={t} d={d}>
    <M n="M08_burnout" t={t} x={390} />
    <Title x={1265} y={115} text="TIRED CEO HANDS OVER WHEEL" k={pop(t, 0.35)} size={58} color={C.coral} />
    <S>
      <BatteryLow x={1080} y={470} s={1.2} k={pop(t, 0.7)} />
      <BasalLoop x={1490} y={470} s={1.2} k={pop(t, 1.3)} t={t} />
    </S>
    <Kick t={t} d={d} a="Fatigue = Old chunks take over" right />
  </Drift>
);

export const striatum_energy_math: React.FC<ShotProps> = ({ t, d }) => (
  <Drift t={t} d={d}>
    <Title x={960} y={115} text="METABOLIC COST OF THINKING" k={pop(t, 0.3)} size={64} />
    <HBar x={380} y={300} w={1160} p={0.85 * ramp(t, 0.5, 1.5)} color={C.coral} label="Conscious Prefrontal Deliberation" val="~20% ENERGY" />
    <HBar x={380} y={480} w={1160} p={0.14 * ramp(t, 1.2, 2.2)} color={C.teal} label="Basal Ganglia Chunk Execution" val="NEAR FREE" />
    <Kick t={t} d={d} a="Evolution prefers cheap macros" />
  </Drift>
);

/* ================= c3 · The Cue Hijack & Dopamine Prediction ================= */

export const schultz_1997: React.FC<ShotProps> = ({ t, d }) => (
  <HeroOr n="H3_cue_hijack_wave" t={t} d={d} dim={0.25} fallback={<Stage mood="mind" t={t} d={d}><S><CueLightning x={960} y={480} s={1.5} k={1} t={t} /></S></Stage>}>
    <Drift t={t} d={d} amt={0.11}>
      <Tag x={960} y={125} text="WOLFRAM SCHULTZ (1997 · SCIENCE)" bg={C.amber} k={pop(t, 0.35)} size={36} />
      <GlassCard x={115} y={240} w={660} h={310} k={pop(t, 0.9)} accent={C.amber}>
        <div style={{ fontSize: 30, fontWeight: 900, color: C.amber }}>REWARD PREDICTION</div>
        <div style={{ fontSize: 28, color: C.text, marginTop: 14, lineHeight: 1.4 }}>
          Measured single dopamine neurons firing inside the brain before and during juice delivery.
        </div>
      </GlassCard>
      <S><CueLightning x={1440} y={500} s={1.35} k={pop(t, 1.1)} t={t} /></S>
      <Kick t={t} d={d} a="Timing shifted everything" b="Cue steals spike" right />
    </Drift>
  </HeroOr>
);

export const schultz_cue_shift: React.FC<ShotProps> = ({ t, d }) => (
  <Drift t={t} d={d}>
    <Title x={960} y={115} text="DOPAMINE MIGRATES TO THE CUE" k={pop(t, 0.3)} size={62} color={C.amber} />
    <HBar x={380} y={300} w={1160} p={0.35 * ramp(t, 0.5, 1.4)} color={C.dim} label="Reward Receipt (After Learning)" val="FLAT" />
    <HBar x={380} y={480} w={1160} p={0.95 * ramp(t, 1.2, 2.2)} color={C.amber} label="Flash of Predictive Cue" val="MASSIVE SPIKE" />
    <Kick t={t} d={d} a="Spike fires BEFORE you act" />
  </Drift>
);

export const cue_craving_bridge: React.FC<ShotProps> = ({ t, d }) => (
  <Drift t={t} d={d}>
    <M n="M02_pointing" t={t} x={390} />
    <Title x={1265} y={115} text="THE ELECTRICAL CRAVING ITCH" k={pop(t, 0.35)} size={58} color={C.amber} />
    <S>
      <CueLightning x={1060} y={470} s={1.15} k={pop(t, 0.7)} t={t} />
      <HArrow x={1240} y={470} len={130} p={pop(t, 1.1)} color={C.amber} />
      <CueChain x={1540} y={470} s={1.15} k={pop(t, 1.4)} />
    </S>
    <Kick t={t} d={d} a="Demands closure of the loop" right />
  </Drift>
);

export const schultz_rpe_crash: React.FC<ShotProps> = ({ t, d }) => (
  <Drift t={t} d={d}>
    <M n="M05_panicked" t={t} x={390} />
    <Title x={1265} y={115} text="DENIED PAYOFF = CRASH" k={pop(t, 0.35)} size={62} color={C.coral} />
    <HBar x={830} y={320} w={850} p={lerp(0.9, 0.08, ramp(t, 0.7, 2.1))} color={C.coral} label="Dopamine Below Baseline (RPE Drop)" val="DREAD" />
    <Kick t={t} d={d} a="Reads as sudden boredom or restlessness" right />
  </Drift>
);

export const four_hidden_cues: React.FC<ShotProps> = ({ t, d }) => (
  <Drift t={t} d={d}>
    <Tag x={960} y={115} text="4 INVISIBLE HABIT TRIGGERS (WOOD)" bg={C.teal} k={pop(t, 0.3)} size={36} />
    <S>
      <SofaCouch x={420} y={420} s={0.9} k={pop(t, 0.6)} />
      <Clock x={780} y={420} s={0.95} k={pop(t, 1.0)} m={Math.round(t * 16) % 60} />
      <CortisolDrop x={1140} y={420} s={0.9} k={pop(t, 1.4)} />
      <CueChain x={1500} y={420} s={0.95} k={pop(t, 1.8)} />
    </S>
    <Sub x={420} y={605} text="1. Place" k={pop(t, 0.8)} color={C.amber} size={28} />
    <Sub x={780} y={605} text="2. Time" k={pop(t, 1.2)} color={C.teal} size={28} />
    <Sub x={1140} y={605} text="3. Mood" k={pop(t, 1.6)} color={C.coral} size={28} />
    <Sub x={1500} y={605} text="4. Prior Action" k={pop(t, 2.0)} color={C.amber} size={28} />
    <Kick t={t} d={d} a="Triggers fire even with phone silent" />
  </Drift>
);

export const couch_trigger_example: React.FC<ShotProps> = ({ t, d }) => (
  <Drift t={t} d={d}>
    <M n="M06_distracted" t={t} x={390} />
    <GlassCard x={820} y={160} w={920} h={300} k={pop(t, 0.4)} accent={C.coral}>
      <div style={{ fontSize: 26, fontWeight: 900, color: C.coral }}>8:00 PM LIVING ROOM COUCH</div>
      <div style={{ fontSize: 44, fontWeight: 900, color: C.text, marginTop: 10 }}>Silent Slot-Machine Lever</div>
      <div style={{ fontSize: 28, color: C.dim, marginTop: 12 }}>
        The room cushion itself fires the loop even without a single notification buzz.
      </div>
    </GlassCard>
    <S><SofaCouch x={1290} y={615} s={1.15} k={pop(t, 1.0)} /></S>
    <Kick t={t} d={d} a="Context pulls you automatically" right />
  </Drift>
);

export const cue_blind_willpower: React.FC<ShotProps> = ({ t, d }) => (
  <Drift t={t} d={d}>
    <Title x={960} y={110} text="WILLPOWER VS WIRED REFLEX" k={pop(t, 0.3)} size={66} color={C.coral} />
    <S>
      <CueLightning x={660} y={465} s={1.25} k={pop(t, 0.6)} t={t} />
      <HArrow x={890} y={465} len={170} p={pop(t, 1.1)} color={C.coral} />
      <Cross x={1260} y={465} s={1.5} k={pop(t, 1.4)} />
    </S>
    <Kick t={t} d={d} a="Like yelling at a knee-jerk reflex" />
  </Drift>
);

export const friction_20s_rule: React.FC<ShotProps> = ({ t, d }) => (
  <Drift t={t} d={d}>
    <M n="M07_eureka" t={t} x={390} />
    <GlassCard x={820} y={150} w={920} h={300} k={pop(t, 0.4)} accent={C.teal}>
      <div style={{ fontSize: 24, fontWeight: 900, color: C.teal }}>SHAWN ACHOR · ACTIVATION ENERGY</div>
      <div style={{ fontSize: 56, fontWeight: 900, color: C.text, marginTop: 8 }}>THE 20-SECOND RULE</div>
      <div style={{ fontSize: 28, color: C.dim, marginTop: 12 }}>
        Adding just 20 seconds of friction collapses unconscious loops immediately.
      </div>
    </GlassCard>
    <HBar x={820} y={530} w={920} p={lerp(0.95, 0.15, ramp(t, 1.1, 2.2))} color={C.teal} label="AUTOPILOT TRIGGER RATE (+20S FRICTION)" val="COLLAPSED" />
    <Kick t={t} d={d} a="Tiny distance breaks reflex" right />
  </Drift>
);

export const twenty_sec_example: React.FC<ShotProps> = ({ t, d }) => (
  <Drift t={t} d={d}>
    <M n="M02_pointing" t={t} x={390} />
    <Title x={1265} y={115} text="CHARGER IN THE KITCHEN" k={pop(t, 0.35)} size={62} color={C.teal} />
    <S>
      <ChargerPlug x={1080} y={470} s={1.25} k={pop(t, 0.7)} />
      <Check x={1490} y={470} s={1.55} k={pop(t, 1.3)} />
    </S>
    <Kick t={t} d={d} a="Reflex becomes a skipped decision" right />
  </Drift>
);

export const ward_phone_drain: React.FC<ShotProps> = ({ t, d }) => (
  <Drift t={t} d={d}>
    <Title x={960} y={110} text="UT AUSTIN · BRAIN DRAIN (2017)" k={pop(t, 0.3)} size={62} color={C.coral} />
    <HBar x={380} y={300} w={1160} p={0.38 * ramp(t, 0.5, 1.4)} color={C.coral} label="Phone Face-Down On Desk (Silent)" val="DRAINED RAM" />
    <HBar x={380} y={480} w={1160} p={0.92 * ramp(t, 1.2, 2.1)} color={C.teal} label="Phone Parked In Another Room" val="PEAK FOCUS" />
    <Kick t={t} d={d} a="Adrian Ward: Sight alone triggers micro-urge" />
  </Drift>
);

export const cue_stack_hidden: React.FC<ShotProps> = ({ t, d }) => (
  <Drift t={t} d={d}>
    <M n="M04_overthinking" t={t} x={390} />
    <Title x={1265} y={115} text="4 PM FATIGUE = INTERNAL CUE" k={pop(t, 0.35)} size={56} color={C.amber} />
    <S>
      <Clock x={1080} y={470} s={1.1} k={pop(t, 0.7)} m={Math.round(t * 15) % 60} red />
      <BatteryLow x={1490} y={470} s={1.2} k={pop(t, 1.3)} />
    </S>
    <Kick t={t} d={d} a="Mood drops silently launch old apps" right />
  </Drift>
);

/* ================= c4 · Identity Threat: Why Passion Triggers Avoidance ================= */

export const rehook_love_paradox: React.FC<ShotProps> = ({ t, d }) => (
  <HeroOr n="H4_identity_shield" t={t} d={d} dim={0.26} fallback={<Stage mood="alert" t={t} d={d}><M n="M03_shocked" t={t} x={430} /></Stage>}>
    <Drift t={t} d={d} amt={0.11}>
      <Tag x={960} y={125} text="RE-HOOK · THE PASSION TRAP" bg={C.coral} k={pop(t, 0.35)} size={34} />
      <GlassCard x={115} y={240} w={660} h={310} k={pop(t, 0.9)} accent={C.coral}>
        <div style={{ fontSize: 30, fontWeight: 900, color: C.coral }}>ZERO DISTRACTIONS, STILL STUCK</div>
        <div style={{ fontSize: 28, color: C.text, marginTop: 14, lineHeight: 1.4 }}>
          Why do you avoid the exact creative project you genuinely love—even with your phone locked away?
        </div>
      </GlassCard>
      <S><EgoMirror x={1450} y={500} s={1.3} k={pop(t, 1.1)} /></S>
      <Kick t={t} d={d} a="Passion raises emotional stakes" right />
    </Drift>
  </HeroOr>
);

export const stakes_too_high: React.FC<ShotProps> = ({ t, d }) => (
  <Drift t={t} d={d}>
    <Tag x={960} y={120} text="WHY CHORES FEEL EASIER THAN PASSION" bg={C.amber} k={pop(t, 0.3)} size={36} />
    <GlassCard x={170} y={240} w={720} h={380} k={pop(t, 0.7)} accent={C.teal}>
      <div style={{ fontSize: 52, fontWeight: 900, color: C.teal }}>ORDINARY CHORE</div>
      <div style={{ fontSize: 32, fontWeight: 800, color: C.text, marginTop: 16 }}>Zero Ego Risk</div>
      <div style={{ fontSize: 26, color: C.dim, marginTop: 12 }}>Bad laundry never questions who you are.</div>
    </GlassCard>
    <GlassCard x={1030} y={240} w={720} h={380} k={pop(t, 1.5)} accent={C.coral}>
      <div style={{ fontSize: 52, fontWeight: 900, color: C.coral }}>LOVED GOAL</div>
      <div style={{ fontSize: 32, fontWeight: 800, color: C.text, marginTop: 16 }}>100% Identity Stakes</div>
      <div style={{ fontSize: 26, color: C.dim, marginTop: 12 }}>Mediocre results feel like a verdict on you.</div>
    </GlassCard>
    <Kick t={t} d={d} a="Higher love = Higher amygdala alarm" />
  </Drift>
);

export const identity_threat_pain: React.FC<ShotProps> = ({ t, d }) => (
  <Drift t={t} d={d}>
    <M n="M05_panicked" t={t} x={390} />
    <Title x={1265} y={115} text="THE IDENTITY VERDICT FEAR" k={pop(t, 0.35)} size={58} color={C.coral} />
    <S>
      <EgoMirror x={1080} y={470} s={1.2} k={pop(t, 0.7)} />
      <AlarmButton x={1490} y={470} s={1.2} k={pop(t, 1.3)} />
    </S>
    <Kick t={t} d={d} a="'What if my best isn't good enough?'" right />
  </Drift>
);

export const micro_cortisol_cue: React.FC<ShotProps> = ({ t, d }) => (
  <Drift t={t} d={d}>
    <Title x={960} y={110} text="BLANK PAGE = TAGGED THREAT CUE" k={pop(t, 0.3)} size={62} color={C.coral} />
    <S>
      <NotebookWindow x={640} y={465} s={1.2} k={pop(t, 0.6)} />
      <HArrow x={890} y={465} len={170} p={pop(t, 1.2)} color={C.coral} />
      <CortisolDrop x={1270} y={465} s={1.3} k={pop(t, 1.5)} />
    </S>
    <Kick t={t} d={d} a="Micro-cortisol fires before typing word 1" />
  </Drift>
);

export const relief_loop_switch: React.FC<ShotProps> = ({ t, d }) => (
  <Drift t={t} d={d}>
    <M n="M06_distracted" t={t} x={390} />
    <Title x={1265} y={115} text="INSTANT RELIEF ESCAPE" k={pop(t, 0.35)} size={64} color={C.amber} />
    <S>
      <CortisolDrop x={1050} y={470} s={1.1} k={pop(t, 0.6)} />
      <HArrow x={1230} y={470} len={130} p={pop(t, 1.1)} color={C.amber} />
      <Phone x={1520} y={470} s={1.1} k={pop(t, 1.4)} />
    </S>
    <Kick t={t} d={d} a="Brain flees tension in 2 seconds" right />
  </Drift>
);

export const shame_relief_cycle: React.FC<ShotProps> = ({ t, d }) => (
  <Drift t={t} d={d}>
    <M n="M08_burnout" t={t} x={390} />
    <Title x={1265} y={115} text="RELIEF STAMPS THE DODGE" k={pop(t, 0.35)} size={62} color={C.coral} />
    <HBar x={830} y={320} w={850} p={ramp(t, 0.6, 2.0)} color={C.coral} label="Avoidance Habit Strength" val="REINFORCED" />
    <Kick t={t} d={d} a="5-min anxiety drop wires procrastination" right />
  </Drift>
);

export const predictable_win_trap: React.FC<ShotProps> = ({ t, d }) => (
  <Drift t={t} d={d}>
    <Title x={960} y={115} text="UNCERTAIN ART VS GUARANTEED HIT" k={pop(t, 0.3)} size={60} color={C.amber} />
    <HBar x={380} y={300} w={1160} p={0.24 * ramp(t, 0.5, 1.4)} color={C.teal} label="Hard Mastery Goal (Payoff Weeks Away)" val="UNCERTAIN" />
    <HBar x={380} y={480} w={1160} p={0.96 * ramp(t, 1.2, 2.1)} color={C.coral} label="Mindless Scroll (Instant Zero-Risk Hit)" val="3 SECONDS" />
    <Kick t={t} d={d} a="Striatum picks predictable relief" />
  </Drift>
);

export const brewer_craving_study: React.FC<ShotProps> = ({ t, d }) => (
  <Drift t={t} d={d}>
    <M n="M01_explaining" t={t} x={390} />
    <GlassCard x={820} y={150} w={920} h={300} k={pop(t, 0.4)} accent={C.amber}>
      <div style={{ fontSize: 24, fontWeight: 900, color: C.amber }}>JUDSON BREWER · BROWN UNIVERSITY</div>
      <div style={{ fontSize: 46, fontWeight: 900, color: C.text, marginTop: 10 }}>Outdated Reward Memory</div>
      <div style={{ fontSize: 28, color: C.dim, marginTop: 12 }}>
        We repeat dead loops because the brain remembers an old relief score, not today's hollow feeling.
      </div>
    </GlassCard>
    <S><RadarEye x={1290} y={615} s={1.1} k={pop(t, 1.0)} /></S>
    <Kick t={t} d={d} a="Memory score lags behind reality" right />
  </Drift>
);

export const guilt_feeds_loop: React.FC<ShotProps> = ({ t, d }) => (
  <Drift t={t} d={d}>
    <Title x={960} y={110} text="GUILT FEEDS TOMORROW'S LOOP" k={pop(t, 0.3)} size={64} color={C.coral} />
    <S>
      <CortisolDrop x={640} y={465} s={1.15} k={pop(t, 0.6)} />
      <HArrow x={890} y={465} len={170} p={pop(t, 1.1)} color={C.coral} />
      <BasalLoop x={1270} y={465} s={1.25} k={pop(t, 1.4)} t={t} />
    </S>
    <Kick t={t} d={d} a="Self-hate creates the next stress cue" />
  </Drift>
);

export const delete_myth: React.FC<ShotProps> = ({ t, d }) => (
  <Drift t={t} d={d}>
    <M n="M02_pointing" t={t} x={390} />
    <Title x={1265} y={115} text="CANNOT ERASE — ONLY OVERWRITE" k={pop(t, 0.35)} size={56} color={C.amber} />
    <S>
      <Lock x={1080} y={470} s={1.2} k={pop(t, 0.7)} />
      <CueChain x={1490} y={470} s={1.2} k={pop(t, 1.3)} />
    </S>
    <Kick t={t} d={d} a="Swap the middle routine, keep the cue" right />
  </Drift>
);

export const perfection_shield: React.FC<ShotProps> = ({ t, d }) => (
  <Drift t={t} d={d}>
    <M n="M04_overthinking" t={t} x={390} />
    <GlassCard x={820} y={165} w={920} h={310} k={pop(t, 0.4)} accent={C.coral}>
      <div style={{ fontSize: 24, fontWeight: 900, color: C.coral }}>SAFE ILLUSION VS REAL EXPOSURE</div>
      <div style={{ fontSize: 42, fontWeight: 900, color: C.text, marginTop: 12, lineHeight: 1.35 }}>
        Planning forever feels safe; shipping imperfect work exposes your skill to reality.
      </div>
    </GlassCard>
    <Kick t={t} d={d} a="Perfectionism = Camouflaged shield" right />
  </Drift>
);

/* ================= c5 · The 3-Step Habit Loop Rewriter ================= */

export const rehook_rewriter: React.FC<ShotProps> = ({ t, d }) => (
  <HeroOr n="H5_loop_rewriter" t={t} d={d} dim={0.25} fallback={<Stage mood="lab" t={t} d={d}><S><CueChain x={960} y={480} s={1.5} k={1} /></S></Stage>}>
    <Drift t={t} d={d} amt={0.11}>
      <Tag x={960} y={125} text="LATE RE-HOOK · THE HABIT REWRITER" bg={C.teal} k={pop(t, 0.35)} size={34} />
      <GlassCard x={115} y={240} w={660} h={310} k={pop(t, 0.9)} accent={C.teal}>
        <div style={{ fontSize: 30, fontWeight: 900, color: C.teal }}>OVERWRITE WITHOUT WILLPOWER</div>
        <div style={{ fontSize: 28, color: C.text, marginTop: 14, lineHeight: 1.4 }}>
          How do you reprogram an entrenched avoidance loop for a goal you love starting tonight?
        </div>
      </GlassCard>
      <S><CueChain x={1450} y={500} s={1.3} k={pop(t, 1.1)} /></S>
      <Kick t={t} d={d} a="Keep Cue · Swap Routine" right />
    </Drift>
  </HeroOr>
);

export const golden_rule_overview: React.FC<ShotProps> = ({ t, d }) => (
  <Drift t={t} d={d}>
    <Tag x={960} y={115} text="THE GOLDEN RULE OF HABIT CHANGE" bg={C.amber} k={pop(t, 0.3)} size={36} />
    <S>
      <CueLightning x={460} y={425} s={1.1} k={pop(t, 0.6)} t={t} />
      <TwoMinSand x={960} y={425} s={1.1} k={pop(t, 1.2)} />
      <FistCelebrate x={1460} y={425} s={1.1} k={pop(t, 1.8)} />
    </S>
    <Sub x={460} y={625} text="1. Keep Existing Cue" k={pop(t, 0.8)} color={C.amber} size={30} />
    <Sub x={960} y={625} text="2. 2-Min Micro Entry" k={pop(t, 1.4)} color={C.teal} size={30} />
    <Sub x={1460} y={625} text="3. 60s Wired Reward" k={pop(t, 2.0)} color={C.amber} size={30} />
    <Kick t={t} d={d} a="Hijack existing hardware" />
  </Drift>
);

export const step1_keep_cue: React.FC<ShotProps> = ({ t, d }) => (
  <Drift t={t} d={d}>
    <M n="M07_eureka" t={t} x={390} />
    <Tag x={1280} y={125} text="STEP 1 · ANCHOR TO AN EXISTING CUE" bg={C.amber} k={pop(t, 0.35)} size={34} />
    <S>
      <CoffeeCup x={1080} y={470} s={1.2} k={pop(t, 0.7)} />
      <HArrow x={1240} y={470} len={130} p={pop(t, 1.2)} color={C.teal} />
      <GuitarSketch x={1530} y={470} s={1.1} k={pop(t, 1.5)} />
    </S>
    <Kick t={t} d={d} a="Ride reliable morning or desk cues" right />
  </Drift>
);

export const cue_stacking_card: React.FC<ShotProps> = ({ t, d }) => (
  <Drift t={t} d={d}>
    <M n="M01_explaining" t={t} x={390} />
    <GlassCard x={820} y={165} w={920} h={310} k={pop(t, 0.4)} accent={C.teal}>
      <div style={{ fontSize: 24, fontWeight: 900, color: C.teal }}>HABIT STACKING SCRIPT</div>
      <div style={{ fontSize: 38, fontWeight: 900, color: C.text, marginTop: 14, lineHeight: 1.35 }}>
        “After I pour my morning coffee, I immediately open one draft for ten minutes.”
      </div>
    </GlassCard>
    <S><CoffeeCup x={1110} y={615} s={1.05} k={pop(t, 1.0)} /><PenNote x={1490} y={615} s={1.1} k={pop(t, 1.5)} /></S>
    <Kick t={t} d={d} a="Zero willpower negotiation" right />
  </Drift>
);

export const step2_two_min_bypass: React.FC<ShotProps> = ({ t, d }) => (
  <Drift t={t} d={d}>
    <M n="M02_pointing" t={t} x={390} />
    <Title x={1265} y={115} text="SHRINK BELOW THREAT RADAR" k={pop(t, 0.35)} size={58} color={C.teal} />
    <S>
      <TwoMinSand x={1080} y={470} s={1.25} k={pop(t, 0.7)} />
      <Check x={1490} y={470} s={1.55} k={pop(t, 1.3)} />
    </S>
    <Kick t={t} d={d} a="2 messy minutes · 50 awful words" right />
  </Drift>
);

export const zeigarnik_momentum: React.FC<ShotProps> = ({ t, d }) => (
  <Drift t={t} d={d}>
    <Title x={960} y={110} text="SNEAK PAST THE GATEKEEPER" k={pop(t, 0.3)} size={66} color={C.teal} />
    <S>
      <TwoDoors x={660} y={465} s={1.25} k={pop(t, 0.6)} />
      <HArrow x={910} y={465} len={170} p={pop(t, 1.1)} color={C.teal} />
      <FlowWave x={1280} y={465} s={1.35} k={pop(t, 1.4)} />
    </S>
    <Kick t={t} d={d} a="Once started, momentum takes over" />
  </Drift>
);

export const step3_temptation_bundle: React.FC<ShotProps> = ({ t, d }) => (
  <Drift t={t} d={d}>
    <M n="M07_eureka" t={t} x={390} />
    <Tag x={1280} y={125} text="STEP 3 · TEMPTATION BUNDLING" bg={C.amber} k={pop(t, 0.35)} size={36} />
    <GlassCard x={820} y={205} w={920} h={280} k={pop(t, 0.6)} accent={C.amber}>
      <div style={{ fontSize: 24, fontWeight: 900, color: C.amber }}>KATY MILKMAN · WHARTON (2014)</div>
      <div style={{ fontSize: 42, fontWeight: 900, color: C.text, marginTop: 10 }}>
        Pair Effortful Work + Guilty-Pleasure Audio
      </div>
    </GlassCard>
    <S><AudioBook x={1290} y={625} s={1.1} k={pop(t, 1.1)} /></S>
    <Kick t={t} d={d} a="Borrow instant reward for hard loops" right />
  </Drift>
);

export const milkman_51_stat: React.FC<ShotProps> = ({ t, d }) => (
  <Drift t={t} d={d}>
    <Title x={960} y={115} text="WHARTON RANDOMIZED TRIAL" k={pop(t, 0.3)} size={64} color={C.teal} />
    <HBar x={380} y={300} w={1160} p={0.51 * ramp(t, 0.5, 1.5)} color={C.dim} label="Control Group (Willpower Only)" val="BASELINE" />
    <HBar x={380} y={480} w={1160} p={0.94 * ramp(t, 1.1, 2.1)} color={C.teal} label="Temptation Bundled Group" val="+51% VISITS" />
    <Kick t={t} d={d} a="51% higher follow-through automatically" />
  </Drift>
);

export const fogg_shine_tag: React.FC<ShotProps> = ({ t, d }) => (
  <Drift t={t} d={d}>
    <M n="M10_victorious" t={t} x={390} />
    <Title x={1265} y={115} text="TAG DOPAMINE IN 60 SECONDS" k={pop(t, 0.35)} size={58} color={C.amber} />
    <S>
      <FistCelebrate x={1080} y={470} s={1.25} k={pop(t, 0.7)} />
      <CoffeeCup x={1490} y={470} s={1.1} k={pop(t, 1.3)} />
    </S>
    <Kick t={t} d={d} a="BJ Fogg: Immediate win wires striatum" right />
  </Drift>
);

export const brewer_update_value: React.FC<ShotProps> = ({ t, d }) => (
  <Drift t={t} d={d}>
    <M n="M01_explaining" t={t} x={390} />
    <Title x={1265} y={115} text="UPDATE DEAD SCROLL SCORE" k={pop(t, 0.35)} size={58} color={C.teal} />
    <S><RadarEye x={1280} y={470} s={1.45} k={pop(t, 0.8)} /></S>
    <Kick t={t} d={d} a="Notice eye strain → Score drops to 0" right />
  </Drift>
);

export const lally_66_days: React.FC<ShotProps> = ({ t, d }) => (
  <Drift t={t} d={d}>
    <Title x={960} y={110} text="THE 21-DAY MYTH DEBUNKED (UCL)" k={pop(t, 0.3)} size={62} color={C.amber} />
    <S>
      <Calendar66 x={640} y={465} s={1.25} k={pop(t, 0.6)} />
      <HArrow x={890} y={465} len={170} p={pop(t, 1.2)} color={C.teal} />
      <Check x={1270} y={465} s={1.55} k={pop(t, 1.5)} />
    </S>
    <Kick t={t} d={d} a="Lally (2009): ~66 days average" b="1 miss = 0% damage" />
  </Drift>
);

export const never_miss_twice: React.FC<ShotProps> = ({ t, d }) => (
  <Drift t={t} d={d}>
    <M n="M02_pointing" t={t} x={390} />
    <GlassCard x={820} y={160} w={920} h={310} k={pop(t, 0.4)} accent={C.teal}>
      <div style={{ fontSize: 26, fontWeight: 900, color: C.teal }}>RECOVERY RULE</div>
      <div style={{ fontSize: 56, fontWeight: 900, color: C.text, marginTop: 10 }}>NEVER MISS TWICE.</div>
      <div style={{ fontSize: 28, color: C.dim, marginTop: 12 }}>
        One tired slip leaves zero dent—only three straight nights of guilt rebuild the old rut.
      </div>
    </GlassCard>
    <S><Calendar66 x={1290} y={620} s={1.05} k={pop(t, 1.0)} /></S>
    <Kick t={t} d={d} a="Reset next day with zero drama" right />
  </Drift>
);

export const environment_design: React.FC<ShotProps> = ({ t, d }) => (
  <Drift t={t} d={d}>
    <Title x={960} y={110} text="MAKE GOOD CUES OBVIOUS" k={pop(t, 0.3)} size={66} color={C.teal} />
    <S>
      <GuitarSketch x={640} y={465} s={1.25} k={pop(t, 0.6)} />
      <NotebookWindow x={1270} y={465} s={1.2} k={pop(t, 1.2)} />
    </S>
    <Kick t={t} d={d} a="Guitar in hallway · Sketchbook open" />
  </Drift>
);

export const loop_rewired_win: React.FC<ShotProps> = ({ t, d }) => (
  <Drift t={t} d={d}>
    <M n="M10_victorious" t={t} x={390} />
    <Title x={1265} y={115} text="PASSION RUNS ON AUTOPILOT" k={pop(t, 0.35)} size={58} color={C.teal} />
    <S>
      <BasalLoop x={1080} y={470} s={1.2} k={pop(t, 0.7)} t={t} />
      <Check x={1490} y={470} s={1.55} k={pop(t, 1.3)} />
    </S>
    <Kick t={t} d={d} a="Craving flips toward deep work" right />
  </Drift>
);

/* ================= c6 · [BRIDGE_TRANSITION] -> Episode 06 ================= */

export const bridge_s1_chain: React.FC<ShotProps> = ({ t, d }) => (
  <Drift t={t} d={d}>
    <M n="M01_explaining" t={t} x={390} />
    <GlassCard x={820} y={160} w={920} h={310} k={pop(t, 0.4)} accent={C.amber}>
      <div style={{ fontSize: 24, fontWeight: 900, color: C.amber }}>SEASON 1 MAP · EP01–03</div>
      <div style={{ fontSize: 38, fontWeight: 900, color: C.text, marginTop: 14, lineHeight: 1.4 }}>
        EP01 Fear Trigger · EP02 Dopamine Crash · EP03 Attention Residue
      </div>
    </GlassCard>
    <Kick t={t} d={d} a="First 3 brain glitches mapped" right />
  </Drift>
);

export const bridge_ep04_ep05: React.FC<ShotProps> = ({ t, d }) => (
  <Drift t={t} d={d}>
    <Title x={960} y={115} text="EP04 PARALYSIS + EP05 HABIT LOOP" k={pop(t, 0.3)} size={58} color={C.teal} />
    <S>
      <TwoDoors x={640} y={465} s={1.2} k={pop(t, 0.6)} />
      <HArrow x={890} y={465} len={170} p={pop(t, 1.1)} color={C.teal} />
      <CueChain x={1270} y={465} s={1.25} k={pop(t, 1.4)} />
    </S>
    <Kick t={t} d={d} a="Decisions shrunk · Routines rewritten" />
  </Drift>
);

export const bridge_one_problem: React.FC<ShotProps> = ({ t, d }) => (
  <Drift t={t} d={d}>
    <M n="M05_panicked" t={t} x={390} />
    <Title x={1265} y={115} text="WHAT IF HARDWARE FEELS FRIED?" k={pop(t, 0.35)} size={54} color={C.coral} />
    <S>
      <BatteryLow x={1080} y={470} s={1.2} k={pop(t, 0.7)} />
      <Brain x={1490} y={470} s={1.2} k={pop(t, 1.3)} />
    </S>
    <Kick t={t} d={d} a="Receptors & focus circuits still depleted" right />
  </Drift>
);

export const bridge_plasticity_clue: React.FC<ShotProps> = ({ t, d }) => (
  <Drift t={t} d={d}>
    <Title x={960} y={110} text="ADULT SYNAPSES NEED 2 SWITCHES" k={pop(t, 0.3)} size={60} color={C.amber} />
    <S>
      <PlasticSwitch x={640} y={465} s={1.25} k={pop(t, 0.6)} />
      <HArrow x={890} y={465} len={170} p={pop(t, 1.1)} color={C.teal} />
      <Brain x={1270} y={465} s={1.2} k={pop(t, 1.4)} />
    </S>
    <Kick t={t} d={d} a="Focused chemical tag + Offline replay" />
  </Drift>
);

export const bridge_ep06: React.FC<ShotProps> = ({ t, d }) => (
  <HeroOr n="H6_plasticity_bridge" t={t} d={d} dim={0.22} fallback={<Stage mood="warm" t={t} d={d}><M n="M02_pointing" t={t} x={430} /></Stage>}>
    <Drift t={t} d={d} amt={0.11}>
      <Tag x={960} y={130} text="SEASON 1 FINALE: EPISODE 06" bg={C.teal} k={pop(t, 0.35)} size={34} />
      <GlassCard x={110} y={240} w={650} h={310} k={pop(t, 0.9)} accent={C.teal}>
        <div style={{ fontSize: 30, fontWeight: 900, color: C.teal }}>7-DAY NEUROPLASTICITY RESET</div>
        <div style={{ fontSize: 28, color: C.text, marginTop: 14, lineHeight: 1.4 }}>
          Rebuild baseline dopamine, unlock adult synaptic rewiring, and lock gains via 20× sleep replay.
        </div>
      </GlassCard>
      <S><PlasticSwitch x={1480} y={500} s={1.2} k={pop(t, 1.2)} /></S>
      <Kick t={t} d={d} a="Next Finale: Episode 06" right />
    </Drift>
  </HeroOr>
);

export const bridge_mega_teaser: React.FC<ShotProps> = ({ t, d }) => (
  <Drift t={t} d={d}>
    <M n="M07_eureka" t={t} x={390} />
    <GlassCard x={820} y={165} w={920} h={310} k={pop(t, 0.4)} accent={C.amber}>
      <div style={{ fontSize: 24, fontWeight: 900, color: C.amber }}>COMPLETE SEASON 1 BLUEPRINT</div>
      <div style={{ fontSize: 44, fontWeight: 900, color: C.text, marginTop: 12 }}>
        6 Episodes · 1 Complete Brain Manual
      </div>
    </GlassCard>
    <Kick t={t} d={d} a="Every lever connected end to end" right />
  </Drift>
);

/* ================= c7 · [SINGLE_OUTRO] ================= */

export const outro_card: React.FC<ShotProps> = ({ t, d }) => (
  <Drift t={t} d={d}>
    <M n="M02_pointing" t={t} x={390} />
    <HArrow x={670} y={320} len={130} p={pop(t, 0.4)} color={C.teal} />
    <GlassCard x={830} y={180} w={920} h={320} k={pop(t, 0.6)} accent={C.teal}>
      <div style={{ fontSize: 24, fontWeight: 900, color: C.teal }}>SEASON 1 FINALE · EPISODE 06</div>
      <div style={{ fontSize: 48, fontWeight: 900, color: C.text, marginTop: 10 }}>The 7-Day Neuroplasticity Reset</div>
      <div style={{ fontSize: 28, color: C.dim, marginTop: 12 }}>Rewire Focus & Dopamine From the Cellular Level Up</div>
    </GlassCard>
    <Kick t={t} d={d} a="Watch Season 1 Finale →" right />
  </Drift>
);

export const outro_end: React.FC<ShotProps> = ({ t, d }) => (
  <Drift t={t} d={d}>
    <M n="M10_victorious" t={t} x={410} />
    <Title x={1220} y={280} text="SEE YOU IN EPISODE 06." k={pop(t, 0.3)} size={72} color={C.amber} />
    <Tag x={1220} y={450} text="CURIOSHIFT" bg={C.teal} k={pop(t, 0.9)} size={36} />
  </Drift>
);

export const SHOTS: Record<string, React.FC<ShotProps>> = {
  hook_loved_goal, hook_thumb_hijack, hook_shame_lie, hook_months_lost, hook_basal_reveal, hook_promise,
  graybiel_lab_2005, maze_day_one, maze_day_ten, graybiel_maze_chunk, chunking_power_save, chunking_blindspot,
  wood_43_percent, wood_stale_popcorn, tired_pfc_yield, striatum_energy_math,
  schultz_1997, schultz_cue_shift, cue_craving_bridge, schultz_rpe_crash, four_hidden_cues, couch_trigger_example,
  cue_blind_willpower, friction_20s_rule, twenty_sec_example, ward_phone_drain, cue_stack_hidden,
  rehook_love_paradox, stakes_too_high, identity_threat_pain, micro_cortisol_cue, relief_loop_switch, shame_relief_cycle,
  predictable_win_trap, brewer_craving_study, guilt_feeds_loop, delete_myth, perfection_shield,
  rehook_rewriter, golden_rule_overview, step1_keep_cue, cue_stacking_card, step2_two_min_bypass, zeigarnik_momentum,
  step3_temptation_bundle, milkman_51_stat, fogg_shine_tag, brewer_update_value, lally_66_days, never_miss_twice,
  environment_design, loop_rewired_win,
  bridge_s1_chain, bridge_ep04_ep05, bridge_one_problem, bridge_plasticity_clue, bridge_ep06, bridge_mega_teaser,
  outro_card, outro_end,
};
