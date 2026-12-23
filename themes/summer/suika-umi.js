export default {
  id: 'suika-umi',
  eventId: 'summer',
  palette: {
    bg: 'linear-gradient(180deg, #2f9be0, #d8f4ff)',
    bgSolid: '#2f9be0',
    accent: '#fff3a8',
    cardBg: 'rgba(47,155,224,0.91)',
    cardBorder: 'rgba(255,243,168,0.45)',
    cardText: '#fbf8f2',
    subText: '#dbe2ee',
    btnBg: '#1d6a7a',
    btnText: '#ffffff',
    ringColor: '#ffe08a',
  },
  particles: { ambient: 'ember', ambientColor: '#ffffff', accentColor: '#fff3a8', burstColors: ['#ffd966', '#ff7b72', '#7ef0d6', '#c79bff'], count: 30 },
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
.su9-hero{opacity:0;transform-box:view-box;transform-origin:200px 320px;transform:translateY(130px) scale(.2);transition:opacity .7s ease,transform 1.1s cubic-bezier(.2,1.5,.4,1)}
.su9-glow{opacity:.15;transition:opacity .7s ease}
.su9-lamp{opacity:.62;transform-box:view-box;transform-origin:200px 130px;transition:opacity .5s ease,transform .8s cubic-bezier(.2,1.7,.4,1)}
.su9-lid{transform-box:view-box;transform-origin:200px 444px;transition:transform .7s cubic-bezier(.2,1.5,.4,1)}
.stage-1 .su9-glow,.stage-2 .su9-glow{opacity:.85}
.stage-1 .su9-lamp,.stage-2 .su9-lamp{opacity:1;transform:scale(1.18)}
.stage-1 .su9-hero{opacity:.22;transform:translateY(40px) scale(.7)}
.stage-2 .su9-hero{opacity:1;transform:none}
.stage-2 .su9-lid{transform:translate(-30px,-58px) rotate(-22deg)}
`,
  svg: `<svg viewBox="0 0 400 620" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="風鈴と季節の風景のイラスト">
<defs><linearGradient id="su9-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2f9be0"/><stop offset="1" stop-color="#d8f4ff"/></linearGradient>
<radialGradient id="su9-glow"><stop offset="0" stop-color="#fff6c4"/><stop offset="1" stop-color="#fff6c4" stop-opacity="0"/></radialGradient></defs>
<rect x="0" y="0" width="400" height="620" rx="0" fill="url(#su9-sky)"/>
<circle cx="326" cy="90" r="34" fill="#ffe066"/><path d="M0 390q50-18 100 0t100 0t100 0t100 0V620H0Z" fill="#1d7fbf" /><path d="M0 486Q100 466 200 480T400 472V620H0Z" fill="#f4ddaa" />
<g class="su9-hero"><g transform="translate(200,290) rotate(0) scale(1.3)"><path d="M-84 0A84 84 0 0 0 84 0Z" fill="#2f8f4e" /><path d="M-72 0A72 72 0 0 0 72 0Z" fill="#f4f8d8" /><path d="M-64 0A64 64 0 0 0 64 0Z" fill="#e8453c" /><ellipse cx="-40" cy="18" rx="3.2" ry="5" fill="#2b1b12" /><ellipse cx="-30" cy="29" rx="3.2" ry="5" fill="#2b1b12" /><ellipse cx="-20" cy="40" rx="3.2" ry="5" fill="#2b1b12" /><ellipse cx="-10" cy="18" rx="3.2" ry="5" fill="#2b1b12" /><ellipse cx="0" cy="29" rx="3.2" ry="5" fill="#2b1b12" /><ellipse cx="10" cy="40" rx="3.2" ry="5" fill="#2b1b12" /><ellipse cx="20" cy="18" rx="3.2" ry="5" fill="#2b1b12" /><ellipse cx="30" cy="29" rx="3.2" ry="5" fill="#2b1b12" /><ellipse cx="40" cy="40" rx="3.2" ry="5" fill="#2b1b12" /></g><g transform="translate(94,232) rotate(0) scale(1)"><circle cx="0" cy="0" r="28" fill="#fff"/><path d="M0-28A28 28 0 0 1 24 14L0 0Z" fill="#ff6b5e" /><path d="M0 0L-24 14A28 28 0 0 1-24-14Z" fill="#2f7fd0" /></g><g transform="translate(304,226) rotate(0) scale(1)"><g transform="translate(0,0) rotate(0) scale(1)"><path d="M0 -12V-40" fill="none" stroke="#ffe066" stroke-width="3.5" stroke-linecap="round" /><circle cx="0" cy="-49" r="2.8" fill="#fff"/></g><g transform="translate(0,0) rotate(25.714285714285715) scale(1)"><path d="M0 -12V-40" fill="none" stroke="#fff" stroke-width="3.5" stroke-linecap="round" /><circle cx="0" cy="-49" r="2.8" fill="#fff"/></g><g transform="translate(0,0) rotate(51.42857142857143) scale(1)"><path d="M0 -12V-40" fill="none" stroke="#ffe066" stroke-width="3.5" stroke-linecap="round" /><circle cx="0" cy="-49" r="2.8" fill="#fff"/></g><g transform="translate(0,0) rotate(77.14285714285714) scale(1)"><path d="M0 -12V-40" fill="none" stroke="#fff" stroke-width="3.5" stroke-linecap="round" /><circle cx="0" cy="-49" r="2.8" fill="#fff"/></g><g transform="translate(0,0) rotate(102.85714285714286) scale(1)"><path d="M0 -12V-40" fill="none" stroke="#ffe066" stroke-width="3.5" stroke-linecap="round" /><circle cx="0" cy="-49" r="2.8" fill="#fff"/></g><g transform="translate(0,0) rotate(128.57142857142858) scale(1)"><path d="M0 -12V-40" fill="none" stroke="#fff" stroke-width="3.5" stroke-linecap="round" /><circle cx="0" cy="-49" r="2.8" fill="#fff"/></g><g transform="translate(0,0) rotate(154.28571428571428) scale(1)"><path d="M0 -12V-40" fill="none" stroke="#ffe066" stroke-width="3.5" stroke-linecap="round" /><circle cx="0" cy="-49" r="2.8" fill="#fff"/></g><g transform="translate(0,0) rotate(180) scale(1)"><path d="M0 -12V-40" fill="none" stroke="#fff" stroke-width="3.5" stroke-linecap="round" /><circle cx="0" cy="-49" r="2.8" fill="#fff"/></g><g transform="translate(0,0) rotate(205.71428571428572) scale(1)"><path d="M0 -12V-40" fill="none" stroke="#ffe066" stroke-width="3.5" stroke-linecap="round" /><circle cx="0" cy="-49" r="2.8" fill="#fff"/></g><g transform="translate(0,0) rotate(231.42857142857144) scale(1)"><path d="M0 -12V-40" fill="none" stroke="#fff" stroke-width="3.5" stroke-linecap="round" /><circle cx="0" cy="-49" r="2.8" fill="#fff"/></g><g transform="translate(0,0) rotate(257.14285714285717) scale(1)"><path d="M0 -12V-40" fill="none" stroke="#ffe066" stroke-width="3.5" stroke-linecap="round" /><circle cx="0" cy="-49" r="2.8" fill="#fff"/></g><g transform="translate(0,0) rotate(282.8571428571429) scale(1)"><path d="M0 -12V-40" fill="none" stroke="#fff" stroke-width="3.5" stroke-linecap="round" /><circle cx="0" cy="-49" r="2.8" fill="#fff"/></g><g transform="translate(0,0) rotate(308.57142857142856) scale(1)"><path d="M0 -12V-40" fill="none" stroke="#ffe066" stroke-width="3.5" stroke-linecap="round" /><circle cx="0" cy="-49" r="2.8" fill="#fff"/></g><g transform="translate(0,0) rotate(334.2857142857143) scale(1)"><path d="M0 -12V-40" fill="none" stroke="#fff" stroke-width="3.5" stroke-linecap="round" /><circle cx="0" cy="-49" r="2.8" fill="#fff"/></g><circle cx="0" cy="0" r="6" fill="#fff"/></g></g>
<circle class="su9-glow" cx="200" cy="130" r="76" fill="url(#su9-glow)"/>
<g class="su9-lamp"><path d="M200 76V100" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" /><path d="M168 138q0-40 32-40t32 40q-32 10-64 0Z" fill="#ff7b72" stroke="#fff" stroke-width="2.5"/><path d="M200 140V162" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" /><rect x="189" y="162" width="22" height="46" rx="3" fill="#fff"/><g transform="translate(200,120) rotate(0) scale(0.7)"><g transform="translate(0,0) rotate(0) scale(1)"><circle cx="0" cy="-11" r="9" fill="#fff"/></g><g transform="translate(0,0) rotate(72) scale(1)"><circle cx="0" cy="-11" r="9" fill="#fff"/></g><g transform="translate(0,0) rotate(144) scale(1)"><circle cx="0" cy="-11" r="9" fill="#fff"/></g><g transform="translate(0,0) rotate(216) scale(1)"><circle cx="0" cy="-11" r="9" fill="#fff"/></g><g transform="translate(0,0) rotate(288) scale(1)"><circle cx="0" cy="-11" r="9" fill="#fff"/></g><circle cx="0" cy="0" r="5" fill="#fff"/></g></g>
<ellipse cx="200" cy="516" rx="90" ry="12" fill="#000" opacity="0.2"/>
<rect x="148" y="450" width="104" height="62" rx="8" fill="#e8a53a"/><rect x="190" y="450" width="20" height="62" rx="0" fill="#2f7fd0"/><g class="su9-lid"><rect x="140" y="434" width="120" height="20" rx="5" fill="#f7b84d"/><rect x="190" y="434" width="20" height="20" rx="0" fill="#2f7fd0"/><path d="M200 434C172 408 156 430 186 434Z" fill="#2f7fd0" /><path d="M200 434C228 408 244 430 214 434Z" fill="#2f7fd0" /></g>
</svg>`,
};
