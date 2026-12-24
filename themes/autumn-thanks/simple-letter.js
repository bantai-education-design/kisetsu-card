export default {
  id: 'simple-letter',
  eventId: 'autumn-thanks',
  isLight: true,
  palette: {
    bg: 'linear-gradient(180deg, #fbf6ee, #efe1cc)',
    bgSolid: '#fbf6ee',
    accent: '#8a3b1c',
    cardBg: 'rgba(255, 251, 244, 0.95)',
    cardBorder: 'rgba(138,59,28,0.45)',
    cardText: '#2a2230',
    subText: '#54485a',
    btnBg: '#8a3b1c',
    btnText: '#ffffff',
    ringColor: '#8a3b1c',
  },
  particles: { ambient: 'petal', ambientColor: '#8a3b1c', accentColor: '#e8a53a', burstColors: ['#ffd966', '#ff7b72', '#7ef0d6', '#c79bff'], count: 30 },
  prompts: {
    step1: '一番星をタップ',
    step2: '贈り物の箱をタップ',
    introLead: 'さんから感謝の便りが届きました',
    introGeneric: '一番星をタップして、秋の手紙をひらきましょう',
    revealTitle: 'ありがとう！',
    revealFromPrefix: '感謝を込めて、',
  },
  hotspots: [
    { x: 50, y: 10, w: 24, h: 13, label: '一番星をタップ' },
    { x: 50, y: 88, w: 34, h: 16, label: '贈り物の箱をタップ' },
  ],
  // 絵の動き: [種類, 横%, 縦%, 幅%, 高さ%, 遅れ秒]
  artScene: [
    ['glow', 50, 10, 40],
    ['star', 50, 6, 20, 0, 0.3],
    ['star', 14, 40, 7, 0, 0.8],
    ['star', 86, 34, 6, 0, 1.5],
    ['glow', 50, 88, 34, 0, 0.6],
    ['star', 58, 83, 7, 0, 1.1],
  ],
  // 画像を読み込めないときだけ使う下地
  svg: `<svg viewBox="0 0 400 620" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><rect width="400" height="620" fill="#fbf6ee"/></svg>`,
};
