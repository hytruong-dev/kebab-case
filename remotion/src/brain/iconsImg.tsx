// STRICT Gemini-only objects (TASTE-35): every object/character is the episode's Gemini illustration
// (public/brain/<ep>/<id>.png, cropped to the subject). Code only adds overlays ON the image (glows, clock hands,
// typed lines, labels) — never a vector look-alike. A missing asset throws, so the render/still fails loudly
// and the image gets generated in Gemini instead of being silently replaced.
// Pure UI marks (Check, Cross, Puzzle ring) are infographic elements and stay in code.
import React from "react";
import { Img } from "remotion";
import { C, useAsset, useHas } from "./kit";
import { Check, Cross, G, Puzzle } from "./icons";

type P = { x: number; y: number; s?: number; k?: number; rot?: number; op?: number };

/** Image inside SVG via foreignObject so Remotion's <Img> waits for the load (no blank frames). */
export const Im: React.FC<{ n: string; w: number; h: number; cx?: number; cy?: number; filter?: string; op?: number; style?: React.CSSProperties }> = ({
  n, w, h, cx = 0, cy = 0, filter, op = 1, style,
}) => {
  const asset = useAsset();
  const has = useHas();
  if (!has.has(n)) throw new Error(`Missing Gemini asset "${n}" — generate it (tools/gemini-alt) and run scripts/brain/assets.py (TASTE-35)`);
  return (
    <foreignObject x={cx - w / 2} y={cy - h / 2} width={w} height={h} style={{ overflow: "visible" }}>
      <Img src={asset(`${n}.png`)} style={{ width: "100%", height: "100%", objectFit: "contain", opacity: op, filter: filter ?? "drop-shadow(0 10px 14px rgba(0,0,0,0.35))", ...style }} />
    </foreignObject>
  );
};

/** Plain Gemini object with optional under/over overlays (local units, centred on the object). */
function obj<T extends P>(n: string, w: number, h: number, opts: { over?: (p: T) => React.ReactNode; under?: (p: T) => React.ReactNode } = {}): React.FC<T> {
  const Comp: React.FC<T> = (props) => (
    <G {...props}>
      {opts.under?.(props)}
      <Im n={n} w={w} h={h} />
      {opts.over?.(props)}
    </G>
  );
  return Comp;
}
const label = (y: number, size: number, fill = "#F8FAFC") => (p: { label?: string }) =>
  p.label ? <text x={0} y={y} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={size} fill={fill} stroke="#0B1120" strokeWidth={size / 7} paintOrder="stroke">{p.label}</text> : null;
const pill = (y: number, size: number, bg: string) => (p: { label?: string }) =>
  p.label ? (
    <g transform={`translate(0 ${y})`}>
      <rect x={-p.label.length * size * 0.36 - 18} y={-size * 0.85} width={p.label.length * size * 0.72 + 36} height={size * 1.5} rx={size * 0.75} fill={bg} />
      <text x={0} y={size * 0.2} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={size} fill="#0F172A">{p.label}</text>
    </g>
  ) : null;

/* ---------- anatomy (Gemini head / brain + glow overlays) ---------- */

/** O01 head cross-section (821x900). Overlay anchors measured on the image (local units, image height 460):
 *  brain centre (41,-69), prefrontal = front of brain (138,-64), amygdala = deep centre (46,-9). */
export const Head: React.FC<P & { front?: number; deep?: number; glitch?: number }> = ({ front = 0, deep = 0, glitch = 0, ...p }) => (
  <G {...p} x={p.x + (glitch ? Math.sin(p.x + glitch * 97) * 7 * glitch : 0)}>
    <defs>
      <radialGradient id="pfcGlow" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor={C.amber} stopOpacity="0.9" />
        <stop offset="55%" stopColor={C.amber} stopOpacity="0.35" />
        <stop offset="100%" stopColor={C.amber} stopOpacity="0" />
      </radialGradient>
      <radialGradient id="amygGlow" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor={C.coral} stopOpacity="0.95" />
        <stop offset="55%" stopColor={C.coral} stopOpacity="0.35" />
        <stop offset="100%" stopColor={C.coral} stopOpacity="0" />
      </radialGradient>
    </defs>
    {glitch > 0 && <Im n="O01_head_section" w={420} h={460} cx={-12 * glitch} op={0.6} filter="hue-rotate(180deg) saturate(3.5)" />}
    {glitch > 0 && <Im n="O01_head_section" w={420} h={460} cx={12 * glitch} op={0.6} filter="hue-rotate(-40deg) saturate(3.5)" />}
    <Im n="O01_head_section" w={420} h={460} />
    {front > 0 && (
      <g opacity={front}>
        <circle cx={128} cy={-74} r={88} fill="url(#pfcGlow)" style={{ mixBlendMode: "screen" }} />
        <circle cx={128} cy={-74} r={42} fill="none" stroke={C.amber} strokeWidth={3} strokeDasharray="8 6" opacity={0.85} />
      </g>
    )}
    {deep > 0 && (
      <g opacity={deep}>
        <circle cx={46} cy={-9} r={76} fill="url(#amygGlow)" style={{ mixBlendMode: "screen" }} />
        <circle cx={46} cy={-9} r={24} fill="none" stroke={C.coral} strokeWidth={3.5} opacity={0.9} />
        <ellipse cx={46} cy={-9} rx={15} ry={10} fill={C.coral} transform="rotate(-20 46 -9)" />
      </g>
    )}
  </G>
);

/** O02 brain (900x812, front = right). */
export const Brain: React.FC<P & { front?: number; deep?: number; glitch?: number; tint?: string }> = ({ front = 0, deep = 0, glitch = 0, ...p }) => (
  <G {...p}>
    {glitch > 0 && <Im n="O02_brain_glow" w={280} h={252} cx={-8 * glitch} op={0.55} filter="hue-rotate(180deg) saturate(3)" />}
    <Im n="O02_brain_glow" w={280} h={252} />
    {front > 0 && <ellipse cx={85} cy={-25} rx={55} ry={65} fill={C.amber} opacity={0.5 * front} style={{ mixBlendMode: "screen" }} />}
    {deep > 0 && (
      <>
        <circle cx={10} cy={25} r={45 * deep} fill={C.coral} opacity={0.35 * deep} />
        <ellipse cx={10} cy={25} rx={15} ry={10} fill={C.coral} opacity={deep} transform="rotate(-20 10 25)" />
      </>
    )}
  </G>
);

/* ---------- characters ---------- */

export const Ceo = obj<P & { wave?: number }>("C01_ceo", 280, 320);
export const Amyg: React.FC<P & { panic?: number; t?: number; whistle?: boolean }> = (p) => {
  const sh = p.panic ? Math.sin((p.t ?? 0) * 40) * 4 * p.panic : 0;
  return (
    <G {...p} x={p.x + sh} s={(p.s ?? 1) * (1 + 0.08 * (p.panic ?? 0))}>
      {p.panic ? <circle r={150} fill={C.coral} opacity={0.25 * p.panic} /> : null}
      <Im n="C02_amygdala" w={260} h={260} />
    </G>
  );
};
export const Caveman: React.FC<P & { t?: number }> = (p) => (
  <G {...p} y={p.y - Math.abs(Math.sin((p.t ?? 0) * 9)) * 18}><Im n="C03_caveman" w={240} h={320} /></G>
);
export const Tiger: React.FC<P & { t?: number }> = (p) => (
  <G {...p} y={p.y - Math.abs(Math.sin((p.t ?? 0) * 8 + 1)) * 16}><Im n="C04_sabertooth" w={440} h={300} cx={30} /></G>
);
export const Person: React.FC<P & { color?: string }> = ({ color, ...p }) => (
  <G {...p}><Im n="O51_stranger" w={220} h={260} filter={color && color !== "#64748B" && color !== "#475569" ? `drop-shadow(0 0 18px ${color})` : undefined} /></G>
);
export const Fist = obj<P>("O52_fist", 240, 240);

/* ---------- objects ---------- */

export const Phone = obj<P & { glow?: number; badge?: boolean }>("O05_smartphone", 180, 290, {
  under: (p) => (p.glow ? <rect x={-100} y={-160} width={200} height={320} rx={60} fill={C.amber} opacity={0.15 * p.glow} /> : null),
});
/** O04 laptop (900x645): white screen ≈ x -114..114, y -118..38 (local, w=380). `fill` types grey lines on it. */
export const Laptop = obj<P & { t?: number; fill?: number }>("O04_laptop_blank", 380, 272, {
  over: (p) => (
    <>
      {Array.from({ length: 6 }, (_, i) => (
        <rect key={i} x={-95} y={-100 + i * 22} width={(i === 5 ? 100 : 185) * Math.min(1, Math.max(0, (p.fill ?? 0) * 6 - i))} height={8} rx={4} fill="#94A3B8" />
      ))}
    </>
  ),
});
/** O44_timer_5min is the clean round clock/timer dial (O06_wall_clock was swapped with MRI scanner in raw download). */
export const Clock = obj<P & { m?: number; h?: number; red?: boolean }>("O44_timer_5min", 220, 220, {
  over: (p) => (
    <>
      <line x1={0} y1={0} x2={0} y2={-44} stroke="#0B1120" strokeWidth={8} strokeLinecap="round" transform={`rotate(${(p.h ?? 0) * 30})`} />
      <line x1={0} y1={0} x2={0} y2={-66} stroke={C.coral} strokeWidth={5.5} strokeLinecap="round" transform={`rotate(${(p.m ?? 0) * 6})`} />
      <circle r={7} fill="#0B1120" />
      {p.red ? <circle r={108} fill="none" stroke={C.coral} strokeWidth={6} opacity={0.85} /> : null}
    </>
  ),
});
export const Calendar = obj<P & { mark?: number; label?: string }>("O25_calendar", 250, 250, {
  under: (p) => (p.mark ? <circle r={150} fill={C.coral} opacity={0.12 * p.mark} /> : null),
  over: pill(-150, 30, C.amber),
});
export const Papers: React.FC<P & { n?: number; lean?: number }> = (p) => {
  const h = Math.max(200, (p.n ?? 8) * 18 + 60);
  return <G {...p}><Im n="O07_papers_stack" w={h * 0.8} h={h} cy={-h / 2 + 30} /></G>;
};
export const Sheet = obj<P & { red?: number }>("O17_spreadsheet", 360, 260, {
  under: (p) => (p.red ? <rect x={-190} y={-140} width={380} height={280} rx={24} fill={C.coral} opacity={0.45 * p.red} /> : null),
});
export const Boulder = obj<P & { label?: string }>("O08_boulder", 300, 260, { over: label(15, 34) });
export const Pebble = obj<P & { label?: string }>("O09_pebble", 170, 130, { over: label(10, 30) });
export const Lock: React.FC<P & { open?: number; color?: string }> = (p) => (
  <G {...p}><Im n={(p.open ?? 0) > 0.5 ? "O14_retro_computer" : "O10_padlock_closed"} w={220} h={260} cy={-10} /></G>
);
/** O15_bell is the clean 3D pink heart (O12_heart was swapped with H4_doom_loop in raw download). */
export const Heart = obj<P & { glow?: number }>("O15_bell", 220, 210, {
  under: (p) => (p.glow ? <circle r={145} fill={C.coral} opacity={0.28 * p.glow} /> : null),
});
export const Flask = obj<P & { level?: number; t?: number }>("O13_dopamine_flask", 260, 300, {
  under: () => <circle r={170} fill={C.amber} opacity={0.15} />,
  over: (p) => <>{Array.from({ length: 5 }, (_, i) => <circle key={i} cx={-40 + i * 20} cy={70 - (((p.t ?? 0) * 50 + i * 31) % 120)} r={6} fill="#FDE68A" opacity={0.8} />)}</>,
});
/** O04_laptop_blank used cleanly (O14_retro_computer was swapped with open padlock in raw download). */
export const Crt = obj<P & { lines?: number; t?: number }>("O04_laptop_blank", 400, 300, {
  over: (p) => <>{Array.from({ length: 4 }, (_, i) => <rect key={i} x={-100} y={-95 + i * 22} width={(i % 2 ? 120 : 175) * Math.min(1, Math.max(0, (p.lines ?? 0) * 4 - i))} height={9} fill="#4ADE80" opacity={0.85} />)}</>,
});
/** O16_alarm_button used for alert/notification (O15_bell was swapped with pink heart in raw download). */
export const Bell: React.FC<P & { ring?: number }> = (p) => (
  <G {...p} rot={(p.rot ?? 0) + (p.ring ?? 0) * 12}><Im n="O16_alarm_button" w={190} h={160} /></G>
);
export const AlarmButton = obj<P & { press?: number; flash?: number }>("O16_alarm_button", 280, 230, {
  under: (p) => (p.flash ? <circle cy={-10} r={170} fill={C.coral} opacity={0.35 * p.flash} /> : null),
});
/** O06_wall_clock is the clean white fMRI scanner (O03_fmri was swapped with desk image in raw download). */
export const Scanner = obj<P & { scan?: number }>("O06_wall_clock", 500, 380, {
  over: (p) => (p.scan ? <rect x={-240 + 480 * p.scan - 6} y={-180} width={12} height={360} fill={C.teal} opacity={0.65} /> : null),
});
export const Couch = obj<P>("O31_couch", 440, 240);
/** O23_briefcase is the clean chocolate-chip cookie (O20_cookie was swapped with grad cap). */
export const Cookie = obj<P>("O23_briefcase", 150, 150);
export const Chest = obj<P>("O21_treasure_chest", 340, 280);
export const FuelCan = obj<P & { pour?: number }>("O19_fuel_can", 260, 280, {
  over: (p) => (p.pour ? <path d={`M 90 -110 C 140 -120 170 -60 180 ${-60 + 160 * p.pour}`} fill="none" stroke={C.amber} strokeWidth={14} strokeLinecap="round" /> : null),
});
/** O07_papers_stack used for career/work (O23_briefcase was swapped with cookie). */
export const Briefcase = obj<P>("O07_papers_stack", 210, 220);
export const GradCap = obj<P>("O24_graduation_cap", 250, 210);
export const Gears: React.FC<P & { t?: number }> = (p) => <G {...p} rot={(p.rot ?? 0) + Math.sin((p.t ?? 0) * 1.5) * 8}><Im n="O26_gears" w={260} h={230} /></G>;
export const Telescope = obj<P>("O27_telescope", 270, 270);
export const Folder = obj<P & { color?: string }>("O28_folders", 240, 200);
export const Keyboard = obj<P>("O29_keyboard", 320, 160);
export const Bulb = obj<P & { on?: number }>("O35_lightbulb", 220, 270);
export const Remote = obj<P>("O34_tv_remote", 120, 240);
export const Dumbbell = obj<P>("O32_dumbbell", 300, 150);
export const Book = obj<P>("O33_textbook", 200, 240);
export const TaxForm = obj<P>("O18_tax_form", 220, 280);
export const Pencils = obj<P>("O30_pencils", 220, 220);
export const Almond = obj<P>("O36_almond", 180, 150);
export const Flame: React.FC<P & { h?: number; t?: number }> = ({ h = 1, t = 0, ...p }) =>
  h <= 0.02 ? null : (
    <G {...p} s={(p.s ?? 1) * h}>
      <g transform={`scale(${1 + Math.sin(t * 12) * 0.04}, ${1 + Math.cos(t * 9) * 0.06})`}><Im n="O48_flame" w={240} h={280} cy={-30} filter={`drop-shadow(0 0 30px ${C.amber})`} /></g>
    </G>
  );
export const Weight = obj<P & { label?: string }>("O49_weight_guilt", 230, 230, { over: label(40, 30, C.coral) });
export const Knot: React.FC<P & { t?: number }> = (p) => <G {...p} rot={(p.rot ?? 0) + (p.t ?? 0) * 25}><Im n="O50_tangled_knot" w={220} h={220} /></G>;
export const PlayCard = obj<P>("O53_video_card", 260, 180);
/** O54 door; `open` swings it toward the hinge (left) revealing a dark doorway. */
export const Door: React.FC<P & { open?: number }> = ({ open = 0, ...p }) => (
  <G {...p}>
    {open > 0 && <rect x={-75} y={-140} width={150} height={280} fill="#020617" />}
    <foreignObject x={-90} y={-150} width={180} height={300} style={{ overflow: "visible" }}>
      <DoorImg open={open} />
    </foreignObject>
  </G>
);
const DoorImg: React.FC<{ open: number }> = ({ open }) => {
  const asset = useAsset();
  const has = useHas();
  if (!has.has("O54_door")) throw new Error('Missing Gemini asset "O54_door" (TASTE-35)');
  return <Img src={asset("O54_door.png")} style={{ width: "100%", height: "100%", objectFit: "contain", transform: `perspective(600px) rotateY(${-70 * open}deg)`, transformOrigin: "left center" }} />;
};
export const Moon = obj<P>("O55_moon", 200, 200);

/* ---------- EP02 cheap-dopamine objects (Gemini assets) ---------- */
export const SlotMachine = obj<P & { pull?: number }>("O60_slot_machine", 280, 320, {
  under: (p) => (p.pull ? <circle r={170} fill={C.coral} opacity={0.22 * p.pull} /> : null),
});
export const Thermostat = obj<P & { heat?: number }>("O61_thermostat", 260, 260, {
  under: (p) => (p.heat ? <circle r={155} fill={p.heat > 0.6 ? C.coral : C.amber} opacity={0.22 * p.heat} /> : null),
});
export const BatteryLow = obj<P>("O62_battery_low", 190, 290);
export const BatteryFull = obj<P>("O63_battery_full", 190, 290, {
  under: () => <circle r={155} fill={C.teal} opacity={0.18} />,
});
export const CoinFlip: React.FC<P & { spin?: number }> = (p) => (
  <G {...p} rot={(p.rot ?? 0) + (p.spin ?? 0) * 360}><Im n="O64_coin_flip" w={190} h={190} /></G>
);
export const IceTub = obj<P>("O65_ice_tub", 300, 260);
export const RunningShoe = obj<P>("O66_running_shoe", 270, 200);
export const Donut = obj<P>("O67_donut_sugar", 220, 220);
export const ScrollFeed = obj<P>("O68_scroll_feed", 220, 340);
export const Receptor = obj<P & { dim?: number }>("O69_receptor_lock", 300, 260, {
  over: (p) => (p.dim ? <circle r={120} fill="#0F172A" opacity={0.45 * p.dim} /> : null),
});
export const Gremlin: React.FC<P & { t?: number }> = (p) => (
  <G {...p} y={p.y + Math.sin((p.t ?? 0) * 8) * 6}><Im n="O70_gremlin_pain" w={190} h={210} /></G>
);
export const DecoyEgg = obj<P>("O71_bird_egg", 300, 250);
export const CoffeeCup = obj<P>("O72_coffee_cup", 210, 230);
export const MemoryCubes: React.FC<P & { pull?: number }> = (p) => (
  <G {...p} x={p.x + (p.pull ?? 0) * 40}><Im n="O73_memory_cubes" w={250} h={250} /></G>
);
export const NotebookWindow = obj<P>("O74_notebook_window", 300, 270);

/* ---------- EP03 attention-residue objects (Gemini assets) ---------- */
export const BrowserTabs = obj<P>("O80_browser_tabs", 320, 270);
export const RailwaySwitch = obj<P>("O81_railway_switch", 310, 240);
export const GhostTab = obj<P & { t?: number }>("O82_ghost_tab", 270, 240, {
  under: (p) => <circle r={150} fill={C.coral} opacity={0.18 + 0.08 * Math.sin((p.t ?? 0) * 5)} />,
});
export const SieveFilter = obj<P>("O83_sieve_filter", 290, 290);
export const IqGauge = obj<P>("O84_iq_gauge", 310, 220);
export const FlowWave = obj<P>("O85_flow_wave", 330, 220);
export const StickyThread = obj<P>("O86_sticky_thread", 270, 270);
export const ClipboardPlan = obj<P>("O87_clipboard_plan", 260, 310);
export const InboxTray = obj<P>("O88_inbox_tray", 300, 230);
export const TimerHourglass = obj<P>("O89_timer_25", 230, 300);
export const CompassArrows = obj<P>("O90_compass_arrows", 290, 290);
export const HeadSpotlight = obj<P>("O91_head_spotlight", 310, 270);
export const ShredderGear = obj<P & { t?: number }>("O92_shredder_gear", 280, 260, {
  under: (p) => <circle r={145} fill={C.amber} opacity={0.14 + 0.08 * Math.sin((p.t ?? 0) * 6)} />,
});
export const QuietFolder = obj<P>("O93_quiet_folder", 260, 290);
export const PenNote = obj<P>("O94_pen_note", 290, 240);

/* ---------- EP04 analysis-paralysis objects (Gemini assets) ---------- */
export const SignpostMaze = obj<P>("O95_signpost_maze", 290, 310);
export const JamJars24 = obj<P>("O96_jam_jars_24", 310, 270);
export const JamJars6 = obj<P>("O97_jam_jars_6", 310, 240);
export const RamChipFull = obj<P & { t?: number }>("O98_ram_chip_full", 280, 280, {
  under: (p) => <circle r={150} fill={C.coral} opacity={0.16 + 0.08 * Math.sin((p.t ?? 0) * 7)} />,
});
export const ScaleOverload = obj<P>("O99_scale_overload", 310, 270);
export const BrainFreezeIce = obj<P>("O100_brain_freeze_ice", 280, 280);
export const TwoDoors = obj<P>("O101_two_doors", 320, 250);
export const ParkingLot = obj<P>("O102_parking_lot", 290, 270);
export const MagnifyingLoop = obj<P>("O103_magnifying_loop", 280, 280);
export const CheckeredFinish = obj<P>("O104_checkered_finish", 270, 290);
export const StoneStatue = obj<P>("O105_stone_statue", 260, 300);
export const DiceChoice = obj<P>("O106_dice_choice", 280, 250);
export const BasalLoop = obj<P & { t?: number }>("O107_basal_loop", 280, 280, {
  under: (p) => <circle r={145} fill={C.amber} opacity={0.15 + 0.08 * Math.sin((p.t ?? 0) * 5)} />,
});
export const RadarPing = obj<P & { t?: number }>("O108_radar_ping", 280, 280, {
  under: (p) => <circle r={145} fill={C.coral} opacity={0.16 + 0.08 * Math.sin((p.t ?? 0) * 6)} />,
});
export const FunnelTwo = obj<P>("O109_funnel_two", 280, 300);

/* ---------- EP05 habit-loop objects (Gemini assets) ---------- */
export const TMaze = obj<P>("O110_t_maze", 300, 270);
export const OscilloscopeFlat = obj<P>("O111_oscilloscope_flat", 310, 260);
export const CueLightning = obj<P & { t?: number }>("O112_cue_lightning", 270, 270, {
  under: (p) => <circle r={140} fill={C.amber} opacity={0.16 + 0.08 * Math.sin((p.t ?? 0) * 7)} />,
});
export const PopcornBucket = obj<P>("O113_popcorn_bucket", 260, 290);
export const SofaCouch = obj<P>("O114_sofa_couch", 320, 240);
export const AudioBook = obj<P>("O115_audio_book", 290, 260);
export const FistCelebrate = obj<P>("O116_fist_celebrate", 270, 270);
export const EgoMirror = obj<P>("O117_ego_mirror", 260, 310);
export const TwoMinSand = obj<P>("O118_two_min_sand", 240, 290);
export const Calendar66 = obj<P>("O119_calendar_66", 290, 290);
export const ChargerPlug = obj<P>("O120_charger_plug", 280, 260);
export const CortisolDrop = obj<P>("O121_cortisol_drop", 250, 290);
export const CueChain = obj<P>("O122_cue_chain", 300, 250);
export const RadarEye = obj<P>("O123_radar_eye", 290, 270);
export const GuitarSketch = obj<P>("O124_guitar_sketch", 310, 270);
export const PlasticSwitch = obj<P>("O125_plastic_switch", 290, 260);

/* ---------- EP06 neuroplasticity-reset objects (Gemini assets) ---------- */
export const WetClayBrain = obj<P>("O126_wet_clay_brain", 300, 270);
export const SynapseLock = obj<P>("O127_synapse_lock", 300, 270);
export const ChemKeyPair = obj<P>("O128_chem_key_pair", 300, 270);
export const SpotlightEye = obj<P>("O129_spotlight_eye", 300, 270);
export const SeesawPain = obj<P>("O130_seesaw_pain", 320, 260);
export const UltradianWave = obj<P>("O131_ultradian_wave", 300, 280);
export const NsdrMoon = obj<P & { t?: number }>("O132_nsdr_moon", 290, 280, {
  under: (p) => <circle r={145} fill={C.teal} opacity={0.14 + 0.06 * Math.sin((p.t ?? 0) * 4)} />,
});
export const MyelinWrap = obj<P>("O133_myelin_wrap", 310, 260);
export const SunlightOrb = obj<P>("O134_sunlight_orb", 290, 280);
export const GrayscalePhone = obj<P>("O135_grayscale_phone", 240, 310);
export const WalkingShoe = obj<P>("O136_walking_shoe", 300, 240);
export const BedsidePad = obj<P>("O137_bedside_pad", 280, 280);
export const SevenBlocks = obj<P>("O138_seven_blocks", 320, 260);
export const StageSpotlight = obj<P>("O139_stage_spotlight", 300, 280);
export const ReceptorsUp = obj<P>("O140_receptors_up", 300, 270);
export const Season1Compass = obj<P>("O141_season1_compass", 290, 290);

/* ---------- EP07 spotlight-effect objects (Gemini assets) ---------- */
export const ManilowShirt = obj<P>("O142_manilow_shirt", 290, 280);
export const StageCone = obj<P>("O143_stage_cone", 290, 290);
export const SplitPercent = obj<P>("O144_split_percent", 310, 250);
export const TransparentGlass = obj<P>("O145_transparent_glass", 290, 280);
export const SelfMegaphone = obj<P>("O146_self_megaphone", 300, 260);
export const DaccSpark = obj<P & { t?: number }>("O147_dacc_spark", 290, 270, {
  under: (p) => <circle r={145} fill={C.coral} opacity={0.16 + 0.08 * Math.sin((p.t ?? 0) * 6)} />,
});
export const Cyberball = obj<P>("O148_cyberball", 290, 280);
export const PrHeadset = obj<P>("O149_pr_headset", 290, 270);
export const CameraFlip = obj<P>("O150_camera_flip", 290, 270);
export const NameTag = obj<P>("O151_name_tag", 290, 270);
export const ThirdPerson = obj<P>("O152_third_person", 310, 260);
export const CoffeeSpill = obj<P>("O153_coffee_spill", 280, 270);
export const CalendarFive = obj<P>("O154_calendar_five", 290, 270);
export const BatterySocial = obj<P>("O155_battery_social", 250, 300);
export const TwoAmClock = obj<P & { t?: number }>("O156_two_am_clock", 290, 250, {
  under: (p) => <circle r={140} fill={C.coral} opacity={0.14 + 0.08 * Math.sin((p.t ?? 0) * 6)} />,
});
export const OpenBrowserTab = obj<P>("O157_open_browser_tab", 310, 270);

/* ---------- EP08 zeigarnik-noise objects (Gemini assets) ---------- */
export const UnpaidTicket = obj<P>("O158_unpaid_ticket", 280, 290);
export const PaidReceipt = obj<P>("O159_paid_receipt", 270, 290);
export const TensionBell = obj<P & { t?: number }>("O160_tension_bell", 280, 270, {
  under: (p) => <circle r={140} fill={C.coral} opacity={0.16 + 0.08 * Math.sin((p.t ?? 0) * 7)} />,
});
export const DmnNetwork = obj<P>("O161_dmn_network", 300, 270);
export const MidnightFeed = obj<P>("O162_midnight_feed", 240, 310);
export const PlanCheckbox = obj<P>("O163_plan_checkbox", 300, 260);
export const VagueCloud = obj<P>("O164_vague_cloud", 300, 260);
export const ChatterWave = obj<P>("O165_chatter_wave", 290, 280);
export const PaperDump = obj<P>("O166_paper_dump", 290, 280);
export const ThreeBuckets = obj<P>("O167_three_buckets", 320, 240);
export const WorrySlot = obj<P>("O168_worry_slot", 290, 270);
export const BreathLungs = obj<P>("O169_breath_lungs", 290, 280);
export const ClosedTabs = obj<P>("O170_closed_tabs", 310, 260);
export const MorningSunDesk = obj<P>("O171_morning_sun_desk", 300, 260);
export const EgoShieldClash = obj<P>("O172_ego_shield_clash", 310, 260);
export const CliffPeak = obj<P>("O173_cliff_peak", 300, 280);

/* ---------- EP09 dunning-kruger objects (Gemini assets) ---------- */
export const GavelShield = obj<P>("O174_gavel_shield", 300, 270);
export const PercentileBar = obj<P>("O175_percentile_bar", 290, 280);
export const LemonCamera = obj<P>("O176_lemon_camera", 300, 260);
export const ZipperDiagram = obj<P>("O177_zipper_diagram", 290, 280);
export const FmriDarkFront = obj<P>("O178_fmri_dark_front", 290, 270);
export const ExcusePill = obj<P>("O179_excuse_pill", 280, 260);
export const DissonanceCrack = obj<P>("O180_dissonance_crack", 300, 260);
export const IqMaze = obj<P>("O181_iq_maze", 290, 280);
export const SoftwareV1 = obj<P>("O182_software_v1", 290, 270);
export const SteelmanGear = obj<P>("O183_steelman_gear", 300, 270);
export const FalsifyTarget = obj<P>("O184_falsify_target", 290, 280);
export const PercentDial = obj<P>("O185_percent_dial", 280, 280);
export const ForecasterChart = obj<P>("O186_forecaster_chart", 310, 260);
export const HappyPatch = obj<P>("O187_happy_patch", 290, 270);
export const AnchorWheel = obj<P>("O188_anchor_wheel", 290, 290);
export const PuppetStrings = obj<P>("O189_puppet_strings", 300, 280);

/* ---------- EP10 mental-traps objects (Gemini assets) ---------- */
export const HeuristicBolt = obj<P>("O190_heuristic_bolt", 300, 260);
export const FilterSieve = obj<P>("O191_filter_sieve", 290, 280);
export const TripletBlocks = obj<P>("O192_triplet_blocks", 310, 250);
export const SunkCoins = obj<P>("O193_sunk_coins", 300, 270);
export const SkiTicket = obj<P>("O194_ski_ticket", 290, 270);
export const CleanSlate = obj<P>("O195_clean_slate", 300, 270);
export const AnchorIron = obj<P>("O196_anchor_iron", 290, 280);
export const RiggedWheel = obj<P>("O197_rigged_wheel", 290, 290);
export const VividTv = obj<P>("O198_vivid_tv", 300, 260);
export const BaseRateGrid = obj<P>("O199_base_rate_grid", 290, 280);
export const FingerBlame = obj<P>("O200_finger_blame", 300, 260);
export const CoinEssay = obj<P>("O201_coin_essay", 280, 280);
export const InvisibleBag = obj<P>("O202_invisible_bag", 280, 290);
export const HygieneBoard = obj<P>("O203_hygiene_board", 290, 290);
export const TenEpCrown = obj<P>("O204_ten_ep_crown", 290, 290);
export const HaloRing = obj<P>("O205_halo_ring", 290, 280);

/* ---------- EP11 halo-effect objects (Gemini assets) ---------- */
export const TwoSecTimer = obj<P & { t?: number }>("O206_two_sec_timer", 290, 290, {
  under: (p) => <circle r={145} fill={C.amber} opacity={0.14 + 0.08 * Math.sin((p.t ?? 0) * 6)} />,
});
export const HaloLens = obj<P>("O207_halo_lens", 290, 280);
export const MuteScreen = obj<P>("O208_mute_screen", 300, 260);
export const WarmColdReel = obj<P>("O209_warm_cold_reel", 310, 250);
export const AccentWave = obj<P>("O210_accent_wave", 310, 250);
export const SorryStamp = obj<P>("O211_sorry_stamp", 280, 280);
export const HedgeScissors = obj<P>("O212_hedge_scissors", 290, 270);
export const UptalkCurve = obj<P>("O213_uptalk_curve", 300, 260);
export const SilentPauseOrb = obj<P>("O214_silent_pause_orb", 280, 280);
export const OverexplainStack = obj<P>("O215_overexplain_stack", 310, 260);
export const ShrinkingChair = obj<P>("O216_shrinking_chair", 270, 290);
export const GratitudeBadge = obj<P>("O217_gratitude_badge", 280, 280);
export const DownwardArrow = obj<P>("O218_downward_arrow", 290, 260);
export const VerdictCard = obj<P>("O219_verdict_card", 280, 280);
export const WarmthCompass = obj<P>("O220_warmth_compass", 290, 280);
export const CrowdConform = obj<P>("O221_crowd_conform", 310, 260);

/* ---------- EP12 herd-conformity objects (Gemini assets) ---------- */
export const AschCards = obj<P>("O222_asch_cards", 310, 260);
export const SeventyFiveRing = obj<P>("O223_seventy_five_ring", 280, 280);
export const LoneAlly = obj<P>("O224_lone_ally", 310, 250);
export const SmokeDoor = obj<P>("O225_smoke_door", 280, 290);
export const LikeSwarm = obj<P>("O226_like_swarm", 300, 270);
export const OpticWarp = obj<P>("O227_optic_warp", 300, 260);
export const AmygdalaFlare = obj<P & { t?: number }>("O228_amygdala_flare", 280, 280, {
  under: (p) => <circle r={140} fill={C.coral} opacity={0.16 + 0.08 * Math.sin((p.t ?? 0) * 6)} />,
});
export const TinyPostcard = obj<P>("O229_tiny_postcard", 310, 260);
export const SteppingLadder = obj<P>("O230_stepping_ladder", 290, 280);
export const FakeDeadline = obj<P>("O231_fake_deadline", 290, 260);
export const IsolatedMirror = obj<P>("O232_isolated_mirror", 290, 280);
export const CutLadder = obj<P>("O233_cut_ladder", 300, 260);
export const TwentyFourClock = obj<P>("O234_twentyfour_clock", 280, 280);
export const SilentBallot = obj<P>("O235_silent_ballot", 300, 260);
export const TruthMegaphone = obj<P>("O236_truth_megaphone", 300, 260);
export const CouchBattery = obj<P>("O237_couch_battery", 310, 250);

/* ---------- EP13 fake-rest objects (Gemini assets) ---------- */
export const BatteryTwelve = obj<P & { t?: number }>("O238_battery_twelve", 250, 300, {
  under: (p) => <circle r={135} fill={C.coral} opacity={0.16 + 0.08 * Math.sin((p.t ?? 0) * 6)} />,
});
export const GasBrake = obj<P>("O239_gas_brake", 300, 260);
export const FreezeCube = obj<P>("O240_freeze_cube", 280, 280);
export const GuiltCloud = obj<P>("O241_guilt_cloud", 290, 260);
export const BlueGlare = obj<P>("O242_blue_glare", 260, 300);
export const GlymphWave = obj<P>("O243_glymph_wave", 310, 260);
export const SonnentagGrid = obj<P>("O244_sonnentag_grid", 280, 280);
export const TactileBowl = obj<P>("O245_tactile_bowl", 300, 260);
export const SprintSpark = obj<P>("O246_sprint_spark", 290, 270);
export const VagalScale = obj<P>("O247_vagal_scale", 310, 250);
export const BriskWalk = obj<P>("O248_brisk_walk", 300, 250);
export const NsdrMask = obj<P>("O249_nsdr_mask", 300, 250);
export const DimLamp = obj<P>("O250_dim_lamp", 270, 290);
export const ThreeSighs = obj<P>("O251_three_sighs", 300, 260);
export const BatteryHundred = obj<P>("O252_battery_hundred", 250, 300);
export const CrackedTrophy = obj<P>("O253_cracked_trophy", 270, 290);

/* ---------- EP14 gifted-freeze objects (Gemini assets) ---------- */
export const GoldAPlus = obj<P>("O254_gold_a_plus", 270, 290);
export const BlankPageLock = obj<P>("O255_blank_page_lock", 270, 290);
export const PraiseBubbles = obj<P>("O256_praise_bubbles", 310, 250);
export const EasyVsSteep = obj<P>("O257_easy_vs_steep", 310, 260);
export const NinetyDial = obj<P>("O258_ninety_dial", 280, 280);
export const HiddenScorecard = obj<P>("O259_hidden_scorecard", 290, 270);
export const ImposterScale = obj<P>("O260_imposter_scale", 300, 260);
export const FlatDopamine = obj<P>("O261_flat_dopamine", 310, 250);
export const CriticLoupe = obj<P>("O262_critic_loupe", 290, 280);
export const DraftZeroPad = obj<P>("O263_draft_zero_pad", 290, 280);
export const RepGrid30 = obj<P>("O264_rep_grid_30", 290, 280);
export const OneMmWin = obj<P>("O265_one_mm_win", 300, 260);
export const PrivateClay = obj<P>("O266_private_clay", 290, 270);
export const SparkBulb = obj<P & { t?: number }>("O267_spark_bulb", 270, 290, {
  under: (p) => <circle r={135} fill={C.amber} opacity={0.16 + 0.08 * Math.sin((p.t ?? 0) * 5)} />,
});
export const ArmorShed = obj<P>("O268_armor_shed", 290, 280);
export const BlurryTextPage = obj<P>("O269_blurry_text_page", 290, 270);

/* ---------- EP15 memory-rewire objects (Gemini assets) ---------- */
export const BlurParagraph = obj<P>("O270_blur_paragraph", 280, 290);
export const WetCementBook = obj<P>("O271_wet_cement_book", 300, 260);
export const FScanZigzag = obj<P>("O272_f_scan_zigzag", 260, 300);
export const PaperBookGlow = obj<P>("O273_paper_book_glow", 310, 260);
export const GoogleCloudLeak = obj<P>("O274_google_cloud_leak", 300, 270);
export const TwoMinDial = obj<P & { t?: number }>("O275_two_min_dial", 280, 280, {
  under: (p) => <circle r={140} fill={C.amber} opacity={0.16 + 0.08 * Math.sin((p.t ?? 0) * 6)} />,
});
export const DelayedHill = obj<P>("O276_delayed_hill", 310, 260);
export const ClosedBookRecall = obj<P>("O277_closed_book_recall", 290, 270);
export const SynapseGlue = obj<P>("O278_synapse_glue", 300, 260);
export const ThreeIndexCards = obj<P>("O279_three_index_cards", 300, 270);
export const SpatialCornerMap = obj<P>("O280_spatial_corner_map", 290, 270);
export const HallwayWallPhone = obj<P>("O281_hallway_wall_phone", 300, 270);
export const PenPacerTrack = obj<P>("O282_pen_pacer_track", 310, 250);
export const MarginPencil = obj<P>("O283_margin_pencil", 290, 270);
export const FourteenDayLadder = obj<P>("O284_fourteen_day_ladder", 310, 260);
export const Season3Compass = obj<P>("O285_season3_compass", 290, 290);

/** O22 balance scale (900x692, w=560). Pans sit around (±174, 58); props rest INSIDE the pans instead of floating above ropes. */
export const Scale: React.FC<P & { tilt?: number; left?: React.ReactNode; right?: React.ReactNode }> = ({ tilt = 0, left, right, ...p }) => {
  const a = tilt * 7;
  const r = (a * Math.PI) / 180;
  const pan = (sx: number) => ({ x: sx * 176 * Math.cos(r), y: 42 + sx * 176 * Math.sin(r) });
  const L = pan(-1), R = pan(1);
  return (
    <G {...p}>
      <g transform={`rotate(${a} 0 -170)`}><Im n="O22_balance_scale" w={560} h={430} /></g>
      <g transform={`translate(${L.x} ${L.y})`}>{left}</g>
      <g transform={`translate(${R.x} ${R.y})`}>{right}</g>
    </G>
  );
};

export { Check, Cross, Puzzle };
