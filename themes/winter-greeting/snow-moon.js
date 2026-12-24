export default {
  id: 'snow-moon',
  eventId: 'winter-greeting',
  palette: {
    bg: 'linear-gradient(180deg, #0a1834, #2b5180)',
    bgSolid: '#0a1834',
    accent: '#cfe8ff',
    cardBg: 'rgba(10,24,52,0.91)',
    cardBorder: 'rgba(207,232,255,0.45)',
    cardText: '#fbf8f2',
    subText: '#dbe2ee',
    btnBg: '#1d6a7a',
    btnText: '#ffffff',
    ringColor: '#ffe08a',
  },
  particles: { ambient: 'snow', ambientColor: '#ffffff', accentColor: '#cfe8ff', burstColors: ['#ffd966', '#ff7b72', '#7ef0d6', '#c79bff'], count: 30 },
  prompts: {
    step1: '満月をタップ',
    step2: '灯りのともる家をタップ',
    introLead: 'さんから冬の便りが届きました',
    introGeneric: '満月をタップして、雪の夜の便りをひらきましょう',
    revealTitle: '祝福を贈ります',
    revealFromPrefix: '心をこめて、',
  },
  hotspots: [
    { x: 52, y: 14, w: 40, h: 24, label: '満月をタップ' },
    { x: 60, y: 89, w: 36, h: 14, label: '灯りのともる家をタップ' },
  ],
  // 絵の動き: [種類, 横%, 縦%, 幅%, 高さ%, 遅れ秒]
  artScene: [
    ['glow', 52, 14, 56],
    ['star', 52, 9, 20, 0, 0.3],
    ['star', 14, 40, 7, 0, 0.8],
    ['star', 86, 34, 6, 0, 1.5],
    ['glow', 60, 89, 36, 0, 0.6],
    ['star', 68, 83, 7, 0, 1.1],
    ['snow', 0, 0, 100, 70],
  ],
  // 画像を読み込めないときだけ使う下地
  svg: `<svg viewBox="0 0 400 620" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><rect width="400" height="620" fill="#0a1834"/></svg>`,
};
