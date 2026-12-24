export default {
  id: 'cute-ghost',
  eventId: 'halloween',
  palette: {
    bg: 'linear-gradient(180deg, #1d1850, #5b4a9e)',
    bgSolid: '#1d1850',
    accent: '#ffd86b',
    cardBg: 'rgba(29,24,80,0.91)',
    cardBorder: 'rgba(255,216,107,0.45)',
    cardText: '#fbf8f2',
    subText: '#dbe2ee',
    btnBg: '#1d6a7a',
    btnText: '#ffffff',
    ringColor: '#ffe08a',
  },
  particles: { ambient: 'lantern', ambientColor: '#ffffff', accentColor: '#ffd86b', burstColors: ['#ffd966', '#ff7b72', '#7ef0d6', '#c79bff'], count: 30 },
  prompts: {
    step1: 'きらめく星をタップ',
    step2: 'ふしぎな箱をタップ',
    introLead: 'さんから秋の招待状が届きました',
    introGeneric: 'きらめく星をタップして、おばけに会いましょう',
    revealTitle: 'ハッピーハロウィン！',
    revealFromPrefix: 'いたずら心を込めて、',
  },
  hotspots: [
    { x: 53, y: 8, w: 22, h: 12, label: 'きらめく星をタップ' },
    { x: 51, y: 88, w: 28, h: 14, label: 'ふしぎな箱をタップ' },
  ],
  // 絵の動き: [種類, 横%, 縦%, 幅%, 高さ%, 遅れ秒]
  artScene: [
    ['glow', 53, 8, 38],
    ['star', 53, 4, 20, 0, 0.3],
    ['star', 14, 40, 7, 0, 0.8],
    ['star', 86, 34, 6, 0, 1.5],
    ['glow', 51, 88, 28, 0, 0.6],
    ['star', 59, 83, 7, 0, 1.1],
    ['breathe', 50, 53, 38, 28],
  ],
  // 画像を読み込めないときだけ使う下地
  svg: `<svg viewBox="0 0 400 620" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><rect width="400" height="620" fill="#1d1850"/></svg>`,
};
