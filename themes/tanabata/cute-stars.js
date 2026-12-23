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
    step1: '一番星をタップ',
    step2: '願いの箱をタップ',
    introLead: 'さんから七夕の便りが届きました',
    introGeneric: '一番星をタップして、ふたりの星に願いをかけましょう',
    revealTitle: '願いよ届け！',
    revealFromPrefix: '願いを込めて、',
  },
  hotspots: [
    { x: 50, y: 11, w: 34, h: 16, label: '一番星をタップ' },
    { x: 50, y: 89, w: 38, h: 18, label: '願いの箱をタップ' },
  ],
  // 絵の動き: [種類, 横%, 縦%, 幅%, 高さ%, 遅れ秒]
  artScene: [
    ['glow', 50, 11, 70],
    ['star', 50, 5, 22, 0, 0.3],
    ['star', 18, 42, 8, 0, 0.8],
    ['star', 82, 36, 7, 0, 1.5],
    ['star', 74, 70, 8, 0, 0.5],
    ['star', 26, 66, 6, 0, 1.1],
  ],
  // 画像を読み込めないときだけ使う下地
  svg: `<svg viewBox="0 0 400 620" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><rect width="400" height="620" fill="#2a2463"/></svg>`,
};
