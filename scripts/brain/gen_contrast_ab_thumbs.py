"""Generate high-contrast Light-Paper (B) and Split (C) A/B thumbnails for EP07-EP15."""
import os
from PIL import Image, ImageDraw, ImageFont

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
ASSETS_EP10 = os.path.join(ROOT, "remotion", "public", "brain", "ep10")
OUT_DIR = os.path.join(ROOT, "out", "thumbnails")
os.makedirs(OUT_DIR, exist_ok=True)

FONT_CANDIDATES = [
    r"C:\Windows\Fonts\ariblk.ttf",
    r"C:\Windows\Fonts\impact.ttf",
    r"C:\Windows\Fonts\seguibl.ttf",
    r"C:\Windows\Fonts\arialbd.ttf",
]
FPATH = next((p for p in FONT_CANDIDATES if os.path.exists(p)), None)


def font(size: int):
    return ImageFont.truetype(FPATH, size) if FPATH else ImageFont.load_default()


def fit_font(draw: ImageDraw.ImageDraw, text: str, max_w: int, start_size: int = 114, min_size: int = 60):
    sz = start_size
    while sz >= min_size:
        f = font(sz)
        tb = draw.textbbox((0, 0), text, font=f)
        if (tb[2] - tb[0]) <= max_w:
            return f, tb[3] - tb[1]
        sz -= 4
    f = font(min_size)
    tb = draw.textbbox((0, 0), text, font=f)
    return f, tb[3] - tb[1]


def find_sprite(ep_slug: str, filename: str):
    candidates = [
        os.path.join(ROOT, "projects", ep_slug, "assets", "keyed", f"{filename[:-4]}_key.png"),
        os.path.join(ROOT, "remotion", "public", "brain", ep_slug.split("-")[-1], filename),
        os.path.join(ASSETS_EP10, filename),
        os.path.join(ROOT, "remotion", "public", "brain", filename),
    ]
    for p in candidates:
        if os.path.exists(p):
            return p
    return None


def clean_defringe(im: Image.Image) -> Image.Image:
    """Suppress residual neon-green key spill on translucent edges."""
    px = im.load()
    w, h = im.size
    for y in range(h):
        for x in range(w):
            r, g, b, a = px[x, y]
            if a == 0:
                continue
            if g > r + 18 and g > b + 18:
                px[x, y] = (r, min(g, max(r, b) + 6), b, a if a > 210 else int(a * 0.45))
    return im


def paste_fit(canvas: Image.Image, path: str, box: tuple[int, int, int, int]):
    if not path:
        return
    im = Image.open(path).convert("RGBA")
    im = clean_defringe(im)
    bbox = im.getbbox()
    if bbox:
        im = im.crop(bbox)
    bw = box[2] - box[0]
    bh = box[3] - box[1]
    scale = min(bw / im.width, bh / im.height)
    nw, nh = max(1, int(im.width * scale)), max(1, int(im.height * scale))
    im = im.resize((nw, nh), Image.Resampling.LANCZOS)
    x = box[0] + (bw - nw) // 2
    y = box[1] + (bh - nh) // 2
    canvas.alpha_composite(im, (x, y))


def draw_light_variant(spec):
    W, H = 1280, 720
    im = Image.new("RGBA", (W, H), "#FDF6E3")

    # Subtle paper grid via alpha_composite so opacity works cleanly
    grid = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    gdraw = ImageDraw.Draw(grid)
    for x in range(0, W, 64):
        gdraw.line([(x, 0), (x, H)], fill=(15, 23, 42, 18), width=2)
    for y in range(0, H, 64):
        gdraw.line([(0, y), (W, y)], fill=(15, 23, 42, 18), width=2)
    im = Image.alpha_composite(im, grid)
    draw = ImageDraw.Draw(im)

    accent = spec["accent"]
    draw.rectangle([0, 0, W, 16], fill=accent)
    draw.ellipse([650, 45, 1265, 685], fill="#F5E8C4")
    draw.ellipse([690, 85, 1225, 645], outline=accent, width=6)

    # Top-left lab badge (never repeats title)
    f_badge = font(32)
    badge = spec["badge"]
    tb = draw.textbbox((0, 0), badge, font=f_badge)
    pw = (tb[2] - tb[0]) + 42
    draw.rounded_rectangle([54, 62, 54 + pw, 120], radius=12, fill="#0F172A")
    draw.text((75, 71), badge, font=f_badge, fill="#FACC15")

    # Auto-fit bold headline inside left 560px column so it never hits mascot
    f1, h1 = fit_font(draw, spec["b1"], max_w=545, start_size=116)
    f2, h2 = fit_font(draw, spec["b2"], max_w=545, start_size=116)
    draw.text((54, 158), spec["b1"], font=f1, fill="#0F172A")
    y2 = 172 + h1 + 18
    draw.text((54, y2), spec["b2"], font=f2, fill=accent, stroke_width=5, stroke_fill="#0F172A")

    b2_box = draw.textbbox((54, y2), spec["b2"], font=f2, stroke_width=5)
    bar_y = b2_box[3] + 22
    draw.rounded_rectangle([56, bar_y, 500, bar_y + 16], radius=8, fill="#0F172A")

    # Sub-cue line (curiosity hook NOT repeating title)
    f_sub, _ = fit_font(draw, spec["sub"], max_w=545, start_size=46, min_size=32)
    draw.text((56, bar_y + 42), spec["sub"], font=f_sub, fill="#334155")

    # Hero object + mascot safely in right 615..1260
    paste_fit(im, find_sprite(spec["slug"], spec["prop"]), (710, 55, 1255, 670))
    paste_fit(im, find_sprite(spec["slug"], spec["mascot"]), (610, 200, 1040, 720))

    out_path = os.path.join(OUT_DIR, f"curioshift_{spec['ep']}_AB_light.jpg")
    im.convert("RGB").save(out_path, quality=94)
    return out_path


def draw_split_variant(spec):
    W, H = 1280, 720
    im = Image.new("RGBA", (W, H), "#0F172A")
    draw = ImageDraw.Draw(im)

    draw.rectangle([0, 0, W // 2, H], fill="#13192B")
    draw.rectangle([W // 2, 0, W, H], fill="#FEF3C7")
    draw.rectangle([W // 2 - 7, 0, W // 2 + 7, H], fill="#0F172A")

    # Top contrast tags sized cleanly to text
    f_lbl = font(40)
    for x0, bg, txt in [(44, "#EF4444", spec["left_lbl"]), (W // 2 + 44, "#059669", spec["right_lbl"])]:
        tb = draw.textbbox((0, 0), txt, font=f_lbl)
        tw = tb[2] - tb[0]
        draw.rounded_rectangle([x0, 34, x0 + tw + 48, 102], radius=12, fill=bg)
        draw.text((x0 + 24, 44), txt, font=f_lbl, fill="#FFFFFF")

    paste_fit(im, find_sprite(spec["slug"], spec["split_left"]), (46, 128, W // 2 - 36, 555))
    paste_fit(im, find_sprite(spec["slug"], spec["split_right"]), (W // 2 + 36, 128, W - 46, 555))

    f_bot_l, _ = fit_font(draw, spec["left_big"], max_w=540, start_size=76, min_size=50)
    f_bot_r, _ = fit_font(draw, spec["right_big"], max_w=540, start_size=76, min_size=50)
    draw.text((48, 586), spec["left_big"], font=f_bot_l, fill="#F8FAFC", stroke_width=5, stroke_fill="#0F172A")
    draw.text((W // 2 + 48, 586), spec["right_big"], font=f_bot_r, fill="#0F172A")

    # Crisp geometric vector arrow badge in center
    cx, cy = W // 2, H // 2
    draw.ellipse([cx - 46, cy - 46, cx + 46, cy + 46], fill="#FACC15", outline="#0F172A", width=7)
    draw.polygon([(cx - 18, cy - 8), (cx + 2, cy - 8), (cx + 2, cy - 20), (cx + 24, cy), (cx + 2, cy + 20), (cx + 2, cy + 8), (cx - 18, cy + 8)], fill="#0F172A")

    out_path = os.path.join(OUT_DIR, f"curioshift_{spec['ep']}_AB_split.jpg")
    im.convert("RGB").save(out_path, quality=94)
    return out_path


SPECS = [
    dict(ep="ep07", slug="brain-spotlight-ep07", badge="CORNELL LAB PROOF", b1="ONLY 23%", b2="LOOKED.", sub="Nobody Is Watching You", accent="#DC2626", mascot="M04_overthinking.png", prop="O142_manilow_shirt.png", left_lbl="YOU GUESS: 50%", right_lbl="REALITY: 23%", split_left="M04_overthinking.png", split_right="O144_split_percent.png", left_big="PARANOID", right_big="UNSEEN"),
    dict(ep="ep08", slug="brain-zeigarnik-ep08", badge="2:07 AM GLITCH", b1="47 OPEN", b2="TABS.", sub="1 Note Shuts It Off", accent="#EA580C", mascot="M15_sleepless.png", prop="O156_two_am_clock.png", left_lbl="UNFINISHED", right_lbl="ONE NOTE", split_left="M15_sleepless.png", split_right="O170_closed_tabs.png", left_big="2X LOUDER", right_big="SILENT"),
    dict(ep="ep09", slug="brain-dunning-ep09", badge="EMORY fMRI SCAN", b1="WRONG =", b2="DOPAMINE.", sub="The Excuse Drug Inside", accent="#DC2626", mascot="M09_smug.png", prop="O179_excuse_pill.png", left_lbl="SOLDIER MODE", right_lbl="SCOUT MODE", split_left="M09_smug.png", split_right="O184_falsify_target.png", left_big="BLINDED", right_big="SHARP"),
    dict(ep="ep10", slug="brain-traps-ep10", badge="CHECK #3 FIRST", b1="YOU ARE", b2="TRICKED.", sub="Lab-Proven Blindspots", accent="#E11D48", mascot="M03_shocked.png", prop="O189_puppet_strings.png", left_lbl="AUTOPILOT", right_lbl="FILTERED", split_left="M03_shocked.png", split_right="O203_hygiene_board.png", left_big="HIJACKED", right_big="IMMUNE"),
    dict(ep="ep11", slug="brain-halo-ep11", badge="HARVARD 2.0s TEST", b1="2.0s", b2="VERDICT.", sub="Before You Say Hello", accent="#D97706", mascot="M01_explaining.png", prop="O206_two_sec_timer.png", left_lbl="SILENT LEAK", right_lbl="2s RESET", split_left="O211_sorry_stamp.png", split_right="O214_silent_pause_orb.png", left_big="DOUBTED", right_big="COMMAND"),
    dict(ep="ep12", slug="brain-herd-ep12", badge="ASCH 1951 LAB", b1="75%", b2="FOLDED.", sub="1 Ally Drops It By 80%", accent="#DC2626", mascot="M05_panicked.png", prop="O222_asch_cards.png", left_lbl="CONFORM", right_lbl="ONE ALLY", split_left="O227_optic_warp.png", split_right="O224_lone_ally.png", left_big="75% BLIND", right_big="-80% DROP"),
    dict(ep="ep13", slug="brain-fakerest-ep13", badge="POLY-VAGAL FREEZE", b1="8h SLEEP", b2="STILL DEAD.", sub="Why Couch Mode Fails", accent="#EA580C", mascot="M08_burnout.png", prop="O238_battery_twelve.png", left_lbl="FAKE REST", right_lbl="NSDR FLUSH", split_left="O238_battery_twelve.png", split_right="O252_battery_hundred.png", left_big="12% LEFT", right_big="100% FULL"),
    dict(ep="ep14", slug="brain-gifted-ep14", badge="COLUMBIA 1998 LAB", b1="PRAISED", b2="TO CRASH.", sub="Why Talent Freezes At 25", accent="#D97706", mascot="M14_stressed_papers.png", prop="O255_blank_page_lock.png", left_lbl="\"SMART\" TRAP", right_lbl="DRAFT ZERO", split_left="O255_blank_page_lock.png", split_right="O263_draft_zero_pad.png", left_big="FROZEN", right_big="UNSTOPPABLE"),
    dict(ep="ep15", slug="brain-rewire-ep15", badge="171K READER STUDY", b1="READ 4x", b2="KEPT 0.", sub="Closed-Book Recall Hack", accent="#0D9488", mascot="M06_distracted.png", prop="O272_f_scan_zigzag.png", left_lbl="SCREEN SCAN", right_lbl="2-MIN TEST", split_left="O272_f_scan_zigzag.png", split_right="O275_two_min_dial.png", left_big="0% KEPT", right_big="+50% GAIN"),
]

for s in SPECS:
    p1 = draw_light_variant(s)
    p2 = draw_split_variant(s)
    print(f"{s['ep']}: {os.path.basename(p1)} | {os.path.basename(p2)}")
