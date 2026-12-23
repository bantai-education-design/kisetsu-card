export default {
  id: 'jugoya-gold',
  eventId: 'autumn-moon',
  palette: {
    bg: 'linear-gradient(180deg, #0b1533, #39406e)',
    bgSolid: '#0b1533',
    accent: '#ffe08a',
    cardBg: 'rgba(11,21,51,0.91)',
    cardBorder: 'rgba(255,224,138,0.45)',
    cardText: '#fbf8f2',
    subText: '#dbe2ee',
    btnBg: '#1d6a7a',
    btnText: '#ffffff',
    ringColor: '#ffe08a',
  },
  particles: { ambient: 'gold', ambientColor: '#ffffff', accentColor: '#ffe08a', burstColors: ['#ffd966', '#ff7b72', '#7ef0d6', '#c79bff'], count: 30 },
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
.jg11-hero{opacity:0;transform-box:view-box;transform-origin:200px 320px;transform:translateY(130px) scale(.2);transition:opacity .7s ease,transform 1.1s cubic-bezier(.2,1.5,.4,1)}
.jg11-glow{opacity:.15;transition:opacity .7s ease}
.jg11-lamp{opacity:.62;transform-box:view-box;transform-origin:200px 130px;transition:opacity .5s ease,transform .8s cubic-bezier(.2,1.7,.4,1)}
.jg11-lid{transform-box:view-box;transform-origin:200px 444px;transition:transform .7s cubic-bezier(.2,1.5,.4,1)}
.stage-1 .jg11-glow,.stage-2 .jg11-glow{opacity:.85}
.stage-1 .jg11-lamp,.stage-2 .jg11-lamp{opacity:1;transform:scale(1.18)}
.stage-1 .jg11-hero{opacity:.22;transform:translateY(40px) scale(.7)}
.stage-2 .jg11-hero{opacity:1;transform:none}
.stage-2 .jg11-lid{transform:translate(-30px,-58px) rotate(-22deg)}
`,
  svg: `<svg viewBox="0 0 400 620" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="満月と季節の風景のイラスト">
<defs><linearGradient id="jg11-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0b1533"/><stop offset="1" stop-color="#39406e"/></linearGradient>
<radialGradient id="jg11-glow"><stop offset="0" stop-color="#fff6c4"/><stop offset="1" stop-color="#fff6c4" stop-opacity="0"/></radialGradient></defs>
<rect x="0" y="0" width="400" height="620" rx="0" fill="url(#jg11-sky)"/>
<circle cx="13.4" cy="29" r="0.9" fill="#fff8dc" opacity="0.8"/><circle cx="257.2" cy="195.1" r="0.9" fill="#fff8dc" opacity="0.8"/><circle cx="124.6" cy="63" r="1.7" fill="#fff8dc" opacity="0.8"/><circle cx="12.7" cy="162.2" r="1.5" fill="#fff8dc" opacity="0.8"/><circle cx="193.8" cy="67.7" r="1.6" fill="#fff8dc" opacity="0.8"/><circle cx="67.1" cy="135.4" r="1.8" fill="#fff8dc" opacity="0.8"/><circle cx="165.8" cy="225" r="0.8" fill="#fff8dc" opacity="0.8"/><circle cx="53.1" cy="107" r="1.1" fill="#fff8dc" opacity="0.8"/><circle cx="278.7" cy="22.9" r="1.1" fill="#fff8dc" opacity="0.8"/><circle cx="348.3" cy="111.6" r="1.4" fill="#fff8dc" opacity="0.8"/><circle cx="159.5" cy="179.7" r="1.3" fill="#fff8dc" opacity="0.8"/><circle cx="305.4" cy="294.6" r="2" fill="#fff8dc" opacity="0.8"/><circle cx="306.2" cy="23.7" r="2" fill="#fff8dc" opacity="0.8"/><circle cx="362.9" cy="270.6" r="1.1" fill="#fff8dc" opacity="0.8"/><circle cx="304.2" cy="174.6" r="1" fill="#fff8dc" opacity="0.8"/><circle cx="144.2" cy="199.8" r="1.3" fill="#fff8dc" opacity="0.8"/><circle cx="382.5" cy="147.2" r="1.4" fill="#fff8dc" opacity="0.8"/><circle cx="112.6" cy="131.6" r="1.5" fill="#fff8dc" opacity="0.8"/><circle cx="27.9" cy="202.7" r="1.1" fill="#fff8dc" opacity="0.8"/><circle cx="26.9" cy="57.2" r="1.7" fill="#fff8dc" opacity="0.8"/><circle cx="379.3" cy="194.8" r="2.1" fill="#fff8dc" opacity="0.8"/><circle cx="186.4" cy="262.3" r="1.7" fill="#fff8dc" opacity="0.8"/><circle cx="215.9" cy="244.1" r="1.9" fill="#fff8dc" opacity="0.8"/><circle cx="221.9" cy="104.3" r="1.1" fill="#fff8dc" opacity="0.8"/><path d="M0 446Q100 416 200 440T400 432V620H0Z" fill="#1c2547" /><path d="M10 540Q6 455.4 20 395.4" fill="none" stroke="#c9a24e" stroke-width="2.5" stroke-linecap="round" /><ellipse cx="23" cy="389.4" rx="5" ry="17" fill="#f3dc9a" transform="rotate(28 23 389.4)"/><path d="M24 540Q20 414.9 34 354.9" fill="none" stroke="#c9a24e" stroke-width="2.5" stroke-linecap="round" /><ellipse cx="37" cy="348.9" rx="5" ry="17" fill="#f3dc9a" transform="rotate(28 37 348.9)"/><path d="M38 540Q34 404.3 48 344.3" fill="none" stroke="#c9a24e" stroke-width="2.5" stroke-linecap="round" /><ellipse cx="51" cy="338.3" rx="5" ry="17" fill="#f3dc9a" transform="rotate(28 51 338.3)"/><path d="M52 540Q48 405.2 62 345.2" fill="none" stroke="#c9a24e" stroke-width="2.5" stroke-linecap="round" /><ellipse cx="65" cy="339.2" rx="5" ry="17" fill="#f3dc9a" transform="rotate(28 65 339.2)"/><path d="M66 540Q62 399.1 76 339.1" fill="none" stroke="#c9a24e" stroke-width="2.5" stroke-linecap="round" /><ellipse cx="79" cy="333.1" rx="5" ry="17" fill="#f3dc9a" transform="rotate(28 79 333.1)"/><path d="M80 540Q76 442.2 90 382.2" fill="none" stroke="#c9a24e" stroke-width="2.5" stroke-linecap="round" /><ellipse cx="93" cy="376.2" rx="5" ry="17" fill="#f3dc9a" transform="rotate(28 93 376.2)"/><path d="M94 540Q90 445.7 104 385.7" fill="none" stroke="#c9a24e" stroke-width="2.5" stroke-linecap="round" /><ellipse cx="107" cy="379.7" rx="5" ry="17" fill="#f3dc9a" transform="rotate(28 107 379.7)"/><path d="M108 540Q104 434.9 118 374.9" fill="none" stroke="#c9a24e" stroke-width="2.5" stroke-linecap="round" /><ellipse cx="121" cy="368.9" rx="5" ry="17" fill="#f3dc9a" transform="rotate(28 121 368.9)"/><path d="M122 540Q118 454.2 132 394.2" fill="none" stroke="#c9a24e" stroke-width="2.5" stroke-linecap="round" /><ellipse cx="135" cy="388.2" rx="5" ry="17" fill="#f3dc9a" transform="rotate(28 135 388.2)"/><path d="M268 540Q264 392.7 278 332.7" fill="none" stroke="#c9a24e" stroke-width="2.5" stroke-linecap="round" /><ellipse cx="281" cy="326.7" rx="5" ry="17" fill="#f3dc9a" transform="rotate(28 281 326.7)"/><path d="M282 540Q278 458.5 292 398.5" fill="none" stroke="#c9a24e" stroke-width="2.5" stroke-linecap="round" /><ellipse cx="295" cy="392.5" rx="5" ry="17" fill="#f3dc9a" transform="rotate(28 295 392.5)"/><path d="M296 540Q292 391.4 306 331.4" fill="none" stroke="#c9a24e" stroke-width="2.5" stroke-linecap="round" /><ellipse cx="309" cy="325.4" rx="5" ry="17" fill="#f3dc9a" transform="rotate(28 309 325.4)"/><path d="M310 540Q306 440.7 320 380.7" fill="none" stroke="#c9a24e" stroke-width="2.5" stroke-linecap="round" /><ellipse cx="323" cy="374.7" rx="5" ry="17" fill="#f3dc9a" transform="rotate(28 323 374.7)"/><path d="M324 540Q320 409.1 334 349.1" fill="none" stroke="#c9a24e" stroke-width="2.5" stroke-linecap="round" /><ellipse cx="337" cy="343.1" rx="5" ry="17" fill="#f3dc9a" transform="rotate(28 337 343.1)"/><path d="M338 540Q334 400 348 340" fill="none" stroke="#c9a24e" stroke-width="2.5" stroke-linecap="round" /><ellipse cx="351" cy="334" rx="5" ry="17" fill="#f3dc9a" transform="rotate(28 351 334)"/><path d="M352 540Q348 452.4 362 392.4" fill="none" stroke="#c9a24e" stroke-width="2.5" stroke-linecap="round" /><ellipse cx="365" cy="386.4" rx="5" ry="17" fill="#f3dc9a" transform="rotate(28 365 386.4)"/><path d="M366 540Q362 417 376 357" fill="none" stroke="#c9a24e" stroke-width="2.5" stroke-linecap="round" /><ellipse cx="379" cy="351" rx="5" ry="17" fill="#f3dc9a" transform="rotate(28 379 351)"/><path d="M380 540Q376 442.7 390 382.7" fill="none" stroke="#c9a24e" stroke-width="2.5" stroke-linecap="round" /><ellipse cx="393" cy="376.7" rx="5" ry="17" fill="#f3dc9a" transform="rotate(28 393 376.7)"/>
<g class="jg11-hero"><circle cx="200" cy="296" r="174.79999999999998" fill="#ffe79a" opacity="0.16"/><circle cx="200" cy="296" r="128.79999999999998" fill="#ffe79a" opacity="0.22"/><circle cx="200" cy="296" r="92" fill="#ffe79a"/><g transform="translate(188,306) rotate(0) scale(1.6)"><ellipse cx="-4" cy="16" rx="26" ry="22" fill="#fff" /><circle cx="16" cy="-8" r="17" fill="#fff"/><ellipse cx="10" cy="-38" rx="6" ry="21" fill="#fff" transform="rotate(-12 10 -38)"/><ellipse cx="27" cy="-36" rx="6" ry="20" fill="#fff" transform="rotate(14 27 -36)"/><circle cx="23" cy="-10" r="2.6" fill="#a62c24"/><circle cx="-30" cy="18" r="9" fill="#fff"/></g></g>
<circle class="jg11-glow" cx="200" cy="130" r="76" fill="url(#jg11-glow)"/>
<g class="jg11-lamp"><circle cx="200" cy="130" r="60.8" fill="#ffe79a" opacity="0.16"/><circle cx="200" cy="130" r="44.8" fill="#ffe79a" opacity="0.22"/><circle cx="200" cy="130" r="32" fill="#ffe79a"/></g>
<ellipse cx="200" cy="516" rx="90" ry="12" fill="#000" opacity="0.2"/>
<rect x="148" y="450" width="104" height="62" rx="8" fill="#6b4a2b"/><rect x="190" y="450" width="20" height="62" rx="0" fill="#f6d57a"/><g class="jg11-lid"><rect x="140" y="434" width="120" height="20" rx="5" fill="#876039"/><rect x="190" y="434" width="20" height="20" rx="0" fill="#f6d57a"/><path d="M200 434C172 408 156 430 186 434Z" fill="#f6d57a" /><path d="M200 434C228 408 244 430 214 434Z" fill="#f6d57a" /></g>
</svg>`,
};
