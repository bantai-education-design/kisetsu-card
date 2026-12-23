export default {
  id: 'navy-gold-formal',
  eventId: 'graduation',
  name: '紺金・上質',
  styleLabel: '学校向け・上質',
  palette: {
    bg: 'radial-gradient(ellipse at 50% 24%, #1a375c 0%, #0e223d 56%, #071324 100%)',
    bgSolid: '#071324',
    accent: '#f0cc75',
    cardBg: 'rgba(10, 22, 42, 0.92)',
    cardBorder: 'rgba(240, 204, 117, 0.48)',
    cardText: '#fcf8ee',
    subText: '#d4dceb',
    btnBg: '#a67d2e',
    btnText: '#ffffff',
    ringColor: '#f0cc75',
  },
  particles: {
    ambient: 'gold',
    ambientColor: '#f0cc75',
    accentColor: '#f7b8cc',
    burstColors: ['#f0cc75', '#fff2c2', '#f7b8cc', '#c7dcf5'],
    count: 34,
  },
  prompts: {
    step1: '金の桜紋をタップ',
    step2: '記念の封筒をタップ',
    senderTagPrefix: '送り主：',
    introLead: 'さんからご卒業のお祝いが届きました',
    introGeneric: '金の桜紋と封筒をタップして、祝福をひらきましょう',
    revealTitle: '輝かしい未来へ',
    revealFromPrefix: '心より祝して、',
  },
  hotspots: [
    { x: 50, y: 31, w: 32, h: 19, label: '金の桜紋をタップする' },
    { x: 50, y: 69, w: 46, h: 19, label: '記念の封筒をタップして開く' },
  ],
  stageTag: { x: 50, y: 83.5, maxW: 132, color: '#102b43', showAtStage: 0 },
  css: `
    .gng-crest { transform-origin: 0 0; transform: scale(0.88); transition: transform 0.8s cubic-bezier(0.22,1,0.36,1); }
    .gng-rays { opacity: 0.16; transition: opacity 0.85s ease; }
    .gng-flap { transform-origin: 0 0; transition: transform 0.75s cubic-bezier(0.22,1,0.36,1); }
    .stage-1 .gng-crest, .stage-2 .gng-crest { transform: scale(1.1); }
    .stage-1 .gng-rays, .stage-2 .gng-rays { opacity: 0.92; }
    .stage-2 .gng-flap { transform: scaleY(-0.58); }
  `,
  svg: `<svg viewBox="0 0 400 620" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="紺と金の桜紋と記念封筒の上質な卒業祝いカード">
  <defs>
    <linearGradient id="gng-gold" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#fae4a2"/><stop offset="50%" stop-color="#cca048"/><stop offset="100%" stop-color="#986f24"/>
    </linearGradient>
  </defs>
  <rect width="400" height="620" fill="#0d2038"/>
  <rect x="24" y="28" width="352" height="564" rx="10" fill="none" stroke="url(#gng-gold)" stroke-width="2.5"/>
  <rect x="33" y="37" width="334" height="546" rx="7" fill="none" stroke="#e8c470" stroke-width="1" opacity="0.52"/>
  <text x="200" y="102" text-anchor="middle" fill="#f0cc75" font-family="Hiragino Mincho ProN, Yu Mincho, Noto Serif JP, serif" font-size="30" font-weight="700" letter-spacing="10">祝卒業</text>
  <circle class="gng-rays" cx="200" cy="196" r="88" fill="none" stroke="url(#gng-gold)" stroke-width="2" stroke-dasharray="5 9"/>
  <g transform="translate(200,196)">
    <g class="gng-crest">
      <circle cx="0" cy="-34" r="21" fill="none" stroke="url(#gng-gold)" stroke-width="5"/>
      <circle cx="32" cy="-10" r="21" fill="none" stroke="url(#gng-gold)" stroke-width="5"/>
      <circle cx="20" cy="27" r="21" fill="none" stroke="url(#gng-gold)" stroke-width="5"/>
      <circle cx="-20" cy="27" r="21" fill="none" stroke="url(#gng-gold)" stroke-width="5"/>
      <circle cx="-32" cy="-10" r="21" fill="none" stroke="url(#gng-gold)" stroke-width="5"/>
      <circle cx="0" cy="0" r="10" fill="#f6d57a"/>
    </g>
  </g>
  <g transform="translate(200,378)">
    <rect x="-102" y="-6" width="204" height="106" rx="8" fill="#fbf7ed" stroke="url(#gng-gold)" stroke-width="2.5"/>
    <g class="gng-flap">
      <path d="M-102 -6 L0 54 L102 -6 Z" fill="#efe4cc" stroke="#cca048" stroke-width="2"/>
    </g>
    <circle cx="0" cy="48" r="16" fill="#9c2d38" stroke="#f0cc75" stroke-width="2"/>
  </g>
  <rect class="kc-plate" x="120" y="504" width="160" height="28" rx="5" fill="#fbf7ed" stroke="#cca048" stroke-width="1.5"/>
</svg>`,
};
