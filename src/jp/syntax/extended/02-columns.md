---
layout: docs
title: "2.2 マルチカラム段組みレイアウト（:::columns）"
section: 拡張 Markdown2 記法
version: MarkSketch v1.1.1
---

# 2.2 マルチカラム段組みレイアウト（`:::columns{...}` ＋ `|||`）

縦方向にしか積み上げられない標準 Markdown の制約を超え、複雑な HTML `<div>` タグを書かずに **2段〜4段の左右分割レイアウト** を簡潔に記述できます。  
**左に画像やコード、右に要点解説** を並べる構成や、**2段比較・3段サマリーカード** を作るのに最適です。

<section class="ms-doc-section" markdown="1">
## 1. 基本構造と短縮記法

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/thumb_syntax_columns_layout.jpg' | relative_url }}" alt="1. 基本構造と短縮記法" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

全体を `:::columns` と `:::` で囲み、各カラムの境界に単独行の `|||` を記述します。波括弧 `{...}` 形式に加え、波括弧を省略する **短縮記法（`:::columns ratio=4:6 divider`）** にも対応しています。

```markdown
:::columns{属性}
1段目の内容（見出し・段落・画像・リスト・コードすべて記述可能）
|||
2段目の内容
:::

<!-- 短縮記法（波括弧省略可能・macOS） -->
:::columns ratio=4:6 divider
左カラムの内容
|||
右カラムの内容
:::
```

---

> **プラットフォーム対応の補足**：`:::columns` ＋ `|||` および `ratio=`、`card` は **4プラットフォームすべて** で対応しています（`divider` は macOS・iPad / iPhone・Android、`gap=` は macOS・iPad / iPhone・Windows に対応）。下記4節の Preview フローティングバー操作と `valign` / `stack` は **macOS（MarkSketch エンジン）** 機能です。

</div>
</section>

<section class="ms-doc-section" markdown="1">
## 2. 対応属性の一覧

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/syntax_extended_banner.jpg' | relative_url }}" alt="2. 対応属性の一覧" loading="lazy">
</figure>

<article class="ms-doc-article" markdown="1">
### 全プラットフォーム共通コア属性

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/thumb_syntax_columns_layout.jpg' | relative_url }}" alt="全プラットフォーム共通コア属性" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **`ratio=<比率>`（短縮 `r=<比率>`）**：各段の相対幅比率を指定します（例：`ratio=4:6`、`ratio=3:7`、`ratio=1:2:1`、省略時は均等分割）。
- **`card`**：各段を柔らかな背景と枠線のあるカードボックスで囲みます。

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### スタイル・余白・レスポンシブ属性

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/thumb_themes_four.jpg' | relative_url }}" alt="スタイル・余白・レスポンシブ属性" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **`divider`** *(macOS・iPad / iPhone・Android)*：段の間に 1px の縦区切り線を表示します。
- **`gap=<px>`** *(macOS・iPad / iPhone・Windows)*：段と段の間隔を指定します（例：`gap=16`、`gap=28`、既定 `24px`）。
- **`valign=<揃え>`（`top`、`middle`、`bottom`）** *(macOS・iPad / iPhone)*：段間の垂直揃えを合わせます（既定 `top`）。
- **`stack=<px>`** *(macOS・iPad / iPhone)*：狭いウィンドウやモバイル画面で縦1段に折りたたまれる幅しきい値を指定します（既定 `560px`）。

</div>
</div>
</article>
</section>

<section class="ms-doc-section" markdown="1">
## 3. 実践的な記述例

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/feature_preview_split.jpg' | relative_url }}" alt="3. 実践的な記述例" loading="lazy">
</figure>

<article class="ms-doc-article" markdown="1">
### 例 A：2段比較（`ratio=5:5 divider`）

<div class="ms-doc-article-wide" markdown="1">

```markdown
:::columns{ratio=5:5 divider}
#### 従来の方法（Raw HTML）
煩雑な `<div>` タグとインラインスタイルを手書きする必要があり、GitHub ではスタイルが削除されます。
|||
#### MarkSketch Markdown2 方式
`:::columns` と `|||` だけですっきり段組みを構成でき、GitHub 互換エクスポートにも自動対応します。
:::
```

**MarkSketch レンダリングイメージ：**
<div class="row g-0 border rounded-3 p-3 my-3 bg-white">
  <div class="col-md-6 pe-md-3 border-end-md">
    <h6 class="fw-bold text-dark">従来の方法（Raw HTML）</h6>
    <p class="small text-secondary mb-0">煩雑な <code>&lt;div&gt;</code> タグとインラインスタイルを手書きする必要があり、GitHub ではスタイルが削除されます。</p>
  </div>
  <div class="col-md-6 ps-md-3 mt-3 mt-md-0" style="border-left: 1px solid #e2e8f0;">
    <h6 class="fw-bold text-dark">MarkSketch Markdown2 方式</h6>
    <p class="small text-secondary mb-0"><code>:::columns</code> と <code>|||</code> だけですっきり段組みを構成でき、GitHub 互換エクスポートにも自動対応します。</p>
  </div>
</div>

</div>
</article>

<article class="ms-doc-article" markdown="1">
### 例 B：画像 ＋ 解説 2段（`ratio=4:6 middle gap=28`）

<div class="ms-doc-article-wide" markdown="1">

```markdown
:::columns{ratio=4:6 middle gap=28}
![システム構成](./img/arch.png){w=100% round shadow}
|||
### コア構成の要点
- 左側にダイアグラムやスクリーンショットを配置します。
- `middle` 属性により、右側のテキストが画像の縦中央に揃います。
:::
```

</div>
</article>

<article class="ms-doc-article" markdown="1">
### 例 C：3段サマリーカード（`card gap=16`）

<div class="ms-doc-article-wide" markdown="1">

```markdown
:::columns{card gap=16}
#### 1. 執筆
Preview で直接入力し、ツールバーから段組みを挿入します。
|||
#### 2. モジュール化
長文は `![章](./ch1.md)` で分割管理します。
|||
#### 3. バージョン管理
内蔵 Git（`⌃⌘3`）で Diff 確認とスナップショット復元を行います。
:::
```

**MarkSketch レンダリングイメージ：**
<div class="row g-3 my-3">
  <div class="col-md-4"><div class="p-3 border rounded-3 bg-light h-100"><h6 class="fw-bold text-dark">1. 執筆</h6><p class="small text-secondary mb-0">Preview で直接入力し、ツールバーから段組みを挿入します。</p></div></div>
  <div class="col-md-4"><div class="p-3 border rounded-3 bg-light h-100"><h6 class="fw-bold text-dark">2. モジュール化</h6><p class="small text-secondary mb-0">長文は <code>![章](./ch1.md)</code> で分割管理します。</p></div></div>
  <div class="col-md-4"><div class="p-3 border rounded-3 bg-light h-100"><h6 class="fw-bold text-dark">3. バージョン管理</h6><p class="small text-secondary mb-0">内蔵 Git（<code>⌃⌘3</code>）で Diff 確認とスナップショット復元を行います。</p></div></div>
</div>

</div>
</article>
</section>

<section class="ms-doc-section" markdown="1">
## 4. Preview カーソル挿入＆フローティングバー操作（macOS）

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/strength_02_live_preview.jpg' | relative_url }}" alt="4. Preview カーソル挿入＆フローティングバー操作（macOS）" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

- **ワンクリック挿入**：書式ツールバーの **段組みアイコン**、またはメニュー **書式 → Markdown2 段組みレイアウト** を選ぶと、現在の Preview カーソル位置にテンプレートが即座に挿入されます。
- **Preview 上部フローティングバー**：段組み領域をクリックすると上部に専用操作バーが表示されます。
  - 比率切替：`[1:1]` `[4:6]` `[6:4]` `[3:7]`
  - 垂直揃え：`[上揃え]` `[中央]` `[下揃え]`
  - スタイル：`[区切り線]` `[カード]`
  - 構造変更：`[+ 段を追加]` `[- 段を削除]` `[段組み解除]`
- **コードブロック内 `|||` の保護**：段の中にフェンスコードブロック（```` ``` ````）があり、その中に `|||` 文字列が含まれていてもカラム区切りとして誤認識しません。
- **目次ツリー自動連動**：段組み内部に記述した見出し（`###`、`####`）も左の目次ツリー（`⌃⌘2`）へ自動で反映されます。

---

[← 前へ：2.1 画像サイズ・配置・比率・キャプション]({{ '/jp/syntax/extended/01-image-layout.html' | relative_url }}) | [拡張記法の概要]({{ '/jp/syntax/extended/index.html' | relative_url }}) | [次へ：2.3 コールアウト強調ボックス（`:::callout`） →]({{ '/jp/syntax/extended/03-callouts.html' | relative_url }})

</div>
</section>
