export default {
  id: 'thanks-bouquet',
  eventId: 'kodomonohi',
  isLight: true,
  palette: {
    bg: 'linear-gradient(180deg, #f7d9df, #fff6e8)',
    bgSolid: '#f7d9df',
    accent: '#c2416b',
    cardBg: 'rgba(255, 251, 244, 0.95)',
    cardBorder: 'rgba(194,65,107,0.45)',
    cardText: '#2a2230',
    subText: '#54485a',
    btnBg: '#c2416b',
    btnText: '#ffffff',
    ringColor: '#c2416b',
  },
  particles: { ambient: 'petal', ambientColor: '#c2416b', accentColor: '#e8a53a', burstColors: ['#ffd966', '#ff7b72', '#7ef0d6', '#c79bff'], count: 30 },
  prompts: {
    step1: '風車をタップ',
    step2: '贈り物の箱をタップ',
    introLead: 'さんから五月の便りが届きました',
    introGeneric: '風車をタップして、花束の贈り物をひらきましょう',
    revealTitle: 'すこやかに！',
    revealFromPrefix: 'ありがとうを込めて、',
  },
  hotspots: [
    { x: 53, y: 10, w: 34, h: 16, label: '風車をタップ' },
    { x: 49, y: 84, w: 38, h: 18, label: '贈り物の箱をタップ' },
  ],
  // 絵の動き: [種類, 横%, 縦%, 幅%, 高さ%, 遅れ秒]
  artScene: [
    ['glow', 53, 10, 70],
    ['star', 53, 4, 22, 0, 0.3],
    ['star', 18, 42, 8, 0, 0.8],
    ['star', 82, 36, 7, 0, 1.5],
    ['star', 74, 70, 8, 0, 0.5],
    ['star', 26, 66, 6, 0, 1.1],
  ],
  // 画像を読み込めないときだけ使う下地
  svg: `<svg viewBox="0 0 400 620" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><rect width="400" height="620" fill="#f7d9df"/></svg>`,
};
