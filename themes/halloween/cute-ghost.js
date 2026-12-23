export default {
  id: 'cute-ghost',
  eventId: 'halloween',
  palette: {
    bg: 'linear-gradient(180deg, #1d1850, #5b4a9e)',
    bgSolid: '#1d1850',
    accent: '#ffd86b',
    cardBg: 'rgba(29,24,80,0.91)',
    cardBorder: 'rgba(255,216,107,0.45)',
    cardText: '#fbf8f2',
    subText: '#dbe2ee',
    btnBg: '#1d6a7a',
    btnText: '#ffffff',
    ringColor: '#ffe08a',
  },
  particles: { ambient: 'lantern', ambientColor: '#ffffff', accentColor: '#ffd86b', burstColors: ['#ffd966', '#ff7b72', '#7ef0d6', '#c79bff'], count: 30 },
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
.cg10-hero{opacity:0;transform-box:view-box;transform-origin:200px 320px;transform:translateY(130px) scale(.2);transition:opacity .7s ease,transform 1.1s cubic-bezier(.2,1.5,.4,1)}
.cg10-glow{opacity:.15;transition:opacity .7s ease}
.cg10-lamp{opacity:.62;transform-box:view-box;transform-origin:200px 130px;transition:opacity .5s ease,transform .8s cubic-bezier(.2,1.7,.4,1)}
.cg10-lid{transform-box:view-box;transform-origin:200px 444px;transition:transform .7s cubic-bezier(.2,1.5,.4,1)}
.stage-1 .cg10-glow,.stage-2 .cg10-glow{opacity:.85}
.stage-1 .cg10-lamp,.stage-2 .cg10-lamp{opacity:1;transform:scale(1.18)}
.stage-1 .cg10-hero{opacity:.22;transform:translateY(40px) scale(.7)}
.stage-2 .cg10-hero{opacity:1;transform:none}
.stage-2 .cg10-lid{transform:translate(-30px,-58px) rotate(-22deg)}
`,
  svg: `<svg viewBox="0 0 400 620" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="ランタンと季節の風景のイラスト">
<defs><linearGradient id="cg10-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1d1850"/><stop offset="1" stop-color="#5b4a9e"/></linearGradient>
<radialGradient id="cg10-glow"><stop offset="0" stop-color="#fff6c4"/><stop offset="1" stop-color="#fff6c4" stop-opacity="0"/></radialGradient></defs>
<rect x="0" y="0" width="400" height="620" rx="0" fill="url(#cg10-sky)"/>
<polygon points="22.9,218.7 24,221.4 27,221.7 24.7,223.6 25.4,226.5 22.9,224.9 20.4,226.5 21.1,223.6 18.8,221.7 21.8,221.4 " fill="#ffe58f"/><polygon points="48.4,30.4 49.5,33 52.3,33.2 50.2,35.1 50.8,37.8 48.4,36.3 46,37.8 46.6,35.1 44.5,33.2 47.3,33 " fill="#ffe58f"/><polygon points="319.6,264.8 320.5,267 322.8,267.1 321.1,268.7 321.6,271 319.6,269.7 317.6,271 318.1,268.7 316.4,267.1 318.7,267 " fill="#ffe58f"/><polygon points="96,53.5 97,55.8 99.4,56 97.5,57.6 98.1,60 96,58.7 93.9,60 94.5,57.6 92.6,56 95,55.8 " fill="#ffe58f"/><polygon points="215.1,343.9 216.4,347.1 219.9,347.4 217.2,349.6 218,352.9 215.1,351.2 212.2,352.9 213,349.6 210.3,347.4 213.8,347.1 " fill="#ffe58f"/><polygon points="318.4,258.1 320.3,262.6 325.1,262.9 321.4,266.1 322.5,270.8 318.4,268.3 314.3,270.8 315.4,266.1 311.7,262.9 316.5,262.6 " fill="#ffe58f"/><polygon points="374.8,163.2 376,166 379,166.2 376.7,168.2 377.4,171.2 374.8,169.6 372.2,171.2 372.9,168.2 370.6,166.2 373.6,166 " fill="#ffe58f"/><polygon points="333.2,152.6 334.8,156.5 339.1,156.9 335.9,159.7 336.8,163.8 333.2,161.6 329.6,163.8 330.5,159.7 327.3,156.9 331.6,156.5 " fill="#ffe58f"/><polygon points="135.6,367.9 136.9,371 140.2,371.2 137.7,373.4 138.4,376.6 135.6,374.9 132.8,376.6 133.5,373.4 131,371.2 134.3,371 " fill="#ffe58f"/><polygon points="296.4,314.3 298.1,318.3 302.4,318.7 299.1,321.5 300.1,325.7 296.4,323.4 292.7,325.7 293.7,321.5 290.4,318.7 294.7,318.3 " fill="#ffe58f"/><polygon points="348.7,83.5 349.9,86.5 353.2,86.7 350.7,88.9 351.5,92 348.7,90.3 345.9,92 346.7,88.9 344.2,86.7 347.5,86.5 " fill="#ffe58f"/><polygon points="116.5,43.3 118,47 122,47.3 119,49.9 119.9,53.8 116.5,51.7 113.1,53.8 114,49.9 111,47.3 115,47 " fill="#ffe58f"/><polygon points="264.4,79.7 265.9,83.4 269.9,83.7 266.9,86.3 267.8,90.2 264.4,88.1 261,90.2 261.9,86.3 258.9,83.7 262.9,83.4 " fill="#ffe58f"/><polygon points="99.8,177 101.5,181.1 106,181.5 102.6,184.4 103.6,188.8 99.8,186.4 96,188.8 97,184.4 93.6,181.5 98.1,181.1 " fill="#ffe58f"/><polygon points="63.7,379.9 64.8,382.5 67.6,382.7 65.5,384.6 66.1,387.3 63.7,385.8 61.3,387.3 61.9,384.6 59.8,382.7 62.6,382.5 " fill="#ffe58f"/><polygon points="181.3,255 182.4,257.7 185.4,258 183.1,259.9 183.8,262.8 181.3,261.2 178.8,262.8 179.5,259.9 177.2,258 180.2,257.7 " fill="#ffe58f"/><polygon points="46.3,382.7 47.8,386.2 51.5,386.5 48.7,389 49.5,392.6 46.3,390.7 43.1,392.6 43.9,389 41.1,386.5 44.8,386.2 " fill="#ffe58f"/><polygon points="338.8,317.2 340,320 343,320.2 340.7,322.2 341.4,325.2 338.8,323.6 336.2,325.2 336.9,322.2 334.6,320.2 337.6,320 " fill="#ffe58f"/><polygon points="350.1,327.4 350.9,329.3 353,329.5 351.4,330.8 351.9,332.8 350.1,331.8 348.3,332.8 348.8,330.8 347.2,329.5 349.3,329.3 " fill="#ffe58f"/><polygon points="296.2,296.4 297.9,300.5 302.4,300.9 299,303.8 300,308.2 296.2,305.8 292.4,308.2 293.4,303.8 290,300.9 294.5,300.5 " fill="#ffe58f"/><polygon points="30.8,273.5 32.5,277.7 37.1,278.1 33.6,281 34.7,285.4 30.8,283.1 26.9,285.4 28,281 24.5,278.1 29.1,277.7 " fill="#ffe58f"/><polygon points="76.2,72.4 77.8,76.2 81.9,76.5 78.8,79.2 79.7,83.3 76.2,81.1 72.7,83.3 73.6,79.2 70.5,76.5 74.6,76.2 " fill="#ffe58f"/><path d="M0 462Q100 436 200 456T400 448V620H0Z" fill="#2b2063" />
<g class="cg10-hero"><g transform="translate(200,300) rotate(0) scale(2)"><path d="M-30 44V-8a30 30 0 0 1 60 0V44l-10-9-10 9-10-9-10 9-10-9Z" fill="#f6f2ff" /><circle cx="-10" cy="-8" r="5" fill="#2a1b3d"/><circle cx="10" cy="-8" r="5" fill="#2a1b3d"/><ellipse cx="0" cy="9" rx="6" ry="8" fill="#2a1b3d" /><circle cx="-18" cy="4" r="5" fill="#ff9aa8" opacity="0.7"/><circle cx="18" cy="4" r="5" fill="#ff9aa8" opacity="0.7"/></g><g transform="translate(84,362) rotate(0) scale(1)"><path d="M-30 44V-8a30 30 0 0 1 60 0V44l-10-9-10 9-10-9-10 9-10-9Z" fill="#f6f2ff" /><circle cx="-10" cy="-8" r="5" fill="#2a1b3d"/><circle cx="10" cy="-8" r="5" fill="#2a1b3d"/><ellipse cx="0" cy="9" rx="6" ry="8" fill="#2a1b3d" /><circle cx="-18" cy="4" r="5" fill="#ff9aa8" opacity="0.7"/><circle cx="18" cy="4" r="5" fill="#ff9aa8" opacity="0.7"/></g><g transform="translate(318,250) rotate(0) scale(1.1)"><path d="M-30 44V-8a30 30 0 0 1 60 0V44l-10-9-10 9-10-9-10 9-10-9Z" fill="#f6f2ff" /><circle cx="-10" cy="-8" r="5" fill="#2a1b3d"/><circle cx="10" cy="-8" r="5" fill="#2a1b3d"/><ellipse cx="0" cy="9" rx="6" ry="8" fill="#2a1b3d" /><circle cx="-18" cy="4" r="5" fill="#ff9aa8" opacity="0.7"/><circle cx="18" cy="4" r="5" fill="#ff9aa8" opacity="0.7"/></g><g transform="translate(110,236) rotate(0) scale(1)"><path d="M-12-8L-24-20V-2ZM12-8L24-20V-2Z" fill="#ff8fab" /><circle cx="0" cy="0" r="14" fill="#ff6b8f"/></g><g transform="translate(296,386) rotate(0) scale(1)"><path d="M-12-8L-24-20V-2ZM12-8L24-20V-2Z" fill="#ff8fab" /><circle cx="0" cy="0" r="14" fill="#ff6b8f"/></g></g>
<circle class="cg10-glow" cx="200" cy="130" r="76" fill="url(#cg10-glow)"/>
<g class="cg10-lamp"><path d="M200 74V94" fill="none" stroke="#6a3d9a" stroke-width="3" stroke-linecap="round" /><rect x="182" y="92" width="36" height="8" rx="3" fill="#6a3d9a"/><ellipse cx="200" cy="134" rx="32" ry="36" fill="#ffb347" /><path d="M184 104q-14 30 0 60M216 104q14 30 0 60M200 99v70" fill="none" stroke="#6a3d9a" stroke-width="2" stroke-linecap="round" /><rect x="184" y="168" width="32" height="8" rx="3" fill="#6a3d9a"/></g>
<ellipse cx="200" cy="516" rx="90" ry="12" fill="#000" opacity="0.2"/>
<rect x="148" y="450" width="104" height="62" rx="8" fill="#e8751f"/><rect x="190" y="450" width="20" height="62" rx="0" fill="#5b2d82"/><g class="cg10-lid"><rect x="140" y="434" width="120" height="20" rx="5" fill="#ff9030"/><rect x="190" y="434" width="20" height="20" rx="0" fill="#5b2d82"/><path d="M200 434C172 408 156 430 186 434Z" fill="#5b2d82" /><path d="M200 434C228 408 244 430 214 434Z" fill="#5b2d82" /></g>
</svg>`,
};
