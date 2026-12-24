export default {
  id: 'cute-stars',
  eventId: 'tanabata',
  palette: {
    bg: 'linear-gradient(180deg, #2a2463, #8a6fc2)',
    bgSolid: '#2a2463',
    accent: '#ffe58f',
    cardBg: 'rgba(42,36,99,0.91)',
    cardBorder: 'rgba(255,229,143,0.45)',
    cardText: '#fbf8f2',
    subText: '#dbe2ee',
    btnBg: '#1d6a7a',
    btnText: '#ffffff',
    ringColor: '#ffe08a',
  },
  particles: { ambient: 'gold', ambientColor: '#ffffff', accentColor: '#ffe58f', burstColors: ['#ffd966', '#ff7b72', '#7ef0d6', '#c79bff'], count: 30 },
  prompts: {
    step1: '大きな星をタップ',
    step2: '願いの箱をタップ',
    introLead: 'さんから七夕の便りが届きました',
    introGeneric: '大きな星をタップして、天の川に願いをかけましょう',
    revealTitle: '願いよ届け！',
    revealFromPrefix: '願いを込めて、',
  },
  hotspots: [
    { x: 32, y: 36, w: 40, h: 24, label: '大きな星をタップ' },
    { x: 50, y: 90, w: 22, h: 12, label: '願いの箱をタップ' },
  ],
  // 絵の動き: [種類, 横%, 縦%, 幅%, 高さ%, 遅れ秒]
  artScene: [
    ['glow', 32, 36, 56],
    ['star', 32, 32, 20, 0, 0.3],
    ['star', 14, 40, 7, 0, 0.8],
    ['star', 86, 34, 6, 0, 1.5],
    ['glow', 50, 90, 22, 0, 0.6],
    ['star', 58, 85, 7, 0, 1.1],
  ],
  // 画像を読み込めないときだけ使う下地
  svg: `<svg viewBox="0 0 400 620" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><rect width="400" height="620" fill="#2a2463"/></svg>`,
};
