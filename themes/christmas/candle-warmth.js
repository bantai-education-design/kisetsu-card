export default {
  id: 'candle-warmth',
  eventId: 'christmas',
  name: 'キャンドル暖炉',
  styleLabel: '和モダン・上質',
  palette: {
    bg: 'radial-gradient(ellipse at 50% 34%, #5c271c 0%, #341614 55%, #1d0c0d 100%)',
    bgSolid: '#1d0c0d',
    accent: '#f6d280',
    cardBg: 'rgba(34, 15, 14, 0.92)',
    cardBorder: 'rgba(246, 210, 128, 0.44)',
    cardText: '#fcf5eb',
    subText: '#e6cfc0',
    btnBg: '#a63429',
    btnText: '#ffffff',
    ringColor: '#f6d280',
  },
  particles: {
    ambient: 'ember',
    ambientColor: '#ffd991',
    accentColor: '#fff0c4',
    burstColors: ['#ffe299', '#f7b267', '#ffd6ba', '#fff6dc'],
    count: 34,
  },
  prompts: {
    step1: 'キャンドルの炎をタップ',
    step2: 'リボンの封筒をタップ',
    senderTagPrefix: '送り主：',
    introLead: 'さんから温かい聖夜の便りが届きました',
    introGeneric: 'キャンドルをタップして、聖夜の明かりをともしましょう',
    revealTitle: '心温まるクリスマスを',
    revealFromPrefix: '感謝をこめて、',
  },
  artHotspots: [
    { x: 50, y: 10, w: 24, h: 14, label: '星をタップして明かりを灯す' },
    { x: 50, y: 87, w: 34, h: 16, label: '贈り物をタップして開く' },
  ],
  artPrompts: ['星をタップ', '贈り物をタップ'],
  hotspots: [
    { x: 50, y: 31.5, w: 22, h: 16, label: 'キャンドルの炎をタップして灯りを広げる' },
    { x: 50, y: 76.5, w: 38, h: 16, label: 'リボンの封筒をタップして開く' },
  ],
  stageTag: { x: 50, y: 76.5, maxW: 136, color: '#5c2818', showAtStage: 1 },
  css: `
    .cw-room-glow { opacity: 0.25; transform-origin: 200px 195px; transform: scale(0.75); transition: opacity 0.9s ease, transform 0.9s ease; }
    .cw-flame { transform-origin: 200px 218px; transform: scale(0.68); opacity: 0.65; transition: transform 0.6s ease, opacity 0.6s ease; }
    .cw-flap { transform-origin: 200px 440px; transition: transform 0.7s cubic-bezier(0.22,1,0.36,1); }
    .cw-letter { transform: translateY(0); opacity: 0; transition: transform 0.8s cubic-bezier(0.22,1,0.36,1), opacity 0.6s ease; }
    .stage-1 .cw-room-glow, .stage-2 .cw-room-glow { opacity: 1; transform: scale(1.12); }
    .stage-1 .cw-flame, .stage-2 .cw-flame { transform: scale(1.15); opacity: 1; }
    .stage-2 .cw-flap { transform: scaleY(-0.65); }
    .stage-2 .cw-letter { transform: translateY(-28px); opacity: 1; }
    @media (prefers-reduced-motion: no-preference) {
      .stage-1 .cw-flame, .stage-2 .cw-flame { animation: cw-flicker 2.1s ease-in-out infinite; }
    }
    @keyframes cw-flicker { 0%,100%{transform:scale(1.15) rotate(-2deg)} 50%{transform:scale(1.2) rotate(2deg)} }
  `,
  svg: `<svg viewBox="0 0 400 620" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="温かいキャンドルとヒイラギの封筒のイラスト">
  <defs>
    <radialGradient id="cw-halo" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#fff0b5" stop-opacity="0.92"/>
      <stop offset="32%" stop-color="#f2a65a" stop-opacity="0.46"/>
      <stop offset="100%" stop-color="#f2a65a" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="cw-win" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#13253e"/><stop offset="100%" stop-color="#2c4969"/>
    </linearGradient>
    <linearGradient id="cw-wax" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#f0dfbe"/><stop offset="50%" stop-color="#fff7e6"/><stop offset="100%" stop-color="#dfc397"/>
    </linearGradient>
    <linearGradient id="cw-wood" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#603622"/><stop offset="100%" stop-color="#351b12"/>
    </linearGradient>
    <linearGradient id="cw-env" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#fff9ee"/><stop offset="100%" stop-color="#ecdcc2"/>
    </linearGradient>
  </defs>
  <rect width="400" height="620" fill="#2a1312"/>
  <path d="M90 360 L90 155 A110 110 0 0 1 310 155 L310 360 Z" fill="url(#cw-win)" stroke="#7c5032" stroke-width="10"/>
  <g fill="#f0f5fc" opacity="0.65">
    <circle cx="145" cy="145" r="2.2"/><circle cx="242" cy="128" r="1.8"/><circle cx="268" cy="198" r="2.1"/>
    <circle cx="128" cy="222" r="1.7"/><circle cx="204" cy="108" r="1.6"/>
  </g>
  <line x1="200" y1="45" x2="200" y2="360" stroke="#7c5032" stroke-width="7"/>
  <line x1="90" y1="225" x2="310" y2="225" stroke="#7c5032" stroke-width="7"/>
  <circle class="cw-room-glow" cx="200" cy="195" r="190" fill="url(#cw-halo)"/>
  <g transform="translate(200,320)">
    <ellipse cx="0" cy="36" rx="135" ry="18" fill="#1d4d3e"/>
    <ellipse cx="0" cy="34" rx="124" ry="14" fill="#2a6852"/>
    <circle cx="-92" cy="32" r="6" fill="#d14232"/><circle cx="-78" cy="40" r="5" fill="#d14232"/>
    <circle cx="88" cy="32" r="6" fill="#d14232"/><circle cx="72" cy="40" r="5" fill="#d14232"/>
  </g>
  <rect x="0" y="360" width="400" height="260" fill="url(#cw-wood)"/>
  <rect x="0" y="356" width="400" height="10" fill="#855133"/>
  <rect x="166" y="232" width="68" height="118" rx="9" fill="url(#cw-wax)"/>
  <path d="M166 244 Q182 260 198 242 Q216 266 234 242 L234 232 Q200 224 166 232 Z" fill="#fffaf0"/>
  <rect x="197" y="214" width="6" height="20" rx="2" fill="#3a281d"/>
  <ellipse cx="200" cy="350" rx="48" ry="11" fill="#c99a44"/>
  <rect x="185" y="346" width="30" height="12" rx="4" fill="#9f742a"/>
  <g class="cw-flame">
    <path d="M200 162 C222 192 222 218 200 222 C178 218 178 192 200 162 Z" fill="#ffae3d"/>
    <path d="M200 176 C212 196 212 214 200 218 C188 214 188 196 200 176 Z" fill="#fff4bd"/>
  </g>
  <rect x="92" y="286" width="32" height="66" rx="6" fill="url(#cw-wax)"/>
  <path d="M108 258 C119 272 118 286 108 288 C98 286 97 272 108 258 Z" fill="#ffb84d"/>
  <rect x="276" y="294" width="32" height="58" rx="6" fill="url(#cw-wax)"/>
  <path d="M292 266 C303 280 302 294 292 296 C282 294 281 280 292 266 Z" fill="#ffb84d"/>
  <g>
    <rect class="cw-letter" x="122" y="424" width="156" height="72" rx="5" fill="#fffcf5" stroke="#d5b36a" stroke-width="2"/>
    <rect x="108" y="438" width="184" height="86" rx="8" fill="url(#cw-env)" stroke="#c7a158" stroke-width="2"/>
    <path d="M108 438 L200 492 L292 438" fill="none" stroke="#c7a158" stroke-width="2"/>
    <path class="cw-flap" d="M108 438 L200 494 L292 438 Z" fill="#f3e5c9" stroke="#c7a158" stroke-width="2"/>
    <circle cx="200" cy="488" r="15" fill="#b33227"/>
    <circle cx="200" cy="488" r="10" fill="none" stroke="#f6d280" stroke-width="1.5"/>
  </g>
</svg>`,
};
