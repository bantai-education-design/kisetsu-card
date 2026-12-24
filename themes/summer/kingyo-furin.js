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
    step1: '一番星をタップ',
    step2: '贈り物の箱をタップ',
    introLead: 'さんから夏の便りが届きました',
    introGeneric: '一番星をタップして、涼しい風鈴の音を呼びましょう',
    revealTitle: '暑中お見舞い！',
    revealFromPrefix: '涼しさを添えて、',
  },
  hotspots: [
    { x: 41, y: 13, w: 22, h: 13, label: '一番星をタップ' },
    { x: 48, y: 89, w: 30, h: 13, label: '贈り物の箱をタップ' },
  ],
  // 絵の動き: [種類, 横%, 縦%, 幅%, 高さ%, 遅れ秒]
  artScene: [
    ['glow', 41, 13, 38],
    ['star', 41, 9, 20, 0, 0.3],
    ['star', 14, 40, 7, 0, 0.8],
    ['star', 86, 34, 6, 0, 1.5],
    ['glow', 48, 89, 30, 0, 0.6],
    ['star', 56, 84, 7, 0, 1.1],
    ['breathe', 30, 58, 30, 20],
  ],
  // 画像を読み込めないときだけ使う下地
  svg: `<svg viewBox="0 0 400 620" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><rect width="400" height="620" fill="#bfe8f2"/></svg>`,
};
