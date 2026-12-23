export default {
  id: 'sakura-bluesky',
  eventId: 'entrance',
  name: '桜と青空',
  styleLabel: '王道・華やか',
  isLight: true,
  palette: {
    bg: 'linear-gradient(180deg, #6eb2e8 0%, #c6e5fb 54%, #fcecf2 100%)',
    bgSolid: '#c6e5fb',
    accent: '#235789',
    cardBg: 'rgba(255, 253, 252, 0.94)',
    cardBorder: 'rgba(35, 87, 137, 0.3)',
    cardText: '#162b40',
    subText: '#496075',
    btnBg: '#235789',
    btnText: '#ffffff',
    ringColor: '#d95c84',
  },
  particles: {
    ambient: 'petal',
    ambientColor: '#f7b2c8',
    accentColor: '#ffe08a',
    burstColors: ['#f799b8', '#7ac2f0', '#ffe08a', '#ffffff'],
    count: 40,
  },
  prompts: {
    step1: '桜の枝をタップ',
    step2: '春の門をタップ',
    senderTagPrefix: '送り主：',
    introLead: 'さんから入学・新生活のカードが届きました',
    introGeneric: '桜を咲かせて、新しい春の門をひらきましょう',
    revealTitle: '新しい毎日が輝きますように',
    revealFromPrefix: '応援をこめて、',
  },
  hotspots: [
    { x: 50, y: 28, w: 50, h: 20, label: '桜の枝をタップする' },
    { x: 50, y: 65, w: 40, h: 22, label: '春の門をタップする' },
  ],
  stageTag: { x: 50, y: 84.2, maxW: 132, color: '#1b4066', showAtStage: 0 },
  css: `
    .esb-sakura { transform-origin: 0 0; transform: scale(0.82); opacity: 0.8; transition: transform 0.8s cubic-bezier(0.22,1,0.36,1), opacity 0.6s ease; }
    .esb-gate { transform-origin: 0 0; transition: transform 0.7s cubic-bezier(0.22,1,0.36,1); }
    .esb-sun { opacity: 0.35; transition: opacity 0.8s ease; }
    .stage-1 .esb-sakura, .stage-2 .esb-sakura { transform: scale(1.1); opacity: 1; }
    .stage-1 .esb-sun, .stage-2 .esb-sun { opacity: 0.95; }
    .stage-2 .esb-gate { transform: scale(1.06); }
  `,
  svg: `<svg viewBox="0 0 400 620" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="青空と満開の桜並木と新しい門のイラスト">
  <defs>
    <linearGradient id="esb-sky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#68afe6"/><stop offset="56%" stop-color="#cbe7fb"/><stop offset="100%" stop-color="#fceef3"/>
    </linearGradient>
  </defs>
  <rect width="400" height="620" fill="url(#esb-sky)"/>
  <circle class="esb-sun" cx="316" cy="96" r="52" fill="#fff5c4" opacity="0.8"/>
  <path d="M24 226 C24 206 58 198 76 212 C94 194 134 198 148 218 L148 232 L24 232 Z" fill="#ffffff" opacity="0.82"/>
  <g transform="translate(200,174)">
    <g class="esb-sakura">
      <circle cx="-118" cy="10" r="46" fill="#f7b7cb"/><circle cx="-72" cy="-22" r="42" fill="#fad2df"/>
      <circle cx="118" cy="12" r="48" fill="#f7b7cb"/><circle cx="72" cy="-20" r="40" fill="#fad2df"/>
      <circle cx="0" cy="-34" r="34" fill="#fbe0e8"/>
      <circle cx="-24" cy="-6" r="14" fill="#f49ab7"/><circle cx="26" cy="-4" r="15" fill="#f49ab7"/>
    </g>
  </g>
  <path d="M0 448 Q200 418 400 448 L400 620 L0 620 Z" fill="#c7e2b8"/>
  <polygon points="154,486 246,486 292,620 108,620" fill="#f4efe4"/>
  <g transform="translate(200,400)">
    <g class="esb-gate">
      <rect x="-86" y="-82" width="30" height="148" rx="4" fill="#e6dfd1" stroke="#b5a48b" stroke-width="2"/>
      <rect x="56" y="-82" width="30" height="148" rx="4" fill="#e6dfd1" stroke="#b5a48b" stroke-width="2"/>
      <rect x="-92" y="-92" width="42" height="14" rx="3" fill="#cfc4b0"/>
      <rect x="50" y="-92" width="42" height="14" rx="3" fill="#cfc4b0"/>
      <rect x="-78" y="-44" width="14" height="58" rx="2" fill="#a63128"/>
      <text x="-71" y="-18" text-anchor="middle" fill="#fff7e6" font-family="Hiragino Mincho ProN, Yu Mincho, Noto Serif JP, serif" font-size="11" font-weight="700">祝</text>
      <path d="M-56 56 L-56 -28 Q0 -62 56 -28 L56 56" fill="none" stroke="#9e6d3b" stroke-width="5" opacity="0.72"/>
    </g>
  </g>
  <rect class="kc-plate" x="120" y="508" width="160" height="28" rx="5" fill="#fffdf9" stroke="#7aa4c9" stroke-width="1.5"/>
</svg>`,
};
