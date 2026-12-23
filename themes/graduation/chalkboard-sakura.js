export default {
  id: 'chalkboard-sakura',
  eventId: 'graduation',
  name: '黒板と桜',
  styleLabel: '学校現場・温もり',
  palette: {
    bg: 'radial-gradient(ellipse at 50% 24%, #285241 0%, #19382c 58%, #10241c 100%)',
    bgSolid: '#10241c',
    accent: '#ffd98c',
    cardBg: 'rgba(18, 40, 32, 0.93)',
    cardBorder: 'rgba(255, 217, 140, 0.44)',
    cardText: '#fcfaf5',
    subText: '#cfe0d8',
    btnBg: '#c96f53',
    btnText: '#ffffff',
    ringColor: '#ffd98c',
  },
  particles: {
    ambient: 'petal',
    ambientColor: '#f7bfd0',
    accentColor: '#ffe08a',
    burstColors: ['#f7a8c2', '#ffe08a', '#9ee0bf', '#ffffff'],
    count: 34,
  },
  prompts: {
    step1: '黒板の桜をタップ',
    step2: '花束をタップ',
    senderTagPrefix: '送り主：',
    introLead: 'さんから教室の卒業カードが届きました',
    introGeneric: '黒板の桜と花束をタップして、思い出の教室をひらきましょう',
    revealTitle: '新しい一歩を応援しています',
    revealFromPrefix: '感謝と応援をこめて、',
  },
  hotspots: [
    { x: 50, y: 31, w: 36, h: 19, label: '黒板の桜をタップする' },
    { x: 50, y: 69, w: 34, h: 20, label: '花束をタップする' },
  ],
  stageTag: { x: 50, y: 84.2, maxW: 132, color: '#3b2c1a', showAtStage: 0 },
  css: `
    .gcs-chalk { opacity: 0.7; transform-origin: 0 0; transform: scale(0.86); transition: opacity 0.8s ease, transform 0.8s cubic-bezier(0.22,1,0.36,1); }
    .gcs-bouquet { transform-origin: 0 0; transition: transform 0.75s cubic-bezier(0.22,1,0.36,1); }
    .stage-1 .gcs-chalk, .stage-2 .gcs-chalk { opacity: 1; transform: scale(1.1); }
    .stage-2 .gcs-bouquet { transform: translateY(-12px) scale(1.08); }
  `,
  svg: `<svg viewBox="0 0 400 620" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="学校の黒板に描かれた桜と卒業の花束のイラスト">
  <rect width="400" height="620" fill="#1f4435"/>
  <rect x="18" y="24" width="364" height="332" rx="8" fill="#1b3e30" stroke="#9e6d3b" stroke-width="10"/>
  <rect x="12" y="346" width="376" height="18" rx="4" fill="#8b5b2e"/>
  <rect x="54" y="338" width="34" height="8" rx="2" fill="#f7f7f0"/>
  <rect x="96" y="338" width="24" height="8" rx="2" fill="#f7b2c8"/>
  <text x="200" y="96" text-anchor="middle" fill="#fffaf0" font-family="Hiragino Mincho ProN, Yu Mincho, Noto Serif JP, serif" font-size="30" font-weight="700" letter-spacing="8" opacity="0.92">おめでとう</text>
  <g transform="translate(200,192)">
    <g class="gcs-chalk">
      <circle cx="0" cy="-28" r="19" fill="none" stroke="#f9bfd2" stroke-width="4"/>
      <circle cx="27" cy="-9" r="19" fill="none" stroke="#f9bfd2" stroke-width="4"/>
      <circle cx="17" cy="23" r="19" fill="none" stroke="#f9bfd2" stroke-width="4"/>
      <circle cx="-17" cy="23" r="19" fill="none" stroke="#f9bfd2" stroke-width="4"/>
      <circle cx="-27" cy="-9" r="19" fill="none" stroke="#f9bfd2" stroke-width="4"/>
      <circle cx="0" cy="0" r="8" fill="#ffe08a"/>
    </g>
  </g>
  <g fill="#fff8d6" opacity="0.72">
    <circle cx="76" cy="144" r="3"/><circle cx="320" cy="156" r="3"/><circle cx="106" cy="282" r="2.5"/><circle cx="294" cy="274" r="2.5"/>
  </g>
  <g transform="translate(200,432)">
    <g class="gcs-bouquet">
      <polygon points="0,48 -58,-18 58,-18" fill="#ebd6b0" stroke="#b8925a" stroke-width="2"/>
      <circle cx="-30" cy="-22" r="19" fill="#f59ab9"/><circle cx="0" cy="-34" r="22" fill="#f7c6d6"/><circle cx="30" cy="-22" r="19" fill="#ffe08a"/>
      <circle cx="-14" cy="-14" r="14" fill="#e87a9d"/><circle cx="16" cy="-12" r="14" fill="#f5a4bf"/>
      <path d="M-24 14 L24 14" stroke="#c9465a" stroke-width="8" stroke-linecap="round"/>
    </g>
  </g>
  <rect class="kc-plate" x="120" y="508" width="160" height="28" rx="5" fill="#fffaf0" stroke="#c9964c" stroke-width="1.5"/>
</svg>`,
};
