export default {
  id: 'suika-umi',
  eventId: 'summer',
  palette: {
    bg: 'linear-gradient(180deg, #2f9be0, #d8f4ff)',
    bgSolid: '#2f9be0',
    accent: '#fff3a8',
    cardBg: 'rgba(47,155,224,0.91)',
    cardBorder: 'rgba(255,243,168,0.45)',
    cardText: '#fbf8f2',
    subText: '#dbe2ee',
    btnBg: '#1d6a7a',
    btnText: '#ffffff',
    ringColor: '#ffe08a',
  },
  particles: { ambient: 'ember', ambientColor: '#ffffff', accentColor: '#fff3a8', burstColors: ['#ffd966', '#ff7b72', '#7ef0d6', '#c79bff'], count: 30 },
  prompts: {
    step1: '太陽をタップ',
    step2: '贈り物の箱をタップ',
    introLead: 'さんから夏の便りが届きました',
    introGeneric: '太陽をタップして、夏の海をひらきましょう',
    revealTitle: '暑中お見舞い！',
    revealFromPrefix: '涼しさを添えて、',
  },
  hotspots: [
    { x: 50, y: 10, w: 24, h: 14, label: '太陽をタップ' },
    { x: 48, y: 91, w: 26, h: 12, label: '贈り物の箱をタップ' },
  ],
  // 絵の動き: [種類, 横%, 縦%, 幅%, 高さ%, 遅れ秒]
  artScene: [
    ['glow', 50, 10, 40],
    ['star', 50, 6, 20, 0, 0.3],
    ['star', 14, 40, 7, 0, 0.8],
    ['star', 86, 34, 6, 0, 1.5],
    ['glow', 48, 91, 26, 0, 0.6],
    ['star', 56, 86, 7, 0, 1.1],
  ],
  // 画像を読み込めないときだけ使う下地
  svg: `<svg viewBox="0 0 400 620" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><rect width="400" height="620" fill="#2f9be0"/></svg>`,
};
