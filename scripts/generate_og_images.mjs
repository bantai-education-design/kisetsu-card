// 再現可能な純和文OGP画像生成スクリプト（1200x630 JPEG / 各65KB以下）
// 英語・アルファベットは一切含めず、純粋な和文タイポグラフィと軽量SVG背景で構成する。
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const OUT_DIR = path.join(ROOT, 'og');
fs.mkdirSync(OUT_DIR, { recursive: true });

const CARDS = [
  {
    file: 'studio.jpg',
    bg: 'radial-gradient(circle at 78% 28%, #274a73 0%, #102b43 58%, #091829 100%)',
    accent: '#f6d57a',
    eyebrow: '正月から大晦日まで',
    title: '季節の<br>デジタルカード',
    desc: '行事とデザインを選んで、<br>二回のタップでひらく便りを。',
    textColor: '#fbfaf6',
    subColor: '#d9e3f0',
    motif: `<svg viewBox="0 0 360 420" width="330" height="385" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <radialGradient id="s-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#f6d57a" stop-opacity="0.34"/>
          <stop offset="100%" stop-color="#f6d57a" stop-opacity="0"/>
        </radialGradient>
      </defs>
      <circle cx="180" cy="186" r="165" fill="url(#s-glow)"/>
      <circle cx="180" cy="186" r="118" fill="none" stroke="rgba(246,213,122,0.42)" stroke-width="2" stroke-dasharray="6 9"/>
      <polygon points="180,68 196,112 242,115 205,142 217,186 180,159 143,186 155,142 118,115 164,112" fill="#f6d57a"/>
      <rect x="84" y="218" width="192" height="130" rx="14" fill="#fbfaf6" stroke="#c89e4c" stroke-width="4"/>
      <path d="M84 222 L180 290 L276 222" fill="#f3e8d2" stroke="#c89e4c" stroke-width="3"/>
      <circle cx="180" cy="288" r="22" fill="#b83227" stroke="#f6d57a" stroke-width="3"/>
      <circle cx="180" cy="288" r="13" fill="none" stroke="#f6d57a" stroke-width="1.5"/>
    </svg>`,
  },
  {
    file: 'christmas.jpg',
    bg: 'radial-gradient(circle at 75% 24%, #1c6b6d 0%, #0d2b4e 52%, #061229 100%)',
    accent: '#ffe08a',
    eyebrow: '十二月の季節カード',
    title: 'クリスマス<br>カード',
    desc: 'ツリーの星と贈り物をタップして、<br>聖夜の灯りをひらいてみましょう。',
    textColor: '#f8fbff',
    subColor: '#d0e2f4',
    motif: `<svg viewBox="0 0 360 420" width="330" height="385" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <radialGradient id="c-moon" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#fff8d6" stop-opacity="0.95"/>
          <stop offset="60%" stop-color="#f7e3a1" stop-opacity="0.35"/>
          <stop offset="100%" stop-color="#f7e3a1" stop-opacity="0"/>
        </radialGradient>
      </defs>
      <circle cx="290" cy="76" r="58" fill="url(#c-moon)"/>
      <circle cx="290" cy="76" r="26" fill="#fff6cf"/>
      <circle cx="180" cy="68" r="46" fill="url(#c-moon)"/>
      <path d="M180 68 L244 176 L210 170 L264 256 L220 248 L286 338 Q180 356 74 338 L140 248 L96 256 L150 170 L116 176 Z" fill="#1b6f59" stroke="#7fe3c9" stroke-width="2" stroke-opacity="0.4"/>
      <path d="M138 176 Q180 198 222 176 M112 254 Q180 282 248 254" stroke="#f6d57a" stroke-width="3" fill="none" opacity="0.8"/>
      <circle cx="156" cy="198" r="7" fill="#ffe08a"/><circle cx="212" cy="206" r="7" fill="#ff847c"/>
      <circle cx="136" cy="284" r="8" fill="#7ce7cf"/><circle cx="188" cy="292" r="8" fill="#ffe08a"/>
      <circle cx="236" cy="282" r="7" fill="#ff847c"/>
      <polygon points="180,34 191,58 218,60 197,76 204,102 180,87 156,102 163,76 142,60 169,58" fill="#ffe38a"/>
      <rect x="128" y="330" width="104" height="58" rx="6" fill="#c9382e"/>
      <rect x="172" y="330" width="16" height="58" fill="#ffe38a"/>
      <rect x="122" y="320" width="116" height="16" rx="4" fill="#df4c41"/>
    </svg>`,
  },
  {
    file: 'new-years-eve.jpg',
    bg: 'radial-gradient(circle at 75% 30%, #2a3e60 0%, #15213a 56%, #0b1121 100%)',
    accent: '#ecc979',
    eyebrow: '年末のご挨拶',
    title: '大晦日・<br>年越しカード',
    desc: '一年の感謝を静かに結び、<br>あたたかな気持ちで新しい年へ。',
    textColor: '#faf6ee',
    subColor: '#d0d7e6',
    motif: `<svg viewBox="0 0 360 420" width="330" height="385" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <radialGradient id="n-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#ffeab0" stop-opacity="0.85"/>
          <stop offset="100%" stop-color="#e8a74c" stop-opacity="0"/>
        </radialGradient>
      </defs>
      <rect x="18" y="76" width="324" height="20" rx="5" fill="#463124"/>
      <rect x="40" y="96" width="18" height="292" fill="#332319"/>
      <rect x="302" y="96" width="18" height="292" fill="#332319"/>
      <circle cx="96" cy="144" r="56" fill="url(#n-glow)"/>
      <line x1="96" y1="96" x2="96" y2="118" stroke="#c89e4c" stroke-width="3"/>
      <ellipse cx="96" cy="144" rx="22" ry="25" fill="#f2b65a" stroke="#9e5a22" stroke-width="2"/>
      <circle cx="196" cy="242" r="126" fill="none" stroke="rgba(236,201,121,0.34)" stroke-width="2.5"/>
      <circle cx="196" cy="242" r="96" fill="none" stroke="rgba(236,201,121,0.5)" stroke-width="1.8"/>
      <rect x="184" y="96" width="24" height="28" rx="4" fill="#465354"/>
      <path d="M160 130 Q196 112 232 130 L256 266 L270 342 Q196 364 122 342 L136 266 Z" fill="#445253" stroke="#ecc979" stroke-width="3"/>
      <path d="M138 258 Q196 274 254 258 M128 312 Q196 328 264 312" fill="none" stroke="#c8b074" stroke-width="3"/>
      <circle cx="196" cy="284" r="18" fill="none" stroke="#ecc979" stroke-width="3"/>
      <circle cx="196" cy="284" r="6" fill="#ecc979"/>
      <rect x="266" y="274" width="76" height="16" rx="8" fill="#7a4e32"/>
      <rect x="262" y="273" width="11" height="18" rx="4" fill="#c79e54"/>
    </svg>`,
  },
  {
    file: 'new-year.jpg',
    bg: 'linear-gradient(155deg, #1b365d 0%, #7d4c5d 48%, #d97853 84%, #f4c686 100%)',
    accent: '#ffe38e',
    eyebrow: '一月の季節カード',
    title: 'お正月カード',
    desc: '朝霧の向こうに初日の出が昇る、<br>晴れやかな新年のご挨拶です。',
    textColor: '#fffaf2',
    subColor: '#f7e9d7',
    motif: `<svg viewBox="0 0 360 420" width="330" height="385" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <radialGradient id="y-sun" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#fff5c8" stop-opacity="0.92"/>
          <stop offset="45%" stop-color="#ffaa55" stop-opacity="0.45"/>
          <stop offset="100%" stop-color="#ff8c42" stop-opacity="0"/>
        </radialGradient>
        <radialGradient id="y-orb" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#fff3be"/><stop offset="55%" stop-color="#ff8842"/><stop offset="100%" stop-color="#df4228"/>
        </radialGradient>
      </defs>
      <circle cx="180" cy="182" r="145" fill="url(#y-sun)"/>
      <circle cx="180" cy="182" r="64" fill="url(#y-orb)"/>
      <path d="M12 356 Q104 294 146 226 L214 226 Q256 294 348 356 Z" fill="#233d63"/>
      <path d="M146 226 L214 226 L234 262 L208 254 L194 272 L180 256 L166 272 L152 254 L126 262 Z" fill="#fff8ee"/>
      <path d="M4 364 C4 340 42 326 70 342 C94 322 136 326 154 348 L154 364 Z" fill="#fff3dd" opacity="0.92"/>
      <path d="M206 364 C206 342 238 326 266 340 C290 322 332 326 356 346 L356 364 Z" fill="#fff3dd" opacity="0.92"/>
    </svg>`,
  },
  {
    file: 'setsubun.jpg',
    bg: 'radial-gradient(circle at 75% 28%, #6d3124 0%, #3a1915 56%, #1f0f0f 100%)',
    accent: '#f4cf78',
    eyebrow: '二月の季節カード',
    title: '節分カード',
    desc: '木の升と福の扇をタップして、<br>たくさんの福と笑顔を。',
    textColor: '#fcf6ea',
    subColor: '#ebd7c8',
    motif: `<svg viewBox="0 0 360 420" width="330" height="385" xmlns="http://www.w3.org/2000/svg">
      <circle cx="180" cy="210" r="142" fill="rgba(244,207,120,0.14)"/>
      <g fill="#f2d394" stroke="#8a5f28" stroke-width="2">
        <circle cx="128" cy="126" r="11"/><circle cx="164" cy="96" r="11"/><circle cx="204" cy="102" r="12"/><circle cx="236" cy="134" r="11"/>
      </g>
      <rect x="92" y="156" width="176" height="146" rx="8" fill="#dfb678" stroke="#7c5222" stroke-width="4"/>
      <rect x="136" y="186" width="88" height="86" rx="6" fill="#a63128" stroke="#f4cf78" stroke-width="3"/>
      <text x="180" y="247" text-anchor="middle" fill="#fff5da" font-family="Noto Serif CJK JP, serif" font-size="50" font-weight="700">福</text>
    </svg>`,
  },
  {
    file: 'hinamatsuri.jpg',
    bg: 'radial-gradient(circle at 75% 26%, #944462 0%, #5c253b 56%, #331320 100%)',
    accent: '#ffe0a3',
    eyebrow: '三月の季節カード',
    title: 'ひな祭り<br>カード',
    desc: 'ぼんぼりに灯りをともして、<br>あたたかな桃の節句を。',
    textColor: '#fff7fa',
    subColor: '#f2d9e2',
    motif: `<svg viewBox="0 0 360 420" width="330" height="385" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <radialGradient id="hm-og-g" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#fff0b0" stop-opacity="0.9"/><stop offset="100%" stop-color="#f7b768" stop-opacity="0"/>
        </radialGradient>
      </defs>
      <circle cx="96" cy="140" r="68" fill="url(#hm-og-g)"/>
      <circle cx="264" cy="140" r="68" fill="url(#hm-og-g)"/>
      <circle cx="96" cy="140" r="30" fill="#fff6e0" stroke="#e0a65c" stroke-width="3"/>
      <circle cx="264" cy="140" r="30" fill="#fff6e0" stroke="#e0a65c" stroke-width="3"/>
      <polygon points="180,268 292,308 180,348 68,308" fill="#8dc792"/>
      <polygon points="180,234 278,268 180,302 82,268" fill="#fffdf8"/>
      <polygon points="180,198 264,230 180,262 96,230" fill="#f7a8c2"/>
    </svg>`,
  },
  {
    file: 'graduation.jpg',
    bg: 'radial-gradient(circle at 76% 24%, #2c5585 0%, #142c4d 56%, #091629 100%)',
    accent: '#f5d27a',
    eyebrow: '三月の門出カード',
    title: '卒業・修了<br>カード',
    desc: '桜を咲かせて証書筒をひらく、<br>門出を祝うお祝いの便り。',
    textColor: '#fffaf8',
    subColor: '#d9e3f0',
    motif: `<svg viewBox="0 0 360 420" width="330" height="385" xmlns="http://www.w3.org/2000/svg">
      <g transform="translate(132,126)">
        <circle cx="0" cy="-24" r="16" fill="#f8bfd2"/><circle cx="23" cy="-7" r="16" fill="#f8bfd2"/>
        <circle cx="14" cy="19" r="16" fill="#f8bfd2"/><circle cx="-14" cy="19" r="16" fill="#f8bfd2"/>
        <circle cx="-23" cy="-7" r="16" fill="#f8bfd2"/><circle cx="0" cy="0" r="8" fill="#f5d27a"/>
      </g>
      <g transform="translate(238,108) scale(0.76)">
        <circle cx="0" cy="-24" r="16" fill="#fde0ea"/><circle cx="23" cy="-7" r="16" fill="#fde0ea"/>
        <circle cx="14" cy="19" r="16" fill="#fde0ea"/><circle cx="-14" cy="19" r="16" fill="#fde0ea"/>
        <circle cx="-23" cy="-7" r="16" fill="#fde0ea"/><circle cx="0" cy="0" r="8" fill="#f5d27a"/>
      </g>
      <g transform="translate(216,178) scale(0.58)">
        <circle cx="0" cy="-24" r="16" fill="#f5a6bf"/><circle cx="23" cy="-7" r="16" fill="#f5a6bf"/>
        <circle cx="14" cy="19" r="16" fill="#f5a6bf"/><circle cx="-14" cy="19" r="16" fill="#f5a6bf"/>
        <circle cx="-23" cy="-7" r="16" fill="#f5a6bf"/><circle cx="0" cy="0" r="8" fill="#f5d27a"/>
      </g>
      <g fill="#f7b4ca" opacity="0.88">
        <ellipse cx="82" cy="198" rx="9" ry="4.5" transform="rotate(-26 82 198)"/>
        <ellipse cx="292" cy="186" rx="9" ry="4.5" transform="rotate(24 292 186)"/>
        <ellipse cx="162" cy="212" rx="7" ry="3.5" transform="rotate(18 162 212)"/>
      </g>
      <rect x="64" y="256" width="232" height="52" rx="26" fill="#182e4d" stroke="#f0cc75" stroke-width="4"/>
      <ellipse cx="274" cy="282" rx="18" ry="26" fill="#294872" stroke="#f0cc75" stroke-width="3"/>
      <rect x="158" y="252" width="44" height="60" fill="#c9465a"/>
      <rect x="175" y="252" width="10" height="60" fill="#f5d27a"/>
    </svg>`,
  },
  {
    file: 'entrance.jpg',
    bg: 'radial-gradient(circle at 76% 24%, #2e7bb8 0%, #1d4c7a 56%, #112d4a 100%)',
    accent: '#ffe38e',
    eyebrow: '四月の門出カード',
    title: '入学・新生活<br>カード',
    desc: '新しい春の一歩を祝う、<br>明るい応援の便りを。',
    textColor: '#fffdf9',
    subColor: '#d9ecfc',
    motif: `<svg viewBox="0 0 360 420" width="330" height="385" xmlns="http://www.w3.org/2000/svg">
      <g transform="translate(86,104) scale(0.72)">
        <circle cx="0" cy="-24" r="16" fill="#fbd2df"/><circle cx="23" cy="-7" r="16" fill="#fbd2df"/>
        <circle cx="14" cy="19" r="16" fill="#fbd2df"/><circle cx="-14" cy="19" r="16" fill="#fbd2df"/>
        <circle cx="-23" cy="-7" r="16" fill="#fbd2df"/><circle cx="0" cy="0" r="8" fill="#ffe38e"/>
      </g>
      <g transform="translate(278,94) scale(0.84)">
        <circle cx="0" cy="-24" r="16" fill="#f8bfd2"/><circle cx="23" cy="-7" r="16" fill="#f8bfd2"/>
        <circle cx="14" cy="19" r="16" fill="#f8bfd2"/><circle cx="-14" cy="19" r="16" fill="#f8bfd2"/>
        <circle cx="-23" cy="-7" r="16" fill="#f8bfd2"/><circle cx="0" cy="0" r="8" fill="#ffe38e"/>
      </g>
      <g fill="#f7c4d6" opacity="0.88">
        <ellipse cx="64" cy="216" rx="9" ry="4.5" transform="rotate(-24 64 216)"/>
        <ellipse cx="304" cy="238" rx="9" ry="4.5" transform="rotate(28 304 238)"/>
        <ellipse cx="294" cy="166" rx="7" ry="3.5" transform="rotate(-14 294 166)"/>
      </g>
      <rect x="104" y="168" width="152" height="148" rx="24" fill="#d9453c" stroke="#fff3e0" stroke-width="4"/>
      <rect x="118" y="168" width="124" height="118" rx="18" fill="#e8584e"/>
      <line x1="138" y1="170" x2="138" y2="280" stroke="#f7b29c" stroke-width="2.5" stroke-dasharray="6 5" opacity="0.65"/>
      <line x1="222" y1="170" x2="222" y2="280" stroke="#f7b29c" stroke-width="2.5" stroke-dasharray="6 5" opacity="0.65"/>
      <rect x="162" y="264" width="36" height="34" rx="8" fill="#f5d27a"/>
      <circle cx="180" cy="281" r="6" fill="#c99528"/>
      <path d="M138 168 C138 134 222 134 222 168" fill="none" stroke="#a62c24" stroke-width="10" stroke-linecap="round"/>
    </svg>`,
  },
];

const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'kc-og-'));

function buildHtml(card) {
  return `<!doctype html>
<html lang="ja">
<head>
<meta charset="utf-8">
<style>
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body {
    width: 1200px;
    height: 630px;
    overflow: hidden;
    background: ${card.bg};
    color: ${card.textColor};
    font-family: "Noto Serif CJK JP", "Noto Sans CJK JP", serif;
    display: grid;
    grid-template-columns: 1.2fr 0.8fr;
    align-items: center;
    padding: 58px 72px;
    position: relative;
  }
  .frame {
    position: fixed;
    inset: 22px;
    border: 2px solid rgba(255, 232, 168, 0.34);
    border-radius: 18px;
    pointer-events: none;
  }
  .eyebrow {
    font-family: "Noto Sans CJK JP", sans-serif;
    font-size: 22px;
    font-weight: 700;
    letter-spacing: 0.16em;
    color: ${card.accent};
    margin-bottom: 18px;
  }
  h1 {
    font-size: 56px;
    line-height: 1.28;
    letter-spacing: 0.04em;
    margin-bottom: 24px;
    text-shadow: 0 4px 18px rgba(0,0,0,0.28);
  }
  p {
    font-family: "Noto Sans CJK JP", sans-serif;
    font-size: 25px;
    line-height: 1.6;
    color: ${card.subColor};
  }
  .brand {
    margin-top: 38px;
    font-family: "Noto Sans CJK JP", sans-serif;
    font-size: 20px;
    font-weight: 700;
    color: ${card.accent};
    display: flex;
    align-items: center;
    gap: 12px;
  }
  .mark {
    display: inline-grid;
    place-items: center;
    width: 38px;
    height: 38px;
    border-radius: 9px;
    border: 2px solid ${card.accent};
    font-family: "Noto Serif CJK JP", serif;
    font-size: 22px;
  }
  .art {
    display: grid;
    place-items: center;
  }
</style>
</head>
<body>
  <div class="frame"></div>
  <div>
    <div class="eyebrow">${card.eyebrow}</div>
    <h1>${card.title}</h1>
    <p>${card.desc}</p>
    <div class="brand"><span class="mark">季</span><span>バンタイ教育デザイン</span></div>
  </div>
  <div class="art">${card.motif}</div>
</body>
</html>`;
}

try {
  for (const card of CARDS) {
    const htmlPath = path.join(tmpDir, `${card.file}.html`);
    const pngPath = path.join(tmpDir, `${card.file}.png`);
    const jpgPath = path.join(OUT_DIR, card.file);
    fs.writeFileSync(htmlPath, buildHtml(card), 'utf8');
    execFileSync(
      '/usr/bin/google-chrome',
      [
        '--headless=new',
        '--no-sandbox',
        '--disable-gpu',
        '--hide-scrollbars',
        '--window-size=1200,630',
        `--screenshot=${pngPath}`,
        `file://${htmlPath}`,
      ],
      { stdio: 'pipe' }
    );
    execFileSync(
      'python3',
      [
        '-c',
        `
from PIL import Image
import sys, os
img = Image.open(sys.argv[1]).convert('RGB')
if img.size != (1200, 630):
    img = img.resize((1200, 630), Image.Resampling.LANCZOS)
out = sys.argv[2]
for q in (84, 78, 72, 66, 60, 52):
    img.save(out, 'JPEG', quality=q, optimize=True, progressive=True)
    if os.path.getsize(out) <= 65 * 1024:
        break
print(out, img.size, os.path.getsize(out), 'bytes', 'q=' + str(q))
`,
        pngPath,
        jpgPath,
      ],
      { stdio: 'inherit' }
    );
  }
} finally {
  fs.rmSync(tmpDir, { recursive: true, force: true });
}
