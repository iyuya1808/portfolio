# Yuya Itonaga Portfolio — コンテンツ（v3.0.0、2026-10-06）

日本語は `index.html` がソース。英語は `js/i18n.js` の `EN` 辞書。
英語版は別の URL（`/portfolio/en/`）。`scripts/build-en.mjs` が `index.html` と辞書から `en/index.html` を作る（GitHub Actions が配信前に実行。`en/` は Git に入れない）。
ページ上の EN / JA は互いのページへのリンク。`i18n.js` はページに読み込まない。辞書に無い日本語が英語版に残るとビルドが止まる（攻略Lab の名前は固有名なので許す）。
`sitemap.xml` に両方の URL と hreflang を載せ、Search Console に送信済み（2026-10-07）。

## 作りの方針

- 動き（パララックス）はすべて CSS の `animation-timeline`（`scroll()` / `view()`）で動かす。JS でスクロール位置を読まない。
  iOS では JS から見えるスクロール位置が 0.4 秒ごとに止まるため（2026-09-26 実機計測）。Three.js の点群・GSAP・Lenis は v3 で撤去した。
- 対応していないブラウザ（Firefox、iOS 26 より前）は止まった配置で見せる。JS で代わりに動かさない。
- `prefers-reduced-motion` のときは動かさない。動きは層のずれとフェードだけ（はねる・傾く・マウス追従は入れない）。
- 色は矢上ラウンジの写真から（コンクリート #E4E3DE、紺 #1E2A4A、白木 #CFA577、灯り #FFE7A8、葉 #3E6A47）。書体は Murecho の1つ。
- ダークモードは無し。英語切替だけ。

## 章構成

| id | 見出し | 動き |
|----|--------|------|
| cover | Yuya Itonaga | ロゴの電球（点と線）。読み込み時に中心から点がはじけて収まる。スクロールで点・線・台座が1つずつ違う速さで上へ（電球がほどける） |
| story | はじまり | 写真が枠の中で遅れて流れる。下に年表と「教える」（Life is Tech のメンター2つ。細かいイベント名は書かない。Google AI 学生アンバサダーは年表だけで、この欄には載せない） |
| works | つくったもの | 端末2枚。奥は遅く、手前は速い |
| media | 攻略Labと数字 | 紺の地。奥の大きな数字がゆっくり、累計グラフが下から満ちる |
| tools | 使う道具 | 背景の写真が遅れて流れる |
| contact | 次のアイデアへ | 背景の写真が流れ、近づくと灯りの色が出る |

## 表紙の電球

- ヘッダーのロゴ（`svg.mark`）の点と線から作った SVG（`svg.bulb`）。右上の外側に1本（366,80〜399,166）、点のない分かれ目（332,302）に小さな点を足してある。
- スクロール: 点ごとに `--dy`（大きい点ほど速い）。線は両端の点についていくよう、線ごとの行列 `--b/--d/--f` を持つ（両端の移動量から y = y + g0 + gx·x + gy·y を解いたもの、原点は SVG 座標の (0,0)）。
  行列どうしの補間はブラウザがせん断・回転に分けて行い途中で端がずれるので、`p-line` は 5% ごとに行列をそのまま書いてある。
- 読み込み時: 点は外側の `g.pop`（`--ox/--oy` で中心 (255,205) から飛ぶ）、棒は `g.pop-bar`。スクロールの transform と同じ要素で取り合わないよう、外側の g と中の circle/rect で分けている。
- PC のマウスだけ、点をドラッグできる（`js/main.js`。ばねでつながった点が引っぱられ、離すと戻る）。
- 経緯（2026-10-07）: 表紙を写真で作る案（アップ・人物だけ縮める・額）、ペンダントライトの案はどれもやめた。点ごとに動かす前は奥の点が取り残されて見えると言われた。

## 写真（assets/images/photo/）

元は `~/Desktop/Technophere/image/original/`。

- `lab-*`: IMG_4809 の y 560〜3350・人物（x≈2393）を中心に幅 3320（はじまり。y≈3400 からスマホが写るので手の始まりまで）。枠の中で流れる量はこの写真だけ控えめ（±5%）。`keys-*`: IMG_4859（使う道具）。
  `lamps-*`: IMG_4868 から人物を消して少しぼかしたラウンジ全体（次のアイデアへ。左側だけの切り出しは「アップすぎる」と言われた）。
- WebP は `cwebp` で 960/1600/2400（背景用は 800/1600）を作り、`srcset` で出し分ける。

## 数字

2026-12-01 に GA4 の `screenPageViews` を再取得。期間は 2023-08-01〜2026-11-29。対象は攻略Lab 11サイト、攻略Labの総合サイト、テクログ、App Gallery の計14サイト。国・流入元の除外なし。元データとプロパティ別の集計は `.github/pv-2026-11-29.json`。

累計は **20,054,078 PV**。本文・メタ説明・共有画像では **2,000万PV突破 / passed 20 million page views** と表記。月間最高は同じ集計の 2024年5月 **1,433,841 PV**。Search Console のウェブ検索は 2026-11-01〜28 の game.technophere.com で 117,151 クリック・5,795,573 表示。

累計グラフ（`.chart__area` の path）は JSON の `monthly` を古い月から積み上げる。

月を足したら、累計を 1000×320 の viewBox に置き直して path を作り直す（x = i×1000/(月数−1)、y = 320 − 累計/最終累計×312）。年の目盛り（`--x`）も同じ式で直す。

## つくったもの

大きく見せる3件は BrawlTech、KPass、ZeroShot。「ほかにも」には Juggly、DewTime、QuotaMenu、慶應キャンパスガイド、Mimishare、App Link Generator、Push from GitHub、Lemon AI を載せる。
App Store のスクリーンショットは iTunes Lookup API の `screenshotUrls` から取得し `assets/images/works/` に保存。

## 攻略Lab

サムネイルは各サイトの実画面を Playwright で撮影し、上部を切り出して 960×420 で `assets/images/media/` に保存。

## 文体

です・ます調。見出し・一覧・短い補足は体言止めを混ぜる。

## 構造化データ

`<head>` の JSON-LD（ProfilePage → Person）。X（@technophere）は会社のアカウントなので Organization 側の sameAs に置く。肩書・所属が変わったらここも直す。

## 共有画像

`assets/images/og-portfolio.png`（1200×630）。`.github/og-source.html` を 1200×630 で撮る。2026-10-07 に v3（ロゴの電球の表紙）の見た目で作り直した。画像を変えたら og:image の `?v=` も上げる（SNS が前の画像を覚えているため）。

## 更新のしかた

- 文言: `index.html` の日本語を直し、対応する `EN` を `js/i18n.js` で直す。
- 年表: `.timeline` に `li` を足す。節目は `is-key`。
- CSS・JS を変えたら `index.html` の `?v=` を上げる。
