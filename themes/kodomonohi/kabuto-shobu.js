export default {
  id: 'kabuto-shobu',
  eventId: 'kodomonohi',
  palette: {
    bg: 'linear-gradient(180deg, #14324a, #3f7268)',
    bgSolid: '#14324a',
    accent: '#f3d27a',
    cardBg: 'rgba(20,50,74,0.91)',
    cardBorder: 'rgba(243,210,122,0.45)',
    cardText: '#fbf8f2',
    subText: '#dbe2ee',
    btnBg: '#1d6a7a',
    btnText: '#ffffff',
    ringColor: '#ffe08a',
  },
  particles: { ambient: 'petal', ambientColor: '#ffffff', accentColor: '#f3d27a', burstColors: ['#ffd966', '#ff7b72', '#7ef0d6', '#c79bff'], count: 30 },
  prompts: {
    step1: '風車をタップ',
    step2: '贈り物の箱をタップ',
    introLead: 'さんから五月の便りが届きました',
    introGeneric: '風車を回して、さわやかな風を呼びましょう',
    revealTitle: 'すこやかに！',
    revealFromPrefix: 'ありがとうを込めて、',
  },
  hotspots: [
    { x: 50, y: 21, w: 24, h: 15, label: '風車をタップする' },
    { x: 50, y: 76.5, w: 32, h: 16, label: '贈り物の箱をタップして開く' },
  ],
  css: `
.ks12-hero{opacity:0;transform-box:view-box;transform-origin:200px 320px;transform:translateY(130px) scale(.2);transition:opacity .7s ease,transform 1.1s cubic-bezier(.2,1.5,.4,1)}
.ks12-glow{opacity:.15;transition:opacity .7s ease}
.ks12-lamp{opacity:.62;transform-box:view-box;transform-origin:200px 130px;transition:opacity .5s ease,transform .8s cubic-bezier(.2,1.7,.4,1)}
.ks12-lid{transform-box:view-box;transform-origin:200px 444px;transition:transform .7s cubic-bezier(.2,1.5,.4,1)}
.stage-1 .ks12-glow,.stage-2 .ks12-glow{opacity:.85}
.stage-1 .ks12-lamp,.stage-2 .ks12-lamp{opacity:1;transform:rotate(0deg) scale(1.18)}
.stage-1 .ks12-hero{opacity:.22;transform:translateY(40px) scale(.7)}
.stage-2 .ks12-hero{opacity:1;transform:none}
.stage-2 .ks12-lid{transform:translate(-30px,-58px) rotate(-22deg)}
`,
  svg: `<svg viewBox="0 0 400 620" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="風車と季節の風景のイラスト">
<defs><linearGradient id="ks12-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#14324a"/><stop offset="1" stop-color="#3f7268"/></linearGradient>
<radialGradient id="ks12-glow"><stop offset="0" stop-color="#fff6c4"/><stop offset="1" stop-color="#fff6c4" stop-opacity="0"/></radialGradient></defs>
<rect x="0" y="0" width="400" height="620" rx="0" fill="url(#ks12-sky)"/>
<path d="M0 452Q100 422 200 446T400 438V620H0Z" fill="#1f4a42" /><path d="M14 540Q0 440 18 360.5Q26 450 22 540Z" fill="#3f8a5c" /><path d="M36 540Q22 440 40 361.4Q48 450 44 540Z" fill="#3f8a5c" /><path d="M58 540Q44 440 62 372Q70 450 66 540Z" fill="#3f8a5c" /><path d="M80 540Q66 440 84 406.8Q92 450 88 540Z" fill="#3f8a5c" /><path d="M102 540Q88 440 106 378Q114 450 110 540Z" fill="#3f8a5c" /><path d="M290 540Q276 440 294 362.1Q302 450 298 540Z" fill="#3f8a5c" /><path d="M312 540Q298 440 316 393.2Q324 450 320 540Z" fill="#3f8a5c" /><path d="M334 540Q320 440 338 387.2Q346 450 342 540Z" fill="#3f8a5c" /><path d="M356 540Q342 440 360 364.1Q368 450 364 540Z" fill="#3f8a5c" /><path d="M378 540Q364 440 382 388.1Q390 450 386 540Z" fill="#3f8a5c" /><ellipse cx="52" cy="372" rx="13" ry="20" fill="#7a5ac8" /><ellipse cx="344" cy="366" rx="13" ry="20" fill="#7a5ac8" />
<g class="ks12-hero"><g transform="translate(200,318) rotate(0) scale(1.25)"><path d="M-20-30Q-70-50-78-104Q-30-86-6-44ZM20-30Q70-50 78-104Q30-86 6-44Z" fill="#f3cd6a" /><path d="M-66 30A66 66 0 0 1 66 30Z" fill="#3b4a63" stroke="#f3cd6a" stroke-width="4"/><circle cx="0" cy="-26" r="16" fill="#c23b2e"/><path d="M-90 56L-66 30H66L90 56L66 50H-66Z" fill="#b8332a" /><rect x="-58" y="50" width="116" height="24" rx="5" fill="#2b3b58"/><path d="M-40 62h80" fill="none" stroke="#f3cd6a" stroke-width="4" stroke-linecap="round" /></g></g>
<circle class="ks12-glow" cx="200" cy="130" r="76" fill="url(#ks12-glow)"/>
<g class="ks12-lamp"><rect x="197" y="132" width="6" height="82" rx="3" fill="#8a5f28"/><g transform="translate(200,130) rotate(0) scale(1)"><g transform="translate(0,0) rotate(0) scale(1)"><path d="M0 0L6-38Q34-34 24-14Z" fill="#f3e3bd" stroke="#fff" stroke-width="2"/></g><g transform="translate(0,0) rotate(90) scale(1)"><path d="M0 0L6-38Q34-34 24-14Z" fill="#c8a15a" stroke="#fff" stroke-width="2"/></g><g transform="translate(0,0) rotate(180) scale(1)"><path d="M0 0L6-38Q34-34 24-14Z" fill="#f3e3bd" stroke="#fff" stroke-width="2"/></g><g transform="translate(0,0) rotate(270) scale(1)"><path d="M0 0L6-38Q34-34 24-14Z" fill="#c8a15a" stroke="#fff" stroke-width="2"/></g><circle cx="0" cy="0" r="6" fill="#f5d27a"/></g></g>
<ellipse cx="200" cy="516" rx="90" ry="12" fill="#000" opacity="0.2"/>
<rect x="148" y="450" width="104" height="62" rx="8" fill="#243f5e"/><rect x="190" y="450" width="20" height="62" rx="0" fill="#e0b860"/><g class="ks12-lid"><rect x="140" y="434" width="120" height="20" rx="5" fill="#31557d"/><rect x="190" y="434" width="20" height="20" rx="0" fill="#e0b860"/><path d="M200 434C172 408 156 430 186 434Z" fill="#e0b860" /><path d="M200 434C228 408 244 430 214 434Z" fill="#e0b860" /></g>
</svg>`,
};
