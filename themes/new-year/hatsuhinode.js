export default {
  id: 'hatsuhinode',
  eventId: 'new-year',
  name: '初日の出と富士',
  styleLabel: '王道・華やか',
  palette: {
    bg: 'linear-gradient(180deg, #1b365d 0%, #6b4b65 36%, #c87452 68%, #182b47 96%)',
    bgSolid: '#1b365d',
    accent: '#ffe08a',
    cardBg: 'rgba(18, 32, 56, 0.90)',
    cardBorder: 'rgba(255, 224, 138, 0.48)',
    cardText: '#fcfaf4',
    subText: '#dde4ef',
    btnBg: '#c84b31',
    btnText: '#ffffff',
    ringColor: '#ffe08a',
  },
  particles: {
    ambient: 'gold',
    ambientColor: '#ffe29a',
    accentColor: '#fff6d6',
    burstColors: ['#ffe08a', '#ff9b71', '#fff5cc', '#e55c43'],
    count: 36,
  },
  prompts: {
    step1: '朝霧の雲をタップ',
    step2: '昇る朝日をタップ',
    senderTagPrefix: '送り主：',
    introLead: 'さんから新年のカードが届きました',
    introGeneric: '朝霧の雲をタップして、初日の出を迎えましょう',
    revealTitle: 'あけましておめでとうございます',
    revealFromPrefix: '本年もよろしく、',
  },
  hotspots: [
    { x: 50, y: 42, w: 38, h: 16, label: '朝霧の雲をタップして晴らす' },
    { x: 50, y: 39, w: 30, h: 18, label: '初日の出をタップして光を広げる' },
  ],
  stageTag: { x: 50, y: 78.5, maxW: 132, color: '#4d2a1b', showAtStage: 0 },
  css: `
    .hh-cloud-l { transition: transform 0.9s cubic-bezier(0.22,1,0.36,1), opacity 0.8s ease; }
    .hh-cloud-r { transition: transform 0.9s cubic-bezier(0.22,1,0.36,1), opacity 0.8s ease; }
    .hh-sun { transform: translateY(48px); transition: transform 1s cubic-bezier(0.22,1,0.36,1); }
    .hh-rays { opacity: 0; transform-origin: 200px 214px; transform: scale(0.7); transition: opacity 0.9s ease, transform 1s ease; }
    .stage-1 .hh-cloud-l, .stage-2 .hh-cloud-l { transform: translateX(-82px); opacity: 0.45; }
    .stage-1 .hh-cloud-r, .stage-2 .hh-cloud-r { transform: translateX(82px); opacity: 0.45; }
    .stage-1 .hh-sun { transform: translateY(10px); }
    .stage-2 .hh-sun { transform: translateY(-28px); }
    .stage-2 .hh-rays { opacity: 0.88; transform: scale(1.22); }
  `,
  svg: `<svg viewBox="0 0 400 620" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="富士山と初日の出と雲海のイラスト">
  <defs>
    <linearGradient id="hh-sky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#193358"/><stop offset="40%" stop-color="#8b4f61"/><stop offset="72%" stop-color="#e88a55"/><stop offset="100%" stop-color="#f9d89c"/>
    </linearGradient>
    <radialGradient id="hh-sung" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#fff8d6"/><stop offset="45%" stop-color="#ff8c42"/><stop offset="100%" stop-color="#e0432b"/>
    </radialGradient>
    <radialGradient id="hh-halo" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#fff4bd" stop-opacity="0.9"/><stop offset="100%" stop-color="#ffbe55" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="hh-fuji" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#2e4a73"/><stop offset="100%" stop-color="#182a45"/>
    </linearGradient>
  </defs>
  <rect width="400" height="620" fill="url(#hh-sky)"/>
  <g class="hh-rays" stroke="#ffe599" stroke-width="5" stroke-linecap="round" opacity="0.72">
    <line x1="200" y1="214" x2="200" y2="70"/><line x1="200" y1="214" x2="108" y2="106"/>
    <line x1="200" y1="214" x2="292" y2="106"/><line x1="200" y1="214" x2="54" y2="176"/>
    <line x1="200" y1="214" x2="346" y2="176"/>
  </g>
  <g class="hh-sun">
    <circle cx="200" cy="240" r="108" fill="url(#hh-halo)"/>
    <circle cx="200" cy="240" r="56" fill="url(#hh-sung)"/>
  </g>
  <path d="M-20 432 Q90 368 158 292 L242 292 Q310 368 420 432 L420 620 L-20 620 Z" fill="url(#hh-fuji)"/>
  <path d="M158 292 L242 292 L262 326 L236 318 L218 338 L200 322 L182 338 L164 318 L138 326 Z" fill="#fff8ee"/>
  <path d="M242 292 L262 326 L236 318 L218 338 L200 322 L200 292 Z" fill="#ffd9c4" opacity="0.55"/>
  <g class="hh-cloud-l" fill="#fff1d8" opacity="0.94">
    <path d="M14 256 C14 236 42 228 58 242 C72 222 110 222 126 244 C150 236 176 248 176 266 L14 266 Z"/>
    <path d="M-10 374 C-10 356 26 350 48 362 C68 348 106 352 120 368 L120 384 L-10 384 Z" fill="#f7dec0"/>
  </g>
  <g class="hh-cloud-r" fill="#fff1d8" opacity="0.94">
    <path d="M224 262 C224 244 250 234 272 246 C288 224 328 224 344 246 C366 238 390 248 390 266 L224 266 Z"/>
    <path d="M276 382 C276 364 310 354 334 366 C356 352 396 356 410 372 L410 388 L276 388 Z" fill="#f7dec0"/>
  </g>
  <path d="M0 436 Q100 416 200 438 T400 426 L400 620 L0 620 Z" fill="#b85a3a" opacity="0.28"/>
  <path d="M0 456 Q120 438 250 458 T400 448 L400 620 L0 620 Z" fill="#182b47"/>
  <g fill="#f7e2b0" opacity="0.82">
    <path d="M84 148 Q98 134 110 148 Q122 134 134 148 Q122 144 110 156 Q98 144 84 148 Z"/>
    <path d="M284 128 Q295 116 305 128 Q315 116 326 128 Q315 125 305 134 Q295 125 284 128 Z"/>
  </g>
  <rect class="kc-plate" x="120" y="472" width="160" height="30" rx="5" fill="#fff6e6" stroke="#e2b45a" stroke-width="2"/>
</svg>`,
};
