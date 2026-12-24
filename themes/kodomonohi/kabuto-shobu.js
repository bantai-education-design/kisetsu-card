export default {
  id: 'kabuto-shobu',
  eventId: 'kodomonohi',
  palette: {
    bg: 'linear-gradient(180deg, #14324a, #3f7268)',
    bgSolid: '#14324a',
    accent: '#f3d27a',
    cardBg: 'rgba(20,50,74,0.91)',
    cardBorder: 'rgba(243,210,122,0.45)',
    cardText: '#fbf8f2',
    subText: '#dbe2ee',
    btnBg: '#1d6a7a',
    btnText: '#ffffff',
    ringColor: '#ffe08a',
  },
  particles: { ambient: 'petal', ambientColor: '#ffffff', accentColor: '#f3d27a', burstColors: ['#ffd966', '#ff7b72', '#7ef0d6', '#c79bff'], count: 30 },
  prompts: {
    step1: '一番星をタップ',
    step2: '贈り物の箱をタップ',
    introLead: 'さんから五月の便りが届きました',
    introGeneric: '一番星をタップして、兜の勇ましい輝きを呼びましょう',
    revealTitle: 'すこやかに！',
    revealFromPrefix: 'ありがとうを込めて、',
  },
  hotspots: [
    { x: 50, y: 7, w: 24, h: 12, label: '一番星をタップ' },
    { x: 51, y: 92, w: 30, h: 12, label: '贈り物の箱をタップ' },
  ],
  // 絵の動き: [種類, 横%, 縦%, 幅%, 高さ%, 遅れ秒]
  artScene: [
    ['glow', 50, 7, 40],
    ['star', 50, 3, 20, 0, 0.3],
    ['star', 14, 40, 7, 0, 0.8],
    ['star', 86, 34, 6, 0, 1.5],
    ['glow', 51, 92, 30, 0, 0.6],
    ['star', 59, 87, 7, 0, 1.1],
  ],
  // 画像を読み込めないときだけ使う下地
  svg: `<svg viewBox="0 0 400 620" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><rect width="400" height="620" fill="#14324a"/></svg>`,
};
