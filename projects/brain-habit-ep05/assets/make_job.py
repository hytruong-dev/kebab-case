import json, os

STYLE = (
    "STYLE for every image: flat 2D vector illustration, modern minimalist editorial infographic style (like Kurzgesagt), "
    "clean geometric shapes, crisp edges, subtle cel-shading, palette: deep navy #0F172A, slate #1E293B, "
    "warm amber #F59E0B, coral #F43F5E, off-white #F8FAFC, soft teal #2DD4BF, sky blue #38BDF8."
)
G = (
    "Square 1:1. Isolated single subject centered with generous margin. BACKGROUND: every pixel that is not the subject "
    "is ONE flat solid pure chroma-key green (#00FF00) right up to all four edges: no gradient, no shadow on the green, "
    "no green glow, no green inside the subject. No text, no letters, no numbers."
)
WIDE = (
    "16:9 landscape, FULL-BLEED edge to edge, no frame, no border, no vignette. Solid flat dark navy blue background #0F172A. "
    "No text, no letters, no numbers."
)

props = [
    ("O110_t_maze", "A clean geometric dark-slate T-shaped maze track with a bright golden star target at one arm and glowing coral neural dots at the start entrance."),
    ("O111_oscilloscope_flat", "A sleek dark-slate oscilloscope monitor screen showing a bright teal waveform spiking high on the left and right edges while flatlining calm and quiet across the middle."),
    ("O112_cue_lightning", "A luminous golden lightning bolt spark striking a glowing ring button trigger on a dark-slate base."),
    ("O113_popcorn_bucket", "A classic striped coral-and-off-white cinema popcorn tub overflowing with puffy golden popcorn kernels."),
    ("O114_sofa_couch", "A cozy dark-slate minimalist sofa couch with a glowing coral smartphone resting right on the cushion."),
    ("O115_audio_book", "Sleek glowing amber over-ear headphones resting over a tidy dark-slate audiobook player card."),
    ("O116_fist_celebrate", "A bright stylized golden star bursting cleanly out of a tiny celebratory teal checkmark spark burst."),
    ("O117_ego_mirror", "A sleek silver-framed standing mirror reflecting a cracked amber crown glowing gently with a warning coral rim."),
    ("O118_two_min_sand", "A minimal sleek amber mini sand-timer hourglass with only a tiny pinch of glowing golden sand at the top."),
    ("O119_calendar_66", "A crisp minimalist dark-slate wall calendar grid filled with glowing teal checkmark squares and just one tiny coral skip-dot."),
    ("O120_charger_plug", "A sleek off-white smartphone charging cable plugged into a glowing amber wall adapter outlet."),
    ("O121_cortisol_drop", "A glowing coral warning droplet with tiny jagged stress sparks inside a sleek laboratory glass vial."),
    ("O122_cue_chain", "Three sleek interlocking metallic-slate chain links glowing warmly with amber light at the connection points."),
    ("O123_radar_eye", "A glowing teal wide-open minimalist eye icon inspecting a floating coral scroll-feed card with a magnifying lens."),
    ("O124_guitar_sketch", "A sleek minimalist wooden-amber acoustic guitar resting cleanly beside a crisp blank sketchbook pad."),
    ("O125_plastic_switch", "A chunky industrial toggle switch flipped firmly onto the glowing teal active side with bright amber sparks."),
]

heroes = [
    ("H1_loved_goal_dodge", "Atmospheric dark navy evening scene #0F172A: the same minimalist charcoal-turtleneck mascot character sits slumped on a dark couch holding a glowing phone while behind him a glowing golden acoustic guitar and clean canvas sit untouched inside a warm spotlight."),
    ("H2_mit_basal_maze", "Clean dramatic editorial illustration on deep navy #0F172A: glowing cross-section of a human brain showing the deep central Basal Ganglia glowing bright amber like an autopilot gear hub connected to a sleek geometric glowing T-maze."),
    ("H3_cue_hijack_wave", "Dramatic glowing editorial scene on deep navy #0F172A: a bright golden lightning cue button fires an electric amber shockwave across a dark room straight toward a glowing smartphone and sofa."),
    ("H4_identity_shield", "Atmospheric dark navy scene #0F172A: the minimalist thinker stands nervously in front of a massive glowing blank canvas while a dark coral shadow mirror looms behind him casting micro stress sparks."),
    ("H5_loop_rewriter", "Serene focused dark navy workspace #0F172A: three massive interlocking circular habit-loop gears—amber Cue, bright teal new Routine, glowing gold Reward—spinning smoothly in harmony beside a morning coffee mug."),
    ("H6_plasticity_bridge", "Atmospheric wide perspective on deep navy #0F172A: a dark dormant human brain circuit waking up with brilliant golden and teal electrical synapses ready for a seven-day neural upgrade."),
    ("T1_thumb_habit", "YouTube thumbnail focal illustration on solid dark navy #0F172A: dramatic close-up of the charcoal-turtleneck mascot tangled inside a glowing coral-and-amber circular gear loop while a bright golden goal door shines just out of reach on the right, clean empty negative space on top left."),
    ("T2_thumb_autopilot", "YouTube thumbnail focal illustration on solid dark navy #0F172A: large dramatic glowing human brain side-profile driven by a mechanical golden autopilot steering wheel inside the center while the front cortex sleeps dim, clean empty negative space on top left."),
    ("T3_thumb_cue", "YouTube thumbnail focal illustration on solid dark navy #0F172A: dramatic split visual—a glowing coral lightning spark hijacking a smartphone on the left vs a calm glowing golden gear lock snapping shut on the right, clean empty negative space on top left."),
]

steps = []
for n, p in heroes:
    steps.append([n, "Use the attached reference image for style, line weight, palette, and the exact mascot character (if shown). " + p + " " + WIDE])
for n, p in props:
    steps.append([n, "Same flat 2D vector style, line weight, and colour palette as the earlier images in this chat. " + p + " " + G])

job = {
    "intro": "The attached image shows the MASCOT and the exact flat 2D vector art style (Kurzgesagt-like editorial infographic on #0F172A navy with warm amber #F59E0B, coral #F43F5E, soft teal #2DD4BF). We will generate 25 separate illustration assets for ONE animated explainer video about The Habit Loop and Basal Ganglia Neuroscience. Each message requests exactly ONE image. Keep consistent style, clean geometric shapes, NO TEXT anywhere.",
    "chat": None,
    "invariants": STYLE,
    "refs": ["projects/brain-procrastination-ep01/assets/ref_mascot.png"],
    "steps": steps,
}

os.makedirs("projects/brain-habit-ep05/assets", exist_ok=True)
with open("projects/brain-habit-ep05/assets/job.json", "w", encoding="utf-8") as f:
    json.dump(job, f, ensure_ascii=False, indent=1)
print(f"Wrote ep05 job.json with {len(steps)} steps")

