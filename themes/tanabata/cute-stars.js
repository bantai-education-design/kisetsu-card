export default {
  id: 'cute-stars',
  eventId: 'tanabata',
  palette: {
    bg: 'linear-gradient(180deg, #2a2463, #8a6fc2)',
    bgSolid: '#2a2463',
    accent: '#ffe58f',
    cardBg: 'rgba(42,36,99,0.91)',
    cardBorder: 'rgba(255,229,143,0.45)',
    cardText: '#fbf8f2',
    subText: '#dbe2ee',
    btnBg: '#1d6a7a',
    btnText: '#ffffff',
    ringColor: '#ffe08a',
  },
  particles: { ambient: 'gold', ambientColor: '#ffffff', accentColor: '#ffe58f', burstColors: ['#ffd966', '#ff7b72', '#7ef0d6', '#c79bff'], count: 30 },
  prompts: {
    step1: '一番星をタップ',
    step2: '願いの箱をタップ',
    introLead: 'さんから七夕の便りが届きました',
    introGeneric: '一番星をともして、天の川を呼びましょう',
    revealTitle: '願いよ届け！',
    revealFromPrefix: '願いを込めて、',
  },
  hotspots: [
    { x: 50, y: 21, w: 24, h: 15, label: '一番星をタップする' },
    { x: 50, y: 76.5, w: 32, h: 16, label: '願いの箱をタップして開く' },
  ],
  css: `
.cs10-hero{opacity:0;transform-box:view-box;transform-origin:200px 320px;transform:translateY(130px) scale(.2);transition:opacity .7s ease,transform 1.1s cubic-bezier(.2,1.5,.4,1)}
.cs10-glow{opacity:.15;transition:opacity .7s ease}
.cs10-lamp{opacity:.62;transform-box:view-box;transform-origin:200px 130px;transition:opacity .5s ease,transform .8s cubic-bezier(.2,1.7,.4,1)}
.cs10-lid{transform-box:view-box;transform-origin:200px 444px;transition:transform .7s cubic-bezier(.2,1.5,.4,1)}
.stage-1 .cs10-glow,.stage-2 .cs10-glow{opacity:.85}
.stage-1 .cs10-lamp,.stage-2 .cs10-lamp{opacity:1;transform:scale(1.18)}
.stage-1 .cs10-hero{opacity:.22;transform:translateY(40px) scale(.7)}
.stage-2 .cs10-hero{opacity:1;transform:none}
.stage-2 .cs10-lid{transform:translate(-30px,-58px) rotate(-22deg)}
`,
  svg: `<svg viewBox="0 0 400 620" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="一番星と季節の風景のイラスト">
<defs><linearGradient id="cs10-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a2463"/><stop offset="1" stop-color="#8a6fc2"/></linearGradient>
<radialGradient id="cs10-glow"><stop offset="0" stop-color="#fff6c4"/><stop offset="1" stop-color="#fff6c4" stop-opacity="0"/></radialGradient></defs>
<rect x="0" y="0" width="400" height="620" rx="0" fill="url(#cs10-sky)"/>
<polygon points="22.9,243 24.2,246.1 27.5,246.3 25,248.5 25.7,251.7 22.9,250 20.1,251.7 20.8,248.5 18.3,246.3 21.6,246.1 " fill="#ffeaa0"/><polygon points="289.3,128.4 290.1,130.4 292.3,130.6 290.7,132 291.2,134.2 289.3,133 287.4,134.2 287.9,132 286.3,130.6 288.5,130.4 " fill="#ffeaa0"/><polygon points="95.1,58.5 96.6,62.1 100.5,62.4 97.5,65 98.5,68.8 95.1,66.8 91.7,68.8 92.7,65 89.7,62.4 93.6,62.1 " fill="#ffeaa0"/><polygon points="268,78.5 269.2,81.4 272.3,81.6 269.9,83.6 270.6,86.6 268,85 265.4,86.6 266.1,83.6 263.7,81.6 266.8,81.4 " fill="#ffeaa0"/><polygon points="88.3,82.5 90.3,87.3 95.5,87.8 91.6,91.2 92.8,96.2 88.3,93.5 83.8,96.2 85,91.2 81.1,87.8 86.3,87.3 " fill="#ffeaa0"/><polygon points="43.9,34.9 44.8,37 47,37.2 45.3,38.7 45.8,40.9 43.9,39.7 42,40.9 42.5,38.7 40.8,37.2 43,37 " fill="#ffeaa0"/><polygon points="39,362.8 40.7,366.9 45.2,367.3 41.8,370.2 42.8,374.6 39,372.2 35.2,374.6 36.2,370.2 32.8,367.3 37.3,366.9 " fill="#ffeaa0"/><polygon points="151.1,51.5 152.2,54.2 155.1,54.4 152.9,56.3 153.6,59.1 151.1,57.6 148.6,59.1 149.3,56.3 147.1,54.4 150,54.2 " fill="#ffeaa0"/><polygon points="52.6,88 53.7,90.5 56.4,90.8 54.3,92.6 55,95.2 52.6,93.8 50.2,95.2 50.9,92.6 48.8,90.8 51.5,90.5 " fill="#ffeaa0"/><polygon points="379.7,74.9 381.1,78.2 384.6,78.5 381.9,80.8 382.8,84.3 379.7,82.4 376.6,84.3 377.5,80.8 374.8,78.5 378.3,78.2 " fill="#ffeaa0"/><polygon points="90.4,120.3 91.9,123.9 95.7,124.2 92.8,126.7 93.7,130.4 90.4,128.4 87.1,130.4 88,126.7 85.1,124.2 88.9,123.9 " fill="#ffeaa0"/><polygon points="253.2,373.7 254.4,376.7 257.7,376.9 255.2,379.1 256,382.2 253.2,380.5 250.4,382.2 251.2,379.1 248.7,376.9 252,376.7 " fill="#ffeaa0"/><polygon points="286.4,99.9 288,103.8 292.2,104.1 289,106.8 290,110.9 286.4,108.7 282.8,110.9 283.8,106.8 280.6,104.1 284.8,103.8 " fill="#ffeaa0"/><polygon points="71.9,172.3 73.7,176.6 78.3,176.9 74.8,179.9 75.8,184.4 71.9,182 68,184.4 69,179.9 65.5,176.9 70.1,176.6 " fill="#ffeaa0"/><polygon points="345,28.4 346.4,31.8 350.1,32.1 347.3,34.6 348.2,38.2 345,36.2 341.8,38.2 342.7,34.6 339.9,32.1 343.6,31.8 " fill="#ffeaa0"/><polygon points="30.6,280.3 31.9,283.5 35.4,283.8 32.7,286 33.5,289.3 30.6,287.6 27.7,289.3 28.5,286 25.8,283.8 29.3,283.5 " fill="#ffeaa0"/><polygon points="111.7,203.1 113.5,207.4 118.2,207.8 114.6,210.8 115.7,215.4 111.7,213 107.7,215.4 108.8,210.8 105.2,207.8 109.9,207.4 " fill="#ffeaa0"/><polygon points="274.7,287.7 276.2,291.4 280.2,291.7 277.2,294.3 278.1,298.2 274.7,296.1 271.3,298.2 272.2,294.3 269.2,291.7 273.2,291.4 " fill="#ffeaa0"/><polygon points="304.8,84.1 306.8,88.9 311.9,89.3 308,92.6 309.2,97.7 304.8,95 300.4,97.7 301.6,92.6 297.7,89.3 302.8,88.9 " fill="#ffeaa0"/><polygon points="361.5,36.9 362.8,40 366.1,40.2 363.6,42.4 364.3,45.6 361.5,43.9 358.7,45.6 359.4,42.4 356.9,40.2 360.2,40 " fill="#ffeaa0"/><polygon points="116.2,297.3 117,299.3 119.2,299.5 117.6,300.9 118.1,303.1 116.2,301.9 114.3,303.1 114.8,300.9 113.2,299.5 115.4,299.3 " fill="#ffeaa0"/><polygon points="275,33.7 276.7,37.8 281.2,38.2 277.8,41.1 278.8,45.5 275,43.1 271.2,45.5 272.2,41.1 268.8,38.2 273.3,37.8 " fill="#ffeaa0"/><polygon points="159.4,360.6 160.7,363.7 164,363.9 161.5,366.1 162.2,369.3 159.4,367.6 156.6,369.3 157.3,366.1 154.8,363.9 158.1,363.7 " fill="#ffeaa0"/><polygon points="71,296.6 72.9,301.1 77.8,301.5 74,304.7 75.2,309.4 71,306.9 66.8,309.4 68,304.7 64.2,301.5 69.1,301.1 " fill="#ffeaa0"/><polygon points="317.9,342 318.9,344.3 321.3,344.5 319.4,346.1 320,348.5 317.9,347.2 315.8,348.5 316.4,346.1 314.5,344.5 316.9,344.3 " fill="#ffeaa0"/><polygon points="311.7,123.2 313,126.3 316.4,126.6 313.8,128.8 314.6,132.1 311.7,130.3 308.8,132.1 309.6,128.8 307,126.6 310.4,126.3 " fill="#ffeaa0"/><path d="M0 466Q100 442 200 460T400 452V620H0Z" fill="#4a3d8a" />
<g class="cs10-hero"><ellipse cx="200" cy="340" rx="210" ry="36" fill="#dfe8ff" opacity="0.5" transform="rotate(-16 200 340)"/><g transform="translate(126,318) rotate(0) scale(1.15)"><path d="M-30 56L0-6L30 56Z" fill="#f27c9b" /><circle cx="0" cy="-20" r="24" fill="#ffe3c8"/><path d="M-25-24Q0-56 25-24Q0-40-25-24Z" fill="#3a2a35" /><circle cx="-8" cy="-18" r="3" fill="#222"/><circle cx="8" cy="-18" r="3" fill="#222"/><path d="M-7-8q7 7 14 0" fill="none" stroke="#b8422a" stroke-width="2.5" stroke-linecap="round" /></g><g transform="translate(274,292) rotate(0) scale(1.15)"><path d="M-30 56L0-6L30 56Z" fill="#4fa8e0" /><circle cx="0" cy="-20" r="24" fill="#ffe3c8"/><path d="M-25-24Q0-56 25-24Q0-40-25-24Z" fill="#3a2a35" /><circle cx="-8" cy="-18" r="3" fill="#222"/><circle cx="8" cy="-18" r="3" fill="#222"/><path d="M-7-8q7 7 14 0" fill="none" stroke="#b8422a" stroke-width="2.5" stroke-linecap="round" /></g><g transform="translate(200,244) rotate(0) scale(1)"><path d="M0 18C-40-8-20-38 0-16C20-38 40-8 0 18Z" fill="#ff7b95" /></g></g>
<circle class="cs10-glow" cx="200" cy="130" r="76" fill="url(#cs10-glow)"/>
<g class="cs10-lamp"><polygon points="200,96 209,117.6 232.3,119.5 214.6,134.7 220,157.5 200,145.3 180,157.5 185.4,134.7 167.7,119.5 191,117.6 " fill="#ffd95a"/></g>
<ellipse cx="200" cy="516" rx="90" ry="12" fill="#000" opacity="0.2"/>
<rect x="148" y="450" width="104" height="62" rx="8" fill="#4e80ad"/><rect x="190" y="450" width="20" height="62" rx="0" fill="#ffb3c7"/><g class="cs10-lid"><rect x="140" y="434" width="120" height="20" rx="5" fill="#629ac9"/><rect x="190" y="434" width="20" height="20" rx="0" fill="#ffb3c7"/><path d="M200 434C172 408 156 430 186 434Z" fill="#ffb3c7" /><path d="M200 434C228 408 244 430 214 434Z" fill="#ffb3c7" /></g>
</svg>`,
};
