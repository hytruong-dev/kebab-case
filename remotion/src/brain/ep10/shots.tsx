// Auto-generated Episode EP10 shots (53 shots) — continuous flow [TASTE-38], Gemini assets [TASTE-35].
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
  hook_smart_trap: ({ t, d }) => (
    <>
      <Hero n="H1_five_puppet_traps" t={t} d={d} from={1.0} to={1.08} />
      <div style={{ position: "absolute", inset: 0, background: "rgba(15,23,42,0.22)" }} />
      <Drift t={t} d={d}>
        <Tag x={960} y={105} text="SEASON 2 FINALE · EPISODE 10" bg={C.coral} k={pop(t, 0.15)} size={28} />
        <GlassCard x={110} y={200} w={690} h={340} k={pop(t, 0.3)} accent={C.coral}>
          <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 36, color: C.coral, marginBottom: 14 }}>SMART SPREADSHEETS · WRONG BETS</div>
          <div style={{ fontFamily: FONT, fontSize: 28, color: C.text, lineHeight: 1.4 }}>You compare numbers carefully, yet five invisible puppet strings pull your choices off course.</div>
        </GlassCard>
        <Tag x={960} y={870} text="5 silent cognitive shortcuts" bg={C.coral} k={pop(t, 0.55)} size={28} />
      </Drift>
    </>
  ),
  hook_five_strings: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M02_pointing" t={t} x={310} y={690} size={700} at={0.1} />
      <Title x={1120} y={140} text="BELOW CONSCIOUS AWARENESS" color={C.coral} k={pop(t, 0.1)} />
      <S>
        <Ico name="PuppetStrings" x={820} y={470} s={1.05} k={pop(t, 0.2)} t={t} />
        <HArrow x={1010} y={470} len={170} p={ramp(t, 0.45, 0.55)} color={C.amber} />
        <Ico name="HeuristicBolt" x={1380} y={470} s={1.05} k={pop(t, 0.55)} t={t} />
      </S>
      <Tag x={1120} y={840} text="Clever minds still get pulled" bg={C.amber} k={pop(t, 0.8)} size={28} />
    </Drift>
  ),
  hook_kahneman_speed: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M01_explaining" t={t} x={320} y={690} size={700} at={0.1} />
      <GlassCard x={640} y={140} w={1120} h={320} k={pop(t, 0.2)} accent={C.amber}>
        <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 22, color: C.amber, letterSpacing: 2, marginBottom: 10 }}>DANIEL KAHNEMAN · NOBEL</div>
        <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 42, color: C.text, marginBottom: 12 }}>Fast Heuristics ≠ Statistics</div>
        <div style={{ fontFamily: FONT, fontSize: 28, color: C.dim, lineHeight: 1.4 }}>Intuitive mental shortcuts were built for quick jungle survival, not modern math.</div>
      </GlassCard>
      <S><Ico name="HeuristicBolt" x={1200} y={660} s={0.95} k={pop(t, 0.45)} t={t} /></S>
      <Tag x={1200} y={875} text="Speed shortcuts miscalculate" bg={C.amber} k={pop(t, 0.75)} size={28} />
    </Drift>
  ),
  hook_promise: ({ t, d }) => (
    <Drift t={t} d={d}>
      <Tag x={960} y={125} text="5 LAB-PROVEN TRAPS + 60s CHECK" bg={C.teal} k={pop(t, 0.1)} size={28} />
      <S>
        <Ico name="FilterSieve" x={440} y={440} s={0.95} k={pop(t, 0.2)} t={t} />
        <Ico name="RiggedWheel" x={960} y={440} s={0.95} k={pop(t, 0.4)} t={t} />
        <Ico name="HygieneBoard" x={1480} y={440} s={0.95} k={pop(t, 0.6000000000000001)} t={t} />
      </S>
      <Tag x={440} y={665} text="Filter & Sunk Cost" bg={C.coral} k={pop(t, 0.3)} size={26} />
      <Tag x={960} y={665} text="Anchor & Vivid Fear" bg={C.amber} k={pop(t, 0.5)} size={26} />
      <Tag x={1480} y={665} text="60s Hygiene Check" bg={C.teal} k={pop(t, 0.7)} size={26} />
      <Tag x={960} y={860} text="Spot traps before signing bets" bg={C.amber} k={pop(t, 0.85)} size={28} />
    </Drift>
  ),
  hook_stakes: ({ t, d }) => (
    <Drift t={t} d={d}>
      <Title x={960} y={135} text="WHAT 5 TRAPS COST OVER TIME" color={C.coral} k={pop(t, 0.1)} />
      <HBar x={260} y={300} w={1400} p={ramp(t, 0.35, 0.85) * 0.88} color={C.coral} label="Wasted Years & Capital" val="HIGH" />
      <HBar x={260} y={480} w={1400} p={ramp(t, 0.6, 0.85) * 0.9} color={C.teal} label="Clean Decision Accuracy" val="PROTECTED" />
      <Tag x={960} y={850} text="Spot traps in real time" bg={C.coral} k={pop(t, 0.85)} size={28} />
    </Drift>
  ),
  hook_roadmap: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M07_eureka" t={t} x={320} y={690} size={700} at={0.1} />
      <GlassCard x={640} y={140} w={1120} h={320} k={pop(t, 0.2)} accent={C.teal}>
        <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 22, color: C.teal, letterSpacing: 2, marginBottom: 10 }}>THE 5-TRAP MAP</div>
        <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 42, color: C.text, marginBottom: 12 }}>Filter · Cost · Anchor · Fear · Blame</div>
        <div style={{ fontFamily: FONT, fontSize: 28, color: C.dim, lineHeight: 1.4 }}>Let's walk through all five traps from classic psychology labs—and how to disarm each.</div>
      </GlassCard>
      <S><Ico name="HygieneBoard" x={1200} y={660} s={0.95} k={pop(t, 0.45)} t={t} /></S>
      <Tag x={1200} y={875} text="5 traps decoded one by one" bg={C.teal} k={pop(t, 0.75)} size={28} />
    </Drift>
  ),
  hook_invisible_strings: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M04_overthinking" t={t} x={310} y={690} size={700} at={0.1} />
      <Title x={1120} y={140} text="PROS FALL FOR THEM TOO" color={C.amber} k={pop(t, 0.1)} />
      <S>
        <Ico name="RiggedWheel" x={820} y={470} s={1.05} k={pop(t, 0.2)} t={t} />
        <HArrow x={1010} y={470} len={170} p={ramp(t, 0.45, 0.55)} color={C.coral} />
        <Ico name="PuppetStrings" x={1380} y={470} s={1.05} k={pop(t, 0.55)} t={t} />
      </S>
      <Tag x={1120} y={840} text="Judges & MBAs fail on camera" bg={C.coral} k={pop(t, 0.8)} size={28} />
    </Drift>
  ),
  hook_system1_system2: ({ t, d }) => (
    <Drift t={t} d={d}>
      <Tag x={960} y={115} text="KAHNEMAN'S TWO SYSTEMS" bg={C.amber} k={pop(t, 0.1)} size={28} />
      <GlassCard x={160} y={230} w={740} h={440} k={pop(t, 0.25)} accent={C.coral}>
        <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 22, color: C.coral, letterSpacing: 2, marginBottom: 10 }}>SYSTEM 1 (FAST)</div>
        <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 42, color: C.text, marginBottom: 14 }}>Emotional & Automatic</div>
        <div style={{ fontFamily: FONT, fontSize: 28, color: C.dim, lineHeight: 1.45 }}>Jumps to conclusions in milliseconds.</div>
      </GlassCard>
      <GlassCard x={1020} y={230} w={740} h={440} k={pop(t, 0.45)} accent={C.teal}>
        <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 22, color: C.teal, letterSpacing: 2, marginBottom: 10 }}>SYSTEM 2 (SLOW)</div>
        <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 42, color: C.text, marginBottom: 14 }}>Logical & Lazy</div>
        <div style={{ fontFamily: FONT, fontSize: 28, color: C.dim, lineHeight: 1.45 }}>Approves System 1 unless interrupted.</div>
      </GlassCard>
      <Tag x={960} y={840} text="Interrupt System 1 for 60s" bg={C.teal} k={pop(t, 0.75)} size={28} />
    </Drift>
  ),
  trap1_confirmation: ({ t, d }) => (
    <>
      <Hero n="H2_wason_sunk_ski" t={t} d={d} from={1.0} to={1.08} />
      <div style={{ position: "absolute", inset: 0, background: "rgba(15,23,42,0.22)" }} />
      <Drift t={t} d={d}>
        <Tag x={960} y={105} text="TRAP 1 & 2 · FILTER & SUNK COST" bg={C.amber} k={pop(t, 0.15)} size={28} />
        <GlassCard x={110} y={200} w={690} h={340} k={pop(t, 0.3)} accent={C.amber}>
          <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 36, color: C.amber, marginBottom: 14 }}>CONFIRMATION & SKI STUDY</div>
          <div style={{ fontFamily: FONT, fontSize: 28, color: C.text, lineHeight: 1.4 }}>Your mental search engine bookmarks matching proof while deleting counter-evidence.</div>
        </GlassCard>
        <Tag x={960} y={870} text="Filter + Unrecoverable costs" bg={C.amber} k={pop(t, 0.55)} size={28} />
      </Drift>
    </>
  ),
  wason_246: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M02_pointing" t={t} x={310} y={690} size={700} at={0.1} />
      <Title x={1120} y={140} text="PETER WASON (1960)" color={C.amber} k={pop(t, 0.1)} />
      <S>
        <Ico name="TripletBlocks" x={820} y={470} s={1.05} k={pop(t, 0.2)} t={t} />
        <HArrow x={1010} y={470} len={170} p={ramp(t, 0.45, 0.55)} color={C.amber} />
        <Ico name="FilterSieve" x={1380} y={470} s={1.05} k={pop(t, 0.55)} t={t} />
      </S>
      <Tag x={1120} y={840} text="Rule behind 2-4-6 sequence" bg={C.amber} k={pop(t, 0.8)} size={28} />
    </Drift>
  ),
  wason_proof: ({ t, d }) => (
    <Drift t={t} d={d}>
      <Title x={960} y={135} text="WASON 2-4-6 TEST RESULT" color={C.coral} k={pop(t, 0.1)} />
      <HBar x={260} y={300} w={1400} p={ramp(t, 0.35, 0.85) * 0.8} color={C.coral} label="Only Tested Confirming Triplets" val="80%" />
      <HBar x={260} y={480} w={1400} p={ramp(t, 0.6, 0.85) * 0.2} color={C.teal} label="Tested Falsifying Triplets" val="20%" />
      <Tag x={960} y={850} text="80% missed 'any ascending numbers'" bg={C.coral} k={pop(t, 0.85)} size={28} />
    </Drift>
  ),
  trap1_fix: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M07_eureka" t={t} x={320} y={690} size={700} at={0.1} />
      <GlassCard x={640} y={140} w={1120} h={320} k={pop(t, 0.2)} accent={C.teal}>
        <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 22, color: C.teal, letterSpacing: 2, marginBottom: 10 }}>ANTIDOTE TO TRAP 1</div>
        <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 42, color: C.text, marginBottom: 12 }}>Hunt 1 Disconfirming Fact</div>
        <div style={{ fontFamily: FONT, fontSize: 28, color: C.dim, lineHeight: 1.4 }}>Force one search query specifically designed to break your favorite assumption.</div>
      </GlassCard>
      <S><Ico name="FilterSieve" x={1200} y={660} s={0.95} k={pop(t, 0.45)} t={t} /></S>
      <Tag x={1200} y={875} text="Seek 1 counter-proof upfront" bg={C.teal} k={pop(t, 0.75)} size={28} />
    </Drift>
  ),
  trap2_sunk_cost: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M04_overthinking" t={t} x={310} y={690} size={700} at={0.1} />
      <Title x={1120} y={140} text="TRAP 2 · SUNK COST FALLACY" color={C.coral} k={pop(t, 0.1)} />
      <S>
        <Ico name="SunkCoins" x={820} y={470} s={1.05} k={pop(t, 0.2)} t={t} />
        <HArrow x={1010} y={470} len={170} p={ramp(t, 0.45, 0.55)} color={C.coral} />
        <Ico name="Cross" x={1380} y={470} s={1.05} k={pop(t, 0.55)} t={t} />
      </S>
      <Tag x={1120} y={840} text="Burning good hours on dead bets" bg={C.coral} k={pop(t, 0.8)} size={28} />
    </Drift>
  ),
  arkes_blumer_1985: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M02_pointing" t={t} x={320} y={690} size={700} at={0.1} />
      <GlassCard x={640} y={140} w={1120} h={320} k={pop(t, 0.2)} accent={C.amber}>
        <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 22, color: C.amber, letterSpacing: 2, marginBottom: 10 }}>ARKES & BLUMER (1985)</div>
        <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 42, color: C.text, marginBottom: 12 }}>The Double-Booked Ski Study</div>
        <div style={{ fontFamily: FONT, fontSize: 28, color: C.dim, lineHeight: 1.4 }}>Non-refundable $100 bad trip vs $50 better trip on the exact same weekend.</div>
      </GlassCard>
      <S><Ico name="SkiTicket" x={1200} y={660} s={0.95} k={pop(t, 0.45)} t={t} /></S>
      <Tag x={1200} y={875} text="Classic 1985 ski experiment" bg={C.amber} k={pop(t, 0.75)} size={28} />
    </Drift>
  ),
  ski_result: ({ t, d }) => (
    <Drift t={t} d={d}>
      <Title x={960} y={135} text="WHICH SKI TRIP DID PEOPLE PICK?" color={C.coral} k={pop(t, 0.1)} />
      <HBar x={260} y={300} w={1400} p={ramp(t, 0.35, 0.85) * 0.54} color={C.coral} label="Chose Worse $100 Trip" val="54%" />
      <HBar x={260} y={480} w={1400} p={ramp(t, 0.6, 0.85) * 0.46} color={C.teal} label="Chose Better $50 Fun Trip" val="46%" />
      <Tag x={960} y={850} text="54% chose less fun to 'save' sunk cash" bg={C.coral} k={pop(t, 0.85)} size={28} />
    </Drift>
  ),
  concorde_burn: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M15_sleepless" t={t} x={310} y={690} size={700} at={0.1} />
      <Title x={1120} y={140} text="TOMORROW BURNED FOR YESTERDAY" color={C.coral} k={pop(t, 0.1)} />
      <S>
        <Ico name="SunkCoins" x={820} y={470} s={1.05} k={pop(t, 0.2)} t={t} />
        <HArrow x={1010} y={470} len={170} p={ramp(t, 0.45, 0.55)} color={C.coral} />
        <Ico name="SkiTicket" x={1380} y={470} s={1.05} k={pop(t, 0.55)} t={t} />
      </S>
      <Tag x={1120} y={840} text="Dead startups & degrees trap us" bg={C.coral} k={pop(t, 0.8)} size={28} />
    </Drift>
  ),
  clean_slate_test: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M10_victorious" t={t} x={320} y={690} size={700} at={0.1} />
      <GlassCard x={640} y={140} w={1120} h={320} k={pop(t, 0.2)} accent={C.teal}>
        <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 22, color: C.teal, letterSpacing: 2, marginBottom: 10 }}>ANTIDOTE TO TRAP 2</div>
        <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 42, color: C.text, marginBottom: 12 }}>The Clean-Slate Question</div>
        <div style={{ fontFamily: FONT, fontSize: 28, color: C.dim, lineHeight: 1.4 }}>'If I had zero hours invested today, would I choose to start this from scratch?'</div>
      </GlassCard>
      <S><Ico name="CleanSlate" x={1200} y={660} s={0.95} k={pop(t, 0.45)} t={t} /></S>
      <Tag x={1200} y={875} text="Zero-base test breaks sunk cost" bg={C.teal} k={pop(t, 0.75)} size={28} />
    </Drift>
  ),
  wason_real_life: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M06_distracted" t={t} x={310} y={690} size={700} at={0.1} />
      <Title x={1120} y={140} text="3 GLOWING REVIEWS TRAP" color={C.amber} k={pop(t, 0.1)} />
      <S>
        <Ico name="FilterSieve" x={820} y={470} s={1.05} k={pop(t, 0.2)} t={t} />
        <HArrow x={1010} y={470} len={170} p={ramp(t, 0.45, 0.55)} color={C.coral} />
        <Ico name="TripletBlocks" x={1380} y={470} s={1.05} k={pop(t, 0.55)} t={t} />
      </S>
      <Tag x={1120} y={840} text="Skimming past the 1-star warning" bg={C.coral} k={pop(t, 0.8)} size={28} />
    </Drift>
  ),
  sunk_cost_time: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M04_overthinking" t={t} x={320} y={690} size={700} at={0.1} />
      <GlassCard x={640} y={140} w={1120} h={320} k={pop(t, 0.2)} accent={C.coral}>
        <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 22, color: C.coral, letterSpacing: 2, marginBottom: 10 }}>TIME SUNK = SAME MATH</div>
        <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 42, color: C.text, marginBottom: 12 }}>Suffering 2 Years ≠ Stay 3 More</div>
        <div style={{ fontFamily: FONT, fontSize: 28, color: C.dim, lineHeight: 1.4 }}>Past hours are gone whether you quit today or burn three more years.</div>
      </GlassCard>
      <S><Ico name="Clock" x={1200} y={660} s={0.95} k={pop(t, 0.45)} t={t} /></S>
      <Tag x={1200} y={875} text="Past time is unrecoverable" bg={C.coral} k={pop(t, 0.75)} size={28} />
    </Drift>
  ),
  fresh_eyes_partner: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M10_victorious" t={t} x={310} y={690} size={700} at={0.1} />
      <Title x={1120} y={140} text="OUTSIDER FRESH EYES" color={C.teal} k={pop(t, 0.1)} />
      <S>
        <Ico name="CleanSlate" x={820} y={470} s={1.05} k={pop(t, 0.2)} t={t} />
        <HArrow x={1010} y={470} len={170} p={ramp(t, 0.45, 0.55)} color={C.teal} />
        <Ico name="Check" x={1380} y={470} s={1.05} k={pop(t, 0.55)} t={t} />
      </S>
      <Tag x={1120} y={840} text="'What would you cut by Friday?'" bg={C.teal} k={pop(t, 0.8)} size={28} />
    </Drift>
  ),
  rehook_numbers_lie: ({ t, d }) => (
    <>
      <Hero n="H3_wheel_and_plane" t={t} d={d} from={1.0} to={1.08} />
      <div style={{ position: "absolute", inset: 0, background: "rgba(15,23,42,0.22)" }} />
      <Drift t={t} d={d}>
        <Tag x={960} y={105} text="RE-HOOK · NUMBERS & FEAR" bg={C.amber} k={pop(t, 0.15)} size={28} />
        <GlassCard x={110} y={200} w={690} h={340} k={pop(t, 0.3)} accent={C.amber}>
          <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 36, color: C.amber, marginBottom: 14 }}>RANDOM NUMBERS HIJACK LOGIC</div>
          <div style={{ fontFamily: FONT, fontSize: 28, color: C.text, lineHeight: 1.4 }}>Even if you avoid Traps 1 and 2, a meaningless spin skews your math before you speak.</div>
        </GlassCard>
        <Tag x={960} y={870} text="Anchoring + Vivid Fear traps" bg={C.amber} k={pop(t, 0.55)} size={28} />
      </Drift>
    </>
  ),
  trap3_anchoring: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M02_pointing" t={t} x={310} y={690} size={700} at={0.1} />
      <Title x={1120} y={140} text="TRAP 3 · ANCHORING EFFECT" color={C.amber} k={pop(t, 0.1)} />
      <S>
        <Ico name="AnchorIron" x={820} y={470} s={1.05} k={pop(t, 0.2)} t={t} />
        <HArrow x={1010} y={470} len={170} p={ramp(t, 0.45, 0.55)} color={C.coral} />
        <Ico name="RiggedWheel" x={1380} y={470} s={1.05} k={pop(t, 0.55)} t={t} />
      </S>
      <Tag x={1120} y={840} text="First number acts as gravity" bg={C.coral} k={pop(t, 0.8)} size={28} />
    </Drift>
  ),
  kahneman_wheel_1974: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M02_pointing" t={t} x={320} y={690} size={700} at={0.1} />
      <GlassCard x={640} y={140} w={1120} h={320} k={pop(t, 0.2)} accent={C.amber}>
        <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 22, color: C.amber, letterSpacing: 2, marginBottom: 10 }}>TVERSKY & KAHNEMAN (1974)</div>
        <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 42, color: C.text, marginBottom: 12 }}>The Rigged Fortune Wheel</div>
        <div style={{ fontFamily: FONT, fontSize: 28, color: C.dim, lineHeight: 1.4 }}>Spun a wheel landing on 10 or 65 before asking % of African nations in the UN.</div>
      </GlassCard>
      <S><Ico name="RiggedWheel" x={1200} y={660} s={0.95} k={pop(t, 0.45)} t={t} /></S>
      <Tag x={1200} y={875} text="Random spin before estimation" bg={C.amber} k={pop(t, 0.75)} size={28} />
    </Drift>
  ),
  wheel_result: ({ t, d }) => (
    <Drift t={t} d={d}>
      <Title x={960} y={135} text="UN GUESSES AFTER RANDOM SPIN" color={C.amber} k={pop(t, 0.1)} />
      <HBar x={260} y={300} w={1400} p={ramp(t, 0.35, 0.85) * 0.75} color={C.coral} label="Wheel Landed On 65" val="45% GUESS" />
      <HBar x={260} y={480} w={1400} p={ramp(t, 0.6, 0.85) * 0.42} color={C.teal} label="Wheel Landed On 10" val="25% GUESS" />
      <Tag x={960} y={850} text="Meaningless spin nearly doubled guess" bg={C.amber} k={pop(t, 0.85)} size={28} />
    </Drift>
  ),
  salary_anchor: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M01_explaining" t={t} x={310} y={690} size={700} at={0.1} />
      <Title x={1120} y={140} text="STICKER PRICES & FIRST OFFERS" color={C.amber} k={pop(t, 0.1)} />
      <S>
        <Ico name="AnchorIron" x={820} y={470} s={1.05} k={pop(t, 0.2)} t={t} />
        <HArrow x={1010} y={470} len={170} p={ramp(t, 0.45, 0.55)} color={C.amber} />
        <Ico name="SunkCoins" x={1380} y={470} s={1.05} k={pop(t, 0.55)} t={t} />
      </S>
      <Tag x={1120} y={840} text="First numbers anchor negotiations" bg={C.amber} k={pop(t, 0.8)} size={28} />
    </Drift>
  ),
  trap4_availability: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M04_overthinking" t={t} x={320} y={690} size={700} at={0.1} />
      <GlassCard x={640} y={140} w={1120} h={320} k={pop(t, 0.2)} accent={C.coral}>
        <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 22, color: C.coral, letterSpacing: 2, marginBottom: 10 }}>TRAP 4 · AVAILABILITY HEURISTIC</div>
        <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 42, color: C.text, marginBottom: 12 }}>Vivid Scenes Override Math</div>
        <div style={{ fontFamily: FONT, fontSize: 28, color: C.dim, lineHeight: 1.4 }}>Brain judges probability by how easily an emotional clip pops into memory.</div>
      </GlassCard>
      <S><Ico name="VividTv" x={1200} y={660} s={0.95} k={pop(t, 0.45)} t={t} /></S>
      <Tag x={1200} y={875} text="Vivid ≠ Statistically likely" bg={C.coral} k={pop(t, 0.75)} size={28} />
    </Drift>
  ),
  vivid_plane_vs_heart: ({ t, d }) => (
    <Drift t={t} d={d}>
      <Tag x={960} y={115} text="EMOTIONAL CLIP VS REAL ODDS" bg={C.amber} k={pop(t, 0.1)} size={28} />
      <GlassCard x={160} y={230} w={740} h={440} k={pop(t, 0.25)} accent={C.coral}>
        <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 22, color: C.coral, letterSpacing: 2, marginBottom: 10 }}>PLANE CRASH CLIP</div>
        <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 42, color: C.text, marginBottom: 14 }}>High Dread</div>
        <div style={{ fontFamily: FONT, fontSize: 28, color: C.dim, lineHeight: 1.45 }}>Terrified at gate; statistically tiny.</div>
      </GlassCard>
      <GlassCard x={1020} y={230} w={740} h={440} k={pop(t, 0.45)} accent={C.teal}>
        <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 22, color: C.teal, letterSpacing: 2, marginBottom: 10 }}>HIGHWAY DRIVE</div>
        <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 42, color: C.text, marginBottom: 14 }}>Quietly Riskier</div>
        <div style={{ fontFamily: FONT, fontSize: 28, color: C.dim, lineHeight: 1.45 }}>Orders of magnitude deadlier daily.</div>
      </GlassCard>
      <Tag x={960} y={840} text="Drama hijacks risk radar" bg={C.teal} k={pop(t, 0.75)} size={28} />
    </Drift>
  ),
  media_fear_bias: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M06_distracted" t={t} x={310} y={690} size={700} at={0.1} />
      <Title x={1120} y={140} text="10,000 OUTLIER REPLAYS" color={C.coral} k={pop(t, 0.1)} />
      <S>
        <Ico name="VividTv" x={820} y={470} s={1.05} k={pop(t, 0.2)} t={t} />
        <HArrow x={1010} y={470} len={170} p={ramp(t, 0.45, 0.55)} color={C.coral} />
        <Ico name="BaseRateGrid" x={1380} y={470} s={1.05} k={pop(t, 0.55)} t={t} />
      </S>
      <Tag x={1120} y={840} text="Feeds monetize rare catastrophes" bg={C.coral} k={pop(t, 0.8)} size={28} />
    </Drift>
  ),
  base_rate_fix: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M07_eureka" t={t} x={320} y={690} size={700} at={0.1} />
      <GlassCard x={640} y={140} w={1120} h={320} k={pop(t, 0.2)} accent={C.teal}>
        <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 22, color: C.teal, letterSpacing: 2, marginBottom: 10 }}>ANTIDOTE TO TRAP 4</div>
        <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 42, color: C.text, marginBottom: 12 }}>Ask For The Boring Base Rate</div>
        <div style={{ fontFamily: FONT, fontSize: 28, color: C.dim, lineHeight: 1.4 }}>How often does this actually happen out of 1,000 ordinary cases?</div>
      </GlassCard>
      <S><Ico name="BaseRateGrid" x={1200} y={660} s={0.95} k={pop(t, 0.45)} t={t} /></S>
      <Tag x={1200} y={875} text="Base rate beats vivid fear" bg={C.teal} k={pop(t, 0.75)} size={28} />
    </Drift>
  ),
  real_estate_anchor: ({ t, d }) => (
    <Drift t={t} d={d}>
      <Title x={960} y={135} text="LICENSED REAL ESTATE AGENTS" color={C.amber} k={pop(t, 0.1)} />
      <HBar x={260} y={300} w={1400} p={ramp(t, 0.35, 0.85) * 0.1} color={C.teal} label="Admitted Ignoring List Price" val="CLAIMED 0%" />
      <HBar x={260} y={480} w={1400} p={ramp(t, 0.6, 0.85) * 0.82} color={C.coral} label="Actually Pulled By List Anchor" val="HEAVILY" />
      <Tag x={960} y={850} text="Even trained pros get anchored" bg={C.amber} k={pop(t, 0.85)} size={28} />
    </Drift>
  ),
  anchor_defense: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M10_victorious" t={t} x={310} y={690} size={700} at={0.1} />
      <Title x={1120} y={140} text="WRITE YOUR RANGE FIRST" color={C.teal} k={pop(t, 0.1)} />
      <S>
        <Ico name="AnchorIron" x={820} y={470} s={1.05} k={pop(t, 0.2)} t={t} />
        <HArrow x={1010} y={470} len={170} p={ramp(t, 0.45, 0.55)} color={C.teal} />
        <Ico name="CleanSlate" x={1380} y={470} s={1.05} k={pop(t, 0.55)} t={t} />
      </S>
      <Tag x={1120} y={840} text="Set independent range before offers" bg={C.teal} k={pop(t, 0.8)} size={28} />
    </Drift>
  ),
  availability_stats: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M02_pointing" t={t} x={320} y={690} size={700} at={0.1} />
      <GlassCard x={640} y={140} w={1120} h={320} k={pop(t, 0.2)} accent={C.amber}>
        <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 22, color: C.amber, letterSpacing: 2, marginBottom: 10 }}>VIRAL SURVIVORSHIP BIAS</div>
        <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 42, color: C.text, marginBottom: 12 }}>One Shortcut Hides 1,000 Fails</div>
        <div style={{ fontFamily: FONT, fontSize: 28, color: C.dim, lineHeight: 1.4 }}>Dramatic overnight wins blind your brain to quiet daily base rates.</div>
      </GlassCard>
      <S><Ico name="VividTv" x={1200} y={660} s={0.95} k={pop(t, 0.45)} t={t} /></S>
      <Tag x={1200} y={875} text="Outliers hide silent failures" bg={C.amber} k={pop(t, 0.75)} size={28} />
    </Drift>
  ),
  denominator_question: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M07_eureka" t={t} x={310} y={690} size={700} at={0.1} />
      <Title x={1120} y={140} text="ALWAYS CHECK DENOMINATOR" color={C.teal} k={pop(t, 0.1)} />
      <S>
        <Ico name="BaseRateGrid" x={820} y={470} s={1.05} k={pop(t, 0.2)} t={t} />
        <HArrow x={1010} y={470} len={170} p={ramp(t, 0.45, 0.55)} color={C.teal} />
        <Ico name="Check" x={1380} y={470} s={1.05} k={pop(t, 0.55)} t={t} />
      </S>
      <Tag x={1120} y={840} text="Out of how many total attempts?" bg={C.teal} k={pop(t, 0.8)} size={28} />
    </Drift>
  ),
  rehook_social_trap: ({ t, d }) => (
    <>
      <Hero n="H4_attribution_spotlight" t={t} d={d} from={1.0} to={1.08} />
      <div style={{ position: "absolute", inset: 0, background: "rgba(15,23,42,0.22)" }} />
      <Drift t={t} d={d}>
        <Tag x={960} y={105} text="LATE RE-HOOK · TRAP 5" bg={C.coral} k={pop(t, 0.15)} size={28} />
        <GlassCard x={110} y={200} w={690} h={340} k={pop(t, 0.3)} accent={C.coral}>
          <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 36, color: C.coral, marginBottom: 14 }}>THE HIDDEN SOCIAL BLAME TRAP</div>
          <div style={{ fontFamily: FONT, fontSize: 28, color: C.text, lineHeight: 1.4 }}>Before the checklist, one final trap quietly poisons teamwork and relationships.</div>
        </GlassCard>
        <Tag x={960} y={870} text="Person vs Invisible Context" bg={C.coral} k={pop(t, 0.55)} size={28} />
      </Drift>
    </>
  ),
  trap5_attribution: ({ t, d }) => (
    <Drift t={t} d={d}>
      <Tag x={960} y={115} text="FUNDAMENTAL ATTRIBUTION ERROR" bg={C.amber} k={pop(t, 0.1)} size={28} />
      <GlassCard x={160} y={230} w={740} h={440} k={pop(t, 0.25)} accent={C.coral}>
        <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 22, color: C.coral, letterSpacing: 2, marginBottom: 10 }}>OTHERS' MISTAKE</div>
        <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 42, color: C.text, marginBottom: 14 }}>Blame Character</div>
        <div style={{ fontFamily: FONT, fontSize: 28, color: C.dim, lineHeight: 1.45 }}>'They are careless or lazy.'</div>
      </GlassCard>
      <GlassCard x={1020} y={230} w={740} h={440} k={pop(t, 0.45)} accent={C.teal}>
        <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 22, color: C.teal, letterSpacing: 2, marginBottom: 10 }}>OUR MISTAKE</div>
        <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 42, color: C.text, marginBottom: 14 }}>Blame Context</div>
        <div style={{ fontFamily: FONT, fontSize: 28, color: C.dim, lineHeight: 1.45 }}>'Traffic and fatigue hit me.'</div>
      </GlassCard>
      <Tag x={960} y={840} text="Asymmetric blame bias" bg={C.teal} k={pop(t, 0.75)} size={28} />
    </Drift>
  ),
  jones_harris_1967: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M02_pointing" t={t} x={310} y={690} size={700} at={0.1} />
      <Title x={1120} y={140} text="JONES & HARRIS (1967)" color={C.amber} k={pop(t, 0.1)} />
      <S>
        <Ico name="CoinEssay" x={820} y={470} s={1.05} k={pop(t, 0.2)} t={t} />
        <HArrow x={1010} y={470} len={170} p={ramp(t, 0.45, 0.55)} color={C.coral} />
        <Ico name="FingerBlame" x={1380} y={470} s={1.05} k={pop(t, 0.55)} t={t} />
      </S>
      <Tag x={1120} y={840} text="Coin-flip essay still judged personal" bg={C.coral} k={pop(t, 0.8)} size={28} />
    </Drift>
  ),
  character_vs_context: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M04_overthinking" t={t} x={320} y={690} size={700} at={0.1} />
      <GlassCard x={640} y={140} w={1120} h={320} k={pop(t, 0.2)} accent={C.coral}>
        <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 22, color: C.coral, letterSpacing: 2, marginBottom: 10 }}>VISUAL CORTEX BLIND SPOT</div>
        <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 42, color: C.text, marginBottom: 12 }}>We See People · Miss Weights</div>
        <div style={{ fontFamily: FONT, fontSize: 28, color: C.dim, lineHeight: 1.4 }}>Eyes lock onto the person moving while missing invisible burdens on their back.</div>
      </GlassCard>
      <S><Ico name="InvisibleBag" x={1200} y={660} s={0.95} k={pop(t, 0.45)} t={t} /></S>
      <Tag x={1200} y={875} text="Hidden constraints go unseen" bg={C.coral} k={pop(t, 0.75)} size={28} />
    </Drift>
  ),
  generous_assumption: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M10_victorious" t={t} x={310} y={690} size={700} at={0.1} />
      <Title x={1120} y={140} text="CONTEXT-FIRST BREATH" color={C.teal} k={pop(t, 0.1)} />
      <S>
        <Ico name="InvisibleBag" x={820} y={470} s={1.05} k={pop(t, 0.2)} t={t} />
        <HArrow x={1010} y={470} len={170} p={ramp(t, 0.45, 0.55)} color={C.teal} />
        <Ico name="Check" x={1380} y={470} s={1.05} k={pop(t, 0.55)} t={t} />
      </S>
      <Tag x={1120} y={840} text="What constraint shaped their day?" bg={C.teal} k={pop(t, 0.8)} size={28} />
    </Drift>
  ),
  hygiene_60s_intro: ({ t, d }) => (
    <>
      <Hero n="H5_hygiene_checklist" t={t} d={d} from={1.0} to={1.08} />
      <div style={{ position: "absolute", inset: 0, background: "rgba(15,23,42,0.22)" }} />
      <Drift t={t} d={d}>
        <Tag x={960} y={105} text="60-SECOND DECISION HYGIENE" bg={C.teal} k={pop(t, 0.15)} size={28} />
        <GlassCard x={110} y={200} w={690} h={340} k={pop(t, 0.3)} accent={C.teal}>
          <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 36, color: C.teal, marginBottom: 14 }}>4 CHECKS BEFORE BIG BETS</div>
          <div style={{ fontFamily: FONT, fontSize: 28, color: C.text, lineHeight: 1.4 }}>Combine all five antidotes into one quick mental hand-wash before major choices.</div>
        </GlassCard>
        <Tag x={960} y={870} text="60s checklist beats 5 traps" bg={C.teal} k={pop(t, 0.55)} size={28} />
      </Drift>
    </>
  ),
  check_1_3: ({ t, d }) => (
    <Drift t={t} d={d}>
      <Tag x={960} y={125} text="CHECKS 1 TO 3" bg={C.teal} k={pop(t, 0.1)} size={28} />
      <S>
        <Ico name="FilterSieve" x={440} y={440} s={0.95} k={pop(t, 0.2)} t={t} />
        <Ico name="CleanSlate" x={960} y={440} s={0.95} k={pop(t, 0.4)} t={t} />
        <Ico name="BaseRateGrid" x={1480} y={440} s={0.95} k={pop(t, 0.6000000000000001)} t={t} />
      </S>
      <Tag x={440} y={665} text="1. Falsify Hunch" bg={C.coral} k={pop(t, 0.3)} size={26} />
      <Tag x={960} y={665} text="2. Clean Slate" bg={C.amber} k={pop(t, 0.5)} size={26} />
      <Tag x={1480} y={665} text="3. Base Rate" bg={C.teal} k={pop(t, 0.7)} size={26} />
      <Tag x={960} y={860} text="Strip ego, sunk cost & anchors" bg={C.amber} k={pop(t, 0.85)} size={28} />
    </Drift>
  ),
  check_4_5: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M10_victorious" t={t} x={310} y={690} size={700} at={0.1} />
      <Title x={1120} y={140} text="CHECK 4 · HIDDEN CONTEXT" color={C.teal} k={pop(t, 0.1)} />
      <S>
        <Ico name="InvisibleBag" x={820} y={470} s={1.05} k={pop(t, 0.2)} t={t} />
        <HArrow x={1010} y={470} len={170} p={ramp(t, 0.45, 0.55)} color={C.teal} />
        <Ico name="HygieneBoard" x={1380} y={470} s={1.05} k={pop(t, 0.55)} t={t} />
      </S>
      <Tag x={1120} y={840} text="60s total bypasses 90% blunders" bg={C.teal} k={pop(t, 0.8)} size={28} />
    </Drift>
  ),
  attribution_self_bias: ({ t, d }) => (
    <Drift t={t} d={d}>
      <Tag x={960} y={115} text="LATE TO MEETING ASYMMETRY" bg={C.amber} k={pop(t, 0.1)} size={28} />
      <GlassCard x={160} y={230} w={740} h={440} k={pop(t, 0.25)} accent={C.teal}>
        <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 22, color: C.teal, letterSpacing: 2, marginBottom: 10 }}>ME LATE</div>
        <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 42, color: C.text, marginBottom: 14 }}>'Traffic Was Insane'</div>
        <div style={{ fontFamily: FONT, fontSize: 28, color: C.dim, lineHeight: 1.45 }}>External excuse comes first.</div>
      </GlassCard>
      <GlassCard x={1020} y={230} w={740} h={440} k={pop(t, 0.45)} accent={C.coral}>
        <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 22, color: C.coral, letterSpacing: 2, marginBottom: 10 }}>TEAMMATE LATE</div>
        <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 42, color: C.text, marginBottom: 14 }}>'They Don't Care'</div>
        <div style={{ fontFamily: FONT, fontSize: 28, color: C.dim, lineHeight: 1.45 }}>Character attack comes first.</div>
      </GlassCard>
      <Tag x={960} y={840} text="Flip the default story" bg={C.coral} k={pop(t, 0.75)} size={28} />
    </Drift>
  ),
  attribution_fix_team: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M10_victorious" t={t} x={320} y={690} size={700} at={0.1} />
      <GlassCard x={640} y={140} w={1120} h={320} k={pop(t, 0.2)} accent={C.teal}>
        <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 22, color: C.teal, letterSpacing: 2, marginBottom: 10 }}>CONSTRUCTIVE FEEDBACK</div>
        <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 42, color: C.text, marginBottom: 12 }}>Ask About Friction First</div>
        <div style={{ fontFamily: FONT, fontSize: 28, color: C.dim, lineHeight: 1.4 }}>Assuming situational constraints keeps teams calm and problem-focused.</div>
      </GlassCard>
      <S><Ico name="InvisibleBag" x={1200} y={660} s={0.95} k={pop(t, 0.45)} t={t} /></S>
      <Tag x={1200} y={875} text="Context-first builds trust" bg={C.teal} k={pop(t, 0.75)} size={28} />
    </Drift>
  ),
  hygiene_pause_habit: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M07_eureka" t={t} x={310} y={690} size={700} at={0.1} />
      <Title x={1120} y={140} text="MENTAL HAND-WASHING" color={C.teal} k={pop(t, 0.1)} />
      <S>
        <Ico name="HygieneBoard" x={820} y={470} s={1.05} k={pop(t, 0.2)} t={t} />
        <HArrow x={1010} y={470} len={170} p={ramp(t, 0.45, 0.55)} color={C.teal} />
        <Ico name="Check" x={1380} y={470} s={1.05} k={pop(t, 0.55)} t={t} />
      </S>
      <Tag x={1120} y={840} text="60s pause prevents costly errors" bg={C.teal} k={pop(t, 0.8)} size={28} />
    </Drift>
  ),
  one_page_card: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M07_eureka" t={t} x={320} y={690} size={700} at={0.1} />
      <GlassCard x={640} y={140} w={1120} h={320} k={pop(t, 0.2)} accent={C.teal}>
        <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 22, color: C.teal, letterSpacing: 2, marginBottom: 10 }}>STICKY NOTE BY MONITOR</div>
        <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 42, color: C.text, marginBottom: 12 }}>Never Rely On Hot Memory</div>
        <div style={{ fontFamily: FONT, fontSize: 28, color: C.dim, lineHeight: 1.4 }}>Keep the 4 checks visible right where big decisions happen.</div>
      </GlassCard>
      <S><Ico name="HygieneBoard" x={1200} y={660} s={0.95} k={pop(t, 0.45)} t={t} /></S>
      <Tag x={1200} y={875} text="Visible card beats memory" bg={C.teal} k={pop(t, 0.75)} size={28} />
    </Drift>
  ),
  s2_complete_map: ({ t, d }) => (
    <>
      <Hero n="H5_hygiene_checklist" t={t} d={d} from={1.0} to={1.08} />
      <div style={{ position: "absolute", inset: 0, background: "rgba(15,23,42,0.22)" }} />
      <Drift t={t} d={d}>
        <Tag x={960} y={105} text="SEASON 2 COMPLETE" bg={C.teal} k={pop(t, 0.15)} size={28} />
        <GlassCard x={110} y={200} w={690} h={340} k={pop(t, 0.3)} accent={C.teal}>
          <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 36, color: C.teal, marginBottom: 14 }}>4 SOCIAL & COGNITIVE GLITCHES</div>
          <div style={{ fontFamily: FONT, fontSize: 28, color: C.text, lineHeight: 1.4 }}>Spotlight Effect · 2 AM Zeigarnik Loops · Dunning-Kruger · 5 Mental Traps.</div>
        </GlassCard>
        <Tag x={960} y={870} text="Season 2 unlocked" bg={C.teal} k={pop(t, 0.55)} size={28} />
      </Drift>
    </>
  ),
  ten_episode_library: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M10_victorious" t={t} x={320} y={690} size={700} at={0.1} />
      <GlassCard x={640} y={140} w={1120} h={320} k={pop(t, 0.2)} accent={C.amber}>
        <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 22, color: C.amber, letterSpacing: 2, marginBottom: 10 }}>EPISODES 01–10 MANUAL</div>
        <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 42, color: C.text, marginBottom: 12 }}>10-Part Brain Operating Guide</div>
        <div style={{ fontFamily: FONT, fontSize: 28, color: C.dim, lineHeight: 1.4 }}>Focus chemistry, habit loops, sleep replay, social calm, and clear decisions.</div>
      </GlassCard>
      <S><Ico name="TenEpCrown" x={1200} y={660} s={0.95} k={pop(t, 0.45)} t={t} /></S>
      <Tag x={1200} y={875} text="10 episodes complete" bg={C.amber} k={pop(t, 0.75)} size={28} />
    </Drift>
  ),
  halo_teaser: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M02_pointing" t={t} x={320} y={690} size={700} at={0.1} />
      <GlassCard x={640} y={140} w={1120} h={320} k={pop(t, 0.2)} accent={C.amber}>
        <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 22, color: C.amber, letterSpacing: 2, marginBottom: 10 }}>3-SECOND TRUST GLITCH</div>
        <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 42, color: C.text, marginBottom: 12 }}>Why One Trait Hijacks Judgment</div>
        <div style={{ fontFamily: FONT, fontSize: 28, color: C.dim, lineHeight: 1.4 }}>Why does a sharp suit or warm smile make a stranger seem smarter and more honest instantly?</div>
      </GlassCard>
      <S><Ico name="HaloRing" x={1200} y={660} s={0.95} k={pop(t, 0.45)} t={t} /></S>
      <Tag x={1200} y={875} text="The Halo Effect illusion" bg={C.amber} k={pop(t, 0.75)} size={28} />
    </Drift>
  ),
  bridge_ep11: ({ t, d }) => (
    <>
      <Hero n="H6_season3_halo_ep11" t={t} d={d} from={1.0} to={1.08} />
      <div style={{ position: "absolute", inset: 0, background: "rgba(15,23,42,0.22)" }} />
      <Drift t={t} d={d}>
        <Tag x={960} y={105} text="NEXT SEASON · EPISODE 11" bg={C.amber} k={pop(t, 0.15)} size={28} />
        <GlassCard x={110} y={200} w={690} h={340} k={pop(t, 0.3)} accent={C.amber}>
          <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 36, color: C.amber, marginBottom: 14 }}>THE HALO EFFECT</div>
          <div style={{ fontFamily: FONT, fontSize: 28, color: C.text, lineHeight: 1.4 }}>How first impressions hijack judgment in 3 seconds—opening Season 3 of CurioShift.</div>
        </GlassCard>
        <Tag x={960} y={870} text="Subscribe for Season 3 →" bg={C.amber} k={pop(t, 0.55)} size={28} />
      </Drift>
    </>
  ),
  s2_arc_recap: ({ t, d }) => (
    <Drift t={t} d={d}>
      <Tag x={960} y={125} text="SEASON 2 RECAP" bg={C.teal} k={pop(t, 0.1)} size={28} />
      <S>
        <Ico name="StageSpotlight" x={440} y={440} s={0.95} k={pop(t, 0.2)} t={t} />
        <Ico name="BrowserTabs" x={960} y={440} s={0.95} k={pop(t, 0.4)} t={t} />
        <Ico name="HygieneBoard" x={1480} y={440} s={0.95} k={pop(t, 0.6000000000000001)} t={t} />
      </S>
      <Tag x={440} y={665} text="EP07 Spotlight" bg={C.coral} k={pop(t, 0.3)} size={26} />
      <Tag x={960} y={665} text="EP08 2 AM Tabs" bg={C.amber} k={pop(t, 0.5)} size={26} />
      <Tag x={1480} y={665} text="EP09-10 Traps" bg={C.teal} k={pop(t, 0.7)} size={26} />
      <Tag x={960} y={860} text="Internal & cognitive hygiene ready" bg={C.amber} k={pop(t, 0.85)} size={28} />
    </Drift>
  ),
  checklist_compound_win: ({ t, d }) => (
    <Drift t={t} d={d}>
      <Title x={960} y={135} text="1-YEAR DECISION HYGIENE PAYOFF" color={C.teal} k={pop(t, 0.1)} />
      <HBar x={260} y={300} w={1400} p={ramp(t, 0.35, 0.85) * 0.9} color={C.teal} label="Impulse Blunders Avoided" val="90%" />
      <HBar x={260} y={480} w={1400} p={ramp(t, 0.6, 0.85) * 0.14} color={C.coral} label="Time Wasted In Dead Bets" val="SHRUNK" />
      <Tag x={960} y={850} text="60s checks compound every quarter" bg={C.teal} k={pop(t, 0.85)} size={28} />
    </Drift>
  ),
  closing_summary_ep10: ({ t, d }) => (
    <Drift t={t} d={d}>
      <Tag x={960} y={125} text="THE 4 ANTI-TRAP QUESTIONS" bg={C.teal} k={pop(t, 0.1)} size={28} />
      <S>
        <Ico name="FilterSieve" x={440} y={440} s={0.95} k={pop(t, 0.2)} t={t} />
        <Ico name="CleanSlate" x={960} y={440} s={0.95} k={pop(t, 0.4)} t={t} />
        <Ico name="BaseRateGrid" x={1480} y={440} s={0.95} k={pop(t, 0.6000000000000001)} t={t} />
      </S>
      <Tag x={440} y={665} text="Falsify" bg={C.coral} k={pop(t, 0.3)} size={26} />
      <Tag x={960} y={665} text="Zero-Base" bg={C.amber} k={pop(t, 0.5)} size={26} />
      <Tag x={1480} y={665} text="Base Rate" bg={C.teal} k={pop(t, 0.7)} size={26} />
      <Tag x={960} y={860} text="4 checks before big bets" bg={C.amber} k={pop(t, 0.85)} size={28} />
    </Drift>
  ),
  season3_door_open: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M07_eureka" t={t} x={310} y={690} size={700} at={0.1} />
      <Title x={1120} y={140} text="TURNING TO SEASON 3" color={C.amber} k={pop(t, 0.1)} />
      <S>
        <Ico name="TenEpCrown" x={820} y={470} s={1.05} k={pop(t, 0.2)} t={t} />
        <HArrow x={1010} y={470} len={170} p={ramp(t, 0.45, 0.55)} color={C.amber} />
        <Ico name="HaloRing" x={1380} y={470} s={1.05} k={pop(t, 0.55)} t={t} />
      </S>
      <Tag x={1120} y={840} text="Persuasion & social impressions" bg={C.amber} k={pop(t, 0.8)} size={28} />
    </Drift>
  ),
};
