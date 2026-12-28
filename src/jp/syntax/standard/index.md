---
layout: docs
title: "1. 基本記法（標準 Markdown）の概要と対応状況"
section: 標準 Markdown 記法
version: MarkSketch v1.1.1
standard: CommonMark / GFM (GitHub Flavored Markdown)
---

# 1. 基本記法（標準 Markdown・CommonMark / GFM）

**基本記法**は、GitHub・Notion・ブログ・Wiki など、ほぼすべての Markdown ツールで**共通して利用される標準記法**です。
MarkSketch は各プラットフォーム独自のネイティブエンジン（**macOS / iPadOS MarkSketch エンジン・Windows C# Core・Android Java Core**）により、標準 Markdown を高速に解析・レンダリングします。

<section class="ms-doc-section" markdown="1">
## MarkSketch 基本記法の対応状況

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/manual_03_syntax.jpg' | relative_url }}" alt="MarkSketch 基本記法の対応状況" loading="lazy">
</figure>

<article class="ms-doc-article" markdown="1">
### 完全対応（全プラットフォーム共通のコア記法）

<div class="ms-doc-article-wide" markdown="1">

#### 見出し・段落・強調

- **ATX 見出し（`#` 〜 `######`）**：日本語・英語対応の固有スラッグ、リアルタイム階層目次ツリー、macOS セクション折りたたみに対応
- **段落／改行**：空行による段落区切り、連続行の `<br />`、Preview での `Enter` 新規段落作成
- **太字（`**text**`、`__text__`）**：`⌘B` / `Ctrl+B` および書式ツールバー
- **斜体（`*text*`、`_text_`）**：`⌘I` / `Ctrl+I` および書式ツールバー
- **取り消し線（`~~text~~`）**：`⇧⌘X` および書式ツールバー
- **インラインコード（`` `code` ``）**：`⌘E` / `Ctrl+E`、HTML 自動エスケープ
- **バックスラッシュエスケープ（`\*`、`\#`、`\|`）**：`` \*_{}[]()#+-.!~$|= `` の17記号に対応

#### リスト・引用・コード・区切り線

- **チェックリスト（GFM `- [ ]`、`- [x]`）**：Preview 上のクリック／タップ切替と原文行番号の双方向同期
- **引用ブロック（`> ...`）**：内部の見出し・リスト・コード・ネスト引用（`>>`）を再帰解析（`v1.1.1` 8色カラー `> [!色]` 対応）
- **フェンスコードブロック（```` ```lang ```` / `~~~`）**：言語バッジおよびシンタックスハイライト・折りたたみ対応
- **水平区切り線（`---`、`***`、`___`）**：Preview でリアルタイムに `<hr>` へ変換

#### リンク・画像・GFM テーブル

- **インラインリンク（`[テキスト](URL)`）**：`⌘K` / `Ctrl+K`、`javascript:` XSS 自動ブロック
- **基本画像（`![代替テキスト](パス)`）**：リモート URL、ローカル相対パス（`./img/`）、macOS の空 `![]()` クリック挿入、統合 `![]()` メディア埋め込み
- **テーブル（GFM Table）**：`:---` / `:---:` / `---:` の左・中央・右揃え、セル内インライン書式、`v1.1.1` Excel / CSV 自動挿入

</div>
</article>

<article class="ms-doc-article" markdown="1">
### 一部対応またはプラットフォーム別の差異

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/platform_01_mac.jpg' | relative_url }}" alt="一部対応またはプラットフォーム別の差異" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **箇条書き／番号付きリスト（`-`、`*`、`+`、`1.`）**：1階層リストは全プラットフォーム完全対応（スペースインデントによる多階層ネストはフラット化処理）
- **Raw HTML（`<details>`、`<kbd>`、`<u>` 等）**：**macOS・iPad / iPhone** では `<script>` / `on*=` のセキュリティサニタイズ後にレンダリング *(Windows・Android では安全性のため HTML エスケープ処理)*

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### 意図的な非対応（標準代替記法を推奨）

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/thumb_syntax_math_code.jpg' | relative_url }}" alt="意図的な非対応（標準代替記法を推奨）" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **Setext 下線見出し（`===` / `---`）**：`---` は水平区切り線として扱うため、`#` 記法のご利用をおすすめします。
- **インデント（スペース4つ）コードブロック**：可読性の高いフェンスコードブロック（```` ``` ````）のご利用をおすすめします。
- **参照形式／自動リンク（`[ホーム][1]`、`<https://...>`）**：インラインリンク `[テキスト](URL)` のご利用をおすすめします。
- **脚注（`[^1]`）**：今後の拡張として検討予定です。

</div>
</div>
</article>
</section>

<section class="ms-doc-section" markdown="1">
## 基本記法の詳細ガイド

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/syntax_hub_hero.jpg' | relative_url }}" alt="基本記法の詳細ガイド" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

1. [1.1 見出し・段落・テキスト強調]({{ '/jp/syntax/standard/01-headings-emphasis.html' | relative_url }})
2. [1.2 リスト・チェックリスト・多色引用・区切り線]({{ '/jp/syntax/standard/02-lists-quotes.html' | relative_url }})
3. [1.3 リンク・基本画像・テーブル・Excel/CSV 表挿入]({{ '/jp/syntax/standard/03-links-images-tables.html' | relative_url }})
4. [1.4 コードブロック・Raw HTML]({{ '/jp/syntax/standard/04-code-html.html' | relative_url }})

---

[← 記法ガイドトップ]({{ '/jp/syntax/index.html' | relative_url }}) | [次へ：1.1 見出し・段落・テキスト強調 →]({{ '/jp/syntax/standard/01-headings-emphasis.html' | relative_url }})

</div>
</section>
