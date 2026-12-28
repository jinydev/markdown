---
layout: docs
title: "1.1 見出し・段落・テキスト強調"
section: 標準 Markdown 記法
version: MarkSketch v1.1.1
---

# 1.1 見出し・段落・テキスト強調

<section class="ms-doc-section" markdown="1">
## 1. 見出し（Headings） — 完全対応

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/thumb_syntax_headings_format.jpg' | relative_url }}" alt="1. 見出し（Headings） — 完全対応" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

`#` 記号を1個から6個まで並べて文書の階層構造を定義します。`#` の後ろには必ず半角スペースを1つ入れます。

```markdown
# 見出し 1 (H1)
## 見出し 2 (H2)
### 見出し 3 (H3)
#### 見出し 4 (H4)
##### 見出し 5 (H5)
###### 見出し 6 (H6)
```

- **ショートカット**：`⌘1` 〜 `⌘6`（Windows Preview は `Ctrl+1` 〜 `Ctrl+6`）で現在行の見出しレベルを即座に設定できます。
- **自動目次連携**：MarkSketch はすべての見出しをリアルタイム解析して左の **目次ツリー（`⌃⌘2`）** に階層表示し、行番号モード（`⌥⌘L`）では各見出し横に **折りたたみ／展開（`-` / `+`）** ボタンを表示します。
- **注意**：下線型（Setext）見出し（`===`、`---`）には対応しておらず、`---` は水平区切り線として解釈されます。常に ATX（`#`）形式をお使いください。

</div>
</section>

<section class="ms-doc-section" markdown="1">
## 2. 段落および改行 — 完全対応

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/manual_02_editing.jpg' | relative_url }}" alt="2. 段落および改行 — 完全対応" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

- **新しい段落**：文章の間に **空行を1行** 入れると新しい段落（`<p>`）に分かれます。
- **段落内改行**：空行を入れず次の行へ続けて書くと `<br />` で改行されます。
- **Preview 編集**：Preview モードで `Enter` を押すと自然に新しい段落が作成されます。

```markdown
最初の段落です。
同じ段落の中で改行されます。

空行を入れると2番目の段落が始まります。
```

</div>
</section>

<section class="ms-doc-section" markdown="1">
## 3. テキスト強調書式（Inline Formatting） — 完全対応

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/strength_02_live_preview.jpg' | relative_url }}" alt="3. テキスト強調書式（Inline Formatting） — 完全対応" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

文章の中で太字・斜体・取り消し線・インラインコードを自由に組み合わせて使えます。

- **太字**：`**太字**` または `__太字__`（`⌘B` / `Ctrl+B`） → **太字**
- **斜体**：`*斜体*` または `_斜体_`（`⌘I` / `Ctrl+I`） → *斜体*
- **太字かつ斜体**：`***太字斜体***` → ***太字斜体***
- **取り消し線（GFM）**：`~~取り消し線~~`（`⇧⌘X` / 書式ツールバー） → ~~取り消し線~~
- **インラインコード**：`` `let value = 42` ``（`⌘E` / `Ctrl+E`） → `let value = 42`

```markdown
**太字** または __太字__
*斜体* または _斜体_
***太字斜体***
~~取り消し線~~
インラインコードは `let value = 42` のようにバッククォートで囲みます。
```

> **実際のレンダリング結果：**  
> **太字** または __太字__ / *斜体* または _斜体_ / ***太字斜体*** / ~~取り消し線~~ / `let value = 42`

> **ヒント**：蛍光ペン強調（`==強調==`）は標準 Markdown ではなく MarkSketch の拡張記法です。詳しくは [2.5 蛍光ペン・数式・Frontmatter]({{ '/jp/syntax/extended/05-highlight-math-yaml.html' | relative_url }}) をご覧ください。

</div>
</section>

<section class="ms-doc-section" markdown="1">
## 4. バックスラッシュエスケープ（`\`） — 完全対応

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/thumb_syntax_math_code.jpg' | relative_url }}" alt="4. バックスラッシュエスケープ（\） — 完全対応" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

Markdown の書式記号を書式として解釈させず **文字そのまま** 表示したい場合は、記号の直前にバックスラッシュ（`\`）を付けます。

```markdown
\*アスタリスクをそのまま表示\*
\# 見出しではないシャープ記号
\| 表の区切りではないパイプ記号
```

**レンダリング結果：**  
\*アスタリスクをそのまま表示\* / \# 見出しではないシャープ記号 / \| 表の区切りではないパイプ記号

- 対応記号 17種：`` \ * _ { } [ ] ( ) # + - . ! ~ $ | = ``

---

[← 基本記法の概要]({{ '/jp/syntax/standard/index.html' | relative_url }}) | [記法ガイドトップ]({{ '/jp/syntax/index.html' | relative_url }}) | [次へ：1.2 リスト・チェックリスト・引用 →]({{ '/jp/syntax/standard/02-lists-quotes.html' | relative_url }})

</div>
</section>
