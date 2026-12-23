export default {
  id: 'tsukimi-dango',
  eventId: 'autumn-moon',
  palette: {
    bg: 'linear-gradient(180deg, #1f2b55, #8a6a86)',
    bgSolid: '#1f2b55',
    accent: '#ffe9a8',
    cardBg: 'rgba(31,43,85,0.91)',
    cardBorder: 'rgba(255,233,168,0.45)',
    cardText: '#fbf8f2',
    subText: '#dbe2ee',
    btnBg: '#1d6a7a',
    btnText: '#ffffff',
    ringColor: '#ffe08a',
  },
  particles: { ambient: 'gold', ambientColor: '#ffffff', accentColor: '#ffe9a8', burstColors: ['#ffd966', '#ff7b72', '#7ef0d6', '#c79bff'], count: 30 },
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
.td13-hero{opacity:0;transform-box:view-box;transform-origin:200px 320px;transform:translateY(130px) scale(.2);transition:opacity .7s ease,transform 1.1s cubic-bezier(.2,1.5,.4,1)}
.td13-glow{opacity:.15;transition:opacity .7s ease}
.td13-lamp{opacity:.62;transform-box:view-box;transform-origin:200px 130px;transition:opacity .5s ease,transform .8s cubic-bezier(.2,1.7,.4,1)}
.td13-lid{transform-box:view-box;transform-origin:200px 444px;transition:transform .7s cubic-bezier(.2,1.5,.4,1)}
.stage-1 .td13-glow,.stage-2 .td13-glow{opacity:.85}
.stage-1 .td13-lamp,.stage-2 .td13-lamp{opacity:1;transform:scale(1.18)}
.stage-1 .td13-hero{opacity:.22;transform:translateY(40px) scale(.7)}
.stage-2 .td13-hero{opacity:1;transform:none}
.stage-2 .td13-lid{transform:translate(-30px,-58px) rotate(-22deg)}
`,
  svg: `<svg viewBox="0 0 400 620" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="満月と季節の風景のイラスト">
<defs><linearGradient id="td13-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1f2b55"/><stop offset="1" stop-color="#8a6a86"/></linearGradient>
<radialGradient id="td13-glow"><stop offset="0" stop-color="#fff6c4"/><stop offset="1" stop-color="#fff6c4" stop-opacity="0"/></radialGradient></defs>
<rect x="0" y="0" width="400" height="620" rx="0" fill="url(#td13-sky)"/>
<circle cx="14" cy="218.1" r="2" fill="#fff8dc" opacity="0.8"/><circle cx="251.8" cy="235.2" r="1.9" fill="#fff8dc" opacity="0.8"/><circle cx="221.8" cy="60.9" r="1.8" fill="#fff8dc" opacity="0.8"/><circle cx="302.6" cy="51.2" r="1.8" fill="#fff8dc" opacity="0.8"/><circle cx="251" cy="217.9" r="1.1" fill="#fff8dc" opacity="0.8"/><circle cx="247.5" cy="222.4" r="1.4" fill="#fff8dc" opacity="0.8"/><circle cx="387.9" cy="105.1" r="0.8" fill="#fff8dc" opacity="0.8"/><circle cx="325.4" cy="218.1" r="0.8" fill="#fff8dc" opacity="0.8"/><circle cx="75.2" cy="266.6" r="1.1" fill="#fff8dc" opacity="0.8"/><circle cx="178.9" cy="24.2" r="1.2" fill="#fff8dc" opacity="0.8"/><circle cx="330.5" cy="224.3" r="1.6" fill="#fff8dc" opacity="0.8"/><circle cx="57.3" cy="145.1" r="1.4" fill="#fff8dc" opacity="0.8"/><circle cx="274" cy="275" r="2" fill="#fff8dc" opacity="0.8"/><circle cx="227.6" cy="229.9" r="1.4" fill="#fff8dc" opacity="0.8"/><circle cx="129.4" cy="239.4" r="1.1" fill="#fff8dc" opacity="0.8"/><circle cx="85.5" cy="114.8" r="1.1" fill="#fff8dc" opacity="0.8"/><circle cx="173.8" cy="185.7" r="1.5" fill="#fff8dc" opacity="0.8"/><circle cx="167.9" cy="85.3" r="1.4" fill="#fff8dc" opacity="0.8"/><circle cx="149.5" cy="286.3" r="1.2" fill="#fff8dc" opacity="0.8"/><circle cx="288.8" cy="115.2" r="2" fill="#fff8dc" opacity="0.8"/><path d="M0 456Q100 434 200 450T400 442V620H0Z" fill="#2c2f52" />
<g class="td13-hero"><g transform="translate(200,322) rotate(0) scale(1.35)"><circle cx="-44" cy="26" r="23" fill="#fff8e8"/><circle cx="-51" cy="22" r="3" fill="#4a3428"/><circle cx="-37" cy="22" r="3" fill="#4a3428"/><path d="M-49 31q5 5 10 0" fill="none" stroke="#4a3428" stroke-width="2" stroke-linecap="round" /><circle cx="0" cy="26" r="23" fill="#fff8e8"/><circle cx="-7" cy="22" r="3" fill="#4a3428"/><circle cx="7" cy="22" r="3" fill="#4a3428"/><path d="M-5 31q5 5 10 0" fill="none" stroke="#4a3428" stroke-width="2" stroke-linecap="round" /><circle cx="44" cy="26" r="23" fill="#fff8e8"/><circle cx="37" cy="22" r="3" fill="#4a3428"/><circle cx="51" cy="22" r="3" fill="#4a3428"/><path d="M39 31q5 5 10 0" fill="none" stroke="#4a3428" stroke-width="2" stroke-linecap="round" /><circle cx="-22" cy="-10" r="23" fill="#fff8e8"/><circle cx="-29" cy="-14" r="3" fill="#4a3428"/><circle cx="-15" cy="-14" r="3" fill="#4a3428"/><path d="M-27 -5q5 5 10 0" fill="none" stroke="#4a3428" stroke-width="2" stroke-linecap="round" /><circle cx="22" cy="-10" r="23" fill="#fff8e8"/><circle cx="15" cy="-14" r="3" fill="#4a3428"/><circle cx="29" cy="-14" r="3" fill="#4a3428"/><path d="M17 -5q5 5 10 0" fill="none" stroke="#4a3428" stroke-width="2" stroke-linecap="round" /><circle cx="0" cy="-46" r="23" fill="#fff8e8"/><circle cx="-7" cy="-50" r="3" fill="#4a3428"/><circle cx="7" cy="-50" r="3" fill="#4a3428"/><path d="M-5 -41q5 5 10 0" fill="none" stroke="#4a3428" stroke-width="2" stroke-linecap="round" /><rect x="-76" y="48" width="152" height="14" rx="5" fill="#b98a4e"/><path d="M-52 62h104l12 24H-64Z" fill="#9a6c36" /></g><g transform="translate(70,420) rotate(0) scale(0.8)"><ellipse cx="-4" cy="16" rx="26" ry="22" fill="#fff" /><circle cx="16" cy="-8" r="17" fill="#fff"/><ellipse cx="10" cy="-38" rx="6" ry="21" fill="#fff" transform="rotate(-12 10 -38)"/><ellipse cx="27" cy="-36" rx="6" ry="20" fill="#fff" transform="rotate(14 27 -36)"/><circle cx="23" cy="-10" r="2.6" fill="#a62c24"/><circle cx="-30" cy="18" r="9" fill="#fff"/></g><g transform="translate(400,0) scale(-1,1)"><g transform="translate(70,420) rotate(0) scale(0.8)"><ellipse cx="-4" cy="16" rx="26" ry="22" fill="#fff" /><circle cx="16" cy="-8" r="17" fill="#fff"/><ellipse cx="10" cy="-38" rx="6" ry="21" fill="#fff" transform="rotate(-12 10 -38)"/><ellipse cx="27" cy="-36" rx="6" ry="20" fill="#fff" transform="rotate(14 27 -36)"/><circle cx="23" cy="-10" r="2.6" fill="#a62c24"/><circle cx="-30" cy="18" r="9" fill="#fff"/></g></g></g>
<circle class="td13-glow" cx="200" cy="130" r="76" fill="url(#td13-glow)"/>
<g class="td13-lamp"><circle cx="200" cy="130" r="60.8" fill="#fff0b0" opacity="0.16"/><circle cx="200" cy="130" r="44.8" fill="#fff0b0" opacity="0.22"/><circle cx="200" cy="130" r="32" fill="#fff0b0"/></g>
<ellipse cx="200" cy="516" rx="90" ry="12" fill="#000" opacity="0.2"/>
<rect x="148" y="450" width="104" height="62" rx="8" fill="#4f6b4a"/><rect x="190" y="450" width="20" height="62" rx="0" fill="#f6d57a"/><g class="td13-lid"><rect x="140" y="434" width="120" height="20" rx="5" fill="#63855c"/><rect x="190" y="434" width="20" height="20" rx="0" fill="#f6d57a"/><path d="M200 434C172 408 156 430 186 434Z" fill="#f6d57a" /><path d="M200 434C228 408 244 430 214 434Z" fill="#f6d57a" /></g>
</svg>`,
};
