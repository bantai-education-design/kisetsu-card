export default {
  id: 'traditional-wagara',
  eventId: 'setsubun',
  name: '伝統和柄',
  styleLabel: '王道・上質',
  palette: {
    bg: 'radial-gradient(ellipse at 50% 24%, #4f251b 0%, #2b1615 58%, #180d0e 100%)',
    bgSolid: '#180d0e',
    accent: '#f2ca70',
    cardBg: 'rgba(28, 14, 14, 0.92)',
    cardBorder: 'rgba(242, 202, 112, 0.45)',
    cardText: '#fcf6ea',
    subText: '#e3cfc0',
    btnBg: '#a63426',
    btnText: '#ffffff',
    ringColor: '#f2ca70',
  },
  particles: {
    ambient: 'gold',
    ambientColor: '#ecc574',
    accentColor: '#f5a57a',
    burstColors: ['#f2ca70', '#d9534f', '#fff3cf', '#e89d5d'],
    count: 34,
  },
  prompts: {
    step1: '木の升をタップ',
    step2: '福の扇をタップ',
    senderTagPrefix: '送り主：',
    introLead: 'さんから節分のカードが届きました',
    introGeneric: '升をタップして、たくさんの福を呼び込みましょう',
    revealTitle: '福は内、笑顔は内！',
    revealFromPrefix: '願いをこめて、',
  },
  hotspots: [
    { x: 50, y: 42, w: 34, h: 19, label: '木の升をタップして豆を弾かせる' },
    { x: 50, y: 69, w: 38, h: 18, label: '福の扇をタップして開く' },
  ],
  stageTag: { x: 50, y: 85.5, maxW: 132, color: '#4d2218', showAtStage: 0 },
  css: `
    .sb-beans { transform-origin: 0 0; opacity: 0.72; transition: transform 0.8s cubic-bezier(0.22,1,0.36,1), opacity 0.6s ease; }
    .sb-fan { transform-origin: 0 0; transform: scale(0.86); transition: transform 0.75s cubic-bezier(0.22,1,0.36,1); }
    .sb-aura { opacity: 0.25; transition: opacity 0.8s ease; }
    .stage-1 .sb-beans, .stage-2 .sb-beans { transform: translateY(-28px) scale(1.16); opacity: 1; }
    .stage-1 .sb-aura, .stage-2 .sb-aura { opacity: 0.9; }
    .stage-2 .sb-fan { transform: scale(1.12); }
  `,
  svg: `<svg viewBox="0 0 400 620" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="和柄と木の升と福の扇の節分イラスト">
  <defs>
    <linearGradient id="sb-bg" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#361a16"/><stop offset="100%" stop-color="#1e0f10"/>
    </linearGradient>
    <linearGradient id="sb-wood" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#e3be84"/><stop offset="100%" stop-color="#b68344"/>
    </linearGradient>
    <linearGradient id="sb-gold" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#fae4a4"/><stop offset="100%" stop-color="#c4943a"/>
    </linearGradient>
  </defs>
  <rect width="400" height="620" fill="url(#sb-bg)"/>
  <g fill="none" stroke="#d4aa59" stroke-width="1" opacity="0.22">
    <circle cx="80" cy="96" r="42"/><circle cx="122" cy="96" r="42"/><circle cx="278" cy="96" r="42"/><circle cx="320" cy="96" r="42"/>
  </g>
  <rect x="24" y="28" width="352" height="564" rx="10" fill="none" stroke="#d9b15f" stroke-width="2"/>
  <text x="200" y="106" text-anchor="middle" fill="#f4d482" font-family="Hiragino Mincho ProN, Yu Mincho, Noto Serif JP, serif" font-size="36" font-weight="700" letter-spacing="12">節分</text>
  <circle class="sb-aura" cx="200" cy="252" r="102" fill="#f4c462" opacity="0.16"/>
  <g transform="translate(200,204)">
    <g class="sb-beans" fill="#f0d192" stroke="#8a5f28" stroke-width="1.4">
      <circle cx="-38" cy="14" r="9"/><circle cx="-12" cy="-2" r="10"/><circle cx="16" cy="4" r="9.5"/>
      <circle cx="40" cy="18" r="9"/><circle cx="-26" cy="-24" r="8"/><circle cx="28" cy="-22" r="8.5"/><circle cx="0" cy="-38" r="8.5"/>
    </g>
  </g>
  <g>
    <rect x="132" y="220" width="136" height="106" rx="5" fill="url(#sb-wood)" stroke="#7c5222" stroke-width="3"/>
    <rect x="142" y="228" width="116" height="16" rx="2" fill="#8f612a" opacity="0.6"/>
    <rect x="172" y="252" width="56" height="56" rx="4" fill="#9c2a21" stroke="#f2ca70" stroke-width="2"/>
    <text x="200" y="292" text-anchor="middle" fill="#f7dca0" font-family="Hiragino Mincho ProN, Yu Mincho, Noto Serif JP, serif" font-size="32" font-weight="700">福</text>
  </g>
  <g transform="translate(200,478)">
    <g class="sb-fan">
      <path d="M0 0 L-106 -64 A122 122 0 0 1 106 -64 Z" fill="url(#sb-gold)" stroke="#7c5319" stroke-width="2"/>
      <line x1="0" y1="0" x2="-74" y2="-92" stroke="#9e6d24" stroke-width="1.4" opacity="0.6"/>
      <line x1="0" y1="0" x2="0" y2="-116" stroke="#9e6d24" stroke-width="1.4" opacity="0.6"/>
      <line x1="0" y1="0" x2="74" y2="-92" stroke="#9e6d24" stroke-width="1.4" opacity="0.6"/>
      <circle cx="0" cy="0" r="10" fill="#a63426" stroke="#fae4a4" stroke-width="2"/>
    </g>
  </g>
  <rect class="kc-plate" x="120" y="516" width="160" height="28" rx="5" fill="#fff7e8" stroke="#c99642" stroke-width="1.5"/>
</svg>`,
};
