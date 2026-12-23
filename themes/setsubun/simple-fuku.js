export default {
  id: 'simple-fuku',
  eventId: 'setsubun',
  name: 'シンプル福来',
  styleLabel: 'シンプル・上質',
  isLight: true,
  palette: {
    bg: 'radial-gradient(ellipse at 50% 24%, #fdfaf3 0%, #f1e9d8 60%, #e4d7be 100%)',
    bgSolid: '#f1e9d8',
    accent: '#9c2d25',
    cardBg: 'rgba(255, 252, 246, 0.94)',
    cardBorder: 'rgba(156, 45, 37, 0.3)',
    cardText: '#1b2735',
    subText: '#55606e',
    btnBg: '#9c2d25',
    btnText: '#ffffff',
    ringColor: '#b58939',
  },
  particles: {
    ambient: 'petal',
    ambientColor: '#e69ea2',
    accentColor: '#c9a14e',
    burstColors: ['#a63429', '#e8a4a8', '#d9b562', '#fff7e6'],
    count: 26,
  },
  prompts: {
    step1: '梅の花をタップ',
    step2: '福の印をタップ',
    senderTagPrefix: '送り主：',
    introLead: 'さんから福の便りが届きました',
    introGeneric: '梅の花と福の印をタップして、立春を迎えましょう',
    revealTitle: '福来、春のはじまり',
    revealFromPrefix: '心をこめて、',
  },
  hotspots: [
    { x: 50, y: 34, w: 30, h: 19, label: '梅の花をタップして咲かせる' },
    { x: 50, y: 63, w: 28, h: 18, label: '福の印をタップする' },
  ],
  stageTag: { x: 50, y: 82.4, maxW: 132, color: '#4d201c', showAtStage: 0 },
  css: `
    .sfu-ume { transform-origin: 0 0; transform: scale(0.84); transition: transform 0.75s cubic-bezier(0.22,1,0.36,1); }
    .sfu-seal { transform-origin: 0 0; transition: transform 0.7s cubic-bezier(0.22,1,0.36,1); }
    .sfu-ring { opacity: 0.25; transition: opacity 0.8s ease; }
    .stage-1 .sfu-ume, .stage-2 .sfu-ume { transform: scale(1.1); }
    .stage-1 .sfu-ring, .stage-2 .sfu-ring { opacity: 0.9; }
    .stage-2 .sfu-seal { transform: scale(1.12); }
  `,
  svg: `<svg viewBox="0 0 400 620" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="梅の花と赤い福の落款のシンプルな和紙カード">
  <rect width="400" height="620" fill="#f7f0e2"/>
  <rect x="28" y="34" width="344" height="552" rx="10" fill="none" stroke="#c8b07f" stroke-width="2"/>
  <circle class="sfu-ring" cx="200" cy="214" r="102" fill="none" stroke="#c89e4e" stroke-width="2" stroke-dasharray="6 8"/>
  <g transform="translate(200,214)">
    <g class="sfu-ume">
      <circle cx="0" cy="-34" r="24" fill="#df7a82" stroke="#f7e8d8" stroke-width="2"/>
      <circle cx="32" cy="-10" r="24" fill="#df7a82" stroke="#f7e8d8" stroke-width="2"/>
      <circle cx="20" cy="28" r="24" fill="#df7a82" stroke="#f7e8d8" stroke-width="2"/>
      <circle cx="-20" cy="28" r="24" fill="#df7a82" stroke="#f7e8d8" stroke-width="2"/>
      <circle cx="-32" cy="-10" r="24" fill="#df7a82" stroke="#f7e8d8" stroke-width="2"/>
      <circle cx="0" cy="0" r="12" fill="#f4d482"/>
    </g>
  </g>
  <g transform="translate(200,392)">
    <g class="sfu-seal">
      <rect x="-46" y="-46" width="92" height="92" rx="12" fill="#a63128" stroke="#e8c470" stroke-width="2.5"/>
      <rect x="-38" y="-38" width="76" height="76" rx="8" fill="none" stroke="#f7e5b6" stroke-width="1.2"/>
      <text x="0" y="18" text-anchor="middle" fill="#fff7e6" font-family="Hiragino Mincho ProN, Yu Mincho, Noto Serif JP, serif" font-size="48" font-weight="700">福</text>
    </g>
  </g>
  <rect class="kc-plate" x="120" y="496" width="160" height="30" rx="5" fill="#fffdf8" stroke="#c8ad74" stroke-width="1.5"/>
</svg>`,
};
