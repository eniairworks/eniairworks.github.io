// Eniair Works サイトの内容データ。編集方法は README.md を見てください。
const SITE = {
  name: "Eniair Works",
  tagline: "美しいのに軽い",
  intro: [
    "中心はEniairOS。ブラウザで起動できるEniair WebUEFIのほか、言語・小さな日本語モデル・車のMODを作っています。",
  ],
  // 最近の更新（最大4件、新しい順）
  updates: [
    { date: "2026-12-29", text: "EniairOS dev57（amd64・arm64）。検索行の右クリックからデスクトップに追加できるようにした" },
    { date: "2026-12-29", text: "EniairC nightly20261229。境界の手書きCを190行削減" },
    { date: "2026-12-28", text: "EniairOS dev56（amd64・arm64）。メニューにクイック設定を追加" },
    { date: "2026-12-28", text: "EniairC nightly20261228。境界の手書きCを169行削減" },
  ],
  links: [
    { label: "サイトのソース (GitHub)", href: "https://github.com/eniairworks/eniairworks.github.io" },
    { label: "Eniair WebUEFI", href: "https://eniairworks.github.io/eniair-webuefi/" },
  ],
  // link / status / meta / featured は省略可。featuredは先に見つかった3件だけトップに出ます。
  brands: [
    {
      name: "Eniair",
      description: "軽さが憲法の無印Eniair。",
      projects: [
        {
          name: "EniairOS",
          description: "Debianを土台にした自作OS。シェルも自作し、白と透明感のある見た目にしています。裏で勝手に重い処理はせず、AIは入れない方針です。ブラウザ版はEniair WebUEFIから起動できます。",
          status: "開発中",
          meta: "amd64・arm64 / シェル約33MB",
          featured: true,
        },
        {
          name: "EniairC",
          description: "EniairOSの自作部分を書くための言語。Cへ変換して実行し、シェルのmain.cを少しずつ移しています。",
          status: "開発中",
          meta: "main.c全関数・宣言類を移行済み、境界の手書きC残り7,681行（2026-12-29時点） / 公開ページなし",
        },
        {
          name: "llm-jp-mini",
          description: "話し言葉中心の小さな日本語LLM。1エポック学習したプロトタイプがあります。",
          status: "保留中",
          meta: "2026-12-13 1エポック完走 / 公開ページなし",
        },
        {
          name: "Eniair WebUEFI",
          description: "32ビットのISOやディスクイメージをブラウザで起動できます。EniairOSの32ビット版もここから。amd64のイメージは起動しません。",
          link: "https://eniairworks.github.io/eniair-webuefi/",
          status: "公開中",
          featured: true,
        },
      ],
    },
    {
      name: "Eniair Forge",
      projects: [],
      emptyMessage: "まだ空です。重くていいから妥協しない側の置き場です。",
    },
    {
      name: "SONIC AIRLINES",
      description: "車部門SONIC DYNAMICSの親。",
      projects: [],
      children: [
        {
          name: "SONIC DYNAMICS",
          description: "車まわりを扱う部門です。",
          projects: [
            {
              name: "FINIS",
              description: "Assetto Corsa向けの電気自動車MOD。実機で走行まで到達しましたが、開始時に滑らかにずり落ちる問題が残っています。",
              status: "開発中",
              meta: "公開ページなし",
              featured: true,
            },
          ],
        },
      ],
    },
  ],
  about: [
    "名前はENIACとairを合わせたもので、軽さと空を指します。OSと言語、モデル、車のMODまで、作るものは少しずつ広がっています。",
    "名前を分けているのは、作るものごとに守る条件が違うからです。無印Eniairは軽さを優先し、Eniair Forgeは重くなっても妥協しません。SONIC AIRLINESは空と車の活動を分けるための名前です。",
    "このサイトは素のHTML/CSS/JSで、ビルドも外部ライブラリもありません。文章と一覧はdata.jsに集めてあります。1ページ16KB以下で、画像もWebフォントも読み込んでいません。",
  ],
  footer: "© Eniair Works",
};
