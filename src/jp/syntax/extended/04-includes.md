---
layout: docs
title: "2.4 モジュラー文書分割とインライン結合（![タイトル](./file.md)）"
section: 拡張 Markdown2 記法
version: MarkSketch v1.1.1
---

# 2.4 モジュラー文書分割とインライン結合（`![タイトル](./file.md)`）

長大な講義資料、技術仕様書、書籍原稿を複数の `.md` ファイルに分割管理しながら、**マスター文書の中で1つの完成ドキュメントのように展開して閲覧・出力できる** MarkSketch 独自の拡張記法です。

> **プラットフォーム対応状況**：
> - **macOS**：完全対応（インラインレンダリング・ブロック分離 `⌥⌘E`・`##` 自動分割・インラインカードコントロール・単一 `.md` 結合エクスポート `⇧⌘M`）
> - **iPad・iPhone**：MarkSketch 共通エンジンによるインライン結合レンダリング・統合目次・循環参照セーフガード対応
> - **Windows**：`![タイトル](./sub.md)` のインライン結合レンダリングおよび単体 HTML / GitHub / DOCX エクスポート時の自動マージ対応
> - **Android**：現在非対応 *(今後のアップデートで順次対応予定)*

<section class="ms-doc-section" markdown="1">
## 1. 基本記法

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/strength_01_local_tabs.jpg' | relative_url }}" alt="1. 基本記法" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

単独行に画像挿入記法（`![...]`）と同じ形式で `.md` / `.markdown` / `.mkd` ファイルパスを記述すると、MarkSketch が対象ファイルの本文をその位置へ **インライン展開してレンダリング** します。

```markdown
# MarkSketch 完全マスター講義案

![第1章 はじめに](./chapters/01_intro.md)

![第2章 コア記法](./chapters/02_syntax.md)

![第3章 実践プロジェクト](./chapters/03_project.md)
```

- 通常画像（`![図](./img/a.png)`）とは競合せず、拡張子が Markdown（`.md`、`.markdown`、`.mkd`）のときだけ文書インクルードとして動作します。

</div>
</section>

<section class="ms-doc-section" markdown="1">
## 2. 文書分割・結合の実践ワークフロー

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/man_explorer_drag.jpg' | relative_url }}" alt="2. 文書分割・結合の実践ワークフロー" loading="lazy">
</figure>

<article class="ms-doc-article" markdown="1">
### 1. 選択ブロックを別ファイルへ分離（`⌥⌘E`）

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/thumb_rich_copy_paste.jpg' | relative_url }}" alt="1. 選択ブロックを別ファイルへ分離（⌥⌘E）" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

1. Code または Preview で別ファイルへ切り出したい行・ブロックをドラッグ選択します。
2. 右クリック → **「選択ブロックを別の Markdown ファイルに分離して結合...」**（またはショートカット **`⌥⌘E`**）を実行します。
3. 指定した場所へ新規 `.md` ファイルが生成され、元の位置は `![タイトル](./newfile.md)` の1行参照へ自動置換されます。

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### 2. 子文書のインライン挿入

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/man_explorer_drag.jpg' | relative_url }}" alt="2. 子文書のインライン挿入" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- 書式ツールバーの **文書分割／結合メニュー** から既存 `.md` ファイルを選択するか、
- 左ファイルエクスプローラーで `.md` ファイルを **右クリック → 「現在の文書へリンクで結合」** をクリックすると、相対パス参照が即座に挿入されます。

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### 3. 見出し（`##`）単位での自動分割

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/thumb_syntax_headings_format.jpg' | relative_url }}" alt="3. 見出し（##）単位での自動分割" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- メニュー **書式 → 文書分割および結合 → 見出し（##）基準で複数ファイルへ自動分割...** を選択すると、現在文書の `##` セクションごとに子ファイル（`01_見出し.md`、`02_見出し.md`、...）を一括生成し、マスター文書へインライン参照リストを自動構築します。

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### 4. Preview インラインカードコントロール

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/strength_02_live_preview.jpg' | relative_url }}" alt="4. Preview インラインカードコントロール" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

Preview に展開された子文書上部のコントロールバーから、以下の操作をワンクリック実行できます。

- **折りたたみ／展開**：長い子文書の内容を一時的にたたんで見通しを良くします。
- **開く**：対象の子 `.md` ファイルを直接開いて編集します。
- **本文へ統合**：その参照だけを実際の Markdown 本文へインライン統合します。
- **新規ファイル作成**：まだディスク上に存在しないパスを記述した際、ワンクリックで新規 `.md` ファイルを生成します。

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### 5. 一括結合＆単一ファイルエクスポート

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/thumb_pptx_docx_export.jpg' | relative_url }}" alt="5. 一括結合＆単一ファイルエクスポート" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- 元のマスター文書自体を1つに統合する：**書式 → 文書分割および結合 → すべての子文書を本文へ結合**
- 元の分割構造を保ったまま結合済み単一 `.md` を別ファイルで出力する：**ファイル → エクスポート → 結合された単一 Markdown としてエクスポート（`⇧⌘M`）** *(詳しくは [5.1 7種のドキュメントエクスポート]({{ '/jp/start/export/01-export-formats.html' | relative_url }}) をご覧ください)*

</div>
</div>
</article>
</section>

<section class="ms-doc-section" markdown="1">
## 3. 自動セーフガード

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/thumb_autosave_lock.jpg' | relative_url }}" alt="3. 自動セーフガード" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

- **循環参照ブロック**：`A.md → B.md → A.md` のような循環インクルードを自動検知して安全に停止します。
- **最大ネスト深度制限**：最大5階層までのネストに制限し、無限再帰を防止します。
- **子 YAML Frontmatter の自動非表示**：子ファイル冒頭の `--- ... ---` メタデータは本文の流れを妨げないよう自動で非表示にします。
- **子文書の画像パス自動補正**：サブフォルダ内の子文書が参照する `./img/...` 画像も、親マスター文書からリンク切れなく正しく表示されます。
- **統合目次ツリー反映**：結合された子文書内の見出し（`#` 〜 `######`）も左の目次ツリー（`⌃⌘2`）へ統合表示されます。

---

[← 前へ：2.3 コールアウト強調ボックス]({{ '/jp/syntax/extended/03-callouts.html' | relative_url }}) | [拡張記法の概要]({{ '/jp/syntax/extended/index.html' | relative_url }}) | [次へ：2.5 蛍光ペン・オフライン数式・Frontmatter・GitHub 互換変換 →]({{ '/jp/syntax/extended/05-highlight-math-yaml.html' | relative_url }})

</div>
</section>
