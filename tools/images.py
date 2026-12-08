#!/usr/bin/env python3
"""Тарых изи: img/*.jpg сүрөттөрүнөн img/w/ ичине WebP нускаларын жасайт.

Ар бир сүрөттөн эки өлчөм: 480 px (кичине карточкалар, телефон) жана
1200 px (чоң экран). Сүрөт андан кичине болсо, өз өлчөмү сакталат.
Жаңы сүрөт кошкондон же алмаштыргандан кийин иштетиңиз:

    python3 tools/images.py

Pillow керек:  pip install pillow
"""
import glob
import os

from PIL import Image

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
SIZES = (480, 1200)
SKIP = {'og'}  # og.jpg: шилтеме превьюсу үчүн, JPEG бойдон калат

os.makedirs(os.path.join(ROOT, 'img', 'w'), exist_ok=True)
for path in sorted(glob.glob(os.path.join(ROOT, 'img', '*.jpg'))):
    name = os.path.splitext(os.path.basename(path))[0]
    if name in SKIP:
        continue
    im = Image.open(path).convert('RGB')
    for w in SIZES:
        ww = min(w, im.width)
        hh = round(im.height * ww / im.width)
        out = os.path.join(ROOT, 'img', 'w', f'{name}-{w}.webp')
        im.resize((ww, hh), Image.LANCZOS).save(out, 'WEBP', quality=78, method=6)
    print('ok', name)
