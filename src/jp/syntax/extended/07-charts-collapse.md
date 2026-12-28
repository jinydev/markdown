---
layout: docs
title: "2.7 オフライン 8種ベクターチャート（chart / graph）＆折りたたみアコーディオン（:::collapse）"
section: 拡張 Markdown2 記法
version: MarkSketch v1.1.1
---

# 2.7 オフライン 8種ベクターチャート（`chart` / `graph`）＆折りたたみアコーディオン（`:::collapse`）

`v1.1.1` から **macOS・Windows・iOS・Android 全プラットフォーム** で、インターネット接続や外部 JavaScript CDN なしに 100% オフライン純粋ベクター SVG として描画される **8種のデータチャート** と、長い補足解説・解答・コード・FAQ をスマートに開閉できる **Markdown2 折りたたみアコーディオン（`:::collapse`）** を標準搭載しています。

<section class="ms-doc-section" markdown="1">
## 1. オフライン 8種ベクターチャート（` ```chart ` / ` ```graph `）

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/strength_04_charts_media.jpg' | relative_url }}" alt="1. オフライン 8種ベクターチャート（ chart / graph ）" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

` ```chart ` または ` ```graph ` コードブロックに簡潔なキー・値形式でデータを記述すると、MarkSketch ネイティブチャートエンジンが **100% オフライン純粋ベクター SVG** として即座に描画します。

- **専用 Chart ツールバーメニュー**：上部書式ツールバーの **チャートドロップダウンメニュー** から、8種のチャートテンプレートをワンクリックで文書へ挿入できます。
- **Preview インライン編集＆即時反映**：描画されたチャート右上の **編集（Edit）** ボタンを押すと、コードモードへ切り替えずに元データを修正して **適用（Apply）** で即座に更新できます。
- **テーマ＆エクスポート完全連動**：ライト／ダーク 4種テーマに合わせて自動配色され、**単体 HTML・文書 PDF・16:9 スライド発表・PowerPoint（`.pptx`）・Microsoft Word（`.docx` データ表変換）** まで一貫して保持されます。

</div>

<article class="ms-doc-article" markdown="1">
### 対応する8種類のチャートタイプ

<div class="ms-doc-article-wide" markdown="1">

#### 1. 縦棒チャート（`type: bar`） — 単一・複数シリーズ比較

````markdown
```chart
type: bar
title: Quarterly Performance
xLabel: Quarter
yLabel: Score
labels: Q1, Q2, Q3, Q4
series:
  - Actual: 68, 82, 91, 108
  - Target: 65, 78, 88, 100
```
````

#### 2. 横棒チャート（`type: hbar`） — モデルベンチマーク・ランキング比較

````markdown
```chart
type: hbar
title: Model Benchmark Comparison
xLabel: Accuracy (%)
data:
  Model A: 94.2
  Model B: 89.6
  Model C: 84.1
  Baseline: 76.5
```
````

#### 3. 折れ線チャート（`type: line`） — 時系列トレンド比較

````markdown
```chart
type: line
title: Monthly Active Users
xLabel: Month
yLabel: Users (K)
labels: Jan, Feb, Mar, Apr, May, Jun
series:
  - macOS: 12, 18, 25, 34, 46, 58
  - Windows: 9, 14, 21, 29, 38, 49
```
````

#### 4. 面チャート（`type: area`） — 累積トレンド・ボリューム可視化

````markdown
```chart
type: area
title: Cumulative Documents Created
xLabel: Week
yLabel: Documents
labels: W1, W2, W3, W4, W5, W6
series:
  - Notes: 15, 32, 54, 80, 112, 148
  - Slides: 5, 14, 26, 40, 58, 79
```
````

#### 5. 円チャート（`type: pie`） — 項目別比率（%）＋ 凡例

````markdown
```chart
type: pie
title: Platform Share
data:
  macOS: 42
  Windows: 28
  iPadOS: 18
  Android: 12
```
````

#### 6. ドーナツチャート（`type: donut`） — 中央合計表示 ＋ 凡例

````markdown
```chart
type: donut
title: Research Time Breakdown
data:
  Writing: 40
  Experiments: 30
  Reading: 20
  Presentation: 10
```
````

#### 7. レーダーチャート（`type: radar`） — 多軸・複数シリーズの総合評価比較

````markdown
```chart
type: radar
title: System Evaluation
labels: Speed, Accuracy, Usability, Offline, Security
series:
  - v1.1: 92, 95, 90, 100, 96
  - v1.0: 78, 84, 80, 90, 85
```
````

#### 8. 散布図（`type: scatter`） — `(x, y)` 座標分布分析

````markdown
```chart
type: scatter
title: Latency vs Quality
xLabel: Latency (ms)
yLabel: MOS Score
series:
  - Fast Model: (18, 4.1), (25, 4.3), (34, 4.5), (42, 4.6)
  - Large Model: (55, 4.7), (70, 4.8), (85, 4.85)
```
````

</div>
</article>
</section>

<section class="ms-doc-section" markdown="1">
## 2. Markdown2 折りたたみアコーディオン（`:::collapse` / `:::details`）

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/syntax_extended_banner.jpg' | relative_url }}" alt="2. Markdown2 折りたたみアコーディオン（:::collapse / :::details）" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

長い詳細解説、演習問題の解答、ログやコードスニペット、よくある質問（FAQ）をすっきりとたたみ、クリックしたときだけ展開できる Markdown2 折りたたみブロックです。

</div>

<article class="ms-doc-article" markdown="1">
### 対応する3つの記述構文

<div class="ms-doc-article-wide" markdown="1">

```markdown
<!-- 1. 簡潔な標準短縮記法（初期は閉じた状態） -->
:::collapse 演習問題の解答を見る
正解は **42** です。内部にはリスト・表・数式・コードブロックなどあらゆる Markdown 記法を記述できます。
:::

<!-- 2. 波括弧属性記法（open 属性で初期展開を指定） -->
:::collapse{title="詳細アーキテクチャ解説" open}
- `open` 属性を付けると、文書を開いた際に最初から展開された状態で表示されます。
- Preview 画面でヘッダーをクリックして自由に開閉できます。
:::

<!-- 3. :::details エイリアス記法 -->
:::details 参考文献および出典
標準の `<details>` タグに慣れた方のために、`:::details` エイリアスも同様にサポートしています。
:::
```

</div>
</article>

<article class="ms-doc-article" markdown="1">
### WYSIWYG 直接編集・無損失往復・外部互換エクスポート

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/git/promo_git_github_sync.jpg' | relative_url }}" alt="WYSIWYG 直接編集・無損失往復・外部互換エクスポート" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **Preview クリック開閉＆直接編集**：Preview モードでアコーディオンヘッダーをクリックして展開・折りたたみでき、編集ロックを解除すればタイトルと内部本文を WYSIWYG でそのまま編集できます。
- **無損失原文往復（Lossless Round-Trip）**：Preview 上で編集・保存しても、元の `:::collapse` / `:::collapse{title="..." open}` / `:::details` 記法および `open` 状態が損なわれずに保持されます。

</div>
</div>

<div class="ms-doc-article-wide" markdown="1">

- **GitHub 互換標準 Markdown 自動変換**：**ファイル → エクスポート → GitHub 互換標準 Markdown（`.md`）** を実行すると、GitHub や Notion でそのまま動作する標準 HTML `<details><summary>タイトル</summary> ... </details>` へ自動変換されます。
- **PowerPoint（`.pptx`）・Word（`.docx`）・PDF・HTML 保持**：各種ドキュメントおよびスライドエクスポートでも折りたたみブロックのタイトルと内容が整った構造で出力されます。

[← 前へ：2.6 オフライン Mermaid ＆ 統合 `![]()` メディア埋め込み]({{ '/jp/syntax/extended/06-mermaid-youtube.html' | relative_url }}) | [拡張記法の概要]({{ '/jp/syntax/extended/index.html' | relative_url }}) | [次へ：特化ライブ板書機能（`.mkink`） →]({{ '/jp/annotation/index.html' | relative_url }})

</div>
</article>
</section>
