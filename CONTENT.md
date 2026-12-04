# Yuya Itonaga Portfolio

公開先は [日本語版](https://technophere.com/portfolio/) と [英語版](https://technophere.com/portfolio/en/)。

## 構成と更新

- 日本語は `index.html`、英語は `js/i18n.js`。両言語の説明・リンク名・画像の代替テキストを揃える。`npm ci` と `npm run build` で英語版の翻訳と相対パスを検査する。`en/` は生成物。GitHub Actions が main の更新時に生成して日英を配信する。
- 表紙、アプリ開発、Webサイト運営、制作一覧、AI社員、プロフィール、問い合わせの順（2026-12-04 に組み直し）。アプリ開発はKPassを大きく見せ、BrawlTechとZeroShotはストアの画面2枚ずつで並べる。Webサイト運営は累計PVのグラフと、画面キャプチャのある攻略Lab 11サイトの横並び（`assets/images/media/`）。制作一覧（`#products`）に作ったサービスを全部1行ずつ載せ、アプリ・Webサイト・ツールで絞り込める。年表はプロフィールに開いたまま載せる。既存のセクションID（works・products・media・ai-team・story・tools・contact）を入口として使う。
- KPassは公式App Galleryの実画面にiPhoneの枠を付ける。アイコンも公式の素材を使う。AI社員の章では開発・運営での活用、人が行うレビュー、使用ツールを紹介する。2026年12月の使用量画面は、30日間の追跡対象トークンの表示に参照している。
- テクログのカード画像は会社サイトの公式素材、慶應キャンパスガイドの写真はガイドの三田キャンパス紹介から使う。
- 攻略Labは公開中の各ゲームのサイトへ直接リンクし、開設日の古い順に並べる。同日の並びと公式アイコンは XServerSites の攻略Labカタログ・会社サイトの `image/lab-icons/` に合わせる。
- プロフィールの写真は矢上キャンパスの IMG_4809。幅に合わせて `assets/images/photo/lab-{800,1600}.webp` を使い分ける。共有画像は `.github/og-source.html` を1200×630で撮影して `assets/images/og-portfolio.png` に保存する。CSS・共有画像更新時は対応するURLの `?v=` も更新する。
- canonical、hreflang、`sitemap.xml` は日英の既存URLを使う。JSON-LDは ProfilePage → Person。会社のXアカウントは Organization の sameAs に置く。

## 配色と動き

2026-12-04 に「もっとおしゃれに、画面構成から組み直してよい」との依頼で作り直した。暗い地（`#0e1013`、Webサイト運営と問い合わせは `#0a0b0d`、プロフィールは `#15181d`）、文字 `#e9ebee`、補助 `#8e959e`、罫は白の10%。差し色は淡いコバルト `#9fb0ff` を、表紙の「作ったサービス」の数、KPassの登録数、累計PVの折れ線、AI社員の数字、読み進めた位置のバーにだけ使う。書体は IBM Plex（和文 Sans JP、欧文と大きい数字は Sans の細字、日付・小さい数字は Mono）。各章は12列の左5列に見出し、右側に説明を置く。

表紙は左に名前と紹介・サービス数、右に本人の写真（入口に立つ全身、IMG_4868 を縦長に切った `photo/hero-*.webp`。2026-12-04 ユーザー指定）を角丸のカードで置く。その下に写真と画面を横に並べた帯（テクログ・攻略Labのハブ・ラウンジ・キャンパスガイド・App Gallery）があり、スクロールに合わせてゆっくり横に流れる。**帯には本人の写真（手元を含む）を入れない**（ユーザー指示）。ヘッダーは浮いた丸いバーで、顔写真（`photo/avatar-240.webp`）を添える。問い合わせにも同じ顔写真を置く。写真の元は `~/Desktop/Technophere/image/original/`（2026-12 の矢上キャンパスの撮影）。会社サイトと同じく、手に持ったスマホは写さない（座った写真は手首より上で切る）。書き出しは位置情報などのメタデータを付けない WebP。読み込み時に名前がマスクから上がる。

## PV

`.github/pv-current.json` は2023-08-01からの GA4 `screenPageViews` のスナップショット。攻略Lab 11サイト、公式ハブ、テクログ、App Galleryの計14プロパティを集計する。公開中の攻略Labの件数は掲載一覧の件数。累計PVの公開表示は100万単位で切り下げ、末尾に「+」を付ける。集計データとグラフには実数を使う。

更新時は Mac 上で `scripts/publish-pv.sh` を手動実行する。日本時間の毎月5日以降に前月末までの全期間を取得し、`index.html` の `data-pv` フィールドとスナップショットを更新する。英語版も同じ値をビルド時に引き継ぐ。GA4の取得に成功しビルドが通ったときに一時チェックアウトから main に push する。同じ集計期間を再実行すると終了する。

読み取り専用鍵は既定で `~/.config/gcloud/service-accounts/technophere-analytics-ga4.json`。別の鍵を使う場合は `GOOGLE_APPLICATION_CREDENTIALS` を設定する。取得の確認だけを行う場合は `node scripts/update-pv.mjs --dry-run`。表示更新の回帰テストは `node --test scripts/pv-markup.test.mjs`。

## 表紙のサービス数

表紙の「作ったサービス」と内訳は、制作一覧（`#products .index`）の行の `data-kind`（app・site・tool）を数えた数を書く（2026-12-04 時点で 31＝アプリ 6・Webサイト 18・ツール 7）。行を足したり消したりしたら表紙の `data-count` も直す。ずれていると `scripts/build-en.mjs` が止まり、公開されない。絞り込みボタンの数は JS が数える。
