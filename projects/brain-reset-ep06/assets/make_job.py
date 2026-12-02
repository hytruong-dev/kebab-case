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
    ("O126_wet_clay_brain", "A glowing soft golden-amber human brain sculpted smoothly like pliable modeling clay with gentle teal swirling motion arcs."),
    ("O127_synapse_lock", "Two glowing golden neuron terminals separated by a sleek locked steel padlock gate glowing coral."),
    ("O128_chem_key_pair", "Two sleek glowing metallic keys side by side: one bright amber key and one luminous teal key."),
    ("O129_spotlight_eye", "A crisp minimalist glowing teal eye icon projecting a tight bright cone of light onto a single golden neuron synapse."),
    ("O130_seesaw_pain", "A sleek metallic seesaw tilted sharply down on the glowing coral spike side while the golden sphere side floats high."),
    ("O131_ultradian_wave", "A clean glowing amber ninety-minute sine wave crest floating smoothly inside a sleek dark-slate circular frame."),
    ("O132_nsdr_moon", "A calm luminous teal crescent moon cradling a softly glowing golden brain resting on a serene dark-slate cloud pillow."),
    ("O133_myelin_wrap", "A glowing golden axon cable being neatly wrapped in luminous sky-blue and teal protective insulating rings."),
    ("O134_sunlight_orb", "A radiant warm amber morning sun orb beaming crisp golden rays downward onto a tiny dark-slate horizon."),
    ("O135_grayscale_phone", "A sleek minimalist smartphone displaying muted monochrome slate-grey app tiles with a small teal power badge."),
    ("O136_walking_shoe", "A dynamic sleek teal-and-amber minimalist walking sneaker mid-stride with subtle golden motion wind lines."),
    ("O137_bedside_pad", "A tidy dark-slate bedside notepad with three clean glowing teal checklist bars and a sleek amber pen resting across it."),
    ("O138_seven_blocks", "Seven neat ascending stair-step blocks transitioning smoothly from dark coral on the left to bright glowing teal and gold on the right."),
    ("O139_stage_spotlight", "Three bright dramatic coral-and-amber stage spotlight beams shining downward onto a tiny empty slate podium."),
    ("O140_receptors_up", "Four sleek glowing teal D2 receptor cup docks lighting up brightly as tiny golden dopamine spheres click smoothly inside."),
    ("O141_season1_compass", "A sleek circular golden six-node neural compass ring with six luminous teal gem nodes connected around the rim."),
]

heroes = [
    ("H1_day3_detox_crash", "Atmospheric dark navy scene #0F172A: the same minimalist charcoal-turtleneck mascot sits exhausted with dark eye circles beside deleted red app icons and an overturned hourglass while a dark storm cloud hovers overhead."),
    ("H2_two_key_plasticity", "Clean dramatic editorial illustration on deep navy #0F172A: glowing cross-section of an adult brain inside a dark vault while two huge luminous keys—one warm amber, one bright teal—unlock a glowing synaptic gate."),
    ("H3_offline_replay", "Dramatic serene dark navy night scene #0F172A: a luminous golden brain resting calmly under a soft teal crescent moon while twenty-times fast-forward golden spark waves wrap bright sky-blue myelin rings around neural cables."),
    ("H4_boredom_walk", "Atmospheric dark navy morning park path #0F172A: the minimalist thinker walks calmly outdoors under warm golden morning sunbeams with zero phone and zero headphones while bright teal idea sparks float upward."),
    ("H5_nsdr_night_offload", "Serene focused dark navy bedroom desk #0F172A: a sleek bedside lamp illuminates a clean open notepad with three checked tasks while a glowing brain rests peacefully behind it."),
    ("H6_spotlight_season2", "Atmospheric wide perspective on deep navy #0F172A: the minimalist charcoal-turtleneck mascot stands tiny in the center of a vast dark room under ten towering glowing coral stage spotlights while blurred silhouettes walk past paying zero attention."),
    ("T1_thumb_rewire", "YouTube thumbnail focal illustration on solid dark navy #0F172A: dramatic split human brain—left half cracked dull grey, right half blazing with glowing golden and teal rewired neural highways and myelin rings, clean empty negative space on top left."),
    ("T2_thumb_boredom", "YouTube thumbnail focal illustration on solid dark navy #0F172A: dramatic close-up of the charcoal-turtleneck mascot sitting calmly with eyes closed as glowing golden dopamine spheres repair damaged coral receptors inside his head, clean empty negative space on top left."),
    ("T3_thumb_replay", "YouTube thumbnail focal illustration on solid dark navy #0F172A: dramatic glowing golden neuron cable snapping into bright teal armor rings under a luminous crescent moon while a dark red phone fades in the background, clean empty negative space on top left."),
]

steps = []
for n, p in heroes:
    steps.append([n, "Use the attached reference image for style, line weight, palette, and the exact mascot character (if shown). " + p + " " + WIDE])
for n, p in props:
    steps.append([n, "Same flat 2D vector style, line weight, and colour palette as the earlier images in this chat. " + p + " " + G])

job = {
    "intro": "The attached image shows the MASCOT and the exact flat 2D vector art style (Kurzgesagt-like editorial infographic on #0F172A navy with warm amber #F59E0B, coral #F43F5E, soft teal #2DD4BF). We will generate 25 separate illustration assets for ONE animated explainer video about The 7-Day Neuroplasticity Reset. Each message requests exactly ONE image. Keep consistent style, clean geometric shapes, NO TEXT anywhere.",
    "chat": None,
    "invariants": STYLE,
    "refs": ["projects/brain-procrastination-ep01/assets/ref_mascot.png"],
    "steps": steps,
}

os.makedirs("projects/brain-reset-ep06/assets", exist_ok=True)
with open("projects/brain-reset-ep06/assets/job.json", "w", encoding="utf-8") as f:
    json.dump(job, f, ensure_ascii=False, indent=1)
print(f"Wrote ep06 job.json with {len(steps)} steps")

