export default {
  id: 'peach-hokkori',
  eventId: 'hinamatsuri',
  name: '桃色ほっこり',
  styleLabel: 'ほっこり・かわいい',
  isLight: true,
  palette: {
    bg: 'radial-gradient(ellipse at 50% 24%, #fff5f8 0%, #fcdbe6 58%, #f3c2d2 100%)',
    bgSolid: '#fcdbe6',
    accent: '#b8426b',
    cardBg: 'rgba(255, 250, 252, 0.94)',
    cardBorder: 'rgba(204, 96, 134, 0.35)',
    cardText: '#332028',
    subText: '#6d505c',
    btnBg: '#c44d77',
    btnText: '#ffffff',
    ringColor: '#c98827',
  },
  particles: {
    ambient: 'petal',
    ambientColor: '#f59ab9',
    accentColor: '#ffe08a',
    burstColors: ['#f799b9', '#ffe08a', '#9fd6a8', '#ffffff'],
    count: 36,
  },
  prompts: {
    step1: 'ぼんぼりの灯りをタップ',
    step2: 'お雛さまをタップ',
    senderTagPrefix: '送り主：',
    introLead: 'さんから春色のひな祭りカードが届きました',
    introGeneric: 'ぼんぼりに灯りを点けて、お雛さまと春を祝いましょう',
    revealTitle: 'うれしいひな祭り！',
    revealFromPrefix: '笑顔をこめて、',
  },
  hotspots: [
    { x: 50, y: 26, w: 66, h: 15, label: 'ぼんぼりをタップする' },
    { x: 50, y: 60, w: 54, h: 25, label: 'お雛さまをタップする' },
  ],
  stageTag: { x: 50, y: 84.2, maxW: 128, color: '#6b2a41', showAtStage: 0 },
  css: `
    .ph-glow { opacity: 0.16; transition: opacity 0.8s ease; }
    .ph-doll { transform-origin: 0 0; transition: transform 0.7s cubic-bezier(0.22,1,0.36,1); }
    .stage-1 .ph-glow, .stage-2 .ph-glow { opacity: 0.92; }
    .stage-2 .ph-doll { transform: translateY(-8px) scale(1.06); }
  `,
  svg: `<svg viewBox="0 0 400 620" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="かわいいお内裏様とお雛様とぼんぼりのイラスト">
  <defs>
    <radialGradient id="ph-lg" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#fff3b5" stop-opacity="0.95"/><stop offset="100%" stop-color="#f7b96a" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <rect width="400" height="620" fill="#fdecf2"/>
  <rect x="34" y="216" width="332" height="190" rx="10" fill="#f7e2a8" stroke="#c89e4a" stroke-width="3"/>
  <line x1="118" y1="216" x2="118" y2="406" stroke="#c89e4a" stroke-width="2" opacity="0.6"/>
  <line x1="200" y1="216" x2="200" y2="406" stroke="#c89e4a" stroke-width="2" opacity="0.6"/>
  <line x1="282" y1="216" x2="282" y2="406" stroke="#c89e4a" stroke-width="2" opacity="0.6"/>
  <g class="ph-glow">
    <circle cx="88" cy="160" r="58" fill="url(#ph-lg)"/>
    <circle cx="312" cy="160" r="58" fill="url(#ph-lg)"/>
  </g>
  <g fill="#fff6e0" stroke="#c9904c" stroke-width="2">
    <circle cx="88" cy="160" r="24"/><circle cx="312" cy="160" r="24"/>
  </g>
  <rect x="44" y="406" width="312" height="66" rx="6" fill="#c9466a"/>
  <rect x="44" y="406" width="312" height="10" fill="#f5d27a"/>
  <g transform="translate(142,356)">
    <g class="ph-doll">
      <path d="M-48 56 Q0 -14 48 56 Z" fill="#2c6f6d" stroke="#f5d27a" stroke-width="2"/>
      <path d="M-24 22 L0 44 L24 22" fill="#e6f2ef" opacity="0.85"/>
      <circle cx="0" cy="-26" r="28" fill="#fff1e2"/>
      <path d="M-28 -28 Q0 -62 28 -28 Z" fill="#262024"/>
      <polygon points="-10,-52 0,-74 10,-52" fill="#262024"/>
      <circle cx="-10" cy="-24" r="3.5" fill="#262024"/><circle cx="10" cy="-24" r="3.5" fill="#262024"/>
      <path d="M-6 -14 Q0 -8 6 -14" fill="none" stroke="#c9466a" stroke-width="2.2" stroke-linecap="round"/>
    </g>
  </g>
  <g transform="translate(258,356)">
    <g class="ph-doll">
      <path d="M-50 56 Q0 -12 50 56 Z" fill="#d94e7a" stroke="#f5d27a" stroke-width="2"/>
      <path d="M-24 22 L0 44 L24 22" fill="#ffeaf0" opacity="0.85"/>
      <circle cx="0" cy="-24" r="28" fill="#fff1e2"/>
      <path d="M-28 -24 Q0 -58 28 -24 Z" fill="#262024"/>
      <polygon points="-14,-46 0,-60 14,-46" fill="#f5d27a"/>
      <circle cx="-10" cy="-22" r="3.5" fill="#262024"/><circle cx="10" cy="-22" r="3.5" fill="#262024"/>
      <circle cx="-16" cy="-16" r="5" fill="#f79eb8" opacity="0.7"/><circle cx="16" cy="-16" r="5" fill="#f79eb8" opacity="0.7"/>
      <path d="M-6 -12 Q0 -6 6 -12" fill="none" stroke="#c9466a" stroke-width="2.2" stroke-linecap="round"/>
    </g>
  </g>
  <rect class="kc-plate" x="122" y="508" width="156" height="28" rx="5" fill="#fffdf9" stroke="#cf8aa2" stroke-width="1.5"/>
</svg>`,
};
