export default {
  id: 'autumn-pastel',
  eventId: 'halloween',
  isLight: true,
  palette: {
    bg: 'linear-gradient(180deg, #f9d9c2, #d9cdf0)',
    bgSolid: '#f9d9c2',
    accent: '#a34a12',
    cardBg: 'rgba(255, 251, 244, 0.95)',
    cardBorder: 'rgba(163,74,18,0.45)',
    cardText: '#2a2230',
    subText: '#54485a',
    btnBg: '#a34a12',
    btnText: '#ffffff',
    ringColor: '#a34a12',
  },
  particles: { ambient: 'lantern', ambientColor: '#a34a12', accentColor: '#e8a53a', burstColors: ['#ffd966', '#ff7b72', '#7ef0d6', '#c79bff'], count: 30 },
  prompts: {
    step1: '灯りの玉をタップ',
    step2: 'ふしぎな箱をタップ',
    introLead: 'さんから秋の招待状が届きました',
    introGeneric: '灯りの玉をタップして、かぼちゃに明かりをともしましょう',
    revealTitle: 'ハッピーハロウィン！',
    revealFromPrefix: 'いたずら心を込めて、',
  },
  hotspots: [
    { x: 50, y: 9, w: 24, h: 14, label: '灯りの玉をタップ' },
    { x: 50, y: 88, w: 30, h: 16, label: 'ふしぎな箱をタップ' },
  ],
  // 絵の動き: [種類, 横%, 縦%, 幅%, 高さ%, 遅れ秒]
  artScene: [
    ['glow', 50, 9, 40],
    ['star', 50, 5, 20, 0, 0.3],
    ['star', 14, 40, 7, 0, 0.8],
    ['star', 86, 34, 6, 0, 1.5],
    ['glow', 50, 88, 30, 0, 0.6],
    ['star', 58, 83, 7, 0, 1.1],
  ],
  // 画像を読み込めないときだけ使う下地
  svg: `<svg viewBox="0 0 400 620" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><rect width="400" height="620" fill="#f9d9c2"/></svg>`,
};
