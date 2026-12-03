# Yuya Itonaga Portfolio

公開先は [日本語版](https://technophere.com/portfolio/) と [英語版](https://technophere.com/portfolio/en/)。

## 構成と更新

- 日本語は `index.html`、英語は `js/i18n.js`。両言語の説明・リンク名・画像の代替テキストを揃える。`npm ci` と `npm run build` で英語版の翻訳と相対パスを検査する。`en/` は生成物。GitHub Actions が main の更新時に生成して日英を配信する。
- 自己紹介、アプリ開発、Webサイト運営、プロフィール、問い合わせの順。アプリ開発ではKPassを先頭に、その他のアプリとMacツールを開閉できる一覧にする。AI社員の事例と攻略Lab・その他のWeb制作はWebサイト運営の中にまとめる。既存のセクションIDを入口として使い、経歴はプロフィールの開閉できる年表にまとめる。
- KPassの事例は公式App Galleryの実画面とアイコンを使う。BrawlTechとZeroShotはその他のアプリに掲載する。AI社員の紹介は攻略Labの定期編集業務を例にする。
- 攻略Labは公開中の各ゲームのサイトへ直接リンクし、開設日の古い順に並べる。同日の並びと公式アイコンは XServerSites の攻略Labカタログ・会社サイトの `image/lab-icons/` に合わせる。
- プロフィールの写真は矢上キャンパスの IMG_4809。幅に合わせて `assets/images/photo/lab-{800,1600}.webp` を使い分ける。共有画像は `.github/og-source.html` を1200×630で撮影して `assets/images/og-portfolio.png` に保存する。CSS・共有画像更新時は対応するURLの `?v=` も更新する。
- canonical、hreflang、`sitemap.xml` は日英の既存URLを使う。JSON-LDは ProfilePage → Person。会社のXアカウントは Organization の sameAs に置く。

## 配色と動き

表紙は深い青 `#135186` から明るい青 `#67b7e7` へ変わる空と、白 `#f4faff`・青灰 `#abcbe5` の紙飛行機。背景の空は生成画像で、`assets/images/flight/sky.webp` と縦向きスマホ用の `sky-mobile.webp` を配信する。本文は地色 `#f1f0ed`、文字 `#172437`。お問い合わせの地に `#1b314e`、グラフの地に `#14263d` を使う。琥珀色 `#e7af65` はPVとお問い合わせフォームのホバーに使い、明るい面では濃色 `#794813` を使う。

紙飛行機は `js/flight.js` でスクロールに合わせて表紙を左から右へ飛ぶ。お問い合わせが画面に入ると、右から左への着陸が始まる。本文の途中では表示しない。動きを減らす設定やJavaScript無効時は表紙に静止表示する。

## PV

`.github/pv-current.json` は2023-08-01からの GA4 `screenPageViews` のスナップショット。攻略Lab 11サイト、公式ハブ、テクログ、App Galleryの計14プロパティを集計する。公開中の攻略Labの件数は掲載一覧の件数。

更新時は Mac 上で `scripts/publish-pv.sh` を手動実行する。日本時間の毎月5日以降に前月末までの全期間を取得し、`index.html` の `data-pv` フィールドとスナップショットを更新する。英語版も同じ値をビルド時に引き継ぐ。GA4の取得に成功しビルドが通ったときに一時チェックアウトから main に push する。同じ集計期間を再実行すると終了する。

読み取り専用鍵は既定で `~/.config/gcloud/service-accounts/technophere-analytics-ga4.json`。別の鍵を使う場合は `GOOGLE_APPLICATION_CREDENTIALS` を設定する。取得の確認だけを行う場合は `node scripts/update-pv.mjs --dry-run`。表示更新の回帰テストは `node --test scripts/pv-markup.test.mjs`。
