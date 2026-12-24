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
    step1: '灯りをタップ',
    step2: '贈り物の箱をタップ',
    introLead: 'さんから冬の便りが届きました',
    introGeneric: '灯りをタップして、ぬくもりの夜をのぞきましょう',
    revealTitle: '祝福を贈ります',
    revealFromPrefix: '心をこめて、',
  },
  hotspots: [
    { x: 61, y: 9, w: 22, h: 13, label: '灯りをタップ' },
    { x: 51, y: 87, w: 30, h: 14, label: '贈り物の箱をタップ' },
  ],
  // 絵の動き: [種類, 横%, 縦%, 幅%, 高さ%, 遅れ秒]
  artScene: [
    ['glow', 61, 9, 38],
    ['star', 61, 5, 20, 0, 0.3],
    ['star', 14, 40, 7, 0, 0.8],
    ['star', 86, 34, 6, 0, 1.5],
    ['glow', 51, 87, 30, 0, 0.6],
    ['star', 59, 82, 7, 0, 1.1],
    ['snow', 0, 0, 100, 80],
    ['fire', 65, 33, 14, 10],
    ['breathe', 47, 64, 42, 20],
  ],
  // 画像を読み込めないときだけ使う下地
  svg: `<svg viewBox="0 0 400 620" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><rect width="400" height="620" fill="#3a4a6b"/></svg>`,
};
