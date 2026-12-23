export default {
  id: 'aurora-night',
  eventId: 'christmas',
  name: 'オーロラ聖夜',
  styleLabel: '王道・華やか',
  palette: {
    bg: 'radial-gradient(ellipse at 50% 16%, #174469 0%, #0b2242 46%, #050f24 100%)',
    bgSolid: '#050f24',
    accent: '#ffe08a',
    cardBg: 'rgba(6, 17, 36, 0.90)',
    cardBorder: 'rgba(255, 224, 138, 0.44)',
    cardText: '#f7f9fc',
    subText: '#cad9ec',
    btnBg: '#1b7a4f',
    btnText: '#ffffff',
    ringColor: '#ffe08a',
  },
  particles: {
    ambient: 'snow',
    ambientColor: '#ffffff',
    accentColor: '#ffe08a',
    burstColors: ['#ffe08a', '#fff5cc', '#7ce7cf', '#ffae94'],
    count: 42,
  },
  prompts: {
    step1: 'ツリーの星をタップ',
    step2: '赤いプレゼントをタップ',
    senderTagPrefix: '送り主：',
    introLead: 'さんからクリスマスのカードが届きました',
    introGeneric: '星をタップして、聖夜の灯りをともしましょう',
    revealTitle: 'メリークリスマス！',
    revealFromPrefix: '心をこめて、',
  },
  artHotspots: [
    { x: 50, y: 9, w: 24, h: 14, label: '星をタップして明かりを灯す' },
    { x: 50, y: 86, w: 34, h: 16, label: '贈り物をタップして開く' },
  ],
  artPrompts: ['星をタップ', '贈り物をタップ'],
  hotspots: [
    { x: 50, y: 21, w: 22, h: 14, label: 'ツリーの星をタップして明かりを灯す' },
    { x: 50, y: 76.5, w: 30, h: 16, label: '赤いプレゼントをタップして開く' },
  ],
  stageTag: { x: 50, y: 77.2, maxW: 118, color: '#692116', showAtStage: 1 },
  css: `
    .an-aurora { opacity: 0.42; transition: opacity 0.9s ease, transform 1.2s ease; }
    .an-star-glow { opacity: 0.25; transform-origin: 200px 130px; transform: scale(0.7); transition: opacity 0.7s ease, transform 0.8s cubic-bezier(0.22,1,0.36,1); }
    .an-lights { opacity: 0.22; transition: opacity 0.8s ease; }
    .an-win { fill: #4a5a75; transition: fill 0.7s ease; }
    .an-lid { transform-origin: 200px 440px; transition: transform 0.75s cubic-bezier(0.22,1,0.36,1); }
    .an-beam { opacity: 0; transition: opacity 0.8s ease; }
    .stage-1 .an-aurora, .stage-2 .an-aurora { opacity: 0.88; transform: translateY(-6px); }
    .stage-1 .an-star-glow, .stage-2 .an-star-glow { opacity: 1; transform: scale(1.18); }
    .stage-1 .an-lights, .stage-2 .an-lights { opacity: 1; }
    .stage-1 .an-win, .stage-2 .an-win { fill: #ffd875; }
    .stage-2 .an-lid { transform: translate(-18px, -40px) rotate(-18deg); }
    .stage-2 .an-beam { opacity: 0.85; }
    @media (prefers-reduced-motion: no-preference) {
      .stage-1 .an-lights circle:nth-child(odd), .stage-2 .an-lights circle:nth-child(odd) {
        animation: an-twinkle 1.8s ease-in-out infinite;
      }
      .stage-1 .an-lights circle:nth-child(even), .stage-2 .an-lights circle:nth-child(even) {
        animation: an-twinkle 2.2s ease-in-out 0.6s infinite;
      }
    }
    @keyframes an-twinkle { 0%,100%{opacity:1} 50%{opacity:0.42} }
  `,
  svg: `<svg viewBox="0 0 400 620" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="オーロラとモミの木の聖夜のイラスト">
  <defs>
    <linearGradient id="an-sky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#071630"/><stop offset="55%" stop-color="#10345c"/><stop offset="100%" stop-color="#1e496e"/>
    </linearGradient>
    <linearGradient id="an-aur1" x1="0" y1="0" x2="1" y2="0.4">
      <stop offset="0%" stop-color="#1f9d8c" stop-opacity="0"/>
      <stop offset="35%" stop-color="#3cd2ad" stop-opacity="0.65"/>
      <stop offset="70%" stop-color="#61c7e8" stop-opacity="0.5"/>
      <stop offset="100%" stop-color="#3cd2ad" stop-opacity="0"/>
    </linearGradient>
    <radialGradient id="an-moon" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#fff9db"/><stop offset="70%" stop-color="#f7e3a1" stop-opacity="0.9"/><stop offset="100%" stop-color="#f7e3a1" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="an-starg" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#fffbe0" stop-opacity="0.95"/>
      <stop offset="35%" stop-color="#ffda6b" stop-opacity="0.55"/>
      <stop offset="100%" stop-color="#ffda6b" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="an-tree1" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#1c6855"/><stop offset="100%" stop-color="#0d3d35"/>
    </linearGradient>
    <linearGradient id="an-snow" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#e5f0fb"/><stop offset="100%" stop-color="#a8c2dd"/>
    </linearGradient>
    <linearGradient id="an-gift" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#d23f35"/><stop offset="100%" stop-color="#961e1a"/>
    </linearGradient>
    <linearGradient id="an-beam-g" x1="0" y1="1" x2="0" y2="0">
      <stop offset="0%" stop-color="#ffe699" stop-opacity="0.72"/>
      <stop offset="100%" stop-color="#ffe699" stop-opacity="0"/>
    </linearGradient>
  </defs>
  <rect width="400" height="620" fill="url(#an-sky)"/>
  <g class="an-aurora">
    <path d="M-20 120 Q80 40 190 110 T420 75 L420 220 Q290 155 170 210 T-20 195 Z" fill="url(#an-aur1)"/>
    <path d="M-10 165 Q120 90 250 155 T415 120 L415 245 Q270 190 150 235 T-10 220 Z" fill="url(#an-aur1)" opacity="0.65"/>
  </g>
  <circle cx="322" cy="96" r="56" fill="url(#an-moon)" opacity="0.5"/>
  <circle cx="322" cy="96" r="24" fill="#fff6d0"/>
  <g fill="#fff8dc" opacity="0.82">
    <circle cx="48" cy="64" r="1.8"/><circle cx="96" cy="40" r="1.3"/><circle cx="152" cy="76" r="1.6"/>
    <circle cx="255" cy="52" r="1.4"/><circle cx="62" cy="182" r="1.3"/><circle cx="352" cy="176" r="1.7"/>
    <circle cx="118" cy="144" r="1.2"/><circle cx="290" cy="158" r="1.5"/>
  </g>
  <path d="M0 442 Q90 400 200 426 T400 412 L400 620 L0 620 Z" fill="#16304c"/>
  <g fill="#0e2238">
    <polygon points="34,422 50,358 66,422"/><polygon points="62,428 74,380 86,428"/>
    <polygon points="322,426 338,360 354,426"/><polygon points="354,424 370,374 386,424"/>
  </g>
  <g transform="translate(262,386)">
    <polygon points="0,24 36,0 72,24" fill="#2c3e55"/>
    <path d="M-3 24 Q36 -5 75 24 L68 27 Q36 5 4 27 Z" fill="#dceaf8"/>
    <rect x="8" y="24" width="56" height="32" fill="#3a2c2b"/>
    <rect class="an-win" x="18" y="34" width="14" height="12" rx="1.5"/>
    <rect class="an-win" x="40" y="34" width="14" height="12" rx="1.5"/>
  </g>
  <path d="M0 456 Q110 434 220 454 T400 446 L400 620 L0 620 Z" fill="url(#an-snow)"/>
  <ellipse cx="200" cy="488" rx="112" ry="18" fill="#89a8c8" opacity="0.45"/>
  <rect x="184" y="405" width="32" height="58" rx="4" fill="#593624"/>
  <polygon class="an-beam" points="148,448 252,448 310,165 90,165" fill="url(#an-beam-g)"/>
  <g>
    <path d="M200 132 L272 246 L236 240 L294 330 L248 322 L316 422 Q200 442 84 422 L152 322 L106 330 L164 240 L128 246 Z" fill="url(#an-tree1)"/>
    <path d="M200 132 L248 214 Q200 226 152 214 Z" fill="#257c63" opacity="0.65"/>
    <path d="M138 246 Q200 264 262 246 M116 328 Q200 350 284 328 M94 416 Q200 438 306 416" stroke="#d8ebfa" stroke-width="5" stroke-linecap="round" fill="none" opacity="0.78"/>
    <path d="M150 250 Q200 282 250 250 M122 332 Q200 374 278 332 M104 398 Q200 426 296 398" stroke="#f0ca6d" stroke-width="2.4" fill="none" opacity="0.88"/>
  </g>
  <g class="an-lights">
    <circle cx="176" cy="204" r="5" fill="#ffd966"/><circle cx="226" cy="200" r="4.5" fill="#ff7675"/>
    <circle cx="164" cy="272" r="5.5" fill="#74b9ff"/><circle cx="204" cy="284" r="6" fill="#ffd966"/>
    <circle cx="242" cy="274" r="5.2" fill="#e67e8b"/><circle cx="136" cy="356" r="5.5" fill="#ffd966"/>
    <circle cx="178" cy="368" r="6.2" fill="#ff7675"/><circle cx="226" cy="366" r="5.5" fill="#7ef0d6"/>
    <circle cx="264" cy="354" r="5" fill="#ffd966"/><circle cx="118" cy="408" r="5" fill="#ff9f68"/>
    <circle cx="166" cy="414" r="5.5" fill="#74b9ff"/><circle cx="238" cy="414" r="5.5" fill="#ffd966"/>
    <circle cx="282" cy="406" r="5" fill="#ff7675"/>
  </g>
  <circle class="an-star-glow" cx="200" cy="130" r="62" fill="url(#an-starg)"/>
  <polygon points="200,98 209,120 232,122 214,136 220,158 200,145 180,158 186,136 168,122 191,120" fill="#ffe58f" stroke="#d49c2a" stroke-width="1.5"/>
  <g>
    <rect x="88" y="458" width="50" height="44" rx="4" fill="#2c6f91"/>
    <rect x="108" y="458" width="10" height="44" fill="#f5d27a"/>
    <rect x="84" y="450" width="58" height="12" rx="3" fill="#3a86ab"/>
    <rect x="266" y="462" width="46" height="40" rx="4" fill="#217257"/>
    <rect x="284" y="462" width="10" height="40" fill="#f7e2a3"/>
    <rect x="262" y="454" width="54" height="11" rx="3" fill="#2f8e6e"/>
  </g>
  <g>
    <rect x="148" y="446" width="104" height="64" rx="6" fill="url(#an-gift)"/>
    <rect x="191" y="446" width="18" height="64" fill="#f6d57a"/>
    <rect x="148" y="472" width="104" height="12" fill="#f6d57a" opacity="0.9"/>
    <g class="an-lid">
      <rect x="142" y="432" width="116" height="19" rx="4" fill="#df4c41"/>
      <rect x="191" y="432" width="18" height="19" fill="#ffe08a"/>
      <path d="M200 432 C178 408 158 424 182 432 Z" fill="#ffe08a"/>
      <path d="M200 432 C222 408 242 424 218 432 Z" fill="#ffe08a"/>
    </g>
  </g>
</svg>`,
};
