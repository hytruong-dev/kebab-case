// CurioShift 9:16 YouTube Short (1080x1920, 60fps)
// Visual grammar inspired by @IfverseTales (top escalating status pill, huge expressive center visual,
// bold ALL-CAPS outlined 2-color kinetic captions above the 20% bottom safe zone, @CurioShiftMind watermark,
// and bottom funnel pill pointing to the Related Video) fused with CurioShift's flat-vector Gemini assets (TASTE-35).
import React from "react";
import { AbsoluteFill, Easing, Html5Audio, Img, Sequence, interpolate, random, spring, staticFile, useCurrentFrame } from "remotion";
import { C, FONT, FPS, lerp, pop, ramp } from "./kit";

export type ShortItem = {
  id: string;
  shot: string;
  show: string;
  start: number;
  dur: number;
};

export type BrainShortProps = {
  items: ShortItem[];
  total: number;
  tail: number;
  withAudio: boolean;
  ep?: string;
  audioDir?: string;
};

export function brainShortDuration(p: BrainShortProps): number {
  return Math.max(FPS * 3, Math.ceil((p.total + p.tail) * FPS));
}

const SW = 1080;
const SH = 1920;

const asset = (ep: string, file: string) => staticFile(`brain/${ep}/${file}`);

type PillSpec = {
  left: string;
  right?: string;
  strikeLeft?: boolean;
  accent: "amber" | "coral" | "cyan";
  bgImg: string;
};

const PILLS: Record<string, PillSpec> = {
  s01_hook:      { left: "LABEL:", right: "LAZY", strikeLeft: true, accent: "coral", bgImg: "H1_desk_hook.jpg" },
  s02_twist:     { left: "TIME PROBLEM?", right: "NO.", accent: "amber", bgImg: "H1_desk_hook.jpg" },
  s03_threat:    { left: "AMYGDALA", right: "THREAT 100%", accent: "coral", bgImg: "H2_brain_roommates.jpg" },
  s04_caveman:   { left: "SURVIVAL MODE", right: "ACTIVE", accent: "coral", bgImg: "H2_brain_roommates.jpg" },
  s05_flight:    { left: "FIGHT OR FLIGHT", right: "FLIGHT", accent: "amber", bgImg: "H4_doom_loop.jpg" },
  s06_phone:     { left: "DOPAMINE", right: "HIJACKED", accent: "coral", bgImg: "H4_doom_loop.jpg" },
  s07_loop:      { left: "RELIEF 5s", right: "GUILT 100%", accent: "coral", bgImg: "H3_present_future.jpg" },
  s08_willpower: { left: "WILLPOWER", right: "0% WIN RATE", accent: "coral", bgImg: "H4_doom_loop.jpg" },
  s09_hack:      { left: "TRICK #1", right: "5-MIN RULE", accent: "amber", bgImg: "H5_three_hacks.jpg" },
  s10_cta:       { left: "3 BRAIN TRICKS", right: "FULL VIDEO", accent: "amber", bgImg: "H5_three_hacks.jpg" },
  // Short 02 (funnel -> EP02 Cheap Dopamine)
  d01_hook:      { left: "SCROLL TIME:", right: "5 MIN", strikeLeft: true, accent: "coral", bgImg: "H1_scroll_trap.jpg" },
  d02_vanish:    { left: "REALITY", right: "90 MIN GONE", accent: "coral", bgImg: "H1_scroll_trap.jpg" },
  d03_dopamine:  { left: "DOPAMINE", right: "PURE CRAVING", accent: "amber", bgImg: "H2_slot_brain.jpg" },
  d04_slot:      { left: "PULL TO REFRESH", right: "SLOT MACHINE", accent: "coral", bgImg: "H2_slot_brain.jpg" },
  d05_wanting:   { left: "WANTING 100%", right: "JOY 0%", accent: "coral", bgImg: "H2_slot_brain.jpg" },
  d06_seesaw:    { left: "BRAIN SEESAW", right: "PLEASURE / PAIN", accent: "amber", bgImg: "H3_seesaw_crash.jpg" },
  d07_crash:     { left: "GREMLIN CRASH", right: "BELOW ZERO", accent: "coral", bgImg: "H3_seesaw_crash.jpg" },
  d08_silent:    { left: "SILENT PHONE", right: "BRAIN DRAIN", accent: "coral", bgImg: "H4_brain_drain.jpg" },
  d09_reset:     { left: "STEP #1", right: "45-MIN RESET", accent: "amber", bgImg: "H5_reset_protocol.jpg" },
  d10_cta:       { left: "3 RESET STEPS", right: "FULL VIDEO", accent: "amber", bgImg: "H5_reset_protocol.jpg" },
  // Short 03 (funnel -> EP03 Attention Residue)
  a01_hook:      { left: "SKILL:", right: "MULTITASK", strikeLeft: true, accent: "coral", bgImg: "H1_tab_storm.jpg" },
  a02_iq_drop:   { left: "IQ IMPACT", right: "-10 POINTS", accent: "coral", bgImg: "H1_tab_storm.jpg" },
  a03_pingpong:  { left: "BRAIN LANE", right: "1 TRACK ONLY", accent: "amber", bgImg: "H2_switch_track.jpg" },
  a04_tax:       { left: "SWITCH TAX", right: "40% LOST", accent: "coral", bgImg: "H2_switch_track.jpg" },
  a05_stanford:  { left: "STANFORD TEST", right: "WORST FILTER", accent: "coral", bgImg: "H3_stanford_filter.jpg" },
  a06_residue:   { left: "RESIDUE", right: "30% STUCK", accent: "coral", bgImg: "H4_residue_threads.jpg" },
  a07_twentythree: { left: "ONE PEEK", right: "23M 15S COST", accent: "coral", bgImg: "H4_residue_threads.jpg" },
  a08_zeigarnik: { left: "OPEN LOOP", right: "ALARM ON", accent: "amber", bgImg: "H5_clear_protocol.jpg" },
  a09_bookmark:  { left: "FIX #1", right: "10-SEC BOOKMARK", accent: "amber", bgImg: "H5_clear_protocol.jpg" },
  a10_cta:       { left: "3 RESIDUE FIXES", right: "FULL VIDEO", accent: "amber", bgImg: "H5_clear_protocol.jpg" },
  // Short 04 (funnel -> EP04 Analysis Paralysis)
  p01_hook:      { left: "24 JAMS", right: "ONLY 3% BOUGHT", accent: "coral", bgImg: "H1_goal_crossroads.jpg" },
  p02_six:       { left: "6 JAMS ONLY", right: "10X MORE SALES", accent: "amber", bgImg: "H2_jam_overload.jpg" },
  p03_ram:       { left: "WORKING RAM", right: "4 SLOTS MAX", accent: "amber", bgImg: "H2_jam_overload.jpg" },
  p04_fmri:      { left: "PAST 24 CHOICES", right: "ACC CRASHES", accent: "coral", bgImg: "H3_frozen_cortex.jpg" },
  p05_loss:      { left: "EVERY CHOICE", right: "2X REGRET PAIN", accent: "coral", bgImg: "H3_frozen_cortex.jpg" },
  p06_fatigue:   { left: "TIRED BRAIN", right: "DEFAULT = ZERO", accent: "coral", bgImg: "H4_maximizer_loop.jpg" },
  p07_fix1:      { left: "FIX #1", right: "2-OPTION FUNNEL", accent: "amber", bgImg: "H5_clean_funnel.jpg" },
  p08_door:      { left: "FIX #2", right: "60-SEC 2-WAY DOOR", accent: "amber", bgImg: "H5_clean_funnel.jpg" },
  p09_satisfice: { left: "FIX #3", right: "80% GOOD ENOUGH", accent: "amber", bgImg: "H5_clean_funnel.jpg" },
  p10_cta:       { left: "3 UNFREEZE STEPS", right: "FULL VIDEO", accent: "amber", bgImg: "H5_clean_funnel.jpg" },
  // Short 05 (funnel -> EP05 The Habit Loop)
  s5_01_hook:    { left: "PASSION GOAL", right: "STILL DODGED", accent: "coral", bgImg: "H1_loved_goal_dodge.jpg" },
  s5_02_chunk:   { left: "DAILY ACTIONS", right: "43% AUTOPILOT", accent: "amber", bgImg: "H2_mit_basal_maze.jpg" },
  s5_03_mit:     { left: "MIT BRAIN SCAN", right: "CORTEX SILENT", accent: "coral", bgImg: "H2_mit_basal_maze.jpg" },
  s5_04_cue:     { left: "DOPAMINE SPIKE", right: "AT THE CUE", accent: "amber", bgImg: "H3_cue_hijack_wave.jpg" },
  s5_05_friction:{ left: "WILLPOWER", right: "LOSES TO CUES", accent: "coral", bgImg: "H3_cue_hijack_wave.jpg" },
  s5_06_threat:  { left: "LOVED GOAL", right: "EGO THREAT", accent: "coral", bgImg: "H4_identity_shield.jpg" },
  s5_07_twenty:  { left: "FIX #1", right: "20-SEC FRICTION", accent: "amber", bgImg: "H5_loop_rewriter.jpg" },
  s5_08_bundle:  { left: "FIX #2", right: "+51% BUNDLING", accent: "amber", bgImg: "H5_loop_rewriter.jpg" },
  s5_09_never:   { left: "66-DAY WIRE", right: "NEVER MISS 2X", accent: "cyan", bgImg: "H5_loop_rewriter.jpg" },
  s5_10_cta:     { left: "HABIT REWRITER", right: "FULL VIDEO", accent: "amber", bgImg: "H5_loop_rewriter.jpg" },
  // Short 06 (funnel -> EP06 7-Day Neuroplasticity Reset)
  s6_01_hook:    { left: "10 MIN BOREDOM", right: "REWIRES BRAIN", accent: "amber", bgImg: "H4_boredom_walk.jpg" },
  s6_02_detox:   { left: "DAY-3 DETOX", right: "ALWAYS CRASHES", accent: "coral", bgImg: "H1_day3_detox_crash.jpg" },
  s6_03_keys:    { left: "DEEP FOCUS", right: "ONLY TAGS", accent: "amber", bgImg: "H2_two_key_plasticity.jpg" },
  s6_04_grind:   { left: "10-HR GRIND", right: "ZERO WIRING", accent: "coral", bgImg: "H3_offline_replay.jpg" },
  s6_05_replay:  { left: "20-MIN NSDR", right: "20X REPLAY", accent: "cyan", bgImg: "H3_offline_replay.jpg" },
  s6_06_morning: { left: "STEP #1", right: "30-MIN NO SCROLL", accent: "amber", bgImg: "H4_boredom_walk.jpg" },
  s6_07_boredom: { left: "STEP #2", right: "10-MIN ZERO AUDIO", accent: "cyan", bgImg: "H4_boredom_walk.jpg" },
  s6_08_walk:    { left: "20-MIN WALK", right: "+60% IDEAS", accent: "amber", bgImg: "H4_boredom_walk.jpg" },
  s6_09_sleep:   { left: "5-MIN BED LIST", right: "CEMENTS MYELIN", accent: "cyan", bgImg: "H5_nsdr_night_offload.jpg" },
  s6_10_cta:     { left: "7-DAY RESET", right: "SEASON FINALE", accent: "amber", bgImg: "H5_nsdr_night_offload.jpg" },
  // Short 07 (funnel -> EP07 Spotlight Effect)
  s7_01_hook:    { left: "AWKWARD SLIP", right: "EXAGGERATED 2X", accent: "coral", bgImg: "H1_spotlight_crowd.jpg" },
  s7_02_cornell: { left: "CORNELL LAB", right: "MANILOW SHIRT", accent: "amber", bgImg: "H2_manilow_room.jpg" },
  s7_03_stat:    { left: "GUESSED 50%", right: "ONLY 23% SAW", accent: "cyan", bgImg: "H2_manilow_room.jpg" },
  s7_04_busy:    { left: "EVERYONE", right: "OWN SPOTLIGHT", accent: "amber", bgImg: "H1_spotlight_crowd.jpg" },
  s7_05_pain:    { left: "REJECTION", right: "PHYSICAL PAIN", accent: "coral", bgImg: "H3_dacc_pain_alarm.jpg" },
  s7_06_tax:     { left: "SELF-WATCH", right: "DRAINS BATTERY", accent: "coral", bgImg: "H3_dacc_pain_alarm.jpg" },
  s7_07_fix1:    { left: "FIX #1", right: "FLIP LENS IN 5S", accent: "cyan", bgImg: "H4_selfie_vs_outward.jpg" },
  s7_08_fix2:    { left: "FIX #2", right: "PRATFALL WARMTH", accent: "amber", bgImg: "H5_pratfall_warmth.jpg" },
  s7_09_rule:    { left: "5-DAY FILTER", right: "PRESENCE WINS", accent: "cyan", bgImg: "H5_pratfall_warmth.jpg" },
  s7_10_cta:     { left: "SPOTLIGHT FIX", right: "FULL VIDEO", accent: "amber", bgImg: "H4_selfie_vs_outward.jpg" },
  // Short 08 (funnel -> EP08 Zeigarnik Noise Trap)
  s8_01_hook:    { left: "2:07 AM", right: "MIND REPLAYING", accent: "coral", bgImg: "H1_two_am_tabs.jpg" },
  s8_02_waiter:  { left: "1927 CAFE", right: "UNPAID ORDERS", accent: "amber", bgImg: "H2_vienna_waiter.jpg" },
  s8_03_2x:      { left: "OPEN LOOPS", right: "PING 2X LOUDER", accent: "coral", bgImg: "H2_vienna_waiter.jpg" },
  s8_04_night:   { left: "MIDNIGHT", right: "47 OPEN TABS", accent: "coral", bgImg: "H1_two_am_tabs.jpg" },
  s8_05_fsu:     { left: "FSU STUDY", right: "DON'T FINISH", accent: "cyan", bgImg: "H3_baumeister_plan.jpg" },
  s8_06_plan:    { left: "CONCRETE PLAN", right: "ALARM TURNS OFF", accent: "cyan", bgImg: "H3_baumeister_plan.jpg" },
  s8_07_dump:    { left: "STEP #1", right: "3-MIN PAPER DUMP", accent: "amber", bgImg: "H5_night_shutdown.jpg" },
  s8_08_worry:   { left: "STEP #2", right: "15-MIN WORRY SLOT", accent: "amber", bgImg: "H5_night_shutdown.jpg" },
  s8_09_sigh:    { left: "STEP #3", right: "2 SLOW SIGHS", accent: "cyan", bgImg: "H4_rumination_vs_sigh.jpg" },
  s8_10_cta:     { left: "2 AM RESET", right: "FULL VIDEO", accent: "amber", bgImg: "H5_night_shutdown.jpg" },
  // Short 09 (funnel -> EP09 Why Being Wrong Feels Right)
  s9_01_hook:    { left: "DEAD WRONG", right: "STILL FIGHTS", accent: "coral", bgImg: "H1_courtroom_brain.jpg" },
  s9_02_cornell: { left: "SCORED 12%", right: "GUESSED 62%", accent: "amber", bgImg: "H2_dunning_curve.jpg" },
  s9_03_fmri:    { left: "EMORY fMRI", right: "CONTRADICTION", accent: "coral", bgImg: "H3_fmri_rationalize.jpg" },
  s9_04_logic_off:{ left: "LOGIC CORTEX", right: "SHUTS OFF", accent: "coral", bgImg: "H3_fmri_rationalize.jpg" },
  s9_05_dopamine:{ left: "EXCUSES", right: "FIRE DOPAMINE", accent: "amber", bgImg: "H3_fmri_rationalize.jpg" },
  s9_06_soldier: { left: "SOLDIER MODE", right: "HIDES TRUTH", accent: "coral", bgImg: "H4_soldier_vs_scout.jpg" },
  s9_07_fix1:    { left: "HABIT #1", right: "V1.0 SOFTWARE", accent: "cyan", bgImg: "H5_software_patch.jpg" },
  s9_08_fix2:    { left: "HABIT #2", right: "STEELMAN FIRST", accent: "cyan", bgImg: "H4_soldier_vs_scout.jpg" },
  s9_09_fix3:    { left: "HABIT #3", right: "FALSIFY TEST", accent: "amber", bgImg: "H5_software_patch.jpg" },
  s9_10_cta:     { left: "SCOUT MINDSET", right: "FULL VIDEO", accent: "amber", bgImg: "H4_soldier_vs_scout.jpg" },
  // Short 10 (funnel -> EP10 5 Mental Traps)
  s10_01_hook:   { left: "4 TRAPS", right: "SMART BRAINS", accent: "coral", bgImg: "H1_five_puppet_traps.jpg" },
  s10_02_confirm:{ left: "TRAP #1", right: "80% FAIL 2-4-6", accent: "amber", bgImg: "H2_wason_sunk_ski.jpg" },
  s10_03_sunk:   { left: "TRAP #2", right: "54% WORSE SKI", accent: "coral", bgImg: "H2_wason_sunk_ski.jpg" },
  s10_04_anchor: { left: "TRAP #3", right: "WHEEL DOUBLES", accent: "amber", bgImg: "H3_wheel_and_plane.jpg" },
  s10_05_vivid:  { left: "TRAP #4", right: "VIVID FEAR", accent: "coral", bgImg: "H3_wheel_and_plane.jpg" },
  s10_06_blame:  { left: "TRAP #5", right: "BLAME VS LUCK", accent: "coral", bgImg: "H4_attribution_spotlight.jpg" },
  s10_07_check1: { left: "60-SEC", right: "HYGIENE CHECK", accent: "cyan", bgImg: "H5_hygiene_checklist.jpg" },
  s10_08_check2: { left: "CLEAN SLATE", right: "+ BASE RATE", accent: "cyan", bgImg: "H5_hygiene_checklist.jpg" },
  s10_09_check3: { left: "HUNT 1 FACT", right: "TO BREAK IT", accent: "amber", bgImg: "H5_hygiene_checklist.jpg" },
  s10_10_cta:    { left: "5 MENTAL TRAPS", right: "SEASON 2 FINALE", accent: "amber", bgImg: "H5_hygiene_checklist.jpg" },
  // Short 11 (funnel -> EP11 5 Power Leaks)
  s11_01_hook:     { left: "2.0 SECONDS", right: "GRADED FIRST", accent: "coral", bgImg: "H1_two_second_halo.jpg" },
  s11_02_harvard:  { left: "HARVARD 1993", right: "MUTE 2-SEC CLIP", accent: "amber", bgImg: "H2_ambady_warm_cold.jpg" },
  s11_03_halo:     { left: "ONE HALO", right: "TILTS LOGIC", accent: "amber", bgImg: "H2_ambady_warm_cold.jpg" },
  s11_04_leak1:    { left: "LEAK #1", right: "SORRY REFLEX", accent: "coral", bgImg: "H3_five_power_leaks.jpg" },
  s11_05_leak2:    { left: "LEAK #2", right: "HEDGING + UPTALK", accent: "coral", bgImg: "H3_five_power_leaks.jpg" },
  s11_06_leak3:    { left: "LEAK #3", right: "SPEED PANIC", accent: "coral", bgImg: "H3_five_power_leaks.jpg" },
  s11_07_fix1:     { left: "FIX #1", right: "THANK > SORRY", accent: "cyan", bgImg: "H4_fiske_warm_strong.jpg" },
  s11_08_fix2:     { left: "FIX #2", right: "2-SEC SILENCE", accent: "cyan", bgImg: "H4_fiske_warm_strong.jpg" },
  s11_09_warm:     { left: "WARM + STRONG", right: "INSTANT STATUS", accent: "amber", bgImg: "H5_crown_pause_calm.jpg" },
  s11_10_cta:      { left: "POWER LEAKS", right: "FULL GUIDE", accent: "amber", bgImg: "H5_crown_pause_calm.jpg" },
  // Short 12 (funnel -> EP12 Why Smart Brains Confess To Lies)
  s12_01_hook:     { left: "75% OBEYED", right: "OBVIOUS LIE", accent: "coral", bgImg: "H1_six_wrong_fingers.jpg" },
  s12_02_asch:     { left: "ASCH 1951", right: "7 ACTORS LIED", accent: "amber", bgImg: "H1_six_wrong_fingers.jpg" },
  s12_03_fmri:     { left: "EMORY fMRI", right: "WARPED VISION", accent: "coral", bgImg: "H3_berns_fmri_warp.jpg" },
  s12_04_pain:     { left: "STANDING ALONE", right: "FEELS DANGEROUS", accent: "coral", bgImg: "H3_berns_fmri_warp.jpg" },
  s12_05_door:     { left: "TINY YES", right: "4X COMPLIANCE", accent: "amber", bgImg: "H2_smoke_room_crowd.jpg" },
  s12_06_stanford: { left: "17% JUMPED", right: "TO 76% YES", accent: "coral", bgImg: "H2_smoke_room_crowd.jpg" },
  s12_07_shield1:  { left: "SHIELD #1", right: "TEST ALONE", accent: "cyan", bgImg: "H4_shield_four_check.jpg" },
  s12_08_shield2:  { left: "SHIELD #2", right: "24H RULE", accent: "cyan", bgImg: "H4_shield_four_check.jpg" },
  s12_09_ally:     { left: "1 ALLY VOICE", right: "-80% HERD PULL", accent: "amber", bgImg: "H5_one_ally_unlock.jpg" },
  s12_10_cta:      { left: "HERD TRAP", right: "FULL BREAKDOWN", accent: "amber", bgImg: "H5_one_ally_unlock.jpg" },
  // Short 13 (funnel -> EP13 Exhausted After Resting)
  s13_01_hook:     { left: "MONDAY DRAIN", right: "STUCK AT 12%", accent: "coral", bgImg: "H1_couch_twelve_battery.jpg" },
  s13_02_freeze:   { left: "SOFA SCROLL", right: "GAS + BRAKE", accent: "coral", bgImg: "H2_gas_brake_freeze.jpg" },
  s13_03_simmer:   { left: "LOOKS CALM", right: "CORTISOL BURNS", accent: "coral", bgImg: "H2_gas_brake_freeze.jpg" },
  s13_04_glymph:   { left: "GLYMPHATIC", right: "WASH BLOCKED", accent: "amber", bgImg: "H3_glymphatic_night_wash.jpg" },
  s13_05_tv:       { left: "TACTILE PLAY", right: "BEATS SCREENS", accent: "cyan", bgImg: "H3_glymphatic_night_wash.jpg" },
  s13_06_step1:    { left: "STEP #1", right: "6-MIN WALK", accent: "cyan", bgImg: "H4_four_reset_gears.jpg" },
  s13_07_step2:    { left: "STEP #2", right: "15-MIN NSDR", accent: "cyan", bgImg: "H4_four_reset_gears.jpg" },
  s13_08_dopamine: { left: "NSDR SCANS", right: "+65% DOPAMINE", accent: "amber", bgImg: "H5_recharged_morning.jpg" },
  s13_09_save:     { left: "REAL RESET", right: "TONIGHT AT 9", accent: "cyan", bgImg: "H5_recharged_morning.jpg" },
  s13_10_cta:      { left: "FAKE REST", right: "FULL PROTOCOL", accent: "amber", bgImg: "H5_recharged_morning.jpg" },
  // Short 14 (funnel -> EP14 Why Former Smart Kids Freeze)
  s14_01_hook:     { left: "SMART AT 13", right: "FROZEN AT 25", accent: "coral", bgImg: "H1_cracked_smart_badge.jpg" },
  s14_02_dweck:    { left: "COLUMBIA 1998", right: "1 PRAISE PHRASE", accent: "amber", bgImg: "H2_dweck_split_paths.jpg" },
  s14_03_crash:    { left: "SMART PRAISED", right: "DODGED HARD", accent: "coral", bgImg: "H2_dweck_split_paths.jpg" },
  s14_04_lied:     { left: "40% LIED", right: "PROTECTED LABEL", accent: "coral", bgImg: "H2_dweck_split_paths.jpg" },
  s14_05_anhedonia:{ left: "HIGH BAR", right: "NUMBS DOPAMINE", accent: "coral", bgImg: "H3_flat_spark_meter.jpg" },
  s14_06_fix1:     { left: "FIX #1", right: "UGLY DRAFT ZERO", accent: "cyan", bgImg: "H4_draft_zero_desk.jpg" },
  s14_07_fix2:     { left: "FIX #2", right: "SCORE REPS ONLY", accent: "amber", bgImg: "H4_draft_zero_desk.jpg" },
  s14_08_play:     { left: "FIX #3", right: "PRIVATE PLAY", accent: "cyan", bgImg: "H5_unwatched_play_glow.jpg" },
  s14_09_save:     { left: "DROP ARMOR", right: "START MESSY", accent: "amber", bgImg: "H5_unwatched_play_glow.jpg" },
  s14_10_cta:      { left: "GIFTED FREEZE", right: "FULL FIX GUIDE", accent: "amber", bgImg: "H5_unwatched_play_glow.jpg" },
  // Short 15 (funnel -> EP15 Fix Scroll-Broken Memory)
  s15_01_hook:     { left: "READ 4 TIMES", right: "ZERO KEPT", accent: "coral", bgImg: "H1_scroll_broken_page.jpg" },
  s15_02_fscan:    { left: "SHORT FEEDS", right: "WIRED F-SCAN", accent: "coral", bgImg: "H2_paper_vs_screen.jpg" },
  s15_03_google:   { left: "GOOGLE EFFECT", right: "WIPES MEMORY", accent: "amber", bgImg: "H2_paper_vs_screen.jpg" },
  s15_04_meta:     { left: "171K READERS", right: "PAPER BEATS UI", accent: "cyan", bgImg: "H2_paper_vs_screen.jpg" },
  s15_05_step1:    { left: "STEP #1", right: "02:00 BOOK RULE", accent: "cyan", bgImg: "H4_two_min_pen_pacer.jpg" },
  s15_06_pen:      { left: "STEP #2", right: "PEN PACER LINE", accent: "amber", bgImg: "H4_two_min_pen_pacer.jpg" },
  s15_07_recall:   { left: "STEP #3", right: "10s RETRIEVAL", accent: "cyan", bgImg: "H3_testing_effect_bridge.jpg" },
  s15_08_testing:  { left: "RECALL TEST", right: "+50% AT DAY 7", accent: "cyan", bgImg: "H3_testing_effect_bridge.jpg" },
  s15_09_save:     { left: "8 MIN TONIGHT", right: "REBUILD MEMORY", accent: "amber", bgImg: "H5_feynman_clarity_sun.jpg" },
  s15_10_cta:      { left: "8-MIN REWIRE", right: "SEASON 3 FINALE", accent: "amber", bgImg: "H6_season3_atlas_gold.jpg" },
};

const accentHex = (a: PillSpec["accent"]) => (a === "coral" ? C.coral : a === "cyan" ? "#38BDF8" : C.amber);

/** Full-bleed 9:16 atmospheric stage with blurred hero art, blueprint grid, spotlight & particles. */
const ShortStage: React.FC<{ bgImg: string; accent: PillSpec["accent"]; ep: string; t: number; d: number }> = ({
  bgImg, accent, ep, t, d,
}) => {
  const glow = accentHex(accent);
  const zoom = 1.08 + 0.08 * ramp(t, 0, Math.max(d, 0.5));
  const panX = Math.sin(t * 0.8) * 14;
  return (
    <AbsoluteFill style={{ background: C.bg, overflow: "hidden" }}>
      <Img
        src={asset(ep, bgImg)}
        style={{
          position: "absolute", inset: -40, width: "calc(100% + 80px)", height: "calc(100% + 80px)",
          objectFit: "cover",
          transform: `translateX(${panX}px) scale(${zoom})`,
          filter: "blur(10px) saturate(1.24) brightness(0.58)",
          opacity: 0.84,
        }}
      />
      <div
        style={{
          position: "absolute", inset: 0,
          background: `radial-gradient(ellipse 920px 760px at 540px 840px, ${glow}3C, rgba(11,17,32,0.48) 54%, rgba(7,11,20,0.88) 100%)`,
        }}
      />
      <svg viewBox={`0 0 ${SW} ${SH}`} width={SW} height={SH} style={{ position: "absolute", inset: 0, opacity: 0.09 }}>
        <defs>
          <pattern id="shortGrid" width="72" height="72" patternUnits="userSpaceOnUse">
            <path d="M 72 0 L 0 0 0 72" fill="none" stroke="#94A3B8" strokeWidth="1.2" />
          </pattern>
        </defs>
        <rect width={SW} height={SH} fill="url(#shortGrid)" />
      </svg>
      <svg viewBox={`0 0 ${SW} ${SH}`} width={SW} height={SH} style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
        {Array.from({ length: 24 }, (_, i) => {
          const bx = random(`sx-${i}`) * SW;
          const by = ((random(`sy-${i}`) * SH - t * (28 + random(`sv-${i}`) * 36)) % SH + SH) % SH;
          const r = 2 + random(`sr-${i}`) * 3.5;
          const op = 0.14 + random(`so-${i}`) * 0.28;
          return <circle key={i} cx={bx} cy={by} r={r} fill={i % 3 === 0 ? glow : "#E2E8F0"} opacity={op} />;
        })}
      </svg>
    </AbsoluteFill>
  );
};

/** Signature @IfverseTales top escalating pill header (sits cleanly at y=140px inside top safe zone). */
const TopStatusPill: React.FC<{ spec: PillSpec; t: number }> = ({ spec, t }) => {
  const f = Math.round(t * FPS);
  const s = spring({ fps: FPS, frame: f, config: { damping: 14, stiffness: 220, mass: 0.7 } });
  const col = accentHex(spec.accent);
  const pulse = spec.accent === "coral" ? 0.82 + 0.18 * Math.sin(t * 10) : 1;
  const slashW = spec.strikeLeft ? ramp(t, 0.35, 0.25) : 0;

  return (
    <div
      style={{
        position: "absolute", top: 145, left: 48, right: 48,
        display: "flex", justifyContent: "center",
        transform: `scale(${0.86 + 0.14 * s}) translateY(${(1 - s) * -28}px)`,
        opacity: Math.min(1, s * 1.4),
      }}
    >
      <div
        style={{
          display: "inline-flex", alignItems: "center", gap: 20,
          background: "rgba(9, 14, 28, 0.92)",
          border: `3.5px solid ${col}`,
          boxShadow: `0 14px 40px rgba(0,0,0,0.65), 0 0 ${Math.round(28 * pulse)}px ${col}66`,
          borderRadius: 999,
          padding: "16px 38px",
          fontFamily: FONT, fontWeight: 900, fontSize: 40, letterSpacing: 1.2,
          color: "#F8FAFC",
          textTransform: "uppercase",
        }}
      >
        <span>{spec.left}</span>
        {spec.right && (
          <>
            <span style={{ color: col, opacity: 0.8 }}>•</span>
            <span style={{ position: "relative", color: col }}>
              {spec.right}
              {spec.strikeLeft && (
                <span
                  style={{
                    position: "absolute", left: -8, top: "50%",
                    height: 9, width: `${Math.round(slashW * 114)}%`,
                    background: C.coral, borderRadius: 6,
                    transform: "translateY(-50%) rotate(-5deg)",
                    boxShadow: "0 0 14px rgba(244,63,94,0.95)",
                  }}
                />
              )}
            </span>
          </>
        )}
      </div>
    </div>
  );
};

/** Helper for placing a Gemini PNG inside the 9:16 stage with spring pop + continuous breathing motion. */
const Sprite: React.FC<{
  ep: string;
  file: string;
  x: number;
  y: number;
  w: number;
  h: number;
  t: number;
  delay?: number;
  rot?: number;
  floatAmp?: number;
  glow?: string;
  scale?: number;
}> = ({ ep, file, x, y, w, h, t, delay = 0, rot = 0, floatAmp = 8, glow, scale = 1 }) => {
  const k = pop(t, delay, 0.32);
  const dy = Math.sin((t - delay) * 3.1) * floatAmp;
  const sc = (0.72 + 0.28 * k) * scale;
  return (
    <div
      style={{
        position: "absolute",
        left: x - w / 2,
        top: y - h / 2 + dy,
        width: w,
        height: h,
        opacity: k,
        transform: `scale(${sc}) rotate(${rot}deg)`,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        pointerEvents: "none",
      }}
    >
      <Img
        src={asset(ep, file)}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "contain",
          filter: glow
            ? `drop-shadow(0 0 28px ${glow}) drop-shadow(0 18px 26px rgba(0,0,0,0.55))`
            : "drop-shadow(0 18px 28px rgba(0,0,0,0.55))",
        }}
      />
    </div>
  );
};

/** Center 9:16 visual choreography for all 10 rapid-fire beats. */
const ShotVisual: React.FC<{ shot: string; ep: string; t: number; d: number }> = ({ shot, ep, t, d }) => {
  const p = ramp(t, 0, Math.max(d, 0.4));

  switch (shot) {
    case "s01_hook": {
      const shake = t < 0.45 ? Math.sin(t * 58) * (1 - t / 0.45) * 14 : 0;
      return (
        <AbsoluteFill style={{ transform: `translateX(${shake}px)` }}>
          <Sprite ep={ep} file="M03_shocked.png" x={540} y={820} w={840} h={840} t={t} delay={0} floatAmp={6} glow="rgba(244,63,94,0.52)" scale={1.0 + 0.08 * p} />
        </AbsoluteFill>
      );
    }

    case "s02_twist": {
      const cross = pop(t, 0.55, 0.25);
      const brainK = pop(t, 0.95, 0.32);
      return (
        <AbsoluteFill>
          <Sprite ep={ep} file="O44_timer_5min.png" x={310} y={760} w={420} h={420} t={t} delay={0} rot={-6} />
          {/* Coral X over the clock */}
          <svg viewBox={`0 0 ${SW} ${SH}`} width={SW} height={SH} style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
            <g opacity={cross} transform={`translate(310 760) scale(${0.6 + 0.4 * cross})`}>
              <line x1={-150} y1={-150} x2={150} y2={150} stroke={C.coral} strokeWidth={28} strokeLinecap="round" />
              <line x1={150} y1={-150} x2={-150} y2={150} stroke={C.coral} strokeWidth={28} strokeLinecap="round" />
            </g>
          </svg>
          <Sprite ep={ep} file="O02_brain_glow.png" x={710} y={840} w={500} h={500} t={t} delay={0.65} glow="rgba(245,158,11,0.7)" scale={0.95 + 0.1 * brainK} />
        </AbsoluteFill>
      );
    }

    case "s03_threat": {
      const pulse = 1 + 0.16 * Math.sin(t * 11);
      return (
        <AbsoluteFill>
          {/* Pulsing alarm sonar rings behind head */}
          <svg viewBox={`0 0 ${SW} ${SH}`} width={SW} height={SH} style={{ position: "absolute", inset: 0 }}>
            {[0, 1, 2].map((i) => {
              const phase = (t * 1.15 + i * 0.33) % 1;
              return (
                <circle
                  key={i}
                  cx={540} cy={780}
                  r={170 + phase * 320}
                  fill="none" stroke={C.coral} strokeWidth={8 * (1 - phase)}
                  opacity={(1 - phase) * 0.72}
                />
              );
            })}
          </svg>
          <Sprite ep={ep} file="O01_head_section.png" x={470} y={810} w={680} h={740} t={t} delay={0} floatAmp={5} glow="rgba(244,63,94,0.45)" />
          <Sprite ep={ep} file="C02_amygdala.png" x={760} y={620} w={360} h={360} t={t} delay={0.5} scale={pulse * 0.92} glow="rgba(244,63,94,0.85)" />
          <Sprite ep={ep} file="O16_alarm_button.png" x={770} y={1020} w={290} h={290} t={t} delay={1.0} glow="rgba(244,63,94,0.75)" />
        </AbsoluteFill>
      );
    }

    case "s04_caveman": {
      const runX = -40 + p * 110;
      const chaseX = -90 + p * 135;
      return (
        <AbsoluteFill>
          {/* High-energy speed lines */}
          <svg viewBox={`0 0 ${SW} ${SH}`} width={SW} height={SH} style={{ position: "absolute", inset: 0, opacity: 0.35 }}>
            {[460, 580, 710, 840, 970, 1100].map((y, i) => {
              const offset = ((t * 1400 + i * 210) % 1400) - 200;
              return <line key={i} x1={1200 - offset} y1={y} x2={1480 - offset} y2={y} stroke="#F59E0B" strokeWidth={5} strokeLinecap="round" />;
            })}
          </svg>
          <Sprite ep={ep} file="O48_flame.png" x={235 + chaseX} y={820} w={420} h={460} t={t} delay={0} floatAmp={12} glow="rgba(244,63,94,0.75)" />
          <Sprite ep={ep} file="C02_amygdala.png" x={335 + chaseX} y={850} w={390} h={390} t={t} delay={0.08} floatAmp={14} glow="rgba(244,63,94,0.65)" />
          <Sprite ep={ep} file="C03_caveman.png" x={750 + runX} y={830} w={470} h={470} t={t} delay={0.18} floatAmp={18} glow="rgba(245,158,11,0.5)" />
        </AbsoluteFill>
      );
    }

    case "s05_flight": {
      const sprint = ramp(t, 0.7, Math.max(d - 0.7, 0.5));
      return (
        <AbsoluteFill>
          <Sprite ep={ep} file="O17_spreadsheet.png" x={300} y={760} w={460} h={460} t={t} delay={0} rot={-5} glow="rgba(244,63,94,0.4)" />
          <Sprite ep={ep} file="M12_running.png" x={660 + sprint * 140} y={880} w={580} h={580} t={t} delay={0.45} floatAmp={15} glow="rgba(245,158,11,0.45)" />
        </AbsoluteFill>
      );
    }

    case "s06_phone": {
      const notif = pop(t, 0.55, 0.22);
      const notif2 = pop(t, 1.15, 0.22);
      return (
        <AbsoluteFill>
          <Sprite ep={ep} file="M06_distracted.png" x={370} y={870} w={620} h={620} t={t} delay={0} floatAmp={6} />
          <Sprite ep={ep} file="O05_smartphone.png" x={740} y={760} w={450} h={450} t={t} delay={0.25} rot={8} glow="rgba(245,158,11,0.75)" />
          {/* Floating red notification badges */}
          <div style={{ position: "absolute", left: 790, top: 470, opacity: notif, transform: `scale(${0.6 + 0.4 * notif})` }}>
            <div style={{ background: C.coral, color: "#FFF", fontFamily: FONT, fontWeight: 900, fontSize: 42, borderRadius: 999, padding: "10px 26px", boxShadow: "0 10px 26px rgba(244,63,94,0.7)" }}>
              +99
            </div>
          </div>
          <div style={{ position: "absolute", left: 590, top: 530, opacity: notif2, transform: `scale(${0.6 + 0.4 * notif2})` }}>
            <div style={{ background: C.amber, color: "#0B1120", fontFamily: FONT, fontWeight: 900, fontSize: 34, borderRadius: 999, padding: "8px 22px", boxShadow: "0 10px 26px rgba(245,158,11,0.7)" }}>
              DOPAMINE!
            </div>
          </div>
        </AbsoluteFill>
      );
    }

    case "s07_loop": {
      const splitShift = ramp(t, 1.35, 0.32);
      return (
        <AbsoluteFill>
          {/* Top calm half -> Bottom panic half */}
          <div style={{ position: "absolute", inset: 0, opacity: 1 - splitShift * 0.45, transform: `translateY(${-splitShift * 140}px)` }}>
            <Sprite ep={ep} file="M13_relaxing.png" x={540} y={620} w={500} h={500} t={t} delay={0} glow="rgba(56,189,248,0.5)" />
          </div>
          <div style={{ position: "absolute", inset: 0, opacity: splitShift, transform: `translateY(${(1 - splitShift) * 140}px)` }}>
            <Sprite ep={ep} file="M14_stressed_papers.png" x={480} y={960} w={580} h={580} t={t} delay={1.25} glow="rgba(244,63,94,0.65)" />
            <Sprite ep={ep} file="O49_weight_guilt.png" x={790} y={920} w={320} h={320} t={t} delay={1.45} glow="rgba(244,63,94,0.8)" />
          </div>
        </AbsoluteFill>
      );
    }

    case "s08_willpower": {
      const drain = Math.max(0.06, 1 - ramp(t, 0.15, Math.max(d - 0.5, 0.8)));
      const pct = Math.round(drain * 100);
      return (
        <AbsoluteFill>
          <Sprite ep={ep} file="M08_burnout.png" x={540} y={880} w={680} h={680} t={t} delay={0} floatAmp={5} glow="rgba(244,63,94,0.45)" />
          {/* Draining willpower bar */}
          <div style={{ position: "absolute", left: 160, right: 160, top: 370 }}>
            <div style={{ display: "flex", justifyContent: "space-between", fontFamily: FONT, fontWeight: 900, fontSize: 34, color: "#F8FAFC", marginBottom: 12 }}>
              <span>WILLPOWER</span>
              <span style={{ color: C.coral }}>{pct}%</span>
            </div>
            <div style={{ height: 34, borderRadius: 999, background: "rgba(15,23,42,0.9)", border: "3px solid rgba(148,163,184,0.35)", overflow: "hidden" }}>
              <div style={{ width: `${pct}%`, height: "100%", background: `linear-gradient(90deg, ${C.coral}, ${C.amber})`, borderRadius: 999 }} />
            </div>
          </div>
        </AbsoluteFill>
      );
    }

    case "s09_hack": {
      const shrink = ramp(t, 0.55, 0.65);
      return (
        <AbsoluteFill>
          {/* Giant boulder shrinks into tiny pebble */}
          <div style={{ opacity: 1 - shrink * 0.92, transform: `scale(${1 - shrink * 0.65})`, transformOrigin: "360px 760px" }}>
            <Sprite ep={ep} file="O08_boulder.png" x={360} y={760} w={560} h={560} t={t} delay={0} />
          </div>
          <div style={{ opacity: shrink }}>
            <Sprite ep={ep} file="O09_pebble.png" x={330} y={880} w={260} h={260} t={t} delay={0.7} glow="rgba(245,158,11,0.8)" />
          </div>
          <Sprite ep={ep} file="M07_eureka.png" x={710} y={820} w={580} h={580} t={t} delay={0.4} glow="rgba(245,158,11,0.65)" />
          {/* Bold 5:00 badge */}
          <div style={{ position: "absolute", left: 0, right: 0, top: 365, textAlign: "center", opacity: pop(t, 0.85, 0.25) }}>
            <span style={{ display: "inline-block", fontFamily: FONT, fontWeight: 900, fontSize: 82, color: C.amber, background: "rgba(11,17,32,0.92)", border: `4px solid ${C.amber}`, borderRadius: 24, padding: "8px 42px", boxShadow: "0 14px 36px rgba(245,158,11,0.4)" }}>
              05:00
            </span>
          </div>
        </AbsoluteFill>
      );
    }

    case "s10_cta": {
      const bounce = Math.sin(t * 7) * 14;
      return (
        <AbsoluteFill>
          {/* 3 padlocks: #1 open (O14_retro_computer = open padlock per LESSON-43), #2 & #3 locked */}
          <Sprite ep={ep} file="O14_retro_computer.png" x={235} y={530} w={255} h={255} t={t} delay={0.1} glow="rgba(245,158,11,0.85)" />
          <Sprite ep={ep} file="O10_padlock_closed.png" x={540} y={530} w={250} h={250} t={t} delay={0.35} glow="rgba(244,63,94,0.55)" />
          <Sprite ep={ep} file="O10_padlock_closed.png" x={845} y={530} w={250} h={250} t={t} delay={0.6} glow="rgba(244,63,94,0.55)" />
          <Sprite ep={ep} file="M02_pointing.png" x={540} y={960} w={610} h={610} t={t} delay={0} glow="rgba(245,158,11,0.55)" />
          {/* Funnel CTA pill pointing directly down to YouTube Related Video button */}
          <div
            style={{
              position: "absolute", left: 70, right: 170, top: 1555 + bounce * 0.45,
              display: "flex", justifyContent: "center",
            }}
          >
            <div
              style={{
                background: "linear-gradient(90deg, #F59E0B, #FBBF24)",
                color: "#0B1120",
                fontFamily: FONT, fontWeight: 900, fontSize: 34, letterSpacing: 0.8,
                padding: "16px 34px", borderRadius: 999,
                boxShadow: "0 14px 36px rgba(245,158,11,0.55)",
                textTransform: "uppercase",
              }}
            >
              FULL VIDEO ON THE CHANNEL ↓
            </div>
          </div>
        </AbsoluteFill>
      );
    }

    case "d01_hook": {
      const shake = t < 0.4 ? Math.sin(t * 54) * (1 - t / 0.4) * 12 : 0;
      return (
        <AbsoluteFill style={{ transform: `translateX(${shake}px)` }}>
          <Sprite ep={ep} file="M06_distracted.png" x={450} y={845} w={740} h={740} t={t} delay={0} floatAmp={7} glow="rgba(56,189,248,0.45)" scale={1.0 + 0.06 * p} />
          <Sprite ep={ep} file="O44_timer_5min.png" x={785} y={590} w={370} h={370} t={t} delay={0.22} rot={8} glow="rgba(244,63,94,0.65)" />
          <div style={{ position: "absolute", left: 660, top: 410, opacity: pop(t, 0.35, 0.22) }}>
            <span style={{ display: "inline-block", fontFamily: FONT, fontWeight: 900, fontSize: 48, color: "#FFF", background: C.coral, borderRadius: 999, padding: "8px 28px", boxShadow: "0 10px 26px rgba(244,63,94,0.75)" }}>
              05:00?
            </span>
          </div>
        </AbsoluteFill>
      );
    }

    case "d02_vanish": {
      const shock = t < 0.55 ? Math.sin(t * 48) * (1 - t / 0.55) * 10 : 0;
      return (
        <AbsoluteFill style={{ transform: `translateX(${shock}px)` }}>
          <Sprite ep={ep} file="O68_scroll_feed.png" x={305} y={620} w={390} h={390} t={t} delay={0} rot={-6} glow="rgba(244,63,94,0.6)" />
          <Sprite ep={ep} file="M03_shocked.png" x={675} y={840} w={660} h={660} t={t} delay={0.18} floatAmp={6} glow="rgba(244,63,94,0.52)" />
          <Sprite ep={ep} file="O04_laptop_blank.png" x={290} y={960} w={390} h={390} t={t} delay={0.55} rot={5} glow="rgba(245,158,11,0.45)" />
          <div style={{ position: "absolute", left: 155, top: 385, opacity: pop(t, 0.3, 0.24) }}>
            <span style={{ display: "inline-block", fontFamily: FONT, fontWeight: 900, fontSize: 54, color: "#FFF", background: C.coral, border: "4px solid #FCA5A5", borderRadius: 24, padding: "8px 28px", boxShadow: "0 14px 30px rgba(244,63,94,0.65)" }}>
              90 MIN!
            </span>
          </div>
        </AbsoluteFill>
      );
    }

    case "d03_dopamine": {
      const cross = pop(t, 0.65, 0.25);
      return (
        <AbsoluteFill>
          <Sprite ep={ep} file="O13_dopamine_flask.png" x={335} y={800} w={470} h={470} t={t} delay={0} rot={-5} glow="rgba(56,189,248,0.55)" />
          <Sprite ep={ep} file="O02_brain_glow.png" x={735} y={810} w={500} h={500} t={t} delay={0.55} glow="rgba(245,158,11,0.75)" />
          {/* Struck-through PLEASURE pill -> glowing CRAVING pill */}
          <div style={{ position: "absolute", left: 150, top: 440, opacity: pop(t, 0.25, 0.2) }}>
            <span style={{ position: "relative", display: "inline-block", fontFamily: FONT, fontWeight: 900, fontSize: 42, color: "#CBD5E1", background: "rgba(15,23,42,0.92)", border: "3px solid rgba(148,163,184,0.4)", borderRadius: 20, padding: "10px 26px" }}>
              PLEASURE
              <span style={{ position: "absolute", left: 12, right: 12, top: "50%", height: 8, background: C.coral, borderRadius: 6, transform: `translateY(-50%) rotate(-5deg) scaleX(${cross})` }} />
            </span>
          </div>
          <div style={{ position: "absolute", right: 140, top: 440, opacity: pop(t, 0.85, 0.24) }}>
            <span style={{ display: "inline-block", fontFamily: FONT, fontWeight: 900, fontSize: 44, color: "#0B1120", background: C.amber, borderRadius: 20, padding: "10px 28px", boxShadow: "0 12px 32px rgba(245,158,11,0.75)" }}>
              CRAVING!
            </span>
          </div>
        </AbsoluteFill>
      );
    }

    case "d04_slot": {
      const pull = Math.sin(t * 7) * 14;
      return (
        <AbsoluteFill>
          <svg viewBox={`0 0 ${SW} ${SH}`} width={SW} height={SH} style={{ position: "absolute", inset: 0, opacity: 0.34 }}>
            {[460, 610, 760, 910, 1060].map((y, i) => {
              const offset = ((t * 1300 + i * 240) % 1400) - 200;
              return <line key={i} x1={1200 - offset} y1={y} x2={1480 - offset} y2={y} stroke={C.amber} strokeWidth={5} strokeLinecap="round" />;
            })}
          </svg>
          <Sprite ep={ep} file="O60_slot_machine.png" x={390} y={810 + pull * 0.5} w={610} h={610} t={t} delay={0} glow="rgba(244,63,94,0.65)" />
          <Sprite ep={ep} file="O68_scroll_feed.png" x={765} y={830} w={420} h={420} t={t} delay={0.35} rot={7} glow="rgba(245,158,11,0.7)" />
          <div style={{ position: "absolute", left: 0, right: 0, top: 380, textAlign: "center", opacity: pop(t, 0.65, 0.25) }}>
            <span style={{ display: "inline-block", fontFamily: FONT, fontWeight: 900, fontSize: 46, color: "#FFF", background: C.coral, borderRadius: 999, padding: "10px 34px", boxShadow: "0 12px 30px rgba(244,63,94,0.75)" }}>
              VARIABLE REWARD
            </span>
          </div>
        </AbsoluteFill>
      );
    }

    case "d05_wanting": {
      const wantPct = Math.round(lerp(55, 100, ramp(t, 0.15, 0.9)));
      const likePct = Math.round(lerp(60, 4, ramp(t, 0.25, 1.1)));
      return (
        <AbsoluteFill>
          <Sprite ep={ep} file="M15_sleepless.png" x={540} y={920} w={660} h={660} t={t} delay={0} floatAmp={6} glow="rgba(244,63,94,0.5)" />
          <div style={{ position: "absolute", left: 130, right: 130, top: 345, display: "flex", flexDirection: "column", gap: 22 }}>
            <div>
              <div style={{ display: "flex", justifyContent: "space-between", fontFamily: FONT, fontWeight: 900, fontSize: 36, color: "#F8FAFC", marginBottom: 8 }}>
                <span>WANTING (DOPAMINE)</span>
                <span style={{ color: C.coral }}>{wantPct}%</span>
              </div>
              <div style={{ height: 32, borderRadius: 999, background: "rgba(15,23,42,0.92)", border: "3px solid rgba(244,63,94,0.5)", overflow: "hidden" }}>
                <div style={{ width: `${wantPct}%`, height: "100%", background: `linear-gradient(90deg, ${C.amber}, ${C.coral})`, borderRadius: 999 }} />
              </div>
            </div>
            <div>
              <div style={{ display: "flex", justifyContent: "space-between", fontFamily: FONT, fontWeight: 900, fontSize: 36, color: "#94A3B8", marginBottom: 8 }}>
                <span>ENJOYING (LIKING)</span>
                <span style={{ color: "#38BDF8" }}>{likePct}%</span>
              </div>
              <div style={{ height: 32, borderRadius: 999, background: "rgba(15,23,42,0.92)", border: "3px solid rgba(148,163,184,0.35)", overflow: "hidden" }}>
                <div style={{ width: `${likePct}%`, height: "100%", background: "#38BDF8", borderRadius: 999 }} />
              </div>
            </div>
          </div>
        </AbsoluteFill>
      );
    }

    case "d06_seesaw": {
      const tilt = Math.sin(t * 3.4) * 10;
      return (
        <AbsoluteFill>
          <Sprite ep={ep} file="O22_balance_scale.png" x={540} y={780} w={740} h={740} t={t} delay={0} rot={tilt} glow="rgba(245,158,11,0.6)" />
          <div style={{ position: "absolute", left: 115, top: 455, opacity: pop(t, 0.25, 0.25) }}>
            <span style={{ display: "inline-block", fontFamily: FONT, fontWeight: 900, fontSize: 36, color: "#0B1120", background: C.amber, borderRadius: 18, padding: "10px 24px", boxShadow: "0 10px 24px rgba(245,158,11,0.5)" }}>
              PLEASURE ↑
            </span>
          </div>
          <div style={{ position: "absolute", right: 115, top: 455, opacity: pop(t, 0.55, 0.25) }}>
            <span style={{ display: "inline-block", fontFamily: FONT, fontWeight: 900, fontSize: 36, color: "#FFF", background: C.coral, borderRadius: 18, padding: "10px 24px", boxShadow: "0 10px 24px rgba(244,63,94,0.55)" }}>
              PAIN ↓
            </span>
          </div>
        </AbsoluteFill>
      );
    }

    case "d07_crash": {
      const drop = ramp(t, 0.4, 0.85) * 110;
      return (
        <AbsoluteFill>
          <Sprite ep={ep} file="O70_gremlin_pain.png" x={315} y={730 + drop * 0.45} w={420} h={420} t={t} delay={0} rot={-6} glow="rgba(244,63,94,0.75)" />
          <Sprite ep={ep} file="O70_gremlin_pain.png" x={540} y={830 + drop * 0.55} w={400} h={400} t={t} delay={0.25} rot={5} glow="rgba(244,63,94,0.7)" />
          <Sprite ep={ep} file="O62_battery_low.png" x={785} y={780 + drop * 0.6} w={370} h={370} t={t} delay={0.45} glow="rgba(244,63,94,0.8)" />
          <div style={{ position: "absolute", left: 0, right: 0, top: 385, textAlign: "center", opacity: pop(t, 0.65, 0.25) }}>
            <span style={{ display: "inline-block", fontFamily: FONT, fontWeight: 900, fontSize: 54, color: "#FFF", background: C.coral, borderRadius: 22, padding: "8px 34px", boxShadow: "0 14px 32px rgba(244,63,94,0.75)" }}>
              BASELINE CRASH!
            </span>
          </div>
        </AbsoluteFill>
      );
    }

    case "d08_silent": {
      return (
        <AbsoluteFill>
          <svg viewBox={`0 0 ${SW} ${SH}`} width={SW} height={SH} style={{ position: "absolute", inset: 0 }}>
            {[0, 1, 2].map((i) => {
              const phase = (t * 1.15 + i * 0.33) % 1;
              return (
                <circle
                  key={i}
                  cx={760} cy={780}
                  r={120 + phase * 310}
                  fill="none" stroke={C.coral} strokeWidth={7 * (1 - phase)}
                  opacity={(1 - phase) * 0.68}
                />
              );
            })}
          </svg>
          <Sprite ep={ep} file="O01_head_section.png" x={360} y={810} w={570} h={620} t={t} delay={0} floatAmp={5} glow="rgba(56,189,248,0.45)" />
          <Sprite ep={ep} file="O05_smartphone.png" x={765} y={770} w={390} h={390} t={t} delay={0.25} rot={8} glow="rgba(244,63,94,0.8)" />
          <Sprite ep={ep} file="O73_memory_cubes.png" x={540} y={480} w={320} h={320} t={t} delay={0.65} glow="rgba(245,158,11,0.65)" />
        </AbsoluteFill>
      );
    }

    case "d09_reset": {
      const k = pop(t, 0.3, 0.3);
      return (
        <AbsoluteFill>
          <Sprite ep={ep} file="O45_drawer_phone.png" x={320} y={820} w={450} h={450} t={t} delay={0} glow="rgba(56,189,248,0.55)" />
          <Sprite ep={ep} file="M07_eureka.png" x={720} y={850} w={590} h={590} t={t} delay={0.35} glow="rgba(245,158,11,0.75)" />
          <div style={{ position: "absolute", left: 0, right: 0, top: 365, textAlign: "center", opacity: k, transform: `scale(${0.8 + 0.2 * k})` }}>
            <span style={{ display: "inline-block", fontFamily: FONT, fontWeight: 900, fontSize: 78, color: C.amber, background: "rgba(11,17,32,0.92)", border: `4px solid ${C.amber}`, borderRadius: 24, padding: "8px 42px", boxShadow: "0 14px 36px rgba(245,158,11,0.45)" }}>
              45:00 FOCUS
            </span>
          </div>
        </AbsoluteFill>
      );
    }

    case "d10_cta":
      const bounceD = Math.sin(t * 7) * 14;
      return (
        <AbsoluteFill>
          <Sprite ep={ep} file="O45_drawer_phone.png" x={235} y={530} w={250} h={250} t={t} delay={0.1} glow="rgba(245,158,11,0.85)" />
          <Sprite ep={ep} file="O66_running_shoe.png" x={540} y={530} w={250} h={250} t={t} delay={0.35} glow="rgba(56,189,248,0.75)" />
          <Sprite ep={ep} file="O10_padlock_closed.png" x={845} y={530} w={250} h={250} t={t} delay={0.6} glow="rgba(244,63,94,0.65)" />
          <Sprite ep={ep} file="M02_pointing.png" x={540} y={960} w={610} h={610} t={t} delay={0} glow="rgba(245,158,11,0.55)" />
          <div
            style={{
              position: "absolute", left: 70, right: 170, top: 1555 + bounceD * 0.45,
              display: "flex", justifyContent: "center",
            }}
          >
            <div
              style={{
                background: "linear-gradient(90deg, #F59E0B, #FBBF24)",
                color: "#0B1120",
                fontFamily: FONT, fontWeight: 900, fontSize: 34, letterSpacing: 0.8,
                padding: "16px 34px", borderRadius: 999,
                boxShadow: "0 14px 36px rgba(245,158,11,0.55)",
                textTransform: "uppercase",
              }}
            >
              FULL VIDEO ON THE CHANNEL ↓
            </div>
          </div>
        </AbsoluteFill>
      );

    case "a01_hook": {
      const shake = t < 0.4 ? Math.sin(t * 56) * (1 - t / 0.4) * 13 : 0;
      const cross = pop(t, 0.45, 0.25);
      return (
        <AbsoluteFill style={{ transform: `translateX(${shake}px)` }}>
          <Sprite ep={ep} file="M03_shocked.png" x={400} y={870} w={700} h={700} t={t} delay={0} floatAmp={6} glow="rgba(244,63,94,0.55)" scale={1.0 + 0.06 * p} />
          <Sprite ep={ep} file="O80_browser_tabs.png" x={760} y={640} w={420} h={420} t={t} delay={0.18} rot={7} glow="rgba(244,63,94,0.65)" />
          <svg viewBox={`0 0 ${SW} ${SH}`} width={SW} height={SH} style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
            <g opacity={cross} transform={`translate(760 640) scale(${0.6 + 0.4 * cross})`}>
              <line x1={-135} y1={-135} x2={135} y2={135} stroke={C.coral} strokeWidth={26} strokeLinecap="round" />
              <line x1={135} y1={-135} x2={-135} y2={135} stroke={C.coral} strokeWidth={26} strokeLinecap="round" />
            </g>
          </svg>
        </AbsoluteFill>
      );
    }

    case "a02_iq_drop": {
      const pulse = 1 + 0.08 * Math.sin(t * 9);
      return (
        <AbsoluteFill>
          <Sprite ep={ep} file="O84_iq_gauge.png" x={540} y={670} w={560} h={460} t={t} delay={0} glow="rgba(244,63,94,0.75)" />
          <Sprite ep={ep} file="M04_overthinking.png" x={540} y={1020} w={480} h={480} t={t} delay={0.25} floatAmp={7} glow="rgba(244,63,94,0.5)" />
          <div style={{ position: "absolute", left: 0, right: 0, top: 365, textAlign: "center", opacity: pop(t, 0.35, 0.25), transform: `scale(${pulse})` }}>
            <span style={{ display: "inline-block", fontFamily: FONT, fontWeight: 900, fontSize: 64, color: "#FFF", background: C.coral, border: "4px solid #FCA5A5", borderRadius: 24, padding: "8px 34px", boxShadow: "0 14px 34px rgba(244,63,94,0.75)" }}>
              -10 IQ POINTS
            </span>
          </div>
        </AbsoluteFill>
      );
    }

    case "a03_pingpong": {
      const ping = Math.sin(t * 6.5);
      const bx = 540 + ping * 225;
      const by = 640 - Math.abs(Math.cos(t * 6.5)) * 75;
      return (
        <AbsoluteFill>
          <Sprite ep={ep} file="O04_laptop_blank.png" x={250} y={840} w={370} h={370} t={t} delay={0} rot={-5} glow="rgba(56,189,248,0.5)" />
          <Sprite ep={ep} file="O05_smartphone.png" x={830} y={840} w={370} h={370} t={t} delay={0.15} rot={5} glow="rgba(245,158,11,0.65)" />
          <Sprite ep={ep} file="O81_railway_switch.png" x={540} y={980} w={360} h={280} t={t} delay={0.25} glow="rgba(245,158,11,0.55)" />
          <svg viewBox={`0 0 ${SW} ${SH}`} width={SW} height={SH} style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
            <path d="M 270 720 Q 540 460 810 720" fill="none" stroke={C.amber} strokeWidth={8} strokeDasharray="18 14" opacity={0.85} />
          </svg>
          <Sprite ep={ep} file="O02_brain_glow.png" x={bx} y={by} w={260} h={260} t={t} delay={0} floatAmp={3} glow="rgba(245,158,11,0.9)" />
        </AbsoluteFill>
      );
    }

    case "a04_tax": {
      const taxPct = Math.round(lerp(5, 40, ramp(t, 0.2, 1.1)));
      const outPct = 100 - taxPct;
      return (
        <AbsoluteFill>
          <Sprite ep={ep} file="O92_shredder_gear.png" x={540} y={890} w={600} h={600} t={t} delay={0} rot={Math.sin(t * 3) * 4} glow="rgba(244,63,94,0.6)" />
          <div style={{ position: "absolute", left: 130, right: 130, top: 350, display: "flex", flexDirection: "column", gap: 22 }}>
            <div>
              <div style={{ display: "flex", justifyContent: "space-between", fontFamily: FONT, fontWeight: 900, fontSize: 36, color: "#F8FAFC", marginBottom: 8 }}>
                <span>USEFUL OUTPUT</span>
                <span style={{ color: "#38BDF8" }}>{outPct}%</span>
              </div>
              <div style={{ height: 32, borderRadius: 999, background: "rgba(15,23,42,0.92)", border: "3px solid rgba(56,189,248,0.45)", overflow: "hidden" }}>
                <div style={{ width: `${outPct}%`, height: "100%", background: "#38BDF8", borderRadius: 999 }} />
              </div>
            </div>
            <div>
              <div style={{ display: "flex", justifyContent: "space-between", fontFamily: FONT, fontWeight: 900, fontSize: 36, color: "#F8FAFC", marginBottom: 8 }}>
                <span>SWITCHING TAX</span>
                <span style={{ color: C.coral }}>{taxPct}%</span>
              </div>
              <div style={{ height: 32, borderRadius: 999, background: "rgba(15,23,42,0.92)", border: "3px solid rgba(244,63,94,0.55)", overflow: "hidden" }}>
                <div style={{ width: `${taxPct}%`, height: "100%", background: `linear-gradient(90deg, ${C.amber}, ${C.coral})`, borderRadius: 999 }} />
              </div>
            </div>
          </div>
        </AbsoluteFill>
      );
    }

    case "a05_stanford": {
      const k = pop(t, 0.45, 0.24);
      return (
        <AbsoluteFill>
          <Sprite ep={ep} file="O83_sieve_filter.png" x={360} y={820} w={500} h={520} t={t} delay={0} glow="rgba(244,63,94,0.68)" />
          <Sprite ep={ep} file="O91_head_spotlight.png" x={760} y={860} w={460} h={500} t={t} delay={0.2} glow="rgba(56,189,248,0.5)" />
          <div style={{ position: "absolute", left: 0, right: 0, top: 375, textAlign: "center", opacity: k, transform: `scale(${0.8 + 0.2 * k})` }}>
            <span style={{ display: "inline-block", fontFamily: FONT, fontWeight: 900, fontSize: 48, color: "#FFF", background: C.coral, borderRadius: 999, padding: "10px 36px", boxShadow: "0 12px 32px rgba(244,63,94,0.75)" }}>
              FILTER: JAMMED
            </span>
          </div>
        </AbsoluteFill>
      );
    }

    case "a06_residue": {
      const dashOff = -t * 90;
      return (
        <AbsoluteFill>
          <svg viewBox={`0 0 ${SW} ${SH}`} width={SW} height={SH} style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
            {[-40, 0, 40].map((dy, i) => (
              <line
                key={i}
                x1={310} y1={790 + dy} x2={750} y2={790 + dy * 0.6}
                stroke={C.coral} strokeWidth={7} strokeDasharray="18 12" strokeDashoffset={dashOff} opacity={0.85}
              />
            ))}
          </svg>
          <Sprite ep={ep} file="O82_ghost_tab.png" x={270} y={810} w={420} h={420} t={t} delay={0} rot={-6} glow="rgba(244,63,94,0.75)" />
          <Sprite ep={ep} file="O86_sticky_thread.png" x={780} y={810} w={460} h={460} t={t} delay={0.28} rot={4} glow="rgba(244,63,94,0.8)" />
          <div style={{ position: "absolute", left: 0, right: 0, top: 380, textAlign: "center", opacity: pop(t, 0.55, 0.25) }}>
            <span style={{ display: "inline-block", fontFamily: FONT, fontWeight: 900, fontSize: 50, color: "#FFF", background: C.coral, borderRadius: 22, padding: "10px 32px", boxShadow: "0 14px 32px rgba(244,63,94,0.75)" }}>
              ATTENTION RESIDUE
            </span>
          </div>
        </AbsoluteFill>
      );
    }

    case "a07_twentythree": {
      const k = pop(t, 0.35, 0.24);
      const clockRot = t * 18;
      return (
        <AbsoluteFill>
          <Sprite ep={ep} file="O44_timer_5min.png" x={360} y={840} w={500} h={500} t={t} delay={0} rot={clockRot % 14 - 7} glow="rgba(244,63,94,0.72)" />
          <Sprite ep={ep} file="O82_ghost_tab.png" x={765} y={840} w={400} h={400} t={t} delay={0.25} rot={6} glow="rgba(245,158,11,0.55)" />
          <div style={{ position: "absolute", left: 0, right: 0, top: 370, textAlign: "center", opacity: k, transform: `scale(${0.8 + 0.2 * k})` }}>
            <span style={{ display: "inline-block", fontFamily: FONT, fontWeight: 900, fontSize: 66, color: "#FFF", background: C.coral, border: "4px solid #FCA5A5", borderRadius: 24, padding: "10px 38px", boxShadow: "0 14px 36px rgba(244,63,94,0.75)" }}>
              23m 15s LOST
            </span>
          </div>
        </AbsoluteFill>
      );
    }

    case "a08_zeigarnik": {
      const pulse = 1 + 0.14 * Math.sin(t * 11);
      return (
        <AbsoluteFill>
          <svg viewBox={`0 0 ${SW} ${SH}`} width={SW} height={SH} style={{ position: "absolute", inset: 0 }}>
            {[0, 1, 2].map((i) => {
              const phase = (t * 1.2 + i * 0.33) % 1;
              return (
                <circle
                  key={i}
                  cx={735} cy={780}
                  r={120 + phase * 310}
                  fill="none" stroke={C.coral} strokeWidth={8 * (1 - phase)}
                  opacity={(1 - phase) * 0.72}
                />
              );
            })}
          </svg>
          <Sprite ep={ep} file="O91_head_spotlight.png" x={360} y={830} w={560} h={600} t={t} delay={0} floatAmp={5} glow="rgba(245,158,11,0.5)" />
          <Sprite ep={ep} file="O16_alarm_button.png" x={740} y={780} w={360} h={360} t={t} delay={0.25} scale={pulse * 0.94} glow="rgba(244,63,94,0.85)" />
        </AbsoluteFill>
      );
    }

    case "a09_bookmark": {
      const k = pop(t, 0.3, 0.28);
      return (
        <AbsoluteFill>
          <Sprite ep={ep} file="O87_clipboard_plan.png" x={315} y={830} w={410} h={460} t={t} delay={0} rot={-5} glow="rgba(56,189,248,0.6)" />
          <Sprite ep={ep} file="O94_pen_note.png" x={540} y={620} w={360} h={360} t={t} delay={0.35} rot={5} glow="rgba(245,158,11,0.75)" />
          <Sprite ep={ep} file="M07_eureka.png" x={745} y={910} w={520} h={520} t={t} delay={0.2} glow="rgba(245,158,11,0.65)" />
          <div style={{ position: "absolute", left: 0, right: 0, top: 365, textAlign: "center", opacity: k, transform: `scale(${0.8 + 0.2 * k})` }}>
            <span style={{ display: "inline-block", fontFamily: FONT, fontWeight: 900, fontSize: 64, color: C.amber, background: "rgba(11,17,32,0.92)", border: `4px solid ${C.amber}`, borderRadius: 24, padding: "8px 40px", boxShadow: "0 14px 36px rgba(245,158,11,0.45)" }}>
              10-SEC BOOKMARK
            </span>
          </div>
        </AbsoluteFill>
      );
    }

    case "a10_cta": {
      const bounceA = Math.sin(t * 7) * 14;
      return (
        <AbsoluteFill>
          <Sprite ep={ep} file="O94_pen_note.png" x={235} y={530} w={250} h={250} t={t} delay={0.1} glow="rgba(245,158,11,0.85)" />
          <Sprite ep={ep} file="O93_quiet_folder.png" x={540} y={530} w={250} h={250} t={t} delay={0.35} glow="rgba(56,189,248,0.75)" />
          <Sprite ep={ep} file="O10_padlock_closed.png" x={845} y={530} w={250} h={250} t={t} delay={0.6} glow="rgba(244,63,94,0.65)" />
          <Sprite ep={ep} file="M02_pointing.png" x={540} y={960} w={610} h={610} t={t} delay={0} glow="rgba(245,158,11,0.55)" />
          <div
            style={{
              position: "absolute", left: 70, right: 170, top: 1555 + bounceA * 0.45,
              display: "flex", justifyContent: "center",
            }}
          >
            <div
              style={{
                background: "linear-gradient(90deg, #F59E0B, #FBBF24)",
                color: "#0B1120",
                fontFamily: FONT, fontWeight: 900, fontSize: 34, letterSpacing: 0.8,
                padding: "16px 34px", borderRadius: 999,
                boxShadow: "0 14px 36px rgba(245,158,11,0.55)",
                textTransform: "uppercase",
              }}
            >
              FULL VIDEO ON THE CHANNEL ↓
            </div>
          </div>
        </AbsoluteFill>
      );
    }

    case "p01_hook": {
      const shake = t < 0.4 ? Math.sin(t * 56) * (1 - t / 0.4) * 12 : 0;
      return (
        <AbsoluteFill style={{ transform: `translateX(${shake}px)` }}>
          <Sprite ep={ep} file="O96_jam_jars_24.png" x={335} y={760} w={480} h={420} t={t} delay={0} rot={-4} glow="rgba(244,63,94,0.65)" />
          <Sprite ep={ep} file="M03_shocked.png" x={745} y={880} w={580} h={580} t={t} delay={0.18} glow="rgba(245,158,11,0.5)" />
          <div style={{ position: "absolute", left: 0, right: 0, top: 370, textAlign: "center", opacity: pop(t, 0.35, 0.24) }}>
            <span style={{ display: "inline-block", fontFamily: FONT, fontWeight: 900, fontSize: 54, color: "#FFF", background: C.coral, border: "4px solid #FCA5A5", borderRadius: 24, padding: "10px 34px", boxShadow: "0 14px 34px rgba(244,63,94,0.75)" }}>
              24 JAMS → 3% BOUGHT
            </span>
          </div>
        </AbsoluteFill>
      );
    }

    case "p02_six": {
      const k = pop(t, 0.35, 0.25);
      return (
        <AbsoluteFill>
          <Sprite ep={ep} file="O97_jam_jars_6.png" x={340} y={820} w={500} h={420} t={t} delay={0} glow="rgba(45,212,191,0.75)" />
          <Sprite ep={ep} file="M10_victorious.png" x={760} y={880} w={560} h={560} t={t} delay={0.22} glow="rgba(245,158,11,0.65)" />
          <div style={{ position: "absolute", left: 0, right: 0, top: 370, textAlign: "center", opacity: k, transform: `scale(${0.8 + 0.2 * k})` }}>
            <span style={{ display: "inline-block", fontFamily: FONT, fontWeight: 900, fontSize: 64, color: "#0B1120", background: C.amber, borderRadius: 24, padding: "10px 38px", boxShadow: "0 14px 36px rgba(245,158,11,0.55)" }}>
              6 JAMS = 10X SALES
            </span>
          </div>
        </AbsoluteFill>
      );
    }

    case "p03_ram": {
      const k = pop(t, 0.35, 0.25);
      return (
        <AbsoluteFill>
          <Sprite ep={ep} file="O98_ram_chip_full.png" x={360} y={830} w={490} h={490} t={t} delay={0} glow="rgba(56,189,248,0.75)" />
          <Sprite ep={ep} file="O02_brain_glow.png" x={765} y={830} w={450} h={450} t={t} delay={0.22} glow="rgba(245,158,11,0.75)" />
          <div style={{ position: "absolute", left: 0, right: 0, top: 375, textAlign: "center", opacity: k, transform: `scale(${0.8 + 0.2 * k})` }}>
            <span style={{ display: "inline-block", fontFamily: FONT, fontWeight: 900, fontSize: 54, color: "#0B1120", background: C.amber, borderRadius: 22, padding: "10px 34px", boxShadow: "0 14px 32px rgba(245,158,11,0.55)" }}>
              4 SLOTS OF RAM MAX
            </span>
          </div>
        </AbsoluteFill>
      );
    }

    case "p04_fmri": {
      const a12 = Math.round(lerp(50, 96, ramp(t, 0.15, 0.7)));
      const a24 = Math.round(lerp(92, 18, ramp(t, 0.6, 1.3)));
      return (
        <AbsoluteFill>
          <Sprite ep={ep} file="O100_brain_freeze_ice.png" x={540} y={920} w={610} h={610} t={t} delay={0} glow="rgba(56,189,248,0.65)" />
          <div style={{ position: "absolute", left: 130, right: 130, top: 345, display: "flex", flexDirection: "column", gap: 22 }}>
            <div>
              <div style={{ display: "flex", justifyContent: "space-between", fontFamily: FONT, fontWeight: 900, fontSize: 36, color: "#F8FAFC", marginBottom: 8 }}>
                <span>12 OPTIONS (ACC PEAK)</span>
                <span style={{ color: C.amber }}>{a12}%</span>
              </div>
              <div style={{ height: 32, borderRadius: 999, background: "rgba(15,23,42,0.92)", border: "3px solid rgba(245,158,11,0.5)", overflow: "hidden" }}>
                <div style={{ width: `${a12}%`, height: "100%", background: C.amber, borderRadius: 999 }} />
              </div>
            </div>
            <div>
              <div style={{ display: "flex", justifyContent: "space-between", fontFamily: FONT, fontWeight: 900, fontSize: 36, color: "#F8FAFC", marginBottom: 8 }}>
                <span>24+ OPTIONS (CRASH)</span>
                <span style={{ color: C.coral }}>{a24}%</span>
              </div>
              <div style={{ height: 32, borderRadius: 999, background: "rgba(15,23,42,0.92)", border: "3px solid rgba(244,63,94,0.5)", overflow: "hidden" }}>
                <div style={{ width: `${a24}%`, height: "100%", background: C.coral, borderRadius: 999 }} />
              </div>
            </div>
          </div>
        </AbsoluteFill>
      );
    }

    case "p05_loss": {
      const k = pop(t, 0.35, 0.25);
      return (
        <AbsoluteFill>
          <Sprite ep={ep} file="O95_signpost_maze.png" x={335} y={830} w={460} h={490} t={t} delay={0} rot={-5} glow="rgba(244,63,94,0.68)" />
          <Sprite ep={ep} file="O99_scale_overload.png" x={745} y={830} w={480} h={450} t={t} delay={0.22} glow="rgba(245,158,11,0.65)" />
          <div style={{ position: "absolute", left: 0, right: 0, top: 375, textAlign: "center", opacity: k, transform: `scale(${0.8 + 0.2 * k})` }}>
            <span style={{ display: "inline-block", fontFamily: FONT, fontWeight: 900, fontSize: 54, color: "#FFF", background: C.coral, borderRadius: 22, padding: "10px 36px", boxShadow: "0 14px 32px rgba(244,63,94,0.75)" }}>
              LOSS HURTS ~2X MORE
            </span>
          </div>
        </AbsoluteFill>
      );
    }

    case "p06_fatigue": {
      const k = pop(t, 0.35, 0.24);
      return (
        <AbsoluteFill>
          <Sprite ep={ep} file="O62_battery_low.png" x={330} y={840} w={420} h={420} t={t} delay={0} glow="rgba(244,63,94,0.75)" />
          <Sprite ep={ep} file="O105_stone_statue.png" x={740} y={840} w={460} h={520} t={t} delay={0.2} glow="rgba(244,63,94,0.65)" />
          <div style={{ position: "absolute", left: 0, right: 0, top: 375, textAlign: "center", opacity: k }}>
            <span style={{ display: "inline-block", fontFamily: FONT, fontWeight: 900, fontSize: 56, color: "#FFF", background: C.coral, border: "4px solid #FCA5A5", borderRadius: 24, padding: "10px 34px", boxShadow: "0 14px 34px rgba(244,63,94,0.75)" }}>
              DEFAULT: DO NOTHING
            </span>
          </div>
        </AbsoluteFill>
      );
    }

    case "p07_fix1": {
      const k = pop(t, 0.3, 0.28);
      return (
        <AbsoluteFill>
          <Sprite ep={ep} file="O109_funnel_two.png" x={355} y={825} w={470} h={510} t={t} delay={0} glow="rgba(245,158,11,0.75)" />
          <Sprite ep={ep} file="O102_parking_lot.png" x={755} y={840} w={430} h={430} t={t} delay={0.25} glow="rgba(56,189,248,0.65)" />
          <div style={{ position: "absolute", left: 0, right: 0, top: 365, textAlign: "center", opacity: k, transform: `scale(${0.8 + 0.2 * k})` }}>
            <span style={{ display: "inline-block", fontFamily: FONT, fontWeight: 900, fontSize: 60, color: C.amber, background: "rgba(11,17,32,0.92)", border: `4px solid ${C.amber}`, borderRadius: 24, padding: "8px 40px", boxShadow: "0 14px 36px rgba(245,158,11,0.45)" }}>
              10 GOALS → JUST 2
            </span>
          </div>
        </AbsoluteFill>
      );
    }

    case "p08_door": {
      const k = pop(t, 0.3, 0.28);
      return (
        <AbsoluteFill>
          <Sprite ep={ep} file="O101_two_doors.png" x={370} y={840} w={520} h={440} t={t} delay={0} glow="rgba(45,212,191,0.75)" />
          <Sprite ep={ep} file="O44_timer_5min.png" x={795} y={820} w={370} h={370} t={t} delay={0.28} rot={6} glow="rgba(245,158,11,0.7)" />
          <div style={{ position: "absolute", left: 0, right: 0, top: 370, textAlign: "center", opacity: k }}>
            <span style={{ display: "inline-block", fontFamily: FONT, fontWeight: 900, fontSize: 58, color: C.amber, background: "rgba(11,17,32,0.92)", border: `4px solid ${C.amber}`, borderRadius: 24, padding: "8px 40px", boxShadow: "0 14px 36px rgba(245,158,11,0.45)" }}>
              60-SEC TWO-WAY DOOR
            </span>
          </div>
        </AbsoluteFill>
      );
    }

    case "p09_satisfice": {
      const k = pop(t, 0.3, 0.28);
      return (
        <AbsoluteFill>
          <Sprite ep={ep} file="O104_checkered_finish.png" x={335} y={830} w={440} h={470} t={t} delay={0} glow="rgba(45,212,191,0.75)" />
          <Sprite ep={ep} file="M07_eureka.png" x={745} y={870} w={560} h={560} t={t} delay={0.2} glow="rgba(245,158,11,0.68)" />
          <div style={{ position: "absolute", left: 0, right: 0, top: 365, textAlign: "center", opacity: k }}>
            <span style={{ display: "inline-block", fontFamily: FONT, fontWeight: 900, fontSize: 58, color: "#0B1120", background: C.amber, borderRadius: 24, padding: "10px 38px", boxShadow: "0 14px 36px rgba(245,158,11,0.55)" }}>
              80% WINS ACTION
            </span>
          </div>
        </AbsoluteFill>
      );
    }

    case "s5_01_hook": {
      const shake = t < 0.4 ? Math.sin(t * 56) * (1 - t / 0.4) * 12 : 0;
      return (
        <AbsoluteFill style={{ transform: `translateX(${shake}px)` }}>
          <Sprite ep={ep} file="O124_guitar_sketch.png" x={335} y={780} w={470} h={420} t={t} delay={0} rot={-4} glow="rgba(245,158,11,0.65)" />
          <Sprite ep={ep} file="M03_shocked.png" x={745} y={880} w={560} h={560} t={t} delay={0.18} glow="rgba(244,63,94,0.55)" />
          <div style={{ position: "absolute", left: 0, right: 0, top: 370, textAlign: "center", opacity: pop(t, 0.3, 0.24) }}>
            <span style={{ display: "inline-block", fontFamily: FONT, fontWeight: 900, fontSize: 54, color: "#FFF", background: C.coral, border: "4px solid #FCA5A5", borderRadius: 24, padding: "10px 34px", boxShadow: "0 14px 34px rgba(244,63,94,0.75)" }}>
              LOVED GOAL → DODGED
            </span>
          </div>
        </AbsoluteFill>
      );
    }

    case "s5_02_chunk": {
      const k = pop(t, 0.35, 0.25);
      return (
        <AbsoluteFill>
          <Sprite ep={ep} file="O107_basal_loop.png" x={350} y={830} w={480} h={480} t={t} delay={0} glow="rgba(245,158,11,0.75)" />
          <Sprite ep={ep} file="O02_brain_glow.png" x={755} y={830} w={450} h={450} t={t} delay={0.22} glow="rgba(45,212,191,0.65)" />
          <div style={{ position: "absolute", left: 0, right: 0, top: 370, textAlign: "center", opacity: k, transform: `scale(${0.8 + 0.2 * k})` }}>
            <span style={{ display: "inline-block", fontFamily: FONT, fontWeight: 900, fontSize: 58, color: "#0B1120", background: C.amber, borderRadius: 24, padding: "10px 38px", boxShadow: "0 14px 36px rgba(245,158,11,0.55)" }}>
              43% ON AUTOPILOT
            </span>
          </div>
        </AbsoluteFill>
      );
    }

    case "s5_03_mit": {
      const k = pop(t, 0.35, 0.25);
      return (
        <AbsoluteFill>
          <Sprite ep={ep} file="O110_t_maze.png" x={345} y={830} w={470} h={430} t={t} delay={0} glow="rgba(245,158,11,0.7)" />
          <Sprite ep={ep} file="O111_oscilloscope_flat.png" x={755} y={830} w={460} h={420} t={t} delay={0.22} glow="rgba(244,63,94,0.65)" />
          <div style={{ position: "absolute", left: 0, right: 0, top: 370, textAlign: "center", opacity: k }}>
            <span style={{ display: "inline-block", fontFamily: FONT, fontWeight: 900, fontSize: 52, color: "#FFF", background: C.coral, borderRadius: 22, padding: "10px 34px", boxShadow: "0 14px 32px rgba(244,63,94,0.75)" }}>
              CORTEX SHUTS OFF MID-RUN
            </span>
          </div>
        </AbsoluteFill>
      );
    }

    case "s5_04_cue": {
      const k = pop(t, 0.3, 0.25);
      return (
        <AbsoluteFill>
          <Sprite ep={ep} file="O112_cue_lightning.png" x={355} y={830} w={470} h={470} t={t} delay={0} glow="rgba(245,158,11,0.8)" />
          <Sprite ep={ep} file="O122_cue_chain.png" x={755} y={830} w={450} h={390} t={t} delay={0.22} glow="rgba(45,212,191,0.65)" />
          <div style={{ position: "absolute", left: 0, right: 0, top: 370, textAlign: "center", opacity: k }}>
            <span style={{ display: "inline-block", fontFamily: FONT, fontWeight: 900, fontSize: 54, color: "#0B1120", background: C.amber, borderRadius: 22, padding: "10px 36px", boxShadow: "0 14px 32px rgba(245,158,11,0.55)" }}>
              DOPAMINE FIRES AT CUE
            </span>
          </div>
        </AbsoluteFill>
      );
    }

    case "s5_05_friction": {
      const k = pop(t, 0.35, 0.24);
      return (
        <AbsoluteFill>
          <Sprite ep={ep} file="O114_sofa_couch.png" x={350} y={830} w={480} h={380} t={t} delay={0} glow="rgba(244,63,94,0.65)" />
          <Sprite ep={ep} file="M08_burnout.png" x={745} y={870} w={550} h={550} t={t} delay={0.2} glow="rgba(244,63,94,0.5)" />
          <div style={{ position: "absolute", left: 0, right: 0, top: 370, textAlign: "center", opacity: k }}>
            <span style={{ display: "inline-block", fontFamily: FONT, fontWeight: 900, fontSize: 54, color: "#FFF", background: C.coral, border: "4px solid #FCA5A5", borderRadius: 24, padding: "10px 34px", boxShadow: "0 14px 34px rgba(244,63,94,0.75)" }}>
              WILLPOWER VS REFLEX = 0%
            </span>
          </div>
        </AbsoluteFill>
      );
    }

    case "s5_06_threat": {
      const k = pop(t, 0.35, 0.24);
      return (
        <AbsoluteFill>
          <Sprite ep={ep} file="O117_ego_mirror.png" x={340} y={825} w={440} h={500} t={t} delay={0} glow="rgba(244,63,94,0.7)" />
          <Sprite ep={ep} file="O121_cortisol_drop.png" x={745} y={830} w={420} h={460} t={t} delay={0.22} glow="rgba(244,63,94,0.75)" />
          <div style={{ position: "absolute", left: 0, right: 0, top: 370, textAlign: "center", opacity: k }}>
            <span style={{ display: "inline-block", fontFamily: FONT, fontWeight: 900, fontSize: 54, color: "#FFF", background: C.coral, borderRadius: 22, padding: "10px 36px", boxShadow: "0 14px 32px rgba(244,63,94,0.75)" }}>
              EGO DOUBT → RELIEF SCROLL
            </span>
          </div>
        </AbsoluteFill>
      );
    }

    case "s5_07_twenty": {
      const k = pop(t, 0.3, 0.28);
      return (
        <AbsoluteFill>
          <Sprite ep={ep} file="O120_charger_plug.png" x={345} y={830} w={460} h={430} t={t} delay={0} glow="rgba(45,212,191,0.75)" />
          <Sprite ep={ep} file="O118_two_min_sand.png" x={755} y={830} w={420} h={470} t={t} delay={0.25} glow="rgba(245,158,11,0.7)" />
          <div style={{ position: "absolute", left: 0, right: 0, top: 365, textAlign: "center", opacity: k }}>
            <span style={{ display: "inline-block", fontFamily: FONT, fontWeight: 900, fontSize: 58, color: C.amber, background: "rgba(11,17,32,0.92)", border: `4px solid ${C.amber}`, borderRadius: 24, padding: "8px 40px", boxShadow: "0 14px 36px rgba(245,158,11,0.45)" }}>
              +20 SEC FRICTION RULE
            </span>
          </div>
        </AbsoluteFill>
      );
    }

    case "s5_08_bundle": {
      const k = pop(t, 0.3, 0.28);
      return (
        <AbsoluteFill>
          <Sprite ep={ep} file="O115_audio_book.png" x={345} y={830} w={470} h={430} t={t} delay={0} glow="rgba(245,158,11,0.75)" />
          <Sprite ep={ep} file="O116_fist_celebrate.png" x={755} y={830} w={450} h={450} t={t} delay={0.25} glow="rgba(45,212,191,0.75)" />
          <div style={{ position: "absolute", left: 0, right: 0, top: 365, textAlign: "center", opacity: k }}>
            <span style={{ display: "inline-block", fontFamily: FONT, fontWeight: 900, fontSize: 58, color: "#0B1120", background: C.amber, borderRadius: 24, padding: "10px 38px", boxShadow: "0 14px 36px rgba(245,158,11,0.55)" }}>
              +51% WITH BUNDLED WIN
            </span>
          </div>
        </AbsoluteFill>
      );
    }

    case "s5_09_never": {
      const k = pop(t, 0.3, 0.28);
      return (
        <AbsoluteFill>
          <Sprite ep={ep} file="O119_calendar_66.png" x={345} y={830} w={470} h={470} t={t} delay={0} glow="rgba(45,212,191,0.75)" />
          <Sprite ep={ep} file="M10_victorious.png" x={755} y={870} w={550} h={550} t={t} delay={0.22} glow="rgba(245,158,11,0.65)" />
          <div style={{ position: "absolute", left: 0, right: 0, top: 365, textAlign: "center", opacity: k }}>
            <span style={{ display: "inline-block", fontFamily: FONT, fontWeight: 900, fontSize: 56, color: "#38BDF8", background: "rgba(11,17,32,0.92)", border: "4px solid #38BDF8", borderRadius: 24, padding: "8px 38px", boxShadow: "0 14px 36px rgba(56,189,248,0.45)" }}>
              66 DAYS · NEVER MISS 2X
            </span>
          </div>
        </AbsoluteFill>
      );
    }

    case "s5_10_cta": {
      const bounce = Math.sin(t * 7) * 14;
      return (
        <AbsoluteFill>
          <Sprite ep={ep} file="O112_cue_lightning.png" x={235} y={530} w={250} h={250} t={t} delay={0.1} glow="rgba(245,158,11,0.85)" />
          <Sprite ep={ep} file="O118_two_min_sand.png" x={540} y={530} w={230} h={260} t={t} delay={0.35} glow="rgba(45,212,191,0.75)" />
          <Sprite ep={ep} file="O116_fist_celebrate.png" x={845} y={530} w={250} h={250} t={t} delay={0.6} glow="rgba(245,158,11,0.7)" />
          <Sprite ep={ep} file="M02_pointing.png" x={540} y={960} w={610} h={610} t={t} delay={0} glow="rgba(245,158,11,0.55)" />
          <div style={{ position: "absolute", left: 70, right: 170, top: 1555 + bounce * 0.45, display: "flex", justifyContent: "center" }}>
            <div style={{ background: "linear-gradient(90deg, #F59E0B, #FBBF24)", color: "#0B1120", fontFamily: FONT, fontWeight: 900, fontSize: 34, letterSpacing: 0.8, padding: "16px 34px", borderRadius: 999, boxShadow: "0 14px 36px rgba(245,158,11,0.55)", textTransform: "uppercase" }}>
              FULL HABIT LOOP GUIDE ↓
            </div>
          </div>
        </AbsoluteFill>
      );
    }

    case "s6_01_hook": {
      const k = pop(t, 0.3, 0.25);
      return (
        <AbsoluteFill>
          <Sprite ep={ep} file="O140_receptors_up.png" x={345} y={830} w={480} h={440} t={t} delay={0} glow="rgba(45,212,191,0.75)" />
          <Sprite ep={ep} file="M07_eureka.png" x={745} y={870} w={560} h={560} t={t} delay={0.2} glow="rgba(245,158,11,0.65)" />
          <div style={{ position: "absolute", left: 0, right: 0, top: 370, textAlign: "center", opacity: k }}>
            <span style={{ display: "inline-block", fontFamily: FONT, fontWeight: 900, fontSize: 54, color: "#0B1120", background: C.amber, borderRadius: 24, padding: "10px 36px", boxShadow: "0 14px 34px rgba(245,158,11,0.55)" }}>
              10 MIN PURE BOREDOM
            </span>
          </div>
        </AbsoluteFill>
      );
    }

    case "s6_02_detox": {
      const shake = t < 0.4 ? Math.sin(t * 56) * (1 - t / 0.4) * 12 : 0;
      return (
        <AbsoluteFill style={{ transform: `translateX(${shake}px)` }}>
          <Sprite ep={ep} file="O130_seesaw_pain.png" x={355} y={830} w={500} h={420} t={t} delay={0} glow="rgba(244,63,94,0.7)" />
          <Sprite ep={ep} file="M05_panicked.png" x={755} y={870} w={550} h={550} t={t} delay={0.18} glow="rgba(244,63,94,0.55)" />
          <div style={{ position: "absolute", left: 0, right: 0, top: 370, textAlign: "center", opacity: pop(t, 0.3, 0.24) }}>
            <span style={{ display: "inline-block", fontFamily: FONT, fontWeight: 900, fontSize: 54, color: "#FFF", background: C.coral, border: "4px solid #FCA5A5", borderRadius: 24, padding: "10px 34px", boxShadow: "0 14px 34px rgba(244,63,94,0.75)" }}>
              DAY-3 DETOX CRASH
            </span>
          </div>
        </AbsoluteFill>
      );
    }

    case "s6_03_keys": {
      const k = pop(t, 0.35, 0.25);
      return (
        <AbsoluteFill>
          <Sprite ep={ep} file="O128_chem_key_pair.png" x={350} y={830} w={480} h={440} t={t} delay={0} glow="rgba(245,158,11,0.75)" />
          <Sprite ep={ep} file="O129_spotlight_eye.png" x={755} y={830} w={460} h={430} t={t} delay={0.22} glow="rgba(45,212,191,0.7)" />
          <div style={{ position: "absolute", left: 0, right: 0, top: 370, textAlign: "center", opacity: k }}>
            <span style={{ display: "inline-block", fontFamily: FONT, fontWeight: 900, fontSize: 54, color: "#0B1120", background: C.amber, borderRadius: 22, padding: "10px 36px", boxShadow: "0 14px 32px rgba(245,158,11,0.55)" }}>
              FOCUS ONLY TAGS SYNAPSES
            </span>
          </div>
        </AbsoluteFill>
      );
    }

    case "s6_04_grind": {
      const k = pop(t, 0.35, 0.24);
      return (
        <AbsoluteFill>
          <Sprite ep={ep} file="O62_battery_low.png" x={340} y={830} w={430} h={430} t={t} delay={0} glow="rgba(244,63,94,0.75)" />
          <Sprite ep={ep} file="O127_synapse_lock.png" x={755} y={830} w={460} h={430} t={t} delay={0.22} glow="rgba(244,63,94,0.7)" />
          <div style={{ position: "absolute", left: 0, right: 0, top: 370, textAlign: "center", opacity: k }}>
            <span style={{ display: "inline-block", fontFamily: FONT, fontWeight: 900, fontSize: 52, color: "#FFF", background: C.coral, borderRadius: 22, padding: "10px 34px", boxShadow: "0 14px 32px rgba(244,63,94,0.75)" }}>
              10H GRIND = ZERO MYELIN
            </span>
          </div>
        </AbsoluteFill>
      );
    }

    case "s6_05_replay": {
      const k = pop(t, 0.3, 0.28);
      return (
        <AbsoluteFill>
          <Sprite ep={ep} file="O132_nsdr_moon.png" x={345} y={830} w={470} h={450} t={t} delay={0} glow="rgba(45,212,191,0.8)" />
          <Sprite ep={ep} file="O133_myelin_wrap.png" x={755} y={830} w={470} h={420} t={t} delay={0.22} glow="rgba(56,189,248,0.75)" />
          <div style={{ position: "absolute", left: 0, right: 0, top: 365, textAlign: "center", opacity: k }}>
            <span style={{ display: "inline-block", fontFamily: FONT, fontWeight: 900, fontSize: 56, color: "#38BDF8", background: "rgba(11,17,32,0.92)", border: "4px solid #38BDF8", borderRadius: 24, padding: "8px 38px", boxShadow: "0 14px 36px rgba(56,189,248,0.45)" }}>
              20X OFFLINE REPLAY
            </span>
          </div>
        </AbsoluteFill>
      );
    }

    case "s6_06_morning": {
      const k = pop(t, 0.3, 0.25);
      return (
        <AbsoluteFill>
          <Sprite ep={ep} file="O134_sunlight_orb.png" x={345} y={830} w={470} h={450} t={t} delay={0} glow="rgba(245,158,11,0.8)" />
          <Sprite ep={ep} file="O135_grayscale_phone.png" x={755} y={830} w={390} h={480} t={t} delay={0.22} glow="rgba(148,163,184,0.5)" />
          <div style={{ position: "absolute", left: 0, right: 0, top: 365, textAlign: "center", opacity: k }}>
            <span style={{ display: "inline-block", fontFamily: FONT, fontWeight: 900, fontSize: 54, color: "#0B1120", background: C.amber, borderRadius: 22, padding: "10px 36px", boxShadow: "0 14px 32px rgba(245,158,11,0.55)" }}>
              SUNLIGHT · NO SCROLL 30M
            </span>
          </div>
        </AbsoluteFill>
      );
    }

    case "s6_07_boredom": {
      const k = pop(t, 0.3, 0.25);
      return (
        <AbsoluteFill>
          <Sprite ep={ep} file="M13_relaxing.png" x={350} y={855} w={500} h={500} t={t} delay={0} glow="rgba(45,212,191,0.6)" />
          <Sprite ep={ep} file="O140_receptors_up.png" x={755} y={830} w={470} h={430} t={t} delay={0.22} glow="rgba(45,212,191,0.8)" />
          <div style={{ position: "absolute", left: 0, right: 0, top: 365, textAlign: "center", opacity: k }}>
            <span style={{ display: "inline-block", fontFamily: FONT, fontWeight: 900, fontSize: 54, color: "#38BDF8", background: "rgba(11,17,32,0.92)", border: "4px solid #38BDF8", borderRadius: 24, padding: "8px 36px" }}>
              10-MIN ZERO-AUDIO RESET
            </span>
          </div>
        </AbsoluteFill>
      );
    }

    case "s6_08_walk": {
      const k = pop(t, 0.3, 0.28);
      return (
        <AbsoluteFill>
          <Sprite ep={ep} file="O136_walking_shoe.png" x={345} y={830} w={480} h={410} t={t} delay={0} glow="rgba(45,212,191,0.75)" />
          <Sprite ep={ep} file="O02_brain_glow.png" x={755} y={830} w={460} h={460} t={t} delay={0.22} glow="rgba(245,158,11,0.75)" />
          <div style={{ position: "absolute", left: 0, right: 0, top: 365, textAlign: "center", opacity: k }}>
            <span style={{ display: "inline-block", fontFamily: FONT, fontWeight: 900, fontSize: 58, color: "#0B1120", background: C.amber, borderRadius: 24, padding: "10px 38px", boxShadow: "0 14px 36px rgba(245,158,11,0.55)" }}>
              20-MIN WALK = +60% IDEAS
            </span>
          </div>
        </AbsoluteFill>
      );
    }

    case "s6_09_sleep": {
      const k = pop(t, 0.3, 0.28);
      return (
        <AbsoluteFill>
          <Sprite ep={ep} file="O137_bedside_pad.png" x={345} y={830} w={460} h={460} t={t} delay={0} glow="rgba(45,212,191,0.75)" />
          <Sprite ep={ep} file="O133_myelin_wrap.png" x={755} y={830} w={470} h={420} t={t} delay={0.22} glow="rgba(56,189,248,0.75)" />
          <div style={{ position: "absolute", left: 0, right: 0, top: 365, textAlign: "center", opacity: k }}>
            <span style={{ display: "inline-block", fontFamily: FONT, fontWeight: 900, fontSize: 54, color: "#38BDF8", background: "rgba(11,17,32,0.92)", border: "4px solid #38BDF8", borderRadius: 24, padding: "8px 36px" }}>
              5-MIN BED LIST → SLEEP
            </span>
          </div>
        </AbsoluteFill>
      );
    }

    case "s6_10_cta": {
      const bounce = Math.sin(t * 7) * 14;
      return (
        <AbsoluteFill>
          <Sprite ep={ep} file="O138_seven_blocks.png" x={265} y={530} w={290} h={240} t={t} delay={0.1} glow="rgba(245,158,11,0.85)" />
          <Sprite ep={ep} file="O132_nsdr_moon.png" x={545} y={530} w={250} h={250} t={t} delay={0.35} glow="rgba(45,212,191,0.75)" />
          <Sprite ep={ep} file="O141_season1_compass.png" x={825} y={530} w={250} h={250} t={t} delay={0.6} glow="rgba(245,158,11,0.75)" />
          <Sprite ep={ep} file="M10_victorious.png" x={540} y={960} w={610} h={610} t={t} delay={0} glow="rgba(45,212,191,0.55)" />
          <div style={{ position: "absolute", left: 70, right: 170, top: 1555 + bounce * 0.45, display: "flex", justifyContent: "center" }}>
            <div style={{ background: "linear-gradient(90deg, #F59E0B, #FBBF24)", color: "#0B1120", fontFamily: FONT, fontWeight: 900, fontSize: 34, letterSpacing: 0.8, padding: "16px 34px", borderRadius: 999, boxShadow: "0 14px 36px rgba(245,158,11,0.55)", textTransform: "uppercase" }}>
              7-DAY BRAIN RESET FINALE ↓
            </div>
          </div>
        </AbsoluteFill>
      );
    }

    // ---- Short 07-10 compact duo/trio visuals ----
    case "s7_01_hook": case "s7_02_cornell": case "s7_03_stat": case "s7_04_busy": case "s7_05_pain":
    case "s7_06_tax": case "s7_07_fix1": case "s7_08_fix2": case "s7_09_rule":
    case "s8_01_hook": case "s8_02_waiter": case "s8_03_2x": case "s8_04_night": case "s8_05_fsu":
    case "s8_06_plan": case "s8_07_dump": case "s8_08_worry": case "s8_09_sigh":
    case "s9_01_hook": case "s9_02_cornell": case "s9_03_fmri": case "s9_04_logic_off": case "s9_05_dopamine":
    case "s9_06_soldier": case "s9_07_fix1": case "s9_08_fix2": case "s9_09_fix3":
    case "s10_01_hook": case "s10_02_confirm": case "s10_03_sunk": case "s10_04_anchor": case "s10_05_vivid":
    case "s10_06_blame": case "s10_07_check1": case "s10_08_check2": case "s10_09_check3":
    case "s11_01_hook": case "s11_02_harvard": case "s11_03_halo": case "s11_04_leak1": case "s11_05_leak2":
    case "s11_06_leak3": case "s11_07_fix1": case "s11_08_fix2": case "s11_09_warm":
    case "s12_01_hook": case "s12_02_asch": case "s12_03_fmri": case "s12_04_pain": case "s12_05_door":
    case "s12_06_stanford": case "s12_07_shield1": case "s12_08_shield2": case "s12_09_ally":
    case "s13_01_hook": case "s13_02_freeze": case "s13_03_simmer": case "s13_04_glymph": case "s13_05_tv":
    case "s13_06_step1": case "s13_07_step2": case "s13_08_dopamine": case "s13_09_save":
    case "s14_01_hook": case "s14_02_dweck": case "s14_03_crash": case "s14_04_lied": case "s14_05_anhedonia":
    case "s14_06_fix1": case "s14_07_fix2": case "s14_08_play": case "s14_09_save":
    case "s15_01_hook": case "s15_02_fscan": case "s15_03_google": case "s15_04_meta": case "s15_05_step1":
    case "s15_06_pen": case "s15_07_recall": case "s15_08_testing": case "s15_09_save": {
      const MAP: Record<string, [string, string, string, string]> = {
        s7_01_hook: ["O143_stage_cone.png", "M04_overthinking.png", "50% FEAR ≠ REALITY", "#F43F5E"],
        s7_02_cornell: ["O142_manilow_shirt.png", "M02_pointing.png", "CORNELL SHIRT TEST", "#F59E0B"],
        s7_03_stat: ["O144_split_percent.png", "O145_transparent_glass.png", "50% GUESS → 23% REAL", "#2DD4BF"],
        s7_04_busy: ["O143_stage_cone.png", "O149_pr_headset.png", "EVERYONE WATCHES SELF", "#F59E0B"],
        s7_05_pain: ["O147_dacc_spark.png", "O148_cyberball.png", "REJECTION = PAIN CIRCUIT", "#F43F5E"],
        s7_06_tax: ["O150_camera_flip.png", "O155_battery_social.png", "SELF-WATCH BURNS RAM", "#F43F5E"],
        s7_07_fix1: ["O150_camera_flip.png", "O152_third_person.png", "FLIP LENS IN 5 SEC", "#2DD4BF"],
        s7_08_fix2: ["O153_coffee_spill.png", "M10_victorious.png", "PRATFALL BUILDS WARMTH", "#F59E0B"],
        s7_09_rule: ["O154_calendar_five.png", "O152_third_person.png", "5-DAY RULE: BE PRESENT", "#2DD4BF"],
        s8_01_hook: ["O156_two_am_clock.png", "M15_sleepless.png", "2:07 AM BRAIN LOOP", "#F43F5E"],
        s8_02_waiter: ["O158_unpaid_ticket.png", "O159_paid_receipt.png", "UNPAID = REMEMBERED", "#F59E0B"],
        s8_03_2x: ["O160_tension_bell.png", "O158_unpaid_ticket.png", "OPEN LOOPS PING 2X", "#F43F5E"],
        s8_04_night: ["O157_open_browser_tab.png", "O161_dmn_network.png", "47 OPEN TABS AT NIGHT", "#F43F5E"],
        s8_05_fsu: ["O163_plan_checkbox.png", "M07_eureka.png", "FSU PLAN LOOPHOLE", "#2DD4BF"],
        s8_06_plan: ["O166_paper_dump.png", "O170_closed_tabs.png", "CONCRETE PLAN = OFF", "#2DD4BF"],
        s8_07_dump: ["O166_paper_dump.png", "O167_three_buckets.png", "3-MIN PAPER SHUTDOWN", "#F59E0B"],
        s8_08_worry: ["O168_worry_slot.png", "O160_tension_bell.png", "15-MIN WORRY WINDOW", "#F59E0B"],
        s8_09_sigh: ["O169_breath_lungs.png", "O170_closed_tabs.png", "2 SLOW SIGHS CLEAR RAM", "#2DD4BF"],
        s9_01_hook: ["O174_gavel_shield.png", "M04_overthinking.png", "EGO DEFENDS ERRORS", "#F43F5E"],
        s9_02_cornell: ["O175_percentile_bar.png", "M02_pointing.png", "12TH %ILE → GUESSED 62", "#F59E0B"],
        s9_03_fmri: ["O178_fmri_dark_front.png", "O179_excuse_pill.png", "EMORY fMRI SCAN", "#F43F5E"],
        s9_04_logic_off: ["O178_fmri_dark_front.png", "O180_dissonance_crack.png", "LOGIC CORTEX SILENT", "#F43F5E"],
        s9_05_dopamine: ["O179_excuse_pill.png", "M06_distracted.png", "EXCUSES = DOPAMINE", "#F59E0B"],
        s9_06_soldier: ["O174_gavel_shield.png", "O181_iq_maze.png", "SOLDIER BURIES TRUTH", "#F43F5E"],
        s9_07_fix1: ["O182_software_v1.png", "O187_happy_patch.png", "OPINIONS = V1.0 PATCH", "#2DD4BF"],
        s9_08_fix2: ["O183_steelman_gear.png", "M10_victorious.png", "STEELMAN BEFORE REPLY", "#2DD4BF"],
        s9_09_fix3: ["O184_falsify_target.png", "O185_percent_dial.png", "DEFINE YOUR FALSIFIER", "#F59E0B"],
        s10_01_hook: ["O189_puppet_strings.png", "O190_heuristic_bolt.png", "4 BRAIN SHORTCUTS", "#F43F5E"],
        s10_02_confirm: ["O191_filter_sieve.png", "O192_triplet_blocks.png", "80% FAIL 2-4-6 TEST", "#F59E0B"],
        s10_03_sunk: ["O193_sunk_coins.png", "O194_ski_ticket.png", "54% PICKED WORSE SKI", "#F43F5E"],
        s10_04_anchor: ["O197_rigged_wheel.png", "O196_anchor_iron.png", "RANDOM WHEEL DOUBLES", "#F59E0B"],
        s10_05_vivid: ["O198_vivid_tv.png", "O199_base_rate_grid.png", "VIVID CLIPS LIE", "#F43F5E"],
        s10_06_blame: ["O200_finger_blame.png", "O202_invisible_bag.png", "BLAME PERSON · MISS LOAD", "#F43F5E"],
        s10_07_check1: ["O203_hygiene_board.png", "M07_eureka.png", "60-SEC HYGIENE CHECK", "#2DD4BF"],
        s10_08_check2: ["O195_clean_slate.png", "O199_base_rate_grid.png", "CLEAN SLATE + BASE RATE", "#2DD4BF"],
        s10_09_check3: ["O191_filter_sieve.png", "M10_victorious.png", "HUNT 1 COUNTER-FACT", "#F59E0B"],
        s11_01_hook: ["O206_two_sec_timer.png", "M03_shocked.png", "GRADED IN 2.0 SEC", "#F43F5E"],
        s11_02_harvard: ["O208_mute_screen.png", "O209_warm_cold_reel.png", "HARVARD MUTE 2-SEC CLIP", "#F59E0B"],
        s11_03_halo: ["O207_halo_lens.png", "M02_pointing.png", "HALO EFFECT TILTS LOGIC", "#F59E0B"],
        s11_04_leak1: ["O211_sorry_stamp.png", "O216_shrinking_chair.png", "LEAK 1 · SORRY REFLEX", "#F43F5E"],
        s11_05_leak2: ["O212_hedge_scissors.png", "O213_uptalk_curve.png", "LEAK 2 · HEDGING + UPTALK", "#F43F5E"],
        s11_06_leak3: ["O214_silent_pause_orb.png", "O215_overexplain_stack.png", "LEAK 3 · RUSHED NOISE", "#F43F5E"],
        s11_07_fix1: ["O217_gratitude_badge.png", "M10_victorious.png", "SWAP SORRY → THANK YOU", "#2DD4BF"],
        s11_08_fix2: ["O218_downward_arrow.png", "O219_verdict_card.png", "2-SEC PAUSE + VERDICT", "#2DD4BF"],
        s11_09_warm: ["O220_warmth_compass.png", "M10_victorious.png", "WARMTH + CALM STANDING", "#F59E0B"],
        s12_01_hook: ["O223_seventy_five_ring.png", "M03_shocked.png", "75% AGREE WITH LIES", "#F43F5E"],
        s12_02_asch: ["O222_asch_cards.png", "O221_crowd_conform.png", "SOLOMON ASCH EYE TEST", "#F59E0B"],
        s12_03_fmri: ["O227_optic_warp.png", "M04_overthinking.png", "CROWD WARPS PERCEPTION", "#F43F5E"],
        s12_04_pain: ["O228_amygdala_flare.png", "M05_panicked.png", "DEFIANCE = THREAT ALARM", "#F43F5E"],
        s12_05_door: ["O230_stepping_ladder.png", "O226_like_swarm.png", "FOOT-IN-DOOR 4X TRAP", "#F59E0B"],
        s12_06_stanford: ["O229_tiny_postcard.png", "M02_pointing.png", "17% JUMPED TO 76% YES", "#F43F5E"],
        s12_07_shield1: ["O232_isolated_mirror.png", "M10_victorious.png", "SHIELD 1 · DECIDE ALONE", "#2DD4BF"],
        s12_08_shield2: ["O234_twentyfour_clock.png", "O235_silent_ballot.png", "SHIELD 2 · 24H PAUSE", "#2DD4BF"],
        s12_09_ally: ["O224_lone_ally.png", "O236_truth_megaphone.png", "1 ALLY SLASHES HERD 80%", "#F59E0B"],
        s13_01_hook: ["O238_battery_twelve.png", "M15_sleepless.png", "MONDAY AT 12% BATTERY", "#F43F5E"],
        s13_02_freeze: ["O239_gas_brake.png", "O240_freeze_cube.png", "GAS + BRAKE LOCKED", "#F43F5E"],
        s13_03_simmer: ["O242_blue_glare.png", "O241_guilt_cloud.png", "SCROLLING SIMMERS STRESS", "#F43F5E"],
        s13_04_glymph: ["O243_glymph_wave.png", "M15_sleepless.png", "BRAIN WASH INCOMPLETE", "#F59E0B"],
        s13_05_tv: ["O244_sonnentag_grid.png", "O245_tactile_bowl.png", "TACTILE HOBBY BEATS TV", "#2DD4BF"],
        s13_06_step1: ["O248_brisk_walk.png", "O246_sprint_spark.png", "6-MIN ADRENALINE WALK", "#2DD4BF"],
        s13_07_step2: ["O249_nsdr_mask.png", "O247_vagal_scale.png", "15-MIN NSDR ZERO-INPUT", "#2DD4BF"],
        s13_08_dopamine: ["O252_battery_hundred.png", "M13_relaxing.png", "NSDR +65% DOPAMINE", "#F59E0B"],
        s13_09_save: ["O245_tactile_bowl.png", "O251_three_sighs.png", "SAVE FOR SUNDAY RESET", "#2DD4BF"],
        s14_01_hook: ["O254_gold_a_plus.png", "O255_blank_page_lock.png", "SMART KID FROZEN AT 25", "#F43F5E"],
        s14_02_dweck: ["O256_praise_bubbles.png", "M02_pointing.png", "COLUMBIA 1998 PHRASE", "#F59E0B"],
        s14_03_crash: ["O257_easy_vs_steep.png", "O258_ninety_dial.png", "AVOIDED TOUGH CHALLENGES", "#F43F5E"],
        s14_04_lied: ["O259_hidden_scorecard.png", "O260_imposter_scale.png", "40% HID REAL SCORES", "#F43F5E"],
        s14_05_anhedonia: ["O261_flat_dopamine.png", "O262_critic_loupe.png", "PERFECTION NUMBS JOY", "#F43F5E"],
        s14_06_fix1: ["O263_draft_zero_pad.png", "M07_eureka.png", "UGLY 20-MIN DRAFT ZERO", "#2DD4BF"],
        s14_07_fix2: ["O264_rep_grid_30.png", "O265_one_mm_win.png", "TRACK REPS · NEVER GRADES", "#F59E0B"],
        s14_08_play: ["O266_private_clay.png", "O268_armor_shed.png", "ZERO-AUDIENCE PLAY", "#2DD4BF"],
        s14_09_save: ["O267_spark_bulb.png", "M10_victorious.png", "DROP THE GENIUS ARMOR", "#F59E0B"],
        s15_01_hook: ["O269_blurry_text_page.png", "O271_wet_cement_book.png", "RE-READ 4× · RETAINED 0%", "#F43F5E"],
        s15_02_fscan: ["O272_f_scan_zigzag.png", "O270_blur_paragraph.png", "FEEDS WIRED F-SCANNING", "#F43F5E"],
        s15_03_google: ["O274_google_cloud_leak.png", "M03_shocked.png", "GOOGLE EFFECT WIPED FACTS", "#F59E0B"],
        s15_04_meta: ["O273_paper_book_glow.png", "M02_pointing.png", "171K READERS: PAPER WINS", "#2DD4BF"],
        s15_05_step1: ["O275_two_min_dial.png", "O281_hallway_wall_phone.png", "02:00 ZERO-SHAME TIMER", "#2DD4BF"],
        s15_06_pen: ["O282_pen_pacer_track.png", "O283_margin_pencil.png", "PEN PACER HALTS SKIPPING", "#F59E0B"],
        s15_07_recall: ["O277_closed_book_recall.png", "O278_synapse_glue.png", "10-SEC CLOSED-BOOK RECALL", "#2DD4BF"],
        s15_08_testing: ["O279_three_index_cards.png", "O280_spatial_corner_map.png", "+50% RETENTION GAIN", "#2DD4BF"],
        s15_09_save: ["O284_fourteen_day_ladder.png", "M10_victorious.png", "8 MIN/DAY REBUILD", "#F59E0B"],
      };
      const [f1, f2, badge, col] = MAP[shot];
      const k = pop(t, 0.3, 0.25);
      return (
        <AbsoluteFill>
          <Sprite ep={ep} file={f1} x={345} y={830} w={460} h={460} t={t} delay={0} glow={`${col}AA`} />
          <Sprite ep={ep} file={f2} x={755} y={830} w={460} h={460} t={t} delay={0.22} glow="rgba(45,212,191,0.65)" />
          <div style={{ position: "absolute", left: 0, right: 0, top: 368, textAlign: "center", opacity: k }}>
            <span style={{ display: "inline-block", fontFamily: FONT, fontWeight: 900, fontSize: 52, color: col === "#F43F5E" ? "#FFF" : "#0B1120", background: col, borderRadius: 22, padding: "10px 34px", boxShadow: `0 14px 34px ${col}88` }}>
              {badge}
            </span>
          </div>
        </AbsoluteFill>
      );
    }

    case "s7_10_cta": case "s8_10_cta": case "s9_10_cta": case "s10_10_cta":
    case "s11_10_cta": case "s12_10_cta": case "s13_10_cta": case "s14_10_cta": case "s15_10_cta": {
      const CTA_MAP: Record<string, [string, string, string, string]> = {
        s7_10_cta: ["O150_camera_flip.png", "O144_split_percent.png", "O154_calendar_five.png", "FULL SPOTLIGHT GUIDE ↓"],
        s8_10_cta: ["O166_paper_dump.png", "O163_plan_checkbox.png", "O170_closed_tabs.png", "FULL 2 AM TAB CLOSER ↓"],
        s9_10_cta: ["O182_software_v1.png", "O183_steelman_gear.png", "O184_falsify_target.png", "WHY BEING WRONG FEELS RIGHT ↓"],
        s10_10_cta: ["O195_clean_slate.png", "O203_hygiene_board.png", "O204_ten_ep_crown.png", "5 MENTAL TRAPS FINALE ↓"],
        s11_10_cta: ["O206_two_sec_timer.png", "O217_gratitude_badge.png", "O220_warmth_compass.png", "5 SILENT POWER LEAKS ↓"],
        s12_10_cta: ["O222_asch_cards.png", "O232_isolated_mirror.png", "O224_lone_ally.png", "WHY BRAINS CONFESS ↓"],
        s13_10_cta: ["O239_gas_brake.png", "O248_brisk_walk.png", "O252_battery_hundred.png", "FULL FAKE-REST RESET ↓"],
        s14_10_cta: ["O256_praise_bubbles.png", "O263_draft_zero_pad.png", "O267_spark_bulb.png", "WHY SMART KIDS FREEZE ↓"],
        s15_10_cta: ["O273_paper_book_glow.png", "O275_two_min_dial.png", "O285_season3_compass.png", "FIX SCROLL-BROKEN MEMORY ↓"],
      };
      const [c1, c2, c3, ctaTxt] = CTA_MAP[shot];
      const bounce = Math.sin(t * 7) * 14;
      return (
        <AbsoluteFill>
          <Sprite ep={ep} file={c1} x={235} y={530} w={250} h={250} t={t} delay={0.1} glow="rgba(245,158,11,0.85)" />
          <Sprite ep={ep} file={c2} x={540} y={530} w={250} h={250} t={t} delay={0.35} glow="rgba(45,212,191,0.75)" />
          <Sprite ep={ep} file={c3} x={845} y={530} w={250} h={250} t={t} delay={0.6} glow="rgba(56,189,248,0.65)" />
          <Sprite ep={ep} file="M10_victorious.png" x={540} y={960} w={610} h={610} t={t} delay={0} glow="rgba(245,158,11,0.55)" />
          <div style={{ position: "absolute", left: 70, right: 170, top: 1555 + bounce * 0.45, display: "flex", justifyContent: "center" }}>
            <div style={{ background: "linear-gradient(90deg, #F59E0B, #FBBF24)", color: "#0B1120", fontFamily: FONT, fontWeight: 900, fontSize: 34, letterSpacing: 0.8, padding: "16px 34px", borderRadius: 999, boxShadow: "0 14px 36px rgba(245,158,11,0.55)", textTransform: "uppercase" }}>
              {ctaTxt}
            </div>
          </div>
        </AbsoluteFill>
      );
    }

    case "p10_cta":
    default: {
      const bounce = Math.sin(t * 7) * 14;
      return (
        <AbsoluteFill>
          <Sprite ep={ep} file="O109_funnel_two.png" x={235} y={530} w={250} h={250} t={t} delay={0.1} glow="rgba(245,158,11,0.85)" />
          <Sprite ep={ep} file="O101_two_doors.png" x={540} y={530} w={260} h={240} t={t} delay={0.35} glow="rgba(45,212,191,0.75)" />
          <Sprite ep={ep} file="O104_checkered_finish.png" x={845} y={530} w={250} h={250} t={t} delay={0.6} glow="rgba(244,63,94,0.65)" />
          <Sprite ep={ep} file="M02_pointing.png" x={540} y={960} w={610} h={610} t={t} delay={0} glow="rgba(245,158,11,0.55)" />
          <div
            style={{
              position: "absolute", left: 70, right: 170, top: 1555 + bounce * 0.45,
              display: "flex", justifyContent: "center",
            }}
          >
            <div
              style={{
                background: "linear-gradient(90deg, #F59E0B, #FBBF24)",
                color: "#0B1120",
                fontFamily: FONT, fontWeight: 900, fontSize: 34, letterSpacing: 0.8,
                padding: "16px 34px", borderRadius: 999,
                boxShadow: "0 14px 36px rgba(245,158,11,0.55)",
                textTransform: "uppercase",
              }}
            >
              FULL VIDEO ON THE CHANNEL ↓
            </div>
          </div>
        </AbsoluteFill>
      );
    }
  }
};

/** Bold ALL-CAPS @IfverseTales kinetic caption safely above the bottom 20% Shorts UI zone (y=1330..1490). */
const ShortCaption: React.FC<{ show: string; accent: PillSpec["accent"]; t: number }> = ({ show, accent, t }) => {
  const [line1, line2] = show.includes("|") ? show.split("|") : [show, ""];
  const k1 = pop(t, 0, 0.14);
  const k2 = pop(t, 0.09, 0.16);
  const hi = accentHex(accent);
  const beatPulse = 1 + 0.024 * Math.sin(t * 9);

  const textStyle = (color: string, size: number, k: number, extraScale = 1): React.CSSProperties => ({
    fontFamily: FONT,
    fontWeight: 900,
    fontSize: size,
    lineHeight: 1.06,
    color,
    textTransform: "uppercase",
    letterSpacing: -0.5,
    WebkitTextStroke: "5px #070B14",
    paintOrder: "stroke fill",
    textShadow: "0 10px 26px rgba(0,0,0,0.92)",
    transform: `scale(${(0.84 + 0.16 * k) * extraScale}) translateY(${(1 - k) * 14}px)`,
    opacity: k,
    textAlign: "center",
  });

  return (
    <div
      style={{
        position: "absolute",
        left: 56,
        right: 165, // Respect right 15% YouTube Shorts UI buttons
        top: 1320,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 6,
        pointerEvents: "none",
      }}
    >
      <div style={textStyle("#F8FAFC", 58, k1)}>{line1}</div>
      {line2 && <div style={textStyle(hi, 72, k2, beatPulse)}>{line2}</div>}
    </div>
  );
};

export const BrainShort: React.FC<BrainShortProps> = ({
  items,
  total,
  tail,
  withAudio,
  ep = "ep01",
  audioDir = "short01",
}) => {
  const frame = useCurrentFrame();
  const totalF = brainShortDuration({ items, total, tail, withAudio, ep, audioDir });
  const progress = Math.min(1, frame / Math.max(1, totalF));

  return (
    <AbsoluteFill style={{ background: C.bg, overflow: "hidden" }}>
      {items.map((it, idx) => {
        const startS = idx === 0 ? 0 : it.start;
        const fromF = Math.round(startS * FPS);
        const nextStart = idx < items.length - 1 ? items[idx + 1].start : total + tail;
        const durS = Math.max(0.4, nextStart - startS);
        const durF = Math.max(1, Math.round(durS * FPS));
        const spec = PILLS[it.shot] ?? PILLS.s01_hook;

        return (
          <Sequence key={it.id} from={fromF} durationInFrames={durF}>
            <ShortBeat spec={spec} shot={it.shot} show={it.show} ep={ep} durS={durS} durF={durF} isHook={idx === 0} />
          </Sequence>
        );
      })}

      {/* Subtle @CurioShiftMind handle watermark cleanly above caption safe zone */}
      <div
        style={{
          position: "absolute", left: 48, top: 1265,
          fontFamily: FONT, fontWeight: 800, fontSize: 26,
          color: "rgba(248,250,252,0.72)",
          textShadow: "0 3px 10px rgba(0,0,0,0.9)",
          letterSpacing: 0.4,
          pointerEvents: "none",
        }}
      >
        @CurioShiftMind
      </div>

      {/* Top retention progress bar */}
      <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 8, background: "rgba(255,255,255,0.12)" }}>
        <div
          style={{
            width: `${(progress * 100).toFixed(2)}%`,
            height: "100%",
            background: `linear-gradient(90deg, ${C.amber}, ${C.coral})`,
            boxShadow: `0 0 16px ${C.amber}`,
          }}
        />
      </div>

      {withAudio && <Html5Audio src={staticFile(`brain/${audioDir}/master-audio.wav`)} />}
    </AbsoluteFill>
  );
};

const ShortBeat: React.FC<{
  spec: PillSpec;
  shot: string;
  show: string;
  ep: string;
  durS: number;
  durF: number;
  isHook: boolean;
}> = ({ spec, shot, show, ep, durS, durF, isHook }) => {
  const f = useCurrentFrame();
  const t = f / FPS;
  // Hook beat (idx === 0) starts at opacity=1 on frame 0 with a snappy zoom punch so scroll-feed viewers never see a dark fade.
  const enter = isHook ? 1 : interpolate(f, [0, 0.08 * FPS], [0, 1], { extrapolateRight: "clamp", easing: Easing.out(Easing.cubic) });
  const hookPunch = isHook ? interpolate(f, [0, 0.22 * FPS], [1.06, 1.0], { extrapolateRight: "clamp", easing: Easing.out(Easing.back(1.5)) }) : (1.03 - 0.03 * enter);
  const exit = interpolate(f, [durF - 0.1 * FPS, durF], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  return (
    <AbsoluteFill style={{ opacity: Math.min(enter, exit), transform: `scale(${hookPunch})` }}>
      <ShortStage bgImg={spec.bgImg} accent={spec.accent} ep={ep} t={t} d={durS} />
      <TopStatusPill spec={spec} t={t} />
      <ShotVisual shot={shot} ep={ep} t={t} d={durS} />
      <ShortCaption show={show} accent={spec.accent} t={t} />
    </AbsoluteFill>
  );
};
