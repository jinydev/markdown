---
layout: docs
title: "2. 拡張記法（MarkSketch 独自・Markdown2）の概要"
section: 拡張 Markdown2 記法
version: MarkSketch v1.1.1
compatibility: CommonMark/GFM 100% 下位互換 ＋ GitHub 標準 Markdown 自動変換対応
---

# 2. 拡張記法（MarkSketch 独自・Markdown2）

**拡張記法（Markdown2）** は、通常の標準 Markdown にはないものの、講義資料・技術ドキュメント・報告書を格段にわかりやすく美しく整えるために **MarkSketch が独自に提供する拡張記法体系** です。

> **Markdown2 設計の3原則**
> 1. **標準 100% 下位互換**：既存の標準 Markdown 記法は1文字も変更せずそのまま動作します。
> 2. **統一された `{...}` 属性体系＆直感的な Preview 編集**：画像・段組みレイアウト・コールアウトすべてが共通の `{key=value shorthand}` パターンに従い、macOS Preview ではマウスクリックやドラッグで直接調整できます。
> 3. **外部共有の完全互換（No Vendor Lock-in）**：**GitHub 互換標準 Markdown（`.md`）エクスポート**を1回実行するだけで、GitHub・Notion でも崩れない標準ファイルへ自動変換されます。

<section class="ms-doc-section" markdown="1">
## 1. Markdown2 の主要拡張機能 7カテゴリー

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/syntax_extended_banner.jpg' | relative_url }}" alt="1. Markdown2 の主要拡張機能 7カテゴリー" loading="lazy">
</figure>

<article class="ms-doc-article" markdown="1">
### 1. 画像サイズ・配置・比率・キャプション（`![説明](./img/a.png){w=60% center}`）

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/thumb_ai_image_svg.jpg' | relative_url }}" alt="1. 画像サイズ・配置・比率・キャプション（![説明](./img/a.png){w=60% center}）" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- 幅・揃え・影・角丸・キャプションを簡潔に指定でき、GitHub エクスポート時は `<p align="center"><img ...></p>` へ変換されます。
- 2枚の画像を横並び配置（`{w=48%}`）したり、Obsidian サイズ記法（`![説明|480x320](./a.png)`、Apple コア）を読み込んだりすることも可能です。

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### 2. マルチカラム段組みレイアウト（`:::columns{ratio=4:6 divider}` ＋ `|||`）

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/thumb_syntax_columns_layout.jpg' | relative_url }}" alt="2. マルチカラム段組みレイアウト（:::columns{ratio=4:6 divider} ＋ |||）" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- 2〜4段の左右分割レイアウトやカードスタイルを手軽に構成でき、GitHub エクスポート時は標準 HTML `<table>` へ自動変換されます。

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### 3. コールアウト強調ボックス 5種（`:::callout{tip title="ヒント"}`）

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/thumb_syntax_lists_quotes.jpg' | relative_url }}" alt="3. コールアウト強調ボックス 5種（:::callout{tip title=&quot;ヒント&quot;}）" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- `note`、`info`、`tip`、`warning`、`danger` の強調枠を提供し、GitHub エクスポート時は公式 `> [!TIP]` Alert 記法へ変換されます *(v1.1.1 以降は標準互換の 8色 `> [!色]` 記法を推奨)*。

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### 4. モジュラー文書インクルード（`![第1章](./ch1.md)`）

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/strength_01_local_tabs.jpg' | relative_url }}" alt="4. モジュラー文書インクルード（![第1章](./ch1.md)）" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- 複数の `.md` ファイルに分割管理した原稿をマスター文書内でインライン展開して閲覧でき、結合エクスポート（`⇧⌘M`）で単一 `.md` を生成できます。

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### 5. 蛍光ペン・オフライン LaTeX→MathML 数式・YAML Frontmatter

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/thumb_syntax_math_code.jpg' | relative_url }}" alt="5. 蛍光ペン・オフライン LaTeX→MathML 数式・YAML Frontmatter" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- `==強調箇所==` の黄色蛍光ペン、`$E=mc^2$` / `$$ ... $$` オフライン数式、文書先頭の `--- ... ---` グレーメタデータカードに対応します。

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### 6. オフライン Mermaid 6種＆統合 `![]()` メディア埋め込み（YouTube・MP4・MP3）

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/feature_markdown2_mermaid.jpg' | relative_url }}" alt="6. オフライン Mermaid 6種＆統合 ![]() メディア埋め込み（YouTube・MP4・MP3）" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- インターネット接続なしで `flowchart`・`sequenceDiagram`・`stateDiagram-v2`・`mindmap`・`pie`・`erDiagram` の6種を鮮明なベクター SVG で描画し、標準 `![]()` 記法1つで画像・YouTube・外部／ローカル動画（`.mp4`、`.webm`、`.mov`、`.m4v`、`.ogv`）・音声（`.mp3`、`.wav`、`.m4a`、`.ogg`、`.aac`、`.flac`、`.opus`）をネイティブ HTML5 プレーヤーとローカル Byte-Range ストリーミングで即座に再生できます。

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### 7. オフライン 8種ベクターチャート（` ```chart ` / ` ```graph `）＆折りたたみアコーディオン（`:::collapse`）

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/strength_04_charts_media.jpg' | relative_url }}" alt="7. オフライン 8種ベクターチャート（ chart / graph ）＆折りたたみアコーディオン（:::collapse）" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- 縦棒（`bar`）・横棒（`hbar`）・折れ線（`line`）・面（`area`）・円（`pie`）・ドーナツ（`donut`）・レーダー（`radar`）・散布図（`scatter`）の8種チャートを 100% オフライン純粋ベクター SVG で描画し、専用 Chart ツールバーメニューと Preview インライン編集（Edit / Apply）を備えています。
- `:::collapse タイトル`、`:::collapse{title="タイトル" open}`、`:::details` 折りたたみアコーディオンは、Preview クリック開閉・無損失往復編集および GitHub `<details><summary>` 自動エクスポートに対応しています。

</div>
</div>
</article>
</section>

<section class="ms-doc-section" markdown="1">
## 2. プラットフォーム別の拡張記法対応範囲

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/start-ecosystem.jpg' | relative_url }}" alt="2. プラットフォーム別の拡張記法対応範囲" loading="lazy">
</figure>

<article class="ms-doc-article" markdown="1">
### macOS・iPad・iPhone（MarkSketch 共通エンジン）

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/platform_01_mac.jpg' | relative_url }}" alt="macOS・iPad・iPhone（MarkSketch 共通エンジン）" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **Markdown2 コア全機能**、**子文書インクルード（`![タイトル](./sub.md)`）**、**Obsidian `|WxH` 画像読み込み**、**GitHub 互換エクスポート（永久無料）** に対応。
- macOS デスクトップでは **Preview ドラッグリサイズ・段組みフローティングバー・選択ブロック分離（`⌥⌘E`）・自動分割・結合 `.md` エクスポート（`⇧⌘M`）** まで完全対応しています。

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### Windows（`MarkSketch.Core` C#）

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/platform_02_windows.jpg' | relative_url }}" alt="Windows（MarkSketch.Core C#）" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **Markdown2 コア**（`w=`、`center`、`shadow`、`rounded`、`caption=`、`:::columns`、`:::callout`、`==`、`$$`、Frontmatter、8種チャート、`:::collapse`）、**子文書インクルード（`![タイトル](./sub.md)`）** レンダリング、**GitHub 互換エクスポート（永久無料）** に対応。

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### Android（`com.markquill.app.core` 純粋 Java）

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/platform_04_android.jpg' | relative_url }}" alt="Android（com.markquill.app.core 純粋 Java）" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **Markdown2 コア**（`w=`、`center`、`right`、`shadow`、`border`、`round/radius`、`caption=`、`:::columns`、`:::callout`、`==`、`$$`、Frontmatter、8種チャート、`:::collapse`）および **GitHub 互換エクスポート（永久無料）** に対応。
- *(子文書インクルード `![タイトル](./sub.md)` は今後のアップデートで拡大予定)*

</div>
</div>
</article>
</section>

<section class="ms-doc-section" markdown="1">
## 3. 拡張記法の詳細ガイド

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/manual_03_syntax.jpg' | relative_url }}" alt="3. 拡張記法の詳細ガイド" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

1. [2.1 画像サイズ・配置・比率・キャプション（`{...}`）]({{ '/jp/syntax/extended/01-image-layout.html' | relative_url }})
2. [2.2 マルチカラム段組みレイアウト（`:::columns` ＋ `|||`）]({{ '/jp/syntax/extended/02-columns.html' | relative_url }})
3. [2.3 コールアウト強調ボックス（`:::callout`）]({{ '/jp/syntax/extended/03-callouts.html' | relative_url }})
4. [2.4 モジュラー文書分割とインライン結合（`![タイトル](./file.md)`）]({{ '/jp/syntax/extended/04-includes.html' | relative_url }})
5. [2.5 蛍光ペン・オフライン LaTeX→MathML 数式・Frontmatter・GitHub 互換変換]({{ '/jp/syntax/extended/05-highlight-math-yaml.html' | relative_url }})
6. [2.6 オフライン Mermaid ダイアグラム（6種）＆統合 `![]()` メディア埋め込み]({{ '/jp/syntax/extended/06-mermaid-youtube.html' | relative_url }})
7. [2.7 オフライン 8種ベクターチャート（`chart` / `graph`）＆折りたたみアコーディオン（`:::collapse`）]({{ '/jp/syntax/extended/07-charts-collapse.html' | relative_url }})

---

[← 記法ガイドトップ]({{ '/jp/syntax/index.html' | relative_url }}) | [基本記法を見る]({{ '/jp/syntax/standard/index.html' | relative_url }}) | [次へ：2.1 画像サイズ・配置・比率・キャプション →]({{ '/jp/syntax/extended/01-image-layout.html' | relative_url }})

</div>
</section>
