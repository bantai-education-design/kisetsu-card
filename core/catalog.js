// 年間行事マスターカタログ（正月から大晦日まで14行事）
// Phase 1 は年末年始3行事（各3デザイン＝9種）を ready として公開し、他11行事は順次追加。

export const EVENTS = [
  {
    id: 'new-year',
    month: 1,
    seasonLabel: '1月',
    title: 'お正月',
    shortTitle: 'お正月',
    subtitle: '一年の始まりを、晴れやかに届ける',
    status: 'ready',
    accent: '#c84b31',
    bgTint: 'linear-gradient(135deg, #fff5eb 0%, #fce6d2 100%)',
    defaultMessage: 0,
    messages: [
      'あけましておめでとうございます。本年もよろしくお願いいたします。',
      '新しい一年が、笑顔と健康に満ちた実り豊かな年になりますように。',
      '旧年中は大変お世話になりました。今年も素敵なご縁を大切にしたいです。',
      'ご家族皆さまにとって、明るく穏やかな一年になりますように。',
    ],
    designs: [
      { id: 'hatsuhinode', name: '初日の出と富士', style: '王道・華やか', swatch: ['#1e3a5f', '#e76f51', '#f6d57a'] },
      { id: 'kinpaku-wamodern', name: '紺金・和モダン賀正', style: '和モダン・上質', swatch: ['#0f2540', '#c8a15a', '#f7f1e1'] },
      { id: 'daruma-happy', name: '福だるまとおみくじ', style: 'ほっこり・かわいい', swatch: ['#b83227', '#f7e6c4', '#f2b84b'] },
    ],
  },
  {
    id: 'winter-greeting',
    month: 1,
    seasonLabel: '1月',
    title: '成人の日・冬の便り',
    shortTitle: '冬の便り',
    subtitle: '寒さの中で、温かな言葉と門出を祝う',
    status: 'planned',
    accent: '#3e6285',
    bgTint: 'linear-gradient(135deg, #eef4fa 0%, #dae6f2 100%)',
    plannedDesigns: ['雪月夜', '紅白祝賀', 'ほっこり冬小物'],
  },
  {
    id: 'setsubun',
    month: 2,
    seasonLabel: '2月',
    title: '節分',
    shortTitle: '節分',
    subtitle: '福を招く、遊び心ある季節のカード',
    status: 'planned',
    accent: '#9c4221',
    bgTint: 'linear-gradient(135deg, #fdf2e9 0%, #f5dec9 100%)',
    plannedDesigns: ['伝統和柄', 'かわいい鬼とおたふく', 'シンプル福来'],
  },
  {
    id: 'hinamatsuri',
    month: 3,
    seasonLabel: '3月',
    title: 'ひな祭り',
    shortTitle: 'ひな祭り',
    subtitle: '桃の花とぼんぼりの灯りで春を祝う',
    status: 'planned',
    accent: '#c05b7b',
    bgTint: 'linear-gradient(135deg, #fff0f4 0%, #f9dce5 100%)',
    plannedDesigns: ['雅和紙', '桃色ほっこり', 'シンプル春の祝い'],
  },
  {
    id: 'graduation',
    month: 3,
    seasonLabel: '3月',
    title: '卒業・修了',
    shortTitle: '卒業・修了',
    subtitle: '学び舎の思い出と、新しい門出への祝福',
    status: 'planned',
    accent: '#1e3a5f',
    bgTint: 'linear-gradient(135deg, #f8f0f3 0%, #e7eef6 100%)',
    plannedDesigns: ['満開の桜', '紺金・上質', '黒板と桜', 'シンプル祝福'],
  },
  {
    id: 'entrance',
    month: 4,
    seasonLabel: '4月',
    title: '入学・進級・新生活',
    shortTitle: '入学・新生活',
    subtitle: '新しい春の一歩へ、応援の気持ちを',
    status: 'planned',
    accent: '#d0738e',
    bgTint: 'linear-gradient(135deg, #fff5f7 0%, #e6f3fb 100%)',
    plannedDesigns: ['桜と青空', '和モダン祝い', 'かわいい新一年生'],
  },
  {
    id: 'kodomonohi',
    month: 5,
    seasonLabel: '5月',
    title: 'こどもの日・春の感謝',
    shortTitle: 'こどもの日',
    subtitle: '五月晴れの空と、日頃のありがとうを',
    status: 'planned',
    accent: '#2b6cb0',
    bgTint: 'linear-gradient(135deg, #eef7fc 0%, #e6f4ea 100%)',
    plannedDesigns: ['五月晴れ鯉のぼり', '和風兜・菖蒲', 'かわいい鯉', '感謝の花束'],
  },
  {
    id: 'tanabata',
    month: 7,
    seasonLabel: '7月',
    title: '七夕',
    shortTitle: '七夕',
    subtitle: '天の川に願いを込めて届ける夏の夜',
    status: 'planned',
    accent: '#1d4e89',
    bgTint: 'linear-gradient(135deg, #edf2fb 0%, #d8e2f6 100%)',
    plannedDesigns: ['紺碧の天の川', '和風笹飾り', 'かわいい織姫彦星'],
  },
  {
    id: 'summer',
    month: 8,
    seasonLabel: '7〜8月',
    title: '暑中見舞い・夏祭り',
    shortTitle: '暑中・夏祭り',
    subtitle: '花火と風鈴で、涼やかな夏の便りを',
    status: 'planned',
    accent: '#0f766e',
    bgTint: 'linear-gradient(135deg, #e6f6f4 0%, #fef3c7 100%)',
    plannedDesigns: ['夜空の大花火', '涼風・金魚と風鈴', 'スイカと海', '残暑お見舞い'],
  },
  {
    id: 'autumn-moon',
    month: 9,
    seasonLabel: '9月',
    title: '敬老の日・十五夜',
    shortTitle: '敬老・十五夜',
    subtitle: '満月と感謝の心を、穏やかに贈る',
    status: 'planned',
    accent: '#9a7127',
    bgTint: 'linear-gradient(135deg, #fdf8e7 0%, #f0e8d2 100%)',
    plannedDesigns: ['十五夜・金月', '鶴亀・敬老和紙', 'ほっこり月見団子'],
  },
  {
    id: 'halloween',
    month: 10,
    seasonLabel: '10月',
    title: 'ハロウィン・秋の実り',
    shortTitle: 'ハロウィン',
    subtitle: '灯りをともして楽しむ、秋の小さな驚き',
    status: 'planned',
    accent: '#c05621',
    bgTint: 'linear-gradient(135deg, #fff3e6 0%, #f3e4d7 100%)',
    plannedDesigns: ['夜のランタン', '秋色パステル', 'かわいいおばけ'],
  },
  {
    id: 'autumn-thanks',
    month: 11,
    seasonLabel: '11月',
    title: '紅葉・感謝の便り',
    shortTitle: '紅葉・感謝',
    subtitle: '色づく季節に、温かいねぎらいを込めて',
    status: 'planned',
    accent: '#b4432a',
    bgTint: 'linear-gradient(135deg, #fff1eb 0%, #f7dfd4 100%)',
    plannedDesigns: ['錦秋もみじ和柄', '温もり感謝カード', 'シンプル季節の便り'],
  },
  {
    id: 'christmas',
    month: 12,
    seasonLabel: '12月',
    title: 'クリスマス',
    shortTitle: 'クリスマス',
    subtitle: '星と灯りをひらく、冬のサプライズカード',
    status: 'ready',
    accent: '#1b6f4a',
    bgTint: 'linear-gradient(135deg, #e8f3ee 0%, #dce8f3 100%)',
    defaultMessage: 0,
    messages: [
      'いつも光と平和と、あたたかな笑顔に包まれますように。',
      '素敵な聖夜と、穏やかで幸せな年末年始をお過ごしください。',
      '一年の感謝を込めて。あなたの毎日がこれからも輝きますように。',
      '寒さの折、お体に気をつけて。楽しいクリスマスになりますように。',
    ],
    designs: [
      { id: 'aurora-night', name: 'オーロラ聖夜', style: '王道・華やか', swatch: ['#0b1e3b', '#1b8a7a', '#f6d57a'] },
      { id: 'candle-warmth', name: 'キャンドル暖炉', style: '和モダン・上質', swatch: ['#2c1614', '#b8422a', '#f4c76b'] },
      { id: 'snow-friends', name: '雪だるまと聖夜', style: 'ほっこり・かわいい', swatch: ['#1e4369', '#d84a38', '#eaf4fc'] },
    ],
  },
  {
    id: 'new-years-eve',
    month: 12,
    seasonLabel: '12月',
    title: '大晦日・年末の挨拶',
    shortTitle: '大晦日',
    subtitle: '一年の感謝を静かに結び、新しい年へ',
    status: 'ready',
    accent: '#8a6424',
    bgTint: 'linear-gradient(135deg, #f5f0e6 0%, #e4e9f2 100%)',
    defaultMessage: 0,
    messages: [
      '今年も一年、本当にありがとうございました。よいお年をお迎えください。',
      'たくさんの温かいご縁に感謝しています。新しい年も穏やかに迎えられますように。',
      '一年間の労いと感謝を込めて。どうぞゆっくりと心安らぐ年越しを。',
      '今年最後の夜に、ありがとうを贈ります。来年もよろしくお願いいたします。',
    ],
    designs: [
      { id: 'joya-bell', name: '静寂の除夜の鐘', style: '王道・上質', swatch: ['#121d33', '#b88c42', '#e8dfd1'] },
      { id: 'washi-musubi', name: '和紙と水引', style: '和モダン・上質', swatch: ['#f4ede0', '#9f2c27', '#b5924a'] },
      { id: 'toshikoshi-cozy', name: 'ほっこり年越し', style: 'ほっこり・かわいい', swatch: ['#2e2433', '#d97b38', '#f4e3c1'] },
    ],
  },
];

export const READY_EVENTS = EVENTS.filter((ev) => ev.status === 'ready');

export function getEventById(id) {
  return EVENTS.find((ev) => ev.id === id) || null;
}

export function getReadyEvent(id) {
  return READY_EVENTS.find((ev) => ev.id === id) || READY_EVENTS[0];
}

export function resolveDesignId(event, designId) {
  if (!event || !event.designs || event.designs.length === 0) return '';
  const hit = event.designs.find((d) => d.id === designId);
  return hit ? hit.id : event.designs[0].id;
}

export function getRecommendedEvent(date = new Date()) {
  const m = date.getMonth() + 1;
  const d = date.getDate();
  if (m === 12 && d <= 25) return getReadyEvent('christmas');
  if (m === 12 && d >= 26) return getReadyEvent('new-years-eve');
  if (m === 1) return getReadyEvent('new-year');
  const byMonth = READY_EVENTS.find((ev) => ev.month === m);
  return byMonth || getReadyEvent('new-year');
}
