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
    step1: '雪の結晶をタップ',
    step2: '贈り物の箱をタップ',
    introLead: 'さんから冬の便りが届きました',
    introGeneric: '雪の結晶をタップして、冬の夜の贈り物をひらきましょう',
    revealTitle: '祝福を贈ります',
    revealFromPrefix: '心をこめて、',
  },
  hotspots: [
    { x: 50, y: 16, w: 34, h: 16, label: '雪の結晶をタップ' },
    { x: 50, y: 81, w: 38, h: 18, label: '贈り物の箱をタップ' },
  ],
  // 絵の動き: [種類, 横%, 縦%, 幅%, 高さ%, 遅れ秒]
  artScene: [
    ['glow', 50, 16, 70],
    ['star', 50, 10, 22, 0, 0.3],
    ['star', 18, 42, 8, 0, 0.8],
    ['star', 82, 36, 7, 0, 1.5],
    ['star', 74, 70, 8, 0, 0.5],
    ['star', 26, 66, 6, 0, 1.1],
    ['snow', 0, 0, 100, 70],
  ],
  // 画像を読み込めないときだけ使う下地
  svg: `<svg viewBox="0 0 400 620" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><rect width="400" height="620" fill="#0a1834"/></svg>`,
};
