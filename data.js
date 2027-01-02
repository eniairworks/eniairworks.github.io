// Eniair Works サイトの内容データ。
const SITE = {
  name: "Eniair Works",
  tagline: "美しいのに軽い",
  intro: [
    "中心はEniairOS。その自作部分を書く言語EniairCと、小さな日本語モデルEniairLMを作っています。",
  ],
  // 最近の更新（最大4件、新しい順）
  updates: [
    { date: "2027-01-03", text: "EniairOS dev64（amd64・arm64）。起動ロゴを黒背景の白ロゴにし、ロゴの下に細い進捗バーを出した。既存環境にも更新で届く" },
    { date: "2027-01-03", text: "EniairC nightly20270103。境界の手書きCを226行削減し、残りは6,521行" },
    { date: "2027-01-02", text: "EniairOS dev63（amd64・arm64）。Alt+Tabでウィンドウ一覧を表示し、最小化中のウィンドウも選べるようにした。Alt+`では同じアプリだけを回れる" },
    { date: "2027-01-02", text: "EniairC nightly20270102。境界の手書きCを379行削減し、残りは6,747行" },
  ],
  links: [
    { label: "サイトのソース (GitHub)", href: "https://github.com/eniairworks/eniairworks.github.io" },
  ],
  // link / status / meta / featured は省略可。featuredは先に見つかった3件だけトップに出ます。
  brands: [
    {
      name: "Eniair",
      description: "軽さが憲法の無印Eniair。",
      projects: [
        {
          name: "EniairOS",
          description: "Debianを土台にした自作OS。シェルも自作し、白と透明感のある見た目にしています。裏で勝手に重い処理はせず、AIは入れない方針です。",
          status: "開発中",
          meta: "amd64・arm64 / シェル約33MB",
          featured: true,
        },
        {
          name: "EniairC",
          description: "EniairOSの自作部分を書くための言語。Cへ変換して実行し、シェルのmain.cを少しずつ移しています。",
          status: "開発中",
          meta: "main.c全関数・宣言類を移行済み、境界の手書きC残り6,521行（2027-01-03時点） / 公開ページなし",
          featured: true,
        },
        {
          name: "EniairLM",
          description: "話し言葉中心の小さな日本語LLM。1エポック学習したプロトタイプがあります。",
          status: "保留中",
          meta: "2026-12-13 1エポック完走 / 公開ページなし",
          featured: true,
        },
      ],
    },
  ],
  about: [
    "名前はENIACとairを合わせたもので、軽さと空を指します。掲載しているのはEniairOS、EniairC、EniairLMの3件です。",
    "無印Eniairは軽さを優先します。裏で勝手に重い処理はしません。",
    "このサイトは素のHTML/CSS/JSで、ビルドも外部ライブラリもありません。文章と一覧はdata.jsに集めてあります。1ページ16KB以下で、画像もWebフォントも読み込んでいません。",
  ],
  footer: "© Eniair Works",
};
