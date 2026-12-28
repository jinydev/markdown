---
layout: docs
title: "2.5 蛍光ペン・オフライン LaTeX→MathML 数式・Frontmatter・GitHub 互換"
section: 拡張 Markdown2 記法
version: MarkSketch v1.1.1
---

# 2.5 蛍光ペン・オフライン LaTeX→MathML 数式・Frontmatter・GitHub 互換変換

<section class="ms-doc-section" markdown="1">
## 1. 蛍光ペン強調（`==text==`） — 完全対応

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/thumb_syntax_headings_format.jpg' | relative_url }}" alt="1. 蛍光ペン強調（==text==） — 完全対応" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

文中の重要キーワードや暗記ポイントを黄色の蛍光ペン（`<mark>`）で強調したいとき、両端を `==` で囲みます。

```markdown
MarkSketch は ==Preview 直接編集== と ==Markdown2 拡張記法== を両立しています。
```

**MarkSketch レンダリングイメージ：**  
MarkSketch は <mark>Preview 直接編集</mark> と <mark>Markdown2 拡張記法</mark> を両立しています。

</div>
</section>

<section class="ms-doc-section" markdown="1">
## 2. Zero-CDN 100% オフライン LaTeX → ネイティブ MathML Core 数式（`v1.0.4`）

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/thumb_syntax_math_code.jpg' | relative_url }}" alt="2. Zero-CDN 100% オフライン LaTeX → ネイティブ MathML Core 数式（v1.0.4）" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

MarkSketch `v1.0.4` からは、外部 CDN（KaTeX / MathJax）やインターネット接続に一切依存せず、**macOS・iPad・iPhone・Windows・Android の全4プラットフォームで 100% オフライン動作する内蔵 LaTeX → W3C MathML Core 変換エンジン** を統合搭載しています。

</div>

<article class="ms-doc-article" markdown="1">
### なぜ Zero-CDN ネイティブ MathML Core なのか

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/thumb_syntax_math_code.jpg' | relative_url }}" alt="なぜ Zero-CDN ネイティブ MathML Core なのか" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **完全オフライン・ゼロ遅延**：機内、閉域網、オフライン講義室でも、数式が 0.001 秒でブラウザネイティブ数式組版エンジン（WebKit / WebView2 / Chromium MathML Core）により鮮明に描画されます。
- **書式付きコピー＆エクスポート完全保持**：Preview で `⌥⌘C` 書式付きコピーを行ったり、単体 HTML・文書 PDF・16:9 スライド発表へ出力したりしても、外部スクリプトなしで MathML 構造のままくっきり保持されます。
- **アンダースコア（`_`）・斜体の競合防止**：数式内の多重下付き添字（`y_{real,j}`、`z_{\text{ling}}^{(t)}`）が Markdown の斜体（`_..._`）と誤認されないようパーサー段階で安全に保護します。

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### 基本記述法（`$...$` インライン・`$$...$$` ブロック）

<div class="ms-doc-article-wide" markdown="1">

```markdown
アインシュタインの質量とエネルギーの等価性は $E = mc^2$ であり、
講師ペルソナプロファイルは $\mathcal{P}_{\text{inst}}^{(t)} = (z_{\text{ling}}^{(t)}, z_{\text{pros}}^{(t)})$ と定義します。

$$
\int_{0}^{\infty} e^{-x^2}\,dx = \frac{\sqrt{\pi}}{2}, \qquad
\hat{\sigma}_{F_0}^{(u)} = \sqrt{\frac{1}{N} \sum_{i=1}^{N} (x_i - \bar{x})^2}
$$
```

**レンダリング結果：**

アインシュタインの質量とエネルギーの等価性は \(E = mc^2\) です。

$$
\int_{0}^{\infty} e^{-x^2}\,dx = \frac{\sqrt{\pi}}{2}
$$

</div>
</article>

<article class="ms-doc-article" markdown="1">
### オフライン MathML エンジンの主な対応コマンド（`v1.0.4`）

<div class="ms-doc-article-wide" markdown="1">

| 分類 | 対応 LaTeX コマンド例 | 説明 |
| --- | --- | --- |
| **分数・平方根** | `\frac{a}{b}`, `\dfrac{a}{b}`, `\sqrt{x}`, `\sqrt[n]{x}` | ネスト分数および n 乗根の精密組版 |
| **上付き／下付き添字** | `x^2`, `x_i`, `z_{\text{ling}}^{(t)}`, `A_{i,j}^{k}` | 多重ネストおよび同時上下添字（`msubsup`） |
| **大型演算子** | `\sum_{i=1}^{n}`, `\prod`, `\int_{a}^{b}`, `\lim_{x \to 0}` | ブロック数式の上下限（`munderover`）自動配置 |
| **ギリシャ文字・記号** | `\alpha`〜`\omega`, `\Gamma`〜`\Omega`, `\infty`, `\pm`, `\le`, `\ge`, `\neq`, `\approx`, `\in`, `\subset`, `\to`, `\Rightarrow`, `\forall`, `\exists` | 論文・工学標準の数学記号全般 |
| **書体・テキスト** | `\mathbb{R}`, `\mathcal{D}`, `\mathrm{d}`, `\mathbf{x}`, `\text{日本語/English}` | 黒板太字・カリグラフィ・立体・多言語テキスト混在 |
| **アクセント記号** | `\hat{\sigma}`, `\bar{x}`, `\vec{v}`, `\tilde{y}`, `\dot{x}` | 上部修飾記号（`mover`）の精密配置 |
| **行列・自動伸縮括弧** | `\begin{pmatrix}...\end{pmatrix}`, `bmatrix`, `vmatrix`, `cases`, `\left( ... \right)` | 行列・場合分けおよび自動サイズ調整括弧 |

> **記述のコツ**：金額表記など通常文でドル記号（`$10`、`$20`）を使う場合は後ろに空白を入れるか `\$` でエスケープすると数式と誤認されません。コードブロック（```` ``` ````）内の `$` は自動的にそのまま保持されます。

</div>
</article>
</section>

<section class="ms-doc-section" markdown="1">
## 3. YAML Frontmatter（`--- ... ---`） — 完全対応

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/course_03_developer.jpg' | relative_url }}" alt="3. YAML Frontmatter（--- ... ---） — 完全対応" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

文書最上部の1行目から `---` で囲んだ YAML メタデータを記述すると、MarkSketch Preview では **枠線のない落ち着いたグレーの YAML カード** としてすっきり表示され、行番号モード（`⌥⌘L`）で折りたたみ／展開（`-` / `+`）にも対応します。

```markdown
---
title: MarkSketch ドキュメント
author: MarkSketch
tags: [markdown2, macos]
---
```

- 子文書インクルード（`![タイトル](./sub.md)`）や結合エクスポート（`⇧⌘M`）時には、子ファイル側の重複 Frontmatter が自動的に非表示になります。

</div>
</section>

<section class="ms-doc-section" markdown="1">
## 4. GitHub 互換標準 Markdown 自動変換（全プラットフォーム永久無料）

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/git/promo_git_github_sync.jpg' | relative_url }}" alt="4. GitHub 互換標準 Markdown 自動変換（全プラットフォーム永久無料）" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

MarkSketch 独自の拡張記法で作成した文書を GitHub の `README.md`・Wiki・Notion などの外部サービスへ公開する際は、**エクスポート → GitHub 互換標準 Markdown（`.md`）** を実行してください。**macOS・Windows・iPad・iPhone・Android の全プラットフォーム** で永久無料で利用できます。

</div>

<article class="ms-doc-article" markdown="1">
### 項目別の自動変換ルール

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/git/promo_git_github_sync.jpg' | relative_url }}" alt="項目別の自動変換ルール" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **拡張画像** `![説明](./a.png){w=60% center caption="図 1"}` → `<p align="center"><img src="./a.png" alt="説明" width="60%" /><br /><em>図 1</em></p>`
- **マルチカラム段組み** `:::columns{ratio=4:6 middle}` ＋ `|||` → `<table width="100%"><tr><td width="40%" valign="middle">...</td><td width="60%" valign="middle">...</td></tr></table>`
- **コールアウト強調枠** `:::callout{tip title="ヒント"}`・短縮 `:::tip` → GitHub 公式 Alerts（`> [!TIP]`）

</div>
</div>

<div class="ms-doc-article-wide" markdown="1">

- **折りたたみアコーディオン** `:::collapse` / `:::details` → GitHub 標準 `<details><summary>タイトル</summary> ... </details>`
- **YouTube・動画／音声埋め込み** `![](YouTube URL)` / `![タイトル](URL)`（旧 `@[youtube](URL)` 互換） → クリック可能なサムネイルリンク（`[![タイトル](サムネイル)](URL)`）またはメディアリンク
- **子文書インクルード** `![第1章](./ch1.md)` *(macOS・iPadOS・Windows)* → 子ファイル本文を自動再帰展開して結合（Flatten）
- フェンスコードブロック（```` ``` ````）内に解説用サンプルとして記載された記法は変換せず、原文そのまま安全に保護します。
- 詳しいエクスポート仕様は [5.1 7種のドキュメントエクスポート]({{ '/jp/start/export/01-export-formats.html' | relative_url }}) をご覧ください。

[← 前へ：2.4 モジュラー文書分割とインライン結合]({{ '/jp/syntax/extended/04-includes.html' | relative_url }}) | [拡張記法の概要]({{ '/jp/syntax/extended/index.html' | relative_url }}) | [次へ：2.6 オフライン Mermaid ＆ 統合 `![]()` メディア埋め込み →]({{ '/jp/syntax/extended/06-mermaid-youtube.html' | relative_url }})

</div>
</article>
</section>
