"""Compose CurioShift EP02 High-CTR final thumbnail from clean watermark-free T1_thumb_seesaw.png."""
import os, shutil, subprocess, sys
from PIL import Image, ImageDraw, ImageFont

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))))
src = os.path.join(ROOT, "projects/brain-dopamine-ep02/assets/raw/T1_thumb_seesaw.png")
if not os.path.exists(src):
    src = os.path.join(ROOT, "projects/brain-dopamine-ep02/assets/job1/raw/T1_thumb_seesaw.png")
out_dir = os.path.join(ROOT, "out/thumbnails")
os.makedirs(out_dir, exist_ok=True)
tmp = os.path.join(ROOT, "projects/brain-dopamine-ep02/assets/T1_clean.png")

shutil.copy2(src, tmp)
subprocess.run([sys.executable, os.path.join(ROOT, "tools/image/gemini_watermark.py"), "image", tmp, "--inplace", "--force"], check=True)
im = Image.open(tmp).convert("RGBA").resize((1280, 720), Image.Resampling.LANCZOS)
draw = ImageDraw.Draw(im)

# Prefer Arial Black / Segoe UI Black for wide bold impact matching EP01 "NOT LAZY."
font_candidates = [
    r"C:\Windows\Fonts\ariblk.ttf",
    r"C:\Windows\Fonts\seguibl.ttf",
    r"C:\Windows\Fonts\arialbd.ttf",
    r"C:\Windows\Fonts\impact.ttf",
]
fpath = next((p for p in font_candidates if os.path.exists(p)), None)
f_big = ImageFont.truetype(fpath, 96) if fpath else ImageFont.load_default()

# 2 huge signature words + coral bar matching EP01 ("NOT LAZY.") with zero title word overlap
draw.text((64, 195), "BASELINE", font=f_big, fill="#F8FAFC", stroke_width=7, stroke_fill="#0B1120")
draw.text((64, 315), "CRASH.", font=f_big, fill="#F59E0B", stroke_width=7, stroke_fill="#0B1120")
draw.rounded_rectangle([68, 444, 465, 464], radius=6, fill="#F43F5E")

out_jpg = os.path.join(out_dir, "curioshift_ep02_thumbnail_final.jpg")
im.convert("RGB").save(out_jpg, quality=94)
print(f"Saved {out_jpg}")
