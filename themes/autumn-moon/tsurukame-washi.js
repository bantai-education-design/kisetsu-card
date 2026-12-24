export default {
  id: 'tsurukame-washi',
  eventId: 'autumn-moon',
  isLight: true,
  palette: {
    bg: 'linear-gradient(180deg, #f3ead8, #e6d3ae)',
    bgSolid: '#f3ead8',
    accent: '#9a5b1e',
    cardBg: 'rgba(255, 251, 244, 0.95)',
    cardBorder: 'rgba(154,91,30,0.45)',
    cardText: '#2a2230',
    subText: '#54485a',
    btnBg: '#9a5b1e',
    btnText: '#ffffff',
    ringColor: '#9a5b1e',
  },
  particles: { ambient: 'gold', ambientColor: '#9a5b1e', accentColor: '#e8a53a', burstColors: ['#ffd966', '#ff7b72', '#7ef0d6', '#c79bff'], count: 30 },
  prompts: {
    step1: '一番星をタップ',
    step2: '贈り物の箱をタップ',
    introLead: 'さんから秋の便りが届きました',
    introGeneric: '一番星をタップして、月夜の鶴を迎えましょう',
    revealTitle: 'いつもありがとう',
    revealFromPrefix: '感謝を込めて、',
  },
  hotspots: [
    { x: 50, y: 10, w: 24, h: 13, label: '一番星をタップ' },
    { x: 50, y: 87, w: 24, h: 12, label: '贈り物の箱をタップ' },
  ],
  // 絵の動き: [種類, 横%, 縦%, 幅%, 高さ%, 遅れ秒]
  artScene: [
    ['glow', 50, 10, 40],
    ['star', 50, 6, 20, 0, 0.3],
    ['star', 14, 40, 7, 0, 0.8],
    ['star', 86, 34, 6, 0, 1.5],
    ['glow', 50, 87, 24, 0, 0.6],
    ['star', 58, 82, 7, 0, 1.1],
  ],
  // 画像を読み込めないときだけ使う下地
  svg: `<svg viewBox="0 0 400 620" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><rect width="400" height="620" fill="#f3ead8"/></svg>`,
};
