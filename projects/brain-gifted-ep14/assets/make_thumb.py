"""Compose CurioShift EP14 A/B High-CTR thumbnails (TASTE-46 Test & Compare)."""
import os
from PIL import Image, ImageDraw, ImageFont

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))))
out_dir = os.path.join(ROOT, "out/thumbnails")
os.makedirs(out_dir, exist_ok=True)

font_candidates = [
    r"C:\Windows\Fonts\ariblk.ttf",
    r"C:\Windows\Fonts\seguibl.ttf",
    r"C:\Windows\Fonts\arialbd.ttf",
    r"C:\Windows\Fonts\impact.ttf",
]
fpath = next((p for p in font_candidates if os.path.exists(p)), None)

def build_one(src_name, l1, l2, col, out_name):
    src = os.path.join(ROOT, "remotion/public/brain/ep14", src_name)
    im = Image.open(src).convert("RGBA").resize((1280, 720), Image.Resampling.LANCZOS)
    draw = ImageDraw.Draw(im)
    bg_sample = im.getpixel((50, 680))
    draw.rectangle([1210, 650, 1280, 720], fill=bg_sample)
    fsize = 76 if max(len(l1), len(l2)) > 11 else 88
    f_big = ImageFont.truetype(fpath, fsize) if fpath else ImageFont.load_default()
    draw.text((54, 52), l1, font=f_big, fill="#F8FAFC", stroke_width=7, stroke_fill="#0B1120")
    draw.text((54, 52 + fsize + 14), l2, font=f_big, fill=col, stroke_width=7, stroke_fill="#0B1120")
    draw.rounded_rectangle([58, 52 + 2 * (fsize + 14) + 12, 410, 52 + 2 * (fsize + 14) + 30], radius=6, fill=col)
    out_jpg = os.path.join(out_dir, out_name)
    im.convert("RGB").save(out_jpg, quality=94)
    print(f"Saved {out_jpg}")

build_one('T1_thumb_identity_trap.jpg', 'IDENTITY', 'TRAP.', '#F43F5E', 'curioshift_ep14_thumbnail_final.jpg')
build_one('T2_thumb_zero_spark.jpg', 'ZERO', 'SPARK.', '#F59E0B', 'curioshift_ep14_thumbnail_B.jpg')
