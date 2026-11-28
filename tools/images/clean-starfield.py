# Removes the maze-like AI artefact from the Deck starfield image and upscales it 2x.
# Usage: python3 tools/images/clean-starfield.py <in.png> <out.png>   (needs Pillow)
# Keeps the planet, moon, shooting star and stars; smooths the nebula and dust. Coordinates are for the Deck starfield.

import sys
from PIL import Image, ImageFilter, ImageChops, ImageDraw
im = Image.open(sys.argv[1]).convert('RGB')
w, h = im.size
bg = im.filter(ImageFilter.MedianFilter(7)).filter(ImageFilter.GaussianBlur(6))
L = im.convert('L'); Lbg = bg.convert('L')
diff = ImageChops.subtract(L, Lbg)
thr = Lbg.point(lambda v: int(28 + 0.6 * v))
raw = ImageChops.subtract(diff, thr).point(lambda v: 255 if v > 0 else 0)
stars = raw.filter(ImageFilter.MinFilter(3)).filter(ImageFilter.MaxFilter(7)).filter(ImageFilter.GaussianBlur(1.5))
cleaned = Image.composite(im, bg, stars)
# protect the planet (saturated red + rim), the moon and the shooting star
r, g, b = im.split()
red = Image.eval(ImageChops.subtract(r, g), lambda v: 255 if v > 60 else 0)
planet = red.filter(ImageFilter.MaxFilter(3)).filter(ImageFilter.GaussianBlur(2))
prot = Image.new('L', (w, h), 0); d = ImageDraw.Draw(prot)
mx, my, mr = int(0.043 * w), int(0.464 * h), int(0.06 * w)
d.ellipse((mx - mr, my - mr, mx + mr, my + mr), fill=255)
sx, sy = int(0.205 * w), int(0.30 * h)
d.ellipse((sx - int(0.07*w), sy - int(0.05*h), sx + int(0.07*w), sy + int(0.05*h)), fill=255)
for (px, py) in [(0.155, 0.694), (0.242, 0.737)]:
    cx, cy, rr = int(px * w), int(py * h), int(0.04 * w)
    d.ellipse((cx - rr, cy - rr, cx + rr, cy + rr), fill=255)
prot = prot.filter(ImageFilter.GaussianBlur(8))
protect = ImageChops.lighter(planet, prot)
fixed = Image.composite(im, cleaned, protect)
S = 2; W, H = w * S, h * S
out = fixed.resize((W, H), Image.LANCZOS)
out.save(sys.argv[2], optimize=True)
print(out.size)
