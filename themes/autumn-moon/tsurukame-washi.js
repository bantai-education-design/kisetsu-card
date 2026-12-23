export default {
  id: 'tsurukame-washi',
  eventId: 'autumn-moon',
  isLight: true,
  palette: {
    bg: 'linear-gradient(180deg, #f3ead8, #e6d3ae)',
    bgSolid: '#f3ead8',
    accent: '#9a5b1e',
    cardBg: 'rgba(255, 251, 244, 0.95)',
    cardBorder: 'rgba(154,91,30,0.45)',
    cardText: '#2a2230',
    subText: '#54485a',
    btnBg: '#9a5b1e',
    btnText: '#ffffff',
    ringColor: '#9a5b1e',
  },
  particles: { ambient: 'gold', ambientColor: '#9a5b1e', accentColor: '#e8a53a', burstColors: ['#ffd966', '#ff7b72', '#7ef0d6', '#c79bff'], count: 30 },
  prompts: {
    step1: '満月をタップ',
    step2: '贈り物の箱をタップ',
    introLead: 'さんから秋の便りが届きました',
    introGeneric: '満月に光をともしてみましょう',
    revealTitle: 'いつもありがとう',
    revealFromPrefix: '感謝を込めて、',
  },
  hotspots: [
    { x: 50, y: 21, w: 24, h: 15, label: '満月をタップする' },
    { x: 50, y: 76.5, w: 32, h: 16, label: '贈り物の箱をタップして開く' },
  ],
  css: `
.tw15-hero{opacity:0;transform-box:view-box;transform-origin:200px 320px;transform:translateY(130px) scale(.2);transition:opacity .7s ease,transform 1.1s cubic-bezier(.2,1.5,.4,1)}
.tw15-glow{opacity:.15;transition:opacity .7s ease}
.tw15-lamp{opacity:.62;transform-box:view-box;transform-origin:200px 130px;transition:opacity .5s ease,transform .8s cubic-bezier(.2,1.7,.4,1)}
.tw15-lid{transform-box:view-box;transform-origin:200px 444px;transition:transform .7s cubic-bezier(.2,1.5,.4,1)}
.stage-1 .tw15-glow,.stage-2 .tw15-glow{opacity:.85}
.stage-1 .tw15-lamp,.stage-2 .tw15-lamp{opacity:1;transform:scale(1.18)}
.stage-1 .tw15-hero{opacity:.22;transform:translateY(40px) scale(.7)}
.stage-2 .tw15-hero{opacity:1;transform:none}
.stage-2 .tw15-lid{transform:translate(-30px,-58px) rotate(-22deg)}
`,
  svg: `<svg viewBox="0 0 400 620" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="満月と季節の風景のイラスト">
<defs><linearGradient id="tw15-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f3ead8"/><stop offset="1" stop-color="#e6d3ae"/></linearGradient>
<radialGradient id="tw15-glow"><stop offset="0" stop-color="#fff6c4"/><stop offset="1" stop-color="#fff6c4" stop-opacity="0"/></radialGradient></defs>
<rect x="0" y="0" width="400" height="620" rx="0" fill="url(#tw15-sky)"/>
<path d="M-20 420q25-30 50 0t50 0" fill="none" stroke="#b89a5e" stroke-width="2.5" stroke-linecap="round" /><path d="M80 420q25-30 50 0t50 0" fill="none" stroke="#b89a5e" stroke-width="2.5" stroke-linecap="round" /><path d="M180 420q25-30 50 0t50 0" fill="none" stroke="#b89a5e" stroke-width="2.5" stroke-linecap="round" /><path d="M280 420q25-30 50 0t50 0" fill="none" stroke="#b89a5e" stroke-width="2.5" stroke-linecap="round" /><path d="M380 420q25-30 50 0t50 0" fill="none" stroke="#b89a5e" stroke-width="2.5" stroke-linecap="round" /><path d="M0 466Q100 448 200 460T400 452V620H0Z" fill="#c9b98a" />
<g class="tw15-hero"><g transform="translate(150,246) rotate(0) scale(1.35)"><path d="M-70-8Q-30-30-4 4Q10-44 66-56Q48-4 16 14L-12 34L-10 12Q-42 6-70-8Z" fill="#fff" stroke="#c99528" stroke-width="2"/><circle cx="-58" cy="-9" r="5" fill="#d9402f"/></g><g transform="translate(268,300) rotate(0) scale(0.9)"><path d="M-70-8Q-30-30-4 4Q10-44 66-56Q48-4 16 14L-12 34L-10 12Q-42 6-70-8Z" fill="#fff" stroke="#c99528" stroke-width="2"/><circle cx="-58" cy="-9" r="5" fill="#d9402f"/></g><g transform="translate(196,376) rotate(0) scale(1.2)"><ellipse cx="0" cy="0" rx="56" ry="36" fill="#4f8a5c" stroke="#e8b84a" stroke-width="4"/><path d="M-20-22L0-8L20-22M0-8V16L-24 28M0 16L24 28" fill="none" stroke="#e8b84a" stroke-width="3" stroke-linecap="round" /><circle cx="68" cy="2" r="17" fill="#6fae72"/><circle cx="73" cy="-3" r="3" fill="#222"/><path d="M-54 6l-20 8 22 8Z" fill="#6fae72" /></g></g>
<circle class="tw15-glow" cx="200" cy="130" r="76" fill="url(#tw15-glow)"/>
<g class="tw15-lamp"><circle cx="200" cy="130" r="60.8" fill="#e8b84a" opacity="0.16"/><circle cx="200" cy="130" r="44.8" fill="#e8b84a" opacity="0.22"/><circle cx="200" cy="130" r="32" fill="#e8b84a"/></g>
<ellipse cx="200" cy="516" rx="90" ry="12" fill="#000" opacity="0.2"/>
<rect x="148" y="450" width="104" height="62" rx="8" fill="#8a2f2a"/><rect x="190" y="450" width="20" height="62" rx="0" fill="#e8c46a"/><g class="tw15-lid"><rect x="140" y="434" width="120" height="20" rx="5" fill="#a63b34"/><rect x="190" y="434" width="20" height="20" rx="0" fill="#e8c46a"/><path d="M200 434C172 408 156 430 186 434Z" fill="#e8c46a" /><path d="M200 434C228 408 244 430 214 434Z" fill="#e8c46a" /></g>
</svg>`,
};
