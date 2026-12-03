# Yuya Itonaga Portfolio

公開先は [日本語版](https://technophere.com/portfolio/) と [英語版](https://technophere.com/portfolio/en/)。

## 構成と更新

- 日本語は `index.html`、英語は `js/i18n.js`。両言語の説明・リンク名・画像の代替テキストを揃える。`npm ci` と `npm run build` で英語版の翻訳と相対パスを検査する。`en/` は生成物。GitHub Actions が main の更新時に生成して日英を配信する。
- 自己紹介、アプリ開発、Webサイト運営、AI社員、プロフィール、問い合わせの順。アプリ開発ではKPassを先頭に、その他のアプリとMacツールを開閉できる一覧にする。攻略Labとその他のWeb制作はWebサイト運営にまとめる。既存のセクションIDを入口として使い、経歴はプロフィールの開閉できる年表にまとめる。
- KPassは公式App Galleryの実画面にiPhoneの枠を付ける。アイコンも公式の素材を使う。BrawlTechとZeroShotはその他のアプリに掲載する。AI社員の章では編集、マーケティング、分析、経理の業務を紹介する。
- テクログのカード画像は会社サイトの公式素材、慶應キャンパスガイドの写真はガイドの三田キャンパス紹介から使う。
- 攻略Labは公開中の各ゲームのサイトへ直接リンクし、開設日の古い順に並べる。同日の並びと公式アイコンは XServerSites の攻略Labカタログ・会社サイトの `image/lab-icons/` に合わせる。
- プロフィールの写真は矢上キャンパスの IMG_4809。幅に合わせて `assets/images/photo/lab-{800,1600}.webp` を使い分ける。共有画像は `.github/og-source.html` を1200×630で撮影して `assets/images/og-portfolio.png` に保存する。CSS・共有画像更新時は対応するURLの `?v=` も更新する。
- canonical、hreflang、`sitemap.xml` は日英の既存URLを使う。JSON-LDは ProfilePage → Person。会社のXアカウントは Organization の sameAs に置く。

## 配色と動き

表紙は深い青 `#135186` から明るい青 `#67b7e7` へ変わる空と、白 `#f4faff`・青灰 `#abcbe5` の紙飛行機。青空はCSSのグラデーション、雲は `assets/images/flight/cloud-*.webp` の透過素材を重ねる。本文は地色 `#f1f0ed`、文字 `#172437`。お問い合わせの地に `#1b314e`、グラフの地に `#14263d` を使う。琥珀色 `#e7af65` はPVの強調に使い、明るい面では濃色 `#794813` を使う。

表紙の雲は旋回する空の余白を残し、別々の速さと方向でゆっくり漂う。右下のボタンで停止・再開できる。紙飛行機は `js/flight.js` で空の右側を一回転し、飛んだ軌道を短い点線で描く。お問い合わせフォームへのボタンが見えると、紙飛行機が右からボタンの上に降り、機体の真下から青白い波紋がボタン全体に広がる。紙飛行機は着地後にフェードアウトする。本文の途中では表示しない。動きを減らす設定やJavaScript無効時は表紙に静止表示する。

## PV

`.github/pv-current.json` は2023-08-01からの GA4 `screenPageViews` のスナップショット。攻略Lab 11サイト、公式ハブ、テクログ、App Galleryの計14プロパティを集計する。公開中の攻略Labの件数は掲載一覧の件数。累計PVの公開表示は100万単位で切り下げ、末尾に「+」を付ける。集計データとグラフには実数を使う。

更新時は Mac 上で `scripts/publish-pv.sh` を手動実行する。日本時間の毎月5日以降に前月末までの全期間を取得し、`index.html` の `data-pv` フィールドとスナップショットを更新する。英語版も同じ値をビルド時に引き継ぐ。GA4の取得に成功しビルドが通ったときに一時チェックアウトから main に push する。同じ集計期間を再実行すると終了する。

読み取り専用鍵は既定で `~/.config/gcloud/service-accounts/technophere-analytics-ga4.json`。別の鍵を使う場合は `GOOGLE_APPLICATION_CREDENTIALS` を設定する。取得の確認だけを行う場合は `node scripts/update-pv.mjs --dry-run`。表示更新の回帰テストは `node --test scripts/pv-markup.test.mjs`。
