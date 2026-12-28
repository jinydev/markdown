---
layout: docs
title: "2.1 画像サイズ・配置・比率・キャプション（Markdown2）"
section: 拡張 Markdown2 記法
version: MarkSketch v1.1.1
---

# 2.1 画像サイズ・配置・比率・キャプション（`![alt](url){...}`）

標準 Markdown の `![alt](url)` では、画像のサイズ・配置・キャプションを指定できません。  
MarkSketch は標準画像記法の直後に **`{...}` 属性ブロック** を添える簡潔な拡張記法と、**Preview クリックドラッグリサイズ・フローティングツールバー** を提供しています。

---

> **4プラットフォーム共通のコア属性**：`w=<N%|Npx>`、`center`、`right`、`shadow`、`caption="..."` は **macOS・Windows・iPad / iPhone・Android 全プラットフォーム** で共通レンダリングされます。`ratio=`、`fit=`、`float=`、Obsidian `|WxH` 記法および下記3節の Preview ドラッグリサイズは **macOS（MarkSketch エンジン）** 拡張機能です *(角丸は macOS / iPadOS / Android が `round` / `radius=`、Windows が `rounded` に対応)*。

<section class="ms-doc-section" markdown="1">
## 1. 対応属性の全一覧

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/thumb_ai_image_svg.jpg' | relative_url }}" alt="1. 対応属性の全一覧" loading="lazy">
</figure>

<article class="ms-doc-article" markdown="1">
### サイズおよび配置（4プラットフォーム共通コア）

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/thumb_syntax_columns_layout.jpg' | relative_url }}" alt="サイズおよび配置（4プラットフォーム共通コア）" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **`width=<値>` / `w=<値>`**：幅を指定します（`w=60%`、`w=480`、`w=480px`）。高さを省略すると元のアスペクト比を自動維持します。
- **`align=<方向>` / `left`、`center`、`right`**：ブロック画像の水平揃えを指定します（既定値 `left`）。
- **`caption="..."`**：画像の下に `<figcaption>` セマンティックキャプションを表示します（例：`caption="図 1. 構成図"`）。

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### 装飾スタイル

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/thumb_ai_image_svg.jpg' | relative_url }}" alt="装飾スタイル" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **`shadow`**：自然な立体シャドウを適用します（全プラットフォーム）。
- **`border`**：白背景スクリーンショットの境界を明確にする 1px 外枠を追加します（macOS・iPad / iPhone・Android）。
- **`radius=<px>` / `round` / `rounded`**：角丸を適用します（macOS・iPadOS・Android は `round` / `radius=`、Windows は `rounded`）。

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### 高度な比率・回り込み配置（macOS・iPad / iPhone MarkSketch エンジン）

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/platform_01_mac.jpg' | relative_url }}" alt="高度な比率・回り込み配置（macOS・iPad / iPhone MarkSketch エンジン）" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **`height=<値>` / `h=<値>`**：高さを指定します（`h=300`、`h=300px`、`h=50vh`）。
- **`ratio=<比率>` / `aspect=<比率>`**：CSS `aspect-ratio` で比率を固定します（`16:9`、`4:3`、`1:1`、`3:2`、`21:9`、`auto`、`free`）。
- **`fit=<方式>`**：比率指定時のフィット方法を指定します（`contain` 既定、`cover`、`fill`）。
- **`float=<方向>`**：本文テキストを画像の横へ回り込ませます（`float=left`、`float=right`）。

</div>
</div>
</article>
</section>

<section class="ms-doc-section" markdown="1">
## 2. 実践的な記述例

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/thumb_syntax_columns_layout.jpg' | relative_url }}" alt="2. 実践的な記述例" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

```markdown
<!-- 1. 幅 60% ＋ 中央揃え ＋ シャドウ -->
![アーキテクチャ](./img/arch.png){w=60% center shadow}

<!-- 2. 16:9 比率トリミング ＋ 角丸 ＋ 枠線 ＋ キャプション -->
![講義表紙](./img/cover.jpg){w=80% center ratio=16:9 fit=cover border radius=12 caption="図 1. MarkSketch 実行画面"}

<!-- 3. 2枚の画像を1行に横並び配置（比較画面に最適） -->
![改善前](./img/before.png){w=48% border} ![改善後](./img/after.png){w=48% border}

<!-- 4. 文中の小型インラインアイコン -->
保存ボタン ![アイコン](./img/save.png){h=18} をクリックします。

<!-- 5. Obsidian パイプサイズ記法（読み込み互換対応） -->
![スクリーンショット|480x320](./img/shot.png)
```

</div>
</section>

<section class="ms-doc-section" markdown="1">
## 3. Preview でマウス操作により直接編集する（macOS WYSIWYG）

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/strength_02_live_preview.jpg' | relative_url }}" alt="3. Preview でマウス操作により直接編集する（macOS WYSIWYG）" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

属性記法を暗記する必要はありません。**クリップボード貼り付け・ファイル挿入・ドラッグ＆ドロップで追加した画像は即座に `figure` ブロックとして構成** され、どの画像でもワンクリックで揃え・サイズ・キャプションを直接調整できます。

- **右下のドラッグリサイズハンドル**：マウスドラッグでリアルタイムにサイズを変更できます（`Shift` キーを押しながらドラッグすると自由比率で変更）。
- **境界認識ミニフローティングツールバー**：左サイドバー（`--mq-left-inset`）と右スクロールバーを避け、常に見切れない 10px の上部余白で表示されます。
  - **配置**：`[左]` `[中央]` `[右]`
  - **幅プリセット**：`[25%]` `[50%]` `[75%]` `[100%]` `[原寸]`
  - **比率＆フィット**：`[元比率]` `[16:9]` `[4:3]` `[1:1]` ＋ `[収める / 埋める]`
  - **装飾**：`[枠線]` `[影]` `[角丸]` `[キャプション]`
- **自動クリーンアップ**：すべての属性を既定値へ戻すと原文の `{...}` ブロックが自動除去され、クリーンな標準 Markdown に戻ります。
- **元に戻す連携**：リサイズや属性変更も統合元に戻す（`⌘Z` / `⇧⌘Z`）で即座に取り消せます。

</div>
</section>

<section class="ms-doc-section" markdown="1">
## 4. 誤認識防止とセキュリティルール

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/thumb_autosave_lock.jpg' | relative_url }}" alt="4. 誤認識防止とセキュリティルール" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

- **通常の波括弧との非競合**：`![図](./a.png) {これは通常の注釈です}` のように有効な属性キーを含まない通常テキストは属性と誤認せず原文そのまま保持します。
- **CSS インジェクション遮断**：すべての長さ・比率・配置値は厳格なホワイトリスト正規表現と列挙型で検証し、任意 CSS の注入をブロックします。
- **GitHub 互換変換**：**ファイル → エクスポート → GitHub 互換標準 Markdown（`.md`）** を実行すると、`<p align="center"><img ...></p>` の標準 HTML へ自動変換されます。

---

[← 拡張記法の概要]({{ '/jp/syntax/extended/index.html' | relative_url }}) | [記法ガイドトップ]({{ '/jp/syntax/index.html' | relative_url }}) | [次へ：2.2 マルチカラム段組みレイアウト（`:::columns`） →]({{ '/jp/syntax/extended/02-columns.html' | relative_url }})

</div>
</section>
