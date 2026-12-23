export default {
  id: 'momiji-wagara',
  eventId: 'autumn-thanks',
  palette: {
    bg: 'linear-gradient(180deg, #3a1210, #8a2f1f)',
    bgSolid: '#3a1210',
    accent: '#ffd27a',
    cardBg: 'rgba(58,18,16,0.91)',
    cardBorder: 'rgba(255,210,122,0.45)',
    cardText: '#fbf8f2',
    subText: '#dbe2ee',
    btnBg: '#1d6a7a',
    btnText: '#ffffff',
    ringColor: '#ffe08a',
  },
  particles: { ambient: 'petal', ambientColor: '#ffffff', accentColor: '#ffd27a', burstColors: ['#ffd966', '#ff7b72', '#7ef0d6', '#c79bff'], count: 30 },
  prompts: {
    step1: '紅葉の葉をタップ',
    step2: '贈り物の箱をタップ',
    introLead: 'さんから感謝の便りが届きました',
    introGeneric: '紅葉に光をともしてみましょう',
    revealTitle: 'ありがとう！',
    revealFromPrefix: '感謝を込めて、',
  },
  hotspots: [
    { x: 50, y: 21, w: 24, h: 15, label: '紅葉の葉をタップする' },
    { x: 50, y: 76.5, w: 32, h: 16, label: '贈り物の箱をタップして開く' },
  ],
  css: `
.mw13-hero{opacity:0;transform-box:view-box;transform-origin:200px 320px;transform:translateY(130px) scale(.2);transition:opacity .7s ease,transform 1.1s cubic-bezier(.2,1.5,.4,1)}
.mw13-glow{opacity:.15;transition:opacity .7s ease}
.mw13-lamp{opacity:.62;transform-box:view-box;transform-origin:200px 130px;transition:opacity .5s ease,transform .8s cubic-bezier(.2,1.7,.4,1)}
.mw13-lid{transform-box:view-box;transform-origin:200px 444px;transition:transform .7s cubic-bezier(.2,1.5,.4,1)}
.stage-1 .mw13-glow,.stage-2 .mw13-glow{opacity:.85}
.stage-1 .mw13-lamp,.stage-2 .mw13-lamp{opacity:1;transform:scale(1.18)}
.stage-1 .mw13-hero{opacity:.22;transform:translateY(40px) scale(.7)}
.stage-2 .mw13-hero{opacity:1;transform:none}
.stage-2 .mw13-lid{transform:translate(-30px,-58px) rotate(-22deg)}
`,
  svg: `<svg viewBox="0 0 400 620" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="紅葉の葉と季節の風景のイラスト">
<defs><linearGradient id="mw13-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a1210"/><stop offset="1" stop-color="#8a2f1f"/></linearGradient>
<radialGradient id="mw13-glow"><stop offset="0" stop-color="#fff6c4"/><stop offset="1" stop-color="#fff6c4" stop-opacity="0"/></radialGradient></defs>
<rect x="0" y="0" width="400" height="620" rx="0" fill="url(#mw13-sky)"/>
<path d="M-30 460a43 43 0 0 1 86 0" fill="none" stroke="#d9a65a" stroke-width="2" stroke-linecap="round" opacity="0.55"/><path d="M56 460a43 43 0 0 1 86 0" fill="none" stroke="#d9a65a" stroke-width="2" stroke-linecap="round" opacity="0.55"/><path d="M142 460a43 43 0 0 1 86 0" fill="none" stroke="#d9a65a" stroke-width="2" stroke-linecap="round" opacity="0.55"/><path d="M228 460a43 43 0 0 1 86 0" fill="none" stroke="#d9a65a" stroke-width="2" stroke-linecap="round" opacity="0.55"/><path d="M314 460a43 43 0 0 1 86 0" fill="none" stroke="#d9a65a" stroke-width="2" stroke-linecap="round" opacity="0.55"/><path d="M400 460a43 43 0 0 1 86 0" fill="none" stroke="#d9a65a" stroke-width="2" stroke-linecap="round" opacity="0.55"/><path d="M0 470Q100 452 200 464T400 456V620H0Z" fill="#2a0d0c" />
<g class="mw13-hero"><g transform="translate(43.3,350.1) rotate(-49.5) scale(1)"><path d="M0-30L7-11L20-18L17-3L32-5L22 9L31 16L9 18L11 26L1 22L0 36L-1 22L-11 26L-9 18L-31 16L-22 9L-32-5L-17-3L-20-18L-7-11Z" fill="#ff6b35" /></g><g transform="translate(204.8,371.1) rotate(3.9) scale(1)"><path d="M0-30L7-11L20-18L17-3L32-5L22 9L31 16L9 18L11 26L1 22L0 36L-1 22L-11 26L-9 18L-31 16L-22 9L-32-5L-17-3L-20-18L-7-11Z" fill="#ffb03a" /></g><g transform="translate(73.8,259.9) rotate(34.2) scale(0.9)"><path d="M0-30L7-11L20-18L17-3L32-5L22 9L31 16L9 18L11 26L1 22L0 36L-1 22L-11 26L-9 18L-31 16L-22 9L-32-5L-17-3L-20-18L-7-11Z" fill="#e63b2e" /></g><g transform="translate(207,400.6) rotate(-7) scale(1.5)"><path d="M0-30L7-11L20-18L17-3L32-5L22 9L31 16L9 18L11 26L1 22L0 36L-1 22L-11 26L-9 18L-31 16L-22 9L-32-5L-17-3L-20-18L-7-11Z" fill="#ffd166" /></g><g transform="translate(131.6,249.1) rotate(32) scale(0.8)"><path d="M0-30L7-11L20-18L17-3L32-5L22 9L31 16L9 18L11 26L1 22L0 36L-1 22L-11 26L-9 18L-31 16L-22 9L-32-5L-17-3L-20-18L-7-11Z" fill="#ff6b35" /></g><g transform="translate(174.8,207.5) rotate(14.4) scale(0.7)"><path d="M0-30L7-11L20-18L17-3L32-5L22 9L31 16L9 18L11 26L1 22L0 36L-1 22L-11 26L-9 18L-31 16L-22 9L-32-5L-17-3L-20-18L-7-11Z" fill="#ffb03a" /></g><g transform="translate(267.1,367.5) rotate(-11.5) scale(0.7)"><path d="M0-30L7-11L20-18L17-3L32-5L22 9L31 16L9 18L11 26L1 22L0 36L-1 22L-11 26L-9 18L-31 16L-22 9L-32-5L-17-3L-20-18L-7-11Z" fill="#e63b2e" /></g><g transform="translate(183.1,239.8) rotate(-36.1) scale(1.4)"><path d="M0-30L7-11L20-18L17-3L32-5L22 9L31 16L9 18L11 26L1 22L0 36L-1 22L-11 26L-9 18L-31 16L-22 9L-32-5L-17-3L-20-18L-7-11Z" fill="#ffd166" /></g><g transform="translate(212,207.2) rotate(47.4) scale(1.1)"><path d="M0-30L7-11L20-18L17-3L32-5L22 9L31 16L9 18L11 26L1 22L0 36L-1 22L-11 26L-9 18L-31 16L-22 9L-32-5L-17-3L-20-18L-7-11Z" fill="#ff6b35" /></g><g transform="translate(86.1,312.9) rotate(-39.6) scale(0.7)"><path d="M0-30L7-11L20-18L17-3L32-5L22 9L31 16L9 18L11 26L1 22L0 36L-1 22L-11 26L-9 18L-31 16L-22 9L-32-5L-17-3L-20-18L-7-11Z" fill="#ffb03a" /></g><g transform="translate(61.6,381.9) rotate(-5.2) scale(1.2)"><path d="M0-30L7-11L20-18L17-3L32-5L22 9L31 16L9 18L11 26L1 22L0 36L-1 22L-11 26L-9 18L-31 16L-22 9L-32-5L-17-3L-20-18L-7-11Z" fill="#e63b2e" /></g><g transform="translate(109.3,315.9) rotate(46.9) scale(1.3)"><path d="M0-30L7-11L20-18L17-3L32-5L22 9L31 16L9 18L11 26L1 22L0 36L-1 22L-11 26L-9 18L-31 16L-22 9L-32-5L-17-3L-20-18L-7-11Z" fill="#ffd166" /></g><g transform="translate(90.8,322) rotate(-8.7) scale(1.4)"><path d="M0-30L7-11L20-18L17-3L32-5L22 9L31 16L9 18L11 26L1 22L0 36L-1 22L-11 26L-9 18L-31 16L-22 9L-32-5L-17-3L-20-18L-7-11Z" fill="#ff6b35" /></g><g transform="translate(284.6,216.8) rotate(-45.4) scale(0.7)"><path d="M0-30L7-11L20-18L17-3L32-5L22 9L31 16L9 18L11 26L1 22L0 36L-1 22L-11 26L-9 18L-31 16L-22 9L-32-5L-17-3L-20-18L-7-11Z" fill="#ffb03a" /></g><g transform="translate(70.4,219.3) rotate(-8.5) scale(1)"><path d="M0-30L7-11L20-18L17-3L32-5L22 9L31 16L9 18L11 26L1 22L0 36L-1 22L-11 26L-9 18L-31 16L-22 9L-32-5L-17-3L-20-18L-7-11Z" fill="#e63b2e" /></g><g transform="translate(161.4,201.4) rotate(21.1) scale(1.2)"><path d="M0-30L7-11L20-18L17-3L32-5L22 9L31 16L9 18L11 26L1 22L0 36L-1 22L-11 26L-9 18L-31 16L-22 9L-32-5L-17-3L-20-18L-7-11Z" fill="#ffd166" /></g><g transform="translate(123.4,200.2) rotate(-0.8) scale(1)"><path d="M0-30L7-11L20-18L17-3L32-5L22 9L31 16L9 18L11 26L1 22L0 36L-1 22L-11 26L-9 18L-31 16L-22 9L-32-5L-17-3L-20-18L-7-11Z" fill="#ff6b35" /></g><g transform="translate(241.9,406.5) rotate(-43.1) scale(1.4)"><path d="M0-30L7-11L20-18L17-3L32-5L22 9L31 16L9 18L11 26L1 22L0 36L-1 22L-11 26L-9 18L-31 16L-22 9L-32-5L-17-3L-20-18L-7-11Z" fill="#ffb03a" /></g><g transform="translate(348.7,320.9) rotate(34.1) scale(1.1)"><path d="M0-30L7-11L20-18L17-3L32-5L22 9L31 16L9 18L11 26L1 22L0 36L-1 22L-11 26L-9 18L-31 16L-22 9L-32-5L-17-3L-20-18L-7-11Z" fill="#e63b2e" /></g><g transform="translate(238.8,312.5) rotate(39.8) scale(0.9)"><path d="M0-30L7-11L20-18L17-3L32-5L22 9L31 16L9 18L11 26L1 22L0 36L-1 22L-11 26L-9 18L-31 16L-22 9L-32-5L-17-3L-20-18L-7-11Z" fill="#ffd166" /></g><g transform="translate(149.2,306.7) rotate(-27.8) scale(0.7)"><path d="M0-30L7-11L20-18L17-3L32-5L22 9L31 16L9 18L11 26L1 22L0 36L-1 22L-11 26L-9 18L-31 16L-22 9L-32-5L-17-3L-20-18L-7-11Z" fill="#ff6b35" /></g><g transform="translate(50.3,207.4) rotate(-18.3) scale(1.2)"><path d="M0-30L7-11L20-18L17-3L32-5L22 9L31 16L9 18L11 26L1 22L0 36L-1 22L-11 26L-9 18L-31 16L-22 9L-32-5L-17-3L-20-18L-7-11Z" fill="#ffb03a" /></g><g transform="translate(129.6,205.3) rotate(35.4) scale(1.2)"><path d="M0-30L7-11L20-18L17-3L32-5L22 9L31 16L9 18L11 26L1 22L0 36L-1 22L-11 26L-9 18L-31 16L-22 9L-32-5L-17-3L-20-18L-7-11Z" fill="#e63b2e" /></g><g transform="translate(87.4,338) rotate(-4.4) scale(1.5)"><path d="M0-30L7-11L20-18L17-3L32-5L22 9L31 16L9 18L11 26L1 22L0 36L-1 22L-11 26L-9 18L-31 16L-22 9L-32-5L-17-3L-20-18L-7-11Z" fill="#ffd166" /></g><g transform="translate(117.8,315.7) rotate(17.3) scale(1.2)"><path d="M0-30L7-11L20-18L17-3L32-5L22 9L31 16L9 18L11 26L1 22L0 36L-1 22L-11 26L-9 18L-31 16L-22 9L-32-5L-17-3L-20-18L-7-11Z" fill="#ff6b35" /></g><g transform="translate(212.7,286.7) rotate(38.3) scale(1)"><path d="M0-30L7-11L20-18L17-3L32-5L22 9L31 16L9 18L11 26L1 22L0 36L-1 22L-11 26L-9 18L-31 16L-22 9L-32-5L-17-3L-20-18L-7-11Z" fill="#ffb03a" /></g></g>
<circle class="mw13-glow" cx="200" cy="130" r="76" fill="url(#mw13-glow)"/>
<g class="mw13-lamp"><g transform="translate(200,130) rotate(0) scale(1.15)"><path d="M0-30L7-11L20-18L17-3L32-5L22 9L31 16L9 18L11 26L1 22L0 36L-1 22L-11 26L-9 18L-31 16L-22 9L-32-5L-17-3L-20-18L-7-11Z" fill="#ff7a3d" /></g></g>
<ellipse cx="200" cy="516" rx="90" ry="12" fill="#000" opacity="0.2"/>
<rect x="148" y="450" width="104" height="62" rx="8" fill="#2b3a55"/><rect x="190" y="450" width="20" height="62" rx="0" fill="#ffd27a"/><g class="mw13-lid"><rect x="140" y="434" width="120" height="20" rx="5" fill="#3a4d70"/><rect x="190" y="434" width="20" height="20" rx="0" fill="#ffd27a"/><path d="M200 434C172 408 156 430 186 434Z" fill="#ffd27a" /><path d="M200 434C228 408 244 430 214 434Z" fill="#ffd27a" /></g>
</svg>`,
};
