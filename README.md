# Eniair Works 公式サイト

静的サイト（素のHTML/CSS/JS、ビルド不要）です。GitHub Pagesで公開しています。

- 公開URL: https://eniairworks.github.io/
- リポジトリ: https://github.com/eniairworks/eniairworks.github.io

容量の目安: 1ページ（HTML＋data.js＋render.js＋style.css＋favicon.svg）15,500バイト以下、公開コード合計（HTML×3＋data.js＋render.js＋style.css＋favicon.svg）18,500バイト以下。README.mdは公開コードに含みません。画像や外部フォントを足すときは、この範囲に収まるか先に確認してください。

## 編集方法

掲載プロジェクトはEniairOS、EniairC、llm-jp-miniの3件だけです（2026-12-29決定）。それ以外は載せないでください。

### 内容を変えたいとき（プロジェクト追加・文章修正など）

基本は **`data.js`** を編集してください（見出しやナビなどHTML側にも一部あります）。
トップの見出しとキャッチコピーだけは、JavaScriptが無効なときのために
`index.html` にも同じ文言を置いてあります（`name` / `tagline` を変えたらそちらも合わせてください）。

静的複写があるため、次を変えたときはHTML側も合わせて更新してください。

- サイト名（`name`）: 3つのHTMLのヘッダーにある `class="site-name"` の表示名（あわせて各HTMLの `<title>` も確認）
- プロジェクトの件数: `projects.html` の meta description と見出し下の「全部で3件」の2か所（プロジェクトを追加・削除したら数え直す）
- フッターのリンク（`links`）: 3つのHTMLの `<footer>` 内に同じリンクを置いてあります（JavaScript無効時用）

- サイト名・キャッチコピー・紹介文: `name` / `tagline` / `intro`
- プロジェクトの追加: 追加したいブランドの `projects: [ ... ]` の中に1件足す

  ```js
  {
    name: "名前",
    description: "説明",
    link: "https://...",   // 省略可。省略・空文字でリンクなし
    status: "開発中",       // 省略可。開発中／公開中／保留中など
    meta: "v1.0 / 2026-12-19", // 省略可。日付やバージョンなど短い事実
    featured: true,        // 省略可。トップ掲載は先に見つかった3件だけ。4件目以降は無言で出ないので、差し替えるときは古い方の featured を消す
  },
  ```

- 最近の更新: `updates` に `{ date: "2026-12-19", text: "一行" }` を足す（最大4件、新しい順。古いものは消す）
- フッター等のリンク: `links` の `{ label: "表示名", href: "https://..." }`
- ブランドの追加: `brands: [ ... ]` にブランドの塊を足す。プロジェクトが空のブランドは `emptyMessage` が表示されます
- Aboutページの文章: `about` の配列（段落ごとに1要素）

`status` / `meta` / `featured` / `updates` / `links` はどれも省略できます。消してもページは壊れません。

注意: 各項目の末尾のカンマ `,` を消さないでください。消すとページが真っ白になります。
数値や状態を書くときは、日付を添えてください（古くなっても嘘にならないため）。

### 見た目を変えたいとき

`style.css` を編集してください。色はファイル冒頭の変数を変えるだけで全体に反映されます。

### ページを増やしたいとき

`about.html` をコピーして新しいHTMLを作り、`render.js` の `renderHeader` 内の
ナビ配列に `["新しいファイル名.html", "表示名"]` を足してください。あわせて各HTMLの
静的ナビ（`<header>` 内の3リンク）にも同じリンクを足すと、JavaScript無効時も移動できます。

## 公開への反映方法

GitHubのリポジトリ `eniairworks/eniairworks.github.io` の `main` ブランチに
変更をpushすると、GitHub Pagesが自動で再公開します（反映まで数分かかることがあります）。

- ブラウザで編集する場合: リポジトリのファイルを開いて鉛筆アイコンから編集 → Commit
- ローカルで編集する場合: cloneして編集 → `git add` / `git commit` / `git push`

## ファイル構成

| ファイル | 役割 |
|---|---|
| `data.js` | サイトの内容データ（編集は基本ここ） |
| `index.html` | トップページ（主役3件と最近の更新） |
| `projects.html` | プロジェクト一覧ページ（全部） |
| `about.html` | Aboutページ |
| `style.css` | 共通スタイル |
| `render.js` | data.jsの内容を描画するスクリプト（通常編集不要） |
| `favicon.svg` | タブ用アイコン（HTML3件から `rel="icon"` で参照） |

## ローカルで確認する方法

`index.html` をブラウザで開くだけで表示できます。

## 検索エンジン向け（2026-12-29追加）

- `robots.txt` と `sitemap.xml` を置いています。ページを増やしたら sitemap.xml にも1行足してください。
- 各HTMLの `<head>` に canonical / OGP、トップには構造化データ（JSON-LD）があります。
- JavaScript無効時・検索エンジン向けに、紹介文とプロジェクト名をHTML側にも静的に置いてあります（JS有効時はdata.jsの内容で置き換わります）。プロジェクト名を変えたらHTML側の静的複写も合わせてください。
- Search Console所有権確認ファイル `googleaa8ae6df6522d68a.html` はルートに設置済みです。消さないでください。容量の目安の計算からは除外します。
