"""Builds the hero head-turn from the full frame sets: python3 scripts/make-turn.py  (needs Pillow)

Only the first part of the orbit is ever visible before the hero fades out, so the site ships
31 WebP frames (every 2nd frame, 001 to 061) instead of all 190. If you change the count, change
COUNT in src/components/SeqBackground.tsx too.
"""
from pathlib import Path
from PIL import Image

IMG = Path(__file__).resolve().parent.parent / 'public' / 'img'
for source, out, width in (('seq-hd', 'turn', 1600), ('seq-s', 'turn-s', 480)):
    dest = IMG / out
    dest.mkdir(exist_ok=True)
    for n, frame in enumerate(range(1, 62, 2), 1):
        im = Image.open(IMG / source / f'{frame:03d}.jpg').convert('RGB')
        im = im.resize((width, round(im.height * width / im.width)), Image.LANCZOS)
        im.save(dest / f'{n:03d}.webp', quality=74, method=6)
    files = list(dest.glob('*.webp'))
    print(out, len(files), 'frames', round(sum(f.stat().st_size for f in files) / 1e6, 2), 'MB')
