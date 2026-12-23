export default {
  id: 'sasa-wagara',
  eventId: 'tanabata',
  palette: {
    bg: 'linear-gradient(180deg, #0e2a3b, #2b6a66)',
    bgSolid: '#0e2a3b',
    accent: '#f3d27a',
    cardBg: 'rgba(14,42,59,0.91)',
    cardBorder: 'rgba(243,210,122,0.45)',
    cardText: '#fbf8f2',
    subText: '#dbe2ee',
    btnBg: '#1d6a7a',
    btnText: '#ffffff',
    ringColor: '#ffe08a',
  },
  particles: { ambient: 'gold', ambientColor: '#ffffff', accentColor: '#f3d27a', burstColors: ['#ffd966', '#ff7b72', '#7ef0d6', '#c79bff'], count: 30 },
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
.sw11-hero{opacity:0;transform-box:view-box;transform-origin:200px 320px;transform:translateY(130px) scale(.2);transition:opacity .7s ease,transform 1.1s cubic-bezier(.2,1.5,.4,1)}
.sw11-glow{opacity:.15;transition:opacity .7s ease}
.sw11-lamp{opacity:.62;transform-box:view-box;transform-origin:200px 130px;transition:opacity .5s ease,transform .8s cubic-bezier(.2,1.7,.4,1)}
.sw11-lid{transform-box:view-box;transform-origin:200px 444px;transition:transform .7s cubic-bezier(.2,1.5,.4,1)}
.stage-1 .sw11-glow,.stage-2 .sw11-glow{opacity:.85}
.stage-1 .sw11-lamp,.stage-2 .sw11-lamp{opacity:1;transform:scale(1.18)}
.stage-1 .sw11-hero{opacity:.22;transform:translateY(40px) scale(.7)}
.stage-2 .sw11-hero{opacity:1;transform:none}
.stage-2 .sw11-lid{transform:translate(-30px,-58px) rotate(-22deg)}
`,
  svg: `<svg viewBox="0 0 400 620" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="一番星と季節の風景のイラスト">
<defs><linearGradient id="sw11-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0e2a3b"/><stop offset="1" stop-color="#2b6a66"/></linearGradient>
<radialGradient id="sw11-glow"><stop offset="0" stop-color="#fff6c4"/><stop offset="1" stop-color="#fff6c4" stop-opacity="0"/></radialGradient></defs>
<rect x="0" y="0" width="400" height="620" rx="0" fill="url(#sw11-sky)"/>
<circle cx="13.3" cy="191.5" r="1.4" fill="#fff8dc" opacity="0.8"/><circle cx="285.8" cy="236.5" r="1.3" fill="#fff8dc" opacity="0.8"/><circle cx="39.8" cy="160.9" r="2.2" fill="#fff8dc" opacity="0.8"/><circle cx="277.9" cy="170.3" r="2.2" fill="#fff8dc" opacity="0.8"/><circle cx="343.9" cy="96" r="1.1" fill="#fff8dc" opacity="0.8"/><circle cx="153.7" cy="289.5" r="1.5" fill="#fff8dc" opacity="0.8"/><circle cx="177.6" cy="298.4" r="1" fill="#fff8dc" opacity="0.8"/><circle cx="107.8" cy="299.2" r="2.2" fill="#fff8dc" opacity="0.8"/><circle cx="278.6" cy="106.8" r="1.9" fill="#fff8dc" opacity="0.8"/><circle cx="347.6" cy="163.2" r="1.1" fill="#fff8dc" opacity="0.8"/><circle cx="285.6" cy="230.9" r="1.5" fill="#fff8dc" opacity="0.8"/><circle cx="216.4" cy="255.9" r="1.3" fill="#fff8dc" opacity="0.8"/><circle cx="135.7" cy="117" r="0.9" fill="#fff8dc" opacity="0.8"/><circle cx="173.4" cy="152.2" r="1.8" fill="#fff8dc" opacity="0.8"/><circle cx="384.3" cy="290.2" r="1.1" fill="#fff8dc" opacity="0.8"/><circle cx="186" cy="81.5" r="1.3" fill="#fff8dc" opacity="0.8"/><circle cx="348.2" cy="50.1" r="1.5" fill="#fff8dc" opacity="0.8"/><circle cx="332.6" cy="80.6" r="1.3" fill="#fff8dc" opacity="0.8"/><circle cx="278.4" cy="110.6" r="1.6" fill="#fff8dc" opacity="0.8"/><circle cx="278.1" cy="158.1" r="0.9" fill="#fff8dc" opacity="0.8"/><circle cx="181.4" cy="161.9" r="1.5" fill="#fff8dc" opacity="0.8"/><circle cx="74.4" cy="79.6" r="2" fill="#fff8dc" opacity="0.8"/><circle cx="246.3" cy="143.6" r="1" fill="#fff8dc" opacity="0.8"/><circle cx="253.3" cy="99.2" r="1.1" fill="#fff8dc" opacity="0.8"/><circle cx="287.2" cy="186.9" r="1.4" fill="#fff8dc" opacity="0.8"/><circle cx="63.8" cy="206.1" r="1.4" fill="#fff8dc" opacity="0.8"/><circle cx="388.6" cy="192.6" r="1.4" fill="#fff8dc" opacity="0.8"/><circle cx="306.2" cy="178.4" r="1" fill="#fff8dc" opacity="0.8"/><circle cx="66.8" cy="273.3" r="0.8" fill="#fff8dc" opacity="0.8"/><circle cx="21.8" cy="132" r="1.7" fill="#fff8dc" opacity="0.8"/><path d="M0 474Q100 456 200 468T400 460V620H0Z" fill="#123a37" />
<g class="sw11-hero"><path d="M58 500Q70 300 150 170M342 500Q330 300 256 176" fill="none" stroke="#4f9d5d" stroke-width="7" stroke-linecap="round" /><g transform="translate(56.8,190) rotate(-44.2) scale(1)"><ellipse cx="0" cy="0" rx="25" ry="6" fill="#6cc178" /></g><g transform="translate(82.4,215) rotate(-33.7) scale(1)"><ellipse cx="0" cy="0" rx="25" ry="6" fill="#6cc178" /></g><g transform="translate(69.8,240) rotate(0.2) scale(1)"><ellipse cx="0" cy="0" rx="25" ry="6" fill="#6cc178" /></g><g transform="translate(58.4,265) rotate(5.8) scale(1)"><ellipse cx="0" cy="0" rx="25" ry="6" fill="#6cc178" /></g><g transform="translate(56.1,290) rotate(37.6) scale(1)"><ellipse cx="0" cy="0" rx="25" ry="6" fill="#6cc178" /></g><g transform="translate(95.7,315) rotate(53.3) scale(1)"><ellipse cx="0" cy="0" rx="25" ry="6" fill="#6cc178" /></g><g transform="translate(104.6,340) rotate(-10) scale(1)"><ellipse cx="0" cy="0" rx="25" ry="6" fill="#6cc178" /></g><g transform="translate(58.1,365) rotate(35.4) scale(1)"><ellipse cx="0" cy="0" rx="25" ry="6" fill="#6cc178" /></g><g transform="translate(63.8,390) rotate(10) scale(1)"><ellipse cx="0" cy="0" rx="25" ry="6" fill="#6cc178" /></g><g transform="translate(86.2,415) rotate(34.9) scale(1)"><ellipse cx="0" cy="0" rx="25" ry="6" fill="#6cc178" /></g><g transform="translate(83.1,440) rotate(-15.4) scale(1)"><ellipse cx="0" cy="0" rx="25" ry="6" fill="#6cc178" /></g><g transform="translate(296.5,190) rotate(-49.9) scale(1)"><ellipse cx="0" cy="0" rx="25" ry="6" fill="#6cc178" /></g><g transform="translate(309.5,215) rotate(-39.8) scale(1)"><ellipse cx="0" cy="0" rx="25" ry="6" fill="#6cc178" /></g><g transform="translate(300.2,240) rotate(1.8) scale(1)"><ellipse cx="0" cy="0" rx="25" ry="6" fill="#6cc178" /></g><g transform="translate(341,265) rotate(-12.9) scale(1)"><ellipse cx="0" cy="0" rx="25" ry="6" fill="#6cc178" /></g><g transform="translate(308.4,290) rotate(51.6) scale(1)"><ellipse cx="0" cy="0" rx="25" ry="6" fill="#6cc178" /></g><g transform="translate(332.8,315) rotate(13.5) scale(1)"><ellipse cx="0" cy="0" rx="25" ry="6" fill="#6cc178" /></g><g transform="translate(306.9,340) rotate(29.7) scale(1)"><ellipse cx="0" cy="0" rx="25" ry="6" fill="#6cc178" /></g><g transform="translate(336.9,365) rotate(8.9) scale(1)"><ellipse cx="0" cy="0" rx="25" ry="6" fill="#6cc178" /></g><g transform="translate(336.9,390) rotate(1.8) scale(1)"><ellipse cx="0" cy="0" rx="25" ry="6" fill="#6cc178" /></g><g transform="translate(298.1,415) rotate(36.2) scale(1)"><ellipse cx="0" cy="0" rx="25" ry="6" fill="#6cc178" /></g><g transform="translate(326.7,440) rotate(-27.5) scale(1)"><ellipse cx="0" cy="0" rx="25" ry="6" fill="#6cc178" /></g><g transform="translate(104,240) rotate(-8.1) scale(1)"><path d="M0-18V0" fill="none" stroke="#ffffff" stroke-width="1.5" stroke-linecap="round" /><rect x="-11" y="0" width="22" height="54" rx="2" fill="#f2a0b5"/></g><g transform="translate(140,290) rotate(-5.8) scale(1)"><path d="M0-18V0" fill="none" stroke="#ffffff" stroke-width="1.5" stroke-linecap="round" /><rect x="-11" y="0" width="22" height="54" rx="2" fill="#f6d57a"/></g><g transform="translate(92,350) rotate(-5.7) scale(1)"><path d="M0-18V0" fill="none" stroke="#ffffff" stroke-width="1.5" stroke-linecap="round" /><rect x="-11" y="0" width="22" height="54" rx="2" fill="#8fc7f0"/></g><g transform="translate(128,392) rotate(-3.6) scale(1)"><path d="M0-18V0" fill="none" stroke="#ffffff" stroke-width="1.5" stroke-linecap="round" /><rect x="-11" y="0" width="22" height="54" rx="2" fill="#c6a6ee"/></g><g transform="translate(296,240) rotate(-9.7) scale(1)"><path d="M0-18V0" fill="none" stroke="#ffffff" stroke-width="1.5" stroke-linecap="round" /><rect x="-11" y="0" width="22" height="54" rx="2" fill="#f2a0b5"/></g><g transform="translate(260,290) rotate(-9) scale(1)"><path d="M0-18V0" fill="none" stroke="#ffffff" stroke-width="1.5" stroke-linecap="round" /><rect x="-11" y="0" width="22" height="54" rx="2" fill="#f6d57a"/></g><g transform="translate(308,350) rotate(-5) scale(1)"><path d="M0-18V0" fill="none" stroke="#ffffff" stroke-width="1.5" stroke-linecap="round" /><rect x="-11" y="0" width="22" height="54" rx="2" fill="#8fc7f0"/></g><g transform="translate(272,392) rotate(2.8) scale(1)"><path d="M0-18V0" fill="none" stroke="#ffffff" stroke-width="1.5" stroke-linecap="round" /><rect x="-11" y="0" width="22" height="54" rx="2" fill="#c6a6ee"/></g></g>
<circle class="sw11-glow" cx="200" cy="130" r="76" fill="url(#sw11-glow)"/>
<g class="sw11-lamp"><polygon points="200,96 209,117.6 232.3,119.5 214.6,134.7 220,157.5 200,145.3 180,157.5 185.4,134.7 167.7,119.5 191,117.6 " fill="#f3d27a"/></g>
<ellipse cx="200" cy="516" rx="90" ry="12" fill="#000" opacity="0.2"/>
<rect x="148" y="450" width="104" height="62" rx="8" fill="#7a2d3a"/><rect x="190" y="450" width="20" height="62" rx="0" fill="#f3d27a"/><g class="sw11-lid"><rect x="140" y="434" width="120" height="20" rx="5" fill="#963a49"/><rect x="190" y="434" width="20" height="20" rx="0" fill="#f3d27a"/><path d="M200 434C172 408 156 430 186 434Z" fill="#f3d27a" /><path d="M200 434C228 408 244 430 214 434Z" fill="#f3d27a" /></g>
</svg>`,
};
