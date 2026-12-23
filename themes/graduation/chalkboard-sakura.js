export default {
  id: 'chalkboard-sakura',
  eventId: 'graduation',
  name: '黒板と桜',
  styleLabel: '学校現場・温もり',
  palette: {
    bg: 'radial-gradient(ellipse at 50% 24%, #285241 0%, #19382c 58%, #10241c 100%)',
    bgSolid: '#10241c',
    accent: '#ffd98c',
    cardBg: 'rgba(18, 40, 32, 0.93)',
    cardBorder: 'rgba(255, 217, 140, 0.44)',
    cardText: '#fcfaf5',
    subText: '#cfe0d8',
    btnBg: '#c96f53',
    btnText: '#ffffff',
    ringColor: '#ffd98c',
  },
  particles: {
    ambient: 'petal',
    ambientColor: '#f7bfd0',
    accentColor: '#ffe08a',
    burstColors: ['#f7a8c2', '#ffe08a', '#9ee0bf', '#ffffff'],
    count: 34,
  },
  prompts: {
    step1: '黒板の桜をタップ',
    step2: '花束をタップ',
    senderTagPrefix: '送り主：',
    introLead: 'さんから教室の卒業カードが届きました',
    introGeneric: '黒板の桜をタップして、教室の思い出をひらきましょう',
    revealTitle: '新しい一歩を応援しています',
    revealFromPrefix: '感謝と応援をこめて、',
  },
  hotspots: [
    { x: 50, y: 22, w: 34, h: 16, label: '黒板の桜をタップ' },
    { x: 48, y: 72, w: 38, h: 18, label: '花束をタップ' },
  ],
  // 絵の動き: [種類, 横%, 縦%, 幅%, 高さ%, 遅れ秒]
  artScene: [
    ['glow', 50, 22, 70],
    ['star', 50, 16, 22, 0, 0.3],
    ['star', 18, 42, 8, 0, 0.8],
    ['star', 82, 36, 7, 0, 1.5],
    ['star', 74, 70, 8, 0, 0.5],
    ['star', 26, 66, 6, 0, 1.1],
  ],
  // 画像を読み込めないときだけ使う下地
  svg: `<svg viewBox="0 0 400 620" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><rect width="400" height="620" fill="#10241c"/></svg>`,
};
