export default {
  id: 'sasa-wagara',
  eventId: 'tanabata',
  palette: {
    bg: 'linear-gradient(180deg, #0e2a3b, #2b6a66)',
    bgSolid: '#0e2a3b',
    accent: '#f3d27a',
    cardBg: 'rgba(14,42,59,0.91)',
    cardBorder: 'rgba(243,210,122,0.45)',
    cardText: '#fbf8f2',
    subText: '#dbe2ee',
    btnBg: '#1d6a7a',
    btnText: '#ffffff',
    ringColor: '#ffe08a',
  },
  particles: { ambient: 'gold', ambientColor: '#ffffff', accentColor: '#f3d27a', burstColors: ['#ffd966', '#ff7b72', '#7ef0d6', '#c79bff'], count: 30 },
  prompts: {
    step1: '一番星をタップ',
    step2: '願いの箱をタップ',
    introLead: 'さんから七夕の便りが届きました',
    introGeneric: '一番星をタップして、笹に願いを届けましょう',
    revealTitle: '願いよ届け！',
    revealFromPrefix: '願いを込めて、',
  },
  hotspots: [
    { x: 50, y: 6, w: 24, h: 11, label: '一番星をタップ' },
    { x: 44, y: 93, w: 24, h: 12, label: '願いの箱をタップ' },
  ],
  // 絵の動き: [種類, 横%, 縦%, 幅%, 高さ%, 遅れ秒]
  artScene: [
    ['glow', 50, 6, 40],
    ['star', 50, 3, 20, 0, 0.3],
    ['star', 14, 40, 7, 0, 0.8],
    ['star', 86, 34, 6, 0, 1.5],
    ['glow', 44, 93, 24, 0, 0.6],
    ['star', 52, 88, 7, 0, 1.1],
  ],
  // 画像を読み込めないときだけ使う下地
  svg: `<svg viewBox="0 0 400 620" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><rect width="400" height="620" fill="#0e2a3b"/></svg>`,
};
