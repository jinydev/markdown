---
layout: docs
title: "2.7 オフライン8種チャート & 折りたたみ (:::collapse)"
---

# 2.7 オフライン 8 種ベクターチャート (`chart`/`graph`) & 折りたたみアコーディオン (`:::collapse`)

`v1.1.1` より全4プラットフォーム（macOS・Windows・iOS・Android）で、100% オフラインの純粋ベクター SVG チャート 8 種と Markdown2 折りたたみアコーディオンが利用できます。

## 1. オフライン 8 種ベクターチャート（` ```chart ` / ` ```graph `）
専用チャートツールバーメニューからワンクリック挿入でき、プレビュー上でインライン編集・即座に適用（Edit/Apply）できます。
- 対応 8 種：**棒 (`bar`)・横棒 (`hbar`)・折れ線 (`line`)・面 (`area`)・円 (`pie`)・ドーナツ (`donut`)・レーダー (`radar`)・散布図 (`scatter`)**

````markdown
```chart
type: bar
title: Quarterly Performance
labels: Q1, Q2, Q3, Q4
series:
  - Actual: 68, 82, 91, 108
  - Target: 65, 78, 88, 100
```
````

## 2. 折りたたみアコーディオン（`:::collapse` / `:::details`）
WYSIWYG プレビューでの開閉トグル・ロスレス往復編集に対応し、GitHub 互換 `.md` 書き出し時に標準 `<details><summary>` へ自動変換されます。

```markdown
:::collapse 解答を見る
内部にリスト・表・数式・コードを自由に記述できます。
:::

:::collapse{title="初期展開セクション" open}
`open` 属性を付けると最初から開いた状態で表示されます。
:::
```
