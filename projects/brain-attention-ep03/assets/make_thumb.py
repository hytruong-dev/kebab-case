"""Compose CurioShift EP03 High-CTR final thumbnail from clean watermark-free T2_thumb_iq_drop.jpg."""
import os
from PIL import Image, ImageDraw, ImageFont

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))))
src = os.path.join(ROOT, "remotion/public/brain/ep03/T2_thumb_iq_drop.jpg")
out_dir = os.path.join(ROOT, "out/thumbnails")
os.makedirs(out_dir, exist_ok=True)

im = Image.open(src).convert("RGBA").resize((1280, 720), Image.Resampling.LANCZOS)
draw = ImageDraw.Draw(im)

font_candidates = [
    r"C:\Windows\Fonts\ariblk.ttf",
    r"C:\Windows\Fonts\seguibl.ttf",
    r"C:\Windows\Fonts\arialbd.ttf",
    r"C:\Windows\Fonts\impact.ttf",
]
fpath = next((p for p in font_candidates if os.path.exists(p)), None)
f_big = ImageFont.truetype(fpath, 98) if fpath else ImageFont.load_default()

# Clean upper-left empty negative space (zero overlap with swirling tabs or mascot)
draw.text((64, 58), "MENTAL", font=f_big, fill="#F8FAFC", stroke_width=7, stroke_fill="#0B1120")
draw.text((64, 174), "DRAG.", font=f_big, fill="#F59E0B", stroke_width=7, stroke_fill="#0B1120")
draw.rounded_rectangle([68, 302, 430, 322], radius=6, fill="#F43F5E")

out_jpg = os.path.join(out_dir, "curioshift_ep03_thumbnail_final.jpg")
im.convert("RGB").save(out_jpg, quality=94)
print(f"Saved {out_jpg}")
