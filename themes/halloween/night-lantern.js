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
    step1: 'ランタンをタップ',
    step2: 'ふしぎな箱をタップ',
    introLead: 'さんから秋の招待状が届きました',
    introGeneric: 'ランタンをタップして、ふしぎな夜の扉をひらきましょう',
    revealTitle: 'ハッピーハロウィン！',
    revealFromPrefix: 'いたずら心を込めて、',
  },
  hotspots: [
    { x: 50, y: 12, w: 34, h: 16, label: 'ランタンをタップ' },
    { x: 50, y: 86, w: 38, h: 18, label: 'ふしぎな箱をタップ' },
  ],
  // 絵の動き: [種類, 横%, 縦%, 幅%, 高さ%, 遅れ秒]
  artScene: [
    ['glow', 50, 12, 70],
    ['star', 50, 6, 22, 0, 0.3],
    ['star', 18, 42, 8, 0, 0.8],
    ['star', 82, 36, 7, 0, 1.5],
    ['star', 74, 70, 8, 0, 0.5],
    ['star', 26, 66, 6, 0, 1.1],
  ],
  // 画像を読み込めないときだけ使う下地
  svg: `<svg viewBox="0 0 400 620" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><rect width="400" height="620" fill="#140b2e"/></svg>`,
};
