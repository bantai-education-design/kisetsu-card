export default {
  id: 'tsukimi-dango',
  eventId: 'autumn-moon',
  palette: {
    bg: 'linear-gradient(180deg, #1f2b55, #8a6a86)',
    bgSolid: '#1f2b55',
    accent: '#ffe9a8',
    cardBg: 'rgba(31,43,85,0.91)',
    cardBorder: 'rgba(255,233,168,0.45)',
    cardText: '#fbf8f2',
    subText: '#dbe2ee',
    btnBg: '#1d6a7a',
    btnText: '#ffffff',
    ringColor: '#ffe08a',
  },
  particles: { ambient: 'gold', ambientColor: '#ffffff', accentColor: '#ffe9a8', burstColors: ['#ffd966', '#ff7b72', '#7ef0d6', '#c79bff'], count: 30 },
  prompts: {
    step1: '一番星をタップ',
    step2: '贈り物の箱をタップ',
    introLead: 'さんから秋の便りが届きました',
    introGeneric: '一番星をタップして、お月見の月を迎えましょう',
    revealTitle: 'いつもありがとう',
    revealFromPrefix: '感謝を込めて、',
  },
  hotspots: [
    { x: 50, y: 9, w: 24, h: 13, label: '一番星をタップ' },
    { x: 50, y: 90, w: 30, h: 14, label: '贈り物の箱をタップ' },
  ],
  // 絵の動き: [種類, 横%, 縦%, 幅%, 高さ%, 遅れ秒]
  artScene: [
    ['glow', 50, 9, 40],
    ['star', 50, 5, 20, 0, 0.3],
    ['star', 14, 40, 7, 0, 0.8],
    ['star', 86, 34, 6, 0, 1.5],
    ['glow', 50, 90, 30, 0, 0.6],
    ['star', 58, 85, 7, 0, 1.1],
  ],
  // 画像を読み込めないときだけ使う下地
  svg: `<svg viewBox="0 0 400 620" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><rect width="400" height="620" fill="#1f2b55"/></svg>`,
};
