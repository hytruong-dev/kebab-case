"""Compose CurioShift EP10 High-CTR final thumbnail."""
import os
from PIL import Image, ImageDraw, ImageFont

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))))
src = os.path.join(ROOT, "remotion/public/brain/ep10/T1_thumb_5_lies.jpg")
out_dir = os.path.join(ROOT, "out/thumbnails")
os.makedirs(out_dir, exist_ok=True)

im = Image.open(src).convert("RGBA").resize((1280, 720), Image.Resampling.LANCZOS)
draw = ImageDraw.Draw(im)
# Cover any residual bottom-right corner mark from generated image
bg_sample = im.getpixel((50, 680))
draw.rectangle([1215, 655, 1280, 720], fill=bg_sample)

font_candidates = [
    r"C:\Windows\Fonts\ariblk.ttf",
    r"C:\Windows\Fonts\seguibl.ttf",
    r"C:\Windows\Fonts\arialbd.ttf",
    r"C:\Windows\Fonts\impact.ttf",
]
fpath = next((p for p in font_candidates if os.path.exists(p)), None)
f_big = ImageFont.truetype(fpath, 88) if fpath else ImageFont.load_default()

draw.text((54, 54), '5 BRAIN', font=f_big, fill="#F8FAFC", stroke_width=7, stroke_fill="#0B1120")
draw.text((54, 158), 'LIES.', font=f_big, fill='#F43F5E', stroke_width=7, stroke_fill="#0B1120")
draw.rounded_rectangle([58, 280, 410, 300], radius=6, fill="#F43F5E")

out_jpg = os.path.join(out_dir, 'curioshift_ep10_thumbnail_final.jpg')
im.convert("RGB").save(out_jpg, quality=94)
print(f"Saved {out_jpg}")
