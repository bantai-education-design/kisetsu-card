export default {
  id: 'jugoya-gold',
  eventId: 'autumn-moon',
  palette: {
    bg: 'linear-gradient(180deg, #0b1533, #39406e)',
    bgSolid: '#0b1533',
    accent: '#ffe08a',
    cardBg: 'rgba(11,21,51,0.91)',
    cardBorder: 'rgba(255,224,138,0.45)',
    cardText: '#fbf8f2',
    subText: '#dbe2ee',
    btnBg: '#1d6a7a',
    btnText: '#ffffff',
    ringColor: '#ffe08a',
  },
  particles: { ambient: 'gold', ambientColor: '#ffffff', accentColor: '#ffe08a', burstColors: ['#ffd966', '#ff7b72', '#7ef0d6', '#c79bff'], count: 30 },
  prompts: {
    step1: '満月をタップ',
    step2: '贈り物の包みをタップ',
    introLead: 'さんから秋の便りが届きました',
    introGeneric: '満月をタップして、月あかりの包みをひらきましょう',
    revealTitle: 'いつもありがとう',
    revealFromPrefix: '感謝を込めて、',
  },
  hotspots: [
    { x: 50, y: 18, w: 34, h: 16, label: '満月をタップ' },
    { x: 50, y: 89, w: 38, h: 18, label: '贈り物の包みをタップ' },
  ],
  // 絵の動き: [種類, 横%, 縦%, 幅%, 高さ%, 遅れ秒]
  artScene: [
    ['glow', 50, 18, 70],
    ['star', 50, 12, 22, 0, 0.3],
    ['star', 18, 42, 8, 0, 0.8],
    ['star', 82, 36, 7, 0, 1.5],
    ['star', 74, 70, 8, 0, 0.5],
    ['star', 26, 66, 6, 0, 1.1],
  ],
  // 画像を読み込めないときだけ使う下地
  svg: `<svg viewBox="0 0 400 620" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><rect width="400" height="620" fill="#0b1533"/></svg>`,
};
