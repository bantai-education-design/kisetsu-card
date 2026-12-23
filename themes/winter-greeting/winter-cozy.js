export default {
  id: 'winter-cozy',
  eventId: 'winter-greeting',
  palette: {
    bg: 'linear-gradient(180deg, #3a4a6b, #d99c7c)',
    bgSolid: '#3a4a6b',
    accent: '#ffe9b0',
    cardBg: 'rgba(58,74,107,0.91)',
    cardBorder: 'rgba(255,233,176,0.45)',
    cardText: '#fbf8f2',
    subText: '#dbe2ee',
    btnBg: '#1d6a7a',
    btnText: '#ffffff',
    ringColor: '#ffe08a',
  },
  particles: { ambient: 'snow', ambientColor: '#ffffff', accentColor: '#ffe9b0', burstColors: ['#ffd966', '#ff7b72', '#7ef0d6', '#c79bff'], count: 30 },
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
.wc11-hero{opacity:0;transform-box:view-box;transform-origin:200px 320px;transform:translateY(130px) scale(.2);transition:opacity .7s ease,transform 1.1s cubic-bezier(.2,1.5,.4,1)}
.wc11-glow{opacity:.15;transition:opacity .7s ease}
.wc11-lamp{opacity:.62;transform-box:view-box;transform-origin:200px 130px;transition:opacity .5s ease,transform .8s cubic-bezier(.2,1.7,.4,1)}
.wc11-lid{transform-box:view-box;transform-origin:200px 444px;transition:transform .7s cubic-bezier(.2,1.5,.4,1)}
.stage-1 .wc11-glow,.stage-2 .wc11-glow{opacity:.85}
.stage-1 .wc11-lamp,.stage-2 .wc11-lamp{opacity:1;transform:scale(1.18)}
.stage-1 .wc11-hero{opacity:.22;transform:translateY(40px) scale(.7)}
.stage-2 .wc11-hero{opacity:1;transform:none}
.stage-2 .wc11-lid{transform:translate(-30px,-58px) rotate(-22deg)}
`,
  svg: `<svg viewBox="0 0 400 620" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="雪の結晶と季節の風景のイラスト">
<defs><linearGradient id="wc11-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a4a6b"/><stop offset="1" stop-color="#d99c7c"/></linearGradient>
<radialGradient id="wc11-glow"><stop offset="0" stop-color="#fff6c4"/><stop offset="1" stop-color="#fff6c4" stop-opacity="0"/></radialGradient></defs>
<rect x="0" y="0" width="400" height="620" rx="0" fill="url(#wc11-sky)"/>
<circle cx="13.5" cy="139.1" r="0.9" fill="#fff8dc" opacity="0.8"/><circle cx="183" cy="151.2" r="0.9" fill="#fff8dc" opacity="0.8"/><circle cx="97.5" cy="296.4" r="1.5" fill="#fff8dc" opacity="0.8"/><circle cx="135.2" cy="84.8" r="1.9" fill="#fff8dc" opacity="0.8"/><circle cx="220.3" cy="184.5" r="1.9" fill="#fff8dc" opacity="0.8"/><circle cx="339.9" cy="280.2" r="0.9" fill="#fff8dc" opacity="0.8"/><circle cx="59.4" cy="152.4" r="1" fill="#fff8dc" opacity="0.8"/><circle cx="113" cy="148.4" r="1.3" fill="#fff8dc" opacity="0.8"/><circle cx="162" cy="192" r="2.2" fill="#fff8dc" opacity="0.8"/><circle cx="276.3" cy="127.3" r="1.1" fill="#fff8dc" opacity="0.8"/><circle cx="282.3" cy="249.7" r="1" fill="#fff8dc" opacity="0.8"/><circle cx="284.9" cy="64.8" r="1.3" fill="#fff8dc" opacity="0.8"/><circle cx="282.7" cy="27.3" r="1.5" fill="#fff8dc" opacity="0.8"/><circle cx="354.9" cy="26.6" r="1.5" fill="#fff8dc" opacity="0.8"/><circle cx="163.3" cy="143.1" r="2" fill="#fff8dc" opacity="0.8"/><circle cx="136.6" cy="171" r="1.7" fill="#fff8dc" opacity="0.8"/><circle cx="71.4" cy="117.2" r="2" fill="#fff8dc" opacity="0.8"/><circle cx="335.7" cy="61.2" r="1.8" fill="#fff8dc" opacity="0.8"/><circle cx="305.3" cy="154.2" r="1" fill="#fff8dc" opacity="0.8"/><circle cx="332.4" cy="134.9" r="0.9" fill="#fff8dc" opacity="0.8"/><path d="M0 450Q100 428 200 444T400 436V620H0Z" fill="#f4ece4" /><g transform="translate(70,440) rotate(0) scale(1)"><ellipse cx="0" cy="20" rx="28" ry="34" fill="#d9584a" /><ellipse cx="24" cy="18" rx="10" ry="16" fill="#d9584a" /><rect x="-28" y="48" width="56" height="14" rx="6" fill="#fff3e0"/></g><g transform="translate(316,450) rotate(0) scale(1)"><rect x="-24" y="-10" width="48" height="44" rx="8" fill="#4e80ad"/><path d="M26 0q22 8 0 24" fill="none" stroke="#4e80ad" stroke-width="7" stroke-linecap="round" /><path d="M-10-18q-8-12 0-22M10-18q-8-12 0-22" fill="none" stroke="#ffffff" stroke-width="3" stroke-linecap="round" /></g>
<g class="wc11-hero"><g transform="translate(200,320) rotate(0) scale(1.25)"><circle cx="0" cy="24" r="46" fill="#ffffff"/><circle cx="0" cy="-34" r="32" fill="#ffffff"/><circle cx="-11" cy="-40" r="4" fill="#222"/><circle cx="11" cy="-40" r="4" fill="#222"/><path d="M0-32l22 5-22 5Z" fill="#f08a3c" /><rect x="-28" y="-76" width="56" height="16" rx="6" fill="#d9453c"/><rect x="-18" y="-92" width="36" height="20" rx="8" fill="#d9453c"/><rect x="-34" y="-8" width="68" height="13" rx="6" fill="#d9453c"/></g></g>
<circle class="wc11-glow" cx="200" cy="130" r="76" fill="url(#wc11-glow)"/>
<g class="wc11-lamp"><g transform="translate(200,130) rotate(0) scale(1)"><g transform="translate(0,0) rotate(0) scale(1)"><path d="M0 0V-36M0-22l-10-9M0-22l10-9" fill="none" stroke="#fff1d6" stroke-width="4.5" stroke-linecap="round" /></g><g transform="translate(0,0) rotate(60) scale(1)"><path d="M0 0V-36M0-22l-10-9M0-22l10-9" fill="none" stroke="#fff1d6" stroke-width="4.5" stroke-linecap="round" /></g><g transform="translate(0,0) rotate(120) scale(1)"><path d="M0 0V-36M0-22l-10-9M0-22l10-9" fill="none" stroke="#fff1d6" stroke-width="4.5" stroke-linecap="round" /></g><g transform="translate(0,0) rotate(180) scale(1)"><path d="M0 0V-36M0-22l-10-9M0-22l10-9" fill="none" stroke="#fff1d6" stroke-width="4.5" stroke-linecap="round" /></g><g transform="translate(0,0) rotate(240) scale(1)"><path d="M0 0V-36M0-22l-10-9M0-22l10-9" fill="none" stroke="#fff1d6" stroke-width="4.5" stroke-linecap="round" /></g><g transform="translate(0,0) rotate(300) scale(1)"><path d="M0 0V-36M0-22l-10-9M0-22l10-9" fill="none" stroke="#fff1d6" stroke-width="4.5" stroke-linecap="round" /></g><circle cx="0" cy="0" r="7" fill="#fff1d6"/></g></g>
<ellipse cx="200" cy="516" rx="90" ry="12" fill="#000" opacity="0.2"/>
<rect x="148" y="450" width="104" height="62" rx="8" fill="#8a5a44"/><rect x="190" y="450" width="20" height="62" rx="0" fill="#f4e3c1"/><g class="wc11-lid"><rect x="140" y="434" width="120" height="20" rx="5" fill="#a86e54"/><rect x="190" y="434" width="20" height="20" rx="0" fill="#f4e3c1"/><path d="M200 434C172 408 156 430 186 434Z" fill="#f4e3c1" /><path d="M200 434C228 408 244 430 214 434Z" fill="#f4e3c1" /></g>
</svg>`,
};
