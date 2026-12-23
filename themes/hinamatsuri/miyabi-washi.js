export default {
  id: 'miyabi-washi',
  eventId: 'hinamatsuri',
  name: '雅和紙',
  styleLabel: '和モダン・上質',
  isLight: true,
  palette: {
    bg: 'radial-gradient(ellipse at 50% 24%, #fff6f8 0%, #f6e1e8 58%, #ebd0da 100%)',
    bgSolid: '#f6e1e8',
    accent: '#a83d62',
    cardBg: 'rgba(255, 250, 252, 0.94)',
    cardBorder: 'rgba(192, 91, 123, 0.36)',
    cardText: '#2c1e26',
    subText: '#66505b',
    btnBg: '#b8476e',
    btnText: '#ffffff',
    ringColor: '#c98a38',
  },
  particles: {
    ambient: 'petal',
    ambientColor: '#f5b0c6',
    accentColor: '#f0cc75',
    burstColors: ['#f299b6', '#ffe6a3', '#a7d6a5', '#fff5f8'],
    count: 34,
  },
  prompts: {
    step1: 'ぼんぼりをタップ',
    step2: '菱餅をタップ',
    senderTagPrefix: '送り主：',
    introLead: 'さんからひな祭りのカードが届きました',
    introGeneric: 'ぼんぼりに灯りをともして、桃の節句を祝いましょう',
    revealTitle: '健やかで実りある春に',
    revealFromPrefix: '願いをこめて、',
  },
  hotspots: [
    { x: 50, y: 29, w: 62, h: 16, label: 'ぼんぼりをタップして灯りをともす' },
    { x: 50, y: 66, w: 38, h: 19, label: '菱餅をタップして桃の花を咲かせる' },
  ],
  stageTag: { x: 50, y: 83.5, maxW: 132, color: '#6b2a41', showAtStage: 0 },
  css: `
    .hm-glow { opacity: 0.15; transition: opacity 0.8s ease; }
    .hm-mochi { transform-origin: 0 0; transition: transform 0.7s cubic-bezier(0.22,1,0.36,1); }
    .hm-blossom { opacity: 0.35; transform-origin: 0 0; transform: scale(0.76); transition: opacity 0.8s ease, transform 0.85s ease; }
    .stage-1 .hm-glow, .stage-2 .hm-glow { opacity: 0.92; }
    .stage-1 .hm-blossom, .stage-2 .hm-blossom { opacity: 0.95; transform: scale(1.06); }
    .stage-2 .hm-mochi { transform: translateY(-10px) scale(1.08); }
  `,
  svg: `<svg viewBox="0 0 400 620" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="雅な和紙にぼんぼりと菱餅と桃の花のひな祭りカード">
  <defs>
    <radialGradient id="hm-lglow" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#fff0a8" stop-opacity="0.95"/><stop offset="100%" stop-color="#f7b768" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <rect width="400" height="620" fill="#fbf0f4"/>
  <rect x="24" y="28" width="352" height="564" rx="10" fill="none" stroke="#cf9db0" stroke-width="2"/>
  <g fill="#f5c6d6" opacity="0.32">
    <path d="M24 38 L200 38 L200 120 Q112 140 24 120 Z"/>
    <path d="M200 38 L376 38 L376 120 Q288 100 200 120 Z" fill="#f7dfa4"/>
  </g>
  <g transform="translate(200,192)">
    <g class="hm-blossom" fill="#eb82a4">
      <circle cx="0" cy="-56" r="14"/><circle cx="-54" cy="-16" r="12"/><circle cx="54" cy="-16" r="12"/>
      <circle cx="0" cy="-56" r="5" fill="#f7d67e"/>
    </g>
  </g>
  <g class="hm-glow">
    <circle cx="112" cy="180" r="66" fill="url(#hm-lglow)"/>
    <circle cx="288" cy="180" r="66" fill="url(#hm-lglow)"/>
  </g>
  <g>
    <rect x="108" y="210" width="8" height="82" fill="#3a2a2d"/>
    <rect x="92" y="286" width="40" height="10" rx="3" fill="#3a2a2d"/>
    <polygon points="88,154 136,154 128,210 96,210" fill="#fff6e0" stroke="#c8904a" stroke-width="2"/>
    <rect x="284" y="210" width="8" height="82" fill="#3a2a2d"/>
    <rect x="268" y="286" width="40" height="10" rx="3" fill="#3a2a2d"/>
    <polygon points="264,154 312,154 304,210 272,210" fill="#fff6e0" stroke="#c8904a" stroke-width="2"/>
  </g>
  <g transform="translate(200,410)">
    <g class="hm-mochi">
      <polygon points="0,6 92,38 0,70 -92,38" fill="#8dc792" stroke="#5c9661" stroke-width="1.5"/>
      <polygon points="0,-24 82,6 0,36 -82,6" fill="#fffdf8" stroke="#d4c7bd" stroke-width="1.5"/>
      <polygon points="0,-54 72,-26 0,2 -72,-26" fill="#f5a6bf" stroke="#c96b8b" stroke-width="1.5"/>
    </g>
  </g>
  <rect class="kc-plate" x="120" y="504" width="160" height="28" rx="5" fill="#fffdf9" stroke="#cf95a8" stroke-width="1.5"/>
</svg>`,
};
