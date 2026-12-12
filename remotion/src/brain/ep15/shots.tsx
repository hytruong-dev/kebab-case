// Auto-generated Episode EP15 shots (58 shots) — continuous flow [TASTE-38], Gemini assets [TASTE-35].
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
  hook_reread_four: ({ t, d }) => (
    <>
      <Hero n="H1_scroll_broken_page" t={t} d={d} from={1.0} to={1.08} />
      <div style={{ position: "absolute", inset: 0, background: "rgba(15,23,42,0.22)" }} />
      <Drift t={t} d={d}>
        <Tag x={960} y={105} text="SEASON 3 FINALE · EPISODE 15" bg={C.coral} k={pop(t, 0.15)} size={28} />
        <GlassCard x={110} y={200} w={690} h={340} k={pop(t, 0.3)} accent={C.coral}>
          <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 36, color: C.coral, marginBottom: 14 }}>READ 4 TIMES · ZERO RETENTION</div>
          <div style={{ fontFamily: FONT, fontSize: 28, color: C.text, lineHeight: 1.4 }}>Your eyes scanned every word cleanly—yet twenty seconds later your working memory is empty.</div>
        </GlassCard>
        <Tag x={960} y={870} text="Scroll-broken reading attention" bg={C.coral} k={pop(t, 0.55)} size={28} />
      </Drift>
    </>
  ),
  hook_used_to_devour: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M04_overthinking" t={t} x={310} y={690} size={700} at={0.1} />
      <Title x={1120} y={140} text="BOOKS FEEL LIKE CEMENT NOW" color={C.coral} k={pop(t, 0.1)} />
      <S>
        <Ico name="PaperBookGlow" x={820} y={470} s={1.05} k={pop(t, 0.2)} t={t} />
        <HArrow x={1010} y={470} len={170} p={ramp(t, 0.45, 0.55)} color={C.coral} />
        <Ico name="WetCementBook" x={1380} y={470} s={1.05} k={pop(t, 0.55)} t={t} />
      </S>
      <Tag x={1120} y={840} text="Used to sink into books effortlessly" bg={C.coral} k={pop(t, 0.8)} size={28} />
    </Drift>
  ),
  hook_scroll_circuit: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M03_shocked" t={t} x={310} y={690} size={700} at={0.1} />
      <Title x={1120} y={140} text="DIGITAL DEMENTIA WARNING" color={C.coral} k={pop(t, 0.1)} />
      <S>
        <Ico name="FScanZigzag" x={820} y={470} s={1.05} k={pop(t, 0.2)} t={t} />
        <HArrow x={1010} y={470} len={170} p={ramp(t, 0.45, 0.55)} color={C.coral} />
        <Ico name="BlurParagraph" x={1380} y={470} s={1.05} k={pop(t, 0.55)} t={t} />
      </S>
      <Tag x={1120} y={840} text="Feeds wired shallow F-scanning" bg={C.coral} k={pop(t, 0.8)} size={28} />
    </Drift>
  ),
  hook_promise: ({ t, d }) => (
    <Drift t={t} d={d}>
      <Tag x={960} y={125} text="8 MINUTES · 171,000 READERS + 2-MIN REWIRE" bg={C.teal} k={pop(t, 0.1)} size={28} />
      <S>
        <Ico name="PaperBookGlow" x={440} y={440} s={0.95} k={pop(t, 0.2)} t={t} />
        <Ico name="ClosedBookRecall" x={960} y={440} s={0.95} k={pop(t, 0.4)} t={t} />
        <Ico name="TwoMinDial" x={1480} y={440} s={0.95} k={pop(t, 0.6000000000000001)} t={t} />
      </S>
      <Tag x={440} y={665} text="Paper vs Screen" bg={C.amber} k={pop(t, 0.3)} size={26} />
      <Tag x={960} y={665} text="+50% Testing Effect" bg={C.teal} k={pop(t, 0.5)} size={26} />
      <Tag x={1480} y={665} text="2-Min Rewire" bg={C.sky} k={pop(t, 0.7)} size={26} />
      <Tag x={960} y={860} text="Rebuild focus & recall in 14 days" bg={C.amber} k={pop(t, 0.85)} size={28} />
    </Drift>
  ),
  hook_not_willpower: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M02_pointing" t={t} x={320} y={690} size={700} at={0.1} />
      <GlassCard x={640} y={140} w={1120} h={320} k={pop(t, 0.2)} accent={C.amber}>
        <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 22, color: C.amber, letterSpacing: 2, marginBottom: 10 }}>NEURAL WIRING · NOT GRIT</div>
        <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 42, color: C.text, marginBottom: 12 }}>Trying Harder Fails Pruned Circuits</div>
        <div style={{ fontFamily: FONT, fontSize: 28, color: C.dim, lineHeight: 1.4 }}>Guilt and squinting never fix eye-jump reflexes trained by ten thousand vertical swipes.</div>
      </GlassCard>
      <S><Ico name="FScanZigzag" x={1200} y={660} s={0.95} k={pop(t, 0.45)} t={t} /></S>
      <Tag x={1200} y={875} text="Must retrain reading circuitry" bg={C.amber} k={pop(t, 0.75)} size={28} />
    </Drift>
  ),
  hook_cost_memory: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M15_sleepless" t={t} x={310} y={690} size={700} at={0.1} />
      <Title x={1120} y={140} text="HOURS READ · NOTHING KEPT" color={C.coral} k={pop(t, 0.1)} />
      <S>
        <Ico name="GoogleCloudLeak" x={820} y={470} s={1.05} k={pop(t, 0.2)} t={t} />
        <HArrow x={1010} y={470} len={170} p={ramp(t, 0.45, 0.55)} color={C.coral} />
        <Ico name="BlurParagraph" x={1380} y={470} s={1.05} k={pop(t, 0.55)} t={t} />
      </S>
      <Tag x={1120} y={840} text="15-second working-memory wipe" bg={C.coral} k={pop(t, 0.8)} size={28} />
    </Drift>
  ),
  hook_shelf_unread: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M15_sleepless" t={t} x={270} y={690} size={680} at={0.15} />
      <Title x={960} y={135} text="UNREAD SHELVES VS RETENTION" color={C.coral} k={pop(t, 0.1)} />
      <HBar x={540} y={300} w={1160} p={ramp(t, 0.35, 0.85) * 0.9} color={C.amber} label="Saved Books & Tabs" val="STACKING UP" />
      <HBar x={540} y={480} w={1160} p={ramp(t, 0.6, 0.85) * 0.22} color={C.coral} label="Deep Reading Stamina" val="DROPS AT ¶3" />
      <Tag x={960} y={850} text="Stamina drops by paragraph three" bg={C.coral} k={pop(t, 0.85)} size={28} />
    </Drift>
  ),
  hook_roadmap_rewire: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M07_eureka" t={t} x={320} y={690} size={700} at={0.1} />
      <GlassCard x={640} y={140} w={1120} h={320} k={pop(t, 0.2)} accent={C.teal}>
        <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 22, color: C.teal, letterSpacing: 2, marginBottom: 10 }}>INSIDE READING PLASTICITY</div>
        <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 42, color: C.text, marginBottom: 12 }}>8 Minutes Daily Repairs Recall</div>
        <div style={{ fontFamily: FONT, fontSize: 28, color: C.dim, lineHeight: 1.4 }}>Let's inspect 171,000 readers, the Google Effect, and four zero-pressure fixes.</div>
      </GlassCard>
      <S><Ico name="TwoMinDial" x={1200} y={660} s={0.95} k={pop(t, 0.45)} t={t} /></S>
      <Tag x={1200} y={875} text="171,000-reader evidence" bg={C.teal} k={pop(t, 0.75)} size={28} />
    </Drift>
  ),
  hook_open_loop: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M01_explaining" t={t} x={310} y={690} size={700} at={0.1} />
      <Title x={1120} y={140} text="WHY PAPER + 2 MIN UNLOCK IT" color={C.amber} k={pop(t, 0.1)} />
      <S>
        <Ico name="PaperBookGlow" x={820} y={470} s={1.05} k={pop(t, 0.2)} t={t} />
        <HArrow x={1010} y={470} len={170} p={ramp(t, 0.45, 0.55)} color={C.teal} />
        <Ico name="TwoMinDial" x={1380} y={470} s={1.05} k={pop(t, 0.55)} t={t} />
      </S>
      <Tag x={1120} y={840} text="Rebuild focus circuits cleanly" bg={C.teal} k={pop(t, 0.8)} size={28} />
    </Drift>
  ),
  delgado_2018_meta: ({ t, d }) => (
    <>
      <Hero n="H2_paper_vs_screen" t={t} d={d} from={1.0} to={1.08} />
      <div style={{ position: "absolute", inset: 0, background: "rgba(15,23,42,0.22)" }} />
      <Drift t={t} d={d}>
        <Tag x={960} y={105} text="PABLO DELGADO · META-ANALYSIS (2018)" bg={C.amber} k={pop(t, 0.15)} size={28} />
        <GlassCard x={110} y={200} w={690} h={340} k={pop(t, 0.3)} accent={C.amber}>
          <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 36, color: C.amber, marginBottom: 14 }}>171,000+ READERS TESTED</div>
          <div style={{ fontFamily: FONT, fontSize: 28, color: C.text, lineHeight: 1.4 }}>Across essays and complex explanations, paper readers significantly beat glowing screens.</div>
        </GlassCard>
        <Tag x={960} y={870} text="171,000+ reader study" bg={C.amber} k={pop(t, 0.55)} size={28} />
      </Drift>
    </>
  ),
  paper_wins_deep: ({ t, d }) => (
    <Drift t={t} d={d}>
      <Title x={960} y={135} text="INFORMATIONAL COMPREHENSION" color={C.teal} k={pop(t, 0.1)} />
      <HBar x={260} y={300} w={1400} p={ramp(t, 0.35, 0.85) * 0.86} color={C.teal} label="Printed Paper Pages" val="HIGHER RECALL" />
      <HBar x={260} y={480} w={1400} p={ramp(t, 0.6, 0.85) * 0.48} color={C.coral} label="Digital Screens & Tablets" val="INFERIOR" />
      <Tag x={960} y={850} text="Paper led across deep science texts" bg={C.teal} k={pop(t, 0.85)} size={28} />
    </Drift>
  ),
  screen_inferiority: ({ t, d }) => (
    <Drift t={t} d={d}>
      <Tag x={960} y={115} text="SCREEN INFERIORITY ILLUSION" bg={C.amber} k={pop(t, 0.1)} size={28} />
      <GlassCard x={160} y={230} w={740} h={440} k={pop(t, 0.25)} accent={C.coral}>
        <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 22, color: C.coral, letterSpacing: 2, marginBottom: 10 }}>SCREEN READER GUT</div>
        <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 42, color: C.text, marginBottom: 14 }}>Felt 85% Clear</div>
        <div style={{ fontFamily: FONT, fontSize: 28, color: C.dim, lineHeight: 1.45 }}>Fast visual speed creates false ease.</div>
      </GlassCard>
      <GlassCard x={1020} y={230} w={740} h={440} k={pop(t, 0.45)} accent={C.amber}>
        <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 22, color: C.amber, letterSpacing: 2, marginBottom: 10 }}>ACTUAL RECALL</div>
        <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 42, color: C.text, marginBottom: 14 }}>Shallow Retention</div>
        <div style={{ fontFamily: FONT, fontSize: 28, color: C.dim, lineHeight: 1.45 }}>Fewer causal links survived.</div>
      </GlassCard>
      <Tag x={960} y={840} text="Screens flatter fake mastery" bg={C.amber} k={pop(t, 0.75)} size={28} />
    </Drift>
  ),
  wolf_f_pattern: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M01_explaining" t={t} x={320} y={690} size={700} at={0.1} />
      <GlassCard x={640} y={140} w={1120} h={320} k={pop(t, 0.2)} accent={C.amber}>
        <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 22, color: C.amber, letterSpacing: 2, marginBottom: 10 }}>MARYANNE WOLF · UCLA</div>
        <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 42, color: C.text, marginBottom: 12 }}>Reading Is A Plastic Circuit</div>
        <div style={{ fontFamily: FONT, fontSize: 28, color: C.dim, lineHeight: 1.4 }}>Humans have no birth reading gene—circuits reshape literally around daily habits.</div>
      </GlassCard>
      <S><Ico name="PaperBookGlow" x={1200} y={660} s={0.95} k={pop(t, 0.45)} t={t} /></S>
      <Tag x={1200} y={875} text="Brain adapts to medium used" bg={C.amber} k={pop(t, 0.75)} size={28} />
    </Drift>
  ),
  saccade_jumps: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M06_distracted" t={t} x={310} y={690} size={700} at={0.1} />
      <Title x={1120} y={140} text="F-PATTERN EYE SKIMMING" color={C.coral} k={pop(t, 0.1)} />
      <S>
        <Ico name="FScanZigzag" x={820} y={470} s={1.05} k={pop(t, 0.2)} t={t} />
        <HArrow x={1010} y={470} len={170} p={ramp(t, 0.45, 0.55)} color={C.coral} />
        <Ico name="BlurParagraph" x={1380} y={470} s={1.05} k={pop(t, 0.55)} t={t} />
      </S>
      <Tag x={1120} y={840} text="Eyes jump margins & drop nuance" bg={C.coral} k={pop(t, 0.8)} size={28} />
    </Drift>
  ),
  sparrow_google_2011: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M03_shocked" t={t} x={320} y={690} size={700} at={0.1} />
      <GlassCard x={640} y={140} w={1120} h={320} k={pop(t, 0.2)} accent={C.coral}>
        <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 22, color: C.coral, letterSpacing: 2, marginBottom: 10 }}>BETSY SPARROW · COLUMBIA (2011)</div>
        <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 42, color: C.text, marginBottom: 12 }}>The Google Memory Eraser</div>
        <div style={{ fontFamily: FONT, fontSize: 28, color: C.dim, lineHeight: 1.4 }}>Expecting answers to live searchable online slashes biological encoding instantly.</div>
      </GlassCard>
      <S><Ico name="GoogleCloudLeak" x={1200} y={660} s={0.95} k={pop(t, 0.45)} t={t} /></S>
      <Tag x={1200} y={875} text="Google Effect deletes facts" bg={C.coral} k={pop(t, 0.75)} size={28} />
    </Drift>
  ),
  transactive_outsourcing: ({ t, d }) => (
    <Drift t={t} d={d}>
      <Title x={960} y={135} text="WHERE VS WHAT BRAINS KEPT" color={C.amber} k={pop(t, 0.1)} />
      <HBar x={260} y={300} w={1400} p={ramp(t, 0.35, 0.85) * 0.85} color={C.amber} label="Remembered Which Folder" val="HIGH" />
      <HBar x={260} y={480} w={1400} p={ramp(t, 0.6, 0.85) * 0.28} color={C.coral} label="Remembered Actual Fact" val="DROPPED" />
      <Tag x={960} y={850} text="Brains outsourced content to cloud" bg={C.amber} k={pop(t, 0.85)} size={28} />
    </Drift>
  ),
  no_spindle_tag: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M15_sleepless" t={t} x={310} y={690} size={700} at={0.1} />
      <Title x={1120} y={140} text="NO PAUSE = NO SLEEP TAG" color={C.coral} k={pop(t, 0.1)} />
      <S>
        <Ico name="BlurParagraph" x={820} y={470} s={1.05} k={pop(t, 0.2)} t={t} />
        <HArrow x={1010} y={470} len={170} p={ramp(t, 0.45, 0.55)} color={C.coral} />
        <Ico name="NsdrMoon" x={1380} y={470} s={1.05} k={pop(t, 0.55)} t={t} />
      </S>
      <Tag x={1120} y={840} text="Continuous swiping erases consolidation" bg={C.coral} k={pop(t, 0.8)} size={28} />
    </Drift>
  ),
  paralysis_initiation: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M05_panicked" t={t} x={310} y={690} size={700} at={0.1} />
      <Title x={1120} y={140} text="DENSE CHAPTER PANIC" color={C.coral} k={pop(t, 0.1)} />
      <S>
        <Ico name="WetCementBook" x={820} y={470} s={1.05} k={pop(t, 0.2)} t={t} />
        <HArrow x={1010} y={470} len={170} p={ramp(t, 0.45, 0.55)} color={C.coral} />
        <Ico name="DelayedHill" x={1380} y={470} s={1.05} k={pop(t, 0.55)} t={t} />
      </S>
      <Tag x={1120} y={840} text="Delay discounting spikes dread" bg={C.coral} k={pop(t, 0.8)} size={28} />
    </Drift>
  ),
  reread_illusion: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M04_overthinking" t={t} x={320} y={690} size={700} at={0.1} />
      <GlassCard x={640} y={140} w={1120} h={320} k={pop(t, 0.2)} accent={C.coral}>
        <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 22, color: C.coral, letterSpacing: 2, marginBottom: 10 }}>PASSIVE REREADING TRAP</div>
        <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 42, color: C.text, marginBottom: 12 }}>Familiarity Fools Memory</div>
        <div style={{ fontFamily: FONT, fontSize: 28, color: C.dim, lineHeight: 1.4 }}>Gliding over the same page four times burns effort without building retrieval hooks.</div>
      </GlassCard>
      <S><Ico name="BlurParagraph" x={1200} y={660} s={0.95} k={pop(t, 0.45)} t={t} /></S>
      <Tag x={1200} y={875} text="Passive fluency fools recall" bg={C.coral} k={pop(t, 0.75)} size={28} />
    </Drift>
  ),
  jakob_f_scan_eye: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M04_overthinking" t={t} x={310} y={690} size={700} at={0.1} />
      <Title x={1120} y={140} text="EYE-TRACKER HEATMAP" color={C.coral} k={pop(t, 0.1)} />
      <S>
        <Ico name="FScanZigzag" x={820} y={470} s={1.05} k={pop(t, 0.2)} t={t} />
        <HArrow x={1010} y={470} len={170} p={ramp(t, 0.45, 0.55)} color={C.coral} />
        <Ico name="Cross" x={1380} y={470} s={1.05} k={pop(t, 0.55)} t={t} />
      </S>
      <Tag x={1120} y={840} text="Skips bottom half of paragraphs" bg={C.coral} k={pop(t, 0.8)} size={28} />
    </Drift>
  ),
  patience_atrophy: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M04_overthinking" t={t} x={310} y={690} size={700} at={0.1} />
      <Title x={1120} y={140} text="HOLDING 3 IDEAS AT ONCE" color={C.amber} k={pop(t, 0.1)} />
      <S>
        <Ico name="DelayedHill" x={820} y={470} s={1.05} k={pop(t, 0.2)} t={t} />
        <HArrow x={1010} y={470} len={170} p={ramp(t, 0.45, 0.55)} color={C.amber} />
        <Ico name="WetCementBook" x={1380} y={470} s={1.05} k={pop(t, 0.55)} t={t} />
      </S>
      <Tag x={1120} y={840} text="30s clips atrophy thread stamina" bg={C.amber} k={pop(t, 0.8)} size={28} />
    </Drift>
  ),
  cognitive_offload_myth: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M06_distracted" t={t} x={310} y={690} size={700} at={0.1} />
      <Title x={1120} y={140} text="'READ LATER' BOOKMARK ILLUSION" color={C.coral} k={pop(t, 0.1)} />
      <S>
        <Ico name="GoogleCloudLeak" x={820} y={470} s={1.05} k={pop(t, 0.2)} t={t} />
        <HArrow x={1010} y={470} len={170} p={ramp(t, 0.45, 0.55)} color={C.amber} />
        <Ico name="PaperBookGlow" x={1380} y={470} s={1.05} k={pop(t, 0.55)} t={t} />
      </S>
      <Tag x={1120} y={840} text="Saved links ≠ Biological neurons" bg={C.amber} k={pop(t, 0.8)} size={28} />
    </Drift>
  ),
  circuits_still_plastic: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M07_eureka" t={t} x={310} y={690} size={700} at={0.1} />
      <Title x={1120} y={140} text="SLEEPING CIRCUITS REBUILD FAST" color={C.teal} k={pop(t, 0.1)} />
      <S>
        <Ico name="FourteenDayLadder" x={820} y={470} s={1.05} k={pop(t, 0.2)} t={t} />
        <HArrow x={1010} y={470} len={170} p={ramp(t, 0.45, 0.55)} color={C.teal} />
        <Ico name="PaperBookGlow" x={1380} y={470} s={1.05} k={pop(t, 0.55)} t={t} />
      </S>
      <Tag x={1120} y={840} text="Deep focus heals within 14 days" bg={C.teal} k={pop(t, 0.8)} size={28} />
    </Drift>
  ),
  rehook_repair_possible: ({ t, d }) => (
    <>
      <Hero n="H3_testing_effect_bridge" t={t} d={d} from={1.0} to={1.08} />
      <div style={{ position: "absolute", inset: 0, background: "rgba(15,23,42,0.22)" }} />
      <Drift t={t} d={d}>
        <Tag x={960} y={105} text="RE-HOOK · +50% TESTING EFFECT" bg={C.teal} k={pop(t, 0.15)} size={28} />
        <GlassCard x={110} y={200} w={690} h={340} k={pop(t, 0.3)} accent={C.teal}>
          <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 36, color: C.teal, marginBottom: 14 }}>LEARN FAST WITHOUT CRAMMING</div>
          <div style={{ fontFamily: FONT, fontSize: 28, color: C.text, lineHeight: 1.4 }}>Once you open the page, why does pulling memories OUT once beat re-reading 4 times?</div>
        </GlassCard>
        <Tag x={960} y={870} text="Effortless memory secret" bg={C.teal} k={pop(t, 0.55)} size={28} />
      </Drift>
    </>
  ),
  two_min_friction: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M07_eureka" t={t} x={310} y={690} size={700} at={0.1} />
      <Title x={1120} y={140} text="THE 2-MINUTE FRICTION DROP" color={C.amber} k={pop(t, 0.1)} />
      <S>
        <Ico name="TwoMinDial" x={820} y={470} s={1.05} k={pop(t, 0.2)} t={t} />
        <HArrow x={1010} y={470} len={170} p={ramp(t, 0.45, 0.55)} color={C.teal} />
        <Ico name="PaperBookGlow" x={1380} y={470} s={1.05} k={pop(t, 0.55)} t={t} />
      </S>
      <Tag x={1120} y={840} text="Zero finish goal · Just 02:00 timer" bg={C.teal} k={pop(t, 0.8)} size={28} />
    </Drift>
  ),
  momentum_kicks_in: ({ t, d }) => (
    <Drift t={t} d={d}>
      <Title x={960} y={135} text="RESISTANCE CURVE OVER 2 MIN" color={C.teal} k={pop(t, 0.1)} />
      <HBar x={260} y={300} w={1400} p={ramp(t, 0.35, 0.85) * 0.9} color={C.coral} label="Before Opening Page (0:00)" val="PEAK DREAD" />
      <HBar x={260} y={480} w={1400} p={ramp(t, 0.6, 0.85) * 0.2} color={C.teal} label="Past 120 Seconds (2:00)" val="CURIOSITY" />
      <Tag x={960} y={850} text="Resistance drops sharply after 120s" bg={C.teal} k={pop(t, 0.85)} size={28} />
    </Drift>
  ),
  roediger_testing_2006: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M01_explaining" t={t} x={320} y={690} size={700} at={0.1} />
      <GlassCard x={640} y={140} w={1120} h={320} k={pop(t, 0.2)} accent={C.teal}>
        <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 22, color: C.teal, letterSpacing: 2, marginBottom: 10 }}>ROEDIGER &amp; KARPICKE (2006)</div>
        <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 42, color: C.text, marginBottom: 12 }}>The Retrieval Practice Paradox</div>
        <div style={{ fontFamily: FONT, fontSize: 28, color: C.dim, lineHeight: 1.4 }}>Closing the page briefly to retrieve concepts builds dramatically stronger synapses.</div>
      </GlassCard>
      <S><Ico name="ClosedBookRecall" x={1200} y={660} s={0.95} k={pop(t, 0.45)} t={t} /></S>
      <Tag x={1200} y={875} text="Closed-book recall wins 1-wk test" bg={C.teal} k={pop(t, 0.75)} size={28} />
    </Drift>
  ),
  recall_vs_reread: ({ t, d }) => (
    <Drift t={t} d={d}>
      <Title x={960} y={135} text="RETENTION 1 WEEK LATER" color={C.teal} k={pop(t, 0.1)} />
      <HBar x={260} y={300} w={1400} p={ramp(t, 0.35, 0.85) * 0.88} color={C.teal} label="Read 1× + Active Recall Test" val="~50% HIGHER" />
      <HBar x={260} y={480} w={1400} p={ramp(t, 0.6, 0.85) * 0.42} color={C.coral} label="Re-Read 4 Straight Times" val="FADED FAST" />
      <Tag x={960} y={850} text="1× recall crushed 4× rereading" bg={C.teal} k={pop(t, 0.85)} size={28} />
    </Drift>
  ),
  struggle_is_glue: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M07_eureka" t={t} x={310} y={690} size={700} at={0.1} />
      <Title x={1120} y={140} text="STRAIN GLUES SYNAPSES" color={C.amber} k={pop(t, 0.1)} />
      <S>
        <Ico name="SynapseGlue" x={820} y={470} s={1.05} k={pop(t, 0.2)} t={t} />
        <HArrow x={1010} y={470} len={170} p={ramp(t, 0.45, 0.55)} color={C.amber} />
        <Ico name="ClosedBookRecall" x={1380} y={470} s={1.05} k={pop(t, 0.55)} t={t} />
      </S>
      <Tag x={1120} y={840} text="Retrieval strain thickens myelin" bg={C.amber} k={pop(t, 0.8)} size={28} />
    </Drift>
  ),
  feynman_simplifier: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M10_victorious" t={t} x={310} y={690} size={700} at={0.1} />
      <Title x={1120} y={140} text="FEYNMAN 3-LINE FILTER" color={C.sky} k={pop(t, 0.1)} />
      <S>
        <Ico name="ThreeIndexCards" x={820} y={470} s={1.05} k={pop(t, 0.2)} t={t} />
        <HArrow x={1010} y={470} len={170} p={ramp(t, 0.45, 0.55)} color={C.teal} />
        <Ico name="Check" x={1380} y={470} s={1.05} k={pop(t, 0.55)} t={t} />
      </S>
      <Tag x={1120} y={840} text="Zero jargon · 3 simple lines" bg={C.teal} k={pop(t, 0.8)} size={28} />
    </Drift>
  ),
  spatial_paper_map: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M07_eureka" t={t} x={310} y={690} size={700} at={0.1} />
      <Title x={1120} y={140} text="PHYSICAL PAGE ANCHOR" color={C.teal} k={pop(t, 0.1)} />
      <S>
        <Ico name="SpatialCornerMap" x={820} y={470} s={1.05} k={pop(t, 0.2)} t={t} />
        <HArrow x={1010} y={470} len={170} p={ramp(t, 0.45, 0.55)} color={C.teal} />
        <Ico name="PaperBookGlow" x={1380} y={470} s={1.05} k={pop(t, 0.55)} t={t} />
      </S>
      <Tag x={1120} y={840} text="Hippocampus maps ideas on corners" bg={C.teal} k={pop(t, 0.8)} size={28} />
    </Drift>
  ),
  digital_amnesia_cycle: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M06_distracted" t={t} x={320} y={690} size={700} at={0.1} />
      <GlassCard x={640} y={140} w={1120} h={320} k={pop(t, 0.2)} accent={C.coral}>
        <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 22, color: C.coral, letterSpacing: 2, marginBottom: 10 }}>HIGHLIGHTING ILLUSION</div>
        <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 42, color: C.text, marginBottom: 12 }}>Neon Stripes ≠ Retention</div>
        <div style={{ fontFamily: FONT, fontSize: 28, color: C.dim, lineHeight: 1.4 }}>Highlighting twenty yellow quotes on glass lets readers feel smart with zero recall strain.</div>
      </GlassCard>
      <S><Ico name="FScanZigzag" x={1200} y={660} s={0.95} k={pop(t, 0.45)} t={t} /></S>
      <Tag x={1200} y={875} text="Passive highlights leak memory" bg={C.coral} k={pop(t, 0.75)} size={28} />
    </Drift>
  ),
  attention_span_gym: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M10_victorious" t={t} x={310} y={690} size={700} at={0.1} />
      <Title x={1120} y={140} text="WEIGHTLIFTING FOR PFC" color={C.teal} k={pop(t, 0.1)} />
      <S>
        <Ico name="Dumbbell" x={820} y={470} s={1.05} k={pop(t, 0.2)} t={t} />
        <HArrow x={1010} y={470} len={170} p={ramp(t, 0.45, 0.55)} color={C.teal} />
        <Ico name="PaperBookGlow" x={1380} y={470} s={1.05} k={pop(t, 0.55)} t={t} />
      </S>
      <Tag x={1120} y={840} text="Reclaim focus from feed algorithms" bg={C.teal} k={pop(t, 0.8)} size={28} />
    </Drift>
  ),
  desirable_difficulty: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M02_pointing" t={t} x={320} y={690} size={700} at={0.1} />
      <GlassCard x={640} y={140} w={1120} h={320} k={pop(t, 0.2)} accent={C.amber}>
        <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 22, color: C.amber, letterSpacing: 2, marginBottom: 10 }}>ROBERT BJORK · UCLA</div>
        <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 42, color: C.text, marginBottom: 12 }}>Desirable Difficulty</div>
        <div style={{ fontFamily: FONT, fontSize: 28, color: C.dim, lineHeight: 1.4 }}>Effortful mental retrieval tells your hippocampus a concept is survival-worthy.</div>
      </GlassCard>
      <S><Ico name="SynapseGlue" x={1200} y={660} s={0.95} k={pop(t, 0.45)} t={t} /></S>
      <Tag x={1200} y={875} text="Mild recall strain = glue" bg={C.amber} k={pop(t, 0.75)} size={28} />
    </Drift>
  ),
  spaced_repetition_day: ({ t, d }) => (
    <Drift t={t} d={d}>
      <Tag x={960} y={125} text="DAY 1 · 3 · 7 SPACING LOCK" bg={C.teal} k={pop(t, 0.1)} size={28} />
      <S>
        <Ico name="ThreeIndexCards" x={440} y={440} s={0.95} k={pop(t, 0.2)} t={t} />
        <Ico name="SynapseGlue" x={960} y={440} s={0.95} k={pop(t, 0.4)} t={t} />
        <Ico name="FourteenDayLadder" x={1480} y={440} s={0.95} k={pop(t, 0.6000000000000001)} t={t} />
      </S>
      <Tag x={440} y={665} text="Day 1 Check" bg={C.amber} k={pop(t, 0.3)} size={26} />
      <Tag x={960} y={665} text="Day 3 Bridge" bg={C.sky} k={pop(t, 0.5)} size={26} />
      <Tag x={1480} y={665} text="Day 7 Lock" bg={C.teal} k={pop(t, 0.7)} size={26} />
      <Tag x={960} y={860} text="Three brief checks cement life memory" bg={C.amber} k={pop(t, 0.85)} size={28} />
    </Drift>
  ),
  paper_calm_eyes: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M13_relaxing" t={t} x={310} y={690} size={700} at={0.1} />
      <Title x={1120} y={140} text="MATTE INK STEADIES SACCADES" color={C.teal} k={pop(t, 0.1)} />
      <S>
        <Ico name="PaperBookGlow" x={820} y={470} s={1.05} k={pop(t, 0.2)} t={t} />
        <HArrow x={1010} y={470} len={170} p={ramp(t, 0.45, 0.55)} color={C.teal} />
        <Ico name="PenPacerTrack" x={1380} y={470} s={1.05} k={pop(t, 0.55)} t={t} />
      </S>
      <Tag x={1120} y={840} text="No flicker stabilizes eyes in 2m" bg={C.teal} k={pop(t, 0.8)} size={28} />
    </Drift>
  ),
  sleep_locks_recall: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M13_relaxing" t={t} x={310} y={690} size={700} at={0.1} />
      <Title x={1120} y={140} text="30s SUMMARY → SLEEP TAG" color={C.sky} k={pop(t, 0.1)} />
      <S>
        <Ico name="ClosedBookRecall" x={820} y={470} s={1.05} k={pop(t, 0.2)} t={t} />
        <HArrow x={1010} y={470} len={170} p={ramp(t, 0.45, 0.55)} color={C.teal} />
        <Ico name="NsdrMask" x={1380} y={470} s={1.05} k={pop(t, 0.55)} t={t} />
      </S>
      <Tag x={1120} y={840} text="Sleep spindles cement evening insights" bg={C.teal} k={pop(t, 0.8)} size={28} />
    </Drift>
  ),
  rehook_eight_min: ({ t, d }) => (
    <>
      <Hero n="H4_two_min_pen_pacer" t={t} d={d} from={1.0} to={1.08} />
      <div style={{ position: "absolute", inset: 0, background: "rgba(15,23,42,0.22)" }} />
      <Drift t={t} d={d}>
        <Tag x={960} y={105} text="LATE RE-HOOK · 8-MIN REWIRE" bg={C.teal} k={pop(t, 0.15)} size={28} />
        <GlassCard x={110} y={200} w={690} h={340} k={pop(t, 0.3)} accent={C.teal}>
          <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 36, color: C.teal, marginBottom: 14 }}>4 STEPS YOU CAN START TONIGHT</div>
          <div style={{ fontFamily: FONT, fontSize: 28, color: C.text, lineHeight: 1.4 }}>Even after years of broken attention, eight quiet daily minutes restore reading flow.</div>
        </GlassCard>
        <Tag x={960} y={870} text="The 8-Min Daily Rewire" bg={C.teal} k={pop(t, 0.55)} size={28} />
      </Drift>
    </>
  ),
  step1_phone_exile: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M07_eureka" t={t} x={310} y={690} size={700} at={0.1} />
      <Title x={1120} y={140} text="RULE 1 · TWO-WALL PHONE EXILE" color={C.teal} k={pop(t, 0.1)} />
      <S>
        <Ico name="HallwayWallPhone" x={820} y={470} s={1.05} k={pop(t, 0.2)} t={t} />
        <HArrow x={1010} y={470} len={170} p={ramp(t, 0.45, 0.55)} color={C.teal} />
        <Ico name="TwoMinDial" x={1380} y={470} s={1.05} k={pop(t, 0.55)} t={t} />
      </S>
      <Tag x={1120} y={840} text="30m AM or 20m PM phone-free" bg={C.teal} k={pop(t, 0.8)} size={28} />
    </Drift>
  ),
  baseline_silence_heal: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M13_relaxing" t={t} x={320} y={690} size={700} at={0.1} />
      <GlassCard x={640} y={140} w={1120} h={320} k={pop(t, 0.2)} accent={C.teal}>
        <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 22, color: C.teal, letterSpacing: 2, marginBottom: 10 }}>SENSITIVITY RECOVERY</div>
        <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 42, color: C.text, marginBottom: 12 }}>Starves Cheap Distraction</div>
        <div style={{ fontFamily: FONT, fontSize: 28, color: C.dim, lineHeight: 1.4 }}>Removing 2-second dopamine noise quickly restores quiet pleasure for slower pages.</div>
      </GlassCard>
      <S><Ico name="HallwayWallPhone" x={1200} y={660} s={0.95} k={pop(t, 0.45)} t={t} /></S>
      <Tag x={1200} y={875} text="Quiet air restores focus fuel" bg={C.teal} k={pop(t, 0.75)} size={28} />
    </Drift>
  ),
  step2_two_min_open: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M07_eureka" t={t} x={310} y={690} size={700} at={0.1} />
      <Title x={1120} y={140} text="RULE 2 · 02:00 + PEN PACER" color={C.amber} k={pop(t, 0.1)} />
      <S>
        <Ico name="TwoMinDial" x={820} y={470} s={1.05} k={pop(t, 0.2)} t={t} />
        <HArrow x={1010} y={470} len={170} p={ramp(t, 0.45, 0.55)} color={C.amber} />
        <Ico name="PenPacerTrack" x={1380} y={470} s={1.05} k={pop(t, 0.55)} t={t} />
      </S>
      <Tag x={1120} y={840} text="Smooth pen glides below lines" bg={C.amber} k={pop(t, 0.8)} size={28} />
    </Drift>
  ),
  pen_pacer_cuts_f: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M02_pointing" t={t} x={320} y={690} size={700} at={0.1} />
      <GlassCard x={640} y={140} w={1120} h={320} k={pop(t, 0.2)} accent={C.amber}>
        <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 22, color: C.amber, letterSpacing: 2, marginBottom: 10 }}>KILL F-SCAN EYE LEAPS</div>
        <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 42, color: C.text, marginBottom: 12 }}>Physical Pointer Locks Focus</div>
        <div style={{ fontFamily: FONT, fontSize: 28, color: C.dim, lineHeight: 1.4 }}>Guiding a steady pen nib underneath printed ink physically blocks skipped margins.</div>
      </GlassCard>
      <S><Ico name="PenPacerTrack" x={1200} y={660} s={0.95} k={pop(t, 0.45)} t={t} /></S>
      <Tag x={1200} y={875} text="Pen pacing stops F-scanning" bg={C.amber} k={pop(t, 0.75)} size={28} />
    </Drift>
  ),
  step3_close_page_recall: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M10_victorious" t={t} x={310} y={690} size={700} at={0.1} />
      <Title x={1120} y={140} text="RULE 3 · 10s CLOSED RECALL" color={C.teal} k={pop(t, 0.1)} />
      <S>
        <Ico name="ClosedBookRecall" x={820} y={470} s={1.05} k={pop(t, 0.2)} t={t} />
        <HArrow x={1010} y={470} len={170} p={ramp(t, 0.45, 0.55)} color={C.teal} />
        <Ico name="SynapseGlue" x={1380} y={470} s={1.05} k={pop(t, 0.55)} t={t} />
      </S>
      <Tag x={1120} y={840} text="Look away · Summarize core claim" bg={C.teal} k={pop(t, 0.8)} size={28} />
    </Drift>
  ),
  margin_three_words: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M10_victorious" t={t} x={320} y={690} size={700} at={0.1} />
      <GlassCard x={640} y={140} w={1120} h={320} k={pop(t, 0.2)} accent={C.teal}>
        <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 22, color: C.teal, letterSpacing: 2, marginBottom: 10 }}>THREE-WORD MARGIN TAG</div>
        <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 42, color: C.text, marginBottom: 12 }}>Active Semantic Encoding</div>
        <div style={{ fontFamily: FONT, fontSize: 28, color: C.dim, lineHeight: 1.4 }}>Jotting three crisp words by the margin locks logic deep inside recall circuitry.</div>
      </GlassCard>
      <S><Ico name="MarginPencil" x={1200} y={660} s={0.95} k={pop(t, 0.45)} t={t} /></S>
      <Tag x={1200} y={875} text="3 margin words > highlighting" bg={C.teal} k={pop(t, 0.75)} size={28} />
    </Drift>
  ),
  step4_morning_teachback: ({ t, d }) => (
    <>
      <Hero n="H5_feynman_clarity_sun" t={t} d={d} from={1.0} to={1.08} />
      <div style={{ position: "absolute", inset: 0, background: "rgba(15,23,42,0.22)" }} />
      <Drift t={t} d={d}>
        <Tag x={960} y={105} text="RULE 4 · MORNING TEACH-BACK" bg={C.amber} k={pop(t, 0.15)} size={28} />
        <GlassCard x={110} y={200} w={690} h={340} k={pop(t, 0.3)} accent={C.amber}>
          <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 36, color: C.amber, marginBottom: 14 }}>60-SECOND FEYNMAN CHECK</div>
          <div style={{ fontFamily: FONT, fontSize: 28, color: C.text, lineHeight: 1.4 }}>Explain one insight out loud over morning coffee without peeking at notes first.</div>
        </GlassCard>
        <Tag x={960} y={870} text="Teach once · Keep forever" bg={C.amber} k={pop(t, 0.55)} size={28} />
      </Drift>
    </>
  ),
  fourteen_day_climb: ({ t, d }) => (
    <Drift t={t} d={d}>
      <Title x={960} y={135} text="14-DAY READING REWIRE CLIMB" color={C.teal} k={pop(t, 0.1)} />
      <HBar x={260} y={300} w={1400} p={ramp(t, 0.35, 0.85) * 0.55} color={C.amber} label="Days 1–7 (Zero Pressure)" val="8 MIN/DAY" />
      <HBar x={260} y={480} w={1400} p={ramp(t, 0.6, 0.85) * 0.92} color={C.teal} label="Day 14 Smooth Deep Focus" val="EFFORTLESS" />
      <Tag x={960} y={850} text="Stamina stabilizes smoothly by Week 2" bg={C.teal} k={pop(t, 0.85)} size={28} />
    </Drift>
  ),
  smart_fast_compound: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M10_victorious" t={t} x={320} y={690} size={700} at={0.1} />
      <GlassCard x={640} y={140} w={1120} h={320} k={pop(t, 0.2)} accent={C.amber}>
        <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 22, color: C.amber, letterSpacing: 2, marginBottom: 10 }}>ORIGINAL SYNTHESIS EDGE</div>
        <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 42, color: C.text, marginBottom: 12 }}>Depth Crushes Skimmers</div>
        <div style={{ fontFamily: FONT, fontSize: 28, color: C.dim, lineHeight: 1.4 }}>Retaining clear long-form architecture lets you connect ideas algorithms miss.</div>
      </GlassCard>
      <S><Ico name="Season3Compass" x={1200} y={660} s={0.95} k={pop(t, 0.45)} t={t} /></S>
      <Tag x={1200} y={875} text="Depth compounds yearly" bg={C.amber} k={pop(t, 0.75)} size={28} />
    </Drift>
  ),
  environment_bookmark: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M10_victorious" t={t} x={310} y={690} size={700} at={0.1} />
      <Title x={1120} y={140} text="OPEN BOOK BY COFFEE" color={C.amber} k={pop(t, 0.1)} />
      <S>
        <Ico name="CoffeeCup" x={820} y={470} s={1.05} k={pop(t, 0.2)} t={t} />
        <HArrow x={1010} y={470} len={170} p={ramp(t, 0.45, 0.55)} color={C.amber} />
        <Ico name="PaperBookGlow" x={1380} y={470} s={1.05} k={pop(t, 0.55)} t={t} />
      </S>
      <Tag x={1120} y={840} text="0-second morning initiation friction" bg={C.amber} k={pop(t, 0.8)} size={28} />
    </Drift>
  ),
  no_highlight_until_end: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M07_eureka" t={t} x={310} y={690} size={700} at={0.1} />
      <Title x={1120} y={140} text="READ PAGE · MARK ONE GEM" color={C.teal} k={pop(t, 0.1)} />
      <S>
        <Ico name="PenPacerTrack" x={820} y={470} s={1.05} k={pop(t, 0.2)} t={t} />
        <HArrow x={1010} y={470} len={170} p={ramp(t, 0.45, 0.55)} color={C.teal} />
        <Ico name="MarginPencil" x={1380} y={470} s={1.05} k={pop(t, 0.55)} t={t} />
      </S>
      <Tag x={1120} y={840} text="Read holistically before marking" bg={C.teal} k={pop(t, 0.8)} size={28} />
    </Drift>
  ),
  weekly_synthesis_page: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M10_victorious" t={t} x={310} y={690} size={700} at={0.1} />
      <Title x={1120} y={140} text="SUNDAY 3-NOTE SYNTHESIS" color={C.amber} k={pop(t, 0.1)} />
      <S>
        <Ico name="ThreeIndexCards" x={820} y={470} s={1.05} k={pop(t, 0.2)} t={t} />
        <HArrow x={1010} y={470} len={170} p={ramp(t, 0.45, 0.55)} color={C.teal} />
        <Ico name="SpatialCornerMap" x={1380} y={470} s={1.05} k={pop(t, 0.55)} t={t} />
      </S>
      <Tag x={1120} y={840} text="Compounding life knowledge bank" bg={C.teal} k={pop(t, 0.8)} size={28} />
    </Drift>
  ),
  twenty_four_hour_proof: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M07_eureka" t={t} x={310} y={690} size={700} at={0.1} />
      <Title x={1120} y={140} text="TEST 8 PAGES TONIGHT" color={C.teal} k={pop(t, 0.1)} />
      <S>
        <Ico name="PaperBookGlow" x={820} y={470} s={1.05} k={pop(t, 0.2)} t={t} />
        <HArrow x={1010} y={470} len={170} p={ramp(t, 0.45, 0.55)} color={C.teal} />
        <Ico name="Check" x={1380} y={470} s={1.05} k={pop(t, 0.55)} t={t} />
      </S>
      <Tag x={1120} y={840} text="Tomorrow recall surprises you" bg={C.teal} k={pop(t, 0.8)} size={28} />
    </Drift>
  ),
  season3_complete_win: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M10_victorious" t={t} x={310} y={690} size={700} at={0.1} />
      <Title x={1120} y={140} text="PERMANENT MEMORY BACK" color={C.teal} k={pop(t, 0.1)} />
      <S>
        <Ico name="SynapseGlue" x={820} y={470} s={1.05} k={pop(t, 0.2)} t={t} />
        <HArrow x={1010} y={470} len={170} p={ramp(t, 0.45, 0.55)} color={C.teal} />
        <Ico name="FourteenDayLadder" x={1380} y={470} s={1.05} k={pop(t, 0.55)} t={t} />
      </S>
      <Tag x={1120} y={840} text="Scrolling fog loses its grip" bg={C.teal} k={pop(t, 0.8)} size={28} />
    </Drift>
  ),
  s3_halo_to_rewire: ({ t, d }) => (
    <Drift t={t} d={d}>
      <Tag x={960} y={125} text="SEASON 3 · PART 1 & 2" bg={C.teal} k={pop(t, 0.1)} size={28} />
      <S>
        <Ico name="HaloLens" x={440} y={440} s={0.95} k={pop(t, 0.2)} t={t} />
        <Ico name="CrowdConform" x={960} y={440} s={0.95} k={pop(t, 0.4)} t={t} />
        <Ico name="BatteryHundred" x={1480} y={440} s={0.95} k={pop(t, 0.6000000000000001)} t={t} />
      </S>
      <Tag x={440} y={665} text="EP11 Halo Power" bg={C.amber} k={pop(t, 0.3)} size={26} />
      <Tag x={960} y={665} text="EP12 Herd Shield" bg={C.coral} k={pop(t, 0.5)} size={26} />
      <Tag x={1480} y={665} text="EP13 Real Rest" bg={C.teal} k={pop(t, 0.7)} size={26} />
      <Tag x={960} y={860} text="Social clarity & nervous reset" bg={C.amber} k={pop(t, 0.85)} size={28} />
    </Drift>
  ),
  s3_rest_and_gifted: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M07_eureka" t={t} x={310} y={690} size={700} at={0.1} />
      <Title x={1120} y={140} text="SEASON 3 · PART 4 & 5" color={C.teal} k={pop(t, 0.1)} />
      <S>
        <Ico name="SparkBulb" x={820} y={470} s={1.05} k={pop(t, 0.2)} t={t} />
        <HArrow x={1010} y={470} len={170} p={ramp(t, 0.45, 0.55)} color={C.amber} />
        <Ico name="PaperBookGlow" x={1380} y={470} s={1.05} k={pop(t, 0.55)} t={t} />
      </S>
      <Tag x={1120} y={840} text="EP14 Unfreeze · EP15 Deep Memory" bg={C.amber} k={pop(t, 0.8)} size={28} />
    </Drift>
  ),
  s3_rewire_capstone: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M10_victorious" t={t} x={320} y={690} size={700} at={0.1} />
      <GlassCard x={640} y={140} w={1120} h={320} k={pop(t, 0.2)} accent={C.amber}>
        <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 22, color: C.amber, letterSpacing: 2, marginBottom: 10 }}>5 TOOLS SNAP INTO PLACE</div>
        <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 42, color: C.text, marginBottom: 12 }}>Quiet Unshakable Mind</div>
        <div style={{ fontFamily: FONT, fontSize: 28, color: C.dim, lineHeight: 1.4 }}>From 2-second status calibration to 14-day memory rewire—every lever connects cleanly.</div>
      </GlassCard>
      <S><Ico name="Season3Compass" x={1200} y={660} s={0.95} k={pop(t, 0.45)} t={t} /></S>
      <Tag x={1200} y={875} text="5-Part Season 3 Operating System" bg={C.amber} k={pop(t, 0.75)} size={28} />
    </Drift>
  ),
  calm_mind_finale: ({ t, d }) => (
    <Drift t={t} d={d}>
      <Title x={960} y={135} text="SEASON 3 COMPLETE IMPACT" color={C.teal} k={pop(t, 0.1)} />
      <HBar x={260} y={300} w={1400} p={ramp(t, 0.35, 0.85) * 0.94} color={C.teal} label="Social · Energy · Focus Clarity" val="CALIBRATED" />
      <HBar x={260} y={480} w={1400} p={ramp(t, 0.6, 0.85) * 0.14} color={C.coral} label="Shallow Friction & Fog" val="MINIMAL" />
      <Tag x={960} y={850} text="Full mind manual locked in" bg={C.teal} k={pop(t, 0.85)} size={28} />
    </Drift>
  ),
  s3_mega_blueprint: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M10_victorious" t={t} x={310} y={690} size={700} at={0.1} />
      <Title x={1120} y={140} text="UNIFIED HUMAN MANUAL" color={C.amber} k={pop(t, 0.1)} />
      <S>
        <Ico name="Season3Compass" x={820} y={470} s={1.05} k={pop(t, 0.2)} t={t} />
        <HArrow x={1010} y={470} len={170} p={ramp(t, 0.45, 0.55)} color={C.amber} />
        <Ico name="TenEpCrown" x={1380} y={470} s={1.05} k={pop(t, 0.55)} t={t} />
      </S>
      <Tag x={1120} y={840} text="Complete Season 3 Mega-Guide" bg={C.amber} k={pop(t, 0.8)} size={28} />
    </Drift>
  ),
  bridge_s3_outro: ({ t, d }) => (
    <>
      <Hero n="H6_season3_atlas_gold" t={t} d={d} from={1.0} to={1.08} />
      <div style={{ position: "absolute", inset: 0, background: "rgba(15,23,42,0.22)" }} />
      <Drift t={t} d={d}>
        <Tag x={960} y={105} text="SEASON 3 COMPLETE · CURIO SHIFT" bg={C.amber} k={pop(t, 0.15)} size={28} />
        <GlassCard x={110} y={200} w={690} h={340} k={pop(t, 0.3)} accent={C.amber}>
          <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 36, color: C.amber, marginBottom: 14 }}>SUBSCRIBE FOR SEASON 3 MEGA-FILM</div>
          <div style={{ fontFamily: FONT, fontSize: 28, color: C.text, lineHeight: 1.4 }}>Comment below which one of these five tools you are running tonight—see you soon!</div>
        </GlassCard>
        <Tag x={960} y={870} text="Subscribe · Watch Season 3 ↓" bg={C.amber} k={pop(t, 0.55)} size={28} />
      </Drift>
    </>
  ),
};
