import json, os, sys
from PIL import Image, ImageDraw
R = 'research'
d = json.load(open(f'{R}/ig.json'))
names = sys.argv[2:] if len(sys.argv) > 2 else [f"{p['code']}_0" for p in d]
out = sys.argv[1]
W, H, C = 144, 192, 10
os.makedirs(f'{R}/sheets', exist_ok=True)
for k in range(0, len(names), 60):
    chunk = names[k:k+60]
    rows = (len(chunk) + C - 1) // C
    S = Image.new('RGB', (C*W, rows*(H+16)), 'white')
    dr = ImageDraw.Draw(S)
    for i, n in enumerate(chunk):
        f = f'{R}/raw/{n}.jpg'
        if not os.path.exists(f): continue
        im = Image.open(f).convert('RGB'); im.thumbnail((W, H))
        x, y = (i % C)*W, (i//C)*(H+16)
        S.paste(im, (x + (W-im.width)//2, y + (H-im.height)//2))
        dr.text((x+3, y+H+2), n, fill='black')
    S.save(f'{R}/sheets/{out}_{k//60}.jpg', quality=80)
print('ok')
