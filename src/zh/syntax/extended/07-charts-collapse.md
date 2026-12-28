---
layout: docs
title: "2.7 离线 8 种矢量图表（chart/graph）与折叠手风琴（:::collapse）"
section: "Markdown 语法"
version: MarkSketch v1.1.1
---

# 2.7 离线 8 种矢量图表（`chart`/`graph`）与折叠手风琴（`:::collapse`）

自 `v1.1.1` 起，**macOS · Windows · iOS · Android 全平台** 全面内置不依赖网络与 JavaScript CDN、100% 离线纯矢量 SVG 渲染的 **8 种数据图表**，以及可将冗长解析、练习答案、日志代码与 FAQ 优雅收拢的 **Markdown2 折叠手风琴（`:::collapse`）**。

<section class="ms-doc-section" markdown="1">
## 1. 离线 8 种矢量数据图表（```` ```chart ```` / ```` ```graph ````）

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/strength_04_charts_media.jpg' | relative_url }}" alt="1. 离线 8 种矢量数据图表（ chart / graph ）" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

在 ```` ```chart ```` 或 ```` ```graph ```` 围栏代码块中用直观的键值对写下数据，MarkSketch 原生图表引擎即刻将其绘制为 **100% 离线纯矢量 SVG**。

- **专用 Chart 工具栏菜单**：点击顶部格式工具栏的 **图表下拉菜单**，一键插入 8 种标准图表模板。
- **Preview 原地编辑与即时刷新**：点击已渲染图表右上角的 **编辑（Edit）** 按钮，无需切回源码模式即可调整数值并点击 **应用（Apply）** 实时刷新。
- **主题与全格式导出联动**：自动匹配 4 套浅色/深色主题调色板，并在 **独立 HTML、文档 PDF、16:9 幻灯片演示、PowerPoint（`.pptx`）与 Microsoft Word（`.docx` 自动转为数据表）** 中完整保留。

</div>

<article class="ms-doc-article" markdown="1">
### 支持的 8 种图表类型

<div class="ms-doc-article-wide" markdown="1">

#### 1. 竖向柱状图（`type: bar`）— 单系列/多系列分组对比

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

#### 2. 横向条形图（`type: hbar`）— 模型评测与排名对比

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

#### 3. 折线图（`type: line`）— 时间序列趋势对比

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

#### 4. 面积图（`type: area`）— 累计趋势与体量可视化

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

#### 5. 饼图（`type: pie`）— 分类占比（%）与图例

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

#### 6. 环形图（`type: donut`）— 中心合计值与图例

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

#### 7. 雷达图（`type: radar`）— 多维度多系列能力对比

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

#### 8. 散点图（`type: scatter`）— `(x, y)` 二维坐标分布分析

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
## 2. Markdown2 折叠手风琴（`:::collapse` / `:::details`）

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/syntax_extended_banner.jpg' | relative_url }}" alt="2. Markdown2 折叠手风琴（:::collapse / :::details）" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

将长篇推导过程、练习题参考答案、日志片段或常见问题（FAQ）优雅折叠，阅读时按需点击展开，保持页面清爽聚焦。

</div>

<article class="ms-doc-article" markdown="1">
### 支持的 3 种写法

<div class="ms-doc-article-wide" markdown="1">

```markdown
<!-- 1. 简洁默认写法（初始收起） -->
:::collapse 查看练习题答案
参考答案是 **42**。内部完整支持列表、表格、数学公式与代码块等所有 Markdown 语法。
:::

<!-- 2. 花括号属性写法（使用 open 指定默认展开） -->
:::collapse{title="详细架构说明" open}
- 添加 `open` 属性后，打开文档时该折叠块默认处于展开状态。
- 在 Preview 画面中点击标题栏即可自由展开或收起。
:::

<!-- 3. :::details 别名写法 -->
:::details 参考资料与文献来源
为习惯标准 `<details>` 标签的用户同步提供 `:::details` 别名，行为完全一致。
:::
```

</div>
</article>

<article class="ms-doc-article" markdown="1">
### 所见即所得编辑、无损往返与全格式兼容导出

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/git/promo_git_github_sync.jpg' | relative_url }}" alt="所见即所得编辑、无损往返与全格式兼容导出" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **Preview 点击切换与原地编辑**：在 Preview 中点击折叠栏标题即可展开或收起；解除编辑锁后，可直接在 Preview 中所见即所得地修改标题与折叠内容。
- **无损源码往返（Lossless Round-Trip）**：在 Preview 编辑并保存后，原始的 `:::collapse` / `:::collapse{title="..." open}` / `:::details` 语法与 `open` 属性均完整保留，绝不丢失。
- **GitHub 兼容标准 Markdown 自动转换**：执行 **文件 → 导出 → GitHub 兼容标准 Markdown（`.md`）** 时，自动转换为 GitHub 与 Notion 原生支持的 `<details><summary>标题</summary> ... </details>`。
- **PowerPoint（`.pptx`）· Word（`.docx`）· PDF · HTML 结构保留**：导出至办公文档与演示文稿时，折叠块的标题与内容同样保持清晰可读的层次结构。

</div>
</div>

<div class="ms-doc-article-wide" markdown="1">

[← 上一篇：2.6 Mermaid 图表与统一媒体嵌入]({{ '/zh/syntax/extended/06-mermaid-youtube.html' | relative_url }}) | [扩展语法概览]({{ '/zh/syntax/extended/' | relative_url }}) | [下一篇：特色矢量批注功能（.mkink） →]({{ '/zh/annotation/' | relative_url }})

</div>
</article>
</section>
