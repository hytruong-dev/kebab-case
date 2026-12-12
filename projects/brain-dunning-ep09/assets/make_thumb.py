"""Compose CurioShift EP09 High-CTR final thumbnail."""
import os
from PIL import Image, ImageDraw, ImageFont

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))))
src = os.path.join(ROOT, "remotion/public/brain/ep09/T1_thumb_wrong_sure.jpg")
out_dir = os.path.join(ROOT, "out/thumbnails")
os.makedirs(out_dir, exist_ok=True)

im = Image.open(src).convert("RGBA").resize((1280, 720), Image.Resampling.LANCZOS)
draw = ImageDraw.Draw(im)
bg_sample = im.getpixel((1160, 680))
draw.rectangle([1200, 640, 1280, 720], fill=bg_sample)

font_candidates = [
    r"C:\Windows\Fonts\ariblk.ttf",
    r"C:\Windows\Fonts\seguibl.ttf",
    r"C:\Windows\Fonts\arialbd.ttf",
    r"C:\Windows\Fonts\impact.ttf",
]
fpath = next((p for p in font_candidates if os.path.exists(p)), None)
f_big = ImageFont.truetype(fpath, 72) if fpath else ImageFont.load_default()

draw.text((48, 54), '100% WRONG.', font=f_big, fill="#F8FAFC", stroke_width=7, stroke_fill="#0B1120")
draw.text((48, 148), 'SURE.', font=f_big, fill='#F43F5E', stroke_width=7, stroke_fill="#0B1120")
draw.rounded_rectangle([52, 250, 360, 270], radius=6, fill="#F43F5E")

out_jpg = os.path.join(out_dir, 'curioshift_ep09_thumbnail_final.jpg')
im.convert("RGB").save(out_jpg, quality=94)
print(f"Saved {out_jpg}")
