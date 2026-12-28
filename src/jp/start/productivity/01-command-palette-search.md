---
layout: docs
title: "4.1 コマンドパレット（⇧⌘K）とワークスペース全体検索（⇧⌘F）"
section: 生産性とシステム連携
version: MarkSketch v1.1.1
---

# 4.1 コマンドパレット（`⇧⌘K`）とワークスペース全体検索（`⇧⌘F`）

膨大なメニューやショートカットをすべて暗記する必要はありません。**コマンドパレット（`⇧⌘K`）** さえ覚えておけば MarkSketch のあらゆる機能を検索して実行でき、**ワークスペース全体検索（`⇧⌘F`）** を使えば数百件の文書に埋もれた1行のメモでも1秒で見つけ出せます。

---

{% include manual_figure.html lang="jp" key="command_palette" %}

<section class="ms-doc-section" markdown="1">
## 1. コマンドパレット（`⇧⌘K`） — キーボード操作であらゆる機能を実行

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/man_quickopen_modes.jpg' | relative_url }}" alt="1. コマンドパレット（⇧⌘K） — キーボード操作であらゆる機能を実行" loading="lazy">
</figure>

<article class="ms-doc-article" markdown="1">
### 開き方

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/manual_shortcuts_hero.jpg' | relative_url }}" alt="開き方" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **macOS・iPad 外付けキーボード**：**`⇧⌘K`**（または `⌘P` を開いて先頭に `>` を入力）
- **iPad・iPhone タッチ操作**：上部ツールバーのコマンドパレットアイコン、またはその他メニューから即座に開けます。

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### コマンドパレットで実行できる代表的な操作

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/feature_productivity_tools.jpg' | relative_url }}" alt="コマンドパレットで実行できる代表的な操作" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **発表＆板書**：`スライド発表を開始`、`板書モード切替`、`16:9 スライド PDF エクスポート`
- **視覚要素の挿入**：`Mermaid フローチャート／シーケンス／マインドマップ挿入`、`YouTube 動画挿入`、`段組みレイアウト／コールアウト挿入`
- **編集・表示切替**：`Preview / Code / 分割切替`、`フォーカスモード`、`タイプライターモード`、`Paper / Dark / Sepia / GitHub テーマ切替`
- **ツール＆エクスポート**：`書式付きコピー`、`スマート貼り付け`、`内蔵 Git を開く`、`AI 協業パネルを開く`、`文書 PDF / PowerPoint / Word / HTML / GitHub MD エクスポート`

</div>
</div>

<div class="ms-doc-article-wide" markdown="1">

> **初心者へのヒント**：「あの機能はどのメニューにあったかな？」と迷ったら、メニューバーを探す代わりに **`⇧⌘K`** を押し、日本語または英語で2〜3文字入力してみてください。

</div>
</article>
</section>

<section class="ms-doc-section" markdown="1">
## 2. 現在文書内の検索＆置換（`⌘F` / `Ctrl+F`）

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/feature_productivity_tools.jpg' | relative_url }}" alt="2. 現在文書内の検索＆置換（⌘F / Ctrl+F）" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

- 現在開いている文書内のキーワードをリアルタイムハイライトで検索し、`Enter` / `⇧Enter` で次・前の候補へ移動します。
- Preview モードと Code モードのどちらでも一致箇所を正確に特定してスクロールします。

---

{% include manual_figure.html lang="jp" key="workspace_search" %}

</div>
</section>

<section class="ms-doc-section" markdown="1">
## 3. ワークスペース全体横断検索（`⇧⌘F`）

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/man_explorer_drag.jpg' | relative_url }}" alt="3. ワークスペース全体横断検索（⇧⌘F）" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

プロジェクトフォルダや講義資料全体に散らばる数十〜数百件の `.md` ファイルを一括検索できます。

</div>

<article class="ms-doc-article" markdown="1">
### 操作手順

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/man_quickopen_modes.jpg' | relative_url }}" alt="操作手順" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

1. **`⇧⌘F`** を押して左側の全体検索パネルを開きます。
2. 探したいキーワード（例：`強化学習`、`API キー`、`サンプルコード`）を入力します。
3. 登録されている全ワークスペースの `.md` ファイルから一致した **ファイル名・行番号・前後文脈プレビュー** が即座に一覧表示されます。
4. 目的の結果をクリックすると対象文書が開き、**該当行へ自動でスクロール**します。

</div>
</div>

<div class="ms-doc-article-wide" markdown="1">

[← 前へ：3.4 書式付きコピー・スマート貼り付け・文書リンク]({{ '/jp/start/editing/04-rich-copy-links.html' | relative_url }}) | [マニュアルトップ]({{ '/jp/start/index.html' | relative_url }}) | [次へ：4.2 Finder Quick Look と OS 連携 →]({{ '/jp/start/productivity/02-os-quicklook.html' | relative_url }})

</div>
</article>
</section>
