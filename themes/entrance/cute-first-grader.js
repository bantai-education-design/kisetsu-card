export default {
  id: 'cute-first-grader',
  eventId: 'entrance',
  name: 'かわいい新一年生',
  styleLabel: 'ほっこり・かわいい',
  isLight: true,
  palette: {
    bg: 'radial-gradient(ellipse at 50% 24%, #fffdf5 0%, #eaf4fd 58%, #f8e5ee 100%)',
    bgSolid: '#eaf4fd',
    accent: '#c9433d',
    cardBg: 'rgba(255, 253, 250, 0.94)',
    cardBorder: 'rgba(201, 67, 61, 0.3)',
    cardText: '#1e2c3d',
    subText: '#536273',
    btnBg: '#d14b42',
    btnText: '#ffffff',
    ringColor: '#e09a2b',
  },
  particles: {
    ambient: 'petal',
    ambientColor: '#f7b2c8',
    accentColor: '#f7d25b',
    burstColors: ['#f7d25b', '#f799b8', '#6cb4ee', '#d94b43'],
    count: 36,
  },
  prompts: {
    step1: '黄色い帽子をタップ',
    step2: 'ランドセルをタップ',
    senderTagPrefix: '送り主：',
    introLead: 'さんから新一年生のお祝いが届きました',
    introGeneric: '帽子とランドセルをタップして、笑顔の新生活を祝いましょう',
    revealTitle: 'ご入学おめでとう！',
    revealFromPrefix: 'たのしい毎日を、',
  },
  hotspots: [
    { x: 50, y: 31, w: 38, h: 17, label: '黄色い帽子をタップする' },
    { x: 50, y: 63, w: 36, h: 24, label: '赤いランドセルをタップする' },
  ],
  stageTag: { x: 50, y: 84.2, maxW: 128, color: '#692622', showAtStage: 0 },
  css: `
    .cfg-hat { transform-origin: 0 0; transition: transform 0.65s cubic-bezier(0.22,1,0.36,1); }
    .cfg-bag { transform-origin: 0 0; transition: transform 0.7s cubic-bezier(0.22,1,0.36,1); }
    .cfg-stars { opacity: 0.25; transform-origin: 0 0; transform: scale(0.8); transition: opacity 0.7s ease, transform 0.75s ease; }
    .stage-1 .cfg-hat, .stage-2 .cfg-hat { transform: translateY(-14px) rotate(-6deg); }
    .stage-1 .cfg-stars, .stage-2 .cfg-stars { opacity: 1; transform: scale(1.1); }
    .stage-2 .cfg-bag { transform: translateY(-8px) scale(1.06); }
  `,
  svg: `<svg viewBox="0 0 400 620" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="黄色い通学帽と赤いランドセルのかわいい入学祝いカード">
  <rect width="400" height="620" fill="#eef6fd"/>
  <path d="M0 456 Q200 426 400 456 L400 620 L0 620 Z" fill="#fcecf2"/>
  <g transform="translate(200,192)">
    <g class="cfg-stars" fill="#f7c844">
      <circle cx="-86" cy="-22" r="9"/><circle cx="88" cy="-18" r="11"/><circle cx="-64" cy="-64" r="7"/><circle cx="66" cy="-58" r="7"/>
    </g>
  </g>
  <g transform="translate(200,198)">
    <g class="cfg-hat">
      <ellipse cx="0" cy="24" rx="74" ry="18" fill="#e6b022"/>
      <path d="M-56 22 C-56 -48 56 -48 56 22 Z" fill="#f7cc3b" stroke="#c99518" stroke-width="2"/>
      <path d="M-74 26 Q0 42 74 26 L66 14 Q0 28 -66 14 Z" fill="#f2bd24"/>
      <circle cx="0" cy="-26" r="8" fill="#e0a91d"/>
    </g>
  </g>
  <g transform="translate(200,388)">
    <g class="cfg-bag">
      <rect x="-78" y="-66" width="156" height="148" rx="22" fill="#d9453c" stroke="#9e241c" stroke-width="3"/>
      <rect x="-66" y="-66" width="132" height="122" rx="18" fill="#e8584e" stroke="#b53129" stroke-width="2"/>
      <line x1="-42" y1="-64" x2="-42" y2="54" stroke="#f7b29c" stroke-width="2.5" stroke-dasharray="6 5" opacity="0.65"/>
      <line x1="42" y1="-64" x2="42" y2="54" stroke="#f7b29c" stroke-width="2.5" stroke-dasharray="6 5" opacity="0.65"/>
      <rect x="-18" y="34" width="36" height="36" rx="8" fill="#f5d27a" stroke="#b88d32" stroke-width="2"/>
      <circle cx="0" cy="52" r="7" fill="#c99528"/>
      <path d="M-40 -66 C-40 -92 40 -92 40 -66" fill="none" stroke="#9e241c" stroke-width="9" stroke-linecap="round"/>
    </g>
  </g>
  <rect class="kc-plate" x="122" y="508" width="156" height="28" rx="5" fill="#fffdf9" stroke="#d4847e" stroke-width="1.5"/>
</svg>`,
};
