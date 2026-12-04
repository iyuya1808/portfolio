# Yuya Itonaga Portfolio

公開先は [日本語版](https://technophere.com/portfolio/) と [英語版](https://technophere.com/portfolio/en/)。

## 構成と更新

- 日本語は `index.html`、英語は `js/i18n.js`。両言語の説明・リンク名・画像の代替テキストを揃える。`npm ci` と `npm run build` で英語版の翻訳と相対パスを検査する。`en/` は生成物。GitHub Actions が main の更新時に生成して日英を配信する。
- 自己紹介、アプリ開発、Webサイト運営、AI社員、プロフィール、問い合わせの順。アプリ開発ではKPassを先頭に、その他のアプリとMacツールを開閉できる一覧にする。攻略Labとその他のWeb制作はWebサイト運営にまとめる。既存のセクションIDを入口として使い、経歴はプロフィールの開閉できる年表にまとめる。
- KPassは公式App Galleryの実画面にiPhoneの枠を付ける。アイコンも公式の素材を使う。BrawlTechとZeroShotはその他のアプリに掲載する。AI社員の章では開発・運営での活用、人が行うレビュー、使用ツールを紹介する。2026年12月の使用量画面は、30日間の追跡対象トークンの表示に参照している。
- テクログのカード画像は会社サイトの公式素材、慶應キャンパスガイドの写真はガイドの三田キャンパス紹介から使う。
- 攻略Labは公開中の各ゲームのサイトへ直接リンクし、開設日の古い順に並べる。同日の並びと公式アイコンは XServerSites の攻略Labカタログ・会社サイトの `image/lab-icons/` に合わせる。
- プロフィールの写真は矢上キャンパスの IMG_4809。幅に合わせて `assets/images/photo/lab-{800,1600}.webp` を使い分ける。共有画像は `.github/og-source.html` を1200×630で撮影して `assets/images/og-portfolio.png` に保存する。CSS・共有画像更新時は対応するURLの `?v=` も更新する。
- canonical、hreflang、`sitemap.xml` は日英の既存URLを使う。JSON-LDは ProfilePage → Person。会社のXアカウントは Organization の sameAs に置く。

## 配色と動き

2026-12-04 にエディトリアル（雑誌風）のデザインへ作り直し、同日、文字を小さくしてテクノロジー寄りに組み直した。書体は IBM Plex でそろえる：和文は IBM Plex Sans JP、欧文・大きい数字は IBM Plex Sans（細め）、日付・期間・言語の切り替えなど小さな数字は IBM Plex Mono。見出しは大きくしすぎない（章の見出しで最大 3.2rem）。

同日さらに暗い地に切り替えた（AIで効率よく多くのサービスを作っている印象に寄せる）。地は `#0d0f12`、文字 `#e8eaed`、補助の文字 `#8f959d`、罫は白の11%。差し色は明るいコバルト `#8ea2ff` を細い線（読み進めた位置のバー・フォーカス枠・累計PVの折れ線）とAI社員の数字にだけ使う。Webサイト運営の章とお問い合わせはさらに暗い `#070809`、プロフィールの章は `#14171b`。表紙の背後に12列の細い縦線を薄く敷く。iPhoneの影は暗い地で見えないので、細い白の縁と青い淡い光で浮かせる。

表紙は「Yuya Itonaga」を大きく組み、縦書きの「糸長優矢」とKPassの実画面・攻略Labのアイコンを重ねる。読み込み時に名前がマスクから現れ、画面とアイコンが続く。

スクロールの動きは CSS の `animation-timeline`（view・scroll）で書く：章見出しの現れ方、KPassの2画面の入れ替わり（PCのみ、画面を固定）、累計PVのグラフ、攻略Labのアイコン列の横移動、写真の開き方。未対応のブラウザは `js/motion.js` の IntersectionObserver で代える。JS で毎フレーム scrollY を読む作りにはしない（以前スマホで止まった）。累計PVの数字は表示されたときに数え上がる。動きを減らす設定では全部止まる。

## PV

`.github/pv-current.json` は2023-08-01からの GA4 `screenPageViews` のスナップショット。攻略Lab 11サイト、公式ハブ、テクログ、App Galleryの計14プロパティを集計する。公開中の攻略Labの件数は掲載一覧の件数。累計PVの公開表示は100万単位で切り下げ、末尾に「+」を付ける。集計データとグラフには実数を使う。

更新時は Mac 上で `scripts/publish-pv.sh` を手動実行する。日本時間の毎月5日以降に前月末までの全期間を取得し、`index.html` の `data-pv` フィールドとスナップショットを更新する。英語版も同じ値をビルド時に引き継ぐ。GA4の取得に成功しビルドが通ったときに一時チェックアウトから main に push する。同じ集計期間を再実行すると終了する。

読み取り専用鍵は既定で `~/.config/gcloud/service-accounts/technophere-analytics-ga4.json`。別の鍵を使う場合は `GOOGLE_APPLICATION_CREDENTIALS` を設定する。取得の確認だけを行う場合は `node scripts/update-pv.mjs --dry-run`。表示更新の回帰テストは `node --test scripts/pv-markup.test.mjs`。

## 表紙のサービス数

表紙の「作ったサービス」は、ページ内の一覧から数えた数を書いている（2026-12-04 時点で 31＝アプリ 6・Webサイト 18・ツール 7）。数え方は `scripts/build-en.mjs` の冒頭と同じで、アプリは KPass＋「その他のアプリ」、ツールは「Macのツール」＋「その他のWeb制作・ツール」、Webサイトは攻略Labの一覧＋テクログ・キャンパスガイドのカード。一覧に足したり消したりしたら表紙の `data-count` の数も直す（ずれていると英語版の生成が止まり、公開されない）。
