# Eniair Works 公式サイト

静的サイト（素のHTML/CSS/JS、ビルド不要）です。GitHub Pagesで公開しています。

- 公開URL: https://eniairworks.github.io/
- リポジトリ: https://github.com/eniairworks/eniairworks.github.io

## 編集方法

### 内容を変えたいとき（プロジェクト追加・文章修正など）

**`data.js` だけ**を編集してください。HTMLを触る必要はありません。

- サイト名・キャッチコピー・紹介文: `name` / `tagline` / `intro`
- プロジェクトの追加: 追加したいブランドの `projects: [ ... ]` の中に
  `{ name: "名前", description: "説明", link: "https://..." }` を1行足す
  （`link` は省略可。省略するとリンクなしで表示されます）
- ブランドの追加: `brands: [ ... ]` にブランドの塊を足す
- Aboutページの文章: `about` の配列（段落ごとに1要素）

注意: 各項目の末尾のカンマ `,` を消さないでください。消すとページが真っ白になります。

### 見た目を変えたいとき

`style.css` を編集してください。色はファイル冒頭の変数（`--bg`、`--text`、`--accent` など）を変えるだけで全体に反映されます。

### ページを増やしたいとき

`about.html` をコピーして新しいHTMLを作り、`render.js` の `pages` 配列に
`["新しいファイル名.html", "表示名"]` を足すとナビゲーションにも出ます。

## 公開への反映方法

GitHubのリポジトリ `eniairworks/eniairworks.github.io` の `main` ブランチに
変更をpushすると、GitHub Pagesが自動で再公開します（反映まで数分かかることがあります）。

- ブラウザで編集する場合: リポジトリのファイルを開いて鉛筆アイコンから編集 → Commit
- ローカルで編集する場合: cloneして編集 → `git add` / `git commit` / `git push`

## ファイル構成

| ファイル | 役割 |
|---|---|
| `data.js` | サイトの内容データ（編集は基本ここ） |
| `index.html` | トップページ |
| `projects.html` | プロジェクト一覧ページ |
| `about.html` | Aboutページ |
| `style.css` | 共通スタイル |
| `render.js` | data.jsの内容を描画するスクリプト（通常編集不要） |

## ローカルで確認する方法

`index.html` をブラウザで開くだけで表示できます。
