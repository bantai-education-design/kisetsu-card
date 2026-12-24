export default {
  id: 'fireworks-night',
  eventId: 'summer',
  palette: {
    bg: 'linear-gradient(180deg, #050b24, #24336b)',
    bgSolid: '#050b24',
    accent: '#ffd966',
    cardBg: 'rgba(5,11,36,0.91)',
    cardBorder: 'rgba(255,217,102,0.45)',
    cardText: '#fbf8f2',
    subText: '#dbe2ee',
    btnBg: '#1d6a7a',
    btnText: '#ffffff',
    ringColor: '#ffe08a',
  },
  particles: { ambient: 'ember', ambientColor: '#ffffff', accentColor: '#ffd966', burstColors: ['#ffd966', '#ff7b72', '#7ef0d6', '#c79bff'], count: 30 },
  prompts: {
    step1: '花火をタップ',
    step2: '贈り物の箱をタップ',
    introLead: 'さんから夏の便りが届きました',
    introGeneric: '花火をタップして、夏の夜をひらきましょう',
    revealTitle: '暑中お見舞い！',
    revealFromPrefix: '涼しさを添えて、',
  },
  hotspots: [
    { x: 55, y: 11, w: 44, h: 20, label: '花火をタップ' },
    { x: 45, y: 89, w: 36, h: 17, label: '贈り物の箱をタップ' },
  ],
  // 絵の動き: [種類, 横%, 縦%, 幅%, 高さ%, 遅れ秒]
  artScene: [
    ['glow', 55, 11, 60],
    ['star', 55, 6, 20, 0, 0.3],
    ['star', 14, 40, 7, 0, 0.8],
    ['star', 86, 34, 6, 0, 1.5],
    ['glow', 45, 89, 36, 0, 0.6],
    ['star', 53, 83, 7, 0, 1.1],
  ],
  // 画像を読み込めないときだけ使う下地
  svg: `<svg viewBox="0 0 400 620" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><rect width="400" height="620" fill="#050b24"/></svg>`,
};
