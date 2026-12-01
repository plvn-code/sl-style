"""СТИЛЬ — favicon (icon.png), apple-icon.png and opengraph-image.jpg.
The mark repeats their avatar: «СТИЛЬ» in a thin grotesk, white on a black circle.
Run: ~/Desktop/nudes/research/.venv/bin/python -I scripts/brand.py"""
import os
from PIL import Image, ImageDraw, ImageFont

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
APP = os.path.join(ROOT, "src", "app")
HN = "/System/Library/Fonts/HelveticaNeue.ttc"


def font(size, index):
    return ImageFont.truetype(HN, size, index=index)


def spaced(draw, text, f, cx, cy, track, fill):
    widths = [draw.textlength(ch, font=f) for ch in text]
    total = sum(widths) + track * (len(text) - 1)
    x = cx - total / 2
    asc, desc = f.getmetrics()
    for ch, w in zip(text, widths):
        draw.text((x, cy - (asc + desc) / 2 + desc / 2), ch, font=f, fill=fill)
        x += w + track


def mark(size):
    s = size * 4
    im = Image.new("RGBA", (s, s), (0, 0, 0, 0))
    d = ImageDraw.Draw(im)
    d.ellipse((0, 0, s - 1, s - 1), fill=(17, 17, 17, 255))
    f = font(round(s * 0.2), 7)  # Light
    spaced(d, "СТИЛЬ", f, s / 2, s / 2, s * 0.012, (255, 255, 255, 255))
    return im.resize((size, size), Image.LANCZOS)


mark(64).save(os.path.join(APP, "icon.png"))
apple = Image.new("RGB", (180, 180), (17, 17, 17))
apple.paste(mark(180), (0, 0), mark(180))
apple.save(os.path.join(APP, "apple-icon.png"))

# link preview 1200×630: three studio frames + the wordmark
og = Image.new("RGB", (1200, 630), (255, 255, 255))
frames = ["DelSULCDQTd_0", "DgYCIWRDckm_0", "DeCCGkgDaIh_1"]
for i, fid in enumerate(frames):
    ph = Image.open(os.path.join(ROOT, "public", "images", "ed", f"{fid}.webp")).convert("RGB")
    ph = ph.resize((473, 630), Image.LANCZOS)
    og.paste(ph.crop((36, 0, 436, 630)), (i * 400, 0))
shade = Image.new("RGBA", (1200, 630), (0, 0, 0, 90))
og = Image.alpha_composite(og.convert("RGBA"), shade)
d = ImageDraw.Draw(og)
spaced(d, "СТИЛЬ", font(120, 12), 600, 290, 36, (255, 255, 255, 255))  # Thin
spaced(d, "ЖІНОЧИЙ ОДЯГ · ЧОЛОВІЧИЙ ОДЯГ CLIMBER B.C.", font(22, 0), 600, 400, 5, (255, 255, 255, 255))
og.convert("RGB").save(os.path.join(APP, "opengraph-image.jpg"), quality=86)
print("ok")
