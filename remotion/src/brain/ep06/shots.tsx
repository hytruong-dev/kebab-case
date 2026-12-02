// Episode 06 "The 7-Day Neuroplasticity Reset That Rewires Your Brain" — 56 shots
// Continuous flow without PART cards [TASTE-38], modular [BRIDGE_TRANSITION] -> Season 2 + [SINGLE_OUTRO].
// All objects/characters come from Gemini assets in iconsImg.tsx [TASTE-35], animated with Drift + Kick + timed reveals.
import React from "react";
import { Arrow, BottomMascot, C, FONT, GlassCard, Hero, Pic, S, Stage, Tag, Title, lerp, pop, ramp, useHas } from "../kit";
import {
  BatteryFull, BedsidePad,
  Calendar66, ChargerPlug, Check, ChemKeyPair, Clock, Cross,
  FlowWave, GrayscalePhone, HeadSpotlight, Lock, MyelinWrap, NotebookWindow, NsdrMoon,
  ParkingLot, Phone, QuietFolder, ReceptorsUp, Season1Compass, SeesawPain,
  SevenBlocks, SpotlightEye, StageSpotlight, SunlightOrb, SynapseLock,
  TwoMinSand, UltradianWave, WalkingShoe, WetClayBrain,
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

/* ================= c1 · Why Day-3 Detoxes Crash ================= */

export const hook_detox_fail: React.FC<ShotProps> = ({ t, d }) => (
  <HeroOr n="H1_day3_detox_crash" t={t} d={d} dim={0.22} fallback={<Stage mood="alert" t={t} d={d}><M n="M01_explaining" t={t} x={430} /></Stage>}>
    <Drift t={t} d={d} amt={0.11}>
      <Tag x={340} y={130} text="SUNDAY NIGHT RESET" bg={C.amber} k={pop(t, 0.3)} size={28} />
      <Title x={120} y={240} align="left" text="DAY 1: ALL IN" k={pop(t, 0.5)} size={80} />
      <Sub x={430} y={325} text="3 apps deleted · 5 AM alarm · Cold turkey" k={pop(t, 0.7)} color={C.dim} size={30} />
      <S><Clock x={1500} y={450} s={1.2} k={pop(t, 0.9)} m={Math.round(t * 20) % 60} /></S>
      <Kick t={t} d={d} a="Pure willpower sprint" b="What happens by Day 3?" right />
    </Drift>
  </HeroOr>
);

export const hook_day3_crash: React.FC<ShotProps> = ({ t, d }) => (
  <Drift t={t} d={d}>
    <M n="M08_burnout" t={t} x={390} />
    <Title x={1265} y={115} text="DAY 3: THE CRASH" k={pop(t, 0.35)} size={66} color={C.coral} />
    <HBar x={830} y={310} w={850} p={lerp(0.95, 0.12, ramp(t, 0.6, 2.0))} color={C.coral} label="Dopamine Baseline (48h Later)" val="HOLLOW" />
    <Kick t={t} d={d} a="Brain fog → Relapse twice as hard" right />
  </Drift>
);

export const hook_wrong_switch: React.FC<ShotProps> = ({ t, d }) => (
  <Drift t={t} d={d}>
    <Title x={960} y={110} text="STARVING VS REWIRING" k={pop(t, 0.3)} size={68} color={C.amber} />
    <S>
      <Cross x={640} y={465} s={1.4} k={pop(t, 0.6)} />
      <HArrow x={880} y={465} len={170} p={pop(t, 1.1)} color={C.teal} />
      <MyelinWrap x={1270} y={465} s={1.25} k={pop(t, 1.4)} />
    </S>
    <Kick t={t} d={d} a="Not weak willpower" b="Wrong biological switch" />
  </Drift>
);

export const hook_two_phase: React.FC<ShotProps> = ({ t, d }) => (
  <Drift t={t} d={d}>
    <M n="M07_eureka" t={t} x={390} />
    <Tag x={1280} y={125} text="2-PHASE ADULT NEUROPLASTICITY" bg={C.teal} k={pop(t, 0.35)} size={34} />
    <S>
      <ChemKeyPair x={1080} y={470} s={1.2} k={pop(t, 0.7)} />
      <NsdrMoon x={1490} y={470} s={1.15} k={pop(t, 1.3)} t={t} />
    </S>
    <Kick t={t} d={d} a="Phase 1: Tag awake" b="Phase 2: Wire asleep" right />
  </Drift>
);

export const hook_promise: React.FC<ShotProps> = ({ t, d }) => (
  <Drift t={t} d={d}>
    <M n="M02_pointing" t={t} x={390} />
    <Tag x={1280} y={125} text="SEASON 1 FINALE · 7-DAY RESET" bg={C.amber} k={pop(t, 0.35)} size={34} />
    <S><SevenBlocks x={1280} y={465} s={1.45} k={pop(t, 0.7)} /></S>
    <Kick t={t} d={d} a="Stanford · UCSF · Baylor sleep labs" right />
  </Drift>
);

export const hook_cost_loop: React.FC<ShotProps> = ({ t, d }) => (
  <Drift t={t} d={d}>
    <M n="M04_overthinking" t={t} x={390} />
    <GlassCard x={820} y={165} w={920} h={310} k={pop(t, 0.4)} accent={C.coral}>
      <div style={{ fontSize: 24, fontWeight: 900, color: C.coral }}>THE CRASH-AND-BURN TRAP</div>
      <div style={{ fontSize: 42, fontWeight: 900, color: C.text, marginTop: 12, lineHeight: 1.35 }}>
        Repeated failed detoxes train your brain to expect defeat before starting.
      </div>
    </GlassCard>
    <Kick t={t} d={d} a="Not bad genetics — bad protocol" right />
  </Drift>
);

/* ================= c2 · The Two-Switch Adult Neuroplasticity Engine ================= */

export const child_vs_adult: React.FC<ShotProps> = ({ t, d }) => (
  <Drift t={t} d={d}>
    <Title x={960} y={110} text="BEFORE AGE 25: WET CLAY" k={pop(t, 0.3)} size={66} color={C.teal} />
    <S>
      <WetClayBrain x={640} y={465} s={1.25} k={pop(t, 0.6)} />
      <HArrow x={890} y={465} len={170} p={pop(t, 1.1)} color={C.amber} />
      <SynapseLock x={1270} y={465} s={1.25} k={pop(t, 1.4)} />
    </S>
    <Kick t={t} d={d} a="Childhood: Passive" b="Adulthood: Locked gate" />
  </Drift>
);

export const merzenich_adult_gate: React.FC<ShotProps> = ({ t, d }) => (
  <HeroOr n="H2_two_key_plasticity" t={t} d={d} dim={0.25} fallback={<Stage mood="mind" t={t} d={d}><S><SynapseLock x={960} y={480} s={1.5} k={1} /></S></Stage>}>
    <Drift t={t} d={d} amt={0.11}>
      <Tag x={960} y={125} text="MICHAEL MERZENICH · UCSF" bg={C.amber} k={pop(t, 0.35)} size={36} />
      <GlassCard x={115} y={240} w={660} h={310} k={pop(t, 0.9)} accent={C.amber}>
        <div style={{ fontSize: 30, fontWeight: 900, color: C.amber }}>WHY THE GATE LOCKS</div>
        <div style={{ fontSize: 28, color: C.text, marginTop: 14, lineHeight: 1.4 }}>
          Adult brains seal passive rewiring so random daily noise cannot corrupt survival skills.
        </div>
      </GlassCard>
      <S><SynapseLock x={1440} y={500} s={1.3} k={pop(t, 1.1)} /></S>
      <Kick t={t} d={d} a="Gate requires deliberate keys" right />
    </Drift>
  </HeroOr>
);

export const two_chemical_keys: React.FC<ShotProps> = ({ t, d }) => (
  <Drift t={t} d={d}>
    <M n="M02_pointing" t={t} x={390} />
    <Title x={1265} y={115} text="2 CHEMICAL KEYS TO UNLOCK" k={pop(t, 0.35)} size={58} color={C.teal} />
    <S><ChemKeyPair x={1280} y={465} s={1.45} k={pop(t, 0.8)} /></S>
    <Kick t={t} d={d} a="Norepinephrine + Acetylcholine" right />
  </Drift>
);

export const norepinephrine_strain: React.FC<ShotProps> = ({ t, d }) => (
  <Drift t={t} d={d}>
    <M n="M01_explaining" t={t} x={390} />
    <GlassCard x={820} y={160} w={920} h={300} k={pop(t, 0.4)} accent={C.amber}>
      <div style={{ fontSize: 24, fontWeight: 900, color: C.amber }}>KEY 1 · NOREPINEPHRINE</div>
      <div style={{ fontSize: 46, fontWeight: 900, color: C.text, marginTop: 10 }}>The Agitation Signal</div>
      <div style={{ fontSize: 28, color: C.dim, marginTop: 12 }}>
        Released precisely during mild, slightly uncomfortable mental effort—alerting circuits to wake up.
      </div>
    </GlassCard>
    <HBar x={820} y={530} w={920} p={0.82 * ramp(t, 1.1, 2.0)} color={C.amber} label="ALERTNESS / STRAIN SIGNAL" val="ACTIVE" />
    <Kick t={t} d={d} a="Strain is the ignition switch" right />
  </Drift>
);

export const acetylcholine_spot: React.FC<ShotProps> = ({ t, d }) => (
  <Drift t={t} d={d}>
    <Title x={960} y={110} text="KEY 2 · ACETYLCHOLINE SPOTLIGHT" k={pop(t, 0.3)} size={60} color={C.teal} />
    <S>
      <SpotlightEye x={640} y={465} s={1.25} k={pop(t, 0.6)} />
      <HArrow x={890} y={465} len={170} p={pop(t, 1.1)} color={C.teal} />
      <MyelinWrap x={1270} y={465} s={1.25} k={pop(t, 1.4)} />
    </S>
    <Kick t={t} d={d} a="Nucleus Basalis marks exact active synapses" />
  </Drift>
);

export const visual_focus_trick: React.FC<ShotProps> = ({ t, d }) => (
  <Drift t={t} d={d}>
    <M n="M07_eureka" t={t} x={390} />
    <Title x={1265} y={115} text="30-SEC VISUAL FOCUS LOCK" k={pop(t, 0.35)} size={58} color={C.teal} />
    <S>
      <SpotlightEye x={1080} y={470} s={1.2} k={pop(t, 0.7)} />
      <Clock x={1490} y={470} s={1.1} k={pop(t, 1.2)} m={Math.round(t * 20) % 60} />
    </S>
    <Kick t={t} d={d} a="Narrow eyes → Brainstem lock fires" right />
  </Drift>
);

export const lembke_homeostasis: React.FC<ShotProps> = ({ t, d }) => (
  <Drift t={t} d={d}>
    <M n="M01_explaining" t={t} x={390} />
    <GlassCard x={820} y={150} w={920} h={300} k={pop(t, 0.4)} accent={C.coral}>
      <div style={{ fontSize: 24, fontWeight: 900, color: C.coral }}>DR. ANNA LEMBKE · STANFORD</div>
      <div style={{ fontSize: 48, fontWeight: 900, color: C.text, marginTop: 10 }}>The Pleasure–Pain Seesaw</div>
      <div style={{ fontSize: 28, color: C.dim, marginTop: 12 }}>
        Chronic scrolling jams the pain side heavy so ordinary life feels unbearably dull.
      </div>
    </GlassCard>
    <S><SeesawPain x={1290} y={615} s={1.15} k={pop(t, 1.0)} /></S>
    <Kick t={t} d={d} a="Homeostasis pushes back hard" right />
  </Drift>
);

export const pain_seesaw_tilt: React.FC<ShotProps> = ({ t, d }) => (
  <Drift t={t} d={d}>
    <Title x={960} y={115} text="WHY WITHDRAWAL FEELS GRAY" k={pop(t, 0.3)} size={62} color={C.coral} />
    <HBar x={380} y={300} w={1160} p={0.22 * ramp(t, 0.5, 1.4)} color={C.coral} label="D2 Receptor Baseline After Overstimulation" val="NUMBED" />
    <HBar x={380} y={480} w={1160} p={0.9 * ramp(t, 1.2, 2.2)} color={C.teal} label="D2 Sensitivity After Reset Days" val="RESTORED" />
    <Kick t={t} d={d} a="Rebuild baseline before heavy sprints" />
  </Drift>
);

export const ultradian_90_clock: React.FC<ShotProps> = ({ t, d }) => (
  <Drift t={t} d={d}>
    <M n="M02_pointing" t={t} x={390} />
    <Title x={1265} y={115} text="90-MIN ULTRADIAN TIDES" k={pop(t, 0.35)} size={60} color={C.amber} />
    <S><UltradianWave x={1280} y={465} s={1.4} k={pop(t, 0.8)} /></S>
    <Kick t={t} d={d} a="Gloria Mark: Focus waves peak then dip" right />
  </Drift>
);

export const d2_receptor_recovery: React.FC<ShotProps> = ({ t, d }) => (
  <Drift t={t} d={d}>
    <Title x={960} y={110} text="RECEPTORS RESENSITIZE SLOWLY" k={pop(t, 0.3)} size={60} color={C.teal} />
    <S><ReceptorsUp x={960} y={465} s={1.45} k={pop(t, 0.7)} /></S>
    <Kick t={t} d={d} a="Quiet tasks stop feeling gray" />
  </Drift>
);

export const strain_is_signal: React.FC<ShotProps> = ({ t, d }) => (
  <Drift t={t} d={d}>
    <M n="M07_eureka" t={t} x={390} />
    <GlassCard x={820} y={165} w={920} h={310} k={pop(t, 0.4)} accent={C.amber}>
      <div style={{ fontSize: 24, fontWeight: 900, color: C.amber }}>REFRAME MINUTE-8 FRUSTRATION</div>
      <div style={{ fontSize: 42, fontWeight: 900, color: C.text, marginTop: 12, lineHeight: 1.35 }}>
        That restless mental itch does NOT mean you lack talent—it means plasticity just unlocked.
      </div>
    </GlassCard>
    <Kick t={t} d={d} a="Lean into the itch for 10 more min" right />
  </Drift>
);

/* ================= c3 · Why Grinding 10 Hours Makes You Worse ================= */

export const rehook_grind_myth: React.FC<ShotProps> = ({ t, d }) => (
  <HeroOr n="H3_offline_replay" t={t} d={d} dim={0.25} fallback={<Stage mood="mind" t={t} d={d}><S><NsdrMoon x={960} y={480} s={1.5} k={1} t={t} /></S></Stage>}>
    <Drift t={t} d={d} amt={0.11}>
      <Tag x={960} y={125} text="RE-HOOK · THE 10-HOUR GRIND MYTH" bg={C.coral} k={pop(t, 0.35)} size={34} />
      <GlassCard x={115} y={240} w={660} h={310} k={pop(t, 0.9)} accent={C.coral}>
        <div style={{ fontSize: 30, fontWeight: 900, color: C.coral }}>WHY MORE HOURS HURTS</div>
        <div style={{ fontSize: 28, color: C.text, marginTop: 14, lineHeight: 1.4 }}>
          If effort tags synapses, why does grinding 10 straight hours make you slower by Friday?
        </div>
      </GlassCard>
      <S><NsdrMoon x={1450} y={500} s={1.3} k={pop(t, 1.1)} t={t} /></S>
      <Kick t={t} d={d} a="Wiring happens OFFLINE" right />
    </Drift>
  </HeroOr>
);

export const tagging_not_wiring: React.FC<ShotProps> = ({ t, d }) => (
  <Drift t={t} d={d}>
    <Title x={960} y={110} text="FOCUS TAGS — IT DOES NOT WIRE" k={pop(t, 0.3)} size={60} color={C.amber} />
    <S>
      <ChemKeyPair x={640} y={465} s={1.2} k={pop(t, 0.6)} />
      <HArrow x={890} y={465} len={170} p={pop(t, 1.1)} color={C.teal} />
      <MyelinWrap x={1270} y={465} s={1.25} k={pop(t, 1.4)} />
    </S>
    <Kick t={t} d={d} a="Sticky tags wait for quiet rest" />
  </Drift>
);

export const burnout_grind_trap: React.FC<ShotProps> = ({ t, d }) => (
  <Drift t={t} d={d}>
    <M n="M08_burnout" t={t} x={390} />
    <Title x={1265} y={115} text="ZERO REST = ZERO MYELIN" k={pop(t, 0.35)} size={60} color={C.coral} />
    <HBar x={830} y={320} w={850} p={0.9 * ramp(t, 0.6, 1.9)} color={C.coral} label="Cortisol Flooding Hippocampus" val="BLOCKED" />
    <Kick t={t} d={d} a="Starves offline consolidation window" right />
  </Drift>
);

export const buzsaki_20x_replay: React.FC<ShotProps> = ({ t, d }) => (
  <Drift t={t} d={d}>
    <M n="M01_explaining" t={t} x={390} />
    <GlassCard x={820} y={150} w={920} h={300} k={pop(t, 0.4)} accent={C.teal}>
      <div style={{ fontSize: 24, fontWeight: 900, color: C.teal }}>BUZSÁKI & WALKER (NATURE NEUROSCIENCE)</div>
      <div style={{ fontSize: 52, fontWeight: 900, color: C.text, marginTop: 8 }}>10–20× OFFLINE REPLAY</div>
      <div style={{ fontSize: 28, color: C.dim, marginTop: 10 }}>
        Hippocampal sharp-wave ripples replay tagged neural patterns 20× faster during rest.
      </div>
    </GlassCard>
    <HBar x={820} y={530} w={920} p={0.95 * ramp(t, 1.1, 2.2)} color={C.teal} label="RESTING REPLAY SPEED" val="20× FASTER" />
    <Kick t={t} d={d} a="Your silent brain practices at 20×" right />
  </Drift>
);

export const nsdr_window: React.FC<ShotProps> = ({ t, d }) => (
  <Drift t={t} d={d}>
    <Title x={960} y={110} text="20-MIN NSDR ACCELERATION" k={pop(t, 0.3)} size={64} color={C.teal} />
    <S>
      <NsdrMoon x={640} y={465} s={1.25} k={pop(t, 0.6)} t={t} />
      <HArrow x={890} y={465} len={170} p={pop(t, 1.1)} color={C.teal} />
      <BatteryFull x={1270} y={465} s={1.25} k={pop(t, 1.4)} />
    </S>
    <Kick t={t} d={d} a="Eyes closed · Zero feeds · Immediate replay" />
  </Drift>
);

export const boredom_dopamine_heal: React.FC<ShotProps> = ({ t, d }) => (
  <Drift t={t} d={d}>
    <M n="M13_relaxing" t={t} x={430} y={620} size={680} />
    <Title x={1265} y={115} text="10 MIN PURE BOREDOM" k={pop(t, 0.35)} size={62} color={C.teal} />
    <S><ReceptorsUp x={1280} y={465} s={1.35} k={pop(t, 0.8)} /></S>
    <Kick t={t} d={d} a="Sweeps residue + lowers craving bar" right />
  </Drift>
);

export const sleep_myelin_cement: React.FC<ShotProps> = ({ t, d }) => (
  <Drift t={t} d={d}>
    <Title x={960} y={110} text="DEEP SLEEP CEMENTS MYELIN" k={pop(t, 0.3)} size={64} color={C.teal} />
    <S>
      <NsdrMoon x={640} y={465} s={1.2} k={pop(t, 0.6)} t={t} />
      <HArrow x={890} y={465} len={170} p={pop(t, 1.1)} color={C.amber} />
      <MyelinWrap x={1270} y={465} s={1.3} k={pop(t, 1.4)} />
    </S>
    <Kick t={t} d={d} a="Oligodendrocytes insulate replayed wires" />
  </Drift>
);

export const agitation_is_gate: React.FC<ShotProps> = ({ t, d }) => (
  <Drift t={t} d={d}>
    <M n="M07_eureka" t={t} x={390} />
    <Title x={1265} y={115} text="FRUSTRATION = SWITCH ON" k={pop(t, 0.35)} size={60} color={C.amber} />
    <S><ChemKeyPair x={1280} y={470} s={1.4} k={pop(t, 0.8)} /></S>
    <Kick t={t} d={d} a="Stay 5 more min past the itch" right />
  </Drift>
);

export const walker_sleep_loss: React.FC<ShotProps> = ({ t, d }) => (
  <Drift t={t} d={d}>
    <Title x={960} y={115} text="MATTHEW WALKER · SLEEP LAB" k={pop(t, 0.3)} size={64} color={C.coral} />
    <HBar x={380} y={300} w={1160} p={0.92 * ramp(t, 0.5, 1.5)} color={C.teal} label="Full Deep Sleep Encoding" val="100%" />
    <HBar x={380} y={480} w={1160} p={0.55 * ramp(t, 1.1, 2.1)} color={C.coral} label="Sleep-Deprived Hippocampus" val="-40% DROP" />
    <Kick t={t} d={d} a="Never sacrifice sleep for late cramming" />
  </Drift>
);

export const quiet_buffer_magic: React.FC<ShotProps> = ({ t, d }) => (
  <Drift t={t} d={d}>
    <M n="M02_pointing" t={t} x={390} />
    <Title x={1265} y={115} text="5-MIN WINDOW GAP" k={pop(t, 0.35)} size={64} color={C.teal} />
    <S>
      <QuietFolder x={1080} y={470} s={1.2} k={pop(t, 0.7)} />
      <Check x={1490} y={470} s={1.55} k={pop(t, 1.3)} />
    </S>
    <Kick t={t} d={d} a="Stabilizes memory before next task" right />
  </Drift>
);

/* ================= c4 · Days 1–4: Dopamine Recovery & Boredom Buffers ================= */

export const seven_day_blueprint: React.FC<ShotProps> = ({ t, d }) => (
  <Drift t={t} d={d}>
    <Tag x={960} y={115} text="THE 7-DAY NEUROPLASTICITY PROTOCOL" bg={C.amber} k={pop(t, 0.3)} size={38} />
    <S><SevenBlocks x={960} y={455} s={1.65} k={pop(t, 0.7)} /></S>
    <Kick t={t} d={d} a="Zero extreme monk rules" b="1 calibrated upgrade per phase" />
  </Drift>
);

export const day1_clear_trough: React.FC<ShotProps> = ({ t, d }) => (
  <Drift t={t} d={d}>
    <M n="M07_eureka" t={t} x={390} />
    <Tag x={1280} y={125} text="DAYS 1–2 · CLEAR MORNING BASELINE" bg={C.amber} k={pop(t, 0.35)} size={34} />
    <S>
      <SunlightOrb x={1080} y={470} s={1.25} k={pop(t, 0.7)} />
      <Phone x={1490} y={470} s={1.0} k={pop(t, 1.2)} />
      <Cross x={1490} y={470} s={1.3} k={pop(t, 1.6)} />
    </S>
    <Kick t={t} d={d} a="Zero scroll 30 min + Outdoor light" right />
  </Drift>
);

export const morning_cortisol_anchor: React.FC<ShotProps> = ({ t, d }) => (
  <Drift t={t} d={d}>
    <Title x={960} y={110} text="SUNLIGHT ANCHORS CORTISOL" k={pop(t, 0.3)} size={64} color={C.amber} />
    <S>
      <SunlightOrb x={640} y={465} s={1.3} k={pop(t, 0.6)} />
      <HArrow x={890} y={465} len={170} p={pop(t, 1.1)} color={C.teal} />
      <BatteryFull x={1270} y={465} s={1.25} k={pop(t, 1.4)} />
    </S>
    <Kick t={t} d={d} a="Protects dopamine baseline before breakfast" />
  </Drift>
);

export const day1_phone_exile: React.FC<ShotProps> = ({ t, d }) => (
  <Drift t={t} d={d}>
    <M n="M02_pointing" t={t} x={390} />
    <Title x={1265} y={115} text="GRAYSCALE + HALLWAY CHARGER" k={pop(t, 0.35)} size={56} color={C.teal} />
    <S>
      <GrayscalePhone x={1080} y={470} s={1.25} k={pop(t, 0.7)} />
      <ChargerPlug x={1490} y={470} s={1.2} k={pop(t, 1.3)} />
    </S>
    <Kick t={t} d={d} a="20-sec friction from Episode 05" right />
  </Drift>
);

export const day3_boredom_walk: React.FC<ShotProps> = ({ t, d }) => (
  <HeroOr n="H4_boredom_walk" t={t} d={d} dim={0.22} fallback={<Stage mood="lab" t={t} d={d}><S><WalkingShoe x={960} y={480} s={1.5} k={1} /></S></Stage>}>
    <Drift t={t} d={d} amt={0.11}>
      <Tag x={960} y={125} text="DAYS 3–4 · BOREDOM BUFFERS" bg={C.teal} k={pop(t, 0.35)} size={36} />
      <GlassCard x={115} y={240} w={660} h={310} k={pop(t, 0.9)} accent={C.teal}>
        <div style={{ fontSize: 30, fontWeight: 900, color: C.teal }}>20-MIN SILENT WALK</div>
        <div style={{ fontSize: 28, color: C.text, marginTop: 14, lineHeight: 1.4 }}>
          Zero podcasts, zero music, zero phone—let your Default Mode Network breathe.
        </div>
      </GlassCard>
      <S><WalkingShoe x={1450} y={500} s={1.3} k={pop(t, 1.1)} /></S>
      <Kick t={t} d={d} a="Deliberate zero-audio reset" right />
    </Drift>
  </HeroOr>
);

export const stanford_walk_60: React.FC<ShotProps> = ({ t, d }) => (
  <Drift t={t} d={d}>
    <M n="M10_victorious" t={t} x={390} />
    <GlassCard x={820} y={150} w={920} h={300} k={pop(t, 0.4)} accent={C.teal}>
      <div style={{ fontSize: 24, fontWeight: 900, color: C.teal }}>OPPEZZO & SCHWARTZ · STANFORD (2014)</div>
      <div style={{ fontSize: 56, fontWeight: 900, color: C.text, marginTop: 8 }}>+60% CREATIVE IDEAS</div>
      <div style={{ fontSize: 28, color: C.dim, marginTop: 10 }}>
        A simple 20-minute walk boosted divergent creative output by sixty percent vs sitting.
      </div>
    </GlassCard>
    <HBar x={820} y={530} w={920} p={0.9 * ramp(t, 1.1, 2.2)} color={C.teal} label="DIVERGENT INSIGHTS (WALKING)" val="+60%" />
    <Kick t={t} d={d} a="Ideas flow when ears aren't flooded" right />
  </Drift>
);

export const ambient_triage: React.FC<ShotProps> = ({ t, d }) => (
  <Drift t={t} d={d}>
    <Title x={960} y={110} text="DRAINS ATTENTION RESIDUE" k={pop(t, 0.3)} size={64} color={C.teal} />
    <S>
      <WalkingShoe x={640} y={465} s={1.2} k={pop(t, 0.6)} />
      <HArrow x={890} y={465} len={170} p={pop(t, 1.1)} color={C.teal} />
      <FlowWave x={1270} y={465} s={1.3} k={pop(t, 1.4)} />
    </S>
    <Kick t={t} d={d} a="Restores clean RAM before afternoon blocks" />
  </Drift>
);

export const boredom_hunger_flip: React.FC<ShotProps> = ({ t, d }) => (
  <Drift t={t} d={d}>
    <M n="M07_eureka" t={t} x={390} />
    <Title x={1265} y={115} text="DAY 4: QUIET WORK FEELS GOOD" k={pop(t, 0.35)} size={54} color={C.teal} />
    <S><ReceptorsUp x={1280} y={470} s={1.4} k={pop(t, 0.8)} /></S>
    <Kick t={t} d={d} a="D2 receptors bounce back cleanly" right />
  </Drift>
);

export const day2_evening_dim: React.FC<ShotProps> = ({ t, d }) => (
  <Drift t={t} d={d}>
    <Title x={960} y={110} text="NIGHT 2 · DIM LIGHTS 1H PRIOR" k={pop(t, 0.3)} size={62} color={C.amber} />
    <S>
      <NsdrMoon x={640} y={465} s={1.25} k={pop(t, 0.6)} t={t} />
      <HArrow x={890} y={465} len={170} p={pop(t, 1.1)} color={C.teal} />
      <BatteryFull x={1270} y={465} s={1.25} k={pop(t, 1.4)} />
    </S>
    <Kick t={t} d={d} a="Melatonin rises on biological schedule" />
  </Drift>
);

export const day4_craving_drop: React.FC<ShotProps> = ({ t, d }) => (
  <Drift t={t} d={d}>
    <M n="M01_explaining" t={t} x={390} />
    <Title x={1265} y={115} text="PHONE-FREE MEALS" k={pop(t, 0.35)} size={66} color={C.teal} />
    <S>
      <GrayscalePhone x={1080} y={470} s={1.15} k={pop(t, 0.7)} />
      <Cross x={1080} y={470} s={1.35} k={pop(t, 1.2)} />
      <ReceptorsUp x={1490} y={470} s={1.15} k={pop(t, 1.5)} />
    </S>
    <Kick t={t} d={d} a="Natural curiosity rebounds fast" right />
  </Drift>
);

/* ================= c5 · Days 5–7: 90-Min Tagging, NSDR & Sleep Offload ================= */

export const rehook_days57: React.FC<ShotProps> = ({ t, d }) => (
  <Drift t={t} d={d}>
    <M n="M07_eureka" t={t} x={390} />
    <GlassCard x={810} y={175} w={950} h={340} k={pop(t, 0.4)} accent={C.amber}>
      <div style={{ fontSize: 26, fontWeight: 900, color: C.amber }}>LATE RE-HOOK · DAYS 5 TO 7</div>
      <div style={{ fontSize: 42, fontWeight: 900, color: C.text, marginTop: 14, lineHeight: 1.35 }}>
        Once calm returns by Day 4, how do you turn that focus into permanent high-output wiring?
      </div>
    </GlassCard>
    <Kick t={t} d={d} a="Lock in 90-min + NSDR + Sleep" right />
  </Drift>
);

export const day5_deep_block: React.FC<ShotProps> = ({ t, d }) => (
  <Drift t={t} d={d}>
    <Title x={960} y={110} text="DAYS 5–6 · ONE 90-MIN BLOCK" k={pop(t, 0.3)} size={62} color={C.teal} />
    <S>
      <ParkingLot x={640} y={465} s={1.2} k={pop(t, 0.6)} />
      <HArrow x={890} y={465} len={170} p={pop(t, 1.1)} color={C.teal} />
      <UltradianWave x={1270} y={465} s={1.25} k={pop(t, 1.4)} />
    </S>
    <Kick t={t} d={d} a="Priority 1 goal · Zero other tabs" />
  </Drift>
);

export const tiny_entry_trigger: React.FC<ShotProps> = ({ t, d }) => (
  <Drift t={t} d={d}>
    <M n="M02_pointing" t={t} x={390} />
    <Title x={1265} y={115} text="2-MIN CUE + 30S EYE LOCK" k={pop(t, 0.35)} size={56} color={C.amber} />
    <S>
      <TwoMinSand x={1080} y={470} s={1.2} k={pop(t, 0.7)} />
      <SpotlightEye x={1490} y={470} s={1.2} k={pop(t, 1.3)} />
    </S>
    <Kick t={t} d={d} a="Engages acetylcholine spotlight fast" right />
  </Drift>
);

export const day5_nsdr_pause: React.FC<ShotProps> = ({ t, d }) => (
  <HeroOr n="H5_nsdr_night_offload" t={t} d={d} dim={0.25} fallback={<Stage mood="lab" t={t} d={d}><S><NsdrMoon x={960} y={480} s={1.5} k={1} t={t} /></S></Stage>}>
    <Drift t={t} d={d} amt={0.11}>
      <Tag x={960} y={125} text="IMMEDIATE POST-BLOCK · 20-MIN NSDR" bg={C.teal} k={pop(t, 0.35)} size={34} />
      <GlassCard x={115} y={240} w={660} h={310} k={pop(t, 0.9)} accent={C.teal}>
        <div style={{ fontSize: 30, fontWeight: 900, color: C.teal }}>NON-SLEEP DEEP REST</div>
        <div style={{ fontSize: 28, color: C.text, marginTop: 14, lineHeight: 1.4 }}>
          Lie quietly for 15–20 minutes after your 90-min sprint—triggering immediate 20× synaptic replay.
        </div>
      </GlassCard>
      <S><NsdrMoon x={1450} y={500} s={1.3} k={pop(t, 1.1)} t={t} /></S>
      <Kick t={t} d={d} a="Zero screens · Slow exhales" right />
    </Drift>
  </HeroOr>
);

export const day7_sleep_offload: React.FC<ShotProps> = ({ t, d }) => (
  <Drift t={t} d={d}>
    <M n="M01_explaining" t={t} x={390} />
    <GlassCard x={820} y={150} w={920} h={300} k={pop(t, 0.4)} accent={C.amber}>
      <div style={{ fontSize: 24, fontWeight: 900, color: C.amber }}>DAY 7 · BAYLOR UNIVERSITY (2018)</div>
      <div style={{ fontSize: 52, fontWeight: 900, color: C.text, marginTop: 8 }}>Michael Scullin Sleep Study</div>
      <div style={{ fontSize: 28, color: C.dim, marginTop: 12 }}>
        A 5-minute bedtime offload beats mental rumination at shutting down late-night wakefulness.
      </div>
    </GlassCard>
    <S><BedsidePad x={1290} y={615} s={1.15} k={pop(t, 1.0)} /></S>
    <Kick t={t} d={d} a="Journal of Experimental Psychology" right />
  </Drift>
);

export const scullin_todo_study: React.FC<ShotProps> = ({ t, d }) => (
  <Drift t={t} d={d}>
    <Title x={960} y={115} text="5-MIN TO-DO LIST VS WINS JOURNAL" k={pop(t, 0.3)} size={58} color={C.teal} />
    <HBar x={380} y={300} w={1160} p={0.35 * ramp(t, 0.5, 1.4)} color={C.coral} label="Completed Tasks Journal (Slower Sleep)" val="SLOWER" />
    <HBar x={380} y={480} w={1160} p={0.92 * ramp(t, 1.1, 2.1)} color={C.teal} label="Specific Tomorrow To-Do List" val="FASTER SLEEP" />
    <Kick t={t} d={d} a="Writing open tasks quiets the cortex" />
  </Drift>
);

export const offload_zeigarnik_ram: React.FC<ShotProps> = ({ t, d }) => (
  <Drift t={t} d={d}>
    <M n="M02_pointing" t={t} x={390} />
    <Title x={1265} y={115} text="UNLOAD RAM FOR DEEP SLEEP" k={pop(t, 0.35)} size={56} color={C.teal} />
    <S>
      <BedsidePad x={1080} y={470} s={1.2} k={pop(t, 0.7)} />
      <MyelinWrap x={1490} y={470} s={1.2} k={pop(t, 1.3)} />
    </S>
    <Kick t={t} d={d} a="Paper remembers so your brain can wire" right />
  </Drift>
);

export const day7_audit_habit: React.FC<ShotProps> = ({ t, d }) => (
  <Drift t={t} d={d}>
    <Title x={960} y={110} text="SUNDAY AUDIT · KEEP TOP 2 CUES" k={pop(t, 0.3)} size={62} color={C.amber} />
    <S>
      <ParkingLot x={640} y={465} s={1.2} k={pop(t, 0.6)} />
      <HArrow x={890} y={465} len={170} p={pop(t, 1.1)} color={C.teal} />
      <Calendar66 x={1270} y={465} s={1.2} k={pop(t, 1.4)} />
    </S>
    <Kick t={t} d={d} a="Keep 2 natural cues · Park everything else" />
  </Drift>
);

export const week_one_payoff: React.FC<ShotProps> = ({ t, d }) => (
  <Drift t={t} d={d}>
    <M n="M10_victorious" t={t} x={390} />
    <Title x={1265} y={115} text="7 DAYS: PLASTICITY IS LIVE" k={pop(t, 0.35)} size={58} color={C.teal} />
    <S>
      <SevenBlocks x={1100} y={470} s={1.25} k={pop(t, 0.7)} />
      <Check x={1520} y={470} s={1.5} k={pop(t, 1.3)} />
    </S>
    <Kick t={t} d={d} a="Hard work pays cleanly again" right />
  </Drift>
);

export const day6_friction_audit: React.FC<ShotProps> = ({ t, d }) => (
  <Drift t={t} d={d}>
    <M n="M07_eureka" t={t} x={390} />
    <Title x={1265} y={115} text="DAY 6 · SEAL WEEKLY LEAKS" k={pop(t, 0.35)} size={58} color={C.amber} />
    <S>
      <Lock x={1080} y={470} s={1.2} k={pop(t, 0.7)} />
      <NotebookWindow x={1490} y={470} s={1.2} k={pop(t, 1.3)} />
    </S>
    <Kick t={t} d={d} a="Apply 20s friction to distractions" right />
  </Drift>
);

export const consistency_over_heroics: React.FC<ShotProps> = ({ t, d }) => (
  <Drift t={t} d={d}>
    <Title x={960} y={115} text="CALM RHYTHM BEATS 14H HEROICS" k={pop(t, 0.3)} size={60} color={C.teal} />
    <HBar x={380} y={300} w={1160} p={0.25 * ramp(t, 0.5, 1.4)} color={C.coral} label="14-Hour Marathon → 3-Day Burnout" val="CRASH" />
    <HBar x={380} y={480} w={1160} p={0.94 * ramp(t, 1.1, 2.1)} color={C.teal} label="Calm 90-Min Daily Block (66-Day Curve)" val="WIRED IN" />
    <Kick t={t} d={d} a="Consistency builds myelin" />
  </Drift>
);

/* ================= c6 · [BRIDGE_TRANSITION] -> Season 2 (EP07) ================= */

export const s1_complete_map: React.FC<ShotProps> = ({ t, d }) => (
  <Drift t={t} d={d}>
    <M n="M01_explaining" t={t} x={390} />
    <GlassCard x={820} y={150} w={920} h={290} k={pop(t, 0.4)} accent={C.amber}>
      <div style={{ fontSize: 24, fontWeight: 900, color: C.amber }}>SEASON 1 COMPLETE · 6-PART BRAIN MANUAL</div>
      <div style={{ fontSize: 40, fontWeight: 900, color: C.text, marginTop: 12 }}>
        EP01 Amygdala Fear · EP02 Cheap Dopamine
      </div>
    </GlassCard>
    <S><Season1Compass x={1290} y={605} s={1.15} k={pop(t, 1.0)} /></S>
    <Kick t={t} d={d} a="Internal threat & drive unlocked" right />
  </Drift>
);

export const s1_map_part2: React.FC<ShotProps> = ({ t, d }) => (
  <Drift t={t} d={d}>
    <Title x={960} y={110} text="EP03–EP06: THE COMPLETE ENGINE" k={pop(t, 0.3)} size={60} color={C.teal} />
    <S>
      <Season1Compass x={640} y={465} s={1.3} k={pop(t, 0.6)} />
      <HArrow x={890} y={465} len={170} p={pop(t, 1.1)} color={C.teal} />
      <Check x={1270} y={465} s={1.55} k={pop(t, 1.4)} />
    </S>
    <Kick t={t} d={d} a="Focus · Decisions · Habits · Reset" />
  </Drift>
);

export const s2_teaser_glitch: React.FC<ShotProps> = ({ t, d }) => (
  <Drift t={t} d={d}>
    <M n="M05_panicked" t={t} x={390} />
    <Title x={1265} y={115} text="OUTSIDE YOUR HEAD: NEW GLITCH" k={pop(t, 0.35)} size={54} color={C.coral} />
    <S><StageSpotlight x={1280} y={470} s={1.4} k={pop(t, 0.8)} /></S>
    <Kick t={t} d={d} a="Meetings · Social rooms · Publishing" right />
  </Drift>
);

export const s2_spotlight_intro: React.FC<ShotProps> = ({ t, d }) => (
  <Drift t={t} d={d}>
    <Title x={960} y={110} text="THE INVISIBLE SPOTLIGHT ILLUSION" k={pop(t, 0.3)} size={60} color={C.coral} />
    <S>
      <StageSpotlight x={640} y={465} s={1.3} k={pop(t, 0.6)} />
      <HArrow x={890} y={465} len={170} p={pop(t, 1.1)} color={C.amber} />
      <HeadSpotlight x={1270} y={465} s={1.25} k={pop(t, 1.4)} />
    </S>
    <Kick t={t} d={d} a="Nobody noticed your tiny stumble" />
  </Drift>
);

export const bridge_season2_ep07: React.FC<ShotProps> = ({ t, d }) => (
  <HeroOr n="H6_spotlight_season2" t={t} d={d} dim={0.22} fallback={<Stage mood="warm" t={t} d={d}><M n="M02_pointing" t={t} x={430} /></Stage>}>
    <Drift t={t} d={d} amt={0.11}>
      <Tag x={960} y={130} text="SEASON 2 PREMIERE: EPISODE 07" bg={C.coral} k={pop(t, 0.35)} size={34} />
      <GlassCard x={110} y={240} w={650} h={310} k={pop(t, 0.9)} accent={C.coral}>
        <div style={{ fontSize: 30, fontWeight: 900, color: C.coral }}>THE SPOTLIGHT EFFECT</div>
        <div style={{ fontSize: 28, color: C.text, marginTop: 14, lineHeight: 1.4 }}>
          Why feeling too self-aware drains your social battery—and how to switch the glare off.
        </div>
      </GlassCard>
      <S><StageSpotlight x={1480} y={500} s={1.2} k={pop(t, 1.2)} /></S>
      <Kick t={t} d={d} a="Season 2 Starts Next" right />
    </Drift>
  </HeroOr>
);

export const s2_social_preview: React.FC<ShotProps> = ({ t, d }) => (
  <Drift t={t} d={d}>
    <M n="M07_eureka" t={t} x={390} />
    <GlassCard x={820} y={165} w={920} h={310} k={pop(t, 0.4)} accent={C.amber}>
      <div style={{ fontSize: 24, fontWeight: 900, color: C.amber }}>COMING IN SEASON 2 (EP07–10)</div>
      <div style={{ fontSize: 40, fontWeight: 900, color: C.text, marginTop: 12, lineHeight: 1.35 }}>
        Spotlight Effect · 2 AM Zeigarnik Noise · Why Being Wrong Feels Right
      </div>
    </GlassCard>
    <Kick t={t} d={d} a="Social illusions & cognitive traps" right />
  </Drift>
);

/* ================= c7 · [SINGLE_OUTRO] ================= */

export const outro_card: React.FC<ShotProps> = ({ t, d }) => (
  <Drift t={t} d={d}>
    <M n="M02_pointing" t={t} x={390} />
    <HArrow x={670} y={320} len={130} p={pop(t, 0.4)} color={C.coral} />
    <GlassCard x={830} y={180} w={920} h={320} k={pop(t, 0.6)} accent={C.coral}>
      <div style={{ fontSize: 24, fontWeight: 900, color: C.coral }}>SEASON 2 PREMIERE · EPISODE 07</div>
      <div style={{ fontSize: 46, fontWeight: 900, color: C.text, marginTop: 10 }}>Too Self-Aware? The Spotlight Glitch</div>
      <div style={{ fontSize: 28, color: C.dim, marginTop: 12 }}>Why Your Brain Thinks Everyone Is Watching</div>
    </GlassCard>
    <Kick t={t} d={d} a="Start Season 2 →" right />
  </Drift>
);

export const outro_end: React.FC<ShotProps> = ({ t, d }) => (
  <Drift t={t} d={d}>
    <M n="M10_victorious" t={t} x={410} />
    <Title x={1220} y={280} text="SEASON 1 COMPLETE." k={pop(t, 0.3)} size={72} color={C.teal} />
    <Tag x={1220} y={450} text="CURIOSHIFT" bg={C.amber} k={pop(t, 0.9)} size={36} />
  </Drift>
);

export const SHOTS: Record<string, React.FC<ShotProps>> = {
  hook_detox_fail, hook_day3_crash, hook_wrong_switch, hook_two_phase, hook_promise, hook_cost_loop,
  child_vs_adult, merzenich_adult_gate, two_chemical_keys, norepinephrine_strain, acetylcholine_spot,
  visual_focus_trick, lembke_homeostasis, pain_seesaw_tilt, ultradian_90_clock, d2_receptor_recovery, strain_is_signal,
  rehook_grind_myth, tagging_not_wiring, burnout_grind_trap, buzsaki_20x_replay, nsdr_window,
  boredom_dopamine_heal, sleep_myelin_cement, agitation_is_gate, walker_sleep_loss, quiet_buffer_magic,
  seven_day_blueprint, day1_clear_trough, morning_cortisol_anchor, day1_phone_exile, day3_boredom_walk,
  stanford_walk_60, ambient_triage, boredom_hunger_flip, day2_evening_dim, day4_craving_drop,
  rehook_days57, day5_deep_block, tiny_entry_trigger, day5_nsdr_pause, day7_sleep_offload,
  scullin_todo_study, offload_zeigarnik_ram, day7_audit_habit, week_one_payoff, day6_friction_audit, consistency_over_heroics,
  s1_complete_map, s1_map_part2, s2_teaser_glitch, s2_spotlight_intro, bridge_season2_ep07, s2_social_preview,
  outro_card, outro_end,
};
