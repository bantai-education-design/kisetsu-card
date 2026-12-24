export default {
  id: 'late-summer',
  eventId: 'summer',
  palette: {
    bg: 'linear-gradient(180deg, #3d3470, #f29a6b)',
    bgSolid: '#3d3470',
    accent: '#ffe0a3',
    cardBg: 'rgba(61,52,112,0.91)',
    cardBorder: 'rgba(255,224,163,0.45)',
    cardText: '#fbf8f2',
    subText: '#dbe2ee',
    btnBg: '#1d6a7a',
    btnText: '#ffffff',
    ringColor: '#ffe08a',
  },
  particles: { ambient: 'ember', ambientColor: '#ffffff', accentColor: '#ffe0a3', burstColors: ['#ffd966', '#ff7b72', '#7ef0d6', '#c79bff'], count: 30 },
  prompts: {
    step1: '光の玉をタップ',
    step2: '贈り物の箱をタップ',
    introLead: 'さんから夏の便りが届きました',
    introGeneric: '光の玉をタップして、晩夏の便りをひらきましょう',
    revealTitle: '暑中お見舞い！',
    revealFromPrefix: '涼しさを添えて、',
  },
  hotspots: [
    { x: 50, y: 7, w: 24, h: 12, label: '光の玉をタップ' },
    { x: 57, y: 91, w: 34, h: 14, label: '贈り物の箱をタップ' },
  ],
  // 絵の動き: [種類, 横%, 縦%, 幅%, 高さ%, 遅れ秒]
  artScene: [
    ['glow', 50, 7, 40],
    ['star', 50, 3, 20, 0, 0.3],
    ['star', 14, 40, 7, 0, 0.8],
    ['star', 86, 34, 6, 0, 1.5],
    ['glow', 57, 91, 34, 0, 0.6],
    ['star', 65, 86, 7, 0, 1.1],
  ],
  // 画像を読み込めないときだけ使う下地
  svg: `<svg viewBox="0 0 400 620" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><rect width="400" height="620" fill="#3d3470"/></svg>`,
};
