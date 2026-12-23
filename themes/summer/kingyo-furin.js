export default {
  id: 'kingyo-furin',
  eventId: 'summer',
  isLight: true,
  palette: {
    bg: 'linear-gradient(180deg, #bfe8f2, #f2fbfd)',
    bgSolid: '#bfe8f2',
    accent: '#1678a0',
    cardBg: 'rgba(255, 251, 244, 0.95)',
    cardBorder: 'rgba(22,120,160,0.45)',
    cardText: '#2a2230',
    subText: '#54485a',
    btnBg: '#1678a0',
    btnText: '#ffffff',
    ringColor: '#1678a0',
  },
  particles: { ambient: 'ember', ambientColor: '#1678a0', accentColor: '#e8a53a', burstColors: ['#ffd966', '#ff7b72', '#7ef0d6', '#c79bff'], count: 30 },
  prompts: {
    step1: '風鈴をタップ',
    step2: '贈り物の箱をタップ',
    introLead: 'さんから夏の便りが届きました',
    introGeneric: '風鈴を鳴らして、夏の夜をひらきましょう',
    revealTitle: '暑中お見舞い！',
    revealFromPrefix: '涼しさを添えて、',
  },
  hotspots: [
    { x: 50, y: 21, w: 24, h: 15, label: '風鈴をタップする' },
    { x: 50, y: 76.5, w: 32, h: 16, label: '贈り物の箱をタップして開く' },
  ],
  css: `
.kf12-hero{opacity:0;transform-box:view-box;transform-origin:200px 320px;transform:translateY(130px) scale(.2);transition:opacity .7s ease,transform 1.1s cubic-bezier(.2,1.5,.4,1)}
.kf12-glow{opacity:.15;transition:opacity .7s ease}
.kf12-lamp{opacity:.62;transform-box:view-box;transform-origin:200px 130px;transition:opacity .5s ease,transform .8s cubic-bezier(.2,1.7,.4,1)}
.kf12-lid{transform-box:view-box;transform-origin:200px 444px;transition:transform .7s cubic-bezier(.2,1.5,.4,1)}
.stage-1 .kf12-glow,.stage-2 .kf12-glow{opacity:.85}
.stage-1 .kf12-lamp,.stage-2 .kf12-lamp{opacity:1;transform:scale(1.18)}
.stage-1 .kf12-hero{opacity:.22;transform:translateY(40px) scale(.7)}
.stage-2 .kf12-hero{opacity:1;transform:none}
.stage-2 .kf12-lid{transform:translate(-30px,-58px) rotate(-22deg)}
`,
  svg: `<svg viewBox="0 0 400 620" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="風鈴と季節の風景のイラスト">
<defs><linearGradient id="kf12-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#bfe8f2"/><stop offset="1" stop-color="#f2fbfd"/></linearGradient>
<radialGradient id="kf12-glow"><stop offset="0" stop-color="#fff6c4"/><stop offset="1" stop-color="#fff6c4" stop-opacity="0"/></radialGradient></defs>
<rect x="0" y="0" width="400" height="620" rx="0" fill="url(#kf12-sky)"/>
<path d="M0 250q50-14 100 0t100 0t100 0t100 0" fill="none" stroke="#7cc4dc" stroke-width="3" stroke-linecap="round" opacity="0.6"/><path d="M0 296q50-14 100 0t100 0t100 0t100 0" fill="none" stroke="#7cc4dc" stroke-width="3" stroke-linecap="round" opacity="0.6"/><path d="M0 342q50-14 100 0t100 0t100 0t100 0" fill="none" stroke="#7cc4dc" stroke-width="3" stroke-linecap="round" opacity="0.6"/><path d="M0 388q50-14 100 0t100 0t100 0t100 0" fill="none" stroke="#7cc4dc" stroke-width="3" stroke-linecap="round" opacity="0.6"/><path d="M0 434q50-14 100 0t100 0t100 0t100 0" fill="none" stroke="#7cc4dc" stroke-width="3" stroke-linecap="round" opacity="0.6"/><path d="M0 480q50-14 100 0t100 0t100 0t100 0" fill="none" stroke="#7cc4dc" stroke-width="3" stroke-linecap="round" opacity="0.6"/><path d="M0 526q50-14 100 0t100 0t100 0t100 0" fill="none" stroke="#7cc4dc" stroke-width="3" stroke-linecap="round" opacity="0.6"/>
<g class="kf12-hero"><g transform="translate(140,262) rotate(0) scale(0.9)"><path d="M-60 0Q-20-30 46-16Q66 0 46 16Q-20 30-60 0L-88 22L-76 0L-88-22Z" fill="#e0533f" /><path d="M-20 12Q14 24 44 12Q14 6-20 12Z" fill="#fff" opacity="0.85"/><path d="M-24-12q10 12 0 24M-4-15q10 15 0 30M16-15q10 15 0 30" fill="none" stroke="#fff" stroke-width="2.5" stroke-linecap="round" /><circle cx="44" cy="-4" r="8" fill="#fff"/><circle cx="46" cy="-4" r="4" fill="#1b1b1b"/></g><g transform="translate(400,0) scale(-1,1)"><g transform="translate(128,340) rotate(0) scale(0.75)"><path d="M-60 0Q-20-30 46-16Q66 0 46 16Q-20 30-60 0L-88 22L-76 0L-88-22Z" fill="#e0533f" /><path d="M-20 12Q14 24 44 12Q14 6-20 12Z" fill="#ffd0c4" opacity="0.85"/><path d="M-24-12q10 12 0 24M-4-15q10 15 0 30M16-15q10 15 0 30" fill="none" stroke="#ffd0c4" stroke-width="2.5" stroke-linecap="round" /><circle cx="44" cy="-4" r="8" fill="#fff"/><circle cx="46" cy="-4" r="4" fill="#1b1b1b"/></g><g transform="translate(236,392) rotate(0) scale(0.55)"><path d="M-60 0Q-20-30 46-16Q66 0 46 16Q-20 30-60 0L-88 22L-76 0L-88-22Z" fill="#2b2f3a" /><path d="M-20 12Q14 24 44 12Q14 6-20 12Z" fill="#aaa" opacity="0.85"/><path d="M-24-12q10 12 0 24M-4-15q10 15 0 30M16-15q10 15 0 30" fill="none" stroke="#aaa" stroke-width="2.5" stroke-linecap="round" /><circle cx="44" cy="-4" r="8" fill="#fff"/><circle cx="46" cy="-4" r="4" fill="#1b1b1b"/></g></g><circle cx="43.2" cy="393.8" r="9.7" fill="#fff" opacity="0.85"/><circle cx="154.5" cy="383.9" r="4.8" fill="#fff" opacity="0.85"/><circle cx="143.4" cy="229.7" r="8.1" fill="#fff" opacity="0.85"/><circle cx="247.3" cy="339.2" r="10.9" fill="#fff" opacity="0.85"/><circle cx="311.1" cy="339.1" r="6.9" fill="#fff" opacity="0.85"/><circle cx="344.6" cy="283.9" r="9" fill="#fff" opacity="0.85"/><circle cx="195.9" cy="277.6" r="7.1" fill="#fff" opacity="0.85"/><circle cx="46.5" cy="359.9" r="6" fill="#fff" opacity="0.85"/><circle cx="45.3" cy="311.4" r="10.8" fill="#fff" opacity="0.85"/><circle cx="229.4" cy="335" r="5.4" fill="#fff" opacity="0.85"/><circle cx="332.7" cy="246.3" r="10.7" fill="#fff" opacity="0.85"/><circle cx="312.9" cy="259.9" r="10.3" fill="#fff" opacity="0.85"/><circle cx="282.3" cy="386.7" r="8.9" fill="#fff" opacity="0.85"/><circle cx="261.5" cy="323.2" r="11" fill="#fff" opacity="0.85"/></g>
<circle class="kf12-glow" cx="200" cy="130" r="76" fill="url(#kf12-glow)"/>
<g class="kf12-lamp"><path d="M200 76V100" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" /><path d="M168 138q0-40 32-40t32 40q-32 10-64 0Z" fill="#62b6d9" stroke="#fff" stroke-width="2.5"/><path d="M200 140V162" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" /><rect x="189" y="162" width="22" height="46" rx="3" fill="#e0533f"/><g transform="translate(200,120) rotate(0) scale(0.7)"><g transform="translate(0,0) rotate(0) scale(1)"><circle cx="0" cy="-11" r="9" fill="#fff"/></g><g transform="translate(0,0) rotate(72) scale(1)"><circle cx="0" cy="-11" r="9" fill="#fff"/></g><g transform="translate(0,0) rotate(144) scale(1)"><circle cx="0" cy="-11" r="9" fill="#fff"/></g><g transform="translate(0,0) rotate(216) scale(1)"><circle cx="0" cy="-11" r="9" fill="#fff"/></g><g transform="translate(0,0) rotate(288) scale(1)"><circle cx="0" cy="-11" r="9" fill="#fff"/></g><circle cx="0" cy="0" r="5" fill="#e0533f"/></g></g>
<ellipse cx="200" cy="516" rx="90" ry="12" fill="#000" opacity="0.2"/>
<rect x="148" y="450" width="104" height="62" rx="8" fill="#1678a0"/><rect x="190" y="450" width="20" height="62" rx="0" fill="#ffd966"/><g class="kf12-lid"><rect x="140" y="434" width="120" height="20" rx="5" fill="#2390bb"/><rect x="190" y="434" width="20" height="20" rx="0" fill="#ffd966"/><path d="M200 434C172 408 156 430 186 434Z" fill="#ffd966" /><path d="M200 434C228 408 244 430 214 434Z" fill="#ffd966" /></g>
</svg>`,
};
