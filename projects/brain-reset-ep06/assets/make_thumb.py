"""Compose CurioShift EP06 High-CTR final thumbnail from clean T1_thumb_rewire.jpg."""
import os
from PIL import Image, ImageDraw, ImageFont

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))))
src = os.path.join(ROOT, "remotion/public/brain/ep06/T1_thumb_rewire.jpg")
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
f_big = ImageFont.truetype(fpath, 92) if fpath else ImageFont.load_default()

draw.text((58, 58), "REWIRE", font=f_big, fill="#F8FAFC", stroke_width=7, stroke_fill="#0B1120")
draw.text((58, 164), "IN 7 DAYS", font=f_big, fill="#2DD4BF", stroke_width=7, stroke_fill="#0B1120")
draw.rounded_rectangle([62, 290, 410, 310], radius=6, fill="#F59E0B")

out_jpg = os.path.join(out_dir, "curioshift_ep06_thumbnail_final.jpg")
im.convert("RGB").save(out_jpg, quality=94)
print(f"Saved {out_jpg}")

