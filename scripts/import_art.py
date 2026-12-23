#!/usr/bin/env python3
"""art_src/ の画像を軽量な WebP にして art/ へ置き、core/art.js を更新する。

ファイル名: 行事ID_デザインID.png（例 christmas_aurora-night.png）
主役の切り抜き（背景透過）: 行事ID_flyer.png
"""
import pathlib
import re
from PIL import Image

ROOT = pathlib.Path(__file__).resolve().parent.parent
LIMIT = 200 * 1024

for src in sorted((ROOT / 'art_src').glob('*.*')):
    event, _, name = src.stem.partition('_')
    ok = name == 'flyer' and (ROOT / 'themes' / event).is_dir()
    ok = ok or (ROOT / 'themes' / event / f'{name}.js').is_file()
    if not ok or src.suffix.lower() not in ('.png', '.jpg', '.jpeg', '.webp'):
        print('読み飛ばし（名前か形式が違います）:', src.name)
        continue
    img = Image.open(src).convert('RGBA' if name == 'flyer' else 'RGB')
    img.thumbnail((600, 600) if name == 'flyer' else (800, 1240) if img.width / img.height <= 800 / 1240 else (1600, 1240))
    if name != 'flyer' and img.width > 800:
        left = (img.width - 800) // 2
        img = img.crop((left, 0, left + 800, img.height))
    out = ROOT / 'art' / event / f'{name}.webp'
    out.parent.mkdir(parents=True, exist_ok=True)
    for quality in (82, 74, 66, 58, 50, 40):
        img.save(out, 'WEBP', quality=quality, method=6)
        if out.stat().st_size <= LIMIT:
            break
    print(out.relative_to(ROOT), out.stat().st_size, 'bytes')

found = {}
# 一覧にはデザインの本体だけを載せる（追加の絵はテーマの artExtras が指定する）
for f in sorted((ROOT / 'art').glob('*/*.webp')):
    if f.stem != 'flyer' and not (ROOT / 'themes' / f.parent.name / f'{f.stem}.js').is_file():
        continue
    found.setdefault(f.parent.name, []).append(f.stem)
body = ''.join(f"  '{e}': '{' '.join(n)}',\n" for e, n in found.items())
js = ROOT / 'core' / 'art.js'
js.write_text(re.sub(r'export const ART = \{.*\};', lambda _: 'export const ART = {' + ('\n' + body if body else '') + '};', js.read_text('utf-8'), flags=re.S), 'utf-8')
