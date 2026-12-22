export default {
  id: 'washi-musubi',
  eventId: 'new-years-eve',
  name: '和紙と水引',
  styleLabel: '和モダン・上質',
  isLight: true,
  palette: {
    bg: 'radial-gradient(ellipse at 50% 24%, #fffaf0 0%, #f4ebda 58%, #e6d9c2 100%)',
    bgSolid: '#f4ebda',
    accent: '#9f2c27',
    cardBg: 'rgba(255, 251, 244, 0.94)',
    cardBorder: 'rgba(181, 146, 74, 0.55)',
    cardText: '#1c2b3d',
    subText: '#55606e',
    btnBg: '#9f2c27',
    btnText: '#ffffff',
    ringColor: '#b58939',
  },
  particles: {
    ambient: 'gold',
    ambientColor: '#c8a256',
    accentColor: '#d97a66',
    burstColors: ['#c89b3c', '#b93b32', '#e8c474', '#fff5de'],
    count: 30,
  },
  prompts: {
    step1: '金の水引をタップ',
    step2: '祝いの包みをタップ',
    senderTagPrefix: '送り主：',
    introLead: 'さんから感謝の結びが届きました',
    introGeneric: '水引をタップして、一年の感謝をほどいてみましょう',
    revealTitle: '一年の感謝をこめて',
    revealFromPrefix: '心をこめて、',
  },
  hotspots: [
    { x: 50, y: 31, w: 32, h: 17, label: '金の水引をタップする' },
    { x: 50, y: 69, w: 36, h: 20, label: '和紙の包みをタップして開く' },
  ],
  stageTag: { x: 50, y: 75.8, maxW: 136, color: '#2b2016', showAtStage: 0 },
  css: `
    .wm-knot { transform-origin: 200px 192px; transition: transform 0.75s cubic-bezier(0.22,1,0.36,1); }
    .wm-gold-arc { opacity: 0.28; transition: opacity 0.8s ease; }
    .wm-seal { transition: transform 0.7s ease, opacity 0.6s ease; transform-origin: 200px 426px; }
    .stage-1 .wm-knot, .stage-2 .wm-knot { transform: scale(1.08); }
    .stage-1 .wm-gold-arc, .stage-2 .wm-gold-arc { opacity: 0.92; }
    .stage-2 .wm-seal { transform: translateY(-22px) scale(0.92); opacity: 0.45; }
  `,
  svg: `<svg viewBox="0 0 400 620" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="和紙と紅白金の水引の包み">
  <defs>
    <linearGradient id="wm-bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#fbf6ea"/><stop offset="100%" stop-color="#e8dac2"/>
    </linearGradient>
    <linearGradient id="wm-gold" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#a57c2e"/><stop offset="50%" stop-color="#e5c36c"/><stop offset="100%" stop-color="#9c7224"/>
    </linearGradient>
  </defs>
  <rect width="400" height="620" fill="url(#wm-bg)"/>
  <g class="wm-gold-arc" fill="none" stroke="url(#wm-gold)" stroke-width="2">
    <circle cx="200" cy="192" r="108" stroke-dasharray="6 7"/>
    <circle cx="200" cy="192" r="134" opacity="0.5"/>
  </g>
  <rect x="28" y="34" width="344" height="552" rx="10" fill="none" stroke="#c8ad74" stroke-width="2"/>
  <rect x="36" y="42" width="328" height="536" rx="7" fill="none" stroke="#d8c398" stroke-width="1"/>
  <g fill="#d5bc8a" opacity="0.35">
    <circle cx="72" cy="84" r="18"/><circle cx="328" cy="542" r="22"/><circle cx="336" cy="96" r="10"/>
  </g>
  <g class="wm-knot">
    <path d="M90 192 C140 120 185 170 200 192 C215 170 260 120 310 192" fill="none" stroke="#a62e29" stroke-width="9" stroke-linecap="round"/>
    <path d="M104 204 C146 140 186 178 200 196 C214 178 254 140 296 204" fill="none" stroke="url(#wm-gold)" stroke-width="6" stroke-linecap="round"/>
    <path d="M116 218 C154 158 188 188 200 202 C212 188 246 158 284 218" fill="none" stroke="#f8f2e6" stroke-width="5" stroke-linecap="round"/>
    <path d="M200 192 C164 236 126 248 92 246" fill="none" stroke="#a62e29" stroke-width="6" stroke-linecap="round"/>
    <path d="M200 192 C236 236 274 248 308 246" fill="none" stroke="#a62e29" stroke-width="6" stroke-linecap="round"/>
    <circle cx="200" cy="194" r="15" fill="#9f2c27" stroke="#e5c36c" stroke-width="3"/>
    <circle cx="200" cy="194" r="6" fill="#e5c36c"/>
  </g>
  <g>
    <rect x="92" y="346" width="216" height="160" rx="8" fill="#fffdf8" stroke="#c7a96c" stroke-width="2.5"/>
    <path d="M92 346 L200 426 L308 346" fill="#f5ebda" stroke="#c7a96c" stroke-width="2"/>
    <line x1="92" y1="398" x2="308" y2="398" stroke="#a62e29" stroke-width="3.5" opacity="0.82"/>
    <line x1="92" y1="406" x2="308" y2="406" stroke="url(#wm-gold)" stroke-width="2.5"/>
    <g class="wm-seal">
      <polygon points="200,378 228,402 200,426 172,402" fill="#a62e29" stroke="#e5c36c" stroke-width="2"/>
      <polygon points="200,388 214,402 200,416 186,402" fill="#fffaf0"/>
    </g>
    <rect class="kc-plate" x="118" y="454" width="164" height="32" rx="4" fill="#f7f0df" stroke="#c7a96c" stroke-width="1.2"/>
  </g>
  <g fill="#a62e29" opacity="0.72">
    <path d="M68 518 Q76 498 86 518 Q76 534 68 518 Z"/>
    <path d="M314 114 Q322 94 332 114 Q322 130 314 114 Z"/>
  </g>
</svg>`,
};
