---
layout: docs
title: "1.4 コードブロック・Raw HTML"
section: 標準 Markdown 記法
version: MarkSketch v1.1.1
---

# 1.4 コードブロック・Raw HTML

<section class="ms-doc-section" markdown="1">
## 1. フェンスコードブロック（Fenced Code Blocks） — 完全対応

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/thumb_syntax_math_code.jpg' | relative_url }}" alt="1. フェンスコードブロック（Fenced Code Blocks） — 完全対応" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

バッククォート3つ（```` ``` ````）またはチルダ3つ（`~~~`）でコードを囲みます。開始行の後ろに言語名（`swift`、`python`、`javascript`、`typescript`、`bash`、`json`、`html`、`css`、`sql` 等）を指定すると、**オフラインのシンタックスハイライト**と言語バッジが適用されます。

````markdown
```swift
struct Greeting {
    let message = "Hello, MarkSketch!"
}
```
````

**実際のレンダリング結果：**

```swift
struct Greeting {
    let message = "Hello, MarkSketch!"
}
```

- **ショートカット**：`⌥⌘K`（書式ツールバーのコードブロックアイコン）
- **コードブロックの折りたたみ**：行番号モード（`⌥⌘L`）をオンにすると、長いコードブロック左側の `-` / `+` ボタンでコード部分だけを折りたためます。
- **注意**：半角スペース4つのインデントコードブロックには対応していないため、常にフェンスコードブロック（```` ``` ````）をお使いください。

</div>
</section>

<section class="ms-doc-section" markdown="1">
## 2. Raw HTML インラインおよびブロック — 完全対応（XSS 自動防御）

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/course_03_developer.jpg' | relative_url }}" alt="2. Raw HTML インラインおよびブロック — 完全対応（XSS 自動防御）" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

標準 Markdown だけでは表現しづらい `<kbd>`、`<u>`、`<sup>`、`<sub>`、`<details>`、`<summary>` などの HTML タグを本文へ直接記述できます。

MarkSketch はレンダリング前に `<script>` タグ、`onclick=` / `onerror=` などのイベントハンドラー、`javascript:` URL を自動除去（サニタイズ）して安全に表示します。

```markdown
保存ショートカットは <kbd>⌘</kbd> + <kbd>S</kbd> で、水の化学式は H<sub>2</sub>O、2<sup>10</sup> = 1024 です。

<details>
<summary>開いて補足説明を見る</summary>
HTML の details ブロックも Preview や HTML / PDF エクスポートでそのまま動作します。
</details>
```

**実際のレンダリング結果：**

保存ショートカットは <kbd>⌘</kbd> + <kbd>S</kbd> で、水の化学式は H<sub>2</sub>O、2<sup>10</sup> = 1024 です。

<details>
<summary>開いて補足説明を見る</summary>
HTML の details ブロックも Preview や HTML / PDF エクスポートでそのまま動作します。
</details>

</div>
</section>

<section class="ms-doc-section" markdown="1">
## 次のステップ：MarkSketch 拡張記法（Markdown2）

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/syntax_extended_banner.jpg' | relative_url }}" alt="次のステップ：MarkSketch 拡張記法（Markdown2）" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

標準 Markdown の制約（画像サイズ・配置・比率、左右段組みレイアウト、コールアウト強調枠、文書分割・結合、蛍光ペン、オフライン数式、Mermaid、8種チャート、折りたたみ、YAML Frontmatter）を解決する MarkSketch 独自の記法は **[2. 拡張記法（Markdown2）の概要]({{ '/jp/syntax/extended/index.html' | relative_url }})** で詳しく解説しています。

---

[← 前へ：1.3 リンク・基本画像・テーブル]({{ '/jp/syntax/standard/03-links-images-tables.html' | relative_url }}) | [記法ガイドトップ]({{ '/jp/syntax/index.html' | relative_url }}) | [次へ：2. 拡張記法（Markdown2）の概要 →]({{ '/jp/syntax/extended/index.html' | relative_url }})

</div>
</section>
