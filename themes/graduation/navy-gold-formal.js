export default {
  id: 'navy-gold-formal',
  eventId: 'graduation',
  name: '紺金・上質',
  styleLabel: '学校向け・上質',
  palette: {
    bg: 'radial-gradient(ellipse at 50% 24%, #1a375c 0%, #0e223d 56%, #071324 100%)',
    bgSolid: '#071324',
    accent: '#f0cc75',
    cardBg: 'rgba(10, 22, 42, 0.92)',
    cardBorder: 'rgba(240, 204, 117, 0.48)',
    cardText: '#fcf8ee',
    subText: '#d4dceb',
    btnBg: '#a67d2e',
    btnText: '#ffffff',
    ringColor: '#f0cc75',
  },
  particles: {
    ambient: 'gold',
    ambientColor: '#f0cc75',
    accentColor: '#f7b8cc',
    burstColors: ['#f0cc75', '#fff2c2', '#f7b8cc', '#c7dcf5'],
    count: 34,
  },
  prompts: {
    step1: '一番星をタップ',
    step2: '贈り物の箱をタップ',
    senderTagPrefix: '送り主：',
    introLead: 'さんからご卒業のお祝いが届きました',
    introGeneric: '一番星をタップして、晴れの門出を祝いましょう',
    revealTitle: '輝かしい未来へ',
    revealFromPrefix: '心より祝して、',
  },
  hotspots: [
    { x: 50, y: 10, w: 24, h: 14, label: '一番星をタップ' },
    { x: 50, y: 88, w: 28, h: 14, label: '贈り物の箱をタップ' },
  ],
  // 絵の動き: [種類, 横%, 縦%, 幅%, 高さ%, 遅れ秒]
  artScene: [
    ['glow', 50, 10, 40],
    ['star', 50, 6, 20, 0, 0.3],
    ['star', 14, 40, 7, 0, 0.8],
    ['star', 86, 34, 6, 0, 1.5],
    ['glow', 50, 88, 28, 0, 0.6],
    ['star', 58, 83, 7, 0, 1.1],
  ],
  // 画像を読み込めないときだけ使う下地
  svg: `<svg viewBox="0 0 400 620" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><rect width="400" height="620" fill="#071324"/></svg>`,
};
