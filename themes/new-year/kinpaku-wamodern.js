export default {
  id: 'kinpaku-wamodern',
  eventId: 'new-year',
  name: '紺金・和モダン賀正',
  styleLabel: '和モダン・上質',
  palette: {
    bg: 'radial-gradient(ellipse at 50% 24%, #183659 0%, #0e2139 58%, #081426 100%)',
    bgSolid: '#081426',
    accent: '#e8c470',
    cardBg: 'rgba(10, 22, 40, 0.92)',
    cardBorder: 'rgba(232, 196, 112, 0.48)',
    cardText: '#fcf8ee',
    subText: '#d4dbe6',
    btnBg: '#a67b2f',
    btnText: '#ffffff',
    ringColor: '#e8c470',
  },
  particles: {
    ambient: 'gold',
    ambientColor: '#e8c470',
    accentColor: '#fff2c2',
    burstColors: ['#e8c470', '#fff0b8', '#d9534f', '#f7f1e1'],
    count: 34,
  },
  prompts: {
    step1: '金の扇をタップ',
    step2: '梅の紋をタップ',
    senderTagPrefix: '送り主：',
    introLead: 'さんから新年のご挨拶が届きました',
    introGeneric: '金の扇をひらき、新年の梅の紋に光を灯しましょう',
    revealTitle: '謹賀新年',
    revealFromPrefix: '心をこめて、',
  },
  hotspots: [
    { x: 50, y: 39, w: 40, h: 20, label: '金の扇をタップして開く' },
    { x: 50, y: 69, w: 28, h: 17, label: '梅の紋をタップして祝う' },
  ],
  stageTag: { x: 50, y: 82.4, maxW: 132, color: '#102b43', showAtStage: 0 },
  css: `
    .kw-fan-l { transform-origin: 200px 306px; transform: rotate(22deg); transition: transform 0.85s cubic-bezier(0.22,1,0.36,1); }
    .kw-fan-r { transform-origin: 200px 306px; transform: rotate(-22deg); transition: transform 0.85s cubic-bezier(0.22,1,0.36,1); }
    .kw-ume { transform-origin: 0 0; transform: scale(0.84); opacity: 0.72; transition: transform 0.75s cubic-bezier(0.22,1,0.36,1), opacity 0.6s ease; }
    .kw-ring { opacity: 0.28; transition: opacity 0.8s ease; }
    .stage-1 .kw-fan-l, .stage-2 .kw-fan-l { transform: rotate(2deg); }
    .stage-1 .kw-fan-r, .stage-2 .kw-fan-r { transform: rotate(-2deg); }
    .stage-1 .kw-ring, .stage-2 .kw-ring { opacity: 0.92; }
    .stage-2 .kw-ume { transform: scale(1.14); opacity: 1; }
  `,
  svg: `<svg viewBox="0 0 400 620" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="紺と金の扇と梅の紋の新年カード">
  <defs>
    <linearGradient id="kw-bg" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#0d2038"/><stop offset="100%" stop-color="#193556"/>
    </linearGradient>
    <linearGradient id="kw-gold" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#f7e2a0"/><stop offset="50%" stop-color="#cfa24a"/><stop offset="100%" stop-color="#9e7428"/>
    </linearGradient>
  </defs>
  <rect width="400" height="620" fill="url(#kw-bg)"/>
  <g fill="none" stroke="#c8a256" stroke-width="1" opacity="0.22">
    <circle cx="80" cy="110" r="46"/><circle cx="126" cy="110" r="46"/><circle cx="320" cy="110" r="46"/><circle cx="274" cy="110" r="46"/>
    <circle cx="80" cy="520" r="52"/><circle cx="320" cy="520" r="52"/>
  </g>
  <rect x="24" y="28" width="352" height="564" rx="10" fill="none" stroke="url(#kw-gold)" stroke-width="2.5"/>
  <rect x="33" y="37" width="334" height="546" rx="7" fill="none" stroke="#e8c470" stroke-width="1" opacity="0.55"/>
  <text x="200" y="122" text-anchor="middle" fill="#f2d68a" font-family="Hiragino Mincho ProN, Yu Mincho, Noto Serif JP, serif" font-size="38" font-weight="700" letter-spacing="14">賀正</text>
  <circle class="kw-ring" cx="200" cy="280" r="118" fill="none" stroke="url(#kw-gold)" stroke-width="2" stroke-dasharray="5 8"/>
  <g>
    <path d="M200 306 L160 166 A146 146 0 0 1 240 166 Z" fill="url(#kw-gold)" opacity="0.92"/>
    <path class="kw-fan-l" d="M200 306 L82 216 A146 146 0 0 1 200 160 Z" fill="url(#kw-gold)" stroke="#6c4d19" stroke-width="1.5"/>
    <path class="kw-fan-r" d="M200 306 L200 160 A146 146 0 0 1 318 216 Z" fill="url(#kw-gold)" stroke="#6c4d19" stroke-width="1.5"/>
    <circle cx="200" cy="306" r="10" fill="#8f2924" stroke="#f7e2a0" stroke-width="2.5"/>
  </g>
  <g transform="translate(200,426)">
    <g class="kw-ume">
      <circle cx="0" cy="-26" r="19" fill="#d94e45" stroke="#f6d57a" stroke-width="1.8"/>
      <circle cx="25" cy="-8" r="19" fill="#d94e45" stroke="#f6d57a" stroke-width="1.8"/>
      <circle cx="15" cy="21" r="19" fill="#d94e45" stroke="#f6d57a" stroke-width="1.8"/>
      <circle cx="-15" cy="21" r="19" fill="#d94e45" stroke="#f6d57a" stroke-width="1.8"/>
      <circle cx="-25" cy="-8" r="19" fill="#d94e45" stroke="#f6d57a" stroke-width="1.8"/>
      <circle cx="0" cy="0" r="10" fill="#f7e2a0"/>
    </g>
  </g>
  <rect class="kc-plate" x="118" y="496" width="164" height="30" rx="5" fill="#f8f2e4" stroke="#cfa24a" stroke-width="1.5"/>
</svg>`,
};
