// Episode 03 "The Attention Residue Trap: Why Multitasking Destroys IQ" — 62 shots
// Continuous flow without PART cards [TASTE-38], modular [BRIDGE_TRANSITION] + [SINGLE_OUTRO].
// All objects/characters come from Gemini assets in iconsImg.tsx [TASTE-35], animated with Drift + Kick + timed reveals [LESSON-40].
import React from "react";
import { interpolate } from "remotion";
import { Arrow, BottomMascot, C, FONT, GlassCard, Glow, Hero, Meter, Pic, S, Stage, Tag, Title, lerp, pop, ramp, useHas } from "../kit";
import {
  AlarmButton, BatteryFull, BatteryLow, Bell, Book, Brain, BrowserTabs, Check, ClipboardPlan, Clock,
  CompassArrows, Cross, Flask, FlowWave, Gears, GhostTab, Head, HeadSpotlight, InboxTray, IqGauge, Knot,
  Laptop, Lock, MemoryCubes, Papers, PenNote, Phone, QuietFolder, RailwaySwitch,
  Sheet, ShredderGear, SieveFilter, StickyThread, TimerHourglass,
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

/* ================= c1 · The 12-Tab Illusion ================= */

export const hook_tabs: React.FC<ShotProps> = ({ t, d }) => {
  const tabs = Math.round(interpolate(t, [0.4, Math.max(4, d * 0.65)], [1, 12], clamp));
  return (
    <HeroOr n="H1_tab_storm" t={t} d={d} fallback={<Stage mood="alert" t={t} d={d}><M n="M04_overthinking" t={t} x={450} /><S><BrowserTabs x={1280} y={480} s={1.4} k={pop(t, 0.3)} /></S></Stage>}>
      <div style={{ position: "absolute", inset: 0, background: "linear-gradient(100deg, rgba(7,11,24,0.82) 0%, rgba(7,11,24,0.2) 55%, rgba(7,11,24,0.48) 100%)" }} />
      <Tag x={305} y={135} text="THE 12-TAB ILLUSION" bg={C.coral} color={C.text} k={pop(t, 0.4)} size={36} />
      <Title x={120} y={265} text={`${tabs} OPEN TABS`} color={C.amber} size={90} align="left" k={pop(t, 1.0)} />
      <div style={{ position: "absolute", left: 120, top: 340, width: 510 * ramp(t, 1.4, 0.5), height: 6, background: `linear-gradient(90deg, ${C.amber}, ${C.coral})`, borderRadius: 4 }} />
      <Sub x={365} y={405} text="2 chats · 1 inbox · 1 real deadline" k={pop(t, 2.5)} color="#CBD5E1" size={30} />
      <Kick t={t} d={d} a="Which one gets finished?" right />
    </HeroOr>
  );
};

export const hook_juggle: React.FC<ShotProps> = ({ t, d }) => (
  <Drift t={t} d={d}>
    <Glow cx={1280} cy={470} r={400} color={C.amber} op={0.2 + 0.08 * Math.sin(t * 4)} />
    <M n="M09_smug" t={t} x={390} />
    <S>
      <InboxTray x={1020} y={390} s={1.05} k={pop(t, 0.4)} />
      <BrowserTabs x={1480} y={370} s={1.1} k={pop(t, 1.4)} />
      <Sheet x={1260} y={620} s={0.95} k={pop(t, 2.4)} />
    </S>
    <Tag x={1260} y={155} text="BUSY ALL AFTERNOON..." bg={C.amber} k={pop(t, 3.0)} size={36} />
    <Kick t={t} d={d} a="Feels heroic" b="Almost zero depth" right />
  </Drift>
);

export const hook_clock: React.FC<ShotProps> = ({ t, d }) => (
  <Drift t={t} d={d}>
    <Glow cx={430} cy={620} r={360} color={C.coral} op={0.22 + 0.08 * Math.sin(t * 4)} />
    <M n="M15_sleepless" t={t} x={410} />
    <S>
      <Clock x={1100} y={380} s={1.15} k={pop(t, 0.4)} m={t * 35} h={6} red />
      <Laptop x={1520} y={420} s={1.05} k={pop(t, 1.4)} fill={0.18} />
    </S>
    <Meter x={900} y={660} w={760} p={lerp(0.85, 0.14, ramp(t, 1.2, 3.2))} color={C.coral} label="MENTAL ENERGY BY 6:00 PM" h={34} />
    <Kick t={t} d={d} a="6:00 PM arrives" b="Only 2 paragraphs written" right />
  </Drift>
);

export const hook_myth: React.FC<ShotProps> = ({ t, d }) => (
  <Drift t={t} d={d}>
    <Title x={960} y={135} text="THE MULTITASKING LIE" size={72} color={C.coral} k={pop(t, 0.2)} />
    <S>
      <Brain x={560} y={490} s={1.65} k={pop(t, 0.5)} front={ramp(t, 1.2, 2.0)} />
      <BrowserTabs x={1280} y={480} s={1.35} k={pop(t, 1.1)} />
      <Cross x={1280} y={480} s={1.85} k={pop(t, 2.4)} />
    </S>
    <Kick t={t} d={d} a="Not weak willpower" b="Hardware limitation" />
  </Drift>
);

export const hook_cost: React.FC<ShotProps> = ({ t, d }) => {
  const lost = Math.round(lerp(0, 40, ramp(t, 0.6, 2.8)));
  return (
    <Drift t={t} d={d}>
      <M n="M03_shocked" t={t} x={390} />
      <GlassCard x={820} y={170} w={920} h={280} k={pop(t, 0.4)} accent={C.coral}>
        <div style={{ fontSize: 24, fontWeight: 800, color: C.dim }}>COGNITIVE SWITCHING PENALTY</div>
        <div style={{ fontSize: 100, fontWeight: 900, color: C.coral, marginTop: 8 }}>-{lost}% OUTPUT</div>
      </GlassCard>
      <S><BatteryLow x={1520} y={620} s={0.95} k={pop(t, 2.0)} /></S>
      <Meter x={820} y={530} w={540} p={lerp(0.95, 0.6, ramp(t, 0.8, 3.0))} color={C.coral} label="EFFECTIVE FOCUS REMAINING" h={34} />
      <Kick t={t} d={d} a="40% productivity burned" b="Like losing a night of sleep" right />
    </Drift>
  );
};

export const hook_residue: React.FC<ShotProps> = ({ t, d }) => (
  <Drift t={t} d={d}>
    <Glow cx={960} cy={460} r={420} color={C.coral} op={0.22 + 0.08 * Math.sin(t * 4)} />
    <Title x={960} y={135} text="ATTENTION RESIDUE" size={74} color={C.amber} k={pop(t, 0.25)} />
    <S>
      <GhostTab x={480} y={490} s={1.25} k={pop(t, 0.5)} t={t} />
      <Arrow x1={680} y1={490} x2={1140} y2={490} p={ramp(t, 1.3, 1.4)} color={C.coral} />
      <StickyThread x={1390} y={490} s={1.35} k={pop(t, 1.8)} />
    </S>
    <Kick t={t} d={d} a="Chat closed" b="Working memory still stuck" />
  </Drift>
);

export const hook_promise: React.FC<ShotProps> = ({ t, d }) => (
  <Drift t={t} d={d}>
    <M n="M02_pointing" t={t} x={390} />
    <Title x={1280} y={145} text="INSIDE THE SWITCH PENALTY" size={62} color={C.amber} k={pop(t, 0.3)} />
    <S>
      <Head x={1060} y={490} s={1.15} k={pop(t, 0.6)} front={ramp(t, 1.2, 2.0)} />
      <SieveFilter x={1560} y={490} s={1.2} k={pop(t, 1.8)} />
    </S>
    <Kick t={t} d={d} a="Stanford filtering surprise" b="10-point IQ penalty" right />
  </Drift>
);

export const hook_loop: React.FC<ShotProps> = ({ t, d }) => (
  <Drift t={t} d={d}>
    <M n="M07_eureka" t={t} x={390} />
    <Title x={1280} y={150} text="3 RESIDUE-CLEARING PROTOCOLS" size={56} color={C.teal} k={pop(t, 0.25)} />
    {[
      { at: 0.7, x: 930, el: <PenNote x={930} y={470} s={0.95} k={pop(t, 0.7)} />, t: "10-Sec Bookmark" },
      { at: 2.0, x: 1280, el: <TimerHourglass x={1280} y={470} s={0.95} k={pop(t, 2.0)} />, t: "Batch Windows" },
      { at: 3.3, x: 1630, el: <Lock x={1630} y={470} s={0.95} k={pop(t, 3.3)} />, t: "1927 Trick (Locked)" },
    ].map((x) => (
      <React.Fragment key={x.t}>
        <S>{x.el}</S>
        <Tag x={x.x} y={670} text={x.t} bg={C.amber} k={pop(t, x.at + 0.3)} size={28} />
      </React.Fragment>
    ))}
    <Kick t={t} d={d} a="Backed by 1927 memory science" right />
  </Drift>
);

/* ================= c2 · Why Multitasking Is Ping-Pong ================= */

export const bot_serial: React.FC<ShotProps> = ({ t, d }) => (
  <Drift t={t} d={d}>
    <Title x={960} y={135} text="TWO PARALLEL ENGINES?" size={68} color={C.text} k={pop(t, 0.2)} />
    <S>
      <Gears x={660} y={470} s={1.25} k={pop(t, 0.5)} t={t} />
      <Gears x={1260} y={470} s={1.25} k={pop(t, 1.0)} t={t} />
      <Cross x={960} y={470} s={2.0} k={pop(t, 2.2)} />
    </S>
    <Kick t={t} d={d} a="Only 1 conscious lane exists" />
  </Drift>
);

export const bot_tunnel: React.FC<ShotProps> = ({ t, d }) => (
  <Drift t={t} d={d}>
    <M n="M01_explaining" t={t} x={390} />
    <Title x={1280} y={145} text="SINGLE-LANE RAILWAY BRIDGE" size={58} color={C.amber} k={pop(t, 0.3)} />
    <S>
      <Head x={1020} y={490} s={1.1} k={pop(t, 0.6)} front={1} />
      <RailwaySwitch x={1520} y={490} s={1.35} k={pop(t, 1.6)} />
    </S>
    <Kick t={t} d={d} a="Prefrontal Cortex bottleneck" right />
  </Drift>
);

export const bot_pingpong: React.FC<ShotProps> = ({ t, d }) => {
  const ping = Math.sin(t * 6.5) * 280;
  return (
    <HeroOr n="H2_switch_track" t={t} d={d} dim={0.28} fallback={<Stage mood="mind" t={t} d={d}><S><RailwaySwitch x={960} y={500} s={1.5} k={1} /></S></Stage>}>
      <Tag x={960} y={140} text="MENTAL PING-PONG" bg={C.coral} color={C.text} k={pop(t, 0.4)} size={40} />
      <S>
        <Laptop x={430} y={540} s={1.0} k={pop(t, 0.6)} />
        <Phone x={1490} y={540} s={1.05} k={pop(t, 0.6)} glow={1} />
        <Brain x={960 + ping} y={470} s={1.05} k={pop(t, 1.0)} front={1} />
      </S>
      <Kick t={t} d={d} a="Switching rapidly ≠ Doing both" />
    </HeroOr>
  );
};

export const rubinstein_2001: React.FC<ShotProps> = ({ t, d }) => (
  <Drift t={t} d={d}>
    <GlassCard x={160} y={150} w={740} h={430} k={pop(t, 0.3)} accent={C.amber}>
      <div style={{ fontSize: 24, fontWeight: 900, color: C.amber }}>UNIVERSITY OF MICHIGAN (2001)</div>
      <div style={{ fontSize: 42, fontWeight: 900, color: C.text, marginTop: 14 }}>Rubinstein, Evans &amp; Meyer</div>
      <div style={{ fontSize: 27, color: C.dim, marginTop: 18, lineHeight: 1.4 }}>
        Measured executive latency every time subjects alternated between math and shape rules.
      </div>
    </GlassCard>
    <S>
      <ShredderGear x={1350} y={440} s={1.35} k={pop(t, 1.1)} t={t} />
      <Clock x={1620} y={590} s={0.8} k={pop(t, 2.2)} m={t * 50} red />
    </S>
    <Kick t={t} d={d} a="Every flip pays a time toll" />
  </Drift>
);

export const two_stages: React.FC<ShotProps> = ({ t, d }) => (
  <Drift t={t} d={d}>
    <M n="M02_pointing" t={t} x={390} />
    <Title x={1280} y={150} text="2 HIDDEN SWITCH TOLLS" size={64} color={C.amber} k={pop(t, 0.3)} />
    <GlassCard x={840} y={260} w={880} h={210} k={pop(t, 0.9)} accent={C.coral}>
      <div style={{ fontSize: 34, fontWeight: 900, color: C.coral }}>TOLL #1 · GOAL SHIFTING</div>
      <div style={{ fontSize: 26, color: C.text, marginTop: 10 }}>Deciding to drop Task A and pursue Task B instead</div>
    </GlassCard>
    <GlassCard x={840} y={510} w={880} h={210} k={pop(t, 2.2)} accent={C.amber}>
      <div style={{ fontSize: 34, fontWeight: 900, color: C.amber }}>TOLL #2 · RULE ACTIVATION</div>
      <div style={{ fontSize: 26, color: C.text, marginTop: 10 }}>Loading Task B’s mental rules &amp; memory context</div>
    </GlassCard>
    <Kick t={t} d={d} a="Zero free switches" right />
  </Drift>
);

export const goal_shift: React.FC<ShotProps> = ({ t, d }) => (
  <Drift t={t} d={d}>
    <Tag x={960} y={140} text="TOLL 1: GOAL SHIFTING" bg={C.coral} color={C.text} k={pop(t, 0.3)} size={38} />
    <S>
      <Laptop x={480} y={480} s={1.1} k={pop(t, 0.5)} fill={0.45} />
      <Arrow x1={740} y1={480} x2={1140} y2={480} p={ramp(t, 1.3, 1.4)} color={C.coral} />
      <InboxTray x={1440} y={480} s={1.2} k={pop(t, 1.8)} />
    </S>
    <Kick t={t} d={d} a="Unload writing goal" b="Load client reply goal" />
  </Drift>
);

export const rule_activation: React.FC<ShotProps> = ({ t, d }) => (
  <Drift t={t} d={d}>
    <M n="M04_overthinking" t={t} x={390} />
    <Title x={1280} y={150} text="TOLL 2: RULE RELOAD" size={62} color={C.amber} k={pop(t, 0.3)} />
    <S>
      <RailwaySwitch x={1060} y={460} s={1.2} k={pop(t, 0.6)} />
      <MemoryCubes x={1540} y={460} s={1.15} k={pop(t, 1.6)} />
    </S>
    <Meter x={880} y={670} w={760} p={ramp(t, 1.4, 3.0)} color={C.amber} label="REBOOTING TASK B RULESET..." h={32} />
    <Kick t={t} d={d} a="Context reload burns milliseconds" right />
  </Drift>
);

export const switch_tax: React.FC<ShotProps> = ({ t, d }) => {
  const pct = Math.round(lerp(5, 40, ramp(t, 0.8, Math.max(4, d * 0.7))));
  return (
    <Drift t={t} d={d}>
      <Tag x={960} y={135} text="CUMULATIVE SWITCH TAX" bg={C.coral} color={C.text} k={pop(t, 0.3)} size={38} />
      <S>
        <ShredderGear x={540} y={480} s={1.5} k={pop(t, 0.5)} t={t} />
      </S>
      <GlassCard x={860} y={240} w={860} h={430} k={pop(t, 0.7)} accent={C.coral}>
        <div style={{ fontSize: 26, fontWeight: 800, color: C.dim }}>DOZENS OF SWITCHES PER HOUR</div>
        <div style={{ fontSize: 120, fontWeight: 900, color: C.coral, marginTop: 12 }}>{pct}% LOST</div>
        <div style={{ fontSize: 28, color: C.text, marginTop: 12 }}>Effective time burned strictly in transition overhead.</div>
      </GlassCard>
      <Kick t={t} d={d} a="40% of your day evaporates" />
    </Drift>
  );
};

export const weinberg_curve: React.FC<ShotProps> = ({ t, d }) => (
  <Drift t={t} d={d}>
    <M n="M10_victorious" t={t} x={390} />
    <GlassCard x={820} y={170} w={920} h={210} k={pop(t, 0.3)} accent={C.teal}>
      <div style={{ fontSize: 24, fontWeight: 900, color: C.teal }}>GERALD WEINBERG · SYSTEMS LAW</div>
      <div style={{ fontSize: 40, fontWeight: 900, color: C.text, marginTop: 10 }}>1 Active Project = ~100% Real Output</div>
    </GlassCard>
    <HBar x={820} y={460} w={900} p={ramp(t, 1.0, 2.0)} color={C.teal} label="Productive work bandwidth" val="100%" />
    <HBar x={820} y={610} w={900} p={0.04} color={C.coral} label="Context switching overhead" val="0%" />
    <Kick t={t} d={d} a="Pure focus efficiency" right />
  </Drift>
);

export const weinberg_crash: React.FC<ShotProps> = ({ t, d }) => (
  <Drift t={t} d={d}>
    <Title x={960} y={135} text="5 CONCURRENT PROJECTS" size={68} color={C.coral} k={pop(t, 0.25)} />
    <S>
      <BrowserTabs x={460} y={480} s={1.4} k={pop(t, 0.5)} />
    </S>
    <HBar x={820} y={320} w={900} p={lerp(0.55, 0.25, ramp(t, 0.8, 2.5))} color={C.teal} label="Actual productive output" val="~25%" />
    <HBar x={820} y={510} w={900} p={lerp(0.25, 0.75, ramp(t, 0.8, 2.5))} color={C.coral} label="Wasted context-switching tax" val="~75%" />
    <Kick t={t} d={d} a="Three-quarters of day lost" />
  </Drift>
);

export const rehook_confident: React.FC<ShotProps> = ({ t, d }) => (
  <Drift t={t} d={d}>
    <Glow cx={1280} cy={470} r={420} color={C.amber} op={0.22 + 0.1 * Math.sin(t * 4)} />
    <M n="M09_smug" t={t} x={410} />
    <GlassCard x={840} y={220} w={880} h={390} k={pop(t, 0.4)} accent={C.amber}>
      <div style={{ fontSize: 26, fontWeight: 900, color: C.amber }}>WAIT A SECOND...</div>
      <div style={{ fontSize: 44, fontWeight: 900, color: C.text, marginTop: 18, lineHeight: 1.3 }}>
        Why do heavy multitaskers feel sharper and faster than everyone else?
      </div>
    </GlassCard>
    <Kick t={t} d={d} a="Stanford decided to test that confidence" right />
  </Drift>
);

/* ================= c3 · The IQ Drop & Stanford Surprise ================= */

export const ophir_2009: React.FC<ShotProps> = ({ t, d }) => (
  <Drift t={t} d={d}>
    <M n="M01_explaining" t={t} x={390} />
    <GlassCard x={840} y={190} w={880} h={280} k={pop(t, 0.3)} accent={C.sky}>
      <div style={{ fontSize: 24, fontWeight: 900, color: C.sky }}>STANFORD UNIVERSITY</div>
      <div style={{ fontSize: 42, fontWeight: 900, color: C.text, marginTop: 12 }}>Hypothesis: Practice Builds Immunity</div>
    </GlassCard>
    <S>
      <HeadSpotlight x={1120} y={620} s={1.05} k={pop(t, 1.2)} />
      <Brain x={1520} y={620} s={1.1} k={pop(t, 2.0)} front={1} />
    </S>
    <Kick t={t} d={d} a="They expected multitaskers to win" right />
  </Drift>
);

export const stanford_test: React.FC<ShotProps> = ({ t, d }) => (
  <Drift t={t} d={d}>
    <Title x={960} y={135} text="OPHIR, NASS & WAGNER (2009)" size={64} color={C.sky} k={pop(t, 0.25)} />
    <GlassCard x={160} y={260} w={740} h={410} k={pop(t, 0.7)} accent={C.coral}>
      <div style={{ fontSize: 34, fontWeight: 900, color: C.coral }}>HEAVY MULTITASKERS</div>
      <div style={{ fontSize: 27, color: C.dim, marginTop: 14 }}>Multiple screens &amp; streams constantly running</div>
    </GlassCard>
    <GlassCard x={1020} y={260} w={740} h={410} k={pop(t, 1.6)} accent={C.teal}>
      <div style={{ fontSize: 34, fontWeight: 900, color: C.teal }}>LIGHT SINGLE-TASKERS</div>
      <div style={{ fontSize: 27, color: C.dim, marginTop: 14 }}>Rarely divide attention across feeds</div>
    </GlassCard>
    <S>
      <BrowserTabs x={530} y={540} s={0.95} k={pop(t, 1.1)} />
      <Book x={1390} y={540} s={0.95} k={pop(t, 2.0)} />
    </S>
    <Kick t={t} d={d} a="Published in PNAS" />
  </Drift>
);

export const stanford_shock: React.FC<ShotProps> = ({ t, d }) => (
  <Drift t={t} d={d}>
    <M n="M03_shocked" t={t} x={410} />
    <Title x={1280} y={150} text="EVERY PREDICTION FLIPPED" size={62} color={C.coral} k={pop(t, 0.3)} />
    <S>
      <SieveFilter x={1060} y={490} s={1.25} k={pop(t, 0.6)} />
      <MemoryCubes x={1520} y={490} s={1.15} k={pop(t, 1.4)} />
    </S>
    <Tag x={1280} y={710} text="FILTERING · MEMORY · SWITCHING: WORSE" bg={C.coral} color={C.text} k={pop(t, 2.6)} size={34} />
  </Drift>
);

export const stanford_filter: React.FC<ShotProps> = ({ t, d }) => (
  <HeroOr n="H3_stanford_filter" t={t} d={d} dim={0.25} fallback={<Stage mood="alert" t={t} d={d}><S><SieveFilter x={960} y={480} s={1.5} k={1} /></S></Stage>}>
    <Tag x={960} y={135} text="STUFFED MENTAL FILTER" bg={C.coral} color={C.text} k={pop(t, 0.4)} size={38} />
    <GlassCard x={120} y={240} w={620} h={380} k={pop(t, 1.0)} accent={C.coral}>
      <div style={{ fontSize: 32, fontWeight: 900, color: C.amber }}>STANFORD FINDING</div>
      <div style={{ fontSize: 28, color: C.text, marginTop: 14, lineHeight: 1.4 }}>
        Chronic multitaskers were worse at ignoring noise AND slower at switching between tasks.
      </div>
    </GlassCard>
    <HBar x={120} y={660} w={620} p={lerp(0.85, 0.22, ramp(t, 1.5, 3.0))} color={C.coral} label="DISTRACTOR SHIELD" val="JAMMED" />
  </HeroOr>
);

export const supertasker_25: React.FC<ShotProps> = ({ t, d }) => (
  <Drift t={t} d={d}>
    <M n="M02_pointing" t={t} x={390} />
    <GlassCard x={840} y={190} w={880} h={340} k={pop(t, 0.3)} accent={C.amber}>
      <div style={{ fontSize: 24, fontWeight: 900, color: C.amber }}>UNIVERSITY OF UTAH (2010)</div>
      <div style={{ fontSize: 42, fontWeight: 900, color: C.text, marginTop: 12 }}>Watson &amp; Strayer · Dual-Task Trials</div>
      <div style={{ fontSize: 27, color: C.dim, marginTop: 16 }}>Tested hundreds on high-demand driving + memory recall simultaneously.</div>
    </GlassCard>
    <S><RailwaySwitch x={1280} y={650} s={1.05} k={pop(t, 1.6)} /></S>
  </Drift>
);

export const supertasker_odds: React.FC<ShotProps> = ({ t, d }) => (
  <Drift t={t} d={d}>
    <Title x={960} y={135} text="THE SUPERTASKER ODDS" size={70} color={C.amber} k={pop(t, 0.25)} />
    <GlassCard x={160} y={250} w={740} h={420} k={pop(t, 0.6)} accent={C.teal}>
      <div style={{ fontSize: 112, fontWeight: 900, color: C.teal }}>2.5%</div>
      <div style={{ fontSize: 32, fontWeight: 800, color: C.text, marginTop: 10 }}>Genuine Supertaskers</div>
      <div style={{ fontSize: 24, color: C.dim, marginTop: 8 }}>Rare genetic exception</div>
    </GlassCard>
    <GlassCard x={1020} y={250} w={740} h={420} k={pop(t, 1.6)} accent={C.coral}>
      <div style={{ fontSize: 112, fontWeight: 900, color: C.coral }}>97.5%</div>
      <div style={{ fontSize: 32, fontWeight: 800, color: C.text, marginTop: 10 }}>Measurably Degrade</div>
      <div style={{ fontSize: 24, color: C.dim, marginTop: 8 }}>Slower speed &amp; more mistakes</div>
    </GlassCard>
    <Kick t={t} d={d} a="Odds are 39 to 1 against" />
  </Drift>
);

export const switch_iq: React.FC<ShotProps> = ({ t, d }) => (
  <Drift t={t} d={d}>
    <M n="M05_panicked" t={t} x={390} />
    <GlassCard x={840} y={180} w={880} h={280} k={pop(t, 0.3)} accent={C.coral}>
      <div style={{ fontSize: 24, fontWeight: 900, color: C.coral }}>KING'S COLLEGE LONDON (2005)</div>
      <div style={{ fontSize: 42, fontWeight: 900, color: C.text, marginTop: 12 }}>Dr. Glenn Wilson · Interruption Study</div>
      <div style={{ fontSize: 26, color: C.dim, marginTop: 14 }}>Steady single focus vs. nonstop message alerts</div>
    </GlassCard>
    <S>
      <IqGauge x={1100} y={620} s={1.15} k={pop(t, 1.2)} />
      <Bell x={1540} y={600} s={1.1} k={pop(t, 1.8)} ring={Math.sin(t * 14)} />
    </S>
  </Drift>
);

export const iq_ten_points: React.FC<ShotProps> = ({ t, d }) => {
  const drop = Math.round(lerp(0, 10, ramp(t, 0.5, 2.5)));
  return (
    <Drift t={t} d={d}>
      <Glow cx={960} cy={460} r={440} color={C.coral} op={0.24 + 0.08 * Math.sin(t * 5)} />
      <S><IqGauge x={520} y={480} s={1.55} k={pop(t, 0.3)} /></S>
      <GlassCard x={860} y={220} w={880} h={430} k={pop(t, 0.6)} accent={C.coral}>
        <div style={{ fontSize: 26, fontWeight: 800, color: C.dim }}>FUNCTIONAL IQ SCORE IMPACT</div>
        <div style={{ fontSize: 124, fontWeight: 900, color: C.coral, marginTop: 10 }}>-{drop} PTS</div>
        <div style={{ fontSize: 28, color: C.text, marginTop: 12 }}>Constant alerts drop reasoning harder than losing a full night’s sleep.</div>
      </GlassCard>
      <Kick t={t} d={d} a="10 IQ points sidelined" />
    </Drift>
  );
};

export const dopamine_fake: React.FC<ShotProps> = ({ t, d }) => (
  <Drift t={t} d={d}>
    <M n="M06_distracted" t={t} x={390} />
    <Title x={1280} y={145} text="MOTION ≠ MASTERY" size={66} color={C.amber} k={pop(t, 0.3)} />
    <S>
      <Flask x={1060} y={470} s={1.2} k={pop(t, 0.6)} t={t} />
      <InboxTray x={1520} y={480} s={1.1} k={pop(t, 1.5)} />
    </S>
    <Tag x={1280} y={710} text="TINY COMPLETION HIGHS FOOL THE BRAIN" bg={C.amber} k={pop(t, 2.8)} size={34} />
  </Drift>
);

export const glucose_burn: React.FC<ShotProps> = ({ t, d }) => (
  <Drift t={t} d={d}>
    <M n="M15_sleepless" t={t} x={390} />
    <S>
      <Brain x={1080} y={420} s={1.35} k={pop(t, 0.4)} front={0.9} glitch={Math.sin(t * 6) * 0.2} />
      <BatteryLow x={1540} y={440} s={1.1} k={pop(t, 1.2)} />
    </S>
    <Meter x={860} y={660} w={800} p={lerp(0.92, 0.12, ramp(t, 1.0, 3.2))} color={C.coral} label="PREFRONTAL GLUCOSE RESERVES BY NOON" h={34} />
    <Kick t={t} d={d} a="Drained before lunch" right />
  </Drift>
);

export const rehook_linger: React.FC<ShotProps> = ({ t, d }) => (
  <Drift t={t} d={d}>
    <Glow cx={1280} cy={470} r={400} color={C.coral} op={0.22 + 0.1 * Math.sin(t * 4)} />
    <M n="M04_overthinking" t={t} x={410} />
    <GlassCard x={840} y={210} w={880} h={410} k={pop(t, 0.4)} accent={C.coral}>
      <div style={{ fontSize: 26, fontWeight: 900, color: C.coral }}>LATE RE-HOOK</div>
      <div style={{ fontSize: 42, fontWeight: 900, color: C.text, marginTop: 18, lineHeight: 1.3 }}>
        You shut Slack completely. Why does your brain still feel foggy 15 minutes later?
      </div>
    </GlassCard>
    <Kick t={t} d={d} a="Meet Sophie Leroy's discovery" right />
  </Drift>
);

/* ================= c4 · Attention Residue Explained ================= */

export const leroy_2009: React.FC<ShotProps> = ({ t, d }) => (
  <Drift t={t} d={d}>
    <M n="M01_explaining" t={t} x={390} />
    <GlassCard x={840} y={200} w={880} h={340} k={pop(t, 0.3)} accent={C.amber}>
      <div style={{ fontSize: 24, fontWeight: 900, color: C.amber }}>UNIVERSITY OF WASHINGTON (2009)</div>
      <div style={{ fontSize: 46, fontWeight: 900, color: C.text, marginTop: 14 }}>Prof. Sophie Leroy</div>
      <div style={{ fontSize: 28, color: C.dim, marginTop: 16 }}>Published the landmark study inside OBHDP explaining the hangover of switching.</div>
    </GlassCard>
    <S><ClipboardPlan x={1280} y={670} s={0.9} k={pop(t, 1.8)} /></S>
  </Drift>
);

export const leroy_setup: React.FC<ShotProps> = ({ t, d }) => (
  <Drift t={t} d={d}>
    <Title x={960} y={135} text="THE RESUME SWITCH EXPERIMENT" size={64} color={C.sky} k={pop(t, 0.2)} />
    <GlassCard x={160} y={250} w={740} h={420} k={pop(t, 0.7)} accent={C.coral}>
      <div style={{ fontSize: 34, fontWeight: 900, color: C.coral }}>GROUP A · INTERRUPTED</div>
      <div style={{ fontSize: 26, color: C.text, marginTop: 12 }}>Pulled away mid-puzzle to grade resumes</div>
    </GlassCard>
    <GlassCard x={1020} y={250} w={740} h={420} k={pop(t, 1.8)} accent={C.teal}>
      <div style={{ fontSize: 34, fontWeight: 900, color: C.teal }}>GROUP B · COMPLETED</div>
      <div style={{ fontSize: 26, color: C.text, marginTop: 12 }}>Allowed to close Puzzle A cleanly first</div>
    </GlassCard>
    <S>
      <Knot x={530} y={530} s={0.9} k={pop(t, 1.1)} t={t} />
      <Check x={1390} y={530} s={1.4} k={pop(t, 2.2)} />
    </S>
  </Drift>
);

export const residue_glue: React.FC<ShotProps> = ({ t, d }) => (
  <Drift t={t} d={d}>
    <M n="M05_panicked" t={t} x={390} />
    <HBar x={840} y={290} w={840} p={lerp(0.6, 0.34, ramp(t, 0.6, 2.2))} color={C.coral} label="Group A (Interrupted mid-task)" val="SHARP DROP" />
    <HBar x={840} y={480} w={840} p={ramp(t, 1.4, 2.0)} color={C.teal} label="Group B (Finished Task A)" val="HIGH ACCURACY" />
    <S><StickyThread x={1280} y={710} s={0.8} k={pop(t, 2.6)} /></S>
    <Kick t={t} d={d} a="Same eyes on paper" b="Half the brain left behind" right />
  </Drift>
);

export const residue_threads: React.FC<ShotProps> = ({ t, d }) => (
  <HeroOr n="H4_residue_threads" t={t} d={d} dim={0.22} fallback={<Stage mood="desk" t={t} d={d}><S><StickyThread x={960} y={480} s={1.5} k={1} /></S></Stage>}>
    <Tag x={960} y={135} text="ATTENTION RESIDUE" bg={C.coral} color={C.text} k={pop(t, 0.4)} size={40} />
    <GlassCard x={120} y={230} w={610} h={340} k={pop(t, 1.1)} accent={C.amber}>
      <div style={{ fontSize: 32, fontWeight: 900, color: C.amber }}>BODY AT TASK B</div>
      <div style={{ fontSize: 28, color: C.text, marginTop: 14, lineHeight: 1.4 }}>
        Your cursor moves to the new document, while attention stays tethered backward to Task A.
      </div>
    </GlassCard>
    <Kick t={t} d={d} a="Your focus does not teleport" />
  </HeroOr>
);

export const ghost_loop: React.FC<ShotProps> = ({ t, d }) => (
  <Drift t={t} d={d}>
    <Title x={960} y={135} text="BACKGROUND MEMORY LEAK" size={68} color={C.coral} k={pop(t, 0.25)} />
    <S>
      <GhostTab x={480} y={470} s={1.25} k={pop(t, 0.5)} t={t} />
      <Arrow x1={670} y1={470} x2={1140} y2={470} p={ramp(t, 1.2, 1.4)} color={C.coral} />
      <StickyThread x={1410} y={470} s={1.3} k={pop(t, 1.6)} />
    </S>
    <Kick t={t} d={d} a="Ghost threads steal working memory cubes" />
  </Drift>
);

export const one_email: React.FC<ShotProps> = ({ t, d }) => (
  <Drift t={t} d={d}>
    <M n="M06_distracted" t={t} x={390} />
    <GlassCard x={840} y={190} w={880} h={280} k={pop(t, 0.3)} accent={C.coral}>
      <div style={{ fontSize: 24, fontWeight: 900, color: C.coral }}>ONE STRESSFUL PEEK</div>
      <div style={{ fontSize: 42, fontWeight: 900, color: C.text, marginTop: 12 }}>Even With Phone Locked: 30% Stuck</div>
    </GlassCard>
    <S>
      <GhostTab x={1100} y={620} s={1.05} k={pop(t, 1.0)} t={t} />
      <Head x={1520} y={610} s={1.0} k={pop(t, 1.6)} deep={1} />
    </S>
  </Drift>
);

export const mark_self: React.FC<ShotProps> = ({ t, d }) => {
  const pct = Math.round(lerp(0, 44, ramp(t, 0.6, 2.5)));
  return (
    <Drift t={t} d={d}>
      <M n="M02_pointing" t={t} x={390} />
      <GlassCard x={840} y={200} w={880} h={390} k={pop(t, 0.3)} accent={C.amber}>
        <div style={{ fontSize: 24, fontWeight: 900, color: C.amber }}>GLORIA MARK · UC IRVINE TRACKING</div>
        <div style={{ fontSize: 120, fontWeight: 900, color: C.coral, marginTop: 8 }}>{pct}%</div>
        <div style={{ fontSize: 34, fontWeight: 800, color: C.text }}>Self-Initiated Interruptions</div>
      </GlassCard>
      <Kick t={t} d={d} a="Almost half are self-inflicted" right />
    </Drift>
  );
};

export const self_sabotage: React.FC<ShotProps> = ({ t, d }) => (
  <Drift t={t} d={d}>
    <M n="M04_overthinking" t={t} x={390} />
    <S>
      <Laptop x={1060} y={440} s={1.05} k={pop(t, 0.4)} fill={0.2} />
      <Arrow x1={1260} y1={440} x2={1410} y2={440} p={ramp(t, 1.4, 0.9)} color={C.coral} />
      <BrowserTabs x={1580} y={440} s={1.15} k={pop(t, 1.9)} />
    </S>
    <Tag x={1280} y={690} text="MILD DISCOMFORT → AUTOMATIC TAB HOP" bg={C.coral} color={C.text} k={pop(t, 2.8)} size={34} />
  </Drift>
);

export const recovery_23_drag: React.FC<ShotProps> = ({ t, d }) => {
  const m = Math.round(lerp(0, 23, ramp(t, 0.5, 2.6)));
  return (
    <Drift t={t} d={d}>
      <S><Clock x={500} y={470} s={1.6} k={pop(t, 0.3)} m={t * 40} red /></S>
      <GlassCard x={840} y={220} w={880} h={420} k={pop(t, 0.5)} accent={C.coral}>
        <div style={{ fontSize: 26, fontWeight: 800, color: C.dim }}>RECOVERY LATENCY AFTER ONE PEEK</div>
        <div style={{ fontSize: 112, fontWeight: 900, color: C.coral, marginTop: 12 }}>{m}m 15s</div>
        <div style={{ fontSize: 28, color: C.text, marginTop: 10 }}>Average time required to regain original focus depth.</div>
      </GlassCard>
    </Drift>
  );
};

export const flow_clock: React.FC<ShotProps> = ({ t, d }) => {
  const reset = (t * 0.7) % 1;
  return (
    <Drift t={t} d={d}>
      <Title x={960} y={135} text="MIHALY CSIKSZENTMIHALYI · FLOW" size={62} color={C.amber} k={pop(t, 0.25)} />
      <S><FlowWave x={560} y={460} s={1.55} k={pop(t, 0.5)} /></S>
      <Meter x={900} y={400} w={760} p={reset * 0.45} color={C.coral} label="CHECK TAB EVERY 12 MIN → STUCK IN SHALLOW WATER" h={38} />
      <Tag x={1280} y={590} text="FLOW CLOCK RESETS TO 00:00" bg={C.coral} color={C.text} k={pop(t, 1.8)} size={36} />
    </Drift>
  );
};

export const dual_decay: React.FC<ShotProps> = ({ t, d }) => (
  <Drift t={t} d={d}>
    <M n="M15_sleepless" t={t} x={390} />
    <GlassCard x={840} y={200} w={880} h={200} k={pop(t, 0.4)} accent={C.coral}>
      <div style={{ fontSize: 32, fontWeight: 900, color: C.coral }}>1. CHEAP DOPAMINE SPIKES</div>
      <div style={{ fontSize: 25, color: C.dim, marginTop: 8 }}>Lowers reward sensitivity for hard work</div>
    </GlassCard>
    <GlassCard x={840} y={450} w={880} h={200} k={pop(t, 1.6)} accent={C.amber}>
      <div style={{ fontSize: 32, fontWeight: 900, color: C.amber }}>2. ATTENTION RESIDUE</div>
      <div style={{ fontSize: 25, color: C.dim, marginTop: 8 }}>Shreds active working-memory capacity</div>
    </GlassCard>
    <Kick t={t} d={d} a="Combined effect: Chronic brain fog" right />
  </Drift>
);

export const sleep_carryover: React.FC<ShotProps> = ({ t, d }) => (
  <Drift t={t} d={d}>
    <M n="M04_overthinking" t={t} x={390} />
    <Title x={1280} y={145} text="UNCLOSED LOOPS AT MIDNIGHT" size={60} color={C.coral} k={pop(t, 0.3)} />
    <S>
      <Clock x={1060} y={470} s={1.1} k={pop(t, 0.5)} h={12} m={t * 12} red />
      <GhostTab x={1520} y={470} s={1.2} k={pop(t, 1.4)} t={t} />
    </S>
    <Kick t={t} d={d} a="4 PM loops keep humming past bed" right />
  </Drift>
);

export const rehook_zeigarnik: React.FC<ShotProps> = ({ t, d }) => (
  <Drift t={t} d={d}>
    <Glow cx={1280} cy={470} r={420} color={C.amber} op={0.22 + 0.1 * Math.sin(t * 4.5)} />
    <M n="M03_shocked" t={t} x={410} />
    <GlassCard x={840} y={200} w={880} h={430} k={pop(t, 0.35)} accent={C.amber}>
      <div style={{ fontSize: 26, fontWeight: 900, color: C.amber }}>LATE RE-HOOK #2</div>
      <div style={{ fontSize: 40, fontWeight: 900, color: C.text, marginTop: 18, lineHeight: 1.3 }}>
        Why do unfinished tasks cling while finished ones vanish—and how do you clear them in 10 seconds?
      </div>
    </GlassCard>
    <Kick t={t} d={d} a="A 1927 cafe discovery holds the cure" right />
  </Drift>
);

/* ================= c5 · The 3-Step Residue Reset ================= */

export const zeigarnik_1927: React.FC<ShotProps> = ({ t, d }) => (
  <Drift t={t} d={d}>
    <M n="M01_explaining" t={t} x={390} />
    <GlassCard x={840} y={190} w={880} h={330} k={pop(t, 0.3)} accent={C.amber}>
      <div style={{ fontSize: 24, fontWeight: 900, color: C.amber }}>BERLIN · 1927</div>
      <div style={{ fontSize: 44, fontWeight: 900, color: C.text, marginTop: 12 }}>The Zeigarnik Effect</div>
      <div style={{ fontSize: 27, color: C.dim, marginTop: 14, lineHeight: 1.35 }}>
        Waiters recalled unpaid checks effortlessly—then erased them from memory the instant customers paid.
      </div>
    </GlassCard>
    <S><Papers x={1280} y={660} s={0.95} k={pop(t, 1.8)} n={5} /></S>
  </Drift>
);

export const zeigarnik_nag: React.FC<ShotProps> = ({ t, d }) => (
  <Drift t={t} d={d}>
    <S>
      <Head x={520} y={480} s={1.25} k={pop(t, 0.4)} deep={1} />
      <AlarmButton x={1080} y={480} s={1.15} k={pop(t, 1.0)} flash={0.7 + 0.3 * Math.sin(t * 10)} />
      <GhostTab x={1520} y={480} s={1.15} k={pop(t, 1.7)} t={t} />
    </S>
    <Tag x={960} y={720} text="UNFINISHED = LOUD MEMORY ALARM" bg={C.coral} color={C.text} k={pop(t, 2.5)} size={36} />
  </Drift>
);

export const baumeister_2011: React.FC<ShotProps> = ({ t, d }) => (
  <Drift t={t} d={d}>
    <M n="M07_eureka" t={t} x={390} />
    <GlassCard x={840} y={200} w={880} h={350} k={pop(t, 0.3)} accent={C.teal}>
      <div style={{ fontSize: 24, fontWeight: 900, color: C.teal }}>WAKE FOREST / FSU (2011 · JPSP)</div>
      <div style={{ fontSize: 42, fontWeight: 900, color: C.text, marginTop: 12 }}>Masicampo &amp; Baumeister</div>
      <div style={{ fontSize: 27, color: C.dim, marginTop: 16 }}>Tested whether you actually need to finish Task A to stop intrusive residue.</div>
    </GlassCard>
    <Kick t={t} d={d} a="Huge practical twist" right />
  </Drift>
);

export const plan_shuts_alarm: React.FC<ShotProps> = ({ t, d }) => (
  <Drift t={t} d={d}>
    <Title x={960} y={135} text="THE NEXT-STEP OFFLOAD TEST" size={64} color={C.teal} k={pop(t, 0.25)} />
    <S>
      <ClipboardPlan x={540} y={480} s={1.35} k={pop(t, 0.5)} />
      <Arrow x1={770} y1={480} x2={1150} y2={480} p={ramp(t, 1.3, 1.3)} color={C.teal} />
      <PenNote x={1440} y={480} s={1.35} k={pop(t, 1.8)} />
    </S>
    <Kick t={t} d={d} a="Where · When · Exact Next Action" />
  </Drift>
);

export const baumeister_win: React.FC<ShotProps> = ({ t, d }) => (
  <Drift t={t} d={d}>
    <M n="M10_victorious" t={t} x={390} />
    <HBar x={840} y={290} w={840} p={ramp(t, 0.6, 1.8)} color={C.coral} label="Unfinished (No Plan)" val="HIGH RESIDUE" />
    <HBar x={840} y={490} w={840} p={lerp(0.85, 0.08, ramp(t, 1.6, 2.2))} color={C.teal} label="Unfinished + Written Next Step" val="SILENCED" />
    <Kick t={t} d={d} a="Residue vanishes without finishing" right />
  </Drift>
);

export const step_bookmark: React.FC<ShotProps> = ({ t, d }) => (
  <HeroOr n="H5_clear_protocol" t={t} d={d} dim={0.28} fallback={<Stage mood="lab" t={t} d={d}><S><PenNote x={960} y={480} s={1.5} k={1} /></S></Stage>}>
    <Drift t={t} d={d} amt={0.12}>
      <Tag x={960} y={135} text="STEP 1 · THE 10-SECOND SWITCH BOOKMARK" bg={C.amber} k={pop(t, 0.4)} size={38} />
      <GlassCard x={120} y={240} w={640} h={340} k={pop(t, 1.1)} accent={C.amber}>
        <div style={{ fontSize: 32, fontWeight: 900, color: C.amber }}>RULE BEFORE SWITCHING</div>
        <div style={{ fontSize: 28, color: C.text, marginTop: 14, lineHeight: 1.4 }}>
          Never leave Task A mid-sentence. Jot your exact next physical step on a card first.
        </div>
      </GlassCard>
      <HBar x={120} y={625} w={640} p={ramp(t, 1.8, d - 1.2)} color={C.teal} label="TASK A PARKED ON PAPER" val={`${Math.round(ramp(t, 1.8, d - 1.2) * 100)}%`} />
      <S>
        <PenNote x={1440} y={520} s={1.35} k={pop(t, 1.5)} />
        <Check x={1690} y={560} s={1.15} k={pop(t, 6.2)} />
      </S>
      <Kick t={t} d={d} a="Write exact next physical action" b="Brain releases Task A cleanly" />
    </Drift>
  </HeroOr>
);

export const bookmark_visual: React.FC<ShotProps> = ({ t, d }) => (
  <Drift t={t} d={d}>
    <M n="M02_pointing" t={t} x={390} />
    <GlassCard x={840} y={190} w={900} h={310} k={pop(t, 0.4)} accent={C.teal}>
      <div style={{ fontSize: 24, fontWeight: 900, color: C.teal }}>EXAMPLE BOOKMARK CARD</div>
      <div style={{ fontSize: 36, fontWeight: 900, color: C.text, marginTop: 16, lineHeight: 1.35 }}>
        “Resume paragraph 3 using Tuesday sales table at 2:00 PM.”
      </div>
    </GlassCard>
    <S><Check x={1590} y={620} s={1.4} k={pop(t, 2.2)} /><ClipboardPlan x={1150} y={630} s={0.85} k={pop(t, 1.4)} /></S>
    <Kick t={t} d={d} a="Unconscious lets go cleanly" right />
  </Drift>
);

export const step_batching: React.FC<ShotProps> = ({ t, d }) => (
  <Drift t={t} d={d}>
    <Tag x={960} y={135} text="STEP 2 · MONOTASK BATCHING WINDOWS" bg={C.teal} k={pop(t, 0.3)} size={38} />
    <GlassCard x={160} y={260} w={740} h={410} k={pop(t, 0.7)} accent={C.coral}>
      <div style={{ fontSize: 36, fontWeight: 900, color: C.coral }}>40 MICRO-CHECKS/DAY</div>
      <div style={{ fontSize: 26, color: C.dim, marginTop: 12 }}>Continuous low-grade residue</div>
    </GlassCard>
    <GlassCard x={1020} y={260} w={740} h={410} k={pop(t, 1.7)} accent={C.teal}>
      <div style={{ fontSize: 36, fontWeight: 900, color: C.teal }}>2 FIXED INBOX BATCHES</div>
      <div style={{ fontSize: 26, color: C.dim, marginTop: 12 }}>Clean protected deep focus hours</div>
    </GlassCard>
    <S>
      <InboxTray x={530} y={540} s={0.95} k={pop(t, 1.0)} />
      <QuietFolder x={1390} y={540} s={0.95} k={pop(t, 2.0)} />
    </S>
  </Drift>
);

export const batching_hourglass: React.FC<ShotProps> = ({ t, d }) => (
  <Drift t={t} d={d}>
    <M n="M01_explaining" t={t} x={390} />
    <S>
      <TimerHourglass x={1040} y={450} s={1.35} k={pop(t, 0.4)} />
      <Laptop x={1500} y={460} s={1.1} k={pop(t, 1.4)} fill={0.8} />
    </S>
    <Tag x={1280} y={705} text="25–45 MIN SINGLE-TAB SPRINT · CHAT CLOSED" bg={C.amber} k={pop(t, 2.4)} size={34} />
  </Drift>
);

export const step_shutdown: React.FC<ShotProps> = ({ t, d }) => (
  <Drift t={t} d={d}>
    <Tag x={960} y={135} text="STEP 3 · 60-SEC SHUTDOWN & TAB AUDIT" bg={C.amber} k={pop(t, 0.25)} size={38} />
    <M n="M07_eureka" t={t} x={410} />
    <S>
      <QuietFolder x={1060} y={480} s={1.35} k={pop(t, 0.6)} />
      <Lock x={1520} y={480} s={1.25} k={pop(t, 1.4)} />
    </S>
    <Kick t={t} d={d} a="Close the loop cleanly" right />
  </Drift>
);

export const tab_audit_close: React.FC<ShotProps> = ({ t, d }) => (
  <Drift t={t} d={d}>
    <Title x={960} y={135} text="12 TABS → 1 CLEAN WINDOW" size={68} color={C.teal} k={pop(t, 0.25)} />
    <S>
      <BrowserTabs x={460} y={480} s={1.25} k={pop(t, 0.4)} />
      <Arrow x1={710} y1={480} x2={1150} y2={480} p={ramp(t, 1.1, 1.4)} color={C.teal} />
      <QuietFolder x={1440} y={480} s={1.3} k={pop(t, 1.6)} />
    </S>
    <Tag x={960} y={720} text="“SHUTDOWN COMPLETE”" bg={C.teal} k={pop(t, 3.0)} size={38} />
  </Drift>
);

export const residue_cleared: React.FC<ShotProps> = ({ t, d }) => (
  <Drift t={t} d={d}>
    <M n="M10_victorious" t={t} x={390} />
    <S>
      <HeadSpotlight x={1080} y={440} s={1.3} k={pop(t, 0.5)} />
      <BatteryFull x={1540} y={440} s={1.15} k={pop(t, 1.4)} />
    </S>
    <Meter x={860} y={660} w={800} p={lerp(0.35, 1.0, ramp(t, 1.2, 2.8))} color={C.teal} label="WORKING MEMORY BANDWIDTH RESTORED" h={34} />
  </Drift>
);

export const daily_payoff: React.FC<ShotProps> = ({ t, d }) => (
  <Drift t={t} d={d}>
    <M n="M13_relaxing" t={t} x={410} />
    <GlassCard x={840} y={200} w={880} h={340} k={pop(t, 0.35)} accent={C.teal}>
      <div style={{ fontSize: 24, fontWeight: 900, color: C.teal }}>FRIDAY EVENING PAYOFF</div>
      <div style={{ fontSize: 44, fontWeight: 900, color: C.text, marginTop: 14, lineHeight: 1.3 }}>
        50 loose threads cleanly parked on paper—zero weekend brain drag.
      </div>
    </GlassCard>
    <S><ClipboardPlan x={1150} y={670} s={0.85} k={pop(t, 1.4)} /><Check x={1520} y={660} s={1.35} k={pop(t, 2.2)} /></S>
  </Drift>
);

/* ================= c6 · [BRIDGE_TRANSITION] -> Episode 04 ================= */

export const bridge_recap: React.FC<ShotProps> = ({ t, d }) => (
  <Drift t={t} d={d}>
    <M n="M02_pointing" t={t} x={380} />
    <GlassCard x={820} y={190} w={920} h={420} k={pop(t, 0.4)} accent={C.amber}>
      <div style={{ fontSize: 26, fontWeight: 900, color: C.amber }}>SEASON 1 CHAIN SO FAR</div>
      <div style={{ fontSize: 36, fontWeight: 900, color: C.text, marginTop: 18, lineHeight: 1.4 }}>
        EP01: Amygdala Fear • EP02: Cheap Dopamine Crash
      </div>
    </GlassCard>
    <Kick t={t} d={d} a="First 2 bottlenecks mapped" right />
  </Drift>
);

export const bridge_chain: React.FC<ShotProps> = ({ t, d }) => (
  <Drift t={t} d={d}>
    <Title x={960} y={140} text="EP03 ✓ RESIDUE ELIMINATED" size={68} color={C.teal} k={pop(t, 0.25)} />
    <S>
      <StickyThread x={520} y={480} s={1.2} k={pop(t, 0.5)} />
      <Arrow x1={740} y1={480} x2={1160} y2={480} p={ramp(t, 1.2, 1.2)} color={C.teal} />
      <HeadSpotlight x={1440} y={480} s={1.3} k={pop(t, 1.6)} />
    </S>
    <Kick t={t} d={d} a="Switching tax & IQ drop solved" />
  </Drift>
);

export const bridge_pause: React.FC<ShotProps> = ({ t, d }) => (
  <Drift t={t} d={d}>
    <M n="M01_explaining" t={t} x={390} />
    <S>
      <Laptop x={1080} y={460} s={1.15} k={pop(t, 0.5)} fill={0} />
      <Check x={1520} y={460} s={1.45} k={pop(t, 1.6)} />
    </S>
    <Tag x={1280} y={695} text="PHONE OFF · CLEAN DESK · ONE BLANK TAB..." bg={C.teal} k={pop(t, 2.5)} size={36} />
  </Drift>
);

export const bridge_ep04: React.FC<ShotProps> = ({ t, d }) => (
  <Drift t={t} d={d} amt={0.06}>
    <HeroOr n="H6_paralysis_bridge" t={t} d={d} dim={0.22} fallback={<Stage mood="alert" t={t} d={d}><S><CompassArrows x={960} y={480} s={1.5} k={1} /></S></Stage>}>
      <Glow cx={1480} cy={360} r={420} color={C.coral} op={0.22 + 0.12 * Math.sin(t * 4.5)} />
      <Tag x={960} y={135} text="NEXT IN SERIES: EPISODE 04" bg={C.coral} color={C.text} k={pop(t, 0.5)} size={36} />
      <GlassCard x={110} y={240} w={590} h={310} k={pop(t, 1.8)} accent={C.coral}>
        <div style={{ fontSize: 34, fontWeight: 900, color: C.amber }}>ANALYSIS PARALYSIS</div>
        <div style={{ fontSize: 25, color: C.text, marginTop: 14, lineHeight: 1.35 }}>
          Why staring at 6 exciting goals still freezes your prefrontal cortex solid.
        </div>
      </GlassCard>
      <S><CompassArrows x={400} y={690} s={0.85} k={pop(t, 2.6)} /></S>
      <Kick t={t} d={d} a="Too many options = Total freeze" b="Watch Episode 04 next →" />
    </HeroOr>
  </Drift>
);

/* ================= c7 · [SINGLE_OUTRO] ================= */

export const outro_ep04: React.FC<ShotProps> = ({ t, d }) => (
  <Drift t={t} d={d}>
    <M n="M02_pointing" t={t} x={380} />
    <GlassCard x={840} y={240} w={900} h={310} k={pop(t, 0.3)} accent={C.amber}>
      <div style={{ fontSize: 26, fontWeight: 900, color: C.amber }}>UP NEXT · EPISODE 04</div>
      <div style={{ fontSize: 48, fontWeight: 900, color: C.text, marginTop: 14 }}>Analysis Paralysis</div>
      <div style={{ fontSize: 28, color: C.dim, marginTop: 14 }}>Why Too Many Goals Freeze Your Brain (And the 2-Option Fix)</div>
    </GlassCard>
    <S><Arrow x1={740} y1={395} x2={830} y2={395} p={ramp(t, 1.0, 0.8)} color={C.amber} /></S>
    <Kick t={t} d={d} a="Episode 04 continues the chain →" right />
  </Drift>
);

export const outro_signoff: React.FC<ShotProps> = ({ t, d }) => (
  <Drift t={t} d={d}>
    <M n="M10_victorious" t={t} x={430} />
    <Title x={1240} y={420} text="SEE YOU IN EPISODE 04." size={72} color={C.amber} k={pop(t, 0.3)} />
    <Tag x={1240} y={560} text="CURIOSHIFT" bg={C.teal} k={pop(t, 1.2)} size={42} />
  </Drift>
);

export const SHOTS: Record<string, React.FC<ShotProps>> = {
  hook_tabs, hook_juggle, hook_clock, hook_myth, hook_cost, hook_residue, hook_promise, hook_loop,
  bot_serial, bot_tunnel, bot_pingpong, rubinstein_2001, two_stages, goal_shift, rule_activation, switch_tax, weinberg_curve, weinberg_crash, rehook_confident,
  ophir_2009, stanford_test, stanford_shock, stanford_filter, supertasker_25, supertasker_odds, switch_iq, iq_ten_points, dopamine_fake, glucose_burn, rehook_linger,
  leroy_2009, leroy_setup, residue_glue, residue_threads, ghost_loop, one_email, mark_self, self_sabotage, recovery_23_drag, flow_clock, dual_decay, sleep_carryover, rehook_zeigarnik,
  zeigarnik_1927, zeigarnik_nag, baumeister_2011, plan_shuts_alarm, baumeister_win, step_bookmark, bookmark_visual, step_batching, batching_hourglass, step_shutdown, tab_audit_close, residue_cleared, daily_payoff,
  bridge_recap, bridge_chain, bridge_pause, bridge_ep04, outro_ep04, outro_signoff,
};
