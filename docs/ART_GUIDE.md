# 画像の作り方と差し替え手順

今の図形の絵を、ChatGPTなどで作った画像に置き換えるための手引きです。画像がないデザインは今の絵のまま表示されます。

## 手順

1. 下の「共通の指示」と、作りたいデザインの「場面」をつなげてChatGPTに入力します
2. できた画像を、表のファイル名にして保存します
3. リポジトリの `art_src/` に入れて `python3 scripts/import_art.py` を実行します。実行が難しい場合は、画像をそのままClaudeに渡してください
4. `node --test tests/*.test.mjs` で確認し、公開の承認を経て反映します

画像は1枚200KB以下の WebP に自動で変換します（`core/art.js` は自動更新）。読み込み量の予算80KBとは別に、画像の分だけ通信が増えます。

## 共通の指示

縦長（2対3）のイラストを描いてください。丁寧に描き込んだ絵本の挿絵のような画風で、単純な図形を組み合わせた絵にはしないでください。文字、英字、ロゴは一切入れないでください。実在の人物や既存のキャラクターは描かないでください。画面の上から5分の1の中央に光るもの（星や月や灯り）、下から4分の1の中央に贈り物や包みなど開けたくなるものを置いてください。左右の端は少し切れても困らない構図にしてください。場面は次のとおりです。

## 主役の切り抜き（任意）

2回目のタップで画面を横切る絵も差し替えられます。ファイル名は `行事ID_flyer.png`（例 `christmas_flyer.png`）、背景は透明にして、右向きに描いてください。

## デザイン一覧

### お正月

| デザイン | ファイル名 | 場面 |
|---|---|---|
| 初日の出と富士 | `new-year_hatsuhinode.png` | 富士山の向こうから昇る初日の出を、湖の水面ごしに眺める浮世絵風の風景 |
| 紺金・和モダン賀正 | `new-year_kinpaku-wamodern.png` | 紺と金の屏風の前に置かれた鏡餅と松竹梅、斜めから見た構図 |
| 福だるまとおみくじ | `new-year_daruma-happy.png` | こたつを囲んで笑う福だるまと招き猫、みかんの山 |

### 成人の日・冬の便り

| デザイン | ファイル名 | 場面 |
|---|---|---|
| 雪月夜 | `winter-greeting_snow-moon.png` | 月明かりの雪原に続く足あとと、遠くの合掌造りの灯り |
| 紅白祝賀 | `winter-greeting_kouhaku.png` | 晴れ着の振袖姿の後ろ姿と、舞う鶴と金の扇 |
| ほっこり冬小物 | `winter-greeting_winter-cozy.png` | 窓辺の毛糸の手袋と湯気の立つココア、外は雪 |

### 節分

| デザイン | ファイル名 | 場面 |
|---|---|---|
| 伝統和柄 | `setsubun_traditional-wagara.png` | 神社の境内で豆が舞う瞬間を下から見上げた構図 |
| かわいい鬼とおたふく | `setsubun_cute-oni-otafuku.png` | 泣き笑いする小さな鬼と、やさしいおたふくが手をつなぐ絵本風 |
| シンプル福来 | `setsubun_simple-fuku.png` | 白い和紙の上の枡と梅の一枝、余白の多い静かな構図 |

### ひな祭り

| デザイン | ファイル名 | 場面 |
|---|---|---|
| 雅和紙 | `hinamatsuri_miyabi-washi.png` | 段飾りのおひな様を、ぼんぼりの灯りで斜めから描く |
| 桃色ほっこり | `hinamatsuri_peach-hokkori.png` | 桃の木の下でひなあられを食べるうさぎのおひな様 |
| シンプル春の祝い | `hinamatsuri_simple-spring.png` | ガラスの器に浮かぶ桃の花、真上から見た構図 |

### 卒業・修了

| デザイン | ファイル名 | 場面 |
|---|---|---|
| 満開の桜 | `graduation_sakura-bloom.png` | 桜並木を歩いていく卒業生の後ろ姿 |
| 紺金・上質 | `graduation_navy-gold-formal.png` | 紺の布の上の証書筒と胸花、金の光 |
| 黒板と桜 | `graduation_chalkboard-sakura.png` | 放課後の教室、夕日の黒板と窓に舞い込む花びら |
| シンプル祝福 | `graduation_simple-blessing.png` | 白い鳩が青空へ飛び立つ瞬間 |

### 入学・進級・新生活

| デザイン | ファイル名 | 場面 |
|---|---|---|
| 桜と青空 | `entrance_sakura-bluesky.png` | 満開の桜の校門へ駆けていく親子の後ろ姿 |
| 和モダン祝い | `entrance_wamodern-iwai.png` | 朱色の水引と桜の結び飾りを大きく描く |
| かわいい新一年生 | `entrance_cute-first-grader.png` | 大きすぎるランドセルを背負った新一年生と子犬 |

### こどもの日・春の感謝

| デザイン | ファイル名 | 場面 |
|---|---|---|
| 五月晴れ鯉のぼり | `kodomonohi_koinobori-sky.png` | 鯉のぼりを真下から見上げた大胆な構図、五月の青空 |
| 和風兜・菖蒲 | `kodomonohi_kabuto-shobu.png` | 床の間に飾られた兜と菖蒲、障子ごしのやわらかな光 |
| かわいい鯉 | `kodomonohi_cute-koi.png` | 池を泳ぐ親子の鯉を真上から見た水彩画 |
| 感謝の花束 | `kodomonohi_thanks-bouquet.png` | 少し恥ずかしそうに花束を差し出す子どもの手元 |

### 七夕

| デザイン | ファイル名 | 場面 |
|---|---|---|
| 紺碧の天の川 | `tanabata_milky-way.png` | 山の上の天文台から見た天の川と流れ星 |
| 和風笹飾り | `tanabata_sasa-wagara.png` | 縁側の笹飾りと浴衣の子どもの後ろ姿 |
| かわいい織姫彦星 | `tanabata_cute-stars.png` | 天の川の橋の上で手を伸ばし合う織姫と彦星の絵本風 |

### 暑中見舞い・夏祭り

| デザイン | ファイル名 | 場面 |
|---|---|---|
| 夜空の大花火 | `summer_fireworks-night.png` | 川辺で大きな花火を見上げる浴衣の二人の後ろ姿 |
| 涼風・金魚と風鈴 | `summer_kingyo-furin.png` | 金魚鉢を大きく手前に、奥に風鈴と縁側 |
| スイカと海 | `summer_suika-umi.png` | 浜辺でスイカ割りをする子どもたちを上から見た構図 |
| 残暑お見舞い | `summer_late-summer.png` | 夕暮れの田んぼ道を帰る親子と赤とんぼ |

### 敬老の日・十五夜

| デザイン | ファイル名 | 場面 |
|---|---|---|
| 十五夜・金月 | `autumn-moon_jugoya-gold.png` | すすき野原の丘の上、大きな満月とうさぎの影 |
| 鶴亀・敬老和紙 | `autumn-moon_tsurukame-washi.png` | 金の雲の上を舞う鶴と岩の上の亀、日本画風 |
| ほっこり月見団子 | `autumn-moon_tsukimi-dango.png` | 縁側で祖父母と孫が月見団子を囲む後ろ姿 |

### ハロウィン・秋の実り

| デザイン | ファイル名 | 場面 |
|---|---|---|
| 夜のランタン | `halloween_night-lantern.png` | 月を背にした丘の上の洋館と、ほうきで飛ぶ魔女の影 |
| 秋色パステル | `halloween_autumn-pastel.png` | かぼちゃ畑の収穫、やわらかな水彩画 |
| かわいいおばけ | `halloween_cute-ghost.png` | 毛布をかぶったおばけの子どもたちの仮装行列 |

### 紅葉・感謝の便り

| デザイン | ファイル名 | 場面 |
|---|---|---|
| 錦秋もみじ和柄 | `autumn-thanks_momiji-wagara.png` | 紅葉の渓谷にかかる赤い橋 |
| 温もり感謝カード | `autumn-thanks_warm-thanks.png` | 喫茶店の窓際の珈琲と手紙、窓の外は紅葉 |
| シンプル季節の便り | `autumn-thanks_simple-letter.png` | 落ち葉一枚と万年筆を真上から描いた余白の多い構図 |

### クリスマス

| デザイン | ファイル名 | 場面 |
|---|---|---|
| オーロラ聖夜 | `christmas_aurora-night.png` | 暖かい部屋の窓辺から、雪の町の空を飛ぶサンタのそりを見上げる |
| キャンドル暖炉 | `christmas_candle-warmth.png` | 暖炉の前で眠る子犬と靴下、ろうそくの灯り |
| 雪だるまと聖夜 | `christmas_snow-friends.png` | 雪の森で雪だるまと動物たちが小さなツリーを囲む絵本風 |

### 大晦日・年末の挨拶

| デザイン | ファイル名 | 場面 |
|---|---|---|
| 静寂の除夜の鐘 | `new-years-eve_joya-bell.png` | 雪の降る寺の鐘つき堂を見上げた構図 |
| 和紙と水引 | `new-years-eve_washi-musubi.png` | 水引を結ぶ手元と和紙の包み |
| ほっこり年越し | `new-years-eve_toshikoshi-cozy.png` | こたつで年越しそばを食べる家族を上から見た構図 |
