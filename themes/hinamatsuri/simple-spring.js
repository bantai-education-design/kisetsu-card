export default {
  id: 'simple-spring',
  eventId: 'hinamatsuri',
  name: 'シンプル春の祝い',
  styleLabel: 'シンプル・上質',
  isLight: true,
  palette: {
    bg: 'radial-gradient(ellipse at 50% 24%, #fffaf7 0%, #f5e6e8 60%, #e7d2d8 100%)',
    bgSolid: '#f5e6e8',
    accent: '#a63c5e',
    cardBg: 'rgba(255, 252, 251, 0.94)',
    cardBorder: 'rgba(166, 60, 94, 0.28)',
    cardText: '#232026',
    subText: '#5e545c',
    btnBg: '#a63c5e',
    btnText: '#ffffff',
    ringColor: '#c98834',
  },
  particles: {
    ambient: 'petal',
    ambientColor: '#f2a9bf',
    accentColor: '#9bc99e',
    burstColors: ['#f2a9bf', '#9bc99e', '#f5d27a', '#fff7f8'],
    count: 28,
  },
  prompts: {
    step1: '桃の花をタップ',
    step2: '水引の結びをタップ',
    senderTagPrefix: '送り主：',
    introLead: 'さんから春の祝いの便りが届きました',
    introGeneric: '桃の花と水引をタップして、あたたかな春をひらきましょう',
    revealTitle: 'やさしい春の訪れを',
    revealFromPrefix: '心をこめて、',
  },
  hotspots: [
    { x: 50, y: 34, w: 36, h: 19, label: '桃の花をタップして咲かせる' },
    { x: 50, y: 63, w: 34, h: 17, label: '水引の結びをタップする' },
  ],
  stageTag: { x: 50, y: 82.4, maxW: 132, color: '#5c2638', showAtStage: 0 },
  css: `
    .ssp-bloom { transform-origin: 0 0; transform: scale(0.84); transition: transform 0.75s cubic-bezier(0.22,1,0.36,1); }
    .ssp-bow { transform-origin: 0 0; transition: transform 0.7s cubic-bezier(0.22,1,0.36,1); }
    .stage-1 .ssp-bloom, .stage-2 .ssp-bloom { transform: scale(1.12); }
    .stage-2 .ssp-bow { transform: scale(1.1); }
  `,
  svg: `<svg viewBox="0 0 400 620" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="桃の花と三色の水引のシンプルな春の祝いカード">
  <rect width="400" height="620" fill="#fbf3f2"/>
  <rect x="28" y="34" width="344" height="552" rx="10" fill="none" stroke="#d8b4bc" stroke-width="2"/>
  <line x1="76" y1="268" x2="324" y2="152" stroke="#856558" stroke-width="5" stroke-linecap="round"/>
  <g transform="translate(200,210)">
    <g class="ssp-bloom">
      <circle cx="0" cy="-30" r="21" fill="#f29cb6"/>
      <circle cx="29" cy="-9" r="21" fill="#f29cb6"/>
      <circle cx="18" cy="24" r="21" fill="#f29cb6"/>
      <circle cx="-18" cy="24" r="21" fill="#f29cb6"/>
      <circle cx="-29" cy="-9" r="21" fill="#f29cb6"/>
      <circle cx="0" cy="0" r="10" fill="#f6d57a"/>
    </g>
  </g>
  <g transform="translate(200,390)">
    <g class="ssp-bow">
      <path d="M-92 0 C-48 -46 -12 -14 0 0 C12 -14 48 -46 92 0" fill="none" stroke="#d46288" stroke-width="8" stroke-linecap="round"/>
      <path d="M-84 14 C-42 -28 -10 -4 0 8 C10 -4 42 -28 84 14" fill="none" stroke="#8dc290" stroke-width="6" stroke-linecap="round"/>
      <path d="M-76 28 C-38 -12 -8 6 0 18 C8 6 38 -12 76 28" fill="none" stroke="#e5c36c" stroke-width="5" stroke-linecap="round"/>
      <circle cx="0" cy="8" r="13" fill="#b8426b" stroke="#f6d57a" stroke-width="2.5"/>
    </g>
  </g>
  <rect class="kc-plate" x="120" y="496" width="160" height="30" rx="5" fill="#fffdf9" stroke="#d4aab6" stroke-width="1.5"/>
</svg>`,
};
