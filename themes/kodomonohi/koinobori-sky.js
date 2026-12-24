export default {
  id: 'koinobori-sky',
  eventId: 'kodomonohi',
  palette: {
    bg: 'linear-gradient(180deg, #3f8fd6, #cdeeff)',
    bgSolid: '#3f8fd6',
    accent: '#fff0a8',
    cardBg: 'rgba(63,143,214,0.91)',
    cardBorder: 'rgba(255,240,168,0.45)',
    cardText: '#fbf8f2',
    subText: '#dbe2ee',
    btnBg: '#1d6a7a',
    btnText: '#ffffff',
    ringColor: '#ffe08a',
  },
  particles: { ambient: 'petal', ambientColor: '#ffffff', accentColor: '#fff0a8', burstColors: ['#ffd966', '#ff7b72', '#7ef0d6', '#c79bff'], count: 30 },
  prompts: {
    step1: 'こいのぼりをタップ',
    step2: '贈り物の包みをタップ',
    introLead: 'さんから五月の便りが届きました',
    introGeneric: 'こいのぼりをタップして、五月の空をのぞきましょう',
    revealTitle: 'すこやかに！',
    revealFromPrefix: 'ありがとうを込めて、',
  },
  hotspots: [
    { x: 42, y: 28, w: 44, h: 28, label: 'こいのぼりをタップ' },
    { x: 33, y: 84, w: 44, h: 18, label: '贈り物の包みをタップ' },
  ],
  // 絵の動き: [種類, 横%, 縦%, 幅%, 高さ%, 遅れ秒]
  artScene: [
    ['glow', 42, 28, 60],
    ['star', 42, 23, 20, 0, 0.3],
    ['star', 14, 40, 7, 0, 0.8],
    ['star', 86, 34, 6, 0, 1.5],
    ['glow', 33, 84, 44, 0, 0.6],
    ['star', 41, 78, 7, 0, 1.1],
  ],
  // 画像を読み込めないときだけ使う下地
  svg: `<svg viewBox="0 0 400 620" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><rect width="400" height="620" fill="#3f8fd6"/></svg>`,
};
