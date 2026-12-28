---
layout: docs
title: "2.3 コールアウト強調ボックス（:::callout）"
section: 拡張 Markdown2 記法
version: MarkSketch v1.1.1
---

# 2.3 コールアウト強調ボックス（`:::callout{...}`） *(下位互換専用・`v1.1.1` 以降は `> [!色]` を推奨)*

> **`v1.1.1` 変更のご案内**：`:::callout` は標準 Markdown 記法ではなく引用ブロックと役割が重複するため、**書式ツールバーおよびメニューの挿入項目から整理**されました。新規文書では GitHub・Obsidian とも互換性の高い標準 **[1.2 多色カラー `>` 引用ブロック（`> [!primary]` 〜 `> [!note]`）]({{ '/jp/syntax/standard/02-lists-quotes.html' | relative_url }})** のご利用をおすすめします。既存の `:::callout` 文書は下位互換のため引き続き正常にレンダリングされます。

講義のヒント、重要な案内、注意事項、危険警告メッセージを、色とアイコン付きの **視覚的な強調ボックス** として表現する MarkSketch 拡張記法です。

---

## 1. 基本構造・短縮記法と対応5タイプ

標準の `:::callout{タイプ title="タイトル"}` 形式に加え、波括弧を省いてそのまま書ける **短縮記法（`:::tip タイトル`、`:::warning 注意`、`:::caution`、`:::info`、`:::note`）** にも対応しています。

```markdown
:::callout{タイプ title="カスタムタイトル"}
強調したい本文を記述します（リスト・コード・リンクなど Markdown 記法すべて利用可能）。
:::

<!-- 短縮記法（macOS） -->
:::tip クイック作成のコツ
波括弧なしで `:::tip`、`:::warning`、`:::caution`、`:::info`、`:::note` から直接記述できます。
:::
```

### 対応する5種類のコールアウトタイプ
- **`note`（既定タイトル：参考）** — 補足説明、背景知識 → GitHub 変換 `> [!NOTE]`
- **`info`（既定タイトル：案内）** — 要点案内、ガイド → GitHub 変換 `> [!NOTE]` *(macOS・iPad / iPhone・Windows)*
- **`tip`（既定タイトル：ヒント）** — 実践テクニック、おすすめショートカット → GitHub 変換 `> [!TIP]`
- **`warning`（既定タイトル：注意）** — 間違いやすい点、注意事項 → GitHub 変換 `> [!WARNING]`
- **`danger`（既定タイトル：警告）** — データ損失・セキュリティなど重大警告 → GitHub 変換 `> [!CAUTION]` *(Android は `important`、`caution` エイリアスにも対応)*

- `title="..."` を省略すると、タイプごとの標準日本語タイトルが自動で表示されます。
- **4プラットフォーム共通互換**：`note`、`tip`、`warning`、`danger` の4種は **macOS・Windows・iPad / iPhone・Android** すべてで同じ強調ボックスとしてレンダリングされます（macOS・iPadOS・Windows は `info`、Android は `important` / `caution` エイリアスにも対応し、GitHub 互換エクスポートでは4プラットフォームすべてで GitHub Alerts 記法へ自動変換します）。

---

## 2. 実践的な記述例

```markdown
:::callout{tip title="実践ヒント"}
上部書式ツールバーのアイコンをクリックすると、現在の Preview カーソル位置へレイアウトや要素が即座に挿入されます。
:::

:::callout{warning title="外部エディター編集時の注意"}
VS Code など外部エディターでファイルを更新した場合は、上部ファイル名横の **再読み込み（`⇧⌘R`）** ボタンで最新内容を反映してください。
:::

:::callout{danger title="セキュリティ注意"}
API キーや Personal Access Token（PAT）は決して Markdown 本文へ直書きせず、**環境設定（`⌘,`）** の暗号化ストレージをご利用ください。
:::
```

**MarkSketch レンダリングイメージ：**
<div class="p-3 rounded-3 my-3" style="background: #f0fdf4; border-left: 4px solid #16a34a;">
  <div class="fw-bold small mb-1" style="color: #15803d;">実践ヒント</div>
  <div class="small text-dark">上部書式ツールバーのアイコンをクリックすると、現在の Preview カーソル位置へレイアウトや要素が即座に挿入されます。</div>
</div>

<div class="p-3 rounded-3 my-3" style="background: #fffbeb; border-left: 4px solid #d97706;">
  <div class="fw-bold small mb-1" style="color: #b45309;">外部エディター編集時の注意</div>
  <div class="small text-dark">VS Code など外部エディターでファイルを更新した場合は、上部ファイル名横の <strong>再読み込み（<code>⇧⌘R</code>）</strong> ボタンで最新内容を反映してください。</div>
</div>

<div class="p-3 rounded-3 my-3" style="background: #fef2f2; border-left: 4px solid #dc2626;">
  <div class="fw-bold small mb-1" style="color: #b91c1c;">セキュリティ注意</div>
  <div class="small text-dark">API キーや Personal Access Token（PAT）は決して Markdown 本文へ直書きせず、<strong>環境設定（<code>⌘,</code>）</strong> の暗号化ストレージをご利用ください。</div>
</div>

---

## 3. Preview 編集と外部共有

- **直接編集**：Preview モードでコールアウトボックス内部をクリックして内容をそのまま修正できます。
- **GitHub 互換自動変換**：**ファイル → エクスポート → GitHub 互換標準 Markdown（`.md`）** を実行すると、GitHub 公式 Alerts 記法（`> [!TIP]`、`> [!WARNING]`、`> [!CAUTION]`）へ自動変換されます。
- **軽量な多色カラー `>` 引用ブロック（`v1.1.1`）**：タイトル枠の代わりに標準 `>` 引用だけで `primary`、`secondary`、`info`、`success`、`warning`、`danger`、`tip`、`note` の8色を連続混在させたい場合は、[1.2 多色カラー `>` 引用ブロック]({{ '/jp/syntax/standard/02-lists-quotes.html' | relative_url }}) をご覧ください。

---

[← 前へ：2.2 マルチカラム段組みレイアウト]({{ '/jp/syntax/extended/02-columns.html' | relative_url }}) | [拡張記法の概要]({{ '/jp/syntax/extended/index.html' | relative_url }}) | [次へ：2.4 モジュラー文書分割とインライン結合 →]({{ '/jp/syntax/extended/04-includes.html' | relative_url }})
