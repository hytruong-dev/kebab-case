// Episode 04 "Analysis Paralysis: Why Too Many Goals Freeze Your Brain" — 66 shots
// Continuous flow without PART cards [TASTE-38], modular [BRIDGE_TRANSITION] + [SINGLE_OUTRO].
// All objects/characters come from Gemini assets in iconsImg.tsx [TASTE-35], animated with Drift + Kick + timed reveals [LESSON-40].
import React from "react";
import { interpolate } from "remotion";
import { Arrow, BottomMascot, C, FONT, GlassCard, Hero, Pic, S, Stage, Tag, Title, lerp, pop, ramp, useHas } from "../kit";
import {
  AlarmButton, BasalLoop, BatteryFull, BatteryLow, Book, Brain, BrainFreezeIce, BrowserTabs,
  Check, CheckeredFinish, ClipboardPlan, Clock, CoffeeCup, Cross, DiceChoice,
  FlowWave, FuelCan, FunnelTwo, Gears, GhostTab, HeadSpotlight, IqGauge, JamJars6, JamJars24,
  Knot, Lock, MagnifyingLoop, MemoryCubes, NotebookWindow, ParkingLot, PenNote, Phone,
  QuietFolder, RadarPing, RamChipFull, ScaleOverload, SignpostMaze, StickyThread, StoneStatue, TwoDoors,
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

/* ================= c1 · The Sunday-Morning Freeze ================= */

export const hook_notebook: React.FC<ShotProps> = ({ t, d }) => {
  const goals = Math.round(interpolate(t, [0.4, Math.max(4, d * 0.65)], [1, 6], clamp));
  return (
    <HeroOr n="H1_goal_crossroads" t={t} d={d} dim={0.22} fallback={<Stage mood="alert" t={t} d={d}><M n="M01_explaining" t={t} x={430} /></Stage>}>
      <Drift t={t} d={d} amt={0.12}>
        <Tag x={335} y={130} text="SUNDAY MORNING RESET" bg={C.coral} k={pop(t, 0.3)} size={28} />
        <Title x={145} y={240} align="left" text={`${goals} BIG GOALS`} k={pop(t, 0.5)} size={78} />
        <Sub x={450} y={325} text="Phone away · 12 tabs closed · Blank page" k={pop(t, 0.7)} color={C.dim} size={28} />
        <S><NotebookWindow x={1560} y={240} s={0.85} k={pop(t, 0.9)} /><Phone x={1350} y={660} s={0.6} k={pop(t, 1.3)} /><Cross x={1350} y={660} s={0.75} k={pop(t, 1.6)} /></S>
        <Kick t={t} d={d} a="Zero phone distractions" b="Still paralyzed" right />
      </Drift>
    </HeroOr>
  );
};

export const hook_twenty_goals: React.FC<ShotProps> = ({ t, d }) => (
  <Drift t={t} d={d}>
    <M n="M02_pointing" t={t} x={390} />
    <Title x={1275} y={105} text="PAGE ONE OVERLOAD" k={pop(t, 0.4)} size={66} />
    <Sub x={1275} y={180} text="Launch · Code · Fitness · Read 20 · Budget · Sleep" k={pop(t, 0.55)} color={C.dim} size={28} />
    <S>
      <SignpostMaze x={1280} y={490} s={1.25} k={pop(t, 0.8)} />
      <CheckeredFinish x={1650} y={480} s={0.8} k={pop(t, 1.8)} />
    </S>
    <Kick t={t} d={d} a="20 competing paths" b="Which goes first?" right />
  </Drift>
);

export const hook_two_hours: React.FC<ShotProps> = ({ t, d }) => (
  <Drift t={t} d={d}>
    <M n="M08_burnout" t={t} x={410} />
    <S>
      <Clock x={960} y={280} s={1.2} k={pop(t, 0.4)} m={Math.round(t * 25) % 60} red />
      <NotebookWindow x={1440} y={300} s={1.1} k={pop(t, 0.8)} />
    </S>
    <HBar x={810} y={550} w={860} p={lerp(1.0, 0.14, ramp(t, 0.5, Math.max(2, d - 1.5)))} color={C.coral} label="MENTAL FUEL AFTER 2 HOURS" val="DRAINED" />
    <Kick t={t} d={d} a="2 hours stared" b="Zero lines executed" right />
  </Drift>
);

export const hook_no_phone: React.FC<ShotProps> = ({ t, d }) => (
  <Drift t={t} d={d}>
    <Title x={960} y={105} text="INVISIBLE BRICK WALL" k={pop(t, 0.3)} size={72} color={C.coral} />
    <S>
      <QuietFolder x={650} y={440} s={1.05} k={pop(t, 0.6)} />
      <HArrow x={870} y={440} len={180} p={pop(t, 1.2)} color={C.coral} />
      <BrainFreezeIce x={1230} y={440} s={1.25} k={pop(t, 1.5)} />
    </S>
    <Kick t={t} d={d} a="Residue already cleared" b="Still frozen solid" />
  </Drift>
);

export const hook_paradox: React.FC<ShotProps> = ({ t, d }) => (
  <Drift t={t} d={d}>
    <M n="M03_shocked" t={t} x={390} />
    <GlassCard x={820} y={145} w={940} h={310} k={pop(t, 0.4)} accent={C.coral}>
      <div style={{ fontSize: 26, fontWeight: 900, color: C.coral }}>PSYCHOLOGY + fMRI FINDINGS</div>
      <div style={{ fontSize: 64, fontWeight: 900, color: C.text, marginTop: 8 }}>ANALYSIS PARALYSIS</div>
      <div style={{ fontSize: 28, color: C.dim, marginTop: 10 }}>
        Past a tiny threshold, giving your brain MORE good options shuts execution down.
      </div>
    </GlassCard>
    <S><ScaleOverload x={1290} y={625} s={1.05} k={pop(t, 1.1)} /></S>
    <Kick t={t} d={d} a="More choices" b="Less action" right />
  </Drift>
);

export const hook_promise: React.FC<ShotProps> = ({ t, d }) => (
  <Drift t={t} d={d}>
    <M n="M07_eureka" t={t} x={390} />
    <Tag x={1290} y={120} text="3 UNFREEZE RULES · 60 SECONDS" bg={C.teal} k={pop(t, 0.3)} size={34} />
    <S>
      <FunnelTwo x={930} y={420} s={1.05} k={pop(t, 0.7)} />
      <TwoDoors x={1310} y={420} s={1.05} k={pop(t, 1.3)} />
      <CheckeredFinish x={1650} y={420} s={0.95} k={pop(t, 2.0)} />
    </S>
    <Sub x={930} y={625} text="2-Option Funnel" k={pop(t, 0.9)} color={C.amber} size={28} />
    <Sub x={1310} y={625} text="Two-Way Door" k={pop(t, 1.5)} color={C.teal} size={28} />
    <Sub x={1650} y={625} text="80% Satisfice" k={pop(t, 2.2)} color={C.amber} size={28} />
    <Kick t={t} d={d} a="Backed by fMRI & JPSP science" right />
  </Drift>
);

/* ================= c2 · 24 Jams & The 4-Slot Brain Limit ================= */

export const jam_booth_setup: React.FC<ShotProps> = ({ t, d }) => (
  <Drift t={t} d={d}>
    <M n="M01_explaining" t={t} x={390} />
    <GlassCard x={820} y={145} w={920} h={280} k={pop(t, 0.4)} accent={C.amber}>
      <div style={{ fontSize: 24, fontWeight: 900, color: C.amber }}>COLUMBIA / STANFORD (2000 · JPSP)</div>
      <div style={{ fontSize: 52, fontWeight: 900, color: C.text, marginTop: 8 }}>Sheena Iyengar & Mark Lepper</div>
      <div style={{ fontSize: 28, color: C.dim, marginTop: 10 }}>
        Set up two gourmet jam tasting booths inside an ordinary California supermarket.
      </div>
    </GlassCard>
    <S><JamJars24 x={1080} y={615} s={1.05} k={pop(t, 0.9)} /><JamJars6 x={1510} y={615} s={1.05} k={pop(t, 1.4)} /></S>
    <Kick t={t} d={d} a="24 flavors vs 6 flavors" right />
  </Drift>
);

export const jam_24_crowd: React.FC<ShotProps> = ({ t, d }) => (
  <HeroOr n="H2_jam_overload" t={t} d={d} dim={0.25} fallback={<Stage mood="mind" t={t} d={d}><S><JamJars24 x={960} y={480} s={1.6} k={1} /></S></Stage>}>
    <Drift t={t} d={d} amt={0.12}>
      <Tag x={960} y={125} text="SATURDAY · TABLE A: 24 GOURMET JAMS" bg={C.amber} k={pop(t, 0.4)} size={36} />
      <GlassCard x={110} y={240} w={660} h={290} k={pop(t, 0.9)} accent={C.amber}>
        <div style={{ fontSize: 30, fontWeight: 900, color: C.amber }}>SHOPPERS SWARMED</div>
        <div style={{ fontSize: 28, color: C.text, marginTop: 14, lineHeight: 1.4 }}>
          Kiwi-lime, spiced fig, blood orange—24 jars grabbed huge attention right at the door.
        </div>
      </GlassCard>
      <HBar x={110} y={600} w={560} p={ramp(t, 1.3, d - 1.5)} color={C.amber} label="STOPPED TO SAMPLE" val="60%" />
      <S><JamJars24 x={1440} y={500} s={1.4} k={pop(t, 1.0)} /></S>
      <Kick t={t} d={d} a="Huge browsing crowd" b="What happened next?" right />
    </Drift>
  </HeroOr>
);

export const jam_24_drop: React.FC<ShotProps> = ({ t, d }) => (
  <Drift t={t} d={d}>
    <M n="M05_panicked" t={t} x={390} />
    <Title x={1255} y={115} text="60% LOOKED → 3% BOUGHT" k={pop(t, 0.4)} size={62} color={C.coral} />
    <HBar x={830} y={290} w={840} p={lerp(0, 0.6, ramp(t, 0.5, 1.5))} color={C.amber} label="Stopped to Sample (24 Jars)" val="60%" />
    <HBar x={830} y={470} w={840} p={lerp(0.6, 0.03, ramp(t, 1.5, 2.3))} color={C.coral} label="Actually Bought a Jar" val="3%" />
    <Kick t={t} d={d} a="97% walked away empty-handed" right />
  </Drift>
);

export const jam_6_table: React.FC<ShotProps> = ({ t, d }) => (
  <Drift t={t} d={d}>
    <M n="M02_pointing" t={t} x={390} />
    <Tag x={1280} y={135} text="TABLE B · SHRUNK TO 6 FLAVORS" bg={C.teal} k={pop(t, 0.4)} size={36} />
    <S>
      <JamJars24 x={980} y={450} s={1.05} k={pop(t, 0.6)} />
      <HArrow x={1210} y={450} len={170} p={pop(t, 1.1)} color={C.teal} />
      <JamJars6 x={1570} y={450} s={1.25} k={pop(t, 1.4)} />
    </S>
    <Kick t={t} d={d} a="4× fewer options on display" right />
  </Drift>
);

export const jam_6_win: React.FC<ShotProps> = ({ t, d }) => (
  <Drift t={t} d={d}>
    <M n="M10_victorious" t={t} x={390} />
    <GlassCard x={820} y={135} w={920} h={310} k={pop(t, 0.4)} accent={C.teal}>
      <div style={{ fontSize: 26, fontWeight: 900, color: C.teal }}>CONVERSION RESULT (6 VS 24)</div>
      <div style={{ fontSize: 78, fontWeight: 900, color: C.amber, marginTop: 6 }}>10× MORE SALES</div>
      <div style={{ fontSize: 28, color: C.dim, marginTop: 8 }}>40% stopped at the 6-jar table — and 30% actually bought.</div>
    </GlassCard>
    <HBar x={820} y={525} w={920} p={lerp(0.03, 0.30, ramp(t, 1.1, 2.0)) * 3.0} color={C.teal} label="6-Option Conversion Rate" val="30% vs 3%" />
    <Kick t={t} d={d} a="Simpler menu = 10× action" right />
  </Drift>
);

export const jam_essay_study: React.FC<ShotProps> = ({ t, d }) => (
  <Drift t={t} d={d}>
    <Tag x={960} y={120} text="EXTRA-CREDIT COLLEGE ESSAY TEST" bg={C.amber} k={pop(t, 0.3)} size={36} />
    <GlassCard x={160} y={240} w={740} h={420} k={pop(t, 0.7)} accent={C.teal}>
      <div style={{ fontSize: 38, fontWeight: 900, color: C.teal }}>GROUP A · 6 TOPICS</div>
      <div style={{ fontSize: 26, color: C.dim, marginTop: 12 }}>Clean short list of essay prompts</div>
    </GlassCard>
    <GlassCard x={1020} y={240} w={740} h={420} k={pop(t, 1.5)} accent={C.coral}>
      <div style={{ fontSize: 38, fontWeight: 900, color: C.coral }}>GROUP B · 30 TOPICS</div>
      <div style={{ fontSize: 26, color: C.dim, marginTop: 12 }}>Massive menu of 30 choices</div>
    </GlassCard>
    <S><Book x={530} y={530} s={0.95} k={pop(t, 1.0)} /><SignpostMaze x={1390} y={520} s={0.95} k={pop(t, 1.8)} /></S>
    <Kick t={t} d={d} a="6 vs 30 prompts" b="Same extra credit" />
  </Drift>
);

export const jam_essay_result: React.FC<ShotProps> = ({ t, d }) => (
  <Drift t={t} d={d}>
    <M n="M04_overthinking" t={t} x={390} />
    <Title x={1265} y={115} text="30 TOPICS = WORSE WORK" k={pop(t, 0.4)} size={64} color={C.coral} />
    <GlassCard x={820} y={280} w={920} h={280} k={pop(t, 0.9)} accent={C.coral}>
      <div style={{ fontSize: 32, fontWeight: 900, color: C.coral }}>DOUBLE PENALTY</div>
      <div style={{ fontSize: 28, color: C.text, marginTop: 14, lineHeight: 1.45 }}>
        Students handed 30 topics submitted fewer essays AND wrote lower-quality arguments when they did start.
      </div>
    </GlassCard>
    <Kick t={t} d={d} a="Fewer submissions" b="Lower grades too" right />
  </Drift>
);

export const restaurant_menu_joke: React.FC<ShotProps> = ({ t, d }) => (
  <Drift t={t} d={d}>
    <M n="M05_panicked" t={t} x={390} />
    <Tag x={1280} y={125} text="THE 20-PAGE MENU PANIC" bg={C.amber} k={pop(t, 0.35)} size={34} />
    <S>
      <Book x={980} y={440} s={1.15} k={pop(t, 0.7)} />
      <HArrow x={1200} y={440} len={170} p={pop(t, 1.4)} color={C.coral} />
      <DiceChoice x={1560} y={440} s={1.1} k={pop(t, 1.8)} />
    </S>
    <Kick t={t} d={d} a="Overwhelmed by 80 dishes" b="Panic-orders same plain pasta" right />
  </Drift>
);

export const cortex_bottleneck: React.FC<ShotProps> = ({ t, d }) => (
  <Drift t={t} d={d}>
    <Title x={960} y={110} text="PREFRONTAL HARDWARE WALL" k={pop(t, 0.3)} size={68} color={C.amber} />
    <S>
      <Brain x={620} y={460} s={1.25} k={pop(t, 0.6)} />
      <HArrow x={870} y={460} len={180} p={pop(t, 1.2)} color={C.coral} />
      <RamChipFull x={1270} y={460} s={1.3} k={pop(t, 1.5)} t={t} />
    </S>
    <Kick t={t} d={d} a="Biological bandwidth ceiling" />
  </Drift>
);

export const miller_ram_4: React.FC<ShotProps> = ({ t, d }) => (
  <Drift t={t} d={d}>
    <M n="M02_pointing" t={t} x={390} />
    <GlassCard x={820} y={145} w={920} h={310} k={pop(t, 0.4)} accent={C.teal}>
      <div style={{ fontSize: 24, fontWeight: 900, color: C.teal }}>MILLER (1956) · COWAN (2001)</div>
      <div style={{ fontSize: 64, fontWeight: 900, color: C.text, marginTop: 8 }}>~4±1 CHUNKS MAX</div>
      <div style={{ fontSize: 28, color: C.dim, marginTop: 10 }}>Conscious working memory cleanly holds only about 4 items at once.</div>
    </GlassCard>
    <S><RamChipFull x={1290} y={625} s={1.05} k={pop(t, 1.2)} t={t} /></S>
    <Kick t={t} d={d} a="4 slots of live RAM" right />
  </Drift>
);

export const hick_law_curve: React.FC<ShotProps> = ({ t, d }) => (
  <Drift t={t} d={d}>
    <Title x={960} y={100} text="HICK-HYMAN LAW (1952)" k={pop(t, 0.3)} size={68} />
    <Sub x={960} y={205} text="Reaction time = a + b log₂(n + 1)" k={pop(t, 0.5)} color={C.amber} size={32} />
    <S><Clock x={540} y={480} s={1.15} k={pop(t, 0.6)} m={Math.round(t * 18) % 60} red /><ScaleOverload x={1350} y={480} s={1.25} k={pop(t, 1.1)} /></S>
    <HBar x={380} y={705} w={1160} p={ramp(t, 0.8, d - 1.2)} color={C.coral} label="PAIRWISE EVALUATION LATENCY AS CHOICES MULTIPLY" val="CLIMBING" />
  </Drift>
);

export const cross_pairs_math: React.FC<ShotProps> = ({ t, d }) => (
  <Drift t={t} d={d}>
    <Tag x={960} y={120} text="COMBINATORIAL OVERLOAD INSIDE 4 RAM SLOTS" bg={C.coral} k={pop(t, 0.3)} size={34} />
    <GlassCard x={170} y={240} w={720} h={390} k={pop(t, 0.7)} accent={C.teal}>
      <div style={{ fontSize: 64, fontWeight: 900, color: C.teal }}>2 GOALS</div>
      <div style={{ fontSize: 34, fontWeight: 800, color: C.text, marginTop: 18 }}>Just 1 comparison</div>
      <div style={{ fontSize: 26, color: C.dim, marginTop: 12 }}>Fits effortlessly inside conscious focus.</div>
    </GlassCard>
    <GlassCard x={1030} y={240} w={720} h={390} k={pop(t, 1.5)} accent={C.coral}>
      <div style={{ fontSize: 64, fontWeight: 900, color: C.coral }}>10 GOALS</div>
      <div style={{ fontSize: 34, fontWeight: 800, color: C.text, marginTop: 18 }}>45 overlapping clashes</div>
      <div style={{ fontSize: 26, color: C.dim, marginTop: 12 }}>Overflows working memory before step one.</div>
    </GlassCard>
    <Kick t={t} d={d} a="2 goals = 1 trade-off" b="10 goals = 45 clashes" />
  </Drift>
);

export const reutskaja_2018: React.FC<ShotProps> = ({ t, d }) => (
  <Drift t={t} d={d}>
    <M n="M01_explaining" t={t} x={390} />
    <GlassCard x={820} y={150} w={920} h={310} k={pop(t, 0.4)} accent={C.amber}>
      <div style={{ fontSize: 24, fontWeight: 900, color: C.amber }}>CALTECH · NATURE HUMAN BEHAVIOUR (2018)</div>
      <div style={{ fontSize: 52, fontWeight: 900, color: C.text, marginTop: 8 }}>Reutskaja, Nagel & Camerer</div>
      <div style={{ fontSize: 28, color: C.dim, marginTop: 12 }}>
        Put shoppers inside live fMRI scanners to watch neural choice overload happen in real time.
      </div>
    </GlassCard>
    <S><HeadSpotlight x={1290} y={625} s={1.05} k={pop(t, 1.1)} /></S>
    <Kick t={t} d={d} a="Live fMRI brain scans" right />
  </Drift>
);

export const fmri_peak_12: React.FC<ShotProps> = ({ t, d }) => (
  <Drift t={t} d={d}>
    <M n="M02_pointing" t={t} x={390} />
    <Title x={1255} y={115} text="ACC + STRIATUM RESPONSE" k={pop(t, 0.3)} size={62} />
    <HBar x={830} y={295} w={850} p={0.55 * ramp(t, 0.4, 1.2)} color={C.teal} label="6 Choices" val="Moderate Activity" />
    <HBar x={830} y={455} w={850} p={0.95 * ramp(t, 1.2, 2.0)} color={C.amber} label="12 Choices (Peak Engagement)" val="PEAK" />
    <Kick t={t} d={d} a="Tracks value vs effort" right />
  </Drift>
);

export const fmri_crash_24: React.FC<ShotProps> = ({ t, d }) => (
  <HeroOr n="H3_frozen_cortex" t={t} d={d} dim={0.25} fallback={<Stage mood="alert" t={t} d={d}><S><BrainFreezeIce x={960} y={480} s={1.5} k={1} /></S></Stage>}>
    <Drift t={t} d={d} amt={0.12}>
      <Tag x={960} y={125} text="PAST 24 OPTIONS: INVERTED-U COLLAPSE" bg={C.coral} k={pop(t, 0.35)} size={36} />
      <GlassCard x={110} y={235} w={610} h={310} k={pop(t, 0.9)} accent={C.coral}>
        <div style={{ fontSize: 30, fontWeight: 900, color: C.coral }}>fMRI COLLAPSE</div>
        <div style={{ fontSize: 28, color: C.text, marginTop: 14, lineHeight: 1.4 }}>
          ACC & Striatum dropped sharply at 24 options because evaluation effort outweighed reward.
        </div>
      </GlassCard>
      <HBar x={110} y={605} w={540} p={lerp(0.95, 0.22, ramp(t, 1.4, d - 1.2))} color={C.coral} label="STRIATUM RESPONSE" val="CRASHED" />
      <S><BrainFreezeIce x={1440} y={510} s={1.35} k={pop(t, 1.1)} /></S>
      <Kick t={t} d={d} a="Effort > Expected payoff" b="Brain shuts down" right />
    </Drift>
  </HeroOr>
);

/* ================= c3 · Why Picking One Feels Like Losing Nine ================= */

export const rehook_freedom: React.FC<ShotProps> = ({ t, d }) => (
  <Drift t={t} d={d}>
    <M n="M09_smug" t={t} x={390} />
    <GlassCard x={810} y={175} w={950} h={340} k={pop(t, 0.4)} accent={C.amber}>
      <div style={{ fontSize: 26, fontWeight: 900, color: C.amber }}>RE-HOOK · WAIT A SECOND...</div>
      <div style={{ fontSize: 44, fontWeight: 900, color: C.text, marginTop: 14, lineHeight: 1.3 }}>
        Even with just 2 or 4 great choices, why does committing to one still sting?
      </div>
    </GlassCard>
    <Kick t={t} d={d} a="Why obvious wins still stall" right />
  </Drift>
);

export const tversky_shafir_1992: React.FC<ShotProps> = ({ t, d }) => (
  <Drift t={t} d={d}>
    <M n="M01_explaining" t={t} x={390} />
    <GlassCard x={820} y={150} w={920} h={300} k={pop(t, 0.4)} accent={C.teal}>
      <div style={{ fontSize: 24, fontWeight: 900, color: C.teal }}>PSYCHOLOGICAL SCIENCE (1992)</div>
      <div style={{ fontSize: 54, fontWeight: 900, color: C.text, marginTop: 8 }}>Tversky & Shafir</div>
      <div style={{ fontSize: 28, color: C.dim, marginTop: 12 }}>
        Tested students with an absurdly good deal: a top stereo steeply discounted.
      </div>
    </GlassCard>
    <S><CheckeredFinish x={1290} y={620} s={1.05} k={pop(t, 1.1)} /></S>
    <Kick t={t} d={d} a="Simple bargain study" right />
  </Drift>
);

export const single_bargain_buy: React.FC<ShotProps> = ({ t, d }) => (
  <Drift t={t} d={d}>
    <Tag x={960} y={120} text="SCENARIO A · 1 DISCOUNTED STEREO" bg={C.teal} k={pop(t, 0.3)} size={36} />
    <GlassCard x={260} y={240} w={680} h={380} k={pop(t, 0.7)} accent={C.teal}>
      <div style={{ fontSize: 88, fontWeight: 900, color: C.teal }}>~66%</div>
      <div style={{ fontSize: 34, fontWeight: 800, color: C.text, marginTop: 12 }}>Grabbed the deal immediately</div>
      <div style={{ fontSize: 26, color: C.dim, marginTop: 10 }}>Zero comparison conflict</div>
    </GlassCard>
    <S><Check x={1350} y={430} s={1.6} k={pop(t, 1.2)} /><DiceChoice x={1560} y={440} s={1.0} k={pop(t, 1.4)} /></S>
    <Kick t={t} d={d} a="One clear good option → Fast action" />
  </Drift>
);

export const double_bargain_freeze: React.FC<ShotProps> = ({ t, d }) => (
  <Drift t={t} d={d}>
    <M n="M03_shocked" t={t} x={390} />
    <Tag x={1280} y={120} text="SCENARIO B · ADDED A 2ND GREAT BARGAIN" bg={C.coral} k={pop(t, 0.3)} size={34} />
    <GlassCard x={820} y={230} w={920} h={330} k={pop(t, 0.8)} accent={C.coral}>
      <div style={{ fontSize: 54, fontWeight: 900, color: C.coral }}>SALES DROPPED SHARPLY</div>
      <div style={{ fontSize: 28, color: C.text, marginTop: 14, lineHeight: 1.45 }}>
        Facing TWO great discounts, more shoppers froze, deferred decision, and walked out with NOTHING.
      </div>
    </GlassCard>
    <Kick t={t} d={d} a="2 winning deals → Zero purchases" right />
  </Drift>
);

export const two_vs_two: React.FC<ShotProps> = ({ t, d }) => (
  <Drift t={t} d={d}>
    <Title x={960} y={110} text="CONFLICT STALLS ACTION" k={pop(t, 0.3)} size={72} color={C.coral} />
    <S>
      <TwoDoors x={670} y={455} s={1.35} k={pop(t, 0.6)} />
      <HArrow x={910} y={455} len={170} p={pop(t, 1.2)} color={C.coral} />
      <StoneStatue x={1280} y={455} s={1.25} k={pop(t, 1.5)} />
    </S>
    <Kick t={t} d={d} a="Rejecting Option B hurts" />
  </Drift>
);

export const loss_aversion_2x: React.FC<ShotProps> = ({ t, d }) => (
  <Drift t={t} d={d}>
    <M n="M02_pointing" t={t} x={390} />
    <GlassCard x={820} y={145} w={920} h={310} k={pop(t, 0.4)} accent={C.coral}>
      <div style={{ fontSize: 24, fontWeight: 900, color: C.coral }}>KAHNEMAN & TVERSKY (1979)</div>
      <div style={{ fontSize: 64, fontWeight: 900, color: C.text, marginTop: 8 }}>LOSSES FEEL ~2×</div>
      <div style={{ fontSize: 28, color: C.dim, marginTop: 10 }}>Losing a path hurts twice as hard as gaining an equal win feels good.</div>
    </GlassCard>
    <HBar x={820} y={530} w={420} p={0.45 * ramp(t, 1.1, 1.8)} color={C.teal} label="Gain Joy" val="+1×" />
    <HBar x={1320} y={530} w={420} p={0.92 * ramp(t, 1.5, 2.2)} color={C.coral} label="Loss Pain" val="-2×" />
    <Kick t={t} d={d} a="Loss Aversion asymmetry" right />
  </Drift>
);

export const loss_killing_nine: React.FC<ShotProps> = ({ t, d }) => (
  <Drift t={t} d={d}>
    <Title x={960} y={105} text="PICK 1 = KILL 9 OTHERS" k={pop(t, 0.3)} size={70} color={C.coral} />
    <S>
      <SignpostMaze x={630} y={455} s={1.25} k={pop(t, 0.6)} />
      <HArrow x={850} y={455} len={170} p={pop(t, 1.2)} color={C.coral} />
      <Knot x={1250} y={455} s={1.2} k={pop(t, 1.5)} />
    </S>
    <Kick t={t} d={d} a="Orbitofrontal Cortex simulated regret" />
  </Drift>
);

export const schwartz_2004: React.FC<ShotProps> = ({ t, d }) => (
  <Drift t={t} d={d}>
    <M n="M01_explaining" t={t} x={390} />
    <GlassCard x={820} y={150} w={920} h={300} k={pop(t, 0.4)} accent={C.amber}>
      <div style={{ fontSize: 24, fontWeight: 900, color: C.amber }}>THE PARADOX OF CHOICE (2004)</div>
      <div style={{ fontSize: 54, fontWeight: 900, color: C.text, marginTop: 8 }}>Prof. Barry Schwartz</div>
      <div style={{ fontSize: 28, color: C.dim, marginTop: 12 }}>
        Divided decision-makers into two mindset habits: Maximizers vs. Satisficers.
      </div>
    </GlassCard>
    <S><ScaleOverload x={1290} y={615} s={1.05} k={pop(t, 1.1)} /></S>
    <Kick t={t} d={d} a="Maximizer vs Satisficer" right />
  </Drift>
);

export const maximizer_trap: React.FC<ShotProps> = ({ t, d }) => (
  <HeroOr n="H4_maximizer_loop" t={t} d={d} dim={0.25} fallback={<Stage mood="alert" t={t} d={d}><S><MagnifyingLoop x={960} y={480} s={1.5} k={1} /></S></Stage>}>
    <Drift t={t} d={d} amt={0.12}>
      <Tag x={960} y={125} text="THE MAXIMIZER TRAP" bg={C.coral} k={pop(t, 0.35)} size={36} />
      <GlassCard x={110} y={240} w={660} h={310} k={pop(t, 0.9)} accent={C.coral}>
        <div style={{ fontSize: 30, fontWeight: 900, color: C.coral }}>HUNTING THE 100% OPTIMAL</div>
        <div style={{ fontSize: 28, color: C.text, marginTop: 14, lineHeight: 1.4 }}>
          Refuses to move until inspecting every review, framework, tutorial, and backup plan on earth.
        </div>
      </GlassCard>
      <HBar x={110} y={605} w={540} p={ramp(t, 1.3, d - 1.2)} color={C.coral} label="TABS OPENED" val="99+" />
      <S><MagnifyingLoop x={1440} y={500} s={1.3} k={pop(t, 1.1)} /></S>
      <Kick t={t} d={d} a="Endless optimization loop" b="Zero launches" right />
    </Drift>
  </HeroOr>
);

export const satisficer_calm: React.FC<ShotProps> = ({ t, d }) => (
  <Drift t={t} d={d}>
    <M n="M10_victorious" t={t} x={390} />
    <GlassCard x={820} y={150} w={920} h={310} k={pop(t, 0.4)} accent={C.teal}>
      <div style={{ fontSize: 26, fontWeight: 900, color: C.teal }}>SATISFICER STRATEGY</div>
      <div style={{ fontSize: 56, fontWeight: 900, color: C.text, marginTop: 8 }}>80% GOOD ENOUGH → GO</div>
      <div style={{ fontSize: 28, color: C.dim, marginTop: 10 }}>
        Sets clear criteria, grabs the first option that passes, and starts building momentum immediately.
      </div>
    </GlassCard>
    <S><CheckeredFinish x={1120} y={620} s={1.0} k={pop(t, 1.1)} /><Check x={1510} y={620} s={1.4} k={pop(t, 1.6)} /></S>
    <Kick t={t} d={d} a="Ships while Maximizers scroll" right />
  </Drift>
);

export const regret_aftermath: React.FC<ShotProps> = ({ t, d }) => (
  <Drift t={t} d={d}>
    <M n="M08_burnout" t={t} x={390} />
    <Title x={1255} y={115} text="EVEN AFTER FINISHING..." k={pop(t, 0.35)} size={62} color={C.coral} />
    <HBar x={830} y={295} w={850} p={0.88 * ramp(t, 0.5, 1.6)} color={C.coral} label="Maximizer Post-Decision Regret" val="HIGH" />
    <HBar x={830} y={465} w={850} p={0.22 * ramp(t, 1.3, 2.2)} color={C.teal} label="Satisficer Calm Satisfaction" val="LOW REGRET" />
    <Kick t={t} d={d} a="Obsessing over unchosen paths" right />
  </Drift>
);

export const opportunity_cost_brain: React.FC<ShotProps> = ({ t, d }) => (
  <Drift t={t} d={d}>
    <M n="M04_overthinking" t={t} x={390} />
    <GlassCard x={820} y={145} w={920} h={300} k={pop(t, 0.4)} accent={C.amber}>
      <div style={{ fontSize: 26, fontWeight: 900, color: C.amber }}>ANTICIPATED REGRET</div>
      <div style={{ fontSize: 44, fontWeight: 900, color: C.text, marginTop: 10 }}>Phantom Alternatives Steal Joy</div>
      <div style={{ fontSize: 28, color: C.dim, marginTop: 12 }}>
        Instead of enjoying results in front of you, your mind keeps tallying imaginary wins from doors never opened.
      </div>
    </GlassCard>
    <S><GhostTab x={1280} y={620} s={1.15} k={pop(t, 1.1)} t={t} /></S>
    <Kick t={t} d={d} a="Mental FOMO on closed paths" right />
  </Drift>
);

/* ================= c4 · Decision Fatigue & The Zero-Effort Default ================= */

export const rehook_research: React.FC<ShotProps> = ({ t, d }) => (
  <Drift t={t} d={d}>
    <M n="M09_smug" t={t} x={390} />
    <GlassCard x={810} y={175} w={950} h={340} k={pop(t, 0.4)} accent={C.coral}>
      <div style={{ fontSize: 26, fontWeight: 900, color: C.coral }}>LATE RE-HOOK · THE DISGUISE</div>
      <div style={{ fontSize: 42, fontWeight: 900, color: C.text, marginTop: 14, lineHeight: 1.35 }}>
        Analysis Paralysis rarely looks like panic—it wears a suit called “Productive Research.”
      </div>
    </GlassCard>
    <Kick t={t} d={d} a="Fake productivity disguise" right />
  </Drift>
);

export const research_disguise: React.FC<ShotProps> = ({ t, d }) => (
  <Drift t={t} d={d}>
    <Tag x={960} y={120} text="HOW PARALYSIS HIDES IN PLAIN SIGHT" bg={C.amber} k={pop(t, 0.3)} size={34} />
    <S>
      <BrowserTabs x={530} y={440} s={1.25} k={pop(t, 0.6)} />
      <MagnifyingLoop x={960} y={440} s={1.15} k={pop(t, 1.1)} />
      <StickyThread x={1390} y={440} s={1.15} k={pop(t, 1.6)} />
    </S>
    <Sub x={530} y={635} text="40 comparison tabs" k={pop(t, 0.8)} color={C.amber} size={28} />
    <Sub x={960} y={635} text="Color-coded Notion plans" k={pop(t, 1.3)} color={C.teal} size={28} />
    <Sub x={1390} y={635} text="Zero real failure risk" k={pop(t, 1.8)} color={C.coral} size={28} />
    <Kick t={t} d={d} a="Feels busy" b="Zero exposure" />
  </Drift>
);

export const amygdala_relief_cue: React.FC<ShotProps> = ({ t, d }) => (
  <Drift t={t} d={d}>
    <M n="M05_panicked" t={t} x={390} />
    <GlassCard x={820} y={155} w={920} h={310} k={pop(t, 0.4)} accent={C.coral}>
      <div style={{ fontSize: 26, fontWeight: 900, color: C.coral }}>EGO PROTECTION</div>
      <div style={{ fontSize: 44, fontWeight: 900, color: C.text, marginTop: 10 }}>12 Open Doors = Zero Grade</div>
      <div style={{ fontSize: 28, color: C.dim, marginTop: 12 }}>
        The instant you commit to Path #1, reality can judge your skill—so stalling keeps every dream intact.
      </div>
    </GlassCard>
    <S><Lock x={1290} y={620} s={1.15} k={pop(t, 1.2)} /></S>
    <Kick t={t} d={d} a="Delay avoids risk of failing" right />
  </Drift>
);

export const danziger_2011: React.FC<ShotProps> = ({ t, d }) => (
  <Drift t={t} d={d}>
    <M n="M01_explaining" t={t} x={390} />
    <GlassCard x={820} y={150} w={920} h={300} k={pop(t, 0.4)} accent={C.teal}>
      <div style={{ fontSize: 24, fontWeight: 900, color: C.teal }}>DECISION FATIGUE · PNAS (2011)</div>
      <div style={{ fontSize: 46, fontWeight: 900, color: C.text, marginTop: 8 }}>Danziger, Levav & Avnaim-Pesso</div>
      <div style={{ fontSize: 28, color: C.dim, marginTop: 12 }}>
        Tracked over 1,100 consecutive real-world rulings across an entire workday.
      </div>
    </GlassCard>
    <S><IqGauge x={1290} y={620} s={1.15} k={pop(t, 1.1)} /></S>
    <Kick t={t} d={d} a="Executive fuel depletes hourly" right />
  </Drift>
);

export const status_quo_curve: React.FC<ShotProps> = ({ t, d }) => (
  <Drift t={t} d={d}>
    <Title x={960} y={115} text="APPROVAL RATE ACROSS SESSIONS" k={pop(t, 0.3)} size={62} />
    <HBar x={380} y={295} w={1160} p={0.78 * ramp(t, 0.4, 1.2)} color={C.teal} label="Early Morning (Fresh Brain)" val="~65% Approved" />
    <HBar x={380} y={465} w={1160} p={lerp(0.75, 0.08, ramp(t, 1.2, 2.3))} color={C.coral} label="Pre-Lunch Depleted Session" val="→ Near 0%" />
    <Kick t={t} d={d} a="Reset cleanly after rest & fuel" />
  </Drift>
);

export const fatigue_status_quo: React.FC<ShotProps> = ({ t, d }) => (
  <Drift t={t} d={d}>
    <M n="M08_burnout" t={t} x={390} />
    <GlassCard x={820} y={150} w={920} h={310} k={pop(t, 0.4)} accent={C.coral}>
      <div style={{ fontSize: 26, fontWeight: 900, color: C.coral }}>THE STATUS-QUO DEFAULT</div>
      <div style={{ fontSize: 46, fontWeight: 900, color: C.text, marginTop: 10 }}>Low-Risk Default: Keep Unchanged</div>
      <div style={{ fontSize: 28, color: C.dim, marginTop: 12 }}>
        When executive bandwidth is depleted, the brain picks the lowest-energy option: defer action.
      </div>
    </GlassCard>
    <S><BatteryLow x={1140} y={625} s={1.05} k={pop(t, 1.0)} /><StoneStatue x={1490} y={625} s={0.95} k={pop(t, 1.5)} /></S>
    <Kick t={t} d={d} a="Tired PFC slams the brake" right />
  </Drift>
);

export const micro_decision_drain: React.FC<ShotProps> = ({ t, d }) => (
  <Drift t={t} d={d}>
    <Title x={960} y={105} text="MICRO-CHOICES DRAIN FUEL" k={pop(t, 0.3)} size={66} color={C.amber} />
    <S>
      <FuelCan x={520} y={465} s={1.15} k={pop(t, 0.6)} />
      <HArrow x={780} y={465} len={180} p={pop(t, 1.2)} color={C.coral} />
      <BatteryLow x={1230} y={465} s={1.3} k={pop(t, 1.5)} />
    </S>
    <Sub x={960} y={670} text="50 emails + tiny scheduling choices → Evening cortex runs on fumes" k={pop(t, 1.9)} color={C.dim} size={30} />
  </Drift>
);

export const routine_shield: React.FC<ShotProps> = ({ t, d }) => (
  <Drift t={t} d={d}>
    <M n="M07_eureka" t={t} x={390} />
    <Tag x={1280} y={125} text="AUTOMATE TRIVIAL MORNING BETS" bg={C.teal} k={pop(t, 0.35)} size={34} />
    <S>
      <QuietFolder x={1060} y={445} s={1.15} k={pop(t, 0.7)} />
      <BatteryFull x={1510} y={445} s={1.25} k={pop(t, 1.3)} />
    </S>
    <Kick t={t} d={d} a="Fixed start routine" b="Saves fuel for big work" right />
  </Drift>
);

export const status_quo_statue: React.FC<ShotProps> = ({ t, d }) => (
  <Drift t={t} d={d}>
    <M n="M06_distracted" t={t} x={390} />
    <Title x={1265} y={115} text="DEFAULT = WAIT TIL TOMORROW" k={pop(t, 0.35)} size={58} color={C.coral} />
    <S>
      <StoneStatue x={1060} y={480} s={1.2} k={pop(t, 0.7)} />
      <BrainFreezeIce x={1480} y={480} s={1.15} k={pop(t, 1.3)} />
    </S>
    <Kick t={t} d={d} a="One extra wrinkle → Complete stall" right />
  </Drift>
);

export const combined_paralysis: React.FC<ShotProps> = ({ t, d }) => (
  <Drift t={t} d={d}>
    <Tag x={960} y={115} text="THE TRIPLE FREEZE EQUATION" bg={C.coral} k={pop(t, 0.3)} size={36} />
    <S>
      <JamJars24 x={440} y={415} s={0.95} k={pop(t, 0.6)} />
      <ScaleOverload x={960} y={415} s={1.05} k={pop(t, 1.1)} />
      <BatteryLow x={1480} y={415} s={1.05} k={pop(t, 1.6)} />
    </S>
    <Sub x={440} y={600} text="1. Overchoice" k={pop(t, 0.8)} color={C.amber} size={30} />
    <Sub x={960} y={600} text="2. Loss Aversion" k={pop(t, 1.3)} color={C.coral} size={30} />
    <Sub x={1480} y={600} text="3. Decision Fatigue" k={pop(t, 1.8)} color={C.coral} size={30} />
    <Kick t={t} d={d} a="Frozen at mile zero for months" />
  </Drift>
);

/* ================= c5 · The 3-Step Decisive Action Protocol ================= */

export const rehook_cure: React.FC<ShotProps> = ({ t, d }) => (
  <Drift t={t} d={d}>
    <M n="M07_eureka" t={t} x={390} />
    <GlassCard x={810} y={175} w={950} h={340} k={pop(t, 0.4)} accent={C.teal}>
      <div style={{ fontSize: 26, fontWeight: 900, color: C.teal }}>LATE RE-HOOK · THE UNFREEZE PROTOCOL</div>
      <div style={{ fontSize: 42, fontWeight: 900, color: C.text, marginTop: 14, lineHeight: 1.35 }}>
        How do you break Analysis Paralysis without turning reckless—or writing another unused goal list?
      </div>
    </GlassCard>
    <Kick t={t} d={d} a="Remove PFC from bottleneck" right />
  </Drift>
);

export const rules_overview: React.FC<ShotProps> = ({ t, d }) => (
  <Drift t={t} d={d}>
    <Tag x={960} y={115} text="3 STRUCTURAL DECISION PROTOCOLS" bg={C.teal} k={pop(t, 0.3)} size={38} />
    <S>
      <FunnelTwo x={460} y={425} s={1.05} k={pop(t, 0.6)} />
      <TwoDoors x={960} y={425} s={1.15} k={pop(t, 1.2)} />
      <ClipboardPlan x={1460} y={425} s={1.05} k={pop(t, 1.8)} />
    </S>
    <Sub x={460} y={625} text="1. 2-Option Funnel" k={pop(t, 0.8)} color={C.amber} size={30} />
    <Sub x={960} y={625} text="2. Two-Way Door" k={pop(t, 1.4)} color={C.teal} size={30} />
    <Sub x={1460} y={625} text="3. If-Then Cue" k={pop(t, 2.0)} color={C.amber} size={30} />
    <Kick t={t} d={d} a="Instant clarity" b="Zero new apps" />
  </Drift>
);

export const step_funnel_two: React.FC<ShotProps> = ({ t, d }) => (
  <HeroOr n="H5_clean_funnel" t={t} d={d} dim={0.28} fallback={<Stage mood="lab" t={t} d={d}><S><FunnelTwo x={960} y={480} s={1.5} k={1} /></S></Stage>}>
    <Drift t={t} d={d} amt={0.12}>
      <Tag x={960} y={130} text="STEP 1 · THE 2-OPTION FUNNEL + PARKING LOT" bg={C.amber} k={pop(t, 0.35)} size={38} />
      <GlassCard x={115} y={240} w={650} h={320} k={pop(t, 0.9)} accent={C.amber}>
        <div style={{ fontSize: 32, fontWeight: 900, color: C.amber }}>BRUTAL PRIORITY FILTER</div>
        <div style={{ fontSize: 28, color: C.text, marginTop: 14, lineHeight: 1.4 }}>
          Never walk up to work with 20 competing ambitions. Narrow the arena to 2–3 max for 90 days.
        </div>
      </GlassCard>
      <HBar x={115} y={615} w={520} p={lerp(1.0, 0.12, ramp(t, 1.4, d - 1.2))} color={C.teal} label="ACTIVE GOALS ON DESK" val="20 → 2" />
      <S><ParkingLot x={1510} y={515} s={1.15} k={pop(t, 1.1)} /></S>
      <Kick t={t} d={d} a="Protect top 2" b="Lock #4–20 away" right />
    </Drift>
  </HeroOr>
);

export const funnel_visual: React.FC<ShotProps> = ({ t, d }) => (
  <Drift t={t} d={d}>
    <M n="M02_pointing" t={t} x={390} />
    <GlassCard x={820} y={145} w={920} h={280} k={pop(t, 0.4)} accent={C.amber}>
      <div style={{ fontSize: 26, fontWeight: 900, color: C.amber }}>THE 90-DAY PARKING LOT</div>
      <div style={{ fontSize: 40, fontWeight: 900, color: C.text, marginTop: 10 }}>
        Circle Top 2–3 · Seal #4–20 Inside Vault
      </div>
    </GlassCard>
    <S>
      <ParkingLot x={1080} y={585} s={1.25} k={pop(t, 0.9)} />
      <Lock x={1520} y={585} s={1.1} k={pop(t, 1.5)} />
    </S>
    <Kick t={t} d={d} a="Avoid-at-all-costs list" right />
  </Drift>
);

export const kill_killers: React.FC<ShotProps> = ({ t, d }) => (
  <Drift t={t} d={d}>
    <M n="M03_shocked" t={t} x={390} />
    <Title x={1275} y={115} text="GOOD SECONDARIES ARE TRAPS" k={pop(t, 0.35)} size={54} color={C.coral} />
    <S>
      <RadarPing x={1080} y={465} s={1.2} k={pop(t, 0.7)} t={t} />
      <Cross x={1490} y={465} s={1.45} k={pop(t, 1.3)} />
    </S>
    <Kick t={t} d={d} a="Half-attractive #4–20 drain mastery" right />
  </Drift>
);

export const step_two_door: React.FC<ShotProps> = ({ t, d }) => (
  <Drift t={t} d={d}>
    <M n="M07_eureka" t={t} x={390} />
    <Tag x={1280} y={120} text="STEP 2 · ONE-WAY VS TWO-WAY DOORS" bg={C.teal} k={pop(t, 0.3)} size={36} />
    <S><TwoDoors x={1280} y={470} s={1.65} k={pop(t, 0.8)} /></S>
    <Kick t={t} d={d} a="Reversible? Walk straight through" right />
  </Drift>
);

export const door_split_logic: React.FC<ShotProps> = ({ t, d }) => (
  <Drift t={t} d={d}>
    <GlassCard x={160} y={180} w={740} h={430} k={pop(t, 0.5)} accent={C.teal}>
      <div style={{ fontSize: 40, fontWeight: 900, color: C.teal }}>TWO-WAY DOOR (90%)</div>
      <div style={{ fontSize: 28, color: C.text, marginTop: 14 }}>Headline · Book · Tool · Gym Plan</div>
      <div style={{ fontSize: 26, color: C.dim, marginTop: 12 }}>Fully reversible next week. Zero need for 5 spreadsheets.</div>
    </GlassCard>
    <GlassCard x={1020} y={180} w={740} h={430} k={pop(t, 1.4)} accent={C.coral}>
      <div style={{ fontSize: 40, fontWeight: 900, color: C.coral }}>ONE-WAY DOOR (10%)</div>
      <div style={{ fontSize: 28, color: C.text, marginTop: 14 }}>Major Debt · Career Move · Lease</div>
      <div style={{ fontSize: 26, color: C.dim, marginTop: 12 }}>Save slow careful analysis for these rare permanent bets.</div>
    </GlassCard>
    <Kick t={t} d={d} a="Treat small doors lightly" b="Move 10× faster" />
  </Drift>
);

export const door_60s_timer: React.FC<ShotProps> = ({ t, d }) => (
  <Drift t={t} d={d}>
    <M n="M10_victorious" t={t} x={390} />
    <Tag x={1280} y={135} text="REVERSIBLE BET → 60-SECOND TIMER" bg={C.amber} k={pop(t, 0.35)} size={36} />
    <S>
      <Clock x={1070} y={460} s={1.2} k={pop(t, 0.6)} m={Math.round(t * 30) % 60} red />
      <DiceChoice x={1510} y={460} s={1.25} k={pop(t, 1.3)} />
    </S>
    <Kick t={t} d={d} a="Pick fast & step through" right />
  </Drift>
);

export const step_if_then: React.FC<ShotProps> = ({ t, d }) => (
  <Drift t={t} d={d}>
    <M n="M02_pointing" t={t} x={390} />
    <Tag x={1280} y={120} text="STEP 3 · TIMEBOX + 'IF-THEN' CUE" bg={C.teal} k={pop(t, 0.3)} size={36} />
    <GlassCard x={820} y={210} w={920} h={280} k={pop(t, 0.7)} accent={C.teal}>
      <div style={{ fontSize: 24, fontWeight: 900, color: C.teal }}>PETER GOLLWITZER (1999 · 94 STUDIES)</div>
      <div style={{ fontSize: 46, fontWeight: 900, color: C.text, marginTop: 8 }}>Implementation Intentions</div>
      <div style={{ fontSize: 28, color: C.dim, marginTop: 10 }}>Pre-commit the exact cue + physical start action before doubt wakes up.</div>
    </GlassCard>
    <S><ClipboardPlan x={1280} y={625} s={1.0} k={pop(t, 1.3)} /></S>
    <Kick t={t} d={d} a="Proven across 94 studies" right />
  </Drift>
);

export const gollwitzer_rule: React.FC<ShotProps> = ({ t, d }) => (
  <Drift t={t} d={d}>
    <Title x={960} y={110} text="15-MIN CAP → 80% SCORE" k={pop(t, 0.35)} size={64} color={C.amber} />
    <S>
      <Gears x={660} y={465} s={1.15} k={pop(t, 0.6)} rot={t * 45} />
      <HArrow x={910} y={465} len={170} p={pop(t, 1.2)} color={C.teal} />
      <PenNote x={1280} y={465} s={1.25} k={pop(t, 1.5)} />
    </S>
    <Kick t={t} d={d} a="Stop open-ended tabs" b="Script exact IF-THEN cue" />
  </Drift>
);

export const if_then_example: React.FC<ShotProps> = ({ t, d }) => (
  <Drift t={t} d={d}>
    <M n="M01_explaining" t={t} x={390} />
    <GlassCard x={820} y={165} w={920} h={310} k={pop(t, 0.4)} accent={C.amber}>
      <div style={{ fontSize: 24, fontWeight: 900, color: C.amber }}>EXAMPLE IMPLEMENTATION CUE</div>
      <div style={{ fontSize: 38, fontWeight: 900, color: C.text, marginTop: 14, lineHeight: 1.35 }}>
        “IF 8:00 AM coffee is poured, THEN I write 300 messy words on Project 1—zero debate.”
      </div>
    </GlassCard>
    <S><CoffeeCup x={1110} y={615} s={1.1} k={pop(t, 1.0)} /><PenNote x={1490} y={615} s={1.15} k={pop(t, 1.5)} /></S>
    <Kick t={t} d={d} a="Cue fires automatically" right />
  </Drift>
);

export const ninety_percent_rule: React.FC<ShotProps> = ({ t, d }) => (
  <Drift t={t} d={d}>
    <M n="M07_eureka" t={t} x={390} />
    <GlassCard x={820} y={150} w={920} h={310} k={pop(t, 0.4)} accent={C.teal}>
      <div style={{ fontSize: 24, fontWeight: 900, color: C.teal }}>ESSENTIALISM FILTER</div>
      <div style={{ fontSize: 54, fontWeight: 900, color: C.text, marginTop: 8 }}>THE 90% RULE</div>
      <div style={{ fontSize: 28, color: C.dim, marginTop: 12 }}>
        Rate any shiny new idea from 0 to 100. If it scores below 90, cross it out automatically.
      </div>
    </GlassCard>
    <HBar x={820} y={540} w={920} p={0.9 * ramp(t, 1.1, 2.0)} color={C.teal} label="THRESHOLD TO ENTER ACTIVE LIST" val="90 / 100" />
    <Kick t={t} d={d} a="Below 90% → Automatic NO" right />
  </Drift>
);

export const feedback_beats_guess: React.FC<ShotProps> = ({ t, d }) => (
  <Drift t={t} d={d}>
    <Title x={960} y={115} text="ACTION TEACHES FASTER" k={pop(t, 0.35)} size={66} color={C.teal} />
    <HBar x={430} y={300} w={1060} p={0.92 * ramp(t, 0.5, 1.5)} color={C.teal} label="10 Minutes Real-World Feedback" val="HIGH SIGNAL" />
    <HBar x={430} y={480} w={1060} p={0.18 * ramp(t, 1.2, 2.1)} color={C.coral} label="12 Hours Hypothetical Pros & Cons" val="LOW SIGNAL" />
    <Kick t={t} d={d} a="Real feedback > Paper guessing" />
  </Drift>
);

export const unfrozen_payoff: React.FC<ShotProps> = ({ t, d }) => (
  <Drift t={t} d={d}>
    <M n="M10_victorious" t={t} x={390} />
    <Title x={1275} y={115} text="20 FUZZY GOALS → 1 DOOR" k={pop(t, 0.35)} size={62} color={C.teal} />
    <S>
      <FunnelTwo x={1060} y={470} s={1.15} k={pop(t, 0.7)} />
      <Check x={1510} y={470} s={1.6} k={pop(t, 1.5)} />
    </S>
    <Kick t={t} d={d} a="Paralysis vanishes cleanly" right />
  </Drift>
);

export const momentum_shift: React.FC<ShotProps> = ({ t, d }) => (
  <Drift t={t} d={d}>
    <M n="M12_running" t={t} x={430} y={620} size={680} />
    <S>
      <FlowWave x={1280} y={420} s={1.55} k={pop(t, 0.6)} />
    </S>
    <HBar x={840} y={625} w={880} p={ramp(t, 0.8, d - 1.2)} color={C.teal} label="NERVOUS TENSION → FORWARD MOMENTUM" val="IN MOTION" />
  </Drift>
);

/* ================= c6 · [BRIDGE_TRANSITION] -> Episode 05 ================= */

export const bridge_chain_fear: React.FC<ShotProps> = ({ t, d }) => (
  <Drift t={t} d={d}>
    <M n="M01_explaining" t={t} x={390} />
    <GlassCard x={820} y={160} w={920} h={310} k={pop(t, 0.4)} accent={C.amber}>
      <div style={{ fontSize: 24, fontWeight: 900, color: C.amber }}>SEASON 1 CHAIN RECAP</div>
      <div style={{ fontSize: 38, fontWeight: 900, color: C.text, marginTop: 14, lineHeight: 1.4 }}>
        EP01: Amygdala Fear Trigger · EP02: Cheap Dopamine Crash
      </div>
    </GlassCard>
    <Kick t={t} d={d} a="Threat + Dopamine mapped" right />
  </Drift>
);

export const bridge_chain_residue: React.FC<ShotProps> = ({ t, d }) => (
  <Drift t={t} d={d}>
    <Title x={960} y={115} text="EP03: ATTENTION RESIDUE" k={pop(t, 0.3)} size={66} color={C.coral} />
    <S>
      <BrowserTabs x={660} y={455} s={1.2} k={pop(t, 0.6)} />
      <HArrow x={900} y={455} len={170} p={pop(t, 1.1)} color={C.coral} />
      <MemoryCubes x={1270} y={455} s={1.2} k={pop(t, 1.4)} />
    </S>
    <Kick t={t} d={d} a="Context switching cleared" />
  </Drift>
);

export const bridge_ep04_done: React.FC<ShotProps> = ({ t, d }) => (
  <Drift t={t} d={d}>
    <Tag x={960} y={120} text="EP04 ✓ ANALYSIS PARALYSIS BROKEN" bg={C.teal} k={pop(t, 0.35)} size={42} />
    <S>
      <BrainFreezeIce x={610} y={455} s={1.15} k={pop(t, 0.6)} />
      <HArrow x={870} y={455} len={180} p={pop(t, 1.1)} color={C.teal} />
      <TwoDoors x={1280} y={455} s={1.25} k={pop(t, 1.4)} />
    </S>
    <Kick t={t} d={d} a="Overload shrunk to 1 reversible door" />
  </Drift>
);

export const bridge_warning: React.FC<ShotProps> = ({ t, d }) => (
  <Drift t={t} d={d}>
    <M n="M05_panicked" t={t} x={390} />
    <Title x={1275} y={115} text="ONE SILENT DANGER LEFT..." k={pop(t, 0.35)} size={62} color={C.coral} />
    <S><AlarmButton x={1110} y={455} s={1.15} k={pop(t, 0.7)} /><Phone x={1480} y={455} s={1.15} k={pop(t, 1.3)} /></S>
    <Kick t={t} d={d} a="Why do old routines still hijack?" right />
  </Drift>
);

export const bridge_basal_ganglia: React.FC<ShotProps> = ({ t, d }) => (
  <Drift t={t} d={d}>
    <M n="M04_overthinking" t={t} x={390} />
    <GlassCard x={820} y={150} w={920} h={290} k={pop(t, 0.4)} accent={C.amber}>
      <div style={{ fontSize: 26, fontWeight: 900, color: C.amber }}>BASAL GANGLIA AUTOPILOT</div>
      <div style={{ fontSize: 42, fontWeight: 900, color: C.text, marginTop: 10 }}>
        Repeated Avoidance Becomes Habit
      </div>
    </GlassCard>
    <S><BasalLoop x={1290} y={605} s={1.2} k={pop(t, 1.0)} t={t} /></S>
    <Kick t={t} d={d} a="Wired deep below conscious effort" right />
  </Drift>
);

export const bridge_ep05: React.FC<ShotProps> = ({ t, d }) => (
  <HeroOr n="H6_habit_loop_bridge" t={t} d={d} dim={0.22} fallback={<Stage mood="warm" t={t} d={d}><M n="M02_pointing" t={t} x={430} /></Stage>}>
    <Drift t={t} d={d} amt={0.12}>
      <Tag x={960} y={130} text="NEXT IN SERIES: EPISODE 05" bg={C.coral} k={pop(t, 0.35)} size={34} />
      <GlassCard x={110} y={240} w={650} h={310} k={pop(t, 0.9)} accent={C.coral}>
        <div style={{ fontSize: 32, fontWeight: 900, color: C.coral }}>THE HABIT LOOP</div>
        <div style={{ fontSize: 28, color: C.text, marginTop: 14, lineHeight: 1.4 }}>
          How your Basal Ganglia automates scrolling & avoidance—and how to overwrite it from the inside.
        </div>
      </GlassCard>
      <S><BasalLoop x={390} y={690} s={0.85} k={pop(t, 1.2)} t={t} /></S>
      <Kick t={t} d={d} a="Cue → Routine → Reward" b="Next in Ep 05" />
    </Drift>
  </HeroOr>
);

/* ================= c7 · [SINGLE_OUTRO] ================= */

export const outro_card: React.FC<ShotProps> = ({ t, d }) => (
  <Drift t={t} d={d}>
    <M n="M02_pointing" t={t} x={390} />
    <HArrow x={670} y={320} len={130} p={pop(t, 0.4)} color={C.amber} />
    <GlassCard x={830} y={180} w={920} h={320} k={pop(t, 0.6)} accent={C.amber}>
      <div style={{ fontSize: 24, fontWeight: 900, color: C.amber }}>UP NEXT · EPISODE 05</div>
      <div style={{ fontSize: 52, fontWeight: 900, color: C.text, marginTop: 10 }}>The Habit Loop</div>
      <div style={{ fontSize: 28, color: C.dim, marginTop: 12 }}>How Your Brain Automates Laziness (And Rewires Itself)</div>
    </GlassCard>
    <Kick t={t} d={d} a="Episode 05 continues the chain →" right />
  </Drift>
);

export const outro_end: React.FC<ShotProps> = ({ t, d }) => (
  <Drift t={t} d={d}>
    <M n="M10_victorious" t={t} x={410} />
    <Title x={1220} y={280} text="SEE YOU IN EPISODE 05." k={pop(t, 0.3)} size={72} color={C.amber} />
    <Tag x={1220} y={450} text="CURIOSHIFT" bg={C.teal} k={pop(t, 0.9)} size={36} />
  </Drift>
);

export const SHOTS: Record<string, React.FC<ShotProps>> = {
  hook_notebook, hook_twenty_goals, hook_two_hours, hook_no_phone, hook_paradox, hook_promise,
  jam_booth_setup, jam_24_crowd, jam_24_drop, jam_6_table, jam_6_win, jam_essay_study, jam_essay_result,
  restaurant_menu_joke, cortex_bottleneck, miller_ram_4, hick_law_curve, cross_pairs_math, reutskaja_2018, fmri_peak_12, fmri_crash_24,
  rehook_freedom, tversky_shafir_1992, single_bargain_buy, double_bargain_freeze, two_vs_two, loss_aversion_2x, loss_killing_nine,
  schwartz_2004, maximizer_trap, satisficer_calm, regret_aftermath, opportunity_cost_brain,
  rehook_research, research_disguise, amygdala_relief_cue, danziger_2011, status_quo_curve, fatigue_status_quo,
  micro_decision_drain, routine_shield, status_quo_statue, combined_paralysis,
  rehook_cure, rules_overview, step_funnel_two, funnel_visual, kill_killers, step_two_door, door_split_logic, door_60s_timer,
  step_if_then, gollwitzer_rule, if_then_example, ninety_percent_rule, feedback_beats_guess, unfrozen_payoff, momentum_shift,
  bridge_chain_fear, bridge_chain_residue, bridge_ep04_done, bridge_warning, bridge_basal_ganglia, bridge_ep05,
  outro_card, outro_end,
};
