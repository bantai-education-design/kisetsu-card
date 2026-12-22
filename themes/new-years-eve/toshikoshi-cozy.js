export default {
  id: 'toshikoshi-cozy',
  eventId: 'new-years-eve',
  name: 'ほっこり年越し',
  styleLabel: 'ほっこり・かわいい',
  palette: {
    bg: 'radial-gradient(ellipse at 50% 28%, #47374e 0%, #2b2033 56%, #1a1321 100%)',
    bgSolid: '#1a1321',
    accent: '#f7d288',
    cardBg: 'rgba(34, 24, 42, 0.92)',
    cardBorder: 'rgba(247, 210, 136, 0.44)',
    cardText: '#fcf6ec',
    subText: '#dfd1e8',
    btnBg: '#c96f32',
    btnText: '#ffffff',
    ringColor: '#f7d288',
  },
  particles: {
    ambient: 'ember',
    ambientColor: '#f7dec0',
    accentColor: '#f7d288',
    burstColors: ['#f7d288', '#f2a46f', '#ffeed1', '#e8b9cf'],
    count: 30,
  },
  prompts: {
    step1: '湯気のあたりをタップ',
    step2: '感謝の札をタップ',
    senderTagPrefix: '送り主：',
    introLead: 'さんから温かい年越しカードが届きました',
    introGeneric: '年越しそばの湯気をタップして、一年の労いをひらきましょう',
    revealTitle: '今年もお疲れさまでした',
    revealFromPrefix: 'ありがとうをこめて、',
  },
  hotspots: [
    { x: 50, y: 31, w: 30, h: 18, label: '年越しそばの湯気をタップする' },
    { x: 50, y: 78, w: 34, h: 14, label: '感謝の木札をタップする' },
  ],
  stageTag: { x: 50, y: 77.9, maxW: 128, color: '#4d2e19', showAtStage: 0 },
  css: `
    .tc-steam { opacity: 0.45; transform: translateY(0); transition: opacity 0.8s ease, transform 1s ease; }
    .tc-lantern { opacity: 0.4; transition: opacity 0.7s ease; }
    .tc-card { transform-origin: 200px 484px; transition: transform 0.7s cubic-bezier(0.22,1,0.36,1); }
    .stage-1 .tc-steam, .stage-2 .tc-steam { opacity: 0.95; transform: translateY(-16px); }
    .stage-1 .tc-lantern, .stage-2 .tc-lantern { opacity: 1; }
    .stage-2 .tc-card { transform: scale(1.06); }
  `,
  svg: `<svg viewBox="0 0 400 620" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="温かい年越しそばと提灯のイラスト">
  <defs>
    <linearGradient id="tc-wall" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#2a1f33"/><stop offset="100%" stop-color="#48364e"/>
    </linearGradient>
    <radialGradient id="tc-lamp" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#ffeab8" stop-opacity="0.9"/><stop offset="100%" stop-color="#e89a4c" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="tc-bowl" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#2e3f5c"/><stop offset="100%" stop-color="#19253b"/>
    </linearGradient>
    <linearGradient id="tc-table" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#7c5234"/><stop offset="100%" stop-color="#4a2e1c"/>
    </linearGradient>
  </defs>
  <rect width="400" height="620" fill="url(#tc-wall)"/>
  <g class="tc-lantern">
    <circle cx="84" cy="120" r="56" fill="url(#tc-lamp)"/>
    <circle cx="316" cy="120" r="56" fill="url(#tc-lamp)"/>
    <ellipse cx="84" cy="120" rx="22" ry="26" fill="#f3b664" stroke="#9e5a24" stroke-width="2"/>
    <ellipse cx="316" cy="120" rx="22" ry="26" fill="#f3b664" stroke="#9e5a24" stroke-width="2"/>
    <line x1="84" y1="0" x2="84" y2="94" stroke="#d5ab66" stroke-width="2"/>
    <line x1="316" y1="0" x2="316" y2="94" stroke="#d5ab66" stroke-width="2"/>
  </g>
  <rect x="0" y="380" width="400" height="240" fill="url(#tc-table)"/>
  <rect x="0" y="376" width="400" height="8" fill="#9c6c46"/>
  <g class="tc-steam" fill="none" stroke="#fff4e0" stroke-width="5" stroke-linecap="round">
    <path d="M160 278 Q144 240 162 204 T158 148"/>
    <path d="M200 268 Q220 226 198 188 T206 132"/>
    <path d="M240 280 Q254 242 238 208 T242 156"/>
  </g>
  <ellipse cx="200" cy="408" rx="112" ry="18" fill="#2c1a10" opacity="0.45"/>
  <g>
    <path d="M88 308 Q88 416 200 416 Q312 416 312 308 Z" fill="url(#tc-bowl)" stroke="#d8a85c" stroke-width="3"/>
    <ellipse cx="200" cy="308" rx="112" ry="30" fill="#6b4426" stroke="#e4bc73" stroke-width="3"/>
    <ellipse cx="200" cy="310" rx="98" ry="22" fill="#8b5b33"/>
    <path d="M126 308 Q166 290 210 310 T274 304 M134 316 Q178 300 218 318 T268 314" fill="none" stroke="#d9c6a3" stroke-width="4.5" stroke-linecap="round"/>
    <circle cx="164" cy="306" r="14" fill="#fff5e6" stroke="#e07b82" stroke-width="3"/>
    <path d="M158 306 Q164 298 170 306 Q164 312 160 306" fill="none" stroke="#e07b82" stroke-width="2.5"/>
    <path d="M206 300 C216 276 254 274 260 296 C252 312 222 316 206 300 Z" fill="#f28c46"/>
    <path d="M254 294 L276 286 L270 308 Z" fill="#d6582a"/>
    <g fill="#5b9c5c">
      <ellipse cx="202" cy="316" rx="8" ry="5"/><ellipse cx="188" cy="318" rx="7" ry="4"/>
    </g>
    <line x1="210" y1="286" x2="328" y2="236" stroke="#d8a25e" stroke-width="5" stroke-linecap="round"/>
    <line x1="224" y1="296" x2="338" y2="248" stroke="#c78e4a" stroke-width="5" stroke-linecap="round"/>
  </g>
  <g class="tc-card kc-plate">
    <rect x="122" y="458" width="156" height="50" rx="10" fill="#f8ecd2" stroke="#c9964c" stroke-width="2.5"/>
    <rect x="130" y="464" width="140" height="38" rx="6" fill="none" stroke="#d8b578" stroke-width="1"/>
  </g>
</svg>`,
};
