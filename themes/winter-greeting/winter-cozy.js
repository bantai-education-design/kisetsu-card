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
    step1: '雪の飾りをタップ',
    step2: '小さな贈り物をタップ',
    introLead: 'さんから冬の便りが届きました',
    introGeneric: '雪の飾りをタップして、窓辺のぬくもりをひらきましょう',
    revealTitle: '祝福を贈ります',
    revealFromPrefix: '心をこめて、',
  },
  hotspots: [
    { x: 50, y: 14, w: 34, h: 16, label: '雪の飾りをタップ' },
    { x: 50, y: 86, w: 38, h: 18, label: '小さな贈り物をタップ' },
  ],
  // 絵の動き: [種類, 横%, 縦%, 幅%, 高さ%, 遅れ秒]
  artScene: [
    ['glow', 50, 14, 70],
    ['star', 50, 8, 22, 0, 0.3],
    ['star', 18, 42, 8, 0, 0.8],
    ['star', 82, 36, 7, 0, 1.5],
    ['star', 74, 70, 8, 0, 0.5],
    ['star', 26, 66, 6, 0, 1.1],
    ['snow', 0, 0, 100, 70],
  ],
  // 画像を読み込めないときだけ使う下地
  svg: `<svg viewBox="0 0 400 620" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><rect width="400" height="620" fill="#3a4a6b"/></svg>`,
};
