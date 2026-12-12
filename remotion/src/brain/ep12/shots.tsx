// Auto-generated Episode EP12 shots (57 shots) — continuous flow [TASTE-38], Gemini assets [TASTE-35].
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
  hook_six_fingers: ({ t, d }) => (
    <>
      <Hero n="H1_six_wrong_fingers" t={t} d={d} from={1.0} to={1.08} />
      <div style={{ position: "absolute", inset: 0, background: "rgba(15,23,42,0.22)" }} />
      <Drift t={t} d={d}>
        <Tag x={960} y={105} text="SOCIAL CONFORMITY SHOCK" bg={C.coral} k={pop(t, 0.15)} size={28} />
        <GlassCard x={110} y={200} w={690} h={340} k={pop(t, 0.3)} accent={C.coral}>
          <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 36, color: C.coral, marginBottom: 14 }}>6 STRANGERS · 1 OBVIOUS LIE</div>
          <div style={{ fontFamily: FONT, fontSize: 28, color: C.text, lineHeight: 1.4 }}>All six look at a clearly mismatched line and calmly claim every line matches.</div>
        </GlassCard>
        <Tag x={960} y={870} text="Obvious eye test goes wrong" bg={C.coral} k={pop(t, 0.55)} size={28} />
      </Drift>
    </>
  ),
  hook_say_yes: ({ t, d }) => (
    <Drift t={t} d={d}>
      <Title x={960} y={135} text="SOLOMON ASCH FINDING" color={C.coral} k={pop(t, 0.1)} />
      <HBar x={260} y={300} w={1400} p={ramp(t, 0.35, 0.85) * 0.75} color={C.coral} label="Matched Group's Wrong Lie ≥1×" val="75%" />
      <HBar x={260} y={480} w={1400} p={ramp(t, 0.6, 0.85) * 0.25} color={C.teal} label="Resisted Every Single Trial" val="25%" />
      <Tag x={960} y={850} text="3 out of 4 bowed against eyesight" bg={C.coral} k={pop(t, 0.85)} size={28} />
    </Drift>
  ),
  hook_not_cowardice: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M03_shocked" t={t} x={310} y={690} size={700} at={0.1} />
      <Title x={1120} y={140} text="NOT JUST POLITENESS" color={C.coral} k={pop(t, 0.1)} />
      <S>
        <Ico name="CrowdConform" x={820} y={470} s={1.05} k={pop(t, 0.2)} t={t} />
        <HArrow x={1010} y={470} len={170} p={ramp(t, 0.45, 0.55)} color={C.coral} />
        <Ico name="OpticWarp" x={1380} y={470} s={1.05} k={pop(t, 0.55)} t={t} />
      </S>
      <Tag x={1120} y={840} text="fMRI: Pressure warps visual cortex" bg={C.coral} k={pop(t, 0.8)} size={28} />
    </Drift>
  ),
  hook_promise: ({ t, d }) => (
    <Drift t={t} d={d}>
      <Tag x={960} y={125} text="EPISODE 12 · ASCH + EMORY + STANFORD" bg={C.teal} k={pop(t, 0.1)} size={28} />
      <S>
        <Ico name="AschCards" x={440} y={440} s={0.95} k={pop(t, 0.2)} t={t} />
        <Ico name="TinyPostcard" x={960} y={440} s={0.95} k={pop(t, 0.4)} t={t} />
        <Ico name="IsolatedMirror" x={1480} y={440} s={0.95} k={pop(t, 0.6000000000000001)} t={t} />
      </S>
      <Tag x={440} y={665} text="75% Herd Yield" bg={C.coral} k={pop(t, 0.3)} size={26} />
      <Tag x={960} y={665} text="17% → 76% Trap" bg={C.amber} k={pop(t, 0.5)} size={26} />
      <Tag x={1480} y={665} text="4 Truth Shields" bg={C.teal} k={pop(t, 0.7)} size={26} />
      <Tag x={960} y={860} text="Protect independent judgment anywhere" bg={C.amber} k={pop(t, 0.85)} size={28} />
    </Drift>
  ),
  hook_daily_nudges: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M06_distracted" t={t} x={310} y={690} size={700} at={0.1} />
      <Title x={1120} y={140} text="EVERYDAY BANDWAGONS" color={C.amber} k={pop(t, 0.1)} />
      <S>
        <Ico name="LikeSwarm" x={820} y={470} s={1.05} k={pop(t, 0.2)} t={t} />
        <HArrow x={1010} y={470} len={170} p={ramp(t, 0.45, 0.55)} color={C.coral} />
        <Ico name="TinyPostcard" x={1380} y={470} s={1.05} k={pop(t, 0.55)} t={t} />
      </S>
      <Tag x={1120} y={840} text="Feeds & pitches exploit this daily" bg={C.coral} k={pop(t, 0.8)} size={28} />
    </Drift>
  ),
  hook_cost_autonomy: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M15_sleepless" t={t} x={270} y={690} size={680} at={0.15} />
      <Title x={960} y={135} text="OUTSOURCED COMMON SENSE" color={C.coral} k={pop(t, 0.1)} />
      <HBar x={540} y={300} w={1160} p={ramp(t, 0.35, 0.85) * 0.85} color={C.coral} label="Post-Meeting Regret" val="HIGH" />
      <HBar x={540} y={480} w={1160} p={ramp(t, 0.6, 0.85) * 0.22} color={C.amber} label="Independent Conviction" val="SHRUNK" />
      <Tag x={960} y={850} text="Regret arrives when crowd leaves" bg={C.coral} k={pop(t, 0.85)} size={28} />
    </Drift>
  ),
  hook_office_table: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M04_overthinking" t={t} x={320} y={690} size={700} at={0.1} />
      <GlassCard x={640} y={140} w={1120} h={320} k={pop(t, 0.2)} accent={C.coral}>
        <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 22, color: C.coral, letterSpacing: 2, marginBottom: 10 }}>MODERN WORKPLACE PARADOX</div>
        <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 42, color: C.text, marginBottom: 12 }}>Polite Silence Kills Bad Plans</div>
        <div style={{ fontFamily: FONT, fontSize: 28, color: C.dim, lineHeight: 1.4 }}>Clever engineers nod along smoothly while knowing a shared timeline is unrealistic.</div>
      </GlassCard>
      <S><Ico name="SilentBallot" x={1200} y={660} s={0.95} k={pop(t, 0.45)} t={t} /></S>
      <Tag x={1200} y={875} text="Silence fakes fake consensus" bg={C.coral} k={pop(t, 0.75)} size={28} />
    </Drift>
  ),
  hook_roadmap_herd: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M07_eureka" t={t} x={320} y={690} size={700} at={0.1} />
      <GlassCard x={640} y={140} w={1120} h={320} k={pop(t, 0.2)} accent={C.teal}>
        <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 22, color: C.teal, letterSpacing: 2, marginBottom: 10 }}>DECODING HERD PRESSURE</div>
        <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 42, color: C.text, marginBottom: 12 }}>Why Groups Bend Sight &amp; Logic</div>
        <div style={{ fontFamily: FONT, fontSize: 28, color: C.dim, lineHeight: 1.4 }}>Let's inspect three classic labs exposing crowd compliance and invisible micro-yes traps.</div>
      </GlassCard>
      <S><Ico name="AschCards" x={1200} y={660} s={0.95} k={pop(t, 0.45)} t={t} /></S>
      <Tag x={1200} y={875} text="Classic social psychology labs" bg={C.teal} k={pop(t, 0.75)} size={28} />
    </Drift>
  ),
  hook_open_loop: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M02_pointing" t={t} x={310} y={690} size={700} at={0.1} />
      <Title x={1120} y={140} text="1951 EYE TEST SURPRISE" color={C.amber} k={pop(t, 0.1)} />
      <S>
        <Ico name="AschCards" x={820} y={470} s={1.05} k={pop(t, 0.2)} t={t} />
        <HArrow x={1010} y={470} len={170} p={ramp(t, 0.45, 0.55)} color={C.coral} />
        <Ico name="SeventyFiveRing" x={1380} y={470} s={1.05} k={pop(t, 0.55)} t={t} />
      </S>
      <Tag x={1120} y={840} text="1 card broke independent reason" bg={C.coral} k={pop(t, 0.8)} size={28} />
    </Drift>
  ),
  asch_1951: ({ t, d }) => (
    <>
      <Hero n="H1_six_wrong_fingers" t={t} d={d} from={1.0} to={1.08} />
      <div style={{ position: "absolute", inset: 0, background: "rgba(15,23,42,0.22)" }} />
      <Drift t={t} d={d}>
        <Tag x={960} y={105} text="SOLOMON ASCH · SWARTHMORE (1951)" bg={C.amber} k={pop(t, 0.15)} size={28} />
        <GlassCard x={110} y={200} w={690} h={340} k={pop(t, 0.3)} accent={C.amber}>
          <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 36, color: C.amber, marginBottom: 14 }}>THE FAKE VISION EXPERIMENT</div>
          <div style={{ fontFamily: FONT, fontSize: 28, color: C.text, lineHeight: 1.4 }}>Seven paid actors announced absurd wrong answers before the lone real volunteer spoke.</div>
        </GlassCard>
        <Tag x={960} y={870} text="Classic 1951 Swarthmore study" bg={C.amber} k={pop(t, 0.55)} size={28} />
      </Drift>
    </>
  ),
  three_lines_test: ({ t, d }) => (
    <Drift t={t} d={d}>
      <Tag x={960} y={115} text="ALONE VS INSIDE GROUP" bg={C.amber} k={pop(t, 0.1)} size={28} />
      <GlassCard x={160} y={230} w={740} h={440} k={pop(t, 0.25)} accent={C.teal}>
        <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 22, color: C.teal, letterSpacing: 2, marginBottom: 10 }}>CONTROL GROUP ALONE</div>
        <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 42, color: C.text, marginBottom: 14 }}>99% Accurate</div>
        <div style={{ fontFamily: FONT, fontSize: 28, color: C.dim, lineHeight: 1.45 }}>Line length was painfully obvious solo.</div>
      </GlassCard>
      <GlassCard x={1020} y={230} w={740} h={440} k={pop(t, 0.45)} accent={C.coral}>
        <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 22, color: C.coral, letterSpacing: 2, marginBottom: 10 }}>7 ACTORS IN ROOM</div>
        <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 42, color: C.text, marginBottom: 14 }}>75% Bowed Once</div>
        <div style={{ fontFamily: FONT, fontSize: 28, color: C.dim, lineHeight: 1.45 }}>Smart adults echoed false letters out loud.</div>
      </GlassCard>
      <Tag x={960} y={840} text="Truth wasn't hard · Isolation was" bg={C.coral} k={pop(t, 0.75)} size={28} />
    </Drift>
  ),
  confederates_lie: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M03_shocked" t={t} x={310} y={690} size={700} at={0.1} />
      <Title x={1120} y={140} text="SEVEN ACTORS · 12 TRIALS" color={C.coral} k={pop(t, 0.1)} />
      <S>
        <Ico name="CrowdConform" x={820} y={470} s={1.05} k={pop(t, 0.2)} t={t} />
        <HArrow x={1010} y={470} len={170} p={ramp(t, 0.45, 0.55)} color={C.coral} />
        <Ico name="AschCards" x={1380} y={470} s={1.05} k={pop(t, 0.55)} t={t} />
      </S>
      <Tag x={1120} y={840} text="Peer consensus pushed falsehood" bg={C.coral} k={pop(t, 0.8)} size={28} />
    </Drift>
  ),
  seventy_five_stat: ({ t, d }) => (
    <Drift t={t} d={d}>
      <Title x={960} y={135} text="ASCH CONFORMITY BREAKDOWN" color={C.coral} k={pop(t, 0.1)} />
      <HBar x={260} y={300} w={1400} p={ramp(t, 0.35, 0.85) * 0.75} color={C.coral} label="Yielded At Least Once" val="75%" />
      <HBar x={260} y={480} w={1400} p={ramp(t, 0.6, 0.85) * 0.37} color={C.amber} label="Total Wrong Conformity Rate" val="37%" />
      <Tag x={960} y={850} text="Social gaze crushed solo accuracy" bg={C.coral} k={pop(t, 0.85)} size={28} />
    </Drift>
  ),
  one_ally_cuts_80: ({ t, d }) => (
    <Drift t={t} d={d}>
      <Title x={960} y={135} text="THE ONE-ALLY MIRACLE" color={C.teal} k={pop(t, 0.1)} />
      <HBar x={260} y={300} w={1400} p={ramp(t, 0.35, 0.85) * 0.8} color={C.coral} label="Unanimous Wrong Crowd" val="37% ERROR" />
      <HBar x={260} y={480} w={1400} p={ramp(t, 0.6, 0.85) * 0.16} color={C.teal} label="With 1 Honest Dissenter" val="DROPPED 80%" />
      <Tag x={960} y={850} text="1 lone ally slashed error by 80%" bg={C.teal} k={pop(t, 0.85)} size={28} />
    </Drift>
  ),
  darley_latane_smoke: ({ t, d }) => (
    <>
      <Hero n="H2_smoke_room_crowd" t={t} d={d} from={1.0} to={1.08} />
      <div style={{ position: "absolute", inset: 0, background: "rgba(15,23,42,0.22)" }} />
      <Drift t={t} d={d}>
        <Tag x={960} y={105} text="DARLEY & LATANÉ (1968)" bg={C.coral} k={pop(t, 0.15)} size={28} />
        <GlassCard x={110} y={200} w={690} h={340} k={pop(t, 0.3)} accent={C.coral}>
          <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 36, color: C.coral, marginBottom: 14 }}>THE SMOKE-FILLED WAITING ROOM</div>
          <div style={{ fontFamily: FONT, fontSize: 28, color: C.text, lineHeight: 1.4 }}>White smoke curled beneath the door while two calm actors pretended nothing happened.</div>
        </GlassCard>
        <Tag x={960} y={870} text="Bystander diffusion shock" bg={C.coral} k={pop(t, 0.55)} size={28} />
      </Drift>
    </>
  ),
  smoke_stat_compare: ({ t, d }) => (
    <Drift t={t} d={d}>
      <Title x={960} y={135} text="WHO REPORTED THICK ROOM SMOKE?" color={C.coral} k={pop(t, 0.1)} />
      <HBar x={260} y={300} w={1400} p={ramp(t, 0.35, 0.85) * 0.75} color={C.teal} label="Waiting Completely Alone" val="75% ACTED" />
      <HBar x={260} y={480} w={1400} p={ramp(t, 0.6, 0.85) * 0.1} color={C.coral} label="Sitting With 2 Calm Actors" val="ONLY 10%" />
      <Tag x={960} y={850} text="Crowd calmness froze 90% of people" bg={C.coral} k={pop(t, 0.85)} size={28} />
    </Drift>
  ),
  pluralistic_ignorance: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M04_overthinking" t={t} x={310} y={690} size={700} at={0.1} />
      <Title x={1120} y={140} text="PLURALISTIC IGNORANCE" color={C.amber} k={pop(t, 0.1)} />
      <S>
        <Ico name="SmokeDoor" x={820} y={470} s={1.05} k={pop(t, 0.2)} t={t} />
        <HArrow x={1010} y={470} len={170} p={ramp(t, 0.45, 0.55)} color={C.coral} />
        <Ico name="CrowdConform" x={1380} y={470} s={1.05} k={pop(t, 0.55)} t={t} />
      </S>
      <Tag x={1120} y={840} text="Everyone fakes calm checking others" bg={C.coral} k={pop(t, 0.8)} size={28} />
    </Drift>
  ),
  social_proof_shortcut: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M01_explaining" t={t} x={310} y={690} size={700} at={0.1} />
      <Title x={1120} y={140} text="SOCIAL PROOF SHORTCUT" color={C.amber} k={pop(t, 0.1)} />
      <S>
        <Ico name="LikeSwarm" x={820} y={470} s={1.05} k={pop(t, 0.2)} t={t} />
        <HArrow x={1010} y={470} len={170} p={ramp(t, 0.45, 0.55)} color={C.amber} />
        <Ico name="HeuristicBolt" x={1380} y={470} s={1.05} k={pop(t, 0.55)} t={t} />
      </S>
      <Tag x={1120} y={840} text="Crowd volume stands in for proof" bg={C.amber} k={pop(t, 0.8)} size={28} />
    </Drift>
  ),
  echo_chamber_digital: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M06_distracted" t={t} x={310} y={690} size={700} at={0.1} />
      <Title x={1120} y={140} text="STADIUM CONSENSUS IN FEEDS" color={C.coral} k={pop(t, 0.1)} />
      <S>
        <Ico name="LikeSwarm" x={820} y={470} s={1.05} k={pop(t, 0.2)} t={t} />
        <HArrow x={1010} y={470} len={170} p={ramp(t, 0.45, 0.55)} color={C.coral} />
        <Ico name="ScrollFeed" x={1380} y={470} s={1.05} k={pop(t, 0.55)} t={t} />
      </S>
      <Tag x={1120} y={840} text="Like counts hijack early reading" bg={C.coral} k={pop(t, 0.8)} size={28} />
    </Drift>
  ),
  public_vs_private: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M07_eureka" t={t} x={320} y={690} size={700} at={0.1} />
      <GlassCard x={640} y={140} w={1120} h={320} k={pop(t, 0.2)} accent={C.teal}>
        <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 22, color: C.teal, letterSpacing: 2, marginBottom: 10 }}>PRIVATE PAPER VOTE TEST</div>
        <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 42, color: C.text, marginBottom: 12 }}>Written Votes Erased Errors</div>
        <div style={{ fontFamily: FONT, fontSize: 28, color: C.dim, lineHeight: 1.4 }}>Allowing volunteers to write privately instead of speaking aloud cut conformity fast.</div>
      </GlassCard>
      <S><Ico name="SilentBallot" x={1200} y={660} s={0.95} k={pop(t, 0.45)} t={t} /></S>
      <Tag x={1200} y={875} text="Visibility drove the yield" bg={C.teal} k={pop(t, 0.75)} size={28} />
    </Drift>
  ),
  groupthink_janis: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M02_pointing" t={t} x={320} y={690} size={700} at={0.1} />
      <GlassCard x={640} y={140} w={1120} h={320} k={pop(t, 0.2)} accent={C.amber}>
        <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 22, color: C.amber, letterSpacing: 2, marginBottom: 10 }}>IRVING JANIS · YALE</div>
        <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 42, color: C.text, marginBottom: 12 }}>Cohesive Teams Silence Doubt</div>
        <div style={{ fontFamily: FONT, fontSize: 28, color: C.dim, lineHeight: 1.4 }}>Smart committees quietly punish dissenters to preserve warm superficial harmony.</div>
      </GlassCard>
      <S><Ico name="CrowdConform" x={1200} y={660} s={0.95} k={pop(t, 0.45)} t={t} /></S>
      <Tag x={1200} y={875} text="Groupthink hides giant risks" bg={C.amber} k={pop(t, 0.75)} size={28} />
    </Drift>
  ),
  algorithmic_conformity: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M04_overthinking" t={t} x={320} y={690} size={700} at={0.1} />
      <GlassCard x={640} y={140} w={1120} h={320} k={pop(t, 0.2)} accent={C.coral}>
        <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 22, color: C.coral, letterSpacing: 2, marginBottom: 10 }}>DIGITAL WOODEN TABLE</div>
        <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 42, color: C.text, marginBottom: 12 }}>Comment Consensus Warps Eyes</div>
        <div style={{ fontFamily: FONT, fontSize: 28, color: C.dim, lineHeight: 1.4 }}>Reading 200 identical top comments frames opposing facts as weird automatically.</div>
      </GlassCard>
      <S><Ico name="LikeSwarm" x={1200} y={660} s={0.95} k={pop(t, 0.45)} t={t} /></S>
      <Tag x={1200} y={875} text="Feeds mimic live peer pressure" bg={C.coral} k={pop(t, 0.75)} size={28} />
    </Drift>
  ),
  rehook_creepy_scan: ({ t, d }) => (
    <>
      <Hero n="H3_berns_fmri_warp" t={t} d={d} from={1.0} to={1.08} />
      <div style={{ position: "absolute", inset: 0, background: "rgba(15,23,42,0.22)" }} />
      <Drift t={t} d={d}>
        <Tag x={960} y={105} text="RE-HOOK · GREGORY BERNS (2005)" bg={C.coral} k={pop(t, 0.15)} size={28} />
        <GlassCard x={110} y={200} w={690} h={340} k={pop(t, 0.3)} accent={C.coral}>
          <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 36, color: C.coral, marginBottom: 14 }}>PRETENDING OR SEEING FALSELY?</div>
          <div style={{ fontFamily: FONT, fontSize: 28, color: C.text, lineHeight: 1.4 }}>Brain scans settled whether volunteers faked agreement or literally saw distorted reality.</div>
        </GlassCard>
        <Tag x={960} y={870} text="Inside the conforming brain" bg={C.coral} k={pop(t, 0.55)} size={28} />
      </Drift>
    </>
  ),
  berns_2005_fmri: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M03_shocked" t={t} x={310} y={690} size={700} at={0.1} />
      <Title x={1120} y={140} text="EMORY fMRI SCAN (2005)" color={C.coral} k={pop(t, 0.1)} />
      <S>
        <Ico name="OpticWarp" x={820} y={470} s={1.05} k={pop(t, 0.2)} t={t} />
        <HArrow x={1010} y={470} len={170} p={ramp(t, 0.45, 0.55)} color={C.coral} />
        <Ico name="AmygdalaFlare" x={1380} y={470} s={1.05} k={pop(t, 0.55)} t={t} />
      </S>
      <Tag x={1120} y={840} text="Scanned live during peer pressure" bg={C.coral} k={pop(t, 0.8)} size={28} />
    </Drift>
  ),
  visual_cortex_warp: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M03_shocked" t={t} x={320} y={690} size={700} at={0.1} />
      <GlassCard x={640} y={140} w={1120} h={320} k={pop(t, 0.2)} accent={C.coral}>
        <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 22, color: C.coral, letterSpacing: 2, marginBottom: 10 }}>PARIETAL &amp; OCCIPITAL SHIFT</div>
        <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 42, color: C.text, marginBottom: 12 }}>Perception Twisted Visually</div>
        <div style={{ fontFamily: FONT, fontSize: 28, color: C.dim, lineHeight: 1.4 }}>When conforming, sensory brain circuits—not merely polite speech—re-rendered shapes.</div>
      </GlassCard>
      <S><Ico name="OpticWarp" x={1200} y={660} s={0.95} k={pop(t, 0.45)} t={t} /></S>
      <Tag x={1200} y={875} text="Peers altered literal perception" bg={C.coral} k={pop(t, 0.75)} size={28} />
    </Drift>
  ),
  amygdala_pain_stand: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M15_sleepless" t={t} x={310} y={690} size={700} at={0.1} />
      <Title x={1120} y={140} text="STANDING ALONE HURTS" color={C.coral} k={pop(t, 0.1)} />
      <S>
        <Ico name="LoneAlly" x={820} y={470} s={1.05} k={pop(t, 0.2)} t={t} />
        <HArrow x={1010} y={470} len={170} p={ramp(t, 0.45, 0.55)} color={C.coral} />
        <Ico name="AmygdalaFlare" x={1380} y={470} s={1.05} k={pop(t, 0.55)} t={t} />
      </S>
      <Tag x={1120} y={840} text="Right amygdala spiked on dissent" bg={C.coral} k={pop(t, 0.8)} size={28} />
    </Drift>
  ),
  ancient_banishment: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M02_pointing" t={t} x={320} y={690} size={700} at={0.1} />
      <GlassCard x={640} y={140} w={1120} h={320} k={pop(t, 0.2)} accent={C.coral}>
        <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 22, color: C.coral, letterSpacing: 2, marginBottom: 10 }}>ANCESTRAL BANISHMENT CODE</div>
        <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 42, color: C.text, marginBottom: 12 }}>Exile Equaled Predator Death</div>
        <div style={{ fontFamily: FONT, fontSize: 28, color: C.dim, lineHeight: 1.4 }}>To deep mammalian circuits, defying your band triggers raw physical danger alarms.</div>
      </GlassCard>
      <S><Ico name="AmygdalaFlare" x={1200} y={660} s={0.95} k={pop(t, 0.45)} t={t} /></S>
      <Tag x={1200} y={875} text="Exile panic drives compliance" bg={C.coral} k={pop(t, 0.75)} size={28} />
    </Drift>
  ),
  foot_in_door_1966: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M01_explaining" t={t} x={310} y={690} size={700} at={0.1} />
      <Title x={1120} y={140} text="FREEDMAN & FRASER (1966)" color={C.amber} k={pop(t, 0.1)} />
      <S>
        <Ico name="TinyPostcard" x={820} y={470} s={1.05} k={pop(t, 0.2)} t={t} />
        <HArrow x={1010} y={470} len={170} p={ramp(t, 0.45, 0.55)} color={C.amber} />
        <Ico name="SteppingLadder" x={1380} y={470} s={1.05} k={pop(t, 0.55)} t={t} />
      </S>
      <Tag x={1120} y={840} text="Stanford Foot-in-the-Door trap" bg={C.amber} k={pop(t, 0.8)} size={28} />
    </Drift>
  ),
  safe_driving_stat: ({ t, d }) => (
    <Drift t={t} d={d}>
      <Title x={960} y={135} text="UGLY FRONT-LAWN BILLBOARD ASK" color={C.coral} k={pop(t, 0.1)} />
      <HBar x={260} y={300} w={1400} p={ramp(t, 0.35, 0.85) * 0.17} color={C.coral} label="Cold Strangers Asked Directly" val="17% YES" />
      <HBar x={260} y={480} w={1400} p={ramp(t, 0.6, 0.85) * 0.76} color={C.teal} label="After Tiny Window Card First" val="76% YES" />
      <Tag x={960} y={850} text="Tiny yes boosted big yes 4.5×" bg={C.coral} k={pop(t, 0.85)} size={28} />
    </Drift>
  ),
  tiny_card_ladder: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M04_overthinking" t={t} x={310} y={690} size={700} at={0.1} />
      <Title x={1120} y={140} text="3-INCH CARD → GIANT SIGN" color={C.amber} k={pop(t, 0.1)} />
      <S>
        <Ico name="TinyPostcard" x={820} y={470} s={1.05} k={pop(t, 0.2)} t={t} />
        <HArrow x={1010} y={470} len={170} p={ramp(t, 0.45, 0.55)} color={C.coral} />
        <Ico name="SteppingLadder" x={1380} y={470} s={1.05} k={pop(t, 0.55)} t={t} />
      </S>
      <Tag x={1120} y={840} text="Small yes builds commitment lock" bg={C.coral} k={pop(t, 0.8)} size={28} />
    </Drift>
  ),
  consistency_trap: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M02_pointing" t={t} x={310} y={690} size={700} at={0.1} />
      <Title x={1120} y={140} text="IDENTITY CONSISTENCY LOCK" color={C.amber} k={pop(t, 0.1)} />
      <S>
        <Ico name="SteppingLadder" x={820} y={470} s={1.05} k={pop(t, 0.2)} t={t} />
        <HArrow x={1010} y={470} len={170} p={ramp(t, 0.45, 0.55)} color={C.coral} />
        <Ico name="Lock" x={1380} y={470} s={1.05} k={pop(t, 0.55)} t={t} />
      </S>
      <Tag x={1120} y={840} text="'I'm a helper' locks next demands" bg={C.coral} k={pop(t, 0.8)} size={28} />
    </Drift>
  ),
  reciprocity_guilt: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M04_overthinking" t={t} x={320} y={690} size={700} at={0.1} />
      <GlassCard x={640} y={140} w={1120} h={320} k={pop(t, 0.2)} accent={C.coral}>
        <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 22, color: C.coral, letterSpacing: 2, marginBottom: 10 }}>GUILT + URGENCY COMBO</div>
        <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 42, color: C.text, marginBottom: 12 }}>Polite Brains Pay Friction Tax</div>
        <div style={{ fontFamily: FONT, fontSize: 28, color: C.dim, lineHeight: 1.4 }}>Unasked freebies plus 'everyone joined' guilt extract yeses you wanted to refuse.</div>
      </GlassCard>
      <S><Ico name="FakeDeadline" x={1200} y={660} s={0.95} k={pop(t, 0.45)} t={t} /></S>
      <Tag x={1200} y={875} text="Unearned guilt steers bad bets" bg={C.coral} k={pop(t, 0.75)} size={28} />
    </Drift>
  ),
  critical_thinking_decay: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M15_sleepless" t={t} x={310} y={690} size={700} at={0.1} />
      <Title x={1120} y={140} text="REFLEX REPLACES JUDGMENT" color={C.coral} k={pop(t, 0.1)} />
      <S>
        <Ico name="CrowdConform" x={820} y={470} s={1.05} k={pop(t, 0.2)} t={t} />
        <HArrow x={1010} y={470} len={170} p={ramp(t, 0.45, 0.55)} color={C.coral} />
        <Ico name="Cross" x={1380} y={470} s={1.05} k={pop(t, 0.55)} t={t} />
      </S>
      <Tag x={1120} y={840} text="Repeated herd clicks dull System 2" bg={C.coral} k={pop(t, 0.8)} size={28} />
    </Drift>
  ),
  bandwagon_pricing: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M06_distracted" t={t} x={320} y={690} size={700} at={0.1} />
      <GlassCard x={640} y={140} w={1120} h={320} k={pop(t, 0.2)} accent={C.coral}>
        <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 22, color: C.coral, letterSpacing: 2, marginBottom: 10 }}>FAKE SCARCITY COUNTERS</div>
        <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 42, color: C.text, marginBottom: 12 }}>'84 People Viewing Right Now'</div>
        <div style={{ fontFamily: FONT, fontSize: 28, color: C.dim, lineHeight: 1.4 }}>Blinking checkout banners simulate crowded rooms to push unthinking impulse clicks.</div>
      </GlassCard>
      <S><Ico name="LikeSwarm" x={1200} y={660} s={0.95} k={pop(t, 0.45)} t={t} /></S>
      <Tag x={1200} y={875} text="Digital social proof pressure" bg={C.coral} k={pop(t, 0.75)} size={28} />
    </Drift>
  ),
  door_in_face_pair: ({ t, d }) => (
    <Drift t={t} d={d}>
      <Tag x={960} y={115} text="TWO PERSUASION LADDERS" bg={C.amber} k={pop(t, 0.1)} size={28} />
      <GlassCard x={160} y={230} w={740} h={440} k={pop(t, 0.25)} accent={C.amber}>
        <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 22, color: C.amber, letterSpacing: 2, marginBottom: 10 }}>FOOT-IN-THE-DOOR</div>
        <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 42, color: C.text, marginBottom: 14 }}>Tiny → Huge</div>
        <div style={{ fontFamily: FONT, fontSize: 28, color: C.dim, lineHeight: 1.45 }}>Say yes to 3-in card, later sign billboard.</div>
      </GlassCard>
      <GlassCard x={1020} y={230} w={740} h={440} k={pop(t, 0.45)} accent={C.coral}>
        <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 22, color: C.coral, letterSpacing: 2, marginBottom: 10 }}>DOOR-IN-THE-FACE</div>
        <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 42, color: C.text, marginBottom: 14 }}>Huge → Smaller</div>
        <div style={{ fontFamily: FONT, fontSize: 28, color: C.dim, lineHeight: 1.45 }}>Refuse absurd favor, guilt accepts real ask.</div>
      </GlassCard>
      <Tag x={960} y={840} text="Contrast steers automatic compliance" bg={C.coral} k={pop(t, 0.75)} size={28} />
    </Drift>
  ),
  false_urgency_bell: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M05_panicked" t={t} x={310} y={690} size={700} at={0.1} />
      <Title x={1120} y={140} text="10-SECOND COUNTDOWN TRAP" color={C.coral} k={pop(t, 0.1)} />
      <S>
        <Ico name="FakeDeadline" x={820} y={470} s={1.05} k={pop(t, 0.2)} t={t} />
        <HArrow x={1010} y={470} len={170} p={ramp(t, 0.45, 0.55)} color={C.coral} />
        <Ico name="Clock" x={1380} y={470} s={1.05} k={pop(t, 0.55)} t={t} />
      </S>
      <Tag x={1120} y={840} text="Urgency skips prefrontal review" bg={C.coral} k={pop(t, 0.8)} size={28} />
    </Drift>
  ),
  rehook_how_defend: ({ t, d }) => (
    <>
      <Hero n="H4_shield_four_check" t={t} d={d} from={1.0} to={1.08} />
      <div style={{ position: "absolute", inset: 0, background: "rgba(15,23,42,0.22)" }} />
      <Drift t={t} d={d}>
        <Tag x={960} y={105} text="LATE RE-HOOK · 4 SHIELDS" bg={C.teal} k={pop(t, 0.15)} size={28} />
        <GlassCard x={110} y={200} w={690} h={340} k={pop(t, 0.3)} accent={C.teal}>
          <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 36, color: C.teal, marginBottom: 14 }}>PROTECT INDEPENDENT JUDGMENT</div>
          <div style={{ fontFamily: FONT, fontSize: 28, color: C.text, lineHeight: 1.4 }}>How to spot subtle manipulation in seconds without becoming cynical or hostile.</div>
        </GlassCard>
        <Tag x={960} y={870} text="4 clean anti-herd shields" bg={C.teal} k={pop(t, 0.55)} size={28} />
      </Drift>
    </>
  ),
  shield1_isolated_truth: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M07_eureka" t={t} x={310} y={690} size={700} at={0.1} />
      <Title x={1120} y={140} text="SHIELD 1 · ISOLATED TRUTH" color={C.teal} k={pop(t, 0.1)} />
      <S>
        <Ico name="IsolatedMirror" x={820} y={470} s={1.05} k={pop(t, 0.2)} t={t} />
        <HArrow x={1010} y={470} len={170} p={ramp(t, 0.45, 0.55)} color={C.teal} />
        <Ico name="Check" x={1380} y={470} s={1.05} k={pop(t, 0.55)} t={t} />
      </S>
      <Tag x={1120} y={840} text="Ask: Would I pick this alone?" bg={C.teal} k={pop(t, 0.8)} size={28} />
    </Drift>
  ),
  erase_like_counts: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M02_pointing" t={t} x={320} y={690} size={700} at={0.1} />
      <GlassCard x={640} y={140} w={1120} h={320} k={pop(t, 0.2)} accent={C.teal}>
        <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 22, color: C.teal, letterSpacing: 2, marginBottom: 10 }}>MENTALLY MUTE APPLAUSE</div>
        <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 42, color: C.text, marginBottom: 12 }}>Strip Out Viral Counters</div>
        <div style={{ fontFamily: FONT, fontSize: 28, color: C.dim, lineHeight: 1.4 }}>Remove likes, view badges, and nods to judge bare evidence cleanly on paper.</div>
      </GlassCard>
      <S><Ico name="SilentBallot" x={1200} y={660} s={0.95} k={pop(t, 0.45)} t={t} /></S>
      <Tag x={1200} y={875} text="Facts without crowd volume" bg={C.teal} k={pop(t, 0.75)} size={28} />
    </Drift>
  ),
  shield2_step_ladder: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M10_victorious" t={t} x={310} y={690} size={700} at={0.1} />
      <Title x={1120} y={140} text="SHIELD 2 · SEVER THE LADDER" color={C.teal} k={pop(t, 0.1)} />
      <S>
        <Ico name="CutLadder" x={820} y={470} s={1.05} k={pop(t, 0.2)} t={t} />
        <HArrow x={1010} y={470} len={170} p={ramp(t, 0.45, 0.55)} color={C.teal} />
        <Ico name="TinyPostcard" x={1380} y={470} s={1.05} k={pop(t, 0.55)} t={t} />
      </S>
      <Tag x={1120} y={840} text="Judge Request #2 from zero" bg={C.teal} k={pop(t, 0.8)} size={28} />
    </Drift>
  ),
  pre_suasion_check: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M10_victorious" t={t} x={320} y={690} size={700} at={0.1} />
      <GlassCard x={640} y={140} w={1120} h={320} k={pop(t, 0.2)} accent={C.teal}>
        <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 22, color: C.teal, letterSpacing: 2, marginBottom: 10 }}>CLEAN LADDER BREAK</div>
        <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 42, color: C.text, marginBottom: 12 }}>'Today's Ask Doesn't Fit'</div>
        <div style={{ fontFamily: FONT, fontSize: 28, color: C.dim, lineHeight: 1.4 }}>Appreciate step one cleanly while treating any escalated step as brand new.</div>
      </GlassCard>
      <S><Ico name="CutLadder" x={1200} y={660} s={0.95} k={pop(t, 0.45)} t={t} /></S>
      <Tag x={1200} y={875} text="Breaks Foot-in-the-Door lock" bg={C.teal} k={pop(t, 0.75)} size={28} />
    </Drift>
  ),
  shield3_24h_quarantine: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M07_eureka" t={t} x={310} y={690} size={700} at={0.1} />
      <Title x={1120} y={140} text="SHIELD 3 · 24H QUARANTINE" color={C.teal} k={pop(t, 0.1)} />
      <S>
        <Ico name="TwentyFourClock" x={820} y={470} s={1.05} k={pop(t, 0.2)} t={t} />
        <HArrow x={1010} y={470} len={170} p={ramp(t, 0.45, 0.55)} color={C.teal} />
        <Ico name="FakeDeadline" x={1380} y={470} s={1.05} k={pop(t, 0.55)} t={t} />
      </S>
      <Tag x={1120} y={840} text="Decide high-stakes asks offline" bg={C.teal} k={pop(t, 0.8)} size={28} />
    </Drift>
  ),
  time_cools_amygdala: ({ t, d }) => (
    <Drift t={t} d={d}>
      <Title x={960} y={135} text="AMGYDALA COOLING OUTSIDE ROOM" color={C.teal} k={pop(t, 0.1)} />
      <HBar x={260} y={300} w={1400} p={ramp(t, 0.35, 0.85) * 0.86} color={C.coral} label="Live Crowd Threat Flare" val="PEAK HEAT" />
      <HBar x={260} y={480} w={1400} p={ramp(t, 0.6, 0.85) * 0.18} color={C.teal} label="20 Min Quiet Walk Later" val="COOLED" />
      <Tag x={960} y={850} text="Leaving room resets calm logic" bg={C.teal} k={pop(t, 0.85)} size={28} />
    </Drift>
  ),
  shield4_first_dissenter: ({ t, d }) => (
    <>
      <Hero n="H5_one_ally_unlock" t={t} d={d} from={1.0} to={1.08} />
      <div style={{ position: "absolute", inset: 0, background: "rgba(15,23,42,0.22)" }} />
      <Drift t={t} d={d}>
        <Tag x={960} y={105} text="SHIELD 4 · ONE HONEST QUESTION" bg={C.teal} k={pop(t, 0.15)} size={28} />
        <GlassCard x={110} y={200} w={690} h={340} k={pop(t, 0.3)} accent={C.teal}>
          <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 36, color: C.teal, marginBottom: 14 }}>BECOME THE ROOM'S ALLY</div>
          <div style={{ fontFamily: FONT, fontSize: 28, color: C.text, lineHeight: 1.4 }}>'What evidence would break our plan?' frees half a quiet room to think clearly.</div>
        </GlassCard>
        <Tag x={960} y={870} text="1 calm question frees consensus" bg={C.teal} k={pop(t, 0.55)} size={28} />
      </Drift>
    </>
  ),
  asch_ally_power: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M10_victorious" t={t} x={310} y={690} size={700} at={0.1} />
      <Title x={1120} y={140} text="1 VOICE CUTS ERROR 80%" color={C.teal} k={pop(t, 0.1)} />
      <S>
        <Ico name="LoneAlly" x={820} y={470} s={1.05} k={pop(t, 0.2)} t={t} />
        <HArrow x={1010} y={470} len={170} p={ramp(t, 0.45, 0.55)} color={C.teal} />
        <Ico name="TruthMegaphone" x={1380} y={470} s={1.05} k={pop(t, 0.55)} t={t} />
      </S>
      <Tag x={1120} y={840} text="Silence breaks pluralistic ignorance" bg={C.teal} k={pop(t, 0.8)} size={28} />
    </Drift>
  ),
  steelman_no_aggression: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M10_victorious" t={t} x={310} y={690} size={700} at={0.1} />
      <Title x={1120} y={140} text="CURIOUS QUESTION > SARCASM" color={C.teal} k={pop(t, 0.1)} />
      <S>
        <Ico name="TruthMegaphone" x={820} y={470} s={1.05} k={pop(t, 0.2)} t={t} />
        <HArrow x={1010} y={470} len={170} p={ramp(t, 0.45, 0.55)} color={C.teal} />
        <Ico name="GratitudeBadge" x={1380} y={470} s={1.05} k={pop(t, 0.55)} t={t} />
      </S>
      <Tag x={1120} y={840} text="Warm questions win peers over" bg={C.teal} k={pop(t, 0.8)} size={28} />
    </Drift>
  ),
  write_before_vote: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M07_eureka" t={t} x={310} y={690} size={700} at={0.1} />
      <Title x={1120} y={140} text="SILENT NOTE BEFORE VOTE" color={C.teal} k={pop(t, 0.1)} />
      <S>
        <Ico name="SilentBallot" x={820} y={470} s={1.05} k={pop(t, 0.2)} t={t} />
        <HArrow x={1010} y={470} len={170} p={ramp(t, 0.45, 0.55)} color={C.teal} />
        <Ico name="Check" x={1380} y={470} s={1.05} k={pop(t, 0.55)} t={t} />
      </S>
      <Tag x={1120} y={840} text="Prevents loud first-speaker anchor" bg={C.teal} k={pop(t, 0.8)} size={28} />
    </Drift>
  ),
  pre_commit_notebook: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M01_explaining" t={t} x={320} y={690} size={700} at={0.1} />
      <GlassCard x={640} y={140} w={1120} h={320} k={pop(t, 0.2)} accent={C.teal}>
        <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 22, color: C.teal, letterSpacing: 2, marginBottom: 10 }}>WRITTEN CRITERIA CHECKLIST</div>
        <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 42, color: C.text, marginBottom: 12 }}>Score Pitches Offline</div>
        <div style={{ fontFamily: FONT, fontSize: 28, color: C.dim, lineHeight: 1.4 }}>Check big buys or commitments against three rules written when totally calm.</div>
      </GlassCard>
      <S><Ico name="SilentBallot" x={1200} y={660} s={0.95} k={pop(t, 0.45)} t={t} /></S>
      <Tag x={1200} y={875} text="Pre-written math resists pressure" bg={C.teal} k={pop(t, 0.75)} size={28} />
    </Drift>
  ),
  red_team_habit: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M07_eureka" t={t} x={320} y={690} size={700} at={0.1} />
      <GlassCard x={640} y={140} w={1120} h={320} k={pop(t, 0.2)} accent={C.amber}>
        <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 22, color: C.amber, letterSpacing: 2, marginBottom: 10 }}>ROTATING DEVIL'S ADVOCATE</div>
        <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 42, color: C.text, marginBottom: 12 }}>Make Dissent Official Safety</div>
        <div style={{ fontFamily: FONT, fontSize: 28, color: C.dim, lineHeight: 1.4 }}>Assigning a team critic removes social threat so everyone checks blind spots freely.</div>
      </GlassCard>
      <S><Ico name="TruthMegaphone" x={1200} y={660} s={0.95} k={pop(t, 0.45)} t={t} /></S>
      <Tag x={1200} y={875} text="Safety unlocks honest critique" bg={C.amber} k={pop(t, 0.75)} size={28} />
    </Drift>
  ),
  say_no_graceful: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M10_victorious" t={t} x={320} y={690} size={700} at={0.1} />
      <GlassCard x={640} y={140} w={1120} h={320} k={pop(t, 0.2)} accent={C.teal}>
        <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 22, color: C.teal, letterSpacing: 2, marginBottom: 10 }}>CALM POLITE REFUSAL</div>
        <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 42, color: C.text, marginBottom: 12 }}>'Holding Off For Now'</div>
        <div style={{ fontFamily: FONT, fontSize: 28, color: C.dim, lineHeight: 1.4 }}>Warmly thanking the person while declining firmly ends manipulation without friction.</div>
      </GlassCard>
      <S><Ico name="IsolatedMirror" x={1200} y={660} s={0.95} k={pop(t, 0.45)} t={t} /></S>
      <Tag x={1200} y={875} text="Polite clarity shuts down nudges" bg={C.teal} k={pop(t, 0.75)} size={28} />
    </Drift>
  ),
  mental_sovereignty: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M10_victorious" t={t} x={310} y={690} size={700} at={0.1} />
      <Title x={1120} y={140} text="RECLAIM YOUR CALENDAR" color={C.teal} k={pop(t, 0.1)} />
      <S>
        <Ico name="TwentyFourClock" x={820} y={470} s={1.05} k={pop(t, 0.2)} t={t} />
        <HArrow x={1010} y={470} len={170} p={ramp(t, 0.45, 0.55)} color={C.teal} />
        <Ico name="Check" x={1380} y={470} s={1.05} k={pop(t, 0.55)} t={t} />
      </S>
      <Tag x={1120} y={840} text="Stop signing off on others' bets" bg={C.teal} k={pop(t, 0.8)} size={28} />
    </Drift>
  ),
  calm_independence: ({ t, d }) => (
    <Drift t={t} d={d}>
      <Title x={960} y={135} text="SHIELDED JUDGMENT PAYOFF" color={C.teal} k={pop(t, 0.1)} />
      <HBar x={260} y={300} w={1400} p={ramp(t, 0.35, 0.85) * 0.92} color={C.teal} label="Independent Decisions Kept" val="92%" />
      <HBar x={260} y={480} w={1400} p={ramp(t, 0.6, 0.85) * 0.14} color={C.coral} label="Guilt-Driven Bad Yeses" val="SHRUNK" />
      <Tag x={960} y={850} text="Calm clarity protects focus & cash" bg={C.teal} k={pop(t, 0.85)} size={28} />
    </Drift>
  ),
  lone_courage_payoff: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M10_victorious" t={t} x={320} y={690} size={700} at={0.1} />
      <GlassCard x={640} y={140} w={1120} h={320} k={pop(t, 0.2)} accent={C.amber}>
        <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 22, color: C.amber, letterSpacing: 2, marginBottom: 10 }}>5 SECONDS OF HONESTY</div>
        <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 42, color: C.text, marginBottom: 12 }}>Spares Months Of Repair</div>
        <div style={{ fontFamily: FONT, fontSize: 28, color: C.dim, lineHeight: 1.4 }}>Enduring five brief seconds of awkward air beats fixing months of wrong yeses.</div>
      </GlassCard>
      <S><Ico name="LoneAlly" x={1200} y={660} s={0.95} k={pop(t, 0.45)} t={t} /></S>
      <Tag x={1200} y={875} text="5s courage protects months" bg={C.amber} k={pop(t, 0.75)} size={28} />
    </Drift>
  ),
  collapse_friday_night: ({ t, d }) => (
    <>
      <Hero n="H6_couch_drain_ep13" t={t} d={d} from={1.0} to={1.08} />
      <div style={{ position: "absolute", inset: 0, background: "rgba(15,23,42,0.22)" }} />
      <Drift t={t} d={d}>
        <Tag x={960} y={105} text="WAIT · SUNDAY EXHAUSTION" bg={C.coral} k={pop(t, 0.15)} size={28} />
        <GlassCard x={110} y={200} w={690} h={340} k={pop(t, 0.3)} accent={C.coral}>
          <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 36, color: C.coral, marginBottom: 14 }}>RESTED ALL DAY · STILL WIPED</div>
          <div style={{ fontFamily: FONT, fontSize: 28, color: C.text, lineHeight: 1.4 }}>Why can sleeping eight hours and resting all Sunday leave your brain MORE drained?</div>
        </GlassCard>
        <Tag x={960} y={870} text="Passive rest fails burned minds" bg={C.coral} k={pop(t, 0.55)} size={28} />
      </Drift>
    </>
  ),
  monday_still_drained: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M15_sleepless" t={t} x={310} y={690} size={700} at={0.1} />
      <Title x={1120} y={140} text="MONDAY BATTERY AT 12%" color={C.coral} k={pop(t, 0.1)} />
      <S>
        <Ico name="CouchBattery" x={820} y={470} s={1.05} k={pop(t, 0.2)} t={t} />
        <HArrow x={1010} y={470} len={170} p={ramp(t, 0.45, 0.55)} color={C.coral} />
        <Ico name="Clock" x={1380} y={470} s={1.05} k={pop(t, 0.55)} t={t} />
      </S>
      <Tag x={1120} y={840} text="Heavier Monday than Friday" bg={C.coral} k={pop(t, 0.8)} size={28} />
    </Drift>
  ),
  freeze_teaser: ({ t, d }) => (
    <Drift t={t} d={d}>
      <M n="M04_overthinking" t={t} x={320} y={690} size={700} at={0.1} />
      <GlassCard x={640} y={140} w={1120} h={320} k={pop(t, 0.2)} accent={C.coral}>
        <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 22, color: C.coral, letterSpacing: 2, marginBottom: 10 }}>FUNCTIONAL FREEZE GLITCH</div>
        <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 42, color: C.text, marginBottom: 12 }}>Gas + Brake Pressed Together</div>
        <div style={{ fontFamily: FONT, fontSize: 28, color: C.dim, lineHeight: 1.4 }}>Passive screens freeze stress chemicals in neutral while tricking you into feeling lazy.</div>
      </GlassCard>
      <S><Ico name="CouchBattery" x={1200} y={660} s={0.95} k={pop(t, 0.45)} t={t} /></S>
      <Tag x={1200} y={875} text="Looking still ≠ Recharging" bg={C.coral} k={pop(t, 0.75)} size={28} />
    </Drift>
  ),
  bridge_ep13: ({ t, d }) => (
    <>
      <Hero n="H6_couch_drain_ep13" t={t} d={d} from={1.0} to={1.08} />
      <div style={{ position: "absolute", inset: 0, background: "rgba(15,23,42,0.22)" }} />
      <Drift t={t} d={d}>
        <Tag x={960} y={105} text="NEXT · EPISODE 13" bg={C.amber} k={pop(t, 0.15)} size={28} />
        <GlassCard x={110} y={200} w={690} h={340} k={pop(t, 0.3)} accent={C.amber}>
          <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 36, color: C.amber, marginBottom: 14 }}>EXHAUSTED AFTER RESTING?</div>
          <div style={{ fontFamily: FONT, fontSize: 28, color: C.text, lineHeight: 1.4 }}>Why Functional Freeze steals recovery—and the 10-minute reset that restores 100%.</div>
        </GlassCard>
        <Tag x={960} y={870} text="Watch EP13 next →" bg={C.amber} k={pop(t, 0.55)} size={28} />
      </Drift>
    </>
  ),
};
