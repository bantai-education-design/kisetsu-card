// 年間行事マスターカタログ（正月から大晦日まで14行事）
// 全14行事を公開対象（ready）として収録する。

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
      { id: 'hitsuji-takoage', name: '羊と凧あげ・羽根つき', style: '元気・あそび', swatch: ['#2f6fb3', '#ffffff', '#c0392b'] },
      { id: 'hana-midori', name: '花と緑の初夢', style: '明るい・未来', swatch: ['#3f8a3a', '#fff3d6', '#f4a6b8'] },
      { id: 'heiwa-chikyu', name: '平和な地球', style: '静か・願い', swatch: ['#13294b', '#3d8fd1', '#f2d27a'] },
    ],
  },
  {
    id: 'winter-greeting',
    month: 1,
    seasonLabel: '1月',
    title: '成人の日・冬の便り',
    shortTitle: '冬の便り',
    subtitle: '寒さの中で、温かな言葉と門出を祝う',
    status: 'ready',
    accent: '#3e6285',
    bgTint: 'linear-gradient(135deg, #eef4fa 0%, #dae6f2 100%)',
    defaultMessage: 0,
    messages: [
      '寒さの中にも、あたたかな笑顔があふれる毎日でありますように。',
      'ご成人おめでとうございます。新しい一歩を心から応援しています。',
      '寒中お見舞い申し上げます。どうぞお体を大切にお過ごしください。',
      '冬の澄んだ空のように、晴れやかな日々をお祈りしています。',
    ],
    designs: [
      { id: 'snow-moon', name: '雪月夜', style: '王道・上質', swatch: ['#0a1834', '#2b5180', '#f6d57a'] },
      { id: 'kouhaku', name: '紅白祝賀', style: '華やか・門出', swatch: ['#8e1b22', '#d4493c', '#c22f2f'] },
      { id: 'winter-cozy', name: 'ほっこり冬小物', style: 'ほっこり・かわいい', swatch: ['#3a4a6b', '#d99c7c', '#f4e3c1'] },
    ],
  },
  {
    id: 'setsubun',
    month: 2,
    seasonLabel: '2月',
    title: '節分',
    shortTitle: '節分',
    subtitle: '福を招く、遊び心ある季節のカード',
    status: 'ready',
    accent: '#9c4221',
    bgTint: 'linear-gradient(135deg, #fdf2e9 0%, #f5dec9 100%)',
    defaultMessage: 0,
    messages: [
      'たくさんの福と、あたたかな笑顔が訪れますように。',
      '寒さに負けず、元気いっぱいの春を迎えられますように。',
      'ご家族皆さまが健やかで、穏やかな毎日を過ごせますように。',
      '季節の節目に、感謝と応援の気持ちを込めて贈ります。',
    ],
    designs: [
      { id: 'traditional-wagara', name: '伝統和柄', style: '王道・上質', swatch: ['#361a16', '#f2ca70', '#a63426'] },
      { id: 'cute-oni-otafuku', name: 'かわいい鬼とおたふく', style: 'ほっこり・かわいい', swatch: ['#f9e4c5', '#df5747', '#4e80ad'] },
      { id: 'simple-fuku', name: 'シンプル福来', style: 'シンプル・上質', swatch: ['#f7f0e2', '#a63128', '#df7a82'] },
    ],
  },
  {
    id: 'hinamatsuri',
    month: 3,
    seasonLabel: '3月',
    title: 'ひな祭り',
    shortTitle: 'ひな祭り',
    subtitle: '桃の花とぼんぼりの灯りで春を祝う',
    status: 'ready',
    accent: '#c05b7b',
    bgTint: 'linear-gradient(135deg, #fff0f4 0%, #f9dce5 100%)',
    defaultMessage: 0,
    messages: [
      '健やかなご成長と、笑顔あふれる春をお祈りしています。',
      '桃の花のように、明るく優しい毎日が続きますように。',
      'ご家族皆さまで、あたたかな桃の節句をお過ごしください。',
      '新しい季節の訪れに、心からの祝福を贈ります。',
    ],
    designs: [
      { id: 'miyabi-washi', name: '雅和紙', style: '和モダン・上質', swatch: ['#f6e1e8', '#f5a6bf', '#8dc792'] },
      { id: 'peach-hokkori', name: '桃色ほっこり', style: 'ほっこり・かわいい', swatch: ['#fcdbe6', '#2c6f6d', '#d94e7a'] },
      { id: 'simple-spring', name: 'シンプル春の祝い', style: 'シンプル・上質', swatch: ['#fbf3f2', '#d46288', '#8dc290'] },
    ],
  },
  {
    id: 'graduation',
    month: 3,
    seasonLabel: '3月',
    title: '卒業・修了',
    shortTitle: '卒業・修了',
    subtitle: '学び舎の思い出と、新しい門出への祝福',
    status: 'ready',
    accent: '#1e3a5f',
    bgTint: 'linear-gradient(135deg, #f8f0f3 0%, #e7eef6 100%)',
    defaultMessage: 0,
    messages: [
      'ご卒業おめでとうございます。新しいステージでのご活躍を応援しています。',
      'これまでの努力に大きな拍手を。笑顔あふれる未来へ羽ばたいてください。',
      'たくさんの思い出を胸に、次の春もあなたらしく歩めますように。',
      'ご家族の皆さまにも心よりお祝い申し上げます。輝かしい門出を祈って。',
    ],
    designs: [
      { id: 'sakura-bloom', name: '満開の桜', style: '王道・華やか', swatch: ['#87bae3', '#f7b2c8', '#1e3a5f'] },
      { id: 'navy-gold-formal', name: '紺金・上質', style: '学校向け・上質', swatch: ['#0d2038', '#f0cc75', '#9c2d38'] },
      { id: 'chalkboard-sakura', name: '黒板と桜', style: '学校現場・温もり', swatch: ['#1f4435', '#f9bfd2', '#ffd98c'] },
      { id: 'simple-blessing', name: 'シンプル祝福', style: 'シンプル・和紙', swatch: ['#faf4ee', '#f2d68a', '#f5a6bf'] },
    ],
  },
  {
    id: 'entrance',
    month: 4,
    seasonLabel: '4月',
    title: '入学・進級・新生活',
    shortTitle: '入学・新生活',
    subtitle: '新しい春の一歩へ、応援の気持ちを',
    status: 'ready',
    accent: '#d0738e',
    bgTint: 'linear-gradient(135deg, #fff5f7 0%, #e6f3fb 100%)',
    defaultMessage: 0,
    messages: [
      'ご入学・ご進級おめでとうございます。実り多い毎日になりますように。',
      '新しい出会いと発見が、たくさんの笑顔につながりますように。',
      '新生活のスタートに、心からのエールを贈ります。無理せず楽しんでください。',
      '希望あふれる春の門出を、心よりお祝い申し上げます。',
    ],
    designs: [
      { id: 'sakura-bluesky', name: '桜と青空', style: '王道・華やか', swatch: ['#68afe6', '#f7b7cb', '#c7e2b8'] },
      { id: 'wamodern-iwai', name: '和モダン祝い', style: '和モダン・上質', swatch: ['#fbf3e6', '#b83c3c', '#e5c36c'] },
      { id: 'cute-first-grader', name: 'かわいい新一年生', style: 'ほっこり・かわいい', swatch: ['#eef6fd', '#f7cc3b', '#d9453c'] },
    ],
  },
  {
    id: 'kodomonohi',
    month: 5,
    seasonLabel: '5月',
    title: 'こどもの日・春の感謝',
    shortTitle: 'こどもの日',
    subtitle: '五月晴れの空と、日頃のありがとうを',
    status: 'ready',
    accent: '#2b6cb0',
    bgTint: 'linear-gradient(135deg, #eef7fc 0%, #e6f4ea 100%)',
    defaultMessage: 0,
    messages: [
      'すくすくと、のびのびと、大きく育ちますように。',
      '五月の風のように、さわやかで元気な毎日を。',
      'いつも本当にありがとう。感謝の気持ちを贈ります。',
      'ご家族皆さまで、笑顔いっぱいの連休をお過ごしください。',
    ],
    designs: [
      { id: 'koinobori-sky', name: '五月晴れ鯉のぼり', style: '王道・華やか', swatch: ['#3f8fd6', '#cdeeff', '#fff1c4'] },
      { id: 'kabuto-shobu', name: '和風兜・菖蒲', style: '和モダン・上質', swatch: ['#14324a', '#3f7268', '#e0b860'] },
      { id: 'cute-koi', name: 'かわいい鯉', style: 'ほっこり・かわいい', swatch: ['#8fd3f4', '#fdf2d0', '#e0533f'] },
      { id: 'thanks-bouquet', name: '感謝の花束', style: '感謝・やさしい', swatch: ['#f7d9df', '#fff6e8', '#fff1c4'] },
    ],
  },
  {
    id: 'tanabata',
    month: 7,
    seasonLabel: '7月',
    title: '七夕',
    shortTitle: '七夕',
    subtitle: '天の川に願いを込めて届ける夏の夜',
    status: 'ready',
    accent: '#1d4e89',
    bgTint: 'linear-gradient(135deg, #edf2fb 0%, #d8e2f6 100%)',
    defaultMessage: 0,
    messages: [
      'あなたの願いごとが、星に届いて叶いますように。',
      '今夜は一緒に空を見上げているような気持ちで、便りを贈ります。',
      'また会える日を楽しみにしています。お元気でお過ごしください。',
      '皆さまの毎日が、星のように明るく輝きますように。',
    ],
    designs: [
      { id: 'milky-way', name: '紺碧の天の川', style: '王道・上質', swatch: ['#050d2b', '#1d3f75', '#f6d57a'] },
      { id: 'sasa-wagara', name: '和風笹飾り', style: '和モダン・上質', swatch: ['#0e2a3b', '#2b6a66', '#f3d27a'] },
      { id: 'cute-stars', name: 'かわいい織姫彦星', style: 'ほっこり・かわいい', swatch: ['#2a2463', '#8a6fc2', '#ffb3c7'] },
    ],
  },
  {
    id: 'summer',
    month: 8,
    seasonLabel: '7〜8月',
    title: '暑中見舞い・夏祭り',
    shortTitle: '暑中・夏祭り',
    subtitle: '花火と風鈴で、涼やかな夏の便りを',
    status: 'ready',
    accent: '#0f766e',
    bgTint: 'linear-gradient(135deg, #e6f6f4 0%, #fef3c7 100%)',
    defaultMessage: 0,
    messages: [
      '暑中お見舞い申し上げます。涼やかなひとときになりますように。',
      '暑さの折、どうぞお体を大切にお過ごしください。',
      '楽しい夏の思い出が、たくさん生まれますように。',
      '残暑お見舞い申し上げます。実りの秋まで、お健やかに。',
    ],
    designs: [
      { id: 'fireworks-night', name: '夜空の大花火', style: '王道・華やか', swatch: ['#050b24', '#24336b', '#ff7b72'] },
      { id: 'kingyo-furin', name: '涼風・金魚と風鈴', style: '涼やか・上質', swatch: ['#bfe8f2', '#f2fbfd', '#ffd966'] },
      { id: 'suika-umi', name: 'スイカと海', style: '元気・かわいい', swatch: ['#2f9be0', '#d8f4ff', '#2f7fd0'] },
      { id: 'late-summer', name: '残暑お見舞い', style: '夕暮れ・情緒', swatch: ['#3d3470', '#f29a6b', '#ffd98c'] },
    ],
  },
  {
    id: 'autumn-moon',
    month: 9,
    seasonLabel: '9月',
    title: '敬老の日・十五夜',
    shortTitle: '敬老・十五夜',
    subtitle: '満月と感謝の心を、穏やかに贈る',
    status: 'ready',
    accent: '#9a7127',
    bgTint: 'linear-gradient(135deg, #fdf8e7 0%, #f0e8d2 100%)',
    defaultMessage: 0,
    messages: [
      'いつまでもお元気で、笑顔でいてください。',
      '長年のご恩に、心からの感謝を贈ります。',
      '美しいお月さまのように、穏やかな毎日でありますように。',
      'これからもどうぞ長生きして、たくさんお話を聞かせてください。',
    ],
    designs: [
      { id: 'jugoya-gold', name: '十五夜・金月', style: '王道・上質', swatch: ['#0b1533', '#39406e', '#f6d57a'] },
      { id: 'tsurukame-washi', name: '鶴亀・敬老和紙', style: '敬老・和紙', swatch: ['#f3ead8', '#e6d3ae', '#e8c46a'] },
      { id: 'tsukimi-dango', name: 'ほっこり月見団子', style: 'ほっこり・かわいい', swatch: ['#1f2b55', '#8a6a86', '#f6d57a'] },
    ],
  },
  {
    id: 'halloween',
    month: 10,
    seasonLabel: '10月',
    title: 'ハロウィン・秋の実り',
    shortTitle: 'ハロウィン',
    subtitle: '灯りをともして楽しむ、秋の小さな驚き',
    status: 'ready',
    accent: '#c05621',
    bgTint: 'linear-gradient(135deg, #fff3e6 0%, #f3e4d7 100%)',
    defaultMessage: 0,
    messages: [
      '楽しいハロウィンを。笑顔のいたずらをお届けします。',
      'お菓子のように甘くて楽しい一日になりますように。',
      '秋の実りと一緒に、たくさんの幸せが訪れますように。',
      'ちょっとびっくりしましたか。元気でいてくださいね。',
    ],
    designs: [
      { id: 'night-lantern', name: '夜のランタン', style: '王道・華やか', swatch: ['#140b2e', '#4a2463', '#ff9b2f'] },
      { id: 'autumn-pastel', name: '秋色パステル', style: 'やさしい・上質', swatch: ['#f9d9c2', '#d9cdf0', '#ffd27a'] },
      { id: 'cute-ghost', name: 'かわいいおばけ', style: 'ほっこり・かわいい', swatch: ['#1d1850', '#5b4a9e', '#5b2d82'] },
    ],
  },
  {
    id: 'autumn-thanks',
    month: 11,
    seasonLabel: '11月',
    title: '紅葉・感謝の便り',
    shortTitle: '紅葉・感謝',
    subtitle: '色づく季節に、温かいねぎらいを込めて',
    status: 'ready',
    accent: '#b4432a',
    bgTint: 'linear-gradient(135deg, #fff1eb 0%, #f7dfd4 100%)',
    defaultMessage: 0,
    messages: [
      'いつも支えてくださり、本当にありがとうございます。',
      '色づく季節に、日頃の感謝を込めてお便りします。',
      '朝晩冷える頃となりました。どうぞご自愛ください。',
      'おつかれさまです。温かい秋のひとときをお過ごしください。',
    ],
    designs: [
      { id: 'momiji-wagara', name: '錦秋もみじ和柄', style: '和モダン・上質', swatch: ['#3a1210', '#8a2f1f', '#ffd27a'] },
      { id: 'warm-thanks', name: '温もり感謝カード', style: '感謝・やさしい', swatch: ['#f7e3c8', '#f2b98a', '#fff0c8'] },
      { id: 'simple-letter', name: 'シンプル季節の便り', style: 'シンプル・上質', swatch: ['#fbf6ee', '#efe1cc', '#f2d394'] },
    ],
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
  if (m === 2) return getReadyEvent('setsubun');
  if (m === 3 && d <= 3) return getReadyEvent('hinamatsuri');
  if (m === 3 && d >= 4) return getReadyEvent('graduation');
  if (m === 4) return getReadyEvent('entrance');
  if (m === 7 && d <= 7) return getReadyEvent('tanabata');
  if (m === 6) return getReadyEvent('tanabata');
  if (m === 7 || m === 8) return getReadyEvent('summer');
  const byMonth = READY_EVENTS.find((ev) => ev.month === m);
  return byMonth || getReadyEvent('new-year');
}
