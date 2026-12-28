---
layout: docs
title: "1.2 リスト・チェックリスト・多色引用ブロック・水平区切り線"
section: 標準 Markdown 記法
version: MarkSketch v1.1.1
---

# 1.2 リスト・チェックリスト・引用ブロック・水平区切り線

<section class="ms-doc-section" markdown="1">
## 1. 箇条書きリスト（`-`、`*`、`+`） — 1階層完全対応

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/thumb_syntax_lists_quotes.jpg' | relative_url }}" alt="1. 箇条書きリスト（-、、+） — 1階層完全対応" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

`-`、`*`、`+` のいずれかの後ろに半角スペースを入れて項目を列挙します。

```markdown
- りんご
- バナナ
- さくらんぼ
```

- りんご
- バナナ
- さくらんぼ

</div>
</section>

<section class="ms-doc-section" markdown="1">
## 2. 番号付きリスト（`1.`、`2.`、...） — 1階層完全対応

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/manual_02_editing.jpg' | relative_url }}" alt="2. 番号付きリスト（1.、2.、...） — 1階層完全対応" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

数字の後ろにピリオド（`.`）または閉じ括弧（`)`）を付けて番号リストを作成します。最初の項目の番号を変えると、指定した開始番号（`start`）から連番が続きます。

```markdown
1. 要件定義
2. 設計および実装
3. テストおよび公開
```

1. 要件定義
2. 設計および実装
3. テストおよび公開

> **補足（一部対応）**：現在の MarkSketch エンジンパーサーは1階層リストを基準にレンダリングし、スペースインデントによる2〜3階層のネストリストは同一階層へフラット化されます。

</div>
</section>

<section class="ms-doc-section" markdown="1">
## 3. タスクチェックリスト（GFM Task List） — 双方向クリック対応

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/thumb_syntax_lists_quotes.jpg' | relative_url }}" alt="3. タスクチェックリスト（GFM Task List） — 双方向クリック対応" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

`- [ ]`（未完了）または `- [x]`（完了）形式でチェックボックスを作成します。  
**MarkSketch の Preview 画面でチェックボックスをクリックすると、原文 Markdown の `[ ]` ⇔ `[x]` が該当行へ正確に自動反映**されます。

```markdown
- [x] Markdown 基本記法の整理
- [x] MarkSketch 対応状況の確認
- [ ] MarkSketch 拡張記法（Markdown2）の習得
```

- [x] Markdown 基本記法の整理
- [x] MarkSketch 対応状況の確認
- [ ] MarkSketch 拡張記法（Markdown2）の習得

</div>
</section>

<section class="ms-doc-section" markdown="1">
## 4. 引用ブロック（Blockquotes） — 完全対応

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/strength_02_live_preview.jpg' | relative_url }}" alt="4. 引用ブロック（Blockquotes） — 完全対応" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

行頭に `>` を付けて引用文を記述します。引用ブロック内部に見出し・リスト・コードブロック、さらに `>>` による **ネスト引用** まで再帰的に対応しています。

```markdown
> 良いドキュメントはコードと同じくらい読みやすくあるべきです。
>
> > ネストされた引用ブロックも再帰的に対応しています。
```

> 良いドキュメントはコードと同じくらい読みやすくあるべきです。
>
> > ネストされた引用ブロックも再帰的に対応しています。

> **ヒント**：タイトル付きの強調ボックスは [2.3 コールアウト強調ボックス（`:::callout`）]({{ '/jp/syntax/extended/03-callouts.html' | relative_url }}) を、複数カラーを1行ずつ連続して組み合わせたい場合は下記の **多色カラー `>` 引用ブロック（`v1.1.1`）** をお使いください。

</div>

<article class="ms-doc-article" markdown="1">
### 4.1 多色カラー `>` 引用ブロック（8色連続混在対応・`v1.1.1`）

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/thumb_syntax_lists_quotes.jpg' | relative_url }}" alt="4.1 多色カラー > 引用ブロック（8色連続混在対応・v1.1.1）" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

`>` の直後に `[!色名]` タグを付けることで、**8つのセマンティックカラー（`primary`、`secondary`、`info`、`success`、`warning`、`danger`、`tip`、`note`）** を空行なしでそのまま連続して混在記述できます。新しい `[!色名]` が現れるたびに自動で別のカラーボックスへ分離レンダリングされます。

</div>
</div>

<div class="ms-doc-article-wide" markdown="1">

```markdown
> 通常の標準引用文です。
> [!primary] 重要目標をブルー（Primary）で強調します。
> [!secondary] 補足説明（Secondary）を添えます。
> [!info] 参考情報（Info）です。
> [!success] すべての検証を通過しました（Success）。
> [!warning]
> 1つ目の注意事項
> 2つ目の注意事項（複数行の継続記述に対応）
> [!danger] 直ちに確認が必要な危険（Danger）項目です。
> [!tip] 実践的な活用ヒント（Tip）です。
> [!note] 補足メモ（Note）です。
```

- **書式ツールバーのカラードロップダウン**：上部ツールバーの引用ボタンをクリックすると、標準の `>` と8色カラードットメニューからワンクリックで挿入でき、既存引用の色変更も即座に行えます。
- **エイリアス互換（大文字・小文字不問）**：`[!warn]` → `warning`、`[!caution]` / `[!error]` → `danger`、`[!important]` → `note`
- **全プラットフォーム・全モード一貫対応**：macOS・Windows・iOS・Android すべての Preview、Code ハイライト、16:9 スライド発表、Quick Look、HTML エクスポートでライト／ダークテーマに合わせて自動描画されます。

</div>
</article>
</section>

<section class="ms-doc-section" markdown="1">
## 5. 水平区切り線（Horizontal Rules） — 完全対応

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/thumb_syntax_headings_format.jpg' | relative_url }}" alt="5. 水平区切り線（Horizontal Rules） — 完全対応" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

単独行に `-`、`*`、`_` のいずれかを3文字以上並べると水平線（`<hr>`）が描かれます。

```markdown
---
***
___
```

- **Preview リアルタイム変換**：Preview 編集中に空行へ `---` と入力して `Enter` を押すと、即座に水平区切り線へ変換されます。

---

[← 前へ：1.1 見出し・段落・テキスト強調]({{ '/jp/syntax/standard/01-headings-emphasis.html' | relative_url }}) | [基本記法の概要]({{ '/jp/syntax/standard/index.html' | relative_url }}) | [次へ：1.3 リンク・基本画像・テーブル →]({{ '/jp/syntax/standard/03-links-images-tables.html' | relative_url }})

</div>
</section>
