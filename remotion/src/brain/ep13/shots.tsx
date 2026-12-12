// Auto-generated Episode EP13 shots (58 shots) — continuous flow [TASTE-38], Gemini assets [TASTE-35].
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
  hook_couch_monday: ({ t, d }) => (
    <>
      <Hero n="H1_couch_twelve_battery" t={t} d={d} from={1.0} to={1.08} />
      <div style={{ position: "absolute", inset: 0, background: "rgba(15,23,42,0.22)" }} />
      <Drift t={t} d={d}>
        <Tag x={960} y={105} text="THE FAKE REST PARADOX" bg={C.coral} k={pop(t, 0.15)} size={28} />
        <GlassCard x={110} y={200} w={690} h={340} k={pop(t, 0.3)} accent={C.coral}>
          <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 36, color: C.coral, marginBottom: 14 }}>8H SLEEP · RESTED ALL DAY · WIPED</div>
          <div style={{ fontFamily: FONT, fontSize: 28, color: C.text, lineHeight: 1.4 }}>You cleared Sunday and stayed on the couch—yet Monday hits heavier than Friday.</div>
        </GlassCard>
        <Tag x={960} y={870} text="Rest failed to recharge brain" bg={C.coral} k={pop(t, 0.55)} size={28} />
      </Drift>
    </>
  ),
  hook_drained_mystery: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M15_sleepless" t={t} x={310} y={690} size={700} at={0.1} />
      <Title x={1120} y={140} text="HYPERFOCUS HANGOVER" color={C.coral} k={pop(t, 0.1)} />
      <S>
        <Ico name="SprintSpark" x={820} y={470} s={1.05} k={pop(t, 0.2)} t={t} />
        <HArrow x={1010} y={470} len={170} p={ramp(t, 0.45, 0.55)} color={C.coral} />
        <Ico name="BatteryTwelve" x={1380} y={470} s={1.05} k={pop(t, 0.55)} t={t} />
      </S>
      <Tag x={1120} y={840} text="Doing nothing leaves battery 12%" bg={C.coral} k={pop(t, 0.8)} size={28} />
    </Drift>
  ),
  hook_fake_rest: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M02_pointing" t={t} x={320} y={690} size={700} at={0.1} />
      <GlassCard x={640} y={140} w={1120} h={320} k={pop(t, 0.2)} accent={C.amber}>
        <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 22, color: C.amber, letterSpacing: 2, marginBottom: 10 }}>FUNCTIONAL FREEZE STATE</div>
        <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 42, color: C.text, marginBottom: 12 }}>Parked Car · Engine Screaming</div>
        <div style={{ fontFamily: FONT, fontSize: 28, color: C.dim, lineHeight: 1.4 }}>Your nervous system locked in Dorsal Shutdown—calm outside while burning fuel inside.</div>
      </GlassCard>
      <S><Ico name="FreezeCube" x={1200} y={660} s={0.95} k={pop(t, 0.45)} t={t} /></S>
      <Tag x={1200} y={875} text="Functional Freeze ≠ Recovery" bg={C.amber} k={pop(t, 0.75)} size={28} />
    </Drift>
  ),
  hook_promise: ({ t, d }) => (
    <Drift t={t} d={d}>
      <Tag x={960} y={125} text="EPISODE 13 · POLYVAGAL + NSDR" bg={C.teal} k={pop(t, 0.1)} size={28} />
      <S>
        <Ico name="GasBrake" x={440} y={440} s={0.95} k={pop(t, 0.2)} t={t} />
        <Ico name="GlymphWave" x={960} y={440} s={0.95} k={pop(t, 0.4)} t={t} />
        <Ico name="NsdrMask" x={1480} y={440} s={0.95} k={pop(t, 0.6000000000000001)} t={t} />
      </S>
      <Tag x={440} y={665} text="Freeze Mechanism" bg={C.coral} k={pop(t, 0.3)} size={26} />
      <Tag x={960} y={665} text="Glymphatic Wash" bg={C.sky} k={pop(t, 0.5)} size={26} />
      <Tag x={1480} y={665} text="4 Neural Resets" bg={C.teal} k={pop(t, 0.7)} size={26} />
      <Tag x={960} y={860} text="Restore 100% battery cleanly" bg={C.amber} k={pop(t, 0.85)} size={28} />
    </Drift>
  ),
  hook_not_sleep_hours: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M15_sleepless" t={t} x={270} y={690} size={680} at={0.15} />
      <Title x={960} y={135} text="WHY EXTRA COUCH HOURS FAIL" color={C.coral} k={pop(t, 0.1)} />
      <HBar x={540} y={300} w={1160} p={ramp(t, 0.35, 0.85) * 0.86} color={C.amber} label="Hours Spent Sitting Still" val="4+ HOURS" />
      <HBar x={540} y={480} w={1160} p={ramp(t, 0.6, 0.85) * 0.14} color={C.coral} label="True Parasympathetic Repair" val="NEAR ZERO" />
      <Tag x={960} y={850} text="Unshifted freeze never recharges" bg={C.coral} k={pop(t, 0.85)} size={28} />
    </Drift>
  ),
  hook_cost_burnout: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M04_overthinking" t={t} x={310} y={690} size={700} at={0.1} />
      <Title x={1120} y={140} text="CHRONIC BRAIN FOG LOOP" color={C.coral} k={pop(t, 0.1)} />
      <S>
        <Ico name="GuiltCloud" x={820} y={470} s={1.05} k={pop(t, 0.2)} t={t} />
        <HArrow x={1010} y={470} len={170} p={ramp(t, 0.45, 0.55)} color={C.coral} />
        <Ico name="BatteryTwelve" x={1380} y={470} s={1.05} k={pop(t, 0.55)} t={t} />
      </S>
      <Tag x={1120} y={840} text="Fake rest compounds Monday crashes" bg={C.coral} k={pop(t, 0.8)} size={28} />
    </Drift>
  ),
  hook_vacation_burnout: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M06_distracted" t={t} x={310} y={690} size={700} at={0.1} />
      <Title x={1120} y={140} text="1 WEEKEND CHECK = HUMMING" color={C.coral} k={pop(t, 0.1)} />
      <S>
        <Ico name="BlueGlare" x={820} y={470} s={1.05} k={pop(t, 0.2)} t={t} />
        <HArrow x={1010} y={470} len={170} p={ramp(t, 0.45, 0.55)} color={C.coral} />
        <Ico name="GuiltCloud" x={1380} y={470} s={1.05} k={pop(t, 0.55)} t={t} />
      </S>
      <Tag x={1120} y={840} text="One Saturday email stalls reset" bg={C.coral} k={pop(t, 0.8)} size={28} />
    </Drift>
  ),
  hook_roadmap_freeze: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M07_eureka" t={t} x={320} y={690} size={700} at={0.1} />
      <GlassCard x={640} y={140} w={1120} h={320} k={pop(t, 0.2)} accent={C.teal}>
        <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 22, color: C.teal, letterSpacing: 2, marginBottom: 10 }}>AUTONOMIC RECOVERY MAP</div>
        <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 42, color: C.text, marginBottom: 12 }}>Calm Appearance vs Real Recharge</div>
        <div style={{ fontFamily: FONT, fontSize: 28, color: C.dim, lineHeight: 1.4 }}>Let's inspect McEwen, Porges, and Nedergaard labs to break the freeze cycle fast.</div>
      </GlassCard>
      <S><Ico name="VagalScale" x={1200} y={660} s={0.95} k={pop(t, 0.45)} t={t} /></S>
      <Tag x={1200} y={875} text="Inside recovery neuroscience" bg={C.teal} k={pop(t, 0.75)} size={28} />
    </Drift>
  ),
  hook_open_loop: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M01_explaining" t={t} x={310} y={690} size={700} at={0.1} />
      <Title x={1120} y={140} text="OUTSIDE STILL · INSIDE WIRED" color={C.amber} k={pop(t, 0.1)} />
      <S>
        <Ico name="GasBrake" x={820} y={470} s={1.05} k={pop(t, 0.2)} t={t} />
        <HArrow x={1010} y={470} len={170} p={ramp(t, 0.45, 0.55)} color={C.coral} />
        <Ico name="BatteryTwelve" x={1380} y={470} s={1.05} k={pop(t, 0.55)} t={t} />
      </S>
      <Tag x={1120} y={840} text="Two pedals pressed at once" bg={C.coral} k={pop(t, 0.8)} size={28} />
    </Drift>
  ),
  mcewen_allostatic: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M01_explaining" t={t} x={320} y={690} size={700} at={0.1} />
      <GlassCard x={640} y={140} w={1120} h={320} k={pop(t, 0.2)} accent={C.amber}>
        <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 22, color: C.amber, letterSpacing: 2, marginBottom: 10 }}>BRUCE McEWEN · ROCKEFELLER</div>
        <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 42, color: C.text, marginBottom: 12 }}>Hidden Allostatic Load</div>
        <div style={{ fontFamily: FONT, fontSize: 28, color: C.dim, lineHeight: 1.4 }}>Circulating stress chemicals silently wear circuits whenever full shutdown never lands.</div>
      </GlassCard>
      <S><Ico name="SprintSpark" x={1200} y={660} s={0.95} k={pop(t, 0.45)} t={t} /></S>
      <Tag x={1200} y={875} text="Allostatic wear builds quietly" bg={C.amber} k={pop(t, 0.75)} size={28} />
    </Drift>
  ),
  hyperfocus_crash: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M15_sleepless" t={t} x={310} y={690} size={700} at={0.1} />
      <Title x={1120} y={140} text="BORROWING TOMORROW'S FUEL" color={C.amber} k={pop(t, 0.1)} />
      <S>
        <Ico name="SprintSpark" x={820} y={470} s={1.05} k={pop(t, 0.2)} t={t} />
        <HArrow x={1010} y={470} len={170} p={ramp(t, 0.45, 0.55)} color={C.coral} />
        <Ico name="BatteryTwelve" x={1380} y={470} s={1.05} k={pop(t, 0.55)} t={t} />
      </S>
      <Tag x={1120} y={840} text="Marathon focus drains reserves" bg={C.coral} k={pop(t, 0.8)} size={28} />
    </Drift>
  ),
  porges_polyvagal: ({ t, d }) => (
    <>
      <Hero n="H2_gas_brake_freeze" t={t} d={d} from={1.0} to={1.08} />
      <div style={{ position: "absolute", inset: 0, background: "rgba(15,23,42,0.22)" }} />
      <Drift t={t} d={d}>
        <Tag x={960} y={105} text="STEPHEN PORGES · POLYVAGAL" bg={C.coral} k={pop(t, 0.15)} size={28} />
        <GlassCard x={110} y={200} w={690} h={340} k={pop(t, 0.3)} accent={C.coral}>
          <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 36, color: C.coral, marginBottom: 14 }}>DORSAL VAGAL SHUTDOWN</div>
          <div style={{ fontFamily: FONT, fontSize: 28, color: C.text, lineHeight: 1.4 }}>Overheating gas triggers an emergency brake that looks like rest yet traps stress inside.</div>
        </GlassCard>
        <Tag x={960} y={870} text="Emergency brake shutdown" bg={C.coral} k={pop(t, 0.55)} size={28} />
      </Drift>
    </>
  ),
  accelerator_and_brake: ({ t, d }) => (
    <Drift t={t} d={d}>
      <Tag x={960} y={115} text="FUNCTIONAL FREEZE CAR ANALOGY" bg={C.amber} k={pop(t, 0.1)} size={28} />
      <GlassCard x={160} y={230} w={740} h={440} k={pop(t, 0.25)} accent={C.amber}>
        <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 22, color: C.amber, letterSpacing: 2, marginBottom: 10 }}>OUTSIDE VIEW</div>
        <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 42, color: C.text, marginBottom: 14 }}>Completely Still</div>
        <div style={{ fontFamily: FONT, fontSize: 28, color: C.dim, lineHeight: 1.45 }}>Lying flat on couch doing nothing.</div>
      </GlassCard>
      <GlassCard x={1020} y={230} w={740} h={440} k={pop(t, 0.45)} accent={C.coral}>
        <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 22, color: C.coral, letterSpacing: 2, marginBottom: 10 }}>INSIDE ENGINE</div>
        <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 42, color: C.text, marginBottom: 14 }}>Gas + Brake Pressed</div>
        <div style={{ fontFamily: FONT, fontSize: 28, color: C.dim, lineHeight: 1.45 }}>Sympathetic arousal simmers nonstop.</div>
      </GlassCard>
      <Tag x={960} y={840} text="Zero recharge while still" bg={C.coral} k={pop(t, 0.75)} size={28} />
    </Drift>
  ),
  fake_rest_scroll: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M06_distracted" t={t} x={310} y={690} size={700} at={0.1} />
      <Title x={1120} y={140} text="SUNDAY FEED FREEZE" color={C.coral} k={pop(t, 0.1)} />
      <S>
        <Ico name="BlueGlare" x={820} y={470} s={1.05} k={pop(t, 0.2)} t={t} />
        <HArrow x={1010} y={470} len={170} p={ramp(t, 0.45, 0.55)} color={C.coral} />
        <Ico name="BatteryTwelve" x={1380} y={470} s={1.05} k={pop(t, 0.55)} t={t} />
      </S>
      <Tag x={1120} y={840} text="Screens feel cozy yet burn RAM" bg={C.coral} k={pop(t, 0.8)} size={28} />
    </Drift>
  ),
  micro_sympathetic: ({ t, d }) => (
    <Drift t={t} d={d}>
      <Title x={960} y={135} text="PASSIVE SCROLLING ACTIVATION" color={C.coral} k={pop(t, 0.1)} />
      <HBar x={260} y={300} w={1400} p={ramp(t, 0.35, 0.85) * 0.72} color={C.coral} label="Sympathetic Arousal Simmer" val="30% ON" />
      <HBar x={260} y={480} w={1400} p={ramp(t, 0.6, 0.85) * 0.15} color={C.teal} label="Parasympathetic Deep Repair" val="BLOCKED" />
      <Tag x={960} y={850} text="Clip spikes block repair gear" bg={C.coral} k={pop(t, 0.85)} size={28} />
    </Drift>
  ),
  freeze_vs_calm: ({ t, d }) => (
    <Drift t={t} d={d}>
      <Tag x={960} y={115} text="DORSAL FREEZE VS VENTRAL CALM" bg={C.amber} k={pop(t, 0.1)} size={28} />
      <GlassCard x={160} y={230} w={740} h={440} k={pop(t, 0.25)} accent={C.coral}>
        <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 22, color: C.coral, letterSpacing: 2, marginBottom: 10 }}>DORSAL FREEZE</div>
        <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 42, color: C.text, marginBottom: 14 }}>Heavy &amp; Numb</div>
        <div style={{ fontFamily: FONT, fontSize: 28, color: C.dim, lineHeight: 1.45 }}>Zoned out over bright tabs; time vanishes.</div>
      </GlassCard>
      <GlassCard x={1020} y={230} w={740} h={440} k={pop(t, 0.45)} accent={C.teal}>
        <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 22, color: C.teal, letterSpacing: 2, marginBottom: 10 }}>VENTRAL CALM</div>
        <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 42, color: C.text, marginBottom: 14 }}>Grounded &amp; Clear</div>
        <div style={{ fontFamily: FONT, fontSize: 28, color: C.dim, lineHeight: 1.45 }}>Relaxed breath, warm focus, steady mood.</div>
      </GlassCard>
      <Tag x={960} y={840} text="Numbness is NOT rest" bg={C.teal} k={pop(t, 0.75)} size={28} />
    </Drift>
  ),
  guilt_rest_poison: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M04_overthinking" t={t} x={310} y={690} size={700} at={0.1} />
      <Title x={1120} y={140} text="GUILT DRIPS CORTISOL" color={C.coral} k={pop(t, 0.1)} />
      <S>
        <Ico name="GuiltCloud" x={820} y={470} s={1.05} k={pop(t, 0.2)} t={t} />
        <HArrow x={1010} y={470} len={170} p={ramp(t, 0.45, 0.55)} color={C.coral} />
        <Ico name="FreezeCube" x={1380} y={470} s={1.05} k={pop(t, 0.55)} t={t} />
      </S>
      <Tag x={1120} y={840} text="'Should work' ruins idle hours" bg={C.coral} k={pop(t, 0.8)} size={28} />
    </Drift>
  ),
  screen_light_alert: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M15_sleepless" t={t} x={310} y={690} size={700} at={0.1} />
      <Title x={1120} y={140} text="NIGHT BLUE-LIGHT ALARM" color={C.coral} k={pop(t, 0.1)} />
      <S>
        <Ico name="BlueGlare" x={820} y={470} s={1.05} k={pop(t, 0.2)} t={t} />
        <HArrow x={1010} y={470} len={170} p={ramp(t, 0.45, 0.55)} color={C.coral} />
        <Ico name="Clock" x={1380} y={470} s={1.05} k={pop(t, 0.55)} t={t} />
      </S>
      <Tag x={1120} y={840} text="Tells circadian clock it's noon" bg={C.coral} k={pop(t, 0.8)} size={28} />
    </Drift>
  ),
  no_transition_ritual: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M02_pointing" t={t} x={320} y={690} size={700} at={0.1} />
      <GlassCard x={640} y={140} w={1120} h={320} k={pop(t, 0.2)} accent={C.amber}>
        <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 22, color: C.amber, letterSpacing: 2, marginBottom: 10 }}>MISSING OFF-RAMP CUE</div>
        <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 42, color: C.text, marginBottom: 12 }}>Guard Never Stands Down</div>
        <div style={{ fontFamily: FONT, fontSize: 28, color: C.dim, lineHeight: 1.4 }}>Without a physical shutdown boundary, your prefrontal guard monitors couch tabs.</div>
      </GlassCard>
      <S><Ico name="Lock" x={1200} y={660} s={0.95} k={pop(t, 0.45)} t={t} /></S>
      <Tag x={1200} y={875} text="No ritual = Guard stays awake" bg={C.amber} k={pop(t, 0.75)} size={28} />
    </Drift>
  ),
  cortisol_recovery_lag: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M04_overthinking" t={t} x={320} y={690} size={700} at={0.1} />
      <GlassCard x={640} y={140} w={1120} h={320} k={pop(t, 0.2)} accent={C.amber}>
        <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 22, color: C.amber, letterSpacing: 2, marginBottom: 10 }}>POST-SPRINT CORTISOL LAG</div>
        <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 42, color: C.text, marginBottom: 12 }}>Adrenaline Lingers At Desk End</div>
        <div style={{ fontFamily: FONT, fontSize: 28, color: C.dim, lineHeight: 1.4 }}>Mental sprints leave resting pulse elevated until physical movement finishes the cycle.</div>
      </GlassCard>
      <S><Ico name="GasBrake" x={1200} y={660} s={0.95} k={pop(t, 0.45)} t={t} /></S>
      <Tag x={1200} y={875} text="Mind quits · Body stays chased" bg={C.amber} k={pop(t, 0.75)} size={28} />
    </Drift>
  ),
  choice_fatigue_couch: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M06_distracted" t={t} x={310} y={690} size={700} at={0.1} />
      <Title x={1120} y={140} text="DECISION DRAIN ON COUCH" color={C.coral} k={pop(t, 0.1)} />
      <S>
        <Ico name="GuiltCloud" x={820} y={470} s={1.05} k={pop(t, 0.2)} t={t} />
        <HArrow x={1010} y={470} len={170} p={ramp(t, 0.45, 0.55)} color={C.coral} />
        <Ico name="BlueGlare" x={1380} y={470} s={1.05} k={pop(t, 0.55)} t={t} />
      </S>
      <Tag x={1120} y={840} text="30-show browsing leaks energy" bg={C.coral} k={pop(t, 0.8)} size={28} />
    </Drift>
  ),
  battery_stuck_twelve: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M15_sleepless" t={t} x={310} y={690} size={700} at={0.1} />
      <Title x={1120} y={140} text="MONDAY AT 12% CHARGE" color={C.coral} k={pop(t, 0.1)} />
      <S>
        <Ico name="BatteryTwelve" x={820} y={470} s={1.05} k={pop(t, 0.2)} t={t} />
        <HArrow x={1010} y={470} len={170} p={ramp(t, 0.45, 0.55)} color={C.coral} />
        <Ico name="Cross" x={1380} y={470} s={1.05} k={pop(t, 0.55)} t={t} />
      </S>
      <Tag x={1120} y={840} text="Zero recovery gear entered" bg={C.coral} k={pop(t, 0.8)} size={28} />
    </Drift>
  ),
  rehook_sleep_fail: ({ t, d }) => (
    <>
      <Hero n="H3_glymphatic_night_wash" t={t} d={d} from={1.0} to={1.08} />
      <div style={{ position: "absolute", inset: 0, background: "rgba(15,23,42,0.22)" }} />
      <Drift t={t} d={d}>
        <Tag x={960} y={105} text="RE-HOOK · GLYMPHATIC SYSTEM" bg={C.sky} k={pop(t, 0.15)} size={28} />
        <GlassCard x={110} y={200} w={690} h={340} k={pop(t, 0.3)} accent={C.sky}>
          <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 36, color: C.sky, marginBottom: 14 }}>WHY 8H SLEEP STILL LEAVES FOG</div>
          <div style={{ fontFamily: FONT, fontSize: 28, color: C.text, lineHeight: 1.4 }}>Even sleeping eight solid hours fails if deep brain fluid flushing stays blocked.</div>
        </GlassCard>
        <Tag x={960} y={870} text="Nedergaard (2013): Brain wash" bg={C.sky} k={pop(t, 0.55)} size={28} />
      </Drift>
    </>
  ),
  nedergaard_2013: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M01_explaining" t={t} x={310} y={690} size={700} at={0.1} />
      <Title x={1120} y={140} text="MAIKEN NEDERGAARD (2013)" color={C.sky} k={pop(t, 0.1)} />
      <S>
        <Ico name="GlymphWave" x={820} y={470} s={1.05} k={pop(t, 0.2)} t={t} />
        <HArrow x={1010} y={470} len={170} p={ramp(t, 0.45, 0.55)} color={C.teal} />
        <Ico name="Brain" x={1380} y={470} s={1.05} k={pop(t, 0.55)} t={t} />
      </S>
      <Tag x={1120} y={840} text="Overnight fluid washes debris" bg={C.teal} k={pop(t, 0.8)} size={28} />
    </Drift>
  ),
  glymphatic_shrink: ({ t, d }) => (
    <Drift t={t} d={d}>
      <Title x={960} y={135} text="DEEP SLEEP GLYMPHATIC CLEARANCE" color={C.sky} k={pop(t, 0.1)} />
      <HBar x={260} y={300} w={1400} p={ramp(t, 0.35, 0.85) * 0.84} color={C.sky} label="Glial Cell Contraction" val="60% SPACE" />
      <HBar x={260} y={480} w={1400} p={ramp(t, 0.6, 0.85) * 0.14} color={C.coral} label="Clearance Rate Awake" val="MINIMAL" />
      <Tag x={960} y={850} text="Cells shrink 60% for CSF flush" bg={C.sky} k={pop(t, 0.85)} size={28} />
    </Drift>
  ),
  cortisol_blocks_flush: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M15_sleepless" t={t} x={310} y={690} size={700} at={0.1} />
      <Title x={1120} y={140} text="CORTISOL BLOCKS DEEP WASH" color={C.coral} k={pop(t, 0.1)} />
      <S>
        <Ico name="GuiltCloud" x={820} y={470} s={1.05} k={pop(t, 0.2)} t={t} />
        <HArrow x={1010} y={470} len={170} p={ramp(t, 0.45, 0.55)} color={C.coral} />
        <Ico name="GlymphWave" x={1380} y={470} s={1.05} k={pop(t, 0.55)} t={t} />
      </S>
      <Tag x={1120} y={840} text="Fragmented sleep leaves fog" bg={C.coral} k={pop(t, 0.8)} size={28} />
    </Drift>
  ),
  sonnentag_four_pillars: ({ t, d }) => (
    <Drift t={t} d={d}>
      <Tag x={960} y={125} text="SABINE SONNENTAG · 4 PILLARS" bg={C.teal} k={pop(t, 0.1)} size={28} />
      <S>
        <Ico name="VagalScale" x={440} y={440} s={0.95} k={pop(t, 0.2)} t={t} />
        <Ico name="TactileBowl" x={960} y={440} s={0.95} k={pop(t, 0.4)} t={t} />
        <Ico name="NsdrMask" x={1480} y={440} s={0.95} k={pop(t, 0.6000000000000001)} t={t} />
      </S>
      <Tag x={440} y={665} text="Detachment" bg={C.teal} k={pop(t, 0.3)} size={26} />
      <Tag x={960} y={665} text="Mastery Play" bg={C.amber} k={pop(t, 0.5)} size={26} />
      <Tag x={1480} y={665} text="True Relax" bg={C.sky} k={pop(t, 0.7)} size={26} />
      <Tag x={960} y={860} text="Science-backed recovery predictors" bg={C.amber} k={pop(t, 0.85)} size={28} />
    </Drift>
  ),
  detachment_key: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M07_eureka" t={t} x={320} y={690} size={700} at={0.1} />
      <GlassCard x={640} y={140} w={1120} h={320} k={pop(t, 0.2)} accent={C.teal}>
        <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 22, color: C.teal, letterSpacing: 2, marginBottom: 10 }}>PILLAR 1 · PSYCHOLOGICAL DETACHMENT</div>
        <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 42, color: C.text, marginBottom: 12 }}>Strongest Monday Energy Driver</div>
        <div style={{ fontFamily: FONT, fontSize: 28, color: C.dim, lineHeight: 1.4 }}>Shutting off work worry completely predicts next-day vitality better than hours off.</div>
      </GlassCard>
      <S><Ico name="SonnentagGrid" x={1200} y={660} s={0.95} k={pop(t, 0.45)} t={t} /></S>
      <Tag x={1200} y={875} text="Mental detachment wins Monday" bg={C.teal} k={pop(t, 0.75)} size={28} />
    </Drift>
  ),
  mastery_paradox: ({ t, d }) => (
    <Drift t={t} d={d}>
      <Tag x={960} y={115} text="PASSIVE TV VS HANDS-ON PLAY" bg={C.amber} k={pop(t, 0.1)} size={28} />
      <GlassCard x={160} y={230} w={740} h={440} k={pop(t, 0.25)} accent={C.coral}>
        <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 22, color: C.coral, letterSpacing: 2, marginBottom: 10 }}>PASSIVE STREAMING</div>
        <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 42, color: C.text, marginBottom: 14 }}>Low Recovery</div>
        <div style={{ fontFamily: FONT, fontSize: 28, color: C.dim, lineHeight: 1.45 }}>Feeds attention without agency.</div>
      </GlassCard>
      <GlassCard x={1020} y={230} w={740} h={440} k={pop(t, 0.45)} accent={C.teal}>
        <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 22, color: C.teal, letterSpacing: 2, marginBottom: 10 }}>MASTERY HOBBY</div>
        <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 42, color: C.text, marginBottom: 14 }}>High Recharge</div>
        <div style={{ fontFamily: FONT, fontSize: 28, color: C.dim, lineHeight: 1.45 }}>Cooking, craft, music build agency.</div>
      </GlassCard>
      <Tag x={960} y={840} text="Active play recharges faster" bg={C.teal} k={pop(t, 0.75)} size={28} />
    </Drift>
  ),
  why_active_heals: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M10_victorious" t={t} x={310} y={690} size={700} at={0.1} />
      <Title x={1120} y={140} text="AGENCY DISARMS FREEZE" color={C.teal} k={pop(t, 0.1)} />
      <S>
        <Ico name="TactileBowl" x={820} y={470} s={1.05} k={pop(t, 0.2)} t={t} />
        <HArrow x={1010} y={470} len={170} p={ramp(t, 0.45, 0.55)} color={C.teal} />
        <Ico name="VagalScale" x={1380} y={470} s={1.05} k={pop(t, 0.55)} t={t} />
      </S>
      <Tag x={1120} y={840} text="Control pulls mind out of fog" bg={C.teal} k={pop(t, 0.8)} size={28} />
    </Drift>
  ),
  hyperfocus_burn: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M15_sleepless" t={t} x={310} y={690} size={700} at={0.1} />
      <Title x={1120} y={140} text="ZERO MICRO-BREAK HANGOVER" color={C.coral} k={pop(t, 0.1)} />
      <S>
        <Ico name="SprintSpark" x={820} y={470} s={1.05} k={pop(t, 0.2)} t={t} />
        <HArrow x={1010} y={470} len={170} p={ramp(t, 0.45, 0.55)} color={C.coral} />
        <Ico name="Clock" x={1380} y={470} s={1.05} k={pop(t, 0.55)} t={t} />
      </S>
      <Tag x={1120} y={840} text="Depleted brain needs 24h recovery" bg={C.coral} k={pop(t, 0.8)} size={28} />
    </Drift>
  ),
  ultradian_burn: ({ t, d }) => (
    <Drift t={t} d={d}>
      <Title x={960} y={135} text="PAST 90-MIN ULTRADIAN PEAK" color={C.amber} k={pop(t, 0.1)} />
      <HBar x={260} y={300} w={1400} p={ramp(t, 0.35, 0.85) * 0.82} color={C.coral} label="Stress Hormone Spike" val="RISING" />
      <HBar x={260} y={480} w={1400} p={ramp(t, 0.6, 0.85) * 0.25} color={C.teal} label="Clean Synthesis Quality" val="DROPPING" />
      <Tag x={960} y={850} text="Honoring 90m prevents afternoon crash" bg={C.amber} k={pop(t, 0.85)} size={28} />
    </Drift>
  ),
  passive_guilt_loop: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M04_overthinking" t={t} x={310} y={690} size={700} at={0.1} />
      <Title x={1120} y={140} text="SPRINT ↔ FREEZE PING-PONG" color={C.coral} k={pop(t, 0.1)} />
      <S>
        <Ico name="GasBrake" x={820} y={470} s={1.05} k={pop(t, 0.2)} t={t} />
        <HArrow x={1010} y={470} len={170} p={ramp(t, 0.45, 0.55)} color={C.coral} />
        <Ico name="FreezeCube" x={1380} y={470} s={1.05} k={pop(t, 0.55)} t={t} />
      </S>
      <Tag x={1120} y={840} text="Missing true middle repair gear" bg={C.coral} k={pop(t, 0.8)} size={28} />
    </Drift>
  ),
  sleep_architecture: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M04_overthinking" t={t} x={320} y={690} size={700} at={0.1} />
      <GlassCard x={640} y={140} w={1120} h={320} k={pop(t, 0.2)} accent={C.coral}>
        <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 22, color: C.coral, letterSpacing: 2, marginBottom: 10 }}>FIRST 4 HOURS HOLD DEEP WAVE</div>
        <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 42, color: C.text, marginBottom: 12 }}>Midnight Screens Steal Wash</div>
        <div style={{ fontFamily: FONT, fontSize: 28, color: C.dim, lineHeight: 1.4 }}>Early slow-wave cycles perform heavy cleanup—late glare cuts straight through them.</div>
      </GlassCard>
      <S><Ico name="BlueGlare" x={1200} y={660} s={0.95} k={pop(t, 0.45)} t={t} /></S>
      <Tag x={1200} y={875} text="Protect first half of sleep" bg={C.coral} k={pop(t, 0.75)} size={28} />
    </Drift>
  ),
  open_loop_drain: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M15_sleepless" t={t} x={310} y={690} size={700} at={0.1} />
      <Title x={1120} y={140} text="50 UNPARKED TASKS AT BED" color={C.amber} k={pop(t, 0.1)} />
      <S>
        <Ico name="OpenBrowserTab" x={820} y={470} s={1.05} k={pop(t, 0.2)} t={t} />
        <HArrow x={1010} y={470} len={170} p={ramp(t, 0.45, 0.55)} color={C.coral} />
        <Ico name="BatteryTwelve" x={1380} y={470} s={1.05} k={pop(t, 0.55)} t={t} />
      </S>
      <Tag x={1120} y={840} text="Zeigarnik buzz fragments rest" bg={C.coral} k={pop(t, 0.8)} size={28} />
    </Drift>
  ),
  passive_vs_active: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M02_pointing" t={t} x={320} y={690} size={700} at={0.1} />
      <GlassCard x={640} y={140} w={1120} h={320} k={pop(t, 0.2)} accent={C.teal}>
        <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 22, color: C.teal, letterSpacing: 2, marginBottom: 10 }}>REAL WORLD OVER FEED SCROLL</div>
        <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 42, color: C.text, marginBottom: 12 }}>Motion + Texture Heal Fast</div>
        <div style={{ fontFamily: FONT, fontSize: 28, color: C.dim, lineHeight: 1.4 }}>Walking outdoors or sharing unhurried dinner resets tone better than endless clips.</div>
      </GlassCard>
      <S><Ico name="BriskWalk" x={1200} y={660} s={0.95} k={pop(t, 0.45)} t={t} /></S>
      <Tag x={1200} y={875} text="Real world heals nervous tone" bg={C.teal} k={pop(t, 0.75)} size={28} />
    </Drift>
  ),
  need_physical_offramp: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M07_eureka" t={t} x={320} y={690} size={700} at={0.1} />
      <GlassCard x={640} y={140} w={1120} h={320} k={pop(t, 0.2)} accent={C.teal}>
        <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 22, color: C.teal, letterSpacing: 2, marginBottom: 10 }}>SHIFT GEARS PHYSICALLY FIRST</div>
        <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 42, color: C.text, marginBottom: 12 }}>Body Signals End Threat</div>
        <div style={{ fontFamily: FONT, fontSize: 28, color: C.dim, lineHeight: 1.4 }}>Thinking 'just relax' cannot unlock Freeze; physiology shifts thoughts cleanly.</div>
      </GlassCard>
      <S><Ico name="VagalScale" x={1200} y={660} s={0.95} k={pop(t, 0.45)} t={t} /></S>
      <Tag x={1200} y={875} text="Body first · Mind follows" bg={C.teal} k={pop(t, 0.75)} size={28} />
    </Drift>
  ),
  rehook_what_works: ({ t, d }) => (
    <>
      <Hero n="H4_four_reset_gears" t={t} d={d} from={1.0} to={1.08} />
      <div style={{ position: "absolute", inset: 0, background: "rgba(15,23,42,0.22)" }} />
      <Drift t={t} d={d}>
        <Tag x={960} y={105} text="LATE RE-HOOK · 4 RESETS" bg={C.teal} k={pop(t, 0.15)} size={28} />
        <GlassCard x={110} y={200} w={690} h={340} k={pop(t, 0.3)} accent={C.teal}>
          <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 36, color: C.teal, marginBottom: 14 }}>RESTORE 100% BATTERY FAST</div>
          <div style={{ fontFamily: FONT, fontSize: 28, color: C.text, lineHeight: 1.4 }}>Swap passive screen numbness for four deliberate gears built around brain physiology.</div>
        </GlassCard>
        <Tag x={960} y={870} text="4 science-backed reset gears" bg={C.teal} k={pop(t, 0.55)} size={28} />
      </Drift>
    </>
  ),
  reset1_shake_walk: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M07_eureka" t={t} x={310} y={690} size={700} at={0.1} />
      <Title x={1120} y={140} text="GEAR 1 · 6-MIN WALK OFF-RAMP" color={C.teal} k={pop(t, 0.1)} />
      <S>
        <Ico name="BriskWalk" x={820} y={470} s={1.05} k={pop(t, 0.2)} t={t} />
        <HArrow x={1010} y={470} len={170} p={ramp(t, 0.45, 0.55)} color={C.teal} />
        <Ico name="GasBrake" x={1380} y={470} s={1.05} k={pop(t, 0.55)} t={t} />
      </S>
      <Tag x={1120} y={840} text="Burns residual sprint adrenaline" bg={C.teal} k={pop(t, 0.8)} size={28} />
    </Drift>
  ),
  complete_stress_cycle: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M01_explaining" t={t} x={320} y={690} size={700} at={0.1} />
      <GlassCard x={640} y={140} w={1120} h={320} k={pop(t, 0.2)} accent={C.teal}>
        <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 22, color: C.teal, letterSpacing: 2, marginBottom: 10 }}>EMILY NAGOSKI STRESS CYCLE</div>
        <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 42, color: C.text, marginBottom: 12 }}>Close Biological Loop</div>
        <div style={{ fontFamily: FONT, fontSize: 28, color: C.dim, lineHeight: 1.4 }}>Six minutes of brisk rhythm tells your brainstem the survival sprint has ended.</div>
      </GlassCard>
      <S><Ico name="BriskWalk" x={1200} y={660} s={0.95} k={pop(t, 0.45)} t={t} /></S>
      <Tag x={1200} y={875} text="Movement closes stress loop" bg={C.teal} k={pop(t, 0.75)} size={28} />
    </Drift>
  ),
  reset2_nsdr_15: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M13_relaxing" t={t} x={310} y={690} size={700} at={0.1} />
      <Title x={1120} y={140} text="GEAR 2 · 15-MIN NSDR" color={C.teal} k={pop(t, 0.1)} />
      <S>
        <Ico name="NsdrMask" x={820} y={470} s={1.05} k={pop(t, 0.2)} t={t} />
        <HArrow x={1010} y={470} len={170} p={ramp(t, 0.45, 0.55)} color={C.teal} />
        <Ico name="BatteryHundred" x={1380} y={470} s={1.05} k={pop(t, 0.55)} t={t} />
      </S>
      <Tag x={1120} y={840} text="Zero visual feed · Deep recharge" bg={C.teal} k={pop(t, 0.8)} size={28} />
    </Drift>
  ),
  copenhagen_dopamine: ({ t, d }) => (
    <Drift t={t} d={d}>
      <Title x={960} y={135} text="YOGA NIDRA / NSDR NEUROIMAGING" color={C.teal} k={pop(t, 0.1)} />
      <HBar x={260} y={300} w={1400} p={ramp(t, 0.35, 0.85) * 0.88} color={C.teal} label="Striatal Dopamine Reserve" val="+65%" />
      <HBar x={260} y={480} w={1400} p={ramp(t, 0.6, 0.85) * 0.3} color={C.coral} label="Exhausted Baseline Drift" val="LOW" />
      <Tag x={960} y={850} text="Kjaer et al.: +65% dopamine lift" bg={C.teal} k={pop(t, 0.85)} size={28} />
    </Drift>
  ),
  reset3_tactile_craft: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M10_victorious" t={t} x={310} y={690} size={700} at={0.1} />
      <Title x={1120} y={140} text="GEAR 3 · SCREEN-FREE PLAY" color={C.amber} k={pop(t, 0.1)} />
      <S>
        <Ico name="TactileBowl" x={820} y={470} s={1.05} k={pop(t, 0.2)} t={t} />
        <HArrow x={1010} y={470} len={170} p={ramp(t, 0.45, 0.55)} color={C.amber} />
        <Ico name="SonnentagGrid" x={1380} y={470} s={1.05} k={pop(t, 0.55)} t={t} />
      </S>
      <Tag x={1120} y={840} text="20m hands-on texture restores calm" bg={C.amber} k={pop(t, 0.8)} size={28} />
    </Drift>
  ),
  tactile_anchors_present: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M10_victorious" t={t} x={320} y={690} size={700} at={0.1} />
      <GlassCard x={640} y={140} w={1120} h={320} k={pop(t, 0.2)} accent={C.teal}>
        <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 22, color: C.teal, letterSpacing: 2, marginBottom: 10 }}>VENTRAL VAGAL TEXTURES</div>
        <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 42, color: C.text, marginBottom: 12 }}>Hands Anchor Calm Presence</div>
        <div style={{ fontFamily: FONT, fontSize: 28, color: C.dim, lineHeight: 1.4 }}>Real clay, wood, sports, or cooking anchor focus safely away from anxious feeds.</div>
      </GlassCard>
      <S><Ico name="TactileBowl" x={1200} y={660} s={0.95} k={pop(t, 0.45)} t={t} /></S>
      <Tag x={1200} y={875} text="Textures beat flat glass" bg={C.teal} k={pop(t, 0.75)} size={28} />
    </Drift>
  ),
  reset4_off_ramp: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M13_relaxing" t={t} x={310} y={690} size={700} at={0.1} />
      <Title x={1120} y={140} text="GEAR 4 · DIM LIGHTS 60M" color={C.sky} k={pop(t, 0.1)} />
      <S>
        <Ico name="DimLamp" x={820} y={470} s={1.05} k={pop(t, 0.2)} t={t} />
        <HArrow x={1010} y={470} len={170} p={ramp(t, 0.45, 0.55)} color={C.sky} />
        <Ico name="GlymphWave" x={1380} y={470} s={1.05} k={pop(t, 0.55)} t={t} />
      </S>
      <Tag x={1120} y={840} text="Opens deep Glymphatic wash window" bg={C.sky} k={pop(t, 0.8)} size={28} />
    </Drift>
  ),
  cold_water_breath: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M10_victorious" t={t} x={310} y={690} size={700} at={0.1} />
      <Title x={1120} y={140} text="3 SLOW PHYSIOLOGICAL SIGHS" color={C.sky} k={pop(t, 0.1)} />
      <S>
        <Ico name="ThreeSighs" x={820} y={470} s={1.05} k={pop(t, 0.2)} t={t} />
        <HArrow x={1010} y={470} len={170} p={ramp(t, 0.45, 0.55)} color={C.teal} />
        <Ico name="VagalScale" x={1380} y={470} s={1.05} k={pop(t, 0.55)} t={t} />
      </S>
      <Tag x={1120} y={840} text="Engages vagal heart-rate brake" bg={C.teal} k={pop(t, 0.8)} size={28} />
    </Drift>
  ),
  guilt_free_permission: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M10_victorious" t={t} x={310} y={690} size={700} at={0.1} />
      <Title x={1120} y={140} text="PLANNED REST HEALS 2X" color={C.teal} k={pop(t, 0.1)} />
      <S>
        <Ico name="Check" x={820} y={470} s={1.05} k={pop(t, 0.2)} t={t} />
        <HArrow x={1010} y={470} len={170} p={ramp(t, 0.45, 0.55)} color={C.teal} />
        <Ico name="BatteryHundred" x={1380} y={470} s={1.05} k={pop(t, 0.55)} t={t} />
      </S>
      <Tag x={1120} y={840} text="Guilt-free play doubles repair" bg={C.teal} k={pop(t, 0.8)} size={28} />
    </Drift>
  ),
  sunlight_morning_anchor: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M10_victorious" t={t} x={310} y={690} size={700} at={0.1} />
      <Title x={1120} y={140} text="8-MIN MORNING DAYLIGHT" color={C.amber} k={pop(t, 0.1)} />
      <S>
        <Ico name="SunlightOrb" x={820} y={470} s={1.05} k={pop(t, 0.2)} t={t} />
        <HArrow x={1010} y={470} len={170} p={ramp(t, 0.45, 0.55)} color={C.amber} />
        <Ico name="DimLamp" x={1380} y={470} s={1.05} k={pop(t, 0.55)} t={t} />
      </S>
      <Tag x={1120} y={840} text="Anchors evening melatonin 14h out" bg={C.amber} k={pop(t, 0.8)} size={28} />
    </Drift>
  ),
  device_parking_dock: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M07_eureka" t={t} x={310} y={690} size={700} at={0.1} />
      <Title x={1120} y={140} text="FRONT-DOOR PHONE DOCK" color={C.teal} k={pop(t, 0.1)} />
      <S>
        <Ico name="HallwayWallPhone" x={820} y={470} s={1.05} k={pop(t, 0.2)} t={t} />
        <HArrow x={1010} y={470} len={170} p={ramp(t, 0.45, 0.55)} color={C.teal} />
        <Ico name="Lock" x={1380} y={470} s={1.05} k={pop(t, 0.55)} t={t} />
      </S>
      <Tag x={1120} y={840} text="Physical boundary guards bedroom" bg={C.teal} k={pop(t, 0.8)} size={28} />
    </Drift>
  ),
  nature_twenty_min: ({ t, d }) => (
    <Drift t={t} d={d}>
      <Title x={960} y={135} text="20 MIN OUTDOOR TREE TEST" color={C.teal} k={pop(t, 0.1)} />
      <HBar x={260} y={300} w={1400} p={ramp(t, 0.35, 0.85) * 0.85} color={C.teal} label="Salivary Cortisol Drop" val="FAST" />
      <HBar x={260} y={480} w={1400} p={ramp(t, 0.6, 0.85) * 0.38} color={C.amber} label="Indoor Sitting Baseline" val="SLOWER" />
      <Tag x={960} y={850} text="Michigan: Trees drop cortisol faster" bg={C.teal} k={pop(t, 0.85)} size={28} />
    </Drift>
  ),
  sunday_evening_pad: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M10_victorious" t={t} x={320} y={690} size={700} at={0.1} />
      <GlassCard x={640} y={140} w={1120} h={320} k={pop(t, 0.2)} accent={C.amber}>
        <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 22, color: C.amber, letterSpacing: 2, marginBottom: 10 }}>SUNDAY 4-MIN MONDAY PARK</div>
        <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 42, color: C.text, marginBottom: 12 }}>Close Week Off-Duty</div>
        <div style={{ fontFamily: FONT, fontSize: 28, color: C.dim, lineHeight: 1.4 }}>Write Monday morning's first step by five PM Sunday so evening stays truly free.</div>
      </GlassCard>
      <S><Ico name="PaperDump" x={1200} y={660} s={0.95} k={pop(t, 0.45)} t={t} /></S>
      <Tag x={1200} y={875} text="Park Monday · Enjoy Sunday" bg={C.amber} k={pop(t, 0.75)} size={28} />
    </Drift>
  ),
  track_monday_energy: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M07_eureka" t={t} x={310} y={690} size={700} at={0.1} />
      <Title x={1120} y={140} text="TRACK MONDAY AT 9:00 AM" color={C.teal} k={pop(t, 0.1)} />
      <S>
        <Ico name="BatteryHundred" x={820} y={470} s={1.05} k={pop(t, 0.2)} t={t} />
        <HArrow x={1010} y={470} len={170} p={ramp(t, 0.45, 0.55)} color={C.teal} />
        <Ico name="Clock" x={1380} y={470} s={1.05} k={pop(t, 0.55)} t={t} />
      </S>
      <Tag x={1120} y={840} text="Test 4 gears this weekend" bg={C.teal} k={pop(t, 0.8)} size={28} />
    </Drift>
  ),
  full_battery_morning: ({ t, d }) => (
    <>
      <Hero n="H5_recharged_morning" t={t} d={d} from={1.0} to={1.08} />
      <div style={{ position: "absolute", inset: 0, background: "rgba(15,23,42,0.22)" }} />
      <Drift t={t} d={d}>
        <Tag x={960} y={105} text="TRUE RECOVERY UNLOCKED" bg={C.teal} k={pop(t, 0.15)} size={28} />
        <GlassCard x={110} y={200} w={690} h={340} k={pop(t, 0.3)} accent={C.teal}>
          <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 36, color: C.teal, marginBottom: 14 }}>100% CLARITY BACK ONLINE</div>
          <div style={{ fontFamily: FONT, fontSize: 28, color: C.text, lineHeight: 1.4 }}>Sleeping cleanly and restoring dopamine leaves weekdays light and crisp without burnout.</div>
        </GlassCard>
        <Tag x={960} y={870} text="Monday focus restored cleanly" bg={C.teal} k={pop(t, 0.55)} size={28} />
      </Drift>
    </>
  ),
  energy_return_clear: ({ t, d }) => (
    <Drift t={t} d={d}>
      <Title x={960} y={135} text="BEFORE VS AFTER 4 GEARS" color={C.teal} k={pop(t, 0.1)} />
      <HBar x={260} y={300} w={1400} p={ramp(t, 0.35, 0.85) * 0.94} color={C.teal} label="Monday Morning Focus Clarity" val="94%" />
      <HBar x={260} y={480} w={1400} p={ramp(t, 0.6, 0.85) * 0.1} color={C.coral} label="Functional Freeze Fog" val="GONE" />
      <Tag x={960} y={850} text="No extra caffeine crutches needed" bg={C.teal} k={pop(t, 0.85)} size={28} />
    </Drift>
  ),
  energy_back_still_stuck: ({ t, d }) => (
    <>
      <Hero n="H6_cracked_trophy_ep14" t={t} d={d} from={1.0} to={1.08} />
      <div style={{ position: "absolute", inset: 0, background: "rgba(15,23,42,0.22)" }} />
      <Drift t={t} d={d}>
        <Tag x={960} y={105} text="WAIT · RESTED YET FROZEN?" bg={C.coral} k={pop(t, 0.15)} size={28} />
        <GlassCard x={110} y={200} w={690} h={340} k={pop(t, 0.3)} accent={C.coral}>
          <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 36, color: C.coral, marginBottom: 14 }}>WHY FORMER TOP KIDS FREEZE</div>
          <div style={{ fontFamily: FONT, fontSize: 28, color: C.text, lineHeight: 1.4 }}>If battery sits at 100%, why do smart adults still freeze over blank creative pages?</div>
        </GlassCard>
        <Tag x={960} y={870} text="Identity trap freezes bright minds" bg={C.coral} k={pop(t, 0.55)} size={28} />
      </Drift>
    </>
  ),
  gifted_kid_puzzle: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M04_overthinking" t={t} x={310} y={690} size={700} at={0.1} />
      <Title x={1120} y={140} text="EASY CHILDHOOD · FROZEN 20s" color={C.coral} k={pop(t, 0.1)} />
      <S>
        <Ico name="CrackedTrophy" x={820} y={470} s={1.05} k={pop(t, 0.2)} t={t} />
        <HArrow x={1010} y={470} len={170} p={ramp(t, 0.45, 0.55)} color={C.coral} />
        <Ico name="BlankPageLock" x={1380} y={470} s={1.05} k={pop(t, 0.55)} t={t} />
      </S>
      <Tag x={1120} y={840} text="Smart label turned effort into dread" bg={C.coral} k={pop(t, 0.8)} size={28} />
    </Drift>
  ),
  anhedonia_teaser: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M15_sleepless" t={t} x={310} y={690} size={700} at={0.1} />
      <Title x={1120} y={140} text="WHY FUN HOBBIES FEEL FLAT" color={C.amber} k={pop(t, 0.1)} />
      <S>
        <Ico name="SparkBulb" x={820} y={470} s={1.05} k={pop(t, 0.2)} t={t} />
        <HArrow x={1010} y={470} len={170} p={ramp(t, 0.45, 0.55)} color={C.coral} />
        <Ico name="FlatDopamine" x={1380} y={470} s={1.05} k={pop(t, 0.55)} t={t} />
      </S>
      <Tag x={1120} y={840} text="Perfectionism mutes prediction reward" bg={C.coral} k={pop(t, 0.8)} size={28} />
    </Drift>
  ),
  bridge_ep14: ({ t, d }) => (
    <>
      <Hero n="H6_cracked_trophy_ep14" t={t} d={d} from={1.0} to={1.08} />
      <div style={{ position: "absolute", inset: 0, background: "rgba(15,23,42,0.22)" }} />
      <Drift t={t} d={d}>
        <Tag x={960} y={105} text="NEXT · EPISODE 14" bg={C.amber} k={pop(t, 0.15)} size={28} />
        <GlassCard x={110} y={200} w={690} h={340} k={pop(t, 0.3)} accent={C.amber}>
          <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 36, color: C.amber, marginBottom: 14 }}>THE 'SMART-KID' FREEZE GLITCH</div>
          <div style={{ fontFamily: FONT, fontSize: 28, color: C.text, lineHeight: 1.4 }}>Why early intelligence praise causes adult paralysis &amp; flatness—and 4 unfreeze habits.</div>
        </GlassCard>
        <Tag x={960} y={870} text="Watch EP14 next →" bg={C.amber} k={pop(t, 0.55)} size={28} />
      </Drift>
    </>
  ),
};
