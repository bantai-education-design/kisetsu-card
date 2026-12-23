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
    step1: '金の雪飾りをタップ',
    step2: '紅白の包みをタップ',
    introLead: 'さんから冬の便りが届きました',
    introGeneric: '金の雪飾りをタップして、冬の祝いの包みをひらきましょう',
    revealTitle: '祝福を贈ります',
    revealFromPrefix: '心をこめて、',
  },
  hotspots: [
    { x: 50, y: 11, w: 34, h: 16, label: '金の雪飾りをタップ' },
    { x: 50, y: 84, w: 38, h: 18, label: '紅白の包みをタップ' },
  ],
  // 絵の動き: [種類, 横%, 縦%, 幅%, 高さ%, 遅れ秒]
  artScene: [
    ['glow', 50, 11, 70],
    ['star', 50, 5, 22, 0, 0.3],
    ['star', 18, 42, 8, 0, 0.8],
    ['star', 82, 36, 7, 0, 1.5],
    ['star', 74, 70, 8, 0, 0.5],
    ['star', 26, 66, 6, 0, 1.1],
    ['snow', 0, 0, 100, 70],
  ],
  // 画像を読み込めないときだけ使う下地
  svg: `<svg viewBox="0 0 400 620" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><rect width="400" height="620" fill="#8e1b22"/></svg>`,
};
