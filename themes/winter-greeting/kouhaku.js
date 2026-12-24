export default {
  id: 'kouhaku',
  eventId: 'winter-greeting',
  palette: {
    bg: 'linear-gradient(180deg, #8e1b22, #d4493c)',
    bgSolid: '#8e1b22',
    accent: '#ffe38e',
    cardBg: 'rgba(142,27,34,0.91)',
    cardBorder: 'rgba(255,227,142,0.45)',
    cardText: '#fbf8f2',
    subText: '#dbe2ee',
    btnBg: '#c22f2f',
    btnText: '#ffffff',
    ringColor: '#ffe08a',
  },
  particles: { ambient: 'snow', ambientColor: '#ffffff', accentColor: '#ffe38e', burstColors: ['#ffd966', '#ff7b72', '#7ef0d6', '#c79bff'], count: 30 },
  prompts: {
    step1: '灯り星をタップ',
    step2: '贈り物の箱をタップ',
    introLead: 'さんから冬の便りが届きました',
    introGeneric: '灯り星をタップして、紅白の梅の便りをひらきましょう',
    revealTitle: '祝福を贈ります',
    revealFromPrefix: '心をこめて、',
  },
  hotspots: [
    { x: 50, y: 10, w: 24, h: 14, label: '灯り星をタップ' },
    { x: 45, y: 85, w: 30, h: 16, label: '贈り物の箱をタップ' },
  ],
  // 絵の動き: [種類, 横%, 縦%, 幅%, 高さ%, 遅れ秒]
  artScene: [
    ['glow', 50, 10, 40],
    ['star', 50, 6, 20, 0, 0.3],
    ['star', 14, 40, 7, 0, 0.8],
    ['star', 86, 34, 6, 0, 1.5],
    ['glow', 45, 85, 30, 0, 0.6],
    ['star', 53, 80, 7, 0, 1.1],
    ['snow', 0, 0, 100, 80],
  ],
  // 画像を読み込めないときだけ使う下地
  svg: `<svg viewBox="0 0 400 620" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><rect width="400" height="620" fill="#8e1b22"/></svg>`,
};
