export default {
  id: 'koinobori-sky',
  eventId: 'kodomonohi',
  palette: {
    bg: 'linear-gradient(180deg, #3f8fd6, #cdeeff)',
    bgSolid: '#3f8fd6',
    accent: '#fff0a8',
    cardBg: 'rgba(63,143,214,0.91)',
    cardBorder: 'rgba(255,240,168,0.45)',
    cardText: '#fbf8f2',
    subText: '#dbe2ee',
    btnBg: '#1d6a7a',
    btnText: '#ffffff',
    ringColor: '#ffe08a',
  },
  particles: { ambient: 'petal', ambientColor: '#ffffff', accentColor: '#fff0a8', burstColors: ['#ffd966', '#ff7b72', '#7ef0d6', '#c79bff'], count: 30 },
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
.ks13-hero{opacity:0;transform-box:view-box;transform-origin:200px 320px;transform:translateY(130px) scale(.2);transition:opacity .7s ease,transform 1.1s cubic-bezier(.2,1.5,.4,1)}
.ks13-glow{opacity:.15;transition:opacity .7s ease}
.ks13-lamp{opacity:.62;transform-box:view-box;transform-origin:200px 130px;transition:opacity .5s ease,transform .8s cubic-bezier(.2,1.7,.4,1)}
.ks13-lid{transform-box:view-box;transform-origin:200px 444px;transition:transform .7s cubic-bezier(.2,1.5,.4,1)}
.stage-1 .ks13-glow,.stage-2 .ks13-glow{opacity:.85}
.stage-1 .ks13-lamp,.stage-2 .ks13-lamp{opacity:1;transform:rotate(0deg) scale(1.18)}
.stage-1 .ks13-hero{opacity:.22;transform:translateY(40px) scale(.7)}
.stage-2 .ks13-hero{opacity:1;transform:none}
.stage-2 .ks13-lid{transform:translate(-30px,-58px) rotate(-22deg)}
`,
  svg: `<svg viewBox="0 0 400 620" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="風車と季節の風景のイラスト">
<defs><linearGradient id="ks13-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3f8fd6"/><stop offset="1" stop-color="#cdeeff"/></linearGradient>
<radialGradient id="ks13-glow"><stop offset="0" stop-color="#fff6c4"/><stop offset="1" stop-color="#fff6c4" stop-opacity="0"/></radialGradient></defs>
<rect x="0" y="0" width="400" height="620" rx="0" fill="url(#ks13-sky)"/>
<circle cx="70" cy="120" r="26" fill="#ffffff" opacity="0.7"/><circle cx="100" cy="112" r="34" fill="#ffffff" opacity="0.7"/><circle cx="132" cy="124" r="24" fill="#ffffff" opacity="0.7"/><path d="M0 440Q100 410 200 434T400 426V620H0Z" fill="#79c17a" /><path d="M0 486Q100 462 200 480T400 472V620H0Z" fill="#4d9b63" />
<g class="ks13-hero"><path d="M62 440V180" fill="none" stroke="#7a5a34" stroke-width="7" stroke-linecap="round" /><circle cx="62" cy="176" r="9" fill="#f5d27a"/><g transform="translate(190,214) rotate(0) scale(1.3)"><path d="M-60 0Q-20-30 46-16Q66 0 46 16Q-20 30-60 0L-88 22L-76 0L-88-22Z" fill="#2b2f3a" /><path d="M-20 12Q14 24 44 12Q14 6-20 12Z" fill="#fff" opacity="0.85"/><path d="M-24-12q10 12 0 24M-4-15q10 15 0 30M16-15q10 15 0 30" fill="none" stroke="#fff" stroke-width="2.5" stroke-linecap="round" /><circle cx="44" cy="-4" r="8" fill="#fff"/><circle cx="46" cy="-4" r="4" fill="#1b1b1b"/></g><g transform="translate(206,288) rotate(0) scale(1.15)"><path d="M-60 0Q-20-30 46-16Q66 0 46 16Q-20 30-60 0L-88 22L-76 0L-88-22Z" fill="#e0533f" /><path d="M-20 12Q14 24 44 12Q14 6-20 12Z" fill="#fff" opacity="0.85"/><path d="M-24-12q10 12 0 24M-4-15q10 15 0 30M16-15q10 15 0 30" fill="none" stroke="#fff" stroke-width="2.5" stroke-linecap="round" /><circle cx="44" cy="-4" r="8" fill="#fff"/><circle cx="46" cy="-4" r="4" fill="#1b1b1b"/></g><g transform="translate(190,356) rotate(0) scale(0.95)"><path d="M-60 0Q-20-30 46-16Q66 0 46 16Q-20 30-60 0L-88 22L-76 0L-88-22Z" fill="#2f7fd0" /><path d="M-20 12Q14 24 44 12Q14 6-20 12Z" fill="#fff" opacity="0.85"/><path d="M-24-12q10 12 0 24M-4-15q10 15 0 30M16-15q10 15 0 30" fill="none" stroke="#fff" stroke-width="2.5" stroke-linecap="round" /><circle cx="44" cy="-4" r="8" fill="#fff"/><circle cx="46" cy="-4" r="4" fill="#1b1b1b"/></g></g>
<circle class="ks13-glow" cx="200" cy="130" r="76" fill="url(#ks13-glow)"/>
<g class="ks13-lamp"><rect x="197" y="132" width="6" height="82" rx="3" fill="#8a5f28"/><g transform="translate(200,130) rotate(0) scale(1)"><g transform="translate(0,0) rotate(0) scale(1)"><path d="M0 0L6-38Q34-34 24-14Z" fill="#2f7fd0" stroke="#fff" stroke-width="2"/></g><g transform="translate(0,0) rotate(90) scale(1)"><path d="M0 0L6-38Q34-34 24-14Z" fill="#e0533f" stroke="#fff" stroke-width="2"/></g><g transform="translate(0,0) rotate(180) scale(1)"><path d="M0 0L6-38Q34-34 24-14Z" fill="#2f7fd0" stroke="#fff" stroke-width="2"/></g><g transform="translate(0,0) rotate(270) scale(1)"><path d="M0 0L6-38Q34-34 24-14Z" fill="#e0533f" stroke="#fff" stroke-width="2"/></g><circle cx="0" cy="0" r="6" fill="#f5d27a"/></g></g>
<ellipse cx="200" cy="516" rx="90" ry="12" fill="#000" opacity="0.2"/>
<rect x="148" y="450" width="104" height="62" rx="8" fill="#3d9e62"/><rect x="190" y="450" width="20" height="62" rx="0" fill="#fff1c4"/><g class="ks13-lid"><rect x="140" y="434" width="120" height="20" rx="5" fill="#4cb574"/><rect x="190" y="434" width="20" height="20" rx="0" fill="#fff1c4"/><path d="M200 434C172 408 156 430 186 434Z" fill="#fff1c4" /><path d="M200 434C228 408 244 430 214 434Z" fill="#fff1c4" /></g>
</svg>`,
};
