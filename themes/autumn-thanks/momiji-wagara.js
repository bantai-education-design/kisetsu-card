export default {
  id: 'momiji-wagara',
  eventId: 'autumn-thanks',
  palette: {
    bg: 'linear-gradient(180deg, #3a1210, #8a2f1f)',
    bgSolid: '#3a1210',
    accent: '#ffd27a',
    cardBg: 'rgba(58,18,16,0.91)',
    cardBorder: 'rgba(255,210,122,0.45)',
    cardText: '#fbf8f2',
    subText: '#dbe2ee',
    btnBg: '#1d6a7a',
    btnText: '#ffffff',
    ringColor: '#ffe08a',
  },
  particles: { ambient: 'petal', ambientColor: '#ffffff', accentColor: '#ffd27a', burstColors: ['#ffd966', '#ff7b72', '#7ef0d6', '#c79bff'], count: 30 },
  prompts: {
    step1: '紅葉の葉をタップ',
    step2: '贈り物の包みをタップ',
    introLead: 'さんから感謝の便りが届きました',
    introGeneric: '紅葉の葉をタップして、紅葉の便りをひらきましょう',
    revealTitle: 'ありがとう！',
    revealFromPrefix: '感謝を込めて、',
  },
  hotspots: [
    { x: 52, y: 8, w: 40, h: 15, label: '紅葉の葉をタップ' },
    { x: 49, y: 87, w: 56, h: 16, label: '贈り物の包みをタップ' },
  ],
  // 絵の動き: [種類, 横%, 縦%, 幅%, 高さ%, 遅れ秒]
  artScene: [
    ['glow', 52, 8, 56],
    ['star', 52, 3, 20, 0, 0.3],
    ['star', 14, 40, 7, 0, 0.8],
    ['star', 86, 34, 6, 0, 1.5],
    ['glow', 49, 87, 56, 0, 0.6],
    ['star', 57, 81, 7, 0, 1.1],
  ],
  // 画像を読み込めないときだけ使う下地
  svg: `<svg viewBox="0 0 400 620" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><rect width="400" height="620" fill="#3a1210"/></svg>`,
};
