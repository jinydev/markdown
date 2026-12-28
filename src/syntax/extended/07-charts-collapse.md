---
layout: docs
title: "2.7 Offline 8-Type Vector Charts & Collapsible Accordions"
section: Syntax Guide
version: MarkSketch v1.1.1
---

# 2.7 Offline 8-Type Vector Charts (`chart`/`graph`) & Collapsible Accordions (`:::collapse`)

Starting in **`v1.1.1`** across **macOS, Windows, iOS/iPadOS, and Android**, MarkSketch renders **8 quantitative chart types 100% offline as pure vector SVG**—with zero internet or JavaScript CDN—and adds native Markdown2 **collapsible accordions (`:::collapse`)** to keep long explanations, answer keys, logs, and FAQs tidy.

<section class="ms-doc-section" markdown="1">
## 1. Offline 8-Type Vector Charts (` ```chart ` / ` ```graph `)

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/strength_04_charts_media.jpg' | relative_url }}" alt="1. Offline 8-Type Vector Charts ( chart / graph )" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

Write concise key-value datasets inside a ` ```chart ` or ` ```graph ` fenced code block and MarkSketch's native charting engine renders crisp, publication-ready **pure vector SVG** completely offline.

- **Dedicated Chart Toolbar Menu**: Insert ready-to-edit templates for all 8 chart types in one click from the formatting toolbar's **Chart** dropdown.
- **Inline Edit & Apply in Preview**: Hover over any rendered chart and click **Edit** to adjust data right inside Preview, then click **Apply** to re-render immediately without leaving Preview mode.
- **Theme & Export Fidelity**: Automatically harmonizes colors across all 4 Light/Dark themes and exports cleanly into **Standalone HTML, Document PDF, 16:9 Slide Presentation, PowerPoint (`.pptx`), and Microsoft Word (`.docx` formatted data tables)**.

</div>

<article class="ms-doc-article" markdown="1">
### Eight Supported Chart Types

<div class="ms-doc-article-wide" markdown="1">

#### 1. Vertical Bar Chart (`type: bar`) — Single & Multi-Series Grouped Comparison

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

#### 2. Horizontal Bar Chart (`type: hbar`) — Model Benchmarks & Rankings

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

#### 3. Line Chart (`type: line`) — Time-Series Trend Comparison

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

#### 4. Area Chart (`type: area`) — Cumulative Volume & Growth Curves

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

#### 5. Pie Chart (`type: pie`) — Category Share (%) with Legend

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

#### 6. Donut Chart (`type: donut`) — Centered Total & Legend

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

#### 7. Radar Chart (`type: radar`) — Multi-Axis Multi-Series Evaluation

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

#### 8. Scatter Plot (`type: scatter`) — `(x, y)` Correlation Analysis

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
## 2. Markdown2 Collapsible Accordions (`:::collapse` / `:::details`)

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/syntax_extended_banner.jpg' | relative_url }}" alt="2. Markdown2 Collapsible Accordions (:::collapse / :::details)" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

Fold detailed derivations, exercise answer keys, log outputs, and FAQs cleanly until readers click to expand them.

</div>

<article class="ms-doc-article" markdown="1">
### Three Supported Syntax Variants

<div class="ms-doc-article-wide" markdown="1">

```markdown
<!-- 1. Concise shorthand syntax (collapsed by default) -->
:::collapse Reveal Exercise Answer
The answer is **42**. Lists, tables, equations, and fenced code blocks all work cleanly inside.
:::

<!-- 2. Braced attribute syntax (add open to expand by default) -->
:::collapse{title="Detailed Architecture Notes" open}
- Adding `open` displays the block expanded by default when opening the document.
- Click the header anytime in Preview to toggle open or closed.
:::

<!-- 3. :::details alias syntax -->
:::details References and Sources
For writers familiar with HTML `<details>`, `:::details` works identically to `:::collapse`.
:::
```

</div>
</article>

<article class="ms-doc-article" markdown="1">
### WYSIWYG Direct Editing, Lossless Round-Trip & Export Compatibility

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/git/promo_git_github_sync.jpg' | relative_url }}" alt="WYSIWYG Direct Editing, Lossless Round-Trip & Export Compatibility" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **Interactive Preview Toggle & Direct Edit**: Click any accordion header in Preview to expand or collapse, and unlock editing to revise both title and body directly in WYSIWYG mode.
- **Lossless Source Round-Trip**: Saving edits made in Preview preserves your exact `:::collapse`, `:::collapse{title="..." open}`, or `:::details` syntax and `open` attribute intact.

</div>
</div>

<div class="ms-doc-article-wide" markdown="1">

- **Automatic GitHub `<details><summary>` Conversion**: Exporting to **GitHub-Compatible Standard Markdown (`.md`)** automatically converts every accordion into standard `<details><summary>Title</summary> ... </details>` HTML supported natively by GitHub and Notion.
- **PowerPoint (`.pptx`), Word (`.docx`), PDF & HTML Fidelity**: All office and web exports retain structured accordion titles and contents cleanly.

[← Previous: 2.6 Offline Mermaid & Unified Media Embeds]({{ '/syntax/extended/06-mermaid-youtube.html' | relative_url }}) | [Extended Overview]({{ '/syntax/extended/' | relative_url }}) | [Next: Live Vector Annotation (`.mkink`) →]({{ '/start/annotation/01-tools-8types.html' | relative_url }})

</div>
</article>
</section>
