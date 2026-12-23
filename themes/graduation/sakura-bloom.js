export default {
  id: 'sakura-bloom',
  eventId: 'graduation',
  name: '満開の桜',
  styleLabel: '王道・華やか',
  isLight: true,
  palette: {
    bg: 'linear-gradient(180deg, #98c3e6 0%, #d8e9f7 48%, #fcebf0 100%)',
    bgSolid: '#d8e9f7',
    accent: '#b8426b',
    cardBg: 'rgba(255, 251, 253, 0.94)',
    cardBorder: 'rgba(184, 66, 107, 0.34)',
    cardText: '#1c2b3d',
    subText: '#4f5e6e',
    btnBg: '#1e3a5f',
    btnText: '#f6d57a',
    ringColor: '#c94c76',
  },
  particles: {
    ambient: 'petal',
    ambientColor: '#f7b2c8',
    accentColor: '#ffe3a8',
    burstColors: ['#f799b8', '#ffd8e4', '#f6d57a', '#9fcaf0'],
    count: 42,
  },
  prompts: {
    step1: '桜のつぼみをタップ',
    step2: '証書筒をタップ',
    senderTagPrefix: '送り主：',
    introLead: 'さんから卒業のお祝いカードが届きました',
    introGeneric: '桜をタップして満開にし、門出の証書筒をひらきましょう',
    revealTitle: 'ご卒業おめでとうございます',
    revealFromPrefix: '応援をこめて、',
  },
  hotspots: [
    { x: 50, y: 31, w: 50, h: 24, label: '桜を満開にする' },
    { x: 50, y: 69, w: 46, h: 15, label: '証書筒をタップして祝う' },
  ],
  stageTag: { x: 50, y: 84.2, maxW: 132, color: '#1e3a5f', showAtStage: 0 },
  css: `
    .gsb-bloom { transform-origin: 0 0; transform: scale(0.76); opacity: 0.78; transition: transform 0.85s cubic-bezier(0.22,1,0.36,1), opacity 0.6s ease; }
    .gsb-tube { transform-origin: 0 0; transition: transform 0.7s cubic-bezier(0.22,1,0.36,1); }
    .stage-1 .gsb-bloom, .stage-2 .gsb-bloom { transform: scale(1.12); opacity: 1; }
    .stage-2 .gsb-tube { transform: translateY(-10px) scale(1.06); }
  `,
  svg: `<svg viewBox="0 0 400 620" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="青空と満開の桜と卒業証書筒のイラスト">
  <defs>
    <linearGradient id="gsb-sky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#87bae3"/><stop offset="58%" stop-color="#d7eaf8"/><stop offset="100%" stop-color="#fdebf1"/>
    </linearGradient>
    <linearGradient id="gsb-tube" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#2c4469"/><stop offset="50%" stop-color="#182a45"/><stop offset="100%" stop-color="#0e1b2f"/>
    </linearGradient>
  </defs>
  <rect width="400" height="620" fill="url(#gsb-sky)"/>
  <circle cx="326" cy="96" r="44" fill="#fff7d6" opacity="0.72"/>
  <path d="M-10 218 Q110 176 230 198 T410 144" fill="none" stroke="#6d4c3d" stroke-width="10" stroke-linecap="round"/>
  <path d="M120 194 Q170 156 226 122" fill="none" stroke="#6d4c3d" stroke-width="6" stroke-linecap="round"/>
  <g transform="translate(200,192)">
    <g class="gsb-bloom">
      <g fill="#f9bfd2"><circle cx="-78" cy="2" r="24"/><circle cx="-24" cy="-38" r="28"/><circle cx="36" cy="-12" r="26"/><circle cx="88" cy="-38" r="22"/><circle cx="-4" cy="22" r="24"/><circle cx="48" cy="26" r="20"/></g>
      <g fill="#fde3ec"><circle cx="-84" cy="-4" r="14"/><circle cx="-18" cy="-44" r="16"/><circle cx="42" cy="-18" r="15"/><circle cx="94" cy="-42" r="12"/><circle cx="-8" cy="16" r="14"/></g>
      <g fill="#e06f95"><circle cx="-78" cy="2" r="4"/><circle cx="-24" cy="-38" r="4.5"/><circle cx="36" cy="-12" r="4"/><circle cx="88" cy="-38" r="3.5"/><circle cx="-4" cy="22" r="4"/></g>
    </g>
  </g>
  <g fill="#f5a9c4" opacity="0.78">
    <ellipse cx="86" cy="304" rx="8" ry="4" transform="rotate(-24 86 304)"/>
    <ellipse cx="308" cy="288" rx="8" ry="4" transform="rotate(28 308 288)"/>
    <ellipse cx="144" cy="340" rx="7" ry="3.5" transform="rotate(18 144 340)"/>
    <ellipse cx="268" cy="356" rx="8" ry="4" transform="rotate(-15 268 356)"/>
  </g>
  <g transform="translate(200,428)">
    <g class="gsb-tube">
      <rect x="-112" y="-22" width="224" height="44" rx="22" fill="url(#gsb-tube)" stroke="#c8a256" stroke-width="2.5"/>
      <ellipse cx="94" cy="0" rx="18" ry="22" fill="#2c4469" stroke="#e8c470" stroke-width="2"/>
      <rect x="-18" y="-24" width="36" height="48" fill="#c9465a"/>
      <rect x="-4" y="-24" width="8" height="48" fill="#f6d57a"/>
      <path d="M0 -24 C-28 -52 -52 -32 -12 -24 Z" fill="#c9465a"/>
      <path d="M0 -24 C28 -52 52 -32 12 -24 Z" fill="#c9465a"/>
    </g>
  </g>
  <rect class="kc-plate" x="120" y="508" width="160" height="28" rx="5" fill="#fffdf9" stroke="#c894a8" stroke-width="1.5"/>
</svg>`,
};
