export default {
  id: 'traditional-wagara',
  eventId: 'setsubun',
  name: '伝統和柄',
  styleLabel: '王道・上質',
  palette: {
    bg: 'radial-gradient(ellipse at 50% 24%, #4f251b 0%, #2b1615 58%, #180d0e 100%)',
    bgSolid: '#180d0e',
    accent: '#f2ca70',
    cardBg: 'rgba(28, 14, 14, 0.92)',
    cardBorder: 'rgba(242, 202, 112, 0.45)',
    cardText: '#fcf6ea',
    subText: '#e3cfc0',
    btnBg: '#a63426',
    btnText: '#ffffff',
    ringColor: '#f2ca70',
  },
  particles: {
    ambient: 'gold',
    ambientColor: '#ecc574',
    accentColor: '#f5a57a',
    burstColors: ['#f2ca70', '#d9534f', '#fff3cf', '#e89d5d'],
    count: 34,
  },
  prompts: {
    step1: '福の扇をタップ',
    step2: '豆の升をタップ',
    senderTagPrefix: '送り主：',
    introLead: 'さんから節分のカードが届きました',
    introGeneric: '福の扇をタップして、福を呼び込みましょう',
    revealTitle: '福は内、笑顔は内！',
    revealFromPrefix: '願いをこめて、',
  },
  hotspots: [
    { x: 50, y: 13, w: 34, h: 16, label: '福の扇をタップ' },
    { x: 50, y: 79, w: 38, h: 18, label: '豆の升をタップ' },
  ],
  // 絵の動き: [種類, 横%, 縦%, 幅%, 高さ%, 遅れ秒]
  artScene: [
    ['glow', 50, 13, 70],
    ['star', 50, 7, 22, 0, 0.3],
    ['star', 18, 42, 8, 0, 0.8],
    ['star', 82, 36, 7, 0, 1.5],
    ['star', 74, 70, 8, 0, 0.5],
    ['star', 26, 66, 6, 0, 1.1],
  ],
  // 画像を読み込めないときだけ使う下地
  svg: `<svg viewBox="0 0 400 620" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><rect width="400" height="620" fill="#180d0e"/></svg>`,
};
