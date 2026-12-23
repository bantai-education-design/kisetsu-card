# 季節のデジタルカード（Ban.Tai Education Design）

正月から大晦日まで、季節の行事に合わせたデザインを選び、2段階のタップ演出つきの挨拶カードを作って贈れる超軽量Webサービスです。

- 公開URL: https://bantai-education-design.github.io/kisetsu-card/
- 全体計画・設計方針: [docs/PLAN.md](docs/PLAN.md)
- 開発・検証ルール: [AGENTS.md](AGENTS.md)

## 主な特徴

- サーバー・データベース不要：送り主名・宛名・メッセージはURLクエリで完結し、サーバーに個人情報を保存しません。
- 超軽量設計：外部フレームワーク・動画・音声を使わず、SVG＋CSS＋単一2D Canvasで描画します。受信ページの初期転送量は80KB以下を予算上限としています。
- オンデマンド読み込み：URLで指定された1行事・1デザインのみを動的 `import()` し、将来デザインが増えても1ページあたりの重さは変わりません。
- 多様な共有手段：LINE共有、URLコピー、Web Share API、純JS生成のQRコード（クリック時のみ遅延読み込み・PNG保存対応）。
- 配慮設計：`prefers-reduced-motion` 自動尊重、動きを止めるボタン、キーボード操作対応、GA4本人除外およびPII非送信。

## 収録行事（年間14行事・計45デザイン）

- お正月（`e/new-year/`）：初日の出と富士／紺金・和モダン賀正／福だるまとおみくじ
- 節分（`e/setsubun/`）：伝統和柄／かわいい鬼とおたふく／シンプル福来
- ひな祭り（`e/hinamatsuri/`）：雅和紙／桃色ほっこり／シンプル春の祝い
- 卒業・修了（`e/graduation/`）：満開の桜／紺金・上質／黒板と桜／シンプル祝福
- 入学・進級・新生活（`e/entrance/`）：桜と青空／和モダン祝い／かわいい新一年生
- クリスマス（`e/christmas/`）：オーロラ聖夜／キャンドル暖炉／雪だるまと聖夜
- 大晦日（`e/new-years-eve/`）：静寂の除夜の鐘／和紙と水引／ほっこり年越し

- 成人の日・冬の便り（`e/winter-greeting/`）：雪月夜／紅白祝賀／ほっこり冬小物
- こどもの日・春の感謝（`e/kodomonohi/`）：五月晴れ鯉のぼり／和風兜・菖蒲／かわいい鯉／感謝の花束
- 七夕（`e/tanabata/`）：紺碧の天の川／和風笹飾り／かわいい織姫彦星
- 暑中見舞い・夏祭り（`e/summer/`）：夜空の大花火／涼風・金魚と風鈴／スイカと海／残暑お見舞い
- 敬老の日・十五夜（`e/autumn-moon/`）：十五夜・金月／鶴亀・敬老和紙／ほっこり月見団子
- ハロウィン（`e/halloween/`）：夜のランタン／秋色パステル／かわいいおばけ
- 紅葉・感謝の便り（`e/autumn-thanks/`）：錦秋もみじ和柄／温もり感謝カード／シンプル季節の便り

2回目のタップのあとは、ため・光・行事の主役・大見出し・連続バーストの順で驚きの演出を表示します（`core/surprise.js`）。動きを止めている場合や「視差効果を減らす」設定では、演出を省いてすぐにメッセージを表示します。

## ローカル確認方法

```bash
python3 -m http.server 8765 --bind 127.0.0.1
```

ブラウザで `http://127.0.0.1:8765/` を開きます。

## テスト実行方法

```bash
node --test tests/params.test.mjs tests/qr.test.mjs tests/budget.test.mjs
```

Playwright E2E・視覚確認は `tests/e2e-visual.mjs` を参照してください。

## GitHub Pages 初回公開手順（Phase 1 マージ後）

リポジトリの Settings → Pages で Source を GitHub Actions（または Deploy from a branch: `main` / `/ (root)`）に設定すると、`https://bantai-education-design.github.io/kisetsu-card/` で公開されます。
