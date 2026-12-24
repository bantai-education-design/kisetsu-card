export default {
  id: 'milky-way',
  eventId: 'tanabata',
  palette: {
    bg: 'linear-gradient(180deg, #050d2b, #1d3f75)',
    bgSolid: '#050d2b',
    accent: '#bfe0ff',
    cardBg: 'rgba(5,13,43,0.91)',
    cardBorder: 'rgba(191,224,255,0.45)',
    cardText: '#fbf8f2',
    subText: '#dbe2ee',
    btnBg: '#1d6a7a',
    btnText: '#ffffff',
    ringColor: '#ffe08a',
  },
  particles: { ambient: 'gold', ambientColor: '#ffffff', accentColor: '#bfe0ff', burstColors: ['#ffd966', '#ff7b72', '#7ef0d6', '#c79bff'], count: 30 },
  prompts: {
    step1: '一番星をタップ',
    step2: '願いの箱をタップ',
    introLead: 'さんから七夕の便りが届きました',
    introGeneric: '一番星をタップして、天の川に願いをかけましょう',
    revealTitle: '願いよ届け！',
    revealFromPrefix: '願いを込めて、',
  },
  hotspots: [
    { x: 65, y: 11, w: 24, h: 14, label: '一番星をタップ' },
    { x: 49, y: 87, w: 36, h: 17, label: '願いの箱をタップ' },
  ],
  // 絵の動き: [種類, 横%, 縦%, 幅%, 高さ%, 遅れ秒]
  artScene: [
    ['glow', 65, 11, 40],
    ['star', 65, 6, 20, 0, 0.3],
    ['star', 14, 40, 7, 0, 0.8],
    ['star', 86, 34, 6, 0, 1.5],
    ['glow', 49, 87, 36, 0, 0.6],
    ['star', 57, 81, 7, 0, 1.1],
  ],
  // 画像を読み込めないときだけ使う下地
  svg: `<svg viewBox="0 0 400 620" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><rect width="400" height="620" fill="#050d2b"/></svg>`,
};
