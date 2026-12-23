export default {
  id: 'simple-letter',
  eventId: 'autumn-thanks',
  isLight: true,
  palette: {
    bg: 'linear-gradient(180deg, #fbf6ee, #efe1cc)',
    bgSolid: '#fbf6ee',
    accent: '#8a3b1c',
    cardBg: 'rgba(255, 251, 244, 0.95)',
    cardBorder: 'rgba(138,59,28,0.45)',
    cardText: '#2a2230',
    subText: '#54485a',
    btnBg: '#8a3b1c',
    btnText: '#ffffff',
    ringColor: '#8a3b1c',
  },
  particles: { ambient: 'petal', ambientColor: '#8a3b1c', accentColor: '#e8a53a', burstColors: ['#ffd966', '#ff7b72', '#7ef0d6', '#c79bff'], count: 30 },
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
.sl13-hero{opacity:0;transform-box:view-box;transform-origin:200px 320px;transform:translateY(130px) scale(.2);transition:opacity .7s ease,transform 1.1s cubic-bezier(.2,1.5,.4,1)}
.sl13-glow{opacity:.15;transition:opacity .7s ease}
.sl13-lamp{opacity:.62;transform-box:view-box;transform-origin:200px 130px;transition:opacity .5s ease,transform .8s cubic-bezier(.2,1.7,.4,1)}
.sl13-lid{transform-box:view-box;transform-origin:200px 444px;transition:transform .7s cubic-bezier(.2,1.5,.4,1)}
.stage-1 .sl13-glow,.stage-2 .sl13-glow{opacity:.85}
.stage-1 .sl13-lamp,.stage-2 .sl13-lamp{opacity:1;transform:scale(1.18)}
.stage-1 .sl13-hero{opacity:.22;transform:translateY(40px) scale(.7)}
.stage-2 .sl13-hero{opacity:1;transform:none}
.stage-2 .sl13-lid{transform:translate(-30px,-58px) rotate(-22deg)}
`,
  svg: `<svg viewBox="0 0 400 620" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="紅葉の葉と季節の風景のイラスト">
<defs><linearGradient id="sl13-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fbf6ee"/><stop offset="1" stop-color="#efe1cc"/></linearGradient>
<radialGradient id="sl13-glow"><stop offset="0" stop-color="#fff6c4"/><stop offset="1" stop-color="#fff6c4" stop-opacity="0"/></radialGradient></defs>
<rect x="0" y="0" width="400" height="620" rx="0" fill="url(#sl13-sky)"/>
<path d="M-10 190Q120 160 190 205M410 170Q300 190 240 150" fill="none" stroke="#8a6a48" stroke-width="5" stroke-linecap="round" /><path d="M0 478Q100 462 200 472T400 464V620H0Z" fill="#e0cdb0" />
<g class="sl13-hero"><g transform="translate(96,214) rotate(-80) scale(1.1)"><path d="M0-30L7-11L20-18L17-3L32-5L22 9L31 16L9 18L11 26L1 22L0 36L-1 22L-11 26L-9 18L-31 16L-22 9L-32-5L-17-3L-20-18L-7-11Z" fill="#c4532d" /></g><g transform="translate(152,262) rotate(-43) scale(0.8)"><path d="M0-30L7-11L20-18L17-3L32-5L22 9L31 16L9 18L11 26L1 22L0 36L-1 22L-11 26L-9 18L-31 16L-22 9L-32-5L-17-3L-20-18L-7-11Z" fill="#e08a3a" /></g><g transform="translate(296,190) rotate(-6) scale(1.2)"><path d="M0-30L7-11L20-18L17-3L32-5L22 9L31 16L9 18L11 26L1 22L0 36L-1 22L-11 26L-9 18L-31 16L-22 9L-32-5L-17-3L-20-18L-7-11Z" fill="#b23a2a" /></g><g transform="translate(256,262) rotate(31) scale(0.75)"><path d="M0-30L7-11L20-18L17-3L32-5L22 9L31 16L9 18L11 26L1 22L0 36L-1 22L-11 26L-9 18L-31 16L-22 9L-32-5L-17-3L-20-18L-7-11Z" fill="#d9a23a" /></g><g transform="translate(130,376) rotate(68) scale(1.4)"><path d="M0-30L7-11L20-18L17-3L32-5L22 9L31 16L9 18L11 26L1 22L0 36L-1 22L-11 26L-9 18L-31 16L-22 9L-32-5L-17-3L-20-18L-7-11Z" fill="#d96a2f" /></g><g transform="translate(268,366) rotate(105) scale(1.6)"><path d="M0-30L7-11L20-18L17-3L32-5L22 9L31 16L9 18L11 26L1 22L0 36L-1 22L-11 26L-9 18L-31 16L-22 9L-32-5L-17-3L-20-18L-7-11Z" fill="#b4432a" /></g><g transform="translate(200,320) rotate(142) scale(2.3)"><path d="M0-30L7-11L20-18L17-3L32-5L22 9L31 16L9 18L11 26L1 22L0 36L-1 22L-11 26L-9 18L-31 16L-22 9L-32-5L-17-3L-20-18L-7-11Z" fill="#e2602f" /></g></g>
<circle class="sl13-glow" cx="200" cy="130" r="76" fill="url(#sl13-glow)"/>
<g class="sl13-lamp"><g transform="translate(200,130) rotate(0) scale(1.15)"><path d="M0-30L7-11L20-18L17-3L32-5L22 9L31 16L9 18L11 26L1 22L0 36L-1 22L-11 26L-9 18L-31 16L-22 9L-32-5L-17-3L-20-18L-7-11Z" fill="#c4532d" /></g></g>
<ellipse cx="200" cy="516" rx="90" ry="12" fill="#000" opacity="0.2"/>
<rect x="148" y="450" width="104" height="62" rx="8" fill="#6b5137"/><rect x="190" y="450" width="20" height="62" rx="0" fill="#f2d394"/><g class="sl13-lid"><rect x="140" y="434" width="120" height="20" rx="5" fill="#826446"/><rect x="190" y="434" width="20" height="20" rx="0" fill="#f2d394"/><path d="M200 434C172 408 156 430 186 434Z" fill="#f2d394" /><path d="M200 434C228 408 244 430 214 434Z" fill="#f2d394" /></g>
</svg>`,
};
