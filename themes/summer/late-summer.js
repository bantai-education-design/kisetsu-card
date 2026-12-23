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
    step1: '風鈴をタップ',
    step2: '贈り物の箱をタップ',
    introLead: 'さんから夏の便りが届きました',
    introGeneric: '風鈴を鳴らして、夏の夕暮れをひらきましょう',
    revealTitle: '暑中お見舞い！',
    revealFromPrefix: '涼しさを添えて、',
  },
  hotspots: [
    { x: 48, y: 14, w: 34, h: 16, label: '風鈴をタップ' },
    { x: 49, y: 84, w: 38, h: 18, label: '贈り物の箱をタップ' },
  ],
  // 絵の動き: [種類, 横%, 縦%, 幅%, 高さ%, 遅れ秒]
  artScene: [
    ['glow', 48, 14, 70],
    ['star', 48, 8, 22, 0, 0.3],
    ['star', 18, 42, 8, 0, 0.8],
    ['star', 82, 36, 7, 0, 1.5],
    ['star', 74, 70, 8, 0, 0.5],
    ['star', 26, 66, 6, 0, 1.1],
  ],
  // 画像を読み込めないときだけ使う下地
  svg: `<svg viewBox="0 0 400 620" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><rect width="400" height="620" fill="#3d3470"/></svg>`,
};
