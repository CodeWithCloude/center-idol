"""Raw Gemini PNG -> web JPEG in assets/img. Only resizes and converts; never edits picture content.
usage: python tools/art/pack.py [sheet]   (sheet = also write contact sheets to assets/raw/_sheet-N.jpg for checking)"""
import sys, glob, os
from PIL import Image
root = os.path.join(os.path.dirname(__file__), '..', '..')
raw, out = os.path.join(root, 'assets', 'raw'), os.path.join(root, 'assets', 'img')
os.makedirs(out, exist_ok=True)
PORTRAITS = {'me', 'queen', 'ace', 'friend', 'reporter', 'junior'}
files = sorted(f for f in glob.glob(os.path.join(raw, '*.png')))
thumbs = []
for f in files:
    name = os.path.splitext(os.path.basename(f))[0]
    im = Image.open(f).convert('RGB')
    w = 384 if name in PORTRAITS or name.startswith('npc-') else 1280
    if im.width > w:
        im = im.resize((w, round(im.height * w / im.width)), Image.LANCZOS)
    im.save(os.path.join(out, name + '.jpg'), quality=82, optimize=True, progressive=True)
    t = im.copy(); t.thumbnail((400, 400)); thumbs.append((name, t))
print(len(files), 'images ->', out)
if 'sheet' in sys.argv:
    for n in range(0, len(thumbs), 9):
        sheet = Image.new('RGB', (1200, 3 * 235), 'black')
        for i, (name, t) in enumerate(thumbs[n:n + 9]):
            sheet.paste(t, ((i % 3) * 400, (i // 3) * 235))
        p = os.path.join(raw, '_sheet-%d.jpg' % (n // 9 + 1)); sheet.save(p, quality=75)
        print(p, [x[0] for x in thumbs[n:n + 9]])
