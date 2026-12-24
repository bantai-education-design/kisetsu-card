export default {
  id: 'night-lantern',
  eventId: 'halloween',
  palette: {
    bg: 'linear-gradient(180deg, #140b2e, #4a2463)',
    bgSolid: '#140b2e',
    accent: '#ffb347',
    cardBg: 'rgba(20,11,46,0.91)',
    cardBorder: 'rgba(255,179,71,0.45)',
    cardText: '#fbf8f2',
    subText: '#dbe2ee',
    btnBg: '#1d6a7a',
    btnText: '#ffffff',
    ringColor: '#ffe08a',
  },
  particles: { ambient: 'lantern', ambientColor: '#ffffff', accentColor: '#ffb347', burstColors: ['#ffd966', '#ff7b72', '#7ef0d6', '#c79bff'], count: 30 },
  prompts: {
    step1: '満月をタップ',
    step2: 'ふしぎな箱をタップ',
    introLead: 'さんから秋の招待状が届きました',
    introGeneric: '満月をタップして、ふしぎな夜の扉をひらきましょう',
    revealTitle: 'ハッピーハロウィン！',
    revealFromPrefix: 'いたずら心を込めて、',
  },
  hotspots: [
    { x: 52, y: 13, w: 36, h: 20, label: '満月をタップ' },
    { x: 68, y: 81, w: 38, h: 20, label: 'ふしぎな箱をタップ' },
  ],
  // 絵の動き: [種類, 横%, 縦%, 幅%, 高さ%, 遅れ秒]
  artScene: [
    ['glow', 52, 13, 52],
    ['star', 52, 8, 20, 0, 0.3],
    ['star', 14, 40, 7, 0, 0.8],
    ['star', 86, 34, 6, 0, 1.5],
    ['glow', 68, 81, 38, 0, 0.6],
    ['star', 76, 75, 7, 0, 1.1],
  ],
  // 画像を読み込めないときだけ使う下地
  svg: `<svg viewBox="0 0 400 620" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><rect width="400" height="620" fill="#140b2e"/></svg>`,
};
