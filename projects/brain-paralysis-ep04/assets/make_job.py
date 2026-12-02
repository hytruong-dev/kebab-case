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
    ("O95_signpost_maze", "A tall minimalist dark-slate signpost pole branching into ten chaotic glowing amber and coral directional arrows pointing in opposite directions."),
    ("O96_jam_jars_24", "A crowded dark-slate shelf packed tightly with twenty-four tiny colorful round jam jars with bright lids stacked awkwardly."),
    ("O97_jam_jars_6", "A clean neat brushed-slate tasting tray holding just six tidy luminous golden-amber and ruby-berry jam jars spaced evenly."),
    ("O98_ram_chip_full", "A glowing sky-blue square brain microchip with four neat memory slots overflowing violently with jagged coral warning blocks."),
    ("O99_scale_overload", "A sleek metallic balance scale overflowing with eight glowing golden spheres piled unevenly on one side tilting sharply downward."),
    ("O100_brain_freeze_ice", "A translucent glowing sky-blue crystal ice block encasing and freezing a bright golden human brain solid inside."),
    ("O101_two_doors", "Two sleek minimal geometric doors side by side: a luminous glowing teal light swinging door on the left and a massive locked steel vault door on the right."),
    ("O102_parking_lot", "A clean dark-slate organizer tray holding two bright glowing golden priority tokens on top and a sealed grey compartment locked below."),
    ("O103_magnifying_loop", "A sleek amber-and-slate magnifying glass circling endlessly along a glowing circular coral dashed track loop."),
    ("O104_checkered_finish", "A clean glowing teal podium holding a bright golden star emblem illuminated inside an upright beam of light."),
    ("O105_stone_statue", "A minimalist stylized dark-slate hourglass figure locked stationary behind translucent glowing coral pause bars."),
    ("O106_dice_choice", "A sleek single golden minimalist cube die resting calmly beside a glowing bright teal check badge."),
    ("O107_basal_loop", "Three clean geometric curved arrows—two amber and one coral—interlocked into a tight glowing circular perpetual motion ring."),
    ("O108_radar_ping", "Concentric glowing coral sonar target rings radiating around a confused spinning metallic compass needle."),
    ("O109_funnel_two", "A sleek tilted dark-slate funnel narrowing ten falling coral spheres smoothly down into only two bright glowing golden spheres exiting the bottom."),
]

heroes = [
    ("H1_goal_crossroads", "Atmospheric dark navy evening scene: the same minimalist charcoal-turtleneck mascot character sits frozen in front of a blank clean notebook while twenty towering glowing amber and coral directional signpost arrows branch wildly overhead."),
    ("H2_jam_overload", "Clean dramatic editorial illustration on deep navy #0F172A: a massive glowing grocery display crowded with twenty-four tiny vibrant jam jars fading into confusion on the left versus a glowing beam spotlighting just six crisp golden jars on the right."),
    ("H3_frozen_cortex", "Dramatic glowing cross-section of a human prefrontal cortex on deep navy #0F172A partially encased in translucent sky-blue frost crystals while red warning sparks bounce between twenty competing glowing orb options."),
    ("H4_maximizer_loop", "Atmospheric dark navy scene #0F172A: the minimalist thinker holds a magnifying glass walking endlessly in a glowing circular coral maze surrounded by stacked glowing research tabs while an empty starting line glows untouched behind him."),
    ("H5_clean_funnel", "Serene focused dark navy workspace #0F172A: a clean glowing funnel channels chaotic options down to two bright golden doors while one calm teal swinging door opens warmly into golden light."),
    ("H6_habit_loop_bridge", "Atmospheric wide perspective on deep navy #0F172A: inside a dark glowing mechanical brain vault, three massive interlocking amber and coral circular gear-rings spin smoothly in an automatic cycle above the small minimalist thinker."),
    ("T1_thumb_choices", "YouTube thumbnail focal illustration on solid dark navy #0F172A: dramatic close-up of the charcoal-turtleneck mascot frozen with wide eyes between a looming glowing wall of twenty branching coral and amber signpost arrows, clean empty negative space on top left."),
    ("T2_thumb_freeze", "YouTube thumbnail focal illustration on solid dark navy #0F172A: large dramatic glowing golden human brain locked inside a jagged sky-blue crystal ice cube while a dozen glowing red target arrows collide all around it, clean empty negative space on top left."),
    ("T3_thumb_scale", "YouTube thumbnail focal illustration on solid dark navy #0F172A: dramatic split balance inside a human head silhouette—ten tangled coral option threads crushing one side down while a single bright golden door glows calmly on the right, clean empty negative space on top left."),
]

steps = []
for n, p in heroes:
    steps.append([n, "Use the attached reference image for style, line weight, palette, and the exact mascot character (if shown). " + p + " " + WIDE])
for n, p in props:
    steps.append([n, "Same flat 2D vector style, line weight, and colour palette as the earlier images in this chat. " + p + " " + G])

job = {
    "intro": "The attached image shows the MASCOT and the exact flat 2D vector art style (Kurzgesagt-like editorial infographic on #0F172A navy with warm amber #F59E0B, coral #F43F5E, soft teal #2DD4BF). We will generate 24 separate illustration assets for ONE animated explainer video about Analysis Paralysis and Overchoice. Each message requests exactly ONE image. Keep consistent style, clean geometric shapes, NO TEXT anywhere.",
    "chat": None,
    "invariants": STYLE,
    "refs": ["projects/brain-procrastination-ep01/assets/ref_mascot.png"],
    "steps": steps,
}

os.makedirs("projects/brain-paralysis-ep04/assets", exist_ok=True)
with open("projects/brain-paralysis-ep04/assets/job.json", "w", encoding="utf-8") as f:
    json.dump(job, f, ensure_ascii=False, indent=1)
print(f"Wrote job.json with {len(steps)} steps (heroes first, then props)")

