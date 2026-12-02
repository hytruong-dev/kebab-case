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
    ("O60_slot_machine", "A minimalist vintage casino slot machine with shiny amber bells visible inside three reel windows and a coral-red lever pulled down, three-quarter front view."),
    ("O61_thermostat", "A sleek round wall thermostat dial with a clean navy frame and a warm glowing amber-to-coral curved arc gauge (no numbers or letters)."),
    ("O62_battery_low", "An upright transparent glass battery cylinder almost completely empty with only a tiny glowing coral-red sliver at the bottom and a subtle crack."),
    ("O63_battery_full", "An upright sleek transparent glass battery cylinder charged 100 percent full with bright glowing golden amber and teal energy bars."),
    ("O64_coin_flip", "A shiny circular golden coin frozen mid-spin in the air with crisp bevelled rim and bright amber specular shine (minimalist star/dot symbol, no text)."),
    ("O65_ice_tub", "A minimalist round wooden cold-plunge tub filled with clear icy blue water, crisp ice cubes, and cool soft teal mist rising gently."),
    ("O66_running_shoe", "A sleek modern athletic running shoe facing right in teal, navy, and amber accents with subtle motion energy lines."),
    ("O67_donut_sugar", "A round frosted doughnut with shiny pink glaze and bright coral-amber sprinkles glowing intensely like candy."),
    ("O68_scroll_feed", "A tall glowing vertical smartphone screen glass panel showing three stacked colorful video-thumbnail tiles and floating coral heart icons (no text)."),
    ("O69_receptor_lock", "A curved blue-slate cell membrane segment with clean glowing teal U-shaped receptor sockets and small floating amber dopamine spheres docking into one socket."),
    ("O70_gremlin_pain", "A tiny cute mischievous coral-slate little gremlin creature leaning downward with both hands pushing heavily on whatever is below it, full body."),
    ("O71_bird_egg", "A small cute blue songbird sitting next to a comically giant bright neon-amber and coral spotted decoy egg beside one tiny speckled real egg."),
    ("O72_coffee_cup", "A minimalist matte slate ceramic coffee mug filled with warm coffee and soft curling amber-white steam wisps."),
    ("O73_memory_cubes", "Three floating glowing translucent sky-blue geometric crystal cubes stacked neatly together with clean crisp edges."),
    ("O74_notebook_window", "A minimalist open blank paper notebook with a pen resting beside a calm dark-blue window pane with soft moonlight rays."),
]

heroes = [
    ("H1_scroll_trap", "Atmospheric dark navy bedroom desk at midnight: the same minimalist thinker mascot character sits slumped staring hypnotized at a glowing smartphone while floating coral short-video play cards swirl around his head; an untouched warm amber textbook sits in shadow on the side."),
    ("H2_slot_brain", "Cross-section editorial infographic of a human brain on deep navy #0F172A, filled inside the center with glowing golden gears and an ornate brass slot-machine lever firing bright amber prediction sparks upward."),
    ("H3_seesaw_crash", "Dramatic studio lighting on deep navy #0F172A: a giant balanced golden seesaw beam; the left pan is weighed down heavily by a glowing smartphone, candy donut, and red alert bells while three tiny cute coral gremlin figures push down hard on the right pan."),
    ("H4_brain_drain", "Clean overhead perspective of a desk workspace on deep navy #0F172A: a calm thinker works at an open laptop beside a silenced phone lying face-down that emits subtle pulsing coral waves pulling glowing blue memory cubes away from his head."),
    ("H5_reset_protocol", "Three-panel clean editorial infographic divided subtly on deep navy #0F172A: left panel shows a calm sunlit morning desk with a coffee mug and closed book; center panel shows a spinning golden coin above an hourglass; right panel shows a peaceful thinker looking out a window as bright ideas float up."),
    ("H6_attention_bridge", "Modern studio desk workspace on deep navy #0F172A: stacked glowing teal and amber work cards tied back by thin stretching coral elastic threads toward an interrupted open laptop window in the background, dramatic depth."),
    ("T1_thumb_seesaw", "YouTube thumbnail focal illustration on solid dark navy #0F172A: giant cut-open human head silhouette containing a glowing golden seesaw violently tilted down by glowing coral notification bells and short-video play icons, catapulting a tiny rational suit-wearing brain planner upward into shadow, clean empty negative space on top left."),
    ("T2_thumb_slotmachine", "YouTube thumbnail focal illustration on solid dark navy #0F172A: dramatic close-up of the charcoal-turtleneck mascot with wide hypnotized eyes staring into a vertical glowing smartphone whose screen turns into a neon-coral slot-machine lever pulling bright amber energy sparks directly out of his forehead, clean empty negative space on top left."),
    ("T3_thumb_battery", "YouTube thumbnail focal illustration on solid dark navy #0F172A: dramatic high-contrast close-up of a cracked almost-empty glowing red glass battery cylinder connected to a tilted flask spilling glowing neon-coral drops while a warm golden book gleams untouched in the right corner, clean empty negative space on top left."),
]

steps = []
for n, p in heroes:
    steps.append([n, "Use the attached reference image for style, line weight, palette, and the exact mascot character (if shown). " + p + " " + WIDE])
for n, p in props:
    steps.append([n, "Same flat 2D vector style, line weight, and colour palette as the earlier images in this chat. " + p + " " + G])

job = {
    "intro": "The attached image shows the MASCOT and the exact flat 2D vector art style (Kurzgesagt-like editorial infographic on #0F172A navy with warm amber #F59E0B, coral #F43F5E, soft teal #2DD4BF). We will generate 24 separate illustration assets for ONE animated explainer video about how cheap dopamine hijacks the brain. Each message requests exactly ONE image. Keep consistent style, clean geometric shapes, NO TEXT anywhere.",
    "chat": None,
    "invariants": STYLE,
    "refs": ["projects/brain-procrastination-ep01/assets/ref_mascot.png"],
    "steps": steps,
}

os.makedirs("projects/brain-dopamine-ep02/assets", exist_ok=True)
with open("projects/brain-dopamine-ep02/assets/job.json", "w", encoding="utf-8") as f:
    json.dump(job, f, ensure_ascii=False, indent=1)
print(f"Wrote job.json with {len(steps)} steps (heroes first, then props)")

