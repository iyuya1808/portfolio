# Yuya Itonaga Portfolio

公開先は [日本語版](https://technophere.com/portfolio/) と [英語版](https://technophere.com/portfolio/en/)。

## 構成と更新

- 日本語は `index.html`、英語は `js/i18n.js`。両言語の説明・リンク名・画像の代替テキストを揃える。`npm ci` と `npm run build` で英語版の翻訳と相対パスを検査する。`en/` は生成物。GitHub Actions が main の更新時に生成して日英を配信する。
- 表紙、アプリ開発、Webサイト運営、制作一覧、AIの活用、プロフィール、問い合わせの順（2026-12-04 に組み直し）。アプリ開発はKPassだけを大きく見せる（BrawlTech・ZeroShotは代表作ではないので制作一覧にだけ載せる。2026-12-04 ユーザー指示）。Webサイト運営は累計PVのグラフと、攻略Lab 16サイトのアイコンだけの格子（`assets/images/labs/`。ハブのテーマ `technophere-game-thema/image/<slug>/icon-224.webp` を写した224px、PC 8列・スマホ4列）。制作一覧（`#products`）に作ったサービスを全部1行ずつ載せ、アプリ・Webサイト・ツールで絞り込める。年表はプロフィールに開いたまま載せる。既存のセクションID（works・products・media・ai-team・story・tools・contact）を入口として使う。
- KPassの画面は App Store に載せている本物のスクリーンショット（iTunes lookup id 6754703817 の原寸〔URL 末尾を `1290x2796bb.png` にして取得〕から 600px と 900px 幅の WebP〔品質90〕に書き出した `works/kpass-store-*.webp`・`*-900.webp`）を使う。自作の枠や端末フレームへのはめ込みはしない（枠と画面が合わないと指摘されたため）。3枚を段違いに置くだけにする（下の列は 2026-12-04 にやめた）。紹介文は「公式システムと連携した課題の管理などができるキャンパスアプリ」、登録数には「学部生の約5人に1人」（慶應の学部生 約2.9万人に対する比）を添える。アイコンも公式の素材を使う。AIの活用の章は「AIを日常的にたくさん使っている」ことを見せる（AI社員という言い方はやめた）。大きなトークン数、使っているツール名、開発・運営・人によるレビューの3つの使い方を載せる。2026年12月の使用量画面は、30日間の追跡対象トークンの表示に参照している。
- テクログのカード画像は会社サイトの公式素材、慶應キャンパスガイドの写真はガイドの三田キャンパス紹介から使う。
- 攻略Labは公開中の各ゲームのサイトへ直接リンクし、開設日の古い順に並べる。同日の並びと公式アイコンは XServerSites の攻略Labカタログ・会社サイトの `image/lab-icons/` に合わせる。
- プロフィールは矢上キャンパスの IMG_4809 を全幅に敷き（`photo/profile-wide-{1200,2400,3200}.webp`、手元が入らない高さで切り出し）、左を暗くして見出しと大きめの紹介文を重ねる。その下に左に担当・技術、右に年表。共有画像は `.github/og-source.html` を1200×630で撮影して `assets/images/og-portfolio.png` に保存する。CSS・共有画像更新時は対応するURLの `?v=` も更新する。
- canonical、hreflang、`sitemap.xml` は日英の既存URLを使う。会社のXアカウントは Organization の sameAs に置く。
- JSON-LD は `scripts/jsonld.mjs` が作る（ProfilePage・Person・Organization・制作一覧の ItemList の @graph）。制作一覧（#products）・タイトル・style.css の `?v=` を変えたら `node scripts/jsonld.mjs` を実行する。古いままだと `build-en.mjs` が止まり、デプロイが失敗する。英語版は同じ関数で作る。`dateModified` は `?v=` の日付。
- Person の `@id` は `https://technophere.com/portfolio/#person`、勤務先は会社サイトの `https://technophere.com/#organization`。会社サイト（XServerSites の `sites/www` の functions.php）の Organization の founder も同じ `@id` を指している（2026-12-04）。
- 件数（サービス数・登録者数・PV）はタイトル・説明文・JSON-LD の文に書かない（ItemList の numberOfItems は一覧から自動で数える）。
- AI の学習用クローラーの拒否は technophere.com 全体の robots.txt（会社サイト）で決まる。検索エンジンと AI 検索（OAI-SearchBot・PerplexityBot・Claude-SearchBot など）は止めていない。llms.txt はドメイン直下（会社サイト）でしか意味がなく、置いていない。

## 配色と動き

2026-12-04 に「もっとおしゃれに、画面構成から組み直してよい」との依頼で作り直した。暗い地（`#0e1013`、Webサイト運営と問い合わせは `#0a0b0d`、プロフィールは `#07080a`）、文字 `#e9ebee`、補助 `#8e959e`、罫は白の10%。差し色は淡いコバルト `#9fb0ff` を、表紙の「作ったサービス」の数、KPassの登録数、累計PVの折れ線、AIの活用の数字にだけ使う。書体は IBM Plex（和文 Sans JP、欧文と大きい数字は Sans の細字、日付・小さい数字は Mono）。各章は12列の左5列に見出し、右側に説明を置く。

表紙は IMG_4868（入口に立つ全身）を全幅に敷き、左側を暗くして名前・紹介・サービス数を重ねる（`photo/hero-wide-{1200,1400,2400,3200}.webp`。元の IMG_4868〔4032px、切り出しなし〕から cwebp で書き出す〔1200 は品質78、1400 は70、2400・3200 は84〕。表紙は最初に読む画像なので、スマホは1400px〔約145KB〕か1200px〔約136KB〕が選ばれるよう sizes を `(max-width: 900px) 115vw, 100vw` にしている〔2400px の465KB だと遅い4Gで表示まで約7秒、210KB でも約5.5秒かかった。140KB 前後なら約2秒〕。スマホでは写真を上、文字を下に置く）。写真の帯（カルーセル）は 2026-12-04 にやめた。攻略Labも横スクロールにせず、アイコンの格子で並べる。ヘッダーは浮いた丸いバーで、顔写真は `photo/avatar-192.webp`〔`photo/avatar.png` を192pxの WebP にしたもの〕（元は `~/Desktop/Technophere/image/icon/profile-01.tiff`。HDR〔PQ〕の TIFF なので sips で sRGB に変換して PNG にした。同じフォルダに `profile-01.png` も置いてある）。問い合わせにも同じ顔写真を置く。KPass の画面は App Store のスクリーンショットをそのまま使う。写真の元は `~/Desktop/Technophere/image/original/`（矢上キャンパスの撮影）。会社サイトと同じく、手に持ったスマホは写さない。書き出しは位置情報などのメタデータを付けない WebP。読み込み時に名前がマスクから上がり、写真がゆっくり明るくなる。

スクロールに合わせた動き（2026-12-04 追加）は CSS の `animation-timeline` だけで付け、JS でスクロール位置を読まない。2026-12-04 に「動いているか分からない」で大きくし、「大きすぎ」で中くらいに戻した（見出し36px・一覧24px・KPassは36、80、124px・写真の寄り1.08〜1.1倍）。写真を寄せるときは、暗くする重ね（`::after`）とずれないよう、写真の枠（`.cover__photo`・`.story__photo`）に `overflow: clip` を付けて中で拡大する。スクロールで動かす要素の親に `overflow: hidden` を使わない（スクロールの基準がその親に変わり、`view()` が止まる。`.story__hero` で起きた）。はみ出しを切るときは `overflow: clip`。`animation-timeline` に対応しないブラウザ（Firefox・古い Safari）は、main.js が IntersectionObserver で `.is-in` を付けて同じ要素をふわっと出す。動かすのは不透明度・位置・拡大だけで、はねる・傾く動きは入れない。表紙は下へ進むと写真が少し寄り、文字（PCのみ）が薄くなる。各章の見出し・説明・一覧の行・攻略Labのアイコン・経歴の年は、画面に入るときに下からふわっと出る。KPass の3枚は速さを変えて上がる。プロフィールの写真は、画面にある間ずっとページより遅れて動く（1.08倍に寄せた写真を上下3%ずつ動かす視差。寄せる分だけ粗く見えるので、写真は元の IMG_4809 から 1200・2400・3200px を cwebp の品質84で書き出している。切り出しは元写真の左上から x0・y295・4113×2315）。表紙の写真も下へ進むと少し寄りながら下へ沈む。対応しないブラウザと「視差効果を減らす」の設定では動かさない。

## PV

`.github/pv-current.json` は2023-08-01からの GA4 `screenPageViews` のスナップショット。攻略Lab 11サイト、公式ハブ、テクログ、App Galleryの計14プロパティを集計する。公開中の攻略Labの件数は掲載一覧の件数。累計PVの公開表示は100万単位で切り下げ、末尾に「+」を付ける。集計データとグラフには実数を使う。

更新時は Mac 上で `scripts/publish-pv.sh` を手動実行する。日本時間の毎月5日以降に前月末までの全期間を取得し、`index.html` の `data-pv` フィールドとスナップショットを更新する。英語版も同じ値をビルド時に引き継ぐ。GA4の取得に成功しビルドが通ったときに一時チェックアウトから main に push する。同じ集計期間を再実行すると終了する。

読み取り専用鍵は既定で `~/.config/gcloud/service-accounts/technophere-analytics-ga4.json`。別の鍵を使う場合は `GOOGLE_APPLICATION_CREDENTIALS` を設定する。取得の確認だけを行う場合は `node scripts/update-pv.mjs --dry-run`。表示更新の回帰テストは `node --test scripts/pv-markup.test.mjs`。

## 表紙のサービス数

表紙の「作ったサービス」と内訳は、制作一覧（`#products .index`）の行の `data-kind`（app・site・tool）を数えた数を書く（2026-12-04 時点で 31＝アプリ 6・Webサイト 18・ツール 7）。行を足したり消したりしたら表紙の `data-count` も直す。ずれていると `scripts/build-en.mjs` が止まり、公開されない。絞り込みボタンの数は JS が数える。


累計PVは「2,000万 PV」と万の単位で丸めて出し、下に「2023年8月の設立から3年4か月で到達」と期間を添える（期間も pv-markup.mjs が自動で数える）（`scripts/pv-markup.mjs`。英語版は build-en.mjs が 20M+ に直す）。桁の多い数字は伝わりにくいと言われたため。制作・運営の一覧はPCで2列にして縦の長さを抑え、見出しの横に一言の説明を置く。

プロフィールは、全幅の写真の中に見出しと紹介文を置き（重ねるための負の余白は使わない。文字が写真の下に隠れたため）、その下に「現在・活動・主に使う技術」の3列、続けて年ごとにまとめた経歴を、上の3列と揃えた3段組（年の塊を縦に流す。タブレット2段、スマホ1段）で置く。お問い合わせは角丸の面に、左に顔写真と見出し、右に説明とボタンを横に並べる（2026-12-04）。

表示を補う注釈（「種類で絞り込めます」など、見れば分かる操作の説明）は書かない。読み進めた位置のバーは付けない（2026-12-04 ユーザー指示）。
各章の説明文は見出しのすぐ下に置く（2026-12-04）。
