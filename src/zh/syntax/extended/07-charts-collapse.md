---
layout: docs
title: "2.7 8 类离线矢量图表与折叠手风琴 (:::collapse)"
---

# 2.7 8 类离线矢量图表（`chart`/`graph`）与折叠手风琴（`:::collapse`）

`v1.1.1` 全四大平台（macOS · Windows · iOS · Android）原生支持纯离线 SVG 矢量图表与无损折叠块。

## 1. 8 类离线矢量图表（` ```chart ` / ` ```graph `）
通过工具栏专属图表菜单一键插入，并在预览中内联编辑与实时应用（Edit/Apply）：
- 支持类型：**柱状图 (`bar`)、横向条形图 (`hbar`)、折线图 (`line`)、面积图 (`area`)、饼图 (`pie`)、环形图 (`donut`)、雷达图 (`radar`)、散点图 (`scatter`)**。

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

## 2. Markdown2 折叠手风琴（`:::collapse` / `:::details`）
支持预览点击展开/收起、无损双向编辑，并在导出 GitHub 兼容 `.md` 时自动转换为标准 `<details><summary>`。

```markdown
:::collapse 查看答案
支持在折叠块中嵌入列表、表格、公式与代码块。
:::

:::collapse{title="默认展开说明" open}
添加 `open` 属性即可在打开文档时默认展开。
:::
```
