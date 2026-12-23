export default {
  id: 'warm-thanks',
  eventId: 'autumn-thanks',
  isLight: true,
  palette: {
    bg: 'linear-gradient(180deg, #f7e3c8, #f2b98a)',
    bgSolid: '#f7e3c8',
    accent: '#9c3d14',
    cardBg: 'rgba(255, 251, 244, 0.95)',
    cardBorder: 'rgba(156,61,20,0.45)',
    cardText: '#2a2230',
    subText: '#54485a',
    btnBg: '#9c3d14',
    btnText: '#ffffff',
    ringColor: '#9c3d14',
  },
  particles: { ambient: 'petal', ambientColor: '#9c3d14', accentColor: '#e8a53a', burstColors: ['#ffd966', '#ff7b72', '#7ef0d6', '#c79bff'], count: 30 },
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
.wt11-hero{opacity:0;transform-box:view-box;transform-origin:200px 320px;transform:translateY(130px) scale(.2);transition:opacity .7s ease,transform 1.1s cubic-bezier(.2,1.5,.4,1)}
.wt11-glow{opacity:.15;transition:opacity .7s ease}
.wt11-lamp{opacity:.62;transform-box:view-box;transform-origin:200px 130px;transition:opacity .5s ease,transform .8s cubic-bezier(.2,1.7,.4,1)}
.wt11-lid{transform-box:view-box;transform-origin:200px 444px;transition:transform .7s cubic-bezier(.2,1.5,.4,1)}
.stage-1 .wt11-glow,.stage-2 .wt11-glow{opacity:.85}
.stage-1 .wt11-lamp,.stage-2 .wt11-lamp{opacity:1;transform:scale(1.18)}
.stage-1 .wt11-hero{opacity:.22;transform:translateY(40px) scale(.7)}
.stage-2 .wt11-hero{opacity:1;transform:none}
.stage-2 .wt11-lid{transform:translate(-30px,-58px) rotate(-22deg)}
`,
  svg: `<svg viewBox="0 0 400 620" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="紅葉の葉と季節の風景のイラスト">
<defs><linearGradient id="wt11-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f7e3c8"/><stop offset="1" stop-color="#f2b98a"/></linearGradient>
<radialGradient id="wt11-glow"><stop offset="0" stop-color="#fff6c4"/><stop offset="1" stop-color="#fff6c4" stop-opacity="0"/></radialGradient></defs>
<rect x="0" y="0" width="400" height="620" rx="0" fill="url(#wt11-sky)"/>
<path d="M0 430Q100 394 200 424T400 416V620H0Z" fill="#d9844a" /><path d="M0 476Q100 452 200 470T400 462V620H0Z" fill="#a9552d" />
<g class="wt11-hero"><g transform="translate(200,312) rotate(0) scale(1.2)"><rect x="-92" y="-58" width="184" height="122" rx="10" fill="#fffaf0"/><path d="M-88-52L0 16L88-52" fill="none" stroke="#d9a66a" stroke-width="3" stroke-linecap="round" /><path d="M0 40C-34 16-18-8 0 10C18-8 34 16 0 40Z" fill="#d9453c" /></g><g transform="translate(84,240) rotate(-20) scale(1.3)"><path d="M0-30L7-11L20-18L17-3L32-5L22 9L31 16L9 18L11 26L1 22L0 36L-1 22L-11 26L-9 18L-31 16L-22 9L-32-5L-17-3L-20-18L-7-11Z" fill="#e2572f" /></g><g transform="translate(322,380) rotate(24) scale(1.5)"><path d="M0-30L7-11L20-18L17-3L32-5L22 9L31 16L9 18L11 26L1 22L0 36L-1 22L-11 26L-9 18L-31 16L-22 9L-32-5L-17-3L-20-18L-7-11Z" fill="#f0902f" /></g><g transform="translate(312,224) rotate(12) scale(0.9)"><path d="M0-30L7-11L20-18L17-3L32-5L22 9L31 16L9 18L11 26L1 22L0 36L-1 22L-11 26L-9 18L-31 16L-22 9L-32-5L-17-3L-20-18L-7-11Z" fill="#c9382e" /></g><g transform="translate(92,392) rotate(-30) scale(0.9)"><path d="M0-30L7-11L20-18L17-3L32-5L22 9L31 16L9 18L11 26L1 22L0 36L-1 22L-11 26L-9 18L-31 16L-22 9L-32-5L-17-3L-20-18L-7-11Z" fill="#f2b23a" /></g></g>
<circle class="wt11-glow" cx="200" cy="130" r="76" fill="url(#wt11-glow)"/>
<g class="wt11-lamp"><g transform="translate(200,130) rotate(0) scale(1.15)"><path d="M0-30L7-11L20-18L17-3L32-5L22 9L31 16L9 18L11 26L1 22L0 36L-1 22L-11 26L-9 18L-31 16L-22 9L-32-5L-17-3L-20-18L-7-11Z" fill="#d9542b" /></g></g>
<ellipse cx="200" cy="516" rx="90" ry="12" fill="#000" opacity="0.2"/>
<rect x="148" y="450" width="104" height="62" rx="8" fill="#9c4221"/><rect x="190" y="450" width="20" height="62" rx="0" fill="#fff0c8"/><g class="wt11-lid"><rect x="140" y="434" width="120" height="20" rx="5" fill="#b8532d"/><rect x="190" y="434" width="20" height="20" rx="0" fill="#fff0c8"/><path d="M200 434C172 408 156 430 186 434Z" fill="#fff0c8" /><path d="M200 434C228 408 244 430 214 434Z" fill="#fff0c8" /></g>
</svg>`,
};
