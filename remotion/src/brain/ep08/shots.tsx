// Auto-generated Episode EP08 shots (55 shots) — continuous flow [TASTE-38], Gemini assets [TASTE-35].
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
  hook_two_am: ({ t, d }) => (
    <>
      <Hero n="H1_two_am_tabs" t={t} d={d} from={1.0} to={1.08} />
      <div style={{ position: "absolute", inset: 0, background: "rgba(15,23,42,0.22)" }} />
      <Drift t={t} d={d}>
        <Tag x={960} y={105} text="2:07 AM · RACING MIND" bg={C.coral} k={pop(t, 0.15)} size={28} />
        <GlassCard x={110} y={200} w={690} h={340} k={pop(t, 0.3)} accent={C.coral}>
          <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 36, color: C.coral, marginBottom: 14 }}>EXHAUSTED YET WIDE AWAKE</div>
          <div style={{ fontFamily: FONT, fontSize: 28, color: C.text, lineHeight: 1.4 }}>Your body is drained, lights are off—yet your brain replays a 4-second Tuesday exchange.</div>
        </GlassCard>
        <Tag x={960} y={870} text="47 open tabs above pillow" bg={C.coral} k={pop(t, 0.55)} size={28} />
      </Drift>
    </>
  ),
  hook_open_tabs: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M15_sleepless" t={t} x={270} y={690} size={680} at={0.15} />
      <Title x={960} y={135} text="WHAT STICKS AT 2 AM" color={C.coral} k={pop(t, 0.1)} />
      <HBar x={540} y={300} w={1160} p={ramp(t, 0.35, 0.85) * 0.15} color={C.teal} label="10 Completed Wins Today" val="IGNORED" />
      <HBar x={540} y={480} w={1160} p={ramp(t, 0.6, 0.85) * 0.92} color={C.coral} label="1 Unfinished Email Loop" val="SCREAMING" />
      <Tag x={960} y={850} text="Unfinished loops drown out wins" bg={C.coral} k={pop(t, 0.85)} size={28} />
    </Drift>
  ),
  hook_not_insomnia: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M02_pointing" t={t} x={320} y={690} size={700} at={0.1} />
      <GlassCard x={640} y={140} w={1120} h={320} k={pop(t, 0.2)} accent={C.amber}>
        <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 22, color: C.amber, letterSpacing: 2, marginBottom: 10 }}>BACKGROUND ALERT GLITCH</div>
        <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 42, color: C.text, marginBottom: 12 }}>The Zeigarnik Effect</div>
        <div style={{ fontFamily: FONT, fontSize: 28, color: C.dim, lineHeight: 1.4 }}>Working memory keeps an active tension ping running on every unclosed thread.</div>
      </GlassCard>
      <S><Ico name="TensionBell" x={1200} y={660} s={0.95} k={pop(t, 0.45)} t={t} /></S>
      <Tag x={1200} y={875} text="Open loops keep pinging" bg={C.amber} k={pop(t, 0.75)} size={28} />
    </Drift>
  ),
  hook_promise: ({ t, d }) => (
    <Drift t={t} d={d}>
      <Tag x={960} y={125} text="EPISODE 08 · ZEIGARNIK + FSU" bg={C.teal} k={pop(t, 0.1)} size={28} />
      <S>
        <Ico name="UnpaidTicket" x={440} y={440} s={0.95} k={pop(t, 0.2)} t={t} />
        <Ico name="PlanCheckbox" x={960} y={440} s={0.95} k={pop(t, 0.4)} t={t} />
        <Ico name="BreathLungs" x={1480} y={440} s={0.95} k={pop(t, 0.6000000000000001)} t={t} />
      </S>
      <Tag x={440} y={665} text="2× Open Recall" bg={C.amber} k={pop(t, 0.3)} size={26} />
      <Tag x={960} y={665} text="FSU Off-Switch" bg={C.teal} k={pop(t, 0.5)} size={26} />
      <Tag x={1480} y={665} text="4-Step Closer" bg={C.sky} k={pop(t, 0.7)} size={26} />
      <Tag x={960} y={860} text="Silence 2 AM mental chatter" bg={C.amber} k={pop(t, 0.85)} size={28} />
    </Drift>
  ),
  hook_cost_sleep: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M15_sleepless" t={t} x={310} y={690} size={700} at={0.1} />
      <Title x={1120} y={140} text="SLEEP REPAIR STOLEN" color={C.coral} k={pop(t, 0.1)} />
      <S>
        <Ico name="DmnNetwork" x={820} y={470} s={1.05} k={pop(t, 0.2)} t={t} />
        <HArrow x={1010} y={470} len={170} p={ramp(t, 0.45, 0.55)} color={C.coral} />
        <Ico name="BatteryLow" x={1380} y={470} s={1.05} k={pop(t, 0.55)} t={t} />
      </S>
      <Tag x={1120} y={840} text="Open loops block deep myelin sleep" bg={C.coral} k={pop(t, 0.8)} size={28} />
    </Drift>
  ),
  hook_phantom_buzz: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M04_overthinking" t={t} x={320} y={690} size={700} at={0.1} />
      <GlassCard x={640} y={140} w={1120} h={320} k={pop(t, 0.2)} accent={C.coral}>
        <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 22, color: C.coral, letterSpacing: 2, marginBottom: 10 }}>PHANTOM MENTAL BUZZ</div>
        <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 42, color: C.text, marginBottom: 12 }}>Laptop Off · Ping Still On</div>
        <div style={{ fontFamily: FONT, fontSize: 28, color: C.dim, lineHeight: 1.4 }}>Even after shutting down every device, your forehead buzzes with incomplete alerts.</div>
      </GlassCard>
      <S><Ico name="TensionBell" x={1200} y={660} s={0.95} k={pop(t, 0.45)} t={t} /></S>
      <Tag x={1200} y={875} text="Phantom buzz after shutdown" bg={C.coral} k={pop(t, 0.75)} size={28} />
    </Drift>
  ),
  hook_sleep_stealer: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M15_sleepless" t={t} x={310} y={690} size={700} at={0.1} />
      <Title x={1120} y={140} text="90-MINUTE MIDNIGHT LOOP" color={C.amber} k={pop(t, 0.1)} />
      <S>
        <Ico name="MidnightFeed" x={820} y={470} s={1.05} k={pop(t, 0.2)} t={t} />
        <HArrow x={1010} y={470} len={170} p={ramp(t, 0.45, 0.55)} color={C.coral} />
        <Ico name="OpenBrowserTab" x={1380} y={470} s={1.05} k={pop(t, 0.55)} t={t} />
      </S>
      <Tag x={1120} y={840} text="Negotiating tomorrow at 2 AM" bg={C.coral} k={pop(t, 0.8)} size={28} />
    </Drift>
  ),
  hook_roadmap: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M07_eureka" t={t} x={320} y={690} size={700} at={0.1} />
      <GlassCard x={640} y={140} w={1120} h={320} k={pop(t, 0.2)} accent={C.teal}>
        <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 22, color: C.teal, letterSpacing: 2, marginBottom: 10 }}>VIENNA TO FLORIDA STATE</div>
        <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 42, color: C.text, marginBottom: 12 }}>Why Loops Ping 2× Louder</div>
        <div style={{ fontFamily: FONT, fontSize: 28, color: C.dim, lineHeight: 1.4 }}>Let's look at the 1927 cafe observation that exposed this memory quirk—and its off-switch.</div>
      </GlassCard>
      <S><Ico name="UnpaidTicket" x={1200} y={660} s={0.95} k={pop(t, 0.45)} t={t} /></S>
      <Tag x={1200} y={875} text="1927 discovery + off-switch" bg={C.teal} k={pop(t, 0.75)} size={28} />
    </Drift>
  ),
  zeigarnik_1927: ({ t, d }) => (
    <>
      <Hero n="H2_vienna_waiter" t={t} d={d} from={1.0} to={1.08} />
      <div style={{ position: "absolute", inset: 0, background: "rgba(15,23,42,0.22)" }} />
      <Drift t={t} d={d}>
        <Tag x={960} y={105} text="BLUMA ZEIGARNIK · VIENNA (1927)" bg={C.amber} k={pop(t, 0.15)} size={28} />
        <GlassCard x={110} y={200} w={690} h={340} k={pop(t, 0.3)} accent={C.amber}>
          <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 36, color: C.amber, marginBottom: 14 }}>THE CAFE WAITER DISCOVERY</div>
          <div style={{ fontFamily: FONT, fontSize: 28, color: C.text, lineHeight: 1.4 }}>Waiters remembered complex unpaid orders down to tiny sides—until the check was paid.</div>
        </GlassCard>
        <Tag x={960} y={870} text="1927 Vienna Cafe observation" bg={C.amber} k={pop(t, 0.55)} size={28} />
      </Drift>
    </>
  ),
  waiter_memory: ({ t, d }) => (
    <Drift t={t} d={d}>
      <Tag x={960} y={115} text="WAITER MEMORY TEST" bg={C.amber} k={pop(t, 0.1)} size={28} />
      <GlassCard x={160} y={230} w={740} h={440} k={pop(t, 0.25)} accent={C.amber}>
        <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 22, color: C.amber, letterSpacing: 2, marginBottom: 10 }}>UNPAID TABLE</div>
        <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 42, color: C.text, marginBottom: 14 }}>Crystal Recall</div>
        <div style={{ fontFamily: FONT, fontSize: 28, color: C.dim, lineHeight: 1.45 }}>Every order held active in working memory.</div>
      </GlassCard>
      <GlassCard x={1020} y={230} w={740} h={440} k={pop(t, 0.45)} accent={C.teal}>
        <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 22, color: C.teal, letterSpacing: 2, marginBottom: 10 }}>BILL PAID</div>
        <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 42, color: C.text, marginBottom: 14 }}>Instantly Erased</div>
        <div style={{ fontFamily: FONT, fontSize: 28, color: C.dim, lineHeight: 1.45 }}>Closure turns off the memory thread.</div>
      </GlassCard>
      <Tag x={960} y={840} text="Payment = Mental closure" bg={C.teal} k={pop(t, 0.75)} size={28} />
    </Drift>
  ),
  lab_2x_recall: ({ t, d }) => (
    <Drift t={t} d={d}>
      <Title x={960} y={135} text="ZEIGARNIK LAB EXPERIMENT" color={C.amber} k={pop(t, 0.1)} />
      <HBar x={260} y={300} w={1400} p={ramp(t, 0.35, 0.85) * 0.45} color={C.teal} label="Completed Puzzles Recalled" val="1×" />
      <HBar x={260} y={480} w={1400} p={ramp(t, 0.6, 0.85) * 0.88} color={C.coral} label="Interrupted Puzzles Recalled" val="~2×" />
      <Tag x={960} y={850} text="Unfinished tasks ping ~2× louder" bg={C.amber} k={pop(t, 0.85)} size={28} />
    </Drift>
  ),
  tension_ping: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M02_pointing" t={t} x={310} y={690} size={700} at={0.1} />
      <Title x={1120} y={140} text="ACTIVE TENSION PING" color={C.coral} k={pop(t, 0.1)} />
      <S>
        <Ico name="UnpaidTicket" x={820} y={470} s={1.05} k={pop(t, 0.2)} t={t} />
        <HArrow x={1010} y={470} len={170} p={ramp(t, 0.45, 0.55)} color={C.coral} />
        <Ico name="TensionBell" x={1380} y={470} s={1.05} k={pop(t, 0.55)} t={t} />
      </S>
      <Tag x={1120} y={840} text="Start a goal → Open alert thread" bg={C.coral} k={pop(t, 0.8)} size={28} />
    </Drift>
  ),
  ram_leak_modern: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M04_overthinking" t={t} x={320} y={690} size={700} at={0.1} />
      <GlassCard x={640} y={140} w={1120} h={320} k={pop(t, 0.2)} accent={C.coral}>
        <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 22, color: C.coral, letterSpacing: 2, marginBottom: 10 }}>MODERN RAM LEAK</div>
        <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 42, color: C.text, marginBottom: 12 }}>3 Chores vs 47 Digital Tabs</div>
        <div style={{ fontFamily: FONT, fontSize: 28, color: C.dim, lineHeight: 1.4 }}>Notifications, vague goals, and half-written drafts leave dozens of threads pinging.</div>
      </GlassCard>
      <S><Ico name="MidnightFeed" x={1200} y={660} s={0.95} k={pop(t, 0.45)} t={t} /></S>
      <Tag x={1200} y={875} text="47 open loops drain RAM" bg={C.coral} k={pop(t, 0.75)} size={28} />
    </Drift>
  ),
  dmn_midnight: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M15_sleepless" t={t} x={310} y={690} size={700} at={0.1} />
      <Title x={1120} y={140} text="DEFAULT MODE NETWORK AT NIGHT" color={C.amber} k={pop(t, 0.1)} />
      <S>
        <Ico name="DmnNetwork" x={820} y={470} s={1.05} k={pop(t, 0.2)} t={t} />
        <HArrow x={1010} y={470} len={170} p={ramp(t, 0.45, 0.55)} color={C.coral} />
        <Ico name="TensionBell" x={1380} y={470} s={1.05} k={pop(t, 0.55)} t={t} />
      </S>
      <Tag x={1120} y={840} text="Quiet dark room hands mic to DMN" bg={C.coral} k={pop(t, 0.8)} size={28} />
    </Drift>
  ),
  amygdala_urgent: ({ t, d }) => (
    <Drift t={t} d={d}>
      <Tag x={960} y={115} text="SURVIVAL BLINDNESS" bg={C.amber} k={pop(t, 0.1)} size={28} />
      <GlassCard x={160} y={230} w={740} h={440} k={pop(t, 0.25)} accent={C.coral}>
        <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 22, color: C.coral, letterSpacing: 2, marginBottom: 10 }}>UNPAID TAX FORM</div>
        <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 42, color: C.text, marginBottom: 14 }}>Tag: URGENT</div>
        <div style={{ fontFamily: FONT, fontSize: 28, color: C.dim, lineHeight: 1.45 }}>No closure = Amygdala stays alert.</div>
      </GlassCard>
      <GlassCard x={1020} y={230} w={740} h={440} k={pop(t, 0.45)} accent={C.amber}>
        <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 22, color: C.amber, letterSpacing: 2, marginBottom: 10 }}>REAL THREAT</div>
        <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 42, color: C.text, marginBottom: 14 }}>Tag: URGENT</div>
        <div style={{ fontFamily: FONT, fontSize: 28, color: C.dim, lineHeight: 1.45 }}>Brain cannot separate both at 2 AM.</div>
      </GlassCard>
      <Tag x={960} y={840} text="All open loops feel urgent" bg={C.amber} k={pop(t, 0.75)} size={28} />
    </Drift>
  ),
  no_closure_loop: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M06_distracted" t={t} x={310} y={690} size={700} at={0.1} />
      <Title x={1120} y={140} text="BEDTIME SCROLL TRAP" color={C.coral} k={pop(t, 0.1)} />
      <S>
        <Ico name="Phone" x={820} y={470} s={1.05} k={pop(t, 0.2)} t={t} />
        <HArrow x={1010} y={470} len={170} p={ramp(t, 0.45, 0.55)} color={C.coral} />
        <Ico name="MidnightFeed" x={1380} y={470} s={1.05} k={pop(t, 0.55)} t={t} />
      </S>
      <Tag x={1120} y={840} text="Scrolling spawns 20 fresh tabs" bg={C.coral} k={pop(t, 0.8)} size={28} />
    </Drift>
  ),
  kurt_lewin_tension: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M01_explaining" t={t} x={320} y={690} size={700} at={0.1} />
      <GlassCard x={640} y={140} w={1120} h={320} k={pop(t, 0.2)} accent={C.amber}>
        <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 22, color: C.amber, letterSpacing: 2, marginBottom: 10 }}>KURT LEWIN · FIELD THEORY</div>
        <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 42, color: C.text, marginBottom: 12 }}>Quasi-Need Pressure</div>
        <div style={{ fontFamily: FONT, fontSize: 28, color: C.dim, lineHeight: 1.4 }}>Beginning any task builds psychic tension that only discharges when closure lands.</div>
      </GlassCard>
      <S><Ico name="UnpaidTicket" x={1200} y={660} s={0.95} k={pop(t, 0.45)} t={t} /></S>
      <Tag x={1200} y={875} text="Tension stays until closed" bg={C.amber} k={pop(t, 0.75)} size={28} />
    </Drift>
  ),
  good_for_cliffhangers: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M02_pointing" t={t} x={310} y={690} size={700} at={0.1} />
      <Title x={1120} y={140} text="TV CLIFFHANGER TRICK" color={C.amber} k={pop(t, 0.1)} />
      <S>
        <Ico name="OpenBrowserTab" x={820} y={470} s={1.05} k={pop(t, 0.2)} t={t} />
        <HArrow x={1010} y={470} len={170} p={ramp(t, 0.45, 0.55)} color={C.amber} />
        <Ico name="DmnNetwork" x={1380} y={470} s={1.05} k={pop(t, 0.55)} t={t} />
      </S>
      <Tag x={1120} y={840} text="Unresolved scenes hook memory 7d" bg={C.amber} k={pop(t, 0.8)} size={28} />
    </Drift>
  ),
  bad_for_2am_brains: ({ t, d }) => (
    <Drift t={t} d={d}>
      <Title x={960} y={135} text="47 MICRO-CLIFFHANGERS" color={C.coral} k={pop(t, 0.1)} />
      <HBar x={260} y={300} w={1400} p={ramp(t, 0.35, 0.85) * 0.18} color={C.teal} label="Calm Sleep Bandwidth" val="CRUSHED" />
      <HBar x={260} y={480} w={1400} p={ramp(t, 0.6, 0.85) * 0.9} color={C.coral} label="Intrusive 2 AM Pings" val="MAXED" />
      <Tag x={960} y={850} text="Cliffhangers ruin quiet sleep" bg={C.coral} k={pop(t, 0.85)} size={28} />
    </Drift>
  ),
  stroop_interference: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M04_overthinking" t={t} x={320} y={690} size={700} at={0.1} />
      <GlassCard x={640} y={140} w={1120} h={320} k={pop(t, 0.2)} accent={C.coral}>
        <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 22, color: C.coral, letterSpacing: 2, marginBottom: 10 }}>COGNITIVE INTERFERENCE</div>
        <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 42, color: C.text, marginBottom: 12 }}>Steals Daytime Focus Too</div>
        <div style={{ fontFamily: FONT, fontSize: 28, color: C.dim, lineHeight: 1.4 }}>Unclosed loops hijack working-memory slots even during normal reading.</div>
      </GlassCard>
      <S><Ico name="VagueCloud" x={1200} y={660} s={0.95} k={pop(t, 0.45)} t={t} /></S>
      <Tag x={1200} y={875} text="Active loops steal IQ slots" bg={C.coral} k={pop(t, 0.75)} size={28} />
    </Drift>
  ),
  rehook_cant_finish: ({ t, d }) => (
    <>
      <Hero n="H3_baumeister_plan" t={t} d={d} from={1.0} to={1.08} />
      <div style={{ position: "absolute", inset: 0, background: "rgba(15,23,42,0.22)" }} />
      <Drift t={t} d={d}>
        <Tag x={960} y={105} text="RE-HOOK · THE LOOPHOLE" bg={C.teal} k={pop(t, 0.15)} size={28} />
        <GlassCard x={110} y={200} w={690} h={340} k={pop(t, 0.3)} accent={C.teal}>
          <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 36, color: C.teal, marginBottom: 14 }}>WHAT IF IT CAN'T BE FINISHED?</div>
          <div style={{ fontFamily: FONT, fontSize: 28, color: C.text, lineHeight: 1.4 }}>Big projects and messy problems cannot be finished at 11 PM—so how do you turn off the alarm?</div>
        </GlassCard>
        <Tag x={960} y={870} text="Completion is NOT required" bg={C.teal} k={pop(t, 0.55)} size={28} />
      </Drift>
    </>
  ),
  baumeister_2011: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M07_eureka" t={t} x={320} y={690} size={700} at={0.1} />
      <GlassCard x={640} y={140} w={1120} h={320} k={pop(t, 0.2)} accent={C.teal}>
        <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 22, color: C.teal, letterSpacing: 2, marginBottom: 10 }}>BAUMEISTER & MASICAMPO · FSU (2011)</div>
        <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 42, color: C.text, marginBottom: 12 }}>The Plan Loophole</div>
        <div style={{ fontFamily: FONT, fontSize: 28, color: C.dim, lineHeight: 1.4 }}>Florida State researchers interrupted participants—then let one group write a specific plan.</div>
      </GlassCard>
      <S><Ico name="PlanCheckbox" x={1200} y={660} s={0.95} k={pop(t, 0.45)} t={t} /></S>
      <Tag x={1200} y={875} text="2011 FSU breakthrough" bg={C.teal} k={pop(t, 0.75)} size={28} />
    </Drift>
  ),
  plan_shuts_off: ({ t, d }) => (
    <Drift t={t} d={d}>
      <Title x={960} y={135} text="POST-INTERRUPTION NOISE" color={C.teal} k={pop(t, 0.1)} />
      <HBar x={260} y={300} w={1400} p={ramp(t, 0.35, 0.85) * 0.86} color={C.coral} label="No Plan Written" val="HIGH NOISE" />
      <HBar x={260} y={480} w={1400} p={ramp(t, 0.6, 0.85) * 0.16} color={C.teal} label="Wrote Specific Where & When" val="SILENCED" />
      <Tag x={960} y={850} text="Specific plan shut the alarm off" bg={C.teal} k={pop(t, 0.85)} size={28} />
    </Drift>
  ),
  unconscious_trusts: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M10_victorious" t={t} x={310} y={690} size={700} at={0.1} />
      <Title x={1120} y={140} text="EXTERNAL TRUST SIGNAL" color={C.teal} k={pop(t, 0.1)} />
      <S>
        <Ico name="PaperDump" x={820} y={470} s={1.05} k={pop(t, 0.2)} t={t} />
        <HArrow x={1010} y={470} len={170} p={ramp(t, 0.45, 0.55)} color={C.teal} />
        <Ico name="PlanCheckbox" x={1380} y={470} s={1.05} k={pop(t, 0.55)} t={t} />
      </S>
      <Tag x={1120} y={840} text="Concrete plan convinces unconscious" bg={C.teal} k={pop(t, 0.8)} size={28} />
    </Drift>
  ),
  vague_vs_specific: ({ t, d }) => (
    <Drift t={t} d={d}>
      <Tag x={960} y={115} text="WHY ORDINARY LISTS FAIL" bg={C.amber} k={pop(t, 0.1)} size={28} />
      <GlassCard x={160} y={230} w={740} h={440} k={pop(t, 0.25)} accent={C.coral}>
        <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 22, color: C.coral, letterSpacing: 2, marginBottom: 10 }}>VAGUE NOTE</div>
        <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 42, color: C.text, marginBottom: 14 }}>'Deal with client'</div>
        <div style={{ fontFamily: FONT, fontSize: 28, color: C.dim, lineHeight: 1.45 }}>No cue or hour → Alarm keeps pinging.</div>
      </GlassCard>
      <GlassCard x={1020} y={230} w={740} h={440} k={pop(t, 0.45)} accent={C.teal}>
        <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 22, color: C.teal, letterSpacing: 2, marginBottom: 10 }}>SPECIFIC PLAN</div>
        <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 42, color: C.text, marginBottom: 14 }}>'Tue 9 AM: 3-line draft'</div>
        <div style={{ fontFamily: FONT, fontSize: 28, color: C.dim, lineHeight: 1.45 }}>Basal Ganglia locks cue → Alarm off.</div>
      </GlassCard>
      <Tag x={960} y={840} text="Specificity is the off-switch" bg={C.teal} k={pop(t, 0.75)} size={28} />
    </Drift>
  ),
  baylor_sleep_recall: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M10_victorious" t={t} x={310} y={690} size={700} at={0.1} />
      <Title x={1120} y={140} text="BAYLOR SLEEP LAB LINK" color={C.teal} k={pop(t, 0.1)} />
      <S>
        <Ico name="PlanCheckbox" x={820} y={470} s={1.05} k={pop(t, 0.2)} t={t} />
        <HArrow x={1010} y={470} len={170} p={ramp(t, 0.45, 0.55)} color={C.teal} />
        <Ico name="ClosedTabs" x={1380} y={470} s={1.05} k={pop(t, 0.55)} t={t} />
      </S>
      <Tag x={1120} y={840} text="Specific tomorrow list speeds sleep" bg={C.teal} k={pop(t, 0.8)} size={28} />
    </Drift>
  ),
  chatter_kross: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M04_overthinking" t={t} x={320} y={690} size={700} at={0.1} />
      <GlassCard x={640} y={140} w={1120} h={320} k={pop(t, 0.2)} accent={C.coral}>
        <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 22, color: C.coral, letterSpacing: 2, marginBottom: 10 }}>ETHAN KROSS · MICHIGAN</div>
        <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 42, color: C.text, marginBottom: 12 }}>Verbal Mental Chatter</div>
        <div style={{ fontFamily: FONT, fontSize: 28, color: C.dim, lineHeight: 1.4 }}>Emotional replays aren't tasks—they are threat loops spinning without a target.</div>
      </GlassCard>
      <S><Ico name="ChatterWave" x={1200} y={660} s={0.95} k={pop(t, 0.45)} t={t} /></S>
      <Tag x={1200} y={875} text="Emotional chatter ≠ Planning" bg={C.coral} k={pop(t, 0.75)} size={28} />
    </Drift>
  ),
  rumination_cost: ({ t, d }) => (
    <Drift t={t} d={d}>
      <Title x={960} y={135} text="RUMINATION VS CLARITY" color={C.coral} k={pop(t, 0.1)} />
      <HBar x={260} y={300} w={1400} p={ramp(t, 0.35, 0.85) * 0.84} color={C.coral} label="Evening Cortisol" val="SPIKED" />
      <HBar x={260} y={480} w={1400} p={ramp(t, 0.6, 0.85) * 0.24} color={C.teal} label="Executive Clarity" val="DROPPED" />
      <Tag x={960} y={850} text="Spinning hurts mood & clarity" bg={C.coral} k={pop(t, 0.85)} size={28} />
    </Drift>
  ),
  baumeister_stroop_drop: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M10_victorious" t={t} x={310} y={690} size={700} at={0.1} />
      <Title x={1120} y={140} text="STROOP SCORE RECOVERY" color={C.teal} k={pop(t, 0.1)} />
      <S>
        <Ico name="PlanCheckbox" x={820} y={470} s={1.05} k={pop(t, 0.2)} t={t} />
        <HArrow x={1010} y={470} len={170} p={ramp(t, 0.45, 0.55)} color={C.teal} />
        <Ico name="Check" x={1380} y={470} s={1.05} k={pop(t, 0.55)} t={t} />
      </S>
      <Tag x={1120} y={840} text="Plan restored baseline working memory" bg={C.teal} k={pop(t, 0.8)} size={28} />
    </Drift>
  ),
  external_hard_drive: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M02_pointing" t={t} x={320} y={690} size={700} at={0.1} />
      <GlassCard x={640} y={140} w={1120} h={320} k={pop(t, 0.2)} accent={C.teal}>
        <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 22, color: C.teal, letterSpacing: 2, marginBottom: 10 }}>BRAIN'S ONLY DEMAND</div>
        <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 42, color: C.text, marginBottom: 12 }}>Trusted External Hard Drive</div>
        <div style={{ fontFamily: FONT, fontSize: 28, color: C.dim, lineHeight: 1.4 }}>Your mind doesn't need the job finished tonight—just parked in a reliable system.</div>
      </GlassCard>
      <S><Ico name="PaperDump" x={1200} y={660} s={0.95} k={pop(t, 0.45)} t={t} /></S>
      <Tag x={1200} y={875} text="External proof = Peace" bg={C.teal} k={pop(t, 0.75)} size={28} />
    </Drift>
  ),
  bad_vague_list: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M15_sleepless" t={t} x={310} y={690} size={700} at={0.1} />
      <Title x={1120} y={140} text="VAGUE LISTS BACKFIRE" color={C.coral} k={pop(t, 0.1)} />
      <S>
        <Ico name="VagueCloud" x={820} y={470} s={1.05} k={pop(t, 0.2)} t={t} />
        <HArrow x={1010} y={470} len={170} p={ramp(t, 0.45, 0.55)} color={C.coral} />
        <Ico name="TensionBell" x={1380} y={470} s={1.05} k={pop(t, 0.55)} t={t} />
      </S>
      <Tag x={1120} y={840} text="'Fix finances' keeps alarm buzzing" bg={C.coral} k={pop(t, 0.8)} size={28} />
    </Drift>
  ),
  good_concrete_cue: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M10_victorious" t={t} x={320} y={690} size={700} at={0.1} />
      <GlassCard x={640} y={140} w={1120} h={320} k={pop(t, 0.2)} accent={C.teal}>
        <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 22, color: C.teal, letterSpacing: 2, marginBottom: 10 }}>THE CLOSURE FORMULA</div>
        <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 42, color: C.text, marginBottom: 12 }}>Day + Hour + First Action</div>
        <div style={{ fontFamily: FONT, fontSize: 28, color: C.dim, lineHeight: 1.4 }}>Concrete cues turn vague dread into a scheduled appointment.</div>
      </GlassCard>
      <S><Ico name="PlanCheckbox" x={1200} y={660} s={0.95} k={pop(t, 0.45)} t={t} /></S>
      <Tag x={1200} y={875} text="Day + Hour + 1st step = Off" bg={C.teal} k={pop(t, 0.75)} size={28} />
    </Drift>
  ),
  kross_fly_on_wall: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M01_explaining" t={t} x={310} y={690} size={700} at={0.1} />
      <Title x={1120} y={140} text="FLY-ON-THE-WALL JOURNAL" color={C.sky} k={pop(t, 0.1)} />
      <S>
        <Ico name="PaperDump" x={820} y={470} s={1.05} k={pop(t, 0.2)} t={t} />
        <HArrow x={1010} y={470} len={170} p={ramp(t, 0.45, 0.55)} color={C.teal} />
        <Ico name="ClosedTabs" x={1380} y={470} s={1.05} k={pop(t, 0.55)} t={t} />
      </S>
      <Tag x={1120} y={840} text="Third-person notes cool limbic heat" bg={C.teal} k={pop(t, 0.8)} size={28} />
    </Drift>
  ),
  rehook_four_steps: ({ t, d }) => (
    <>
      <Hero n="H4_rumination_vs_sigh" t={t} d={d} from={1.0} to={1.08} />
      <div style={{ position: "absolute", inset: 0, background: "rgba(15,23,42,0.22)" }} />
      <Drift t={t} d={d}>
        <Tag x={960} y={105} text="LATE RE-HOOK · 4-STEP CLOSER" bg={C.teal} k={pop(t, 0.15)} size={28} />
        <GlassCard x={110} y={200} w={690} h={340} k={pop(t, 0.3)} accent={C.teal}>
          <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 36, color: C.teal, marginBottom: 14 }}>CLOSE ALL 47 TABS IN 10 MIN</div>
          <div style={{ fontFamily: FONT, fontSize: 28, color: C.text, lineHeight: 1.4 }}>How do you clear both unfinished tasks and emotional chatter before lights out?</div>
        </GlassCard>
        <Tag x={960} y={870} text="10-min Evening Tab Closer" bg={C.teal} k={pop(t, 0.55)} size={28} />
      </Drift>
    </>
  ),
  step1_brain_dump: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M07_eureka" t={t} x={310} y={690} size={700} at={0.1} />
      <Title x={1120} y={140} text="STEP 1 · 3-MIN PAPER DUMP" color={C.amber} k={pop(t, 0.1)} />
      <S>
        <Ico name="PaperDump" x={820} y={470} s={1.05} k={pop(t, 0.2)} t={t} />
        <HArrow x={1010} y={470} len={170} p={ramp(t, 0.45, 0.55)} color={C.teal} />
        <Ico name="ClosedTabs" x={1380} y={470} s={1.05} k={pop(t, 0.55)} t={t} />
      </S>
      <Tag x={1120} y={840} text="Dump messy outside bedroom first" bg={C.teal} k={pop(t, 0.8)} size={28} />
    </Drift>
  ),
  step2_triage_three: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M02_pointing" t={t} x={320} y={690} size={700} at={0.1} />
      <GlassCard x={640} y={140} w={1120} h={320} k={pop(t, 0.2)} accent={C.teal}>
        <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 22, color: C.teal, letterSpacing: 2, marginBottom: 10 }}>STEP 2 · 3-BUCKET TRIAGE</div>
        <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 42, color: C.text, marginBottom: 12 }}>Do · Park · Or Drop</div>
        <div style={{ fontFamily: FONT, fontSize: 28, color: C.dim, lineHeight: 1.4 }}>Tag each note: Do Tomorrow at X hour, Park on Friday, or Drop Forever.</div>
      </GlassCard>
      <S><Ico name="ThreeBuckets" x={1200} y={660} s={0.95} k={pop(t, 0.45)} t={t} /></S>
      <Tag x={1200} y={875} text="3 buckets close every loop" bg={C.teal} k={pop(t, 0.75)} size={28} />
    </Drift>
  ),
  step3_worry_window: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M01_explaining" t={t} x={310} y={690} size={700} at={0.1} />
      <Title x={1120} y={140} text="STEP 3 · 15-MIN WORRY WINDOW" color={C.sky} k={pop(t, 0.1)} />
      <S>
        <Ico name="WorrySlot" x={820} y={470} s={1.05} k={pop(t, 0.2)} t={t} />
        <HArrow x={1010} y={470} len={170} p={ramp(t, 0.45, 0.55)} color={C.teal} />
        <Ico name="TensionBell" x={1380} y={470} s={1.05} k={pop(t, 0.55)} t={t} />
      </S>
      <Tag x={1120} y={840} text="Postpone rumination to 4 PM tomorrow" bg={C.teal} k={pop(t, 0.8)} size={28} />
    </Drift>
  ),
  borkovec_proof: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M07_eureka" t={t} x={320} y={690} size={700} at={0.1} />
      <GlassCard x={640} y={140} w={1120} h={320} k={pop(t, 0.2)} accent={C.teal}>
        <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 22, color: C.teal, letterSpacing: 2, marginBottom: 10 }}>PENN STATE · BORKOVEC</div>
        <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 42, color: C.text, marginBottom: 12 }}>Postponing Beats Fighting</div>
        <div style={{ fontFamily: FONT, fontSize: 28, color: C.dim, lineHeight: 1.4 }}>Telling a 2 AM thought 'Saved for 4 PM' works far better than forcing yourself not to think.</div>
      </GlassCard>
      <S><Ico name="WorrySlot" x={1200} y={660} s={0.95} k={pop(t, 0.45)} t={t} /></S>
      <Tag x={1200} y={875} text="Schedule worry out of bed" bg={C.teal} k={pop(t, 0.75)} size={28} />
    </Drift>
  ),
  step4_physiological_sigh: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M10_victorious" t={t} x={310} y={690} size={700} at={0.1} />
      <Title x={1120} y={140} text="STEP 4 · DOUBLE INHALE SIGH" color={C.sky} k={pop(t, 0.1)} />
      <S>
        <Ico name="BreathLungs" x={820} y={470} s={1.05} k={pop(t, 0.2)} t={t} />
        <HArrow x={1010} y={470} len={170} p={ramp(t, 0.45, 0.55)} color={C.teal} />
        <Ico name="Check" x={1380} y={470} s={1.05} k={pop(t, 0.55)} t={t} />
      </S>
      <Tag x={1120} y={840} text="Double nose inhale + long exhale" bg={C.teal} k={pop(t, 0.8)} size={28} />
    </Drift>
  ),
  no_phone_nightstand: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M02_pointing" t={t} x={310} y={690} size={700} at={0.1} />
      <Title x={1120} y={140} text="HALLWAY CHARGER RULE" color={C.amber} k={pop(t, 0.1)} />
      <S>
        <Ico name="Phone" x={820} y={470} s={1.05} k={pop(t, 0.2)} t={t} />
        <HArrow x={1010} y={470} len={170} p={ramp(t, 0.45, 0.55)} color={C.teal} />
        <Ico name="Lock" x={1380} y={470} s={1.05} k={pop(t, 0.55)} t={t} />
      </S>
      <Tag x={1120} y={840} text="Keep screens from reopening 40 tabs" bg={C.teal} k={pop(t, 0.8)} size={28} />
    </Drift>
  ),
  morning_clarity: ({ t, d }) => (
    <>
      <Hero n="H5_night_shutdown" t={t} d={d} from={1.0} to={1.08} />
      <div style={{ position: "absolute", inset: 0, background: "rgba(15,23,42,0.22)" }} />
      <Drift t={t} d={d}>
        <Tag x={960} y={105} text="CLEAN MORNING CLARITY" bg={C.teal} k={pop(t, 0.15)} size={28} />
        <GlassCard x={110} y={200} w={690} h={340} k={pop(t, 0.3)} accent={C.teal}>
          <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 36, color: C.teal, marginBottom: 14 }}>ZERO MIDNIGHT STATIC</div>
          <div style={{ fontFamily: FONT, fontSize: 28, color: C.text, lineHeight: 1.4 }}>Wake up with full prefrontal RAM instead of babysitting unpaid waiter tickets.</div>
        </GlassCard>
        <Tag x={960} y={870} text="Calm morning deep work" bg={C.teal} k={pop(t, 0.55)} size={28} />
      </Drift>
    </>
  ),
  step1_zero_judgment: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M02_pointing" t={t} x={320} y={690} size={700} at={0.1} />
      <GlassCard x={640} y={140} w={1120} h={320} k={pop(t, 0.2)} accent={C.amber}>
        <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 22, color: C.amber, letterSpacing: 2, marginBottom: 10 }}>NO FORMATTING RULE</div>
        <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 42, color: C.text, marginBottom: 12 }}>Dump Messy First, Sort Second</div>
        <div style={{ fontFamily: FONT, fontSize: 28, color: C.dim, lineHeight: 1.4 }}>Perfectionism stops brain dumps; get it onto paper fast and ugly.</div>
      </GlassCard>
      <S><Ico name="PaperDump" x={1200} y={660} s={0.95} k={pop(t, 0.45)} t={t} /></S>
      <Tag x={1200} y={875} text="Messy dump beats neat silence" bg={C.amber} k={pop(t, 0.75)} size={28} />
    </Drift>
  ),
  step2_drop_permission: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M10_victorious" t={t} x={310} y={690} size={700} at={0.1} />
      <Title x={1120} y={140} text="INTENTIONAL DROP" color={C.teal} k={pop(t, 0.1)} />
      <S>
        <Ico name="ThreeBuckets" x={820} y={470} s={1.05} k={pop(t, 0.2)} t={t} />
        <HArrow x={1010} y={470} len={170} p={ramp(t, 0.45, 0.55)} color={C.teal} />
        <Ico name="PaidReceipt" x={1380} y={470} s={1.05} k={pop(t, 0.55)} t={t} />
      </S>
      <Tag x={1120} y={840} text="Crossing out low-value chores closes them" bg={C.teal} k={pop(t, 0.8)} size={28} />
    </Drift>
  ),
  step3_penn_state_stat: ({ t, d }) => (
    <Drift t={t} d={d}>
      <Title x={960} y={135} text="PENN STATE WORRY WINDOW" color={C.teal} k={pop(t, 0.1)} />
      <HBar x={260} y={300} w={1400} p={ramp(t, 0.35, 0.85) * 0.24} color={C.teal} label="Nighttime Intrusive Thoughts" val="DROPPED" />
      <HBar x={260} y={480} w={1400} p={ramp(t, 0.6, 0.85) * 0.86} color={C.amber} label="Daytime Control" val="HIGHER" />
      <Tag x={960} y={850} text="1 week of scheduled windows helps" bg={C.teal} k={pop(t, 0.85)} size={28} />
    </Drift>
  ),
  step4_co2_reset: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M10_victorious" t={t} x={320} y={690} size={700} at={0.1} />
      <GlassCard x={640} y={140} w={1120} h={320} k={pop(t, 0.2)} accent={C.sky}>
        <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 22, color: C.sky, letterSpacing: 2, marginBottom: 10 }}>VAGUS NERVE BRAKE</div>
        <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 42, color: C.text, marginBottom: 12 }}>30-Second Heart Rate Drop</div>
        <div style={{ fontFamily: FONT, fontSize: 28, color: C.dim, lineHeight: 1.4 }}>Two slow physiological sighs physically signal to your brainstem that the shift is over.</div>
      </GlassCard>
      <S><Ico name="BreathLungs" x={1200} y={660} s={0.95} k={pop(t, 0.45)} t={t} /></S>
      <Tag x={1200} y={875} text="Long exhale triggers calm" bg={C.sky} k={pop(t, 0.75)} size={28} />
    </Drift>
  ),
  evening_ritual_lock: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M07_eureka" t={t} x={310} y={690} size={700} at={0.1} />
      <Title x={1120} y={140} text="NOTEBOOK CLOSE = SHIFT OVER" color={C.teal} k={pop(t, 0.1)} />
      <S>
        <Ico name="MorningSunDesk" x={820} y={470} s={1.05} k={pop(t, 0.2)} t={t} />
        <HArrow x={1010} y={470} len={170} p={ramp(t, 0.45, 0.55)} color={C.teal} />
        <Ico name="ClosedTabs" x={1380} y={470} s={1.05} k={pop(t, 0.55)} t={t} />
      </S>
      <Tag x={1120} y={840} text="Same lamp + close = Workday end" bg={C.teal} k={pop(t, 0.8)} size={28} />
    </Drift>
  ),
  quiet_mind_payoff: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M10_victorious" t={t} x={320} y={690} size={700} at={0.1} />
      <GlassCard x={640} y={140} w={1120} h={320} k={pop(t, 0.2)} accent={C.teal}>
        <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 22, color: C.teal, letterSpacing: 2, marginBottom: 10 }}>NIGHTLY MAINTENANCE</div>
        <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 42, color: C.text, marginBottom: 12 }}>Calm Mind On Command</div>
        <div style={{ fontFamily: FONT, fontSize: 28, color: C.dim, lineHeight: 1.4 }}>Overthinking shrinks from an uncontrollable storm into a 10-minute evening habit.</div>
      </GlassCard>
      <S><Ico name="ClosedTabs" x={1200} y={660} s={0.95} k={pop(t, 0.45)} t={t} /></S>
      <Tag x={1200} y={875} text="10-min nightly reset" bg={C.teal} k={pop(t, 0.75)} size={28} />
    </Drift>
  ),
  bridge_ego_debates: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M06_distracted" t={t} x={320} y={690} size={700} at={0.1} />
      <GlassCard x={640} y={140} w={1120} h={320} k={pop(t, 0.2)} accent={C.amber}>
        <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 22, color: C.amber, letterSpacing: 2, marginBottom: 10 }}>WHY DEBATES LOOP LOUDEST</div>
        <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 42, color: C.text, marginBottom: 12 }}>Desperate To Be Right</div>
        <div style={{ fontFamily: FONT, fontSize: 28, color: C.dim, lineHeight: 1.4 }}>Notice how the loudest midnight loops are often arguments where ego felt threatened.</div>
      </GlassCard>
      <S><Ico name="EgoShieldClash" x={1200} y={660} s={0.95} k={pop(t, 0.45)} t={t} /></S>
      <Tag x={1200} y={875} text="Ego threat hijacks loops" bg={C.amber} k={pop(t, 0.75)} size={28} />
    </Drift>
  ),
  wrong_feels_right: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M02_pointing" t={t} x={310} y={690} size={700} at={0.1} />
      <Title x={1120} y={140} text="DOPAMINE FOR EXCUSES" color={C.coral} k={pop(t, 0.1)} />
      <S>
        <Ico name="EgoShieldClash" x={820} y={470} s={1.05} k={pop(t, 0.2)} t={t} />
        <HArrow x={1010} y={470} len={170} p={ramp(t, 0.45, 0.55)} color={C.coral} />
        <Ico name="CliffPeak" x={1380} y={470} s={1.05} k={pop(t, 0.55)} t={t} />
      </S>
      <Tag x={1120} y={840} text="Why being wrong feels like winning" bg={C.coral} k={pop(t, 0.8)} size={28} />
    </Drift>
  ),
  bridge_ep09: ({ t, d }) => (
    <>
      <Hero n="H6_wrong_cliff_ep09" t={t} d={d} from={1.0} to={1.08} />
      <div style={{ position: "absolute", inset: 0, background: "rgba(15,23,42,0.22)" }} />
      <Drift t={t} d={d}>
        <Tag x={960} y={105} text="NEXT · EPISODE 09" bg={C.amber} k={pop(t, 0.15)} size={28} />
        <GlassCard x={110} y={200} w={690} h={340} k={pop(t, 0.3)} accent={C.amber}>
          <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 36, color: C.amber, marginBottom: 14 }}>WHY BEING WRONG FEELS RIGHT</div>
          <div style={{ fontFamily: FONT, fontSize: 28, color: C.text, lineHeight: 1.4 }}>Dunning-Kruger, Emory fMRI excuse-dopamine scans, and 4 Scout Mindset habits.</div>
        </GlassCard>
        <Tag x={960} y={870} text="Watch EP09 next →" bg={C.amber} k={pop(t, 0.55)} size={28} />
      </Drift>
    </>
  ),
  morning_fresh_ram: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M10_victorious" t={t} x={310} y={690} size={700} at={0.1} />
      <Title x={1120} y={140} text="PROTECTED SLEEP MYELIN" color={C.teal} k={pop(t, 0.1)} />
      <S>
        <Ico name="MorningSunDesk" x={820} y={470} s={1.05} k={pop(t, 0.2)} t={t} />
        <HArrow x={1010} y={470} len={170} p={ramp(t, 0.45, 0.55)} color={C.teal} />
        <Ico name="BatteryFull" x={1380} y={470} s={1.05} k={pop(t, 0.55)} t={t} />
      </S>
      <Tag x={1120} y={840} text="Pairs with EP06 sleep replay" bg={C.teal} k={pop(t, 0.8)} size={28} />
    </Drift>
  ),
  ego_loop_bridge: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M04_overthinking" t={t} x={310} y={690} size={700} at={0.1} />
      <Title x={1120} y={140} text="THE STUBBORN EXCEPTION" color={C.coral} k={pop(t, 0.1)} />
      <S>
        <Ico name="EgoShieldClash" x={820} y={470} s={1.05} k={pop(t, 0.2)} t={t} />
        <HArrow x={1010} y={470} len={170} p={ramp(t, 0.45, 0.55)} color={C.coral} />
        <Ico name="ChatterWave" x={1380} y={470} s={1.05} k={pop(t, 0.55)} t={t} />
      </S>
      <Tag x={1120} y={840} text="One loop resists pure logic" bg={C.coral} k={pop(t, 0.8)} size={28} />
    </Drift>
  ),
  sleep_depth_win: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M10_victorious" t={t} x={310} y={690} size={700} at={0.1} />
      <Title x={1120} y={140} text="DEEPER RESTORATIVE SLEEP" color={C.teal} k={pop(t, 0.1)} />
      <S>
        <Ico name="MorningSunDesk" x={820} y={470} s={1.05} k={pop(t, 0.2)} t={t} />
        <HArrow x={1010} y={470} len={170} p={ramp(t, 0.45, 0.55)} color={C.teal} />
        <Ico name="BreathLungs" x={1380} y={470} s={1.05} k={pop(t, 0.55)} t={t} />
      </S>
      <Tag x={1120} y={840} text="Closed tabs unlock slow-wave sleep" bg={C.teal} k={pop(t, 0.8)} size={28} />
    </Drift>
  ),
  closing_summary_ep08: ({ t, d }) => (
    <Drift t={t} d={d}>
      <Tag x={960} y={125} text="3-STEP EVENING SHUTDOWN" bg={C.teal} k={pop(t, 0.1)} size={28} />
      <S>
        <Ico name="PaperDump" x={440} y={440} s={0.95} k={pop(t, 0.2)} t={t} />
        <Ico name="PlanCheckbox" x={960} y={440} s={0.95} k={pop(t, 0.4)} t={t} />
        <Ico name="BreathLungs" x={1480} y={440} s={0.95} k={pop(t, 0.6000000000000001)} t={t} />
      </S>
      <Tag x={440} y={665} text="1. Dump Messy" bg={C.amber} k={pop(t, 0.3)} size={26} />
      <Tag x={960} y={665} text="2. Specific Plan" bg={C.teal} k={pop(t, 0.5)} size={26} />
      <Tag x={1480} y={665} text="3. 2 Slow Sighs" bg={C.sky} k={pop(t, 0.7)} size={26} />
      <Tag x={960} y={860} text="Zero tabs left open at 2 AM" bg={C.amber} k={pop(t, 0.85)} size={28} />
    </Drift>
  ),
  pride_over_truth: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M02_pointing" t={t} x={320} y={690} size={700} at={0.1} />
      <GlassCard x={640} y={140} w={1120} h={320} k={pop(t, 0.2)} accent={C.coral}>
        <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 22, color: C.coral, letterSpacing: 2, marginBottom: 10 }}>BLIND CONFIDENCE GLITCH</div>
        <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 42, color: C.text, marginBottom: 12 }}>Pride Over Truth</div>
        <div style={{ fontFamily: FONT, fontSize: 28, color: C.dim, lineHeight: 1.4 }}>Why does defending a shaky belief trigger a strange rush of victory inside your brain?</div>
      </GlassCard>
      <S><Ico name="CliffPeak" x={1200} y={660} s={0.95} k={pop(t, 0.45)} t={t} /></S>
      <Tag x={1200} y={875} text="Why errors feel like wins" bg={C.coral} k={pop(t, 0.75)} size={28} />
    </Drift>
  ),
};
