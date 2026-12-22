export default {
  id: 'daruma-happy',
  eventId: 'new-year',
  name: '福だるまとおみくじ',
  styleLabel: 'ほっこり・かわいい',
  isLight: true,
  palette: {
    bg: 'radial-gradient(ellipse at 50% 24%, #fff8eb 0%, #f9e8cc 58%, #f1d3a8 100%)',
    bgSolid: '#f9e8cc',
    accent: '#b83227',
    cardBg: 'rgba(255, 251, 243, 0.94)',
    cardBorder: 'rgba(184, 50, 39, 0.36)',
    cardText: '#231e1c',
    subText: '#5e514a',
    btnBg: '#b83227',
    btnText: '#ffffff',
    ringColor: '#c98827',
  },
  particles: {
    ambient: 'petal',
    ambientColor: '#f29e9a',
    accentColor: '#e8b648',
    burstColors: ['#d94136', '#f2b84b', '#f29e9a', '#fff4d6'],
    count: 34,
  },
  prompts: {
    step1: 'だるまの目をタップ',
    step2: 'おみくじ箱をタップ',
    senderTagPrefix: '送り主：',
    introLead: 'さんから福だるまのカードが届きました',
    introGeneric: 'だるまをタップして目を入れ、今年の福をひらきましょう',
    revealTitle: '福たくさんの一年に！',
    revealFromPrefix: '笑顔をこめて、',
  },
  hotspots: [
    { x: 50, y: 36, w: 32, h: 20, label: 'だるまをタップして目を入れる' },
    { x: 50, y: 74, w: 28, h: 17, label: 'おみくじ箱をタップして引く' },
  ],
  stageTag: { x: 50, y: 84.2, maxW: 126, color: '#6b2019', showAtStage: 0 },
  css: `
    .dh-pupil { opacity: 0; transform-origin: 222px 218px; transform: scale(0.3); transition: opacity 0.55s ease, transform 0.6s cubic-bezier(0.22,1,0.36,1); }
    .dh-daruma { transform-origin: 200px 318px; transition: transform 0.6s cubic-bezier(0.22,1,0.36,1); }
    .dh-stick { transform: translateY(20px); opacity: 0.35; transition: transform 0.8s cubic-bezier(0.22,1,0.36,1), opacity 0.6s ease; }
    .dh-slip { transform: translateY(24px) scale(0.8); opacity: 0; transition: transform 0.75s cubic-bezier(0.22,1,0.36,1), opacity 0.6s ease; }
    .stage-1 .dh-pupil, .stage-2 .dh-pupil { opacity: 1; transform: scale(1); }
    .stage-1 .dh-daruma { transform: rotate(-4deg); }
    .stage-2 .dh-daruma { transform: rotate(3deg); }
    .stage-2 .dh-stick { transform: translateY(-28px); opacity: 1; }
    .stage-2 .dh-slip { transform: translateY(-18px) scale(1); opacity: 1; }
  `,
  svg: `<svg viewBox="0 0 400 620" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="福だるまとかわいいおみくじ箱のイラスト">
  <defs>
    <radialGradient id="dh-sun" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#f7c86a" stop-opacity="0.72"/><stop offset="100%" stop-color="#f7c86a" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="dh-red" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#d64234"/><stop offset="100%" stop-color="#9c2219"/>
    </linearGradient>
    <linearGradient id="dh-wood" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#c99352"/><stop offset="50%" stop-color="#e3b778"/><stop offset="100%" stop-color="#b47e42"/>
    </linearGradient>
  </defs>
  <rect width="400" height="620" fill="#fbf0da"/>
  <circle cx="200" cy="242" r="142" fill="url(#dh-sun)"/>
  <g fill="#e08982" opacity="0.65">
    <circle cx="64" cy="116" r="14"/><circle cx="336" cy="138" r="18"/><circle cx="322" cy="340" r="12"/><circle cx="78" cy="342" r="11"/>
  </g>
  <g class="dh-daruma">
    <ellipse cx="200" cy="328" rx="92" ry="18" fill="#c9a87a" opacity="0.45"/>
    <path d="M200 132 C264 132 296 190 294 252 C292 316 254 334 200 334 C146 334 108 316 106 252 C104 190 136 132 200 132 Z" fill="url(#dh-red)" stroke="#7a1b14" stroke-width="2.5"/>
    <ellipse cx="200" cy="212" rx="64" ry="44" fill="#fff4e0"/>
    <path d="M158 192 Q178 180 192 194" fill="none" stroke="#1e1b1b" stroke-width="6" stroke-linecap="round"/>
    <path d="M242 192 Q222 180 208 194" fill="none" stroke="#1e1b1b" stroke-width="6" stroke-linecap="round"/>
    <circle cx="178" cy="218" r="14" fill="#ffffff" stroke="#221e1c" stroke-width="2.5"/>
    <circle cx="178" cy="218" r="7.5" fill="#1b1817"/>
    <circle cx="222" cy="218" r="14" fill="#ffffff" stroke="#221e1c" stroke-width="2.5"/>
    <circle class="dh-pupil" cx="222" cy="218" r="7.5" fill="#1b1817"/>
    <path d="M168 242 Q196 232 200 242 Q204 232 232 242" fill="none" stroke="#231f1e" stroke-width="4" stroke-linecap="round"/>
    <path d="M154 276 Q200 302 246 276" fill="none" stroke="#f5cb69" stroke-width="5" stroke-linecap="round"/>
    <text x="200" y="314" text-anchor="middle" fill="#f7d67e" font-family="Hiragino Mincho ProN, Yu Mincho, Noto Serif JP, serif" font-size="30" font-weight="700">福</text>
  </g>
  <g>
    <rect class="dh-stick" x="193" y="376" width="14" height="72" rx="3" fill="#f2dcb3" stroke="#9e6d36" stroke-width="1.5"/>
    <g class="dh-slip">
      <rect x="252" y="352" width="52" height="74" rx="5" fill="#fffdf7" stroke="#c84b31" stroke-width="2.5"/>
      <text x="278" y="384" text-anchor="middle" fill="#b83227" font-family="Hiragino Mincho ProN, Yu Mincho, Noto Serif JP, serif" font-size="22" font-weight="700">大</text>
      <text x="278" y="410" text-anchor="middle" fill="#b83227" font-family="Hiragino Mincho ProN, Yu Mincho, Noto Serif JP, serif" font-size="22" font-weight="700">吉</text>
    </g>
    <polygon points="150,418 250,418 264,502 136,502" fill="url(#dh-wood)" stroke="#8c5c2d" stroke-width="2.5"/>
    <rect x="146" y="408" width="108" height="14" rx="4" fill="#9c2a21"/>
    <circle cx="200" cy="462" r="18" fill="#fff5df" stroke="#b83227" stroke-width="2"/>
    <text x="200" y="469" text-anchor="middle" fill="#b83227" font-family="Hiragino Mincho ProN, Yu Mincho, Noto Serif JP, serif" font-size="18" font-weight="700">運</text>
  </g>
  <rect class="kc-plate" x="122" y="508" width="156" height="28" rx="5" fill="#fffaf0" stroke="#c98827" stroke-width="1.5"/>
</svg>`,
};
