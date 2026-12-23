export default {
  id: 'autumn-pastel',
  eventId: 'halloween',
  isLight: true,
  palette: {
    bg: 'linear-gradient(180deg, #f9d9c2, #d9cdf0)',
    bgSolid: '#f9d9c2',
    accent: '#a34a12',
    cardBg: 'rgba(255, 251, 244, 0.95)',
    cardBorder: 'rgba(163,74,18,0.45)',
    cardText: '#2a2230',
    subText: '#54485a',
    btnBg: '#a34a12',
    btnText: '#ffffff',
    ringColor: '#a34a12',
  },
  particles: { ambient: 'lantern', ambientColor: '#a34a12', accentColor: '#e8a53a', burstColors: ['#ffd966', '#ff7b72', '#7ef0d6', '#c79bff'], count: 30 },
  prompts: {
    step1: 'ランタンをタップ',
    step2: 'ふしぎな箱をタップ',
    introLead: 'さんから秋の招待状が届きました',
    introGeneric: 'ランタンに灯りをともしてみましょう',
    revealTitle: 'ハッピーハロウィン！',
    revealFromPrefix: 'いたずら心を込めて、',
  },
  hotspots: [
    { x: 50, y: 21, w: 24, h: 15, label: 'ランタンをタップする' },
    { x: 50, y: 76.5, w: 32, h: 16, label: 'ふしぎな箱をタップして開く' },
  ],
  css: `
.ap13-hero{opacity:0;transform-box:view-box;transform-origin:200px 320px;transform:translateY(130px) scale(.2);transition:opacity .7s ease,transform 1.1s cubic-bezier(.2,1.5,.4,1)}
.ap13-glow{opacity:.15;transition:opacity .7s ease}
.ap13-lamp{opacity:.62;transform-box:view-box;transform-origin:200px 130px;transition:opacity .5s ease,transform .8s cubic-bezier(.2,1.7,.4,1)}
.ap13-lid{transform-box:view-box;transform-origin:200px 444px;transition:transform .7s cubic-bezier(.2,1.5,.4,1)}
.stage-1 .ap13-glow,.stage-2 .ap13-glow{opacity:.85}
.stage-1 .ap13-lamp,.stage-2 .ap13-lamp{opacity:1;transform:scale(1.18)}
.stage-1 .ap13-hero{opacity:.22;transform:translateY(40px) scale(.7)}
.stage-2 .ap13-hero{opacity:1;transform:none}
.stage-2 .ap13-lid{transform:translate(-30px,-58px) rotate(-22deg)}
`,
  svg: `<svg viewBox="0 0 400 620" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="ランタンと季節の風景のイラスト">
<defs><linearGradient id="ap13-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f9d9c2"/><stop offset="1" stop-color="#d9cdf0"/></linearGradient>
<radialGradient id="ap13-glow"><stop offset="0" stop-color="#fff6c4"/><stop offset="1" stop-color="#fff6c4" stop-opacity="0"/></radialGradient></defs>
<rect x="0" y="0" width="400" height="620" rx="0" fill="url(#ap13-sky)"/>
<path d="M0 452Q100 426 200 446T400 438V620H0Z" fill="#c7b2df" /><g transform="translate(23.9,168.6) rotate(24.7) scale(0.6)"><path d="M0-30L7-11L20-18L17-3L32-5L22 9L31 16L9 18L11 26L1 22L0 36L-1 22L-11 26L-9 18L-31 16L-22 9L-32-5L-17-3L-20-18L-7-11Z" fill="#e8915a" /></g><g transform="translate(172.6,113.4) rotate(17.9) scale(0.4)"><path d="M0-30L7-11L20-18L17-3L32-5L22 9L31 16L9 18L11 26L1 22L0 36L-1 22L-11 26L-9 18L-31 16L-22 9L-32-5L-17-3L-20-18L-7-11Z" fill="#e8915a" /></g><g transform="translate(133.5,216.3) rotate(-30.4) scale(0.5)"><path d="M0-30L7-11L20-18L17-3L32-5L22 9L31 16L9 18L11 26L1 22L0 36L-1 22L-11 26L-9 18L-31 16L-22 9L-32-5L-17-3L-20-18L-7-11Z" fill="#e8915a" /></g><g transform="translate(111.3,191.4) rotate(-22.5) scale(0.4)"><path d="M0-30L7-11L20-18L17-3L32-5L22 9L31 16L9 18L11 26L1 22L0 36L-1 22L-11 26L-9 18L-31 16L-22 9L-32-5L-17-3L-20-18L-7-11Z" fill="#e8915a" /></g><g transform="translate(72.5,250.6) rotate(11.3) scale(0.5)"><path d="M0-30L7-11L20-18L17-3L32-5L22 9L31 16L9 18L11 26L1 22L0 36L-1 22L-11 26L-9 18L-31 16L-22 9L-32-5L-17-3L-20-18L-7-11Z" fill="#e8915a" /></g><g transform="translate(154.4,254.8) rotate(10.3) scale(0.4)"><path d="M0-30L7-11L20-18L17-3L32-5L22 9L31 16L9 18L11 26L1 22L0 36L-1 22L-11 26L-9 18L-31 16L-22 9L-32-5L-17-3L-20-18L-7-11Z" fill="#e8915a" /></g><g transform="translate(54.1,199.4) rotate(1.8) scale(0.3)"><path d="M0-30L7-11L20-18L17-3L32-5L22 9L31 16L9 18L11 26L1 22L0 36L-1 22L-11 26L-9 18L-31 16L-22 9L-32-5L-17-3L-20-18L-7-11Z" fill="#e8915a" /></g><g transform="translate(140.6,166.3) rotate(37.9) scale(0.3)"><path d="M0-30L7-11L20-18L17-3L32-5L22 9L31 16L9 18L11 26L1 22L0 36L-1 22L-11 26L-9 18L-31 16L-22 9L-32-5L-17-3L-20-18L-7-11Z" fill="#e8915a" /></g><g transform="translate(316.3,68.1) rotate(-39.3) scale(0.4)"><path d="M0-30L7-11L20-18L17-3L32-5L22 9L31 16L9 18L11 26L1 22L0 36L-1 22L-11 26L-9 18L-31 16L-22 9L-32-5L-17-3L-20-18L-7-11Z" fill="#e8915a" /></g><g transform="translate(145.1,54.7) rotate(30.3) scale(0.5)"><path d="M0-30L7-11L20-18L17-3L32-5L22 9L31 16L9 18L11 26L1 22L0 36L-1 22L-11 26L-9 18L-31 16L-22 9L-32-5L-17-3L-20-18L-7-11Z" fill="#e8915a" /></g><g transform="translate(268.5,69) rotate(28.1) scale(0.5)"><path d="M0-30L7-11L20-18L17-3L32-5L22 9L31 16L9 18L11 26L1 22L0 36L-1 22L-11 26L-9 18L-31 16L-22 9L-32-5L-17-3L-20-18L-7-11Z" fill="#e8915a" /></g><g transform="translate(103.5,287.9) rotate(34.7) scale(0.6)"><path d="M0-30L7-11L20-18L17-3L32-5L22 9L31 16L9 18L11 26L1 22L0 36L-1 22L-11 26L-9 18L-31 16L-22 9L-32-5L-17-3L-20-18L-7-11Z" fill="#e8915a" /></g>
<g class="ap13-hero"><g transform="translate(132,340) rotate(0) scale(1.15)"><ellipse cx="-18" cy="0" rx="26" ry="34" fill="#ffa552" /><ellipse cx="18" cy="0" rx="26" ry="34" fill="#ffa552" /><ellipse cx="0" cy="0" rx="28" ry="38" fill="#ffa552" /><rect x="-4" y="-52" width="8" height="16" rx="3" fill="#6a9a52"/><circle cx="-12" cy="-6" r="4" fill="#4a2b1a"/><circle cx="12" cy="-6" r="4" fill="#4a2b1a"/><path d="M-12 10q12 12 24 0" fill="none" stroke="#4a2b1a" stroke-width="3.5" stroke-linecap="round" /></g><g transform="translate(252,330) rotate(0) scale(1.35)"><ellipse cx="-18" cy="0" rx="26" ry="34" fill="#ffbe6b" /><ellipse cx="18" cy="0" rx="26" ry="34" fill="#ffbe6b" /><ellipse cx="0" cy="0" rx="28" ry="38" fill="#ffbe6b" /><rect x="-4" y="-52" width="8" height="16" rx="3" fill="#6a9a52"/><circle cx="-12" cy="-6" r="4" fill="#4a2b1a"/><circle cx="12" cy="-6" r="4" fill="#4a2b1a"/><path d="M-12 10q12 12 24 0" fill="none" stroke="#4a2b1a" stroke-width="3.5" stroke-linecap="round" /></g><g transform="translate(200,248) rotate(0) scale(0.85)"><ellipse cx="-18" cy="0" rx="26" ry="34" fill="#f58f6c" /><ellipse cx="18" cy="0" rx="26" ry="34" fill="#f58f6c" /><ellipse cx="0" cy="0" rx="28" ry="38" fill="#f58f6c" /><rect x="-4" y="-52" width="8" height="16" rx="3" fill="#6a9a52"/><circle cx="-12" cy="-6" r="4" fill="#4a2b1a"/><circle cx="12" cy="-6" r="4" fill="#4a2b1a"/><path d="M-12 10q12 12 24 0" fill="none" stroke="#4a2b1a" stroke-width="3.5" stroke-linecap="round" /></g></g>
<circle class="ap13-glow" cx="200" cy="130" r="76" fill="url(#ap13-glow)"/>
<g class="ap13-lamp"><path d="M200 74V94" fill="none" stroke="#8a5a44" stroke-width="3" stroke-linecap="round" /><rect x="182" y="92" width="36" height="8" rx="3" fill="#8a5a44"/><ellipse cx="200" cy="134" rx="32" ry="36" fill="#ffb26b" /><path d="M184 104q-14 30 0 60M216 104q14 30 0 60M200 99v70" fill="none" stroke="#8a5a44" stroke-width="2" stroke-linecap="round" /><rect x="184" y="168" width="32" height="8" rx="3" fill="#8a5a44"/></g>
<ellipse cx="200" cy="516" rx="90" ry="12" fill="#000" opacity="0.2"/>
<rect x="148" y="450" width="104" height="62" rx="8" fill="#8a6fc2"/><rect x="190" y="450" width="20" height="62" rx="0" fill="#ffd27a"/><g class="ap13-lid"><rect x="140" y="434" width="120" height="20" rx="5" fill="#a084d9"/><rect x="190" y="434" width="20" height="20" rx="0" fill="#ffd27a"/><path d="M200 434C172 408 156 430 186 434Z" fill="#ffd27a" /><path d="M200 434C228 408 244 430 214 434Z" fill="#ffd27a" /></g>
</svg>`,
};
