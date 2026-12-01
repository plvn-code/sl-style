"""СТИЛЬ — scripts/catalog.py + research/raw/*.jpg → src/data/catalog.json + public/images/{p,ed}/*.webp

Run: ~/Desktop/nudes/research/.venv/bin/python -I scripts/build.py
Existing WebPs are kept (raw photos can be deleted after a build). Delete a WebP to re-export it.
"""
import json
import os
import sys

from PIL import Image, ImageFilter, ImageOps

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, os.path.join(ROOT, "scripts"))
import catalog  # noqa: E402

RAW = os.path.join(ROOT, "research", "raw")
OUT_P = os.path.join(ROOT, "public", "images", "p")
OUT_ED = os.path.join(ROOT, "public", "images", "ed")
os.makedirs(OUT_P, exist_ok=True)
os.makedirs(OUT_ED, exist_ok=True)
FOCUS = getattr(catalog, "FOCUS", {})
PAD = getattr(catalog, "PAD", set())


def crop34(im, fx=0.5):
    w, h = im.size
    if w / h > 3 / 4:
        nw = round(h * 3 / 4)
        x = min(max(0, round(w * fx - nw / 2)), w - nw)
        return im.crop((x, 0, x + nw, h))
    nh = round(w * 4 / 3)
    y = max(0, round((h - nh) * 0.4))
    return im.crop((0, y, w, y + nh))


def pad34(im):
    """fit a tall frame (9:16) into 3:4: the sides are the frame's own blurred, stretched edges"""
    w, h = im.size
    # trim a little top/bottom first so the figure is not tiny
    trim = round(h * 0.06)
    im = im.crop((0, trim, w, h - trim))
    w, h = im.size
    cw = round(h * 3 / 4)
    if cw <= w:
        return crop34(im)
    edge = im.crop((0, 0, 6, h)).resize((1, 1)).getpixel((0, 0))
    edge2 = im.crop((w - 6, 0, w, h)).resize((1, 1)).getpixel((0, 0))
    flat = Image.new("RGB", (cw, h), tuple((a + b) // 2 for a, b in zip(edge, edge2)))
    x = (cw - w) // 2
    # soften the seams
    mask = Image.new("L", (cw, h), 0)
    ramp = 40
    for i in range(ramp):
        v = round(255 * i / ramp)
        for xx in (x + i, x + w - 1 - i):
            mask.paste(v, (xx, 0, xx + 1, h))
    mask.paste(255, (x + ramp, 0, x + w - ramp, h))
    blurred_bg = im.resize((cw, h), Image.BILINEAR).filter(ImageFilter.GaussianBlur(40))
    blurred_bg = Image.blend(blurred_bg, flat, 0.55)
    framed = blurred_bg.copy()
    framed.paste(im, (x, 0))
    return Image.composite(framed, blurred_bg, mask)


missing = []


def export(pid, out_dir, size, q):
    dst = os.path.join(out_dir, f"{pid}.webp")
    if os.path.exists(dst):
        return True
    src = os.path.join(RAW, f"{pid}.jpg")
    if not os.path.exists(src):
        missing.append(pid)
        return False
    im = ImageOps.exif_transpose(Image.open(src)).convert("RGB")
    im = pad34(im) if pid in PAD else crop34(im, FOCUS.get(pid, 0.5))
    if im.width > size[0]:
        im = im.resize(size, Image.LANCZOS)
    im.save(dst, "WEBP", quality=q, method=6)
    return True


products = []
for p in catalog.PRODUCTS:
    colors = []
    for name, hexv, photos in p["colors"]:
        ok = [x for x in photos if export(x, OUT_P, (960, 1280), 84)]
        colors.append({"name": name, "hex": hexv, "photos": ok})
    parts = [
        {"name": n, "price": pr, "old": old, "sizes": sz} for (n, pr, old, sz) in p.get("parts", [])
    ]
    products.append(
        {
            "slug": p["slug"],
            "dept": p["dept"],
            "cat": p["cat"],
            "brand": p.get("brand"),
            "name": p["name"],
            "price": p["price"],
            "old": p["old"],
            "parts": parts,
            "sizes": p["sizes"],
            "lead": p["lead"],
            "details": p["details"],
            "colors": colors,
            "photos": [x for c in colors for x in c["photos"]],
            "source": p["source"],
            "date": p["date"],
            "isNew": p.get("new", False),
        }
    )

for pid in catalog.ED:
    export(pid, OUT_ED, (1350, 1800), 84)

slugs = [p["slug"] for p in products]
assert len(slugs) == len(set(slugs)), "duplicate slug"
with open(os.path.join(ROOT, "src", "data", "catalog.json"), "w", encoding="utf-8") as f:
    json.dump({"products": products}, f, ensure_ascii=False, indent=1)

print(f"{len(products)} products, {sum(len(p['photos']) for p in products)} photos")
if missing:
    print("MISSING:", " ".join(sorted(set(missing))))
