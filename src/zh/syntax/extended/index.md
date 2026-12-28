---
layout: docs
title: "2. 扩展语法（MarkSketch 原生 · Markdown2）概览"
section: "Markdown 语法"
version: MarkSketch v1.1.1
compatibility: CommonMark/GFM 100% 向下兼容 + 自动导出 GitHub 标准 Markdown
---

# 2. 扩展语法（MarkSketch 原生 · Markdown2）

**扩展语法（Markdown2）** 是 MarkSketch 为课程讲义、技术文档与分析报告专门打造的出版级语法体系，补齐了标准 Markdown 在排版布局与可视化表达上的短板。

> **Markdown2 三大设计原则**
> 1. **100% 向下兼容标准语法**：不改动任何既有 CommonMark / GFM 写法，现有文档零成本迁移。
> 2. **统一的 `{...}` 属性语法与直观可视化编辑**：图片、多栏、折叠块等均遵循一致的 `{key=value shorthand}` 约定；在 macOS Preview 中还可直接拖拽和点击工具栏所见即所得调节。
> 3. **对外分享无厂商锁定（No Vendor Lock-in）**：一键执行 **导出为 GitHub 兼容标准 Markdown（`.md`）**，即可自动转换为在 GitHub、Notion 中清晰显示的标准格式。

---

## 1. Markdown2 核心扩展能力一览

### 1. 图片尺寸、对齐、比例与图注（`![说明](./img/a.png){w=60% center}`）
- 简洁指定宽度、对齐、阴影、圆角与图注；导出至 GitHub 时自动转为 `<p align="center"><img ...></p>`。
- 支持将两张对比图并排置于同一行（`{w=48%}`），并兼容读取 Obsidian 尺寸写法（`![说明|480x320](./a.png)`，Apple 引擎）。

### 2. 多栏布局（`:::columns{ratio=4:6 divider}` + `|||`）
- 轻松实现 2–4 栏左右分栏与卡片式排版；导出 GitHub 时自动转换为标准 HTML `<table>`。

### 3. 5 种提示框（`:::callout{tip title="提示"}` · 向下兼容）
- 支持 `note`、`info`、`tip`、`warning`、`danger` 五类强调框，导出 GitHub 时自动转为官方 `> [!TIP]` Alerts 语法。（`v1.1.1` 新文档更推荐使用标准 8 色 `> [!颜色]` 引用块）

### 4. 模块化文档包含（`![第1章](./ch1.md)`）
- 将拆分为多个 `.md` 文件的长篇文稿在主文档中内联展开预览，并可按 `⇧⌘M` 一键合并导出为单文件 `.md`。

### 5. 荧光高亮、离线 MathML 数学公式与 YAML Frontmatter
- 支持 `==高亮重点==` 黄色荧光笔、Zero-CDN 离线 `$E=mc^2$` / `$$ ... $$` LaTeX→MathML 公式，以及顶部 `--- ... ---` 极简灰底元数据卡片。

### 6. 离线 6 种 Mermaid 图表与统一 `![]()` 媒体嵌入（YouTube · MP4 · MP3）
- 无需联网即可将 `flowchart`、`sequenceDiagram`、`stateDiagram-v2`、`mindmap`、`pie`、`erDiagram` 渲染为锐利矢量 SVG；使用统一的 `![]()` 语法即可内联播放图片、YouTube、外部/本地视频（`.mp4`、`.webm`、`.mov`、`.m4v`、`.ogv`）与音频（`.mp3`、`.wav`、`.m4a`、`.ogg`、`.aac`、`.flac`、`.opus`），并支持本地 Byte-Range 流畅拖拽进度。

### 7. 离线 8 种矢量数据图表（```` ```chart ```` / ```` ```graph ````）与折叠手风琴（`:::collapse`）
- 100% 离线纯矢量 SVG 渲染柱状图（`bar`）、条形图（`hbar`）、折线图（`line`）、面积图（`area`）、饼图（`pie`）、环形图（`donut`）、雷达图（`radar`）与散点图（`scatter`），配套专用 Chart 工具栏模板与 Preview 原地编辑（Edit/Apply）。
- `:::collapse 标题`、`:::collapse{title="标题" open}`、`:::details` 折叠手风琴支持 Preview 点击展开/收起、无损往返编辑，并自动导出为 GitHub `<details><summary>`。

---

## 2. 各平台扩展语法支持范围

### macOS · iPad · iPhone（共享 MarkSketch 核心引擎）
- 完整支持 **全部核心 Markdown2**、**子文档包含（`![标题](./sub.md)`）**、**Obsidian `|WxH` 图片读取** 以及 **GitHub 兼容导出（永久免费）**。
- macOS 桌面端还完整提供 **Preview 拖拽调图、多栏浮动控制栏、选区拆分文件（`⌥⌘E`）、按标题自动拆分与合并单文件 `.md` 导出（`⇧⌘M`）**。

### Windows（`MarkSketch.Core` C#）
- 支持 **核心 Markdown2**（`w=`、`center`、`shadow`、`rounded`、`caption=`、`:::columns`、`:::callout`、`:::collapse`、`chart`、`==`、`$$`、Frontmatter）、**子文档包含（`![标题](./sub.md)`）** 渲染以及 **GitHub 兼容导出（永久免费）**。

### Android（`com.markquill.app.core` 纯 Java）
- 支持 **核心 Markdown2**（`w=`、`center`、`right`、`shadow`、`border`、`round/radius`、`caption=`、`:::columns`、`:::callout`、`:::collapse`、`chart`、`==`、`$$`、Frontmatter）以及 **GitHub 兼容导出（永久免费）**。
- *（子文档包含 `![标题](./sub.md)` 将在后续版本逐步扩展）*

---

## 3. 扩展语法分篇详解
1. [2.1 图片尺寸、对齐、比例与图注（`{...}`）]({{ '/zh/syntax/extended/01-image-layout.html' | relative_url }})
2. [2.2 多栏布局（`:::columns` + `|||`）]({{ '/zh/syntax/extended/02-columns.html' | relative_url }})
3. [2.3 提示框（`:::callout` 兼容说明）]({{ '/zh/syntax/extended/03-callouts.html' | relative_url }})
4. [2.4 模块化文档拆分与内联合并（`![标题](./文件.md)`）]({{ '/zh/syntax/extended/04-includes.html' | relative_url }})
5. [2.5 荧光高亮、离线数学公式、Frontmatter 与 GitHub 兼容转换]({{ '/zh/syntax/extended/05-highlight-math-yaml.html' | relative_url }})
6. [2.6 离线 Mermaid 图表（6 种）与统一 `![]()` 媒体嵌入]({{ '/zh/syntax/extended/06-mermaid-youtube.html' | relative_url }})
7. [2.7 离线 8 种矢量图表（`chart`/`graph`）与折叠手风琴（`:::collapse`）]({{ '/zh/syntax/extended/07-charts-collapse.html' | relative_url }})

---

[← 语法指南首页]({{ '/zh/syntax/' | relative_url }}) | [查看标准语法]({{ '/zh/syntax/standard/' | relative_url }}) | [下一篇：2.1 图片尺寸、对齐与图注 →]({{ '/zh/syntax/extended/01-image-layout.html' | relative_url }})
