export default {
  id: 'joya-bell',
  eventId: 'new-years-eve',
  name: '静寂の除夜の鐘',
  styleLabel: '王道・上質',
  palette: {
    bg: 'radial-gradient(ellipse at 50% 24%, #223557 0%, #121f38 56%, #09101f 100%)',
    bgSolid: '#09101f',
    accent: '#ecc979',
    cardBg: 'rgba(12, 20, 38, 0.92)',
    cardBorder: 'rgba(236, 201, 121, 0.42)',
    cardText: '#f7f3eb',
    subText: '#cbd3e3',
    btnBg: '#9a7127',
    btnText: '#ffffff',
    ringColor: '#ecc979',
  },
  particles: {
    ambient: 'gold',
    ambientColor: '#f2d38b',
    accentColor: '#fff3ce',
    burstColors: ['#f6d57a', '#fff1c1', '#e09f56', '#d8e3f5'],
    count: 34,
  },
  prompts: {
    step1: '提灯の灯りをタップ',
    step2: '除夜の鐘をタップ',
    senderTagPrefix: '送り主：',
    introLead: 'さんから年末のご挨拶が届きました',
    introGeneric: '提灯に灯りをともし、静かな年越しの鐘を鳴らしましょう',
    revealTitle: 'よいお年を',
    revealFromPrefix: '感謝をこめて、',
  },
  hotspots: [
    { x: 50, y: 24.5, w: 24, h: 15, label: '提灯をタップして灯りをともす' },
    { x: 50, y: 56, w: 36, h: 24, label: '除夜の鐘をタップして響かせる' },
  ],
  stageTag: { x: 50, y: 80.3, maxW: 132, color: '#2b2016', showAtStage: 0 },
  css: `
    .jb-glow { opacity: 0.25; transform-origin: 200px 152px; transform: scale(0.75); transition: opacity 0.7s ease, transform 0.8s ease; }
    .jb-bell { transform-origin: 200px 236px; transition: transform 0.7s cubic-bezier(0.22,1,0.36,1); }
    .jb-wave { opacity: 0; transform-origin: 200px 350px; transform: scale(0.6); transition: opacity 0.9s ease, transform 1s ease; }
    .stage-1 .jb-glow, .stage-2 .jb-glow { opacity: 1; transform: scale(1.18); }
    .stage-2 .jb-bell { transform: rotate(5deg); }
    .stage-2 .jb-wave { opacity: 0.85; transform: scale(1.22); }
    @media (prefers-reduced-motion: no-preference) {
      .stage-2 .jb-wave { animation: jb-ripple 2.4s ease-out infinite; }
    }
    @keyframes jb-ripple { 0%{transform:scale(0.7);opacity:0.85} 100%{transform:scale(1.45);opacity:0} }
  `,
  svg: `<svg viewBox="0 0 400 620" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="静かな夜空の提灯と除夜の鐘のイラスト">
  <defs>
    <linearGradient id="jb-sky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#0b152a"/><stop offset="65%" stop-color="#192c4d"/><stop offset="100%" stop-color="#2a3d5c"/>
    </linearGradient>
    <radialGradient id="jb-lglow" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#ffeab0" stop-opacity="0.95"/>
      <stop offset="42%" stop-color="#e8a74c" stop-opacity="0.45"/>
      <stop offset="100%" stop-color="#e8a74c" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="jb-bronze" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#2c353a"/><stop offset="32%" stop-color="#5d6966"/><stop offset="55%" stop-color="#3e4b4c"/><stop offset="100%" stop-color="#1c2429"/>
    </linearGradient>
  </defs>
  <rect width="400" height="620" fill="url(#jb-sky)"/>
  <circle cx="318" cy="92" r="28" fill="#f7e9c4" opacity="0.9"/>
  <g fill="#f7e9c4" opacity="0.72">
    <circle cx="62" cy="70" r="1.5"/><circle cx="118" cy="48" r="1.8"/><circle cx="256" cy="60" r="1.4"/>
    <circle cx="88" cy="148" r="1.2"/><circle cx="348" cy="166" r="1.6"/>
  </g>
  <rect x="0" y="198" width="400" height="24" rx="4" fill="#3a281e"/>
  <rect x="34" y="198" width="24" height="320" fill="#2c1d16"/>
  <rect x="342" y="198" width="24" height="320" fill="#2c1d16"/>
  <path d="M0 198 L200 100 L400 198 L382 212 L200 124 L18 212 Z" fill="#1b222c"/>
  <path d="M0 500 L400 500 L400 620 L0 620 Z" fill="#121824"/>
  <path d="M0 504 Q100 492 200 504 T400 498 L400 518 L0 518 Z" fill="#dde7f2" opacity="0.22"/>
  <circle class="jb-glow" cx="200" cy="152" r="90" fill="url(#jb-lglow)"/>
  <line x1="200" y1="112" x2="200" y2="128" stroke="#c89e4c" stroke-width="3"/>
  <rect x="180" y="128" width="40" height="8" rx="3" fill="#2f221b"/>
  <ellipse cx="200" cy="158" rx="32" ry="26" fill="#f0b65c" stroke="#9e5a22" stroke-width="2"/>
  <path d="M174 148 Q200 140 226 148 M170 160 Q200 152 230 160 M176 172 Q200 166 224 172" stroke="#a66424" stroke-width="1.3" fill="none" opacity="0.6"/>
  <rect x="182" y="182" width="36" height="7" rx="2" fill="#2f221b"/>
  <circle class="jb-wave" cx="200" cy="352" r="110" fill="none" stroke="#f0cc75" stroke-width="2.5"/>
  <circle class="jb-wave" cx="200" cy="352" r="82" fill="none" stroke="#f7e2a8" stroke-width="1.8"/>
  <g class="jb-bell">
    <rect x="188" y="218" width="24" height="22" rx="6" fill="#3a4547"/>
    <path d="M168 242 Q200 228 232 242 L252 346 L264 416 Q200 434 136 416 L148 346 Z" fill="url(#jb-bronze)" stroke="#7c877d" stroke-width="1.8"/>
    <path d="M150 342 Q200 356 250 342 M141 388 Q200 404 259 388" fill="none" stroke="#a29774" stroke-width="2.6" opacity="0.78"/>
    <circle cx="200" cy="368" r="14" fill="none" stroke="#c8b074" stroke-width="2.6"/>
    <circle cx="200" cy="368" r="5" fill="#c8b074"/>
    <g fill="#7d867a" opacity="0.8">
      <circle cx="176" cy="272" r="3"/><circle cx="192" cy="272" r="3"/><circle cx="208" cy="272" r="3"/><circle cx="224" cy="272" r="3"/>
      <circle cx="176" cy="288" r="3"/><circle cx="192" cy="288" r="3"/><circle cx="208" cy="288" r="3"/><circle cx="224" cy="288" r="3"/>
    </g>
  </g>
  <rect x="272" y="362" width="96" height="16" rx="8" fill="#6b442b"/>
  <rect x="266" y="361" width="12" height="18" rx="4" fill="#c79e54"/>
  <rect class="kc-plate" x="122" y="484" width="156" height="28" rx="4" fill="#f7f0df" stroke="#b5924a" stroke-width="1.5"/>
</svg>`,
};
