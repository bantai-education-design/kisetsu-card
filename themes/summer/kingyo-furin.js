export default {
  id: 'kingyo-furin',
  eventId: 'summer',
  isLight: true,
  palette: {
    bg: 'linear-gradient(180deg, #bfe8f2, #f2fbfd)',
    bgSolid: '#bfe8f2',
    accent: '#1678a0',
    cardBg: 'rgba(255, 251, 244, 0.95)',
    cardBorder: 'rgba(22,120,160,0.45)',
    cardText: '#2a2230',
    subText: '#54485a',
    btnBg: '#1678a0',
    btnText: '#ffffff',
    ringColor: '#1678a0',
  },
  particles: { ambient: 'ember', ambientColor: '#1678a0', accentColor: '#e8a53a', burstColors: ['#ffd966', '#ff7b72', '#7ef0d6', '#c79bff'], count: 30 },
  prompts: {
    step1: '風鈴をタップ',
    step2: '贈り物の箱をタップ',
    introLead: 'さんから夏の便りが届きました',
    introGeneric: '風鈴を鳴らして、涼をとどけましょう',
    revealTitle: '暑中お見舞い！',
    revealFromPrefix: '涼しさを添えて、',
  },
  hotspots: [
    { x: 50, y: 10, w: 34, h: 16, label: '風鈴をタップ' },
    { x: 50, y: 80, w: 38, h: 18, label: '贈り物の箱をタップ' },
  ],
  // 絵の動き: [種類, 横%, 縦%, 幅%, 高さ%, 遅れ秒]
  artScene: [
    ['glow', 50, 10, 70],
    ['star', 50, 4, 22, 0, 0.3],
    ['star', 18, 42, 8, 0, 0.8],
    ['star', 82, 36, 7, 0, 1.5],
    ['star', 74, 70, 8, 0, 0.5],
    ['star', 26, 66, 6, 0, 1.1],
  ],
  // 画像を読み込めないときだけ使う下地
  svg: `<svg viewBox="0 0 400 620" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><rect width="400" height="620" fill="#bfe8f2"/></svg>`,
};
