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
    step1: 'きらめく星をタップ',
    step2: '贈り物の箱をタップ',
    senderTagPrefix: '送り主：',
    introLead: 'さんから教室の卒業カードが届きました',
    introGeneric: 'きらめく星をタップして、思い出の教室をひらきましょう',
    revealTitle: '新しい一歩を応援しています',
    revealFromPrefix: '感謝と応援をこめて、',
  },
  hotspots: [
    { x: 50, y: 5, w: 24, h: 10, label: 'きらめく星をタップ' },
    { x: 49, y: 90, w: 32, h: 14, label: '贈り物の箱をタップ' },
  ],
  // 絵の動き: [種類, 横%, 縦%, 幅%, 高さ%, 遅れ秒]
  artScene: [
    ['glow', 50, 5, 40],
    ['star', 50, 3, 20, 0, 0.3],
    ['star', 14, 40, 7, 0, 0.8],
    ['star', 86, 34, 6, 0, 1.5],
    ['glow', 49, 90, 32, 0, 0.6],
    ['star', 57, 85, 7, 0, 1.1],
  ],
  // 画像を読み込めないときだけ使う下地
  svg: `<svg viewBox="0 0 400 620" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><rect width="400" height="620" fill="#10241c"/></svg>`,
};
