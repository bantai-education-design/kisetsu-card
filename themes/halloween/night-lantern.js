export default {
  id: 'night-lantern',
  eventId: 'halloween',
  palette: {
    bg: 'linear-gradient(180deg, #140b2e, #4a2463)',
    bgSolid: '#140b2e',
    accent: '#ffb347',
    cardBg: 'rgba(20,11,46,0.91)',
    cardBorder: 'rgba(255,179,71,0.45)',
    cardText: '#fbf8f2',
    subText: '#dbe2ee',
    btnBg: '#1d6a7a',
    btnText: '#ffffff',
    ringColor: '#ffe08a',
  },
  particles: { ambient: 'lantern', ambientColor: '#ffffff', accentColor: '#ffb347', burstColors: ['#ffd966', '#ff7b72', '#7ef0d6', '#c79bff'], count: 30 },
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
.nl13-hero{opacity:0;transform-box:view-box;transform-origin:200px 320px;transform:translateY(130px) scale(.2);transition:opacity .7s ease,transform 1.1s cubic-bezier(.2,1.5,.4,1)}
.nl13-glow{opacity:.15;transition:opacity .7s ease}
.nl13-lamp{opacity:.62;transform-box:view-box;transform-origin:200px 130px;transition:opacity .5s ease,transform .8s cubic-bezier(.2,1.7,.4,1)}
.nl13-lid{transform-box:view-box;transform-origin:200px 444px;transition:transform .7s cubic-bezier(.2,1.5,.4,1)}
.stage-1 .nl13-glow,.stage-2 .nl13-glow{opacity:.85}
.stage-1 .nl13-lamp,.stage-2 .nl13-lamp{opacity:1;transform:scale(1.18)}
.stage-1 .nl13-hero{opacity:.22;transform:translateY(40px) scale(.7)}
.stage-2 .nl13-hero{opacity:1;transform:none}
.stage-2 .nl13-lid{transform:translate(-30px,-58px) rotate(-22deg)}
`,
  svg: `<svg viewBox="0 0 400 620" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="ランタンと季節の風景のイラスト">
<defs><linearGradient id="nl13-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#140b2e"/><stop offset="1" stop-color="#4a2463"/></linearGradient>
<radialGradient id="nl13-glow"><stop offset="0" stop-color="#fff6c4"/><stop offset="1" stop-color="#fff6c4" stop-opacity="0"/></radialGradient></defs>
<rect x="0" y="0" width="400" height="620" rx="0" fill="url(#nl13-sky)"/>
<circle cx="14" cy="181.3" r="0.9" fill="#fff8dc" opacity="0.8"/><circle cx="77.5" cy="86" r="1.6" fill="#fff8dc" opacity="0.8"/><circle cx="203.9" cy="150.9" r="0.9" fill="#fff8dc" opacity="0.8"/><circle cx="327.5" cy="223.8" r="1.1" fill="#fff8dc" opacity="0.8"/><circle cx="315.2" cy="208.3" r="1" fill="#fff8dc" opacity="0.8"/><circle cx="46.2" cy="34.5" r="1.3" fill="#fff8dc" opacity="0.8"/><circle cx="242.2" cy="86.4" r="1.6" fill="#fff8dc" opacity="0.8"/><circle cx="64.4" cy="53.2" r="0.9" fill="#fff8dc" opacity="0.8"/><circle cx="133.6" cy="119.1" r="1" fill="#fff8dc" opacity="0.8"/><circle cx="310.4" cy="187.8" r="1.7" fill="#fff8dc" opacity="0.8"/><circle cx="364.6" cy="290.9" r="1.2" fill="#fff8dc" opacity="0.8"/><circle cx="39.3" cy="219" r="1" fill="#fff8dc" opacity="0.8"/><circle cx="33.6" cy="63.2" r="2.1" fill="#fff8dc" opacity="0.8"/><circle cx="88.7" cy="160.7" r="1.4" fill="#fff8dc" opacity="0.8"/><circle cx="234.8" cy="28.5" r="1.6" fill="#fff8dc" opacity="0.8"/><circle cx="57.9" cy="217.9" r="1.3" fill="#fff8dc" opacity="0.8"/><circle cx="70.2" cy="63.5" r="1.9" fill="#fff8dc" opacity="0.8"/><circle cx="366.4" cy="298.7" r="1" fill="#fff8dc" opacity="0.8"/><circle cx="12.9" cy="239.7" r="1.9" fill="#fff8dc" opacity="0.8"/><circle cx="327.7" cy="140.7" r="1.9" fill="#fff8dc" opacity="0.8"/><circle cx="318" cy="92" r="53.199999999999996" fill="#ffe3a0" opacity="0.16"/><circle cx="318" cy="92" r="39.199999999999996" fill="#ffe3a0" opacity="0.22"/><circle cx="318" cy="92" r="28" fill="#ffe3a0"/><path d="M0 440Q100 404 200 434T400 426V620H0Z" fill="#231140" /><path d="M20 440V330h14v30h16v-30h14v110Z" fill="#1a0c30" />
<g class="nl13-hero"><g transform="translate(200,320) rotate(0) scale(1.4)"><ellipse cx="-34" cy="8" rx="36" ry="50" fill="#e8751f" /><ellipse cx="34" cy="8" rx="36" ry="50" fill="#e8751f" /><ellipse cx="0" cy="8" rx="46" ry="56" fill="#ff9030" /><rect x="-7" y="-64" width="14" height="20" rx="4" fill="#4f7d3a"/><path d="M-36-8l24 4-14-22ZM36-8l-24 4 14-22ZM-38 20Q0 60 38 20L24 30L14 24L0 36L-14 24L-24 30Z" fill="#fff2a8" /></g><g transform="translate(74,238) rotate(0) scale(0.85)"><path d="M-30 44V-8a30 30 0 0 1 60 0V44l-10-9-10 9-10-9-10 9-10-9Z" fill="#f6f2ff" /><circle cx="-10" cy="-8" r="5" fill="#2a1b3d"/><circle cx="10" cy="-8" r="5" fill="#2a1b3d"/><ellipse cx="0" cy="9" rx="6" ry="8" fill="#2a1b3d" /><circle cx="-18" cy="4" r="5" fill="#ff9aa8" opacity="0.7"/><circle cx="18" cy="4" r="5" fill="#ff9aa8" opacity="0.7"/></g><g transform="translate(330,260) rotate(0) scale(0.7)"><path d="M-30 44V-8a30 30 0 0 1 60 0V44l-10-9-10 9-10-9-10 9-10-9Z" fill="#f6f2ff" /><circle cx="-10" cy="-8" r="5" fill="#2a1b3d"/><circle cx="10" cy="-8" r="5" fill="#2a1b3d"/><ellipse cx="0" cy="9" rx="6" ry="8" fill="#2a1b3d" /><circle cx="-18" cy="4" r="5" fill="#ff9aa8" opacity="0.7"/><circle cx="18" cy="4" r="5" fill="#ff9aa8" opacity="0.7"/></g></g>
<circle class="nl13-glow" cx="200" cy="130" r="76" fill="url(#nl13-glow)"/>
<g class="nl13-lamp"><path d="M200 74V94" fill="none" stroke="#5a3210" stroke-width="3" stroke-linecap="round" /><rect x="182" y="92" width="36" height="8" rx="3" fill="#5a3210"/><ellipse cx="200" cy="134" rx="32" ry="36" fill="#ff9b2f" /><path d="M184 104q-14 30 0 60M216 104q14 30 0 60M200 99v70" fill="none" stroke="#5a3210" stroke-width="2" stroke-linecap="round" /><rect x="184" y="168" width="32" height="8" rx="3" fill="#5a3210"/></g>
<ellipse cx="200" cy="516" rx="90" ry="12" fill="#000" opacity="0.2"/>
<rect x="148" y="450" width="104" height="62" rx="8" fill="#5b2d82"/><rect x="190" y="450" width="20" height="62" rx="0" fill="#ff9b2f"/><g class="nl13-lid"><rect x="140" y="434" width="120" height="20" rx="5" fill="#723aa3"/><rect x="190" y="434" width="20" height="20" rx="0" fill="#ff9b2f"/><path d="M200 434C172 408 156 430 186 434Z" fill="#ff9b2f" /><path d="M200 434C228 408 244 430 214 434Z" fill="#ff9b2f" /></g>
</svg>`,
};
