---
layout: docs
title: "3.4 書式付きコピー・スマート貼り付け・相対／クラウド文書リンク"
section: 文書編集と書式
version: MarkSketch v1.1.1
---

# 3.4 書式付きコピー・スマート貼り付け・相対／クラウド文書リンク

MarkSketch で執筆した文書をメール・チャット・Word・Notion へ展開したり、Web 記事を Markdown として取り込んだり、多数のローカル／クラウド `.md` 文書を Wiki のように相互リンクして探索したりするための必須機能です。

---

{% include manual_figure.html lang="jp" key="split_sync" %}

<section class="ms-doc-section" markdown="1">
## 1. 書式付きコピー（`⌥⌘C`・Rich Copy）

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/thumb_rich_copy_paste.jpg' | relative_url }}" alt="1. 書式付きコピー（⌥⌘C・Rich Copy）" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

Markdown の記号原文（`#`、`**`、`|---|---|`）ではなく、**レンダリング済みの書式（HTML ＋ RTF ＋ プレーンテキスト）** をクリップボードへまとめてコピーします。

</div>

<article class="ms-doc-article" markdown="1">
### そのまま貼り付けられる主なアプリ

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/thumb_rich_copy_paste.jpg' | relative_url }}" alt="そのまま貼り付けられる主なアプリ" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **Apple メモ・Apple Mail・Gmail**：見出し階層、太字、リスト、表、引用、コード背景、**オフライン MathML 数式（`v1.0.4`）** まで美しく貼り付きます。
- **Notion・Google ドキュメント・Microsoft Word・Pages**：Markdown の表や装飾ブロックが各アプリのネイティブ表・書式へ自然に変換されます。
- **選択範囲または文書全体**：テキストの一部をドラッグ選択して `⌥⌘C` を押せば選択部分のみ、未選択のまま押せば文書全体が書式付きコピーされます。

</div>
</div>
</article>
</section>

<section class="ms-doc-section" markdown="1">
## 2. スマート貼り付け（`⇧⌥⌘V`・Smart Paste as Markdown）

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/manual_02_editing.jpg' | relative_url }}" alt="2. スマート貼り付け（⇧⌥⌘V・Smart Paste as Markdown）" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

Web ページや Notion・Word からコピーした内容を ⇧⌥⌘V でスマート貼り付けすると、クリーンな GFM Markdown へ自動整形されます。

外部からコピーしたクリップボード内容の種類を MarkSketch が自動判別し、最もクリーンな Markdown へ変換して貼り付けます。

</div>

<article class="ms-doc-article" markdown="1">
### 1. Web ページ・Notion・Word HTML → 標準 GFM Markdown へ自動変換

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/manual_03_syntax.jpg' | relative_url }}" alt="1. Web ページ・Notion・Word HTML → 標準 GFM Markdown へ自動変換" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- ブラウザ記事や Notion ページをコピーして `⇧⌥⌘V` で貼り付けると、見出し（`#`）、強調（`**`）、リンク、リスト、表、コードブロックが余分なタグのない標準 Markdown へ自動整形されます。

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### 2. テキスト選択 ＋ URL 貼り付け → 即座に `[テキスト](URL)` リンク化

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/strength_02_live_preview.jpg' | relative_url }}" alt="2. テキスト選択 ＋ URL 貼り付け → 即座に [テキスト](URL) リンク化" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- クリップボードに `https://mark.jiny.app` のような URL が入っている状態で、文書内の「公式サイト」という語句を選択して `⇧⌥⌘V` を押します。
- 元の文字を上書きせず、即座に **`[公式サイト](https://mark.jiny.app)`** の Markdown リンクに変換します。

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### 3. 画像 URL・クリップボード画像 → 自動フィギュア挿入

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/thumb_ai_image_svg.jpg' | relative_url }}" alt="3. 画像 URL・クリップボード画像 → 自動フィギュア挿入" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- クリップボードにスクリーンショットや画像がある場合は、`./img/` フォルダへ自動保存し、配置・サイズ属性付きの画像記法でスマートに挿入します。

</div>
</div>
</article>
</section>

<section class="ms-doc-section" markdown="1">
## 3. 相対／下位フォルダ `.md` リンクのタブ遷移＆クラウド権限自動復旧（`v1.0.4`）

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/man_cloud_sync.jpg' | relative_url }}" alt="3. 相対／下位フォルダ .md リンクのタブ遷移＆クラウド権限自動復旧（v1.0.4）" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

文書同士を Wiki のようにリンクでつなぎ、クリックやタップ1回で自在に行き来できます。

</div>

<article class="ms-doc-article" markdown="1">
### 対応する3種類のリンク

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/man_tab_reorder.jpg' | relative_url }}" alt="対応する3種類のリンク" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **外部 Web URL（`https://...`）**：OS の既定ブラウザでページを開きます。
- **文書内の目次アンカー（`#セクション名`）**：現在文書内の該当 `H1〜H6` 見出し位置へ滑らかにスクロールします。
- **相対／下位フォルダ Markdown リンク（`./chapter2.md`、`./sub/01_design.md#algorithm`）**：
  - **読み取り専用モード**：通常のクリック（デスクトップ）またはタップ（モバイル）だけで、リンク先の `.md` 文書を **MarkSketch の新規タブ** で即座に開きます。
  - **編集モード**：デスクトップでは **`⌘ + クリック`**（macOS）／**`Ctrl + クリック`**（Windows）により、カーソル編集を妨げずに新規タブで開けます。

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### クラウド権限の自動復旧＆多言語エンコーディング対応（`v1.0.4`）

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/man_cloud_sync.jpg' | relative_url }}" alt="クラウド権限の自動復旧＆多言語エンコーディング対応（v1.0.4）" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

外部フォルダやクラウドドライブ上の目次文書から下位 `.md` リンクを開く際に生じやすい OS 特有の制約を、MarkSketch が自動で解決します。

- **iCloud Drive（iOS・iPadOS・macOS）**：端末へ未ダウンロードの `.icloud` プレースホルダーファイルを検知すると自動でダウンロードを実行し、完了後にタブで開きます。親フォルダのアクセス権が必要な場合も、1回のフォルダ選択で以後の下位リンクがシームレスに開きます。
- **Android SAF（Storage Access Framework）**：単一ファイルのみを開いていて兄弟／下位フォルダの権限がない場合、フォルダ権限承認シートを自動で表示し、許可直後にクリックしていたリンクを自動再試行して新規タブで開きます。

</div>
</div>

<div class="ms-doc-article-wide" markdown="1">

- **Windows OneDrive（Files On-Demand）**：クラウド専用ファイルの読み込み遅延時に自動リトライし、安定して文書を開きます。
- **Unicode NFC / NFD 正規化自動マッチング**：macOS（NFD）と Windows / Android（NFC）間で同期した日本語・韓国語ファイル名の濁点・半濁点や文字分解の違いも正規化マッチングで途切れず解決します。
- **多言語文字コードの自動判定**：UTF-8 に加え、**UTF-16、Shift-JIS、CP949、EUC-KR** で保存された既存文書も文字化けなく自動デコードします。

> **プロ活用のヒント**：プロジェクトルートに `00_マスター目次.md` を作成し、各章や下位フォルダの文書を `[第1章 概要](./01_plan/01-overview.md)` のようにリンクしておけば、MarkSketch が iCloud・OneDrive・ローカルどこでも動作する高速オフライン個人 Wiki（Personal Knowledge Base）になります。

[← 前へ：3.3 集中ツール・コード折りたたみ・4種テーマ]({{ '/jp/start/editing/03-focus-folding-themes.html' | relative_url }}) | [マニュアルトップ]({{ '/jp/start/index.html' | relative_url }}) | [次へ：4.1 コマンドパレットとワークスペース全体検索 →]({{ '/jp/start/productivity/01-command-palette-search.html' | relative_url }})

</div>
</article>
</section>
