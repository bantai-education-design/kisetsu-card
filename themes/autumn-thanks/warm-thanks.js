export default {
  id: 'warm-thanks',
  eventId: 'autumn-thanks',
  isLight: true,
  palette: {
    bg: 'linear-gradient(180deg, #f7e3c8, #f2b98a)',
    bgSolid: '#f7e3c8',
    accent: '#9c3d14',
    cardBg: 'rgba(255, 251, 244, 0.95)',
    cardBorder: 'rgba(156,61,20,0.45)',
    cardText: '#2a2230',
    subText: '#54485a',
    btnBg: '#9c3d14',
    btnText: '#ffffff',
    ringColor: '#9c3d14',
  },
  particles: { ambient: 'petal', ambientColor: '#9c3d14', accentColor: '#e8a53a', burstColors: ['#ffd966', '#ff7b72', '#7ef0d6', '#c79bff'], count: 30 },
  prompts: {
    step1: '紅葉の葉をタップ',
    step2: '贈り物の箱をタップ',
    introLead: 'さんから感謝の便りが届きました',
    introGeneric: '紅葉の葉をタップして、公園の贈り物をひらきましょう',
    revealTitle: 'ありがとう！',
    revealFromPrefix: '感謝を込めて、',
  },
  hotspots: [
    { x: 50, y: 10, w: 34, h: 16, label: '紅葉の葉をタップ' },
    { x: 51, y: 66, w: 38, h: 18, label: '贈り物の箱をタップ' },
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
  svg: `<svg viewBox="0 0 400 620" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><rect width="400" height="620" fill="#f7e3c8"/></svg>`,
};
