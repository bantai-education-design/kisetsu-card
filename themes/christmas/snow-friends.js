export default {
  id: 'snow-friends',
  eventId: 'christmas',
  name: '雪だるまと聖夜',
  styleLabel: 'ほっこり・かわいい',
  palette: {
    bg: 'radial-gradient(ellipse at 50% 24%, #2d5e8e 0%, #1c3d63 52%, #102540 100%)',
    bgSolid: '#102540',
    accent: '#ffe38e',
    cardBg: 'rgba(18, 39, 66, 0.90)',
    cardBorder: 'rgba(255, 227, 142, 0.45)',
    cardText: '#f8fbff',
    subText: '#cfe2f5',
    btnBg: '#d14a3a',
    btnText: '#ffffff',
    ringColor: '#ffe38e',
  },
  particles: {
    ambient: 'snow',
    ambientColor: '#ffffff',
    accentColor: '#ffe38e',
    burstColors: ['#ffe38e', '#ff9b85', '#b8e8ff', '#ffffff'],
    count: 46,
  },
  prompts: {
    step1: '夜空の星をタップ',
    step2: '赤い贈り物をタップ',
    senderTagPrefix: '送り主：',
    introLead: 'さんから雪だるまのカードが届きました',
    introGeneric: '夜空の星をタップして、雪だるまに光を届けましょう',
    revealTitle: 'ハッピークリスマス！',
    revealFromPrefix: '笑顔をこめて、',
  },
  artHotspots: [
    { x: 50, y: 10, w: 24, h: 14, label: '星をタップして明かりを灯す' },
    { x: 50, y: 83, w: 34, h: 16, label: '贈り物をタップして開く' },
  ],
  artPrompts: ['星をタップ', '贈り物をタップ'],
  hotspots: [
    { x: 50, y: 19, w: 22, h: 14, label: '夜空の星をタップする' },
    { x: 50, y: 78.5, w: 30, h: 15, label: '赤い贈り物をタップして開く' },
  ],
  stageTag: { x: 50, y: 79, maxW: 118, color: '#1b4268', showAtStage: 1 },
  css: `
    .sf-star-halo { opacity: 0.28; transform-origin: 200px 118px; transform: scale(0.7); transition: opacity 0.7s ease, transform 0.8s ease; }
    .sf-cheek { opacity: 0.35; transition: opacity 0.6s ease; }
    .sf-hat { transform-origin: 200px 262px; transition: transform 0.7s cubic-bezier(0.22,1,0.36,1); }
    .sf-lid { transform-origin: 200px 462px; transition: transform 0.7s cubic-bezier(0.22,1,0.36,1); }
    .stage-1 .sf-star-halo, .stage-2 .sf-star-halo { opacity: 1; transform: scale(1.22); }
    .stage-1 .sf-cheek, .stage-2 .sf-cheek { opacity: 0.88; }
    .stage-2 .sf-hat { transform: translateY(-12px) rotate(-9deg); }
    .stage-2 .sf-lid { transform: translate(18px, -36px) rotate(16deg); }
  `,
  svg: `<svg viewBox="0 0 400 620" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="雪だるまと星空のクリスマスカード">
  <defs>
    <linearGradient id="sf-sky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#17385f"/><stop offset="65%" stop-color="#2e608f"/><stop offset="100%" stop-color="#5d8cb5"/>
    </linearGradient>
    <radialGradient id="sf-glow" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#fff9cc"/><stop offset="45%" stop-color="#ffe080" stop-opacity="0.5"/><stop offset="100%" stop-color="#ffe080" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="sf-hill" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#f2f8ff"/><stop offset="100%" stop-color="#bdd4ec"/>
    </linearGradient>
  </defs>
  <rect width="400" height="620" fill="url(#sf-sky)"/>
  <circle cx="80" cy="112" r="24" fill="#fff5cf" opacity="0.92"/>
  <circle cx="91" cy="106" r="21" fill="#1e446f"/>
  <g fill="#ffffff" opacity="0.8">
    <circle cx="54" cy="194" r="1.8"/><circle cx="322" cy="84" r="2.2"/><circle cx="348" cy="170" r="1.6"/>
    <circle cx="136" cy="70" r="1.5"/><circle cx="284" cy="144" r="1.8"/>
  </g>
  <circle class="sf-star-halo" cx="200" cy="118" r="58" fill="url(#sf-glow)"/>
  <polygon points="200,88 210,109 233,111 215,126 221,148 200,136 179,148 185,126 167,111 190,109" fill="#ffe68c" stroke="#d49e2a" stroke-width="1.5"/>
  <path d="M0 412 Q110 372 230 404 T400 390 L400 620 L0 620 Z" fill="#cde1f3"/>
  <g fill="#2b6b59">
    <polygon points="36,416 62,334 88,416"/><polygon points="310,418 338,328 366,418"/>
  </g>
  <path d="M0 442 Q125 416 260 442 T400 426 L400 620 L0 620 Z" fill="url(#sf-hill)"/>
  <ellipse cx="200" cy="466" rx="90" ry="15" fill="#9fbcd8" opacity="0.5"/>
  <g>
    <path d="M142 350 L96 312 M110 324 L94 334" stroke="#6c452b" stroke-width="6" stroke-linecap="round"/>
    <path d="M258 350 L304 312 M290 324 L306 334" stroke="#6c452b" stroke-width="6" stroke-linecap="round"/>
    <circle cx="200" cy="396" r="68" fill="#f7fbff" stroke="#d2e2f2" stroke-width="2"/>
    <circle cx="200" cy="378" r="5" fill="#2d3b4c"/><circle cx="200" cy="404" r="5" fill="#2d3b4c"/>
    <circle cx="200" cy="296" r="46" fill="#ffffff" stroke="#d2e2f2" stroke-width="2"/>
    <circle cx="184" cy="288" r="4.5" fill="#1d2b3c"/><circle cx="216" cy="288" r="4.5" fill="#1d2b3c"/>
    <circle class="sf-cheek" cx="174" cy="302" r="7" fill="#f28482"/>
    <circle class="sf-cheek" cx="226" cy="302" r="7" fill="#f28482"/>
    <polygon points="200,296 226,304 200,311" fill="#ef7b35"/>
    <path d="M186 318 Q200 328 214 318" fill="none" stroke="#304154" stroke-width="3" stroke-linecap="round"/>
    <rect x="158" y="330" width="84" height="19" rx="9" fill="#d94436"/>
    <rect x="218" y="344" width="18" height="40" rx="6" fill="#c9392b"/>
    <rect x="166" y="336" width="68" height="5" rx="2" fill="#f7e2a8" opacity="0.6"/>
    <g class="sf-hat">
      <rect x="162" y="252" width="76" height="12" rx="5" fill="#2a3a4d"/>
      <rect x="174" y="214" width="52" height="42" rx="5" fill="#2a3a4d"/>
      <rect x="174" y="242" width="52" height="10" fill="#d94436"/>
    </g>
  </g>
  <g>
    <rect x="150" y="464" width="100" height="58" rx="7" fill="#d94a3c"/>
    <rect x="192" y="464" width="16" height="58" fill="#fff3c4"/>
    <g class="sf-lid">
      <rect x="144" y="450" width="112" height="18" rx="4" fill="#ea5d4e"/>
      <rect x="192" y="450" width="16" height="18" fill="#ffe38e"/>
      <circle cx="200" cy="444" r="9" fill="#ffe38e"/>
    </g>
  </g>
</svg>`,
};
