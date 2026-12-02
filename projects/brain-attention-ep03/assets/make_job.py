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
    ("O80_browser_tabs", "A chaotic fanned stack of five glowing overlapping browser window frames in slate, sky blue, amber, and coral red badge dots, clean geometric UI style."),
    ("O81_railway_switch", "A minimalist metallic mechanical track-switch lever resting on two converging steel rails with a glowing amber signal light and a coral warning light."),
    ("O82_ghost_tab", "A translucent glowing coral-red floating unread email envelope hologram trailing wispy glowing tether strings backward through darkness."),
    ("O83_sieve_filter", "A sleek tilted geometric laboratory funnel sieve with clean golden spheres passing through and messy jagged coral triangles jamming the top mesh."),
    ("O84_iq_gauge", "A minimalist semicircular brass-and-slate performance speedometer gauge whose glowing coral needle points sharply down toward the red left zone."),
    ("O85_flow_wave", "A sleek smooth glowing golden ribbon curve ascending calmly upward across a subtle curved dark-slate wave arch."),
    ("O86_sticky_thread", "A glowing translucent sky-blue memory crystal cube wrapped tightly inside sticky tangled coral-red elastic threads."),
    ("O87_clipboard_plan", "An upright dark slate clipboard holding a crisp off-white plan sheet with three clean teal check bars and a glowing golden bookmark ribbon."),
    ("O88_inbox_tray", "A sleek brushed-slate desk inbox organizer tray overflowing slightly with glowing coral and amber paper envelopes."),
    ("O89_timer_25", "A modern minimalist dark-slate and glass desk hourglass filled with bright glowing golden sand trickling cleanly downward."),
    ("O90_compass_arrows", "A sleek metallic compass base branching upward into eight confusing glowing amber and coral directional arrows pointing in opposite ways."),
    ("O91_head_spotlight", "A clean minimalist side-profile silhouette of a human head with a bright calm golden-white light beam shining steadily forward from the forehead."),
    ("O92_shredder_gear", "Two interlocking notched steel and brass mechanical gears colliding awkwardly with small coral sparks at the teeth."),
    ("O93_quiet_folder", "A calm matte slate-and-teal sealed archival document folder featuring a clean glowing amber seal emblem."),
    ("O94_pen_note", "A sleek slate-and-gold fountain pen resting diagonally across a crisp cream pocket index card with a subtle warm amber glow."),
]

heroes = [
    ("H1_tab_storm", "Atmospheric dark navy evening desk workspace: the same minimalist charcoal-turtleneck mascot character stares exhausted at a laptop surrounded by a swirling storm of glowing coral and sky-blue browser tab frames."),
    ("H2_switch_track", "Dramatic overhead cross-section of a glowing human prefrontal cortex on deep navy #0F172A acting like a narrow golden single-lane railway bridge where glowing sparks ping-pong frantically back and forth."),
    ("H3_stanford_filter", "Clean editorial infographic chamber on deep navy #0F172A: a gleaming golden mesh funnel clogged by chaotic bouncing coral triangles and notifications while a calm blue beam struggles to get through."),
    ("H4_residue_threads", "Dramatic moody scene on deep navy #0F172A: the minimalist thinker works at a blank laptop on the right while glowing coral elastic threads stretch backward from his head toward a ghostly hovering unread message."),
    ("H5_clear_protocol", "Serene balanced desk workspace on deep navy #0F172A: warm amber lamp illuminating an open pocket index card beside a neat sealed slate folder, a sleek hourglass, and a single crisp glowing golden work window."),
    ("H6_paralysis_bridge", "Atmospheric wide perspective on deep navy #0F172A: the minimalist thinker stands at a clean glowing threshold looking up at eight towering glowing amber and coral branching signpost arrows splitting into shadow."),
    ("T1_thumb_residue", "YouTube thumbnail focal illustration on solid dark navy #0F172A: huge dramatic side-profile human head filled with a glowing golden brain being pulled backward by tangled neon-coral elastic threads attached to swirling glowing browser tabs and red alert envelopes, clean empty negative space on top left."),
    ("T2_thumb_iq_drop", "YouTube thumbnail focal illustration on solid dark navy #0F172A: dramatic close-up of the charcoal-turtleneck mascot gripping his head in shock as glowing blue energy drains out of his glowing brain into dozens of overlapping floating browser windows, clean empty negative space on top left."),
    ("T3_thumb_split_brain", "YouTube thumbnail focal illustration on solid dark navy #0F172A: a bright glowing golden human brain torn down the middle by bright coral elastic sparks between an open laptop on the left and a glowing smartphone inbox on the right, clean empty negative space on top left."),
]

steps = []
for n, p in heroes:
    steps.append([n, "Use the attached reference image for style, line weight, palette, and the exact mascot character (if shown). " + p + " " + WIDE])
for n, p in props:
    steps.append([n, "Same flat 2D vector style, line weight, and colour palette as the earlier images in this chat. " + p + " " + G])

job = {
    "intro": "The attached image shows the MASCOT and the exact flat 2D vector art style (Kurzgesagt-like editorial infographic on #0F172A navy with warm amber #F59E0B, coral #F43F5E, soft teal #2DD4BF). We will generate 24 separate illustration assets for ONE animated explainer video about Attention Residue and Task Switching. Each message requests exactly ONE image. Keep consistent style, clean geometric shapes, NO TEXT anywhere.",
    "chat": None,
    "invariants": STYLE,
    "refs": ["projects/brain-procrastination-ep01/assets/ref_mascot.png"],
    "steps": steps,
}

os.makedirs("projects/brain-attention-ep03/assets", exist_ok=True)
with open("projects/brain-attention-ep03/assets/job.json", "w", encoding="utf-8") as f:
    json.dump(job, f, ensure_ascii=False, indent=1)
print(f"Wrote job.json with {len(steps)} steps (heroes first, then props)")

