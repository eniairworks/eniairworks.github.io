// ============================================================
// Eniair Works サイトの内容データ
// サイトの中身を変えたいときは、基本このファイルだけ編集すればOKです。
// HTMLやCSSを触らなくても、項目の追加・編集・削除ができます。
// 詳しい編集方法は README.md を見てください。
// ============================================================

const SITE = {
  // サイト名とキャッチコピー
  name: "Eniair Works",
  tagline: "美しいのに軽い",
  intro: [
    "Eniair Works は、OS・アプリ・MOD・動画制作など、作るもの全般の看板名です。",
    "名前の由来は ENIAC + air。軽いこと、空のように澄んでいることを大切にしています。",
  ],

  // ブランド構成
  // projects は各ブランドに属するプロジェクトの一覧です。
  // 項目を増やしたいときは { name: "...", description: "...", link: "..." } を1行足してください。
  // link は省略できます（省略するとリンクなしで表示されます）。
  brands: [
    {
      name: "Eniair",
      description: "軽さが憲法の無印Eniair。低スペックでも美しく、ストレスなく動くことを目指します。",
      projects: [
        {
          name: "EniairOS",
          description: "Debianを土台にした自作OS。「美しいのに軽い」が思想で、白と透明感のある自作シェルを持ちます。32ビット版・Web版もあります。",
          link: "",
        },
        {
          name: "EniairC",
          description: "EniairOSの自作部分を書くための自作プログラミング言語。規則は少なく、例外なし。Cへ変換して実行します。",
          link: "",
        },
        {
          name: "llm-jp-mini",
          description: "軽量な日本語LLM。自然な話し言葉を中心に学習する、小さくて効率のよい言語モデルを目指しています。",
          link: "",
        },
        {
          name: "Eniair WebUEFI",
          description: "ISOやディスクイメージを投げたら、ブラウザの中で起動できるシステム。EniairOS 32ビット版もブラウザで起動できます。",
          link: "https://eniairworks.github.io/eniair-webuefi/",
        },
      ],
    },
    {
      name: "Eniair Forge",
      description: "重くていいから妥協しない、もう一つのEniair。",
      projects: [
        // まだ空です。プロジェクトができたらここに追加してください。
      ],
      emptyMessage: "まだ何もありません。これからです。",
    },
    {
      name: "SONIC AIRLINES",
      description: "空と飛行機まわりの活動の看板。",
      projects: [],
      children: [
        {
          name: "SONIC DYNAMICS",
          description: "SONIC AIRLINES の下にある、車まわりの部門。",
          projects: [
            {
              name: "FINIS",
              description: "SONIC DYNAMICS の電気自動車。Assetto Corsa のMODとして開発中です。",
              link: "",
            },
          ],
        },
      ],
    },
  ],

  // Aboutページの本文（段落ごとに1要素）
  about: [
    "Eniair Works は、個人の制作活動の看板です。",
    "中心にあるのは EniairOS と、そのまわりで育っている言語・モデル・ツールたち。どれも「軽いこと」を出発点にしています。",
    "このサイトはまだひな形です。内容はこれから少しずつ増えていきます。",
  ],

  // フッター
  footer: "© Eniair Works",
};
