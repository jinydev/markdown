---
layout: docs
title: "3.3 集中ツール・コード折りたたみ・4種エディトリアルテーマ"
section: 文書編集と書式
version: MarkSketch v1.1.1
---

# 3.3 集中ツール・コード折りたたみ・4種エディトリアルテーマ

長文の技術仕様書や講義資料を何時間も執筆していると、画面の情報量や目の疲労が集中力を奪います。MarkSketch には執筆へ没頭できる **集中モード**、長文の構造を整理する **コード折りたたみ**、そして長時間読んでも疲れにくい **4種のエディトリアルテーマ** が標準搭載されています。

---

{% include manual_figure.html lang="jp" key="workbench" %}

<section class="ms-doc-section" markdown="1">
## 1. 執筆への没頭ツール（Focus & Typewriter）

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/man_editing_focus.jpg' | relative_url }}" alt="1. 執筆への没頭ツール（Focus & Typewriter）" loading="lazy">
</figure>

<article class="ms-doc-article" markdown="1">
### 1. フォーカスモード（`⌥⌘F` / `Ctrl+Alt+F`）

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/man_editing_focus.jpg' | relative_url }}" alt="1. フォーカスモード（⌥⌘F / Ctrl+Alt+F）" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- 現在カーソルがある **段落（またはブロック）だけを鮮明にハイライト**し、前後の段落を柔らかく薄く表示します。
- 下書きを一気に書き上げたいときや、一文ごとの推敲に集中したいときに効果的です。

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### 2. タイプライターモード（`⇧⌘T` / `Ctrl+Shift+T`）

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/thumb_kbd_scroll.jpg' | relative_url }}" alt="2. タイプライターモード（⇧⌘T / Ctrl+Shift+T）" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- 文末まで書き進めても視線がモニター最下部へ下がらないよう、**現在編集中の行を常に画面の縦中央に固定**します。
- 長文執筆時の首や目の負担を大きく軽減します。

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### 3. サイドバーの瞬時非表示（`⌥⌘S`）

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/strength_01_local_tabs.jpg' | relative_url }}" alt="3. サイドバーの瞬時非表示（⌥⌘S）" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- 左側のエクスプローラー・目次・Git パネルをショートカット1回で隠し、画面全体を原稿用紙のように広く使えます。

</div>
</div>
</article>
</section>

<section class="ms-doc-section" markdown="1">
## 2. 行番号ガター＆セクション折りたたみ（`⌥⌘L`）

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/course_03_developer.jpg' | relative_url }}" alt="2. 行番号ガター＆セクション折りたたみ（⌥⌘L）" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

文書が 1,000 行を超える長文になるほど、全体構成を俯瞰しにくくなります。

</div>

<article class="ms-doc-article" markdown="1">
### 行番号の表示（`⌥⌘L`）

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/course_03_developer.jpg' | relative_url }}" alt="行番号の表示（⌥⌘L）" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- Code モードおよび Preview モードの左余白にソース行番号を表示し、チームレビューや修正箇所の共有時に正確な行を指定できます。

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### 見出し・コードブロック・Frontmatter の折りたたみ／展開（Folding・macOS）

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/feature_preview_split.jpg' | relative_url }}" alt="見出し・コードブロック・Frontmatter の折りたたみ／展開（Folding・macOS）" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- Code モード左ガターの **`▾` / `▸` 矢印** をクリックすると、以下の区間をすっきりと折りたたんだり展開したりできます。
  - **見出しセクション（`#` 〜 `######`）**：見出し配下の本文全体を1行にたたみ、目次のように俯瞰できます。
  - **フェンスコードブロック（```` ``` ````）および Mermaid ブロック**：長いサンプルコードをたたんで本文の流れだけを素早く確認できます。
  - **YAML Frontmatter（`---`）**：文書冒頭のメタデータをたたみ、本文からすっきりと作業できます。

</div>
</div>
</article>
</section>

<section class="ms-doc-section" markdown="1">
## 3. 4種のエディトリアルテーマ（全プラットフォーム永久無料）

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/thumb_themes_four.jpg' | relative_url }}" alt="3. 4種のエディトリアルテーマ（全プラットフォーム永久無料）" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

Paper Light・GitHub Clean・Warm Sepia・Midnight Dark の4種エディトリアルテーマは、すべてのプラットフォームで永久無料です。

下部ステータスバーのテーマ切替または `⌘,` の環境設定からいつでも変更でき、無料体験やサブスクリプションの終了後も4種すべて永久無料でご利用いただけます。

</div>

<article class="ms-doc-article" markdown="1">
### 1. `Paper Light`（標準）

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/thumb_themes_four.jpg' | relative_url }}" alt="1. Paper Light（標準）" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- 眩しさを抑えた上質紙のような明るいエディトリアルテーマで、日中の執筆や講義プロジェクター投影に最もバランスが優れています。

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### 2. `Midnight Dark`

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/man_editing_focus.jpg' | relative_url }}" alt="2. Midnight Dark" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- 夜間執筆や開発環境になじむ深いネイティブダークテーマで、コードブロックのシンタックスハイライトやネオン系板書カラーが際立ちます。

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### 3. `Warm Sepia`

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/manual_02_editing.jpg' | relative_url }}" alt="3. Warm Sepia" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- 温かみのある生成り紙トーンでブルーライト刺激を和らげ、長時間の読書や推敲に最適です。

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### 4. `GitHub Clean`

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/strength_02_live_preview.jpg' | relative_url }}" alt="4. GitHub Clean" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- GitHub README や技術 Wiki の標準タイポグラフィと余白に準拠しており、リポジトリ公開時の見た目をそのまま確認しながら執筆できます。

[← 前へ：3.2 保存・自動保存・編集ロック・再読み込み]({{ '/jp/start/editing/02-save-lock-reload.html' | relative_url }}) | [マニュアルトップ]({{ '/jp/start/index.html' | relative_url }}) | [次へ：3.4 書式付きコピー・スマート貼り付け・文書リンク →]({{ '/jp/start/editing/04-rich-copy-links.html' | relative_url }})

</div>
</div>
</article>
</section>
