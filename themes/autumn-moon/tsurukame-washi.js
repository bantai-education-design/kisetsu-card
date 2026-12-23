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
    step1: '満月をタップ',
    step2: '贈り物の箱をタップ',
    introLead: 'さんから秋の便りが届きました',
    introGeneric: '満月をタップして、長寿の願いをひらきましょう',
    revealTitle: 'いつもありがとう',
    revealFromPrefix: '感謝を込めて、',
  },
  hotspots: [
    { x: 52, y: 10, w: 34, h: 16, label: '満月をタップ' },
    { x: 47, y: 88, w: 38, h: 18, label: '贈り物の箱をタップ' },
  ],
  // 絵の動き: [種類, 横%, 縦%, 幅%, 高さ%, 遅れ秒]
  artScene: [
    ['glow', 52, 10, 70],
    ['star', 52, 4, 22, 0, 0.3],
    ['star', 18, 42, 8, 0, 0.8],
    ['star', 82, 36, 7, 0, 1.5],
    ['star', 74, 70, 8, 0, 0.5],
    ['star', 26, 66, 6, 0, 1.1],
  ],
  // 画像を読み込めないときだけ使う下地
  svg: `<svg viewBox="0 0 400 620" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><rect width="400" height="620" fill="#f3ead8"/></svg>`,
};
