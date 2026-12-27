---
layout: docs
title: "2.7 Offline 8-Type Charts & Collapsible Accordions"
---

# 2.7 Offline 8-Type Vector Charts (`chart`/`graph`) & Collapsible Accordions (`:::collapse`)

Available across **macOS, Windows, iOS, and Android (`v1.1.1`)**, MarkSketch renders 8 quantitative chart families **100% offline as pure vector SVG** and introduces native Markdown2 **collapsible accordion blocks** with lossless WYSIWYG editing and GitHub export.

---

## 1. 8-Type Offline Vector Charts (` ```chart ` / ` ```graph `)

Write clean, human-readable data inside a ` ```chart ` (or ` ```graph `) fenced block to render crisp vector SVG charts with zero external JS or CDN dependencies.

- **Dedicated Chart Toolbar Menu**: Insert any of the 8 chart templates in one click from the formatting toolbar's **Chart** dropdown.
- **Inline Edit / Apply in Preview**: Hover over any rendered chart and click **Edit** to tweak values right inside Preview and click **Apply** to re-render immediately.
- **Theme & Export Fidelity**: Automatically adapts to Light/Dark themes and exports cleanly to Standalone HTML, Document PDF, 16:9 Slides, **PowerPoint (`.pptx`)**, and **Microsoft Word (`.docx` data tables)**.

### Supported 8 Chart Types

| Type | Keyword | Best For |
| :--- | :--- | :--- |
| **Vertical Bar** | `type: bar` | Single or grouped multi-series category comparison |
| **Horizontal Bar** | `type: hbar` | Ranked benchmarks and long category labels |
| **Line** | `type: line` | Multi-series trends over time |
| **Area** | `type: area` | Cumulative volume and stacked growth curves |
| **Pie** | `type: pie` | Proportions with automatic percentages & legend |
| **Donut** | `type: donut` | Composition with centered total & legend |
| **Radar** | `type: radar` | Multi-axis capability / evaluation comparison |
| **Scatter** | `type: scatter` | `(x, y)` correlation and latency-vs-quality plots |

### Copy-Paste Examples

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

```chart
type: pie
title: Platform Share
data:
  macOS: 42
  Windows: 28
  iPadOS: 18
  Android: 12
```

```chart
type: donut
title: Research Time Breakdown
data:
  Writing: 40
  Experiments: 30
  Reading: 20
  Presentation: 10
```

```chart
type: radar
title: System Evaluation
labels: Speed, Accuracy, Usability, Offline, Security
series:
  - v1.1: 92, 95, 90, 100, 96
  - v1.0: 78, 84, 80, 90, 85
```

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

---

## 2. Markdown2 Collapsible Accordion (`:::collapse` / `:::details`)

Keep FAQs, answer keys, long code snippets, and appendix notes tidy with interactive collapsible sections.

### Supported Syntax Variants

```markdown
:::collapse Click to reveal answer
The answer is **42**. You can include lists, tables, math, and code blocks inside.
:::

:::collapse{title="Expanded Architecture Notes" open}
Add the `open` flag to render the accordion expanded by default when opening the document.
:::

:::details Additional References
The `:::details` alias works identically to `:::collapse`.
:::
```

### WYSIWYG Toggle, Lossless Round-Trip & GitHub Export
- **Interactive Preview Toggle**: Click any accordion header in Preview to expand or collapse, and edit both the title and body directly in WYSIWYG mode.
- **Lossless Round-Trip**: Editing in Preview preserves your exact `:::collapse` / `:::collapse{title="..." open}` / `:::details` syntax without stripping attributes.
- **GitHub `<details><summary>` Export**: Exporting to **GitHub-Compatible `.md`** automatically converts every collapse block into standard `<details><summary>Title</summary> ... </details>` markup.
- **PPTX & DOCX Preservation**: Exported PowerPoint slides and Word documents keep collapse headers and body content cleanly structured.

---

[← Previous: 2.6 Offline Mermaid & Unified Media Embeds](./06-mermaid-youtube.html) | [Extended Overview](./index.html)
