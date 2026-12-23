export default {
  id: 'simple-blessing',
  eventId: 'graduation',
  name: 'シンプル祝福',
  styleLabel: 'シンプル・和紙',
  isLight: true,
  palette: {
    bg: 'radial-gradient(ellipse at 50% 24%, #fffcf8 0%, #f5ece6 60%, #e8dad4 100%)',
    bgSolid: '#f5ece6',
    accent: '#9c3e5e',
    cardBg: 'rgba(255, 252, 250, 0.94)',
    cardBorder: 'rgba(156, 62, 94, 0.28)',
    cardText: '#1e2736',
    subText: '#55606e',
    btnBg: '#1e3a5f',
    btnText: '#f6d57a',
    ringColor: '#c98834',
  },
  particles: {
    ambient: 'petal',
    ambientColor: '#f5b5c9',
    accentColor: '#d9b562',
    burstColors: ['#f5a5bf', '#d9b562', '#8aa9cc', '#fff7f8'],
    count: 26,
  },
  prompts: {
    step1: '桜の枝をタップ',
    step2: '祝いの封緘をタップ',
    senderTagPrefix: '送り主：',
    introLead: 'さんから祝福のカードが届きました',
    introGeneric: '桜の枝と封緘をタップして、お祝いをひらきましょう',
    revealTitle: 'ご卒業・修了おめでとう',
    revealFromPrefix: '心をこめて、',
  },
  hotspots: [
    { x: 50, y: 34, w: 42, h: 19, label: '桜の枝をタップする' },
    { x: 50, y: 63, w: 30, h: 18, label: '祝いの封緘をタップする' },
  ],
  stageTag: { x: 50, y: 82.4, maxW: 132, color: '#4d2635', showAtStage: 0 },
  css: `
    .gsbl-flower { transform-origin: 0 0; transform: scale(0.8); transition: transform 0.75s cubic-bezier(0.22,1,0.36,1); }
    .gsbl-seal { transform-origin: 0 0; transition: transform 0.7s cubic-bezier(0.22,1,0.36,1); }
    .stage-1 .gsbl-flower, .stage-2 .gsbl-flower { transform: scale(1.12); }
    .stage-2 .gsbl-seal { transform: scale(1.12); }
  `,
  svg: `<svg viewBox="0 0 400 620" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="和紙に一枝の桜と金色の封緘のシンプルな卒業祝いカード">
  <rect width="400" height="620" fill="#faf4ee"/>
  <rect x="28" y="34" width="344" height="552" rx="10" fill="none" stroke="#d4bca8" stroke-width="2"/>
  <path d="M56 266 Q180 218 344 156" fill="none" stroke="#78584a" stroke-width="5" stroke-linecap="round"/>
  <g transform="translate(200,210)">
    <g class="gsbl-flower">
      <circle cx="-36" cy="14" r="17" fill="#f7b8cc"/><circle cx="2" cy="-2" r="22" fill="#f9cad8"/><circle cx="42" cy="-16" r="16" fill="#f5a6bf"/>
      <circle cx="2" cy="-2" r="6" fill="#e6b85a"/>
    </g>
  </g>
  <g transform="translate(200,390)">
    <g class="gsbl-seal">
      <circle cx="0" cy="0" r="46" fill="#f2d68a" stroke="#b88e3a" stroke-width="3"/>
      <circle cx="0" cy="0" r="35" fill="none" stroke="#9e7428" stroke-width="1.4"/>
      <text x="0" y="13" text-anchor="middle" fill="#6b4b14" font-family="Hiragino Mincho ProN, Yu Mincho, Noto Serif JP, serif" font-size="36" font-weight="700">祝</text>
    </g>
  </g>
  <rect class="kc-plate" x="120" y="496" width="160" height="30" rx="5" fill="#fffdf9" stroke="#d4b0a0" stroke-width="1.5"/>
</svg>`,
};
