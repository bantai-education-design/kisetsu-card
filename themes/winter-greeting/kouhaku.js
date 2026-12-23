export default {
  id: 'kouhaku',
  eventId: 'winter-greeting',
  palette: {
    bg: 'linear-gradient(180deg, #8e1b22, #d4493c)',
    bgSolid: '#8e1b22',
    accent: '#ffe38e',
    cardBg: 'rgba(142,27,34,0.91)',
    cardBorder: 'rgba(255,227,142,0.45)',
    cardText: '#fbf8f2',
    subText: '#dbe2ee',
    btnBg: '#c22f2f',
    btnText: '#ffffff',
    ringColor: '#ffe08a',
  },
  particles: { ambient: 'snow', ambientColor: '#ffffff', accentColor: '#ffe38e', burstColors: ['#ffd966', '#ff7b72', '#7ef0d6', '#c79bff'], count: 30 },
  prompts: {
    step1: '雪の結晶をタップ',
    step2: '贈り物の箱をタップ',
    introLead: 'さんから冬の便りが届きました',
    introGeneric: '雪の結晶に光をともしてみましょう',
    revealTitle: '祝福を贈ります',
    revealFromPrefix: '心をこめて、',
  },
  hotspots: [
    { x: 50, y: 21, w: 24, h: 15, label: '雪の結晶をタップする' },
    { x: 50, y: 76.5, w: 32, h: 16, label: '贈り物の箱をタップして開く' },
  ],
  css: `
.k7-hero{opacity:0;transform-box:view-box;transform-origin:200px 320px;transform:translateY(130px) scale(.2);transition:opacity .7s ease,transform 1.1s cubic-bezier(.2,1.5,.4,1)}
.k7-glow{opacity:.15;transition:opacity .7s ease}
.k7-lamp{opacity:.62;transform-box:view-box;transform-origin:200px 130px;transition:opacity .5s ease,transform .8s cubic-bezier(.2,1.7,.4,1)}
.k7-lid{transform-box:view-box;transform-origin:200px 444px;transition:transform .7s cubic-bezier(.2,1.5,.4,1)}
.stage-1 .k7-glow,.stage-2 .k7-glow{opacity:.85}
.stage-1 .k7-lamp,.stage-2 .k7-lamp{opacity:1;transform:scale(1.18)}
.stage-1 .k7-hero{opacity:.22;transform:translateY(40px) scale(.7)}
.stage-2 .k7-hero{opacity:1;transform:none}
.stage-2 .k7-lid{transform:translate(-30px,-58px) rotate(-22deg)}
`,
  svg: `<svg viewBox="0 0 400 620" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="雪の結晶と季節の風景のイラスト">
<defs><linearGradient id="k7-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8e1b22"/><stop offset="1" stop-color="#d4493c"/></linearGradient>
<radialGradient id="k7-glow"><stop offset="0" stop-color="#fff6c4"/><stop offset="1" stop-color="#fff6c4" stop-opacity="0"/></radialGradient></defs>
<rect x="0" y="0" width="400" height="620" rx="0" fill="url(#k7-sky)"/>
<circle cx="200" cy="640" r="520" fill="#e9d9bd" opacity="0.16"/><circle cx="200" cy="640" r="458" fill="#c73b33" opacity="0.16"/><circle cx="200" cy="640" r="396" fill="#e9d9bd" opacity="0.16"/><circle cx="200" cy="640" r="334" fill="#c73b33" opacity="0.16"/><circle cx="200" cy="640" r="272" fill="#e9d9bd" opacity="0.16"/><circle cx="200" cy="640" r="210" fill="#c73b33" opacity="0.16"/><circle cx="200" cy="640" r="148" fill="#e9d9bd" opacity="0.16"/><path d="M0 470Q100 454 200 464T400 456V620H0Z" fill="#f8f1e4" />
<g class="k7-hero"><g transform="translate(200,320) rotate(0) scale(1)"><path d="M0 60L-150-30A175 175 0 0 1 150-30Z" fill="#f5cf6b" /><path d="M0 60L-132 -50" fill="none" stroke="#a8641f" stroke-width="2" stroke-linecap="round" /><path d="M0 60L-88 -64" fill="none" stroke="#a8641f" stroke-width="2" stroke-linecap="round" /><path d="M0 60L-44 -78" fill="none" stroke="#a8641f" stroke-width="2" stroke-linecap="round" /><path d="M0 60L0 -92" fill="none" stroke="#a8641f" stroke-width="2" stroke-linecap="round" /><path d="M0 60L44 -78" fill="none" stroke="#a8641f" stroke-width="2" stroke-linecap="round" /><path d="M0 60L88 -64" fill="none" stroke="#a8641f" stroke-width="2" stroke-linecap="round" /><path d="M0 60L132 -50" fill="none" stroke="#a8641f" stroke-width="2" stroke-linecap="round" /><circle cx="0" cy="-34" r="30" fill="#c22f2f"/></g><g transform="translate(120,232) rotate(0) scale(0.8)"><path d="M-70-8Q-30-30-4 4Q10-44 66-56Q48-4 16 14L-12 34L-10 12Q-42 6-70-8Z" fill="#fff" stroke="#c99528" stroke-width="2"/><circle cx="-58" cy="-9" r="5" fill="#d9402f"/></g><g transform="translate(292,210) rotate(0) scale(0.65)"><path d="M-70-8Q-30-30-4 4Q10-44 66-56Q48-4 16 14L-12 34L-10 12Q-42 6-70-8Z" fill="#fff" stroke="#c99528" stroke-width="2"/><circle cx="-58" cy="-9" r="5" fill="#d9402f"/></g></g>
<circle class="k7-glow" cx="200" cy="130" r="76" fill="url(#k7-glow)"/>
<g class="k7-lamp"><g transform="translate(200,130) rotate(0) scale(1)"><g transform="translate(0,0) rotate(0) scale(1)"><path d="M0 0V-36M0-22l-10-9M0-22l10-9" fill="none" stroke="#fff6d6" stroke-width="4.5" stroke-linecap="round" /></g><g transform="translate(0,0) rotate(60) scale(1)"><path d="M0 0V-36M0-22l-10-9M0-22l10-9" fill="none" stroke="#fff6d6" stroke-width="4.5" stroke-linecap="round" /></g><g transform="translate(0,0) rotate(120) scale(1)"><path d="M0 0V-36M0-22l-10-9M0-22l10-9" fill="none" stroke="#fff6d6" stroke-width="4.5" stroke-linecap="round" /></g><g transform="translate(0,0) rotate(180) scale(1)"><path d="M0 0V-36M0-22l-10-9M0-22l10-9" fill="none" stroke="#fff6d6" stroke-width="4.5" stroke-linecap="round" /></g><g transform="translate(0,0) rotate(240) scale(1)"><path d="M0 0V-36M0-22l-10-9M0-22l10-9" fill="none" stroke="#fff6d6" stroke-width="4.5" stroke-linecap="round" /></g><g transform="translate(0,0) rotate(300) scale(1)"><path d="M0 0V-36M0-22l-10-9M0-22l10-9" fill="none" stroke="#fff6d6" stroke-width="4.5" stroke-linecap="round" /></g><circle cx="0" cy="0" r="7" fill="#fff6d6"/></g></g>
<ellipse cx="200" cy="516" rx="90" ry="12" fill="#000" opacity="0.2"/>
<rect x="148" y="450" width="104" height="62" rx="8" fill="#f8f1e4"/><rect x="190" y="450" width="20" height="62" rx="0" fill="#c22f2f"/><g class="k7-lid"><rect x="140" y="434" width="120" height="20" rx="5" fill="#ffffff"/><rect x="190" y="434" width="20" height="20" rx="0" fill="#c22f2f"/><path d="M200 434C172 408 156 430 186 434Z" fill="#c22f2f" /><path d="M200 434C228 408 244 430 214 434Z" fill="#c22f2f" /></g>
</svg>`,
};
