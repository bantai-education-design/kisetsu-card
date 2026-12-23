export default {
  id: 'wamodern-iwai',
  eventId: 'entrance',
  name: '和モダン祝い',
  styleLabel: '和モダン・上質',
  isLight: true,
  palette: {
    bg: 'radial-gradient(ellipse at 50% 24%, #fffaf2 0%, #f5ead9 58%, #e8d6be 100%)',
    bgSolid: '#f5ead9',
    accent: '#a63434',
    cardBg: 'rgba(255, 252, 246, 0.94)',
    cardBorder: 'rgba(181, 146, 74, 0.48)',
    cardText: '#1c2b3d',
    subText: '#55606e',
    btnBg: '#b83c3c',
    btnText: '#ffffff',
    ringColor: '#c99642',
  },
  particles: {
    ambient: 'gold',
    ambientColor: '#cfa552',
    accentColor: '#f29eb6',
    burstColors: ['#c99a44', '#f29eb6', '#b83c3c', '#fff6e0'],
    count: 32,
  },
  prompts: {
    step1: '紅白の水引をタップ',
    step2: '祝いの包みをタップ',
    senderTagPrefix: '送り主：',
    introLead: 'さんから新生活のお祝いが届きました',
    introGeneric: '水引と包みをタップして、晴れやかな門出を祝いましょう',
    revealTitle: 'ご入学・進級おめでとう',
    revealFromPrefix: '心より祝して、',
  },
  hotspots: [
    { x: 50, y: 31, w: 36, h: 17, label: '紅白の水引をタップする' },
    { x: 50, y: 66, w: 38, h: 19, label: '祝いの包みをタップする' },
  ],
  stageTag: { x: 50, y: 83.5, maxW: 132, color: '#4d261d', showAtStage: 0 },
  css: `
    .ewi-knot { transform-origin: 0 0; transition: transform 0.75s cubic-bezier(0.22,1,0.36,1); }
    .ewi-pack { transform-origin: 0 0; transition: transform 0.7s cubic-bezier(0.22,1,0.36,1); }
    .ewi-ring { opacity: 0.28; transition: opacity 0.8s ease; }
    .stage-1 .ewi-knot, .stage-2 .ewi-knot { transform: scale(1.1); }
    .stage-1 .ewi-ring, .stage-2 .ewi-ring { opacity: 0.9; }
    .stage-2 .ewi-pack { transform: translateY(-8px) scale(1.06); }
  `,
  svg: `<svg viewBox="0 0 400 620" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="和紙と紅白金の水引と祝いの包みの入学祝いカード">
  <rect width="400" height="620" fill="#fbf3e6"/>
  <rect x="26" y="32" width="348" height="556" rx="10" fill="none" stroke="#c9a864" stroke-width="2.5"/>
  <circle class="ewi-ring" cx="200" cy="192" r="102" fill="none" stroke="#d4aa54" stroke-width="2" stroke-dasharray="6 8"/>
  <g transform="translate(200,192)">
    <g class="ewi-knot">
      <path d="M-98 0 C-56 -56 -12 -14 0 0 C12 -14 56 -56 98 0" fill="none" stroke="#b83c3c" stroke-width="9" stroke-linecap="round"/>
      <path d="M-86 16 C-46 -32 -12 -4 0 10 C12 -4 46 -32 86 16" fill="none" stroke="#e5c36c" stroke-width="6" stroke-linecap="round"/>
      <path d="M-76 32 C-42 -12 -8 8 0 20 C8 8 42 -12 76 32" fill="none" stroke="#f7b2c8" stroke-width="5" stroke-linecap="round"/>
      <circle cx="0" cy="10" r="14" fill="#b83c3c" stroke="#f2d68a" stroke-width="3"/>
    </g>
  </g>
  <g transform="translate(200,408)">
    <g class="ewi-pack">
      <rect x="-102" y="-68" width="204" height="136" rx="8" fill="#fffdf8" stroke="#c9a864" stroke-width="2.5"/>
      <line x1="-102" y1="-10" x2="102" y2="-10" stroke="#b83c3c" stroke-width="4"/>
      <line x1="-102" y1="-2" x2="102" y2="-2" stroke="#e5c36c" stroke-width="2.5"/>
      <text x="0" y="42" text-anchor="middle" fill="#a63434" font-family="Hiragino Mincho ProN, Yu Mincho, Noto Serif JP, serif" font-size="30" font-weight="700" letter-spacing="10">御祝</text>
    </g>
  </g>
  <rect class="kc-plate" x="120" y="504" width="160" height="28" rx="5" fill="#fffdf8" stroke="#c9a864" stroke-width="1.5"/>
</svg>`,
};
