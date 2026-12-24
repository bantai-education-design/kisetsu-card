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
    step2: '贈り物の箱をタップ',
    introLead: 'さんから秋の便りが届きました',
    introGeneric: '満月をタップして、月あかりの贈り物をひらきましょう',
    revealTitle: 'いつもありがとう',
    revealFromPrefix: '感謝を込めて、',
  },
  hotspots: [
    { x: 52, y: 15, w: 36, h: 22, label: '満月をタップ' },
    { x: 49, y: 84, w: 36, h: 17, label: '贈り物の箱をタップ' },
  ],
  // 絵の動き: [種類, 横%, 縦%, 幅%, 高さ%, 遅れ秒]
  artScene: [
    ['glow', 52, 15, 52],
    ['star', 52, 10, 20, 0, 0.3],
    ['star', 14, 40, 7, 0, 0.8],
    ['star', 86, 34, 6, 0, 1.5],
    ['glow', 49, 84, 36, 0, 0.6],
    ['star', 57, 78, 7, 0, 1.1],
  ],
  // 画像を読み込めないときだけ使う下地
  svg: `<svg viewBox="0 0 400 620" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><rect width="400" height="620" fill="#0b1533"/></svg>`,
};
