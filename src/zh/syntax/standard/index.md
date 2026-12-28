---
layout: docs
title: "1. 标准语法（CommonMark / GFM）概览与支持详情"
section: "Markdown 语法"
version: MarkSketch v1.1.1
standard: CommonMark / GFM (GitHub Flavored Markdown)
---

# 1. 标准语法（Standard Markdown · CommonMark / GFM）

**标准语法**是 GitHub、Notion、博客与 Wiki 等绝大多数 Markdown 工具 **共同遵循的通用语法规范**。
MarkSketch 在各大平台均内置自主原生解析引擎（**macOS/iPadOS MarkSketch 引擎 · Windows C# Core · Android Java Core**），实现零延迟解析与高清排版渲染。

<section class="ms-doc-section" markdown="1">
## MarkSketch 标准语法支持情况

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/manual_03_syntax.jpg' | relative_url }}" alt="MarkSketch 标准语法支持情况" loading="lazy">
</figure>

<article class="ms-doc-article" markdown="1">
### 完整支持（全平台核心语法）

<div class="ms-doc-article-wide" markdown="1">

#### 标题、段落与文本强调

- **ATX 标题（`#` – `######`）**：支持中文与英文唯一锚点 Slug、实时层级大纲目录树，以及 macOS 章节折叠
- **段落与换行**：空行分段、连续行自动换行（`<br />`）、Preview 模式按 `Enter` 自然分段
- **加粗（`**text**`、`__text__`）**：`⌘B` / `Ctrl+B` 及格式工具栏
- **斜体（`*text*`、`_text_`）**：`⌘I` / `Ctrl+I` 及格式工具栏
- **删除线（`~~text~~`）**：`⇧⌘X` 及格式工具栏
- **行内代码（`` `code` ``）**：`⌘E` / `Ctrl+E`，自动转义内部 HTML
- **反斜杠转义（`\*`、`\#`、`\|`）**：支持 `` \*_{}[]()#+-.!~$|= `` 共 17 种符号

#### 列表、引用、代码与分隔线

- **任务清单（GFM `- [ ]`、`- [x]`）**：支持在 Preview 界面直接点击切换勾选状态，并与源码对应行号双向同步
- **引用块（`> ...`）**：支持在引用内部递归解析标题、列表、代码块与嵌套引用（`>>`），以及 `v1.1.1` 的 8 色语义引用块（`> [!primary]` – `> [!note]`）
- **围栏代码块（```` ```lang ```` / `~~~`）**：显示语言徽章，并在 macOS 上支持离线语法高亮与代码折叠
- **水平分隔线（`---`、`***`、`___`）**：Preview 实时渲染为 `<hr>`

#### 链接、图片与 GFM 表格

- **行内链接（`[文本](URL)`）**：`⌘K` / `Ctrl+K`，自动拦截 `javascript:` 等 XSS 协议
- **基础图片（`![替代文本](路径)`）**：支持远程 URL、本地相对路径（`./img/`）与 macOS 空白 `![]()` 占位点击插入
- **表格（GFM Table）**：支持 `:---` / `:---:` / `---:` 左中右对齐、单元格内行内格式，以及 `v1.1.1` 离线 Excel/CSV 一键转表

</div>
</article>

<article class="ms-doc-article" markdown="1">
### 部分支持或平台差异

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/platform_01_mac.jpg' | relative_url }}" alt="部分支持或平台差异" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **无序 / 有序列表（`-`、`*`、`+`、`1.`）**：一级列表全平台完整支持（多层缩进嵌套列表会展平为同级处理）
- **Raw HTML（`<details>`、`<kbd>`、`<u>` 等）**：**macOS · iPad/iPhone** 在剔除 `<script>` / `on*=` 危险属性后安全渲染*（Windows 与 Android 为安全起见默认转义 HTML）*

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### 刻意不支持项（建议使用标准替代写法）

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/thumb_syntax_math_code.jpg' | relative_url }}" alt="刻意不支持项（建议使用标准替代写法）" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **Setext 下划线标题（`===` / `---`）**：因 `---` 已用于水平分隔线，建议统一使用 ATX（`#`）标题语法。
- **4 空格缩进代码块**：建议改用可读性更强的围栏代码块（```` ``` ````）。
- **引用式链接与尖括号自动链接（`[首页][1]`、`<https://...>`）**：建议直接使用标准行内链接 `[文本](URL)`。
- **脚注（`[^1]`）**：纳入后续扩展规划中。

</div>
</div>
</article>
</section>

<section class="ms-doc-section" markdown="1">
## 标准语法分篇详解

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/syntax_hub_hero.jpg' | relative_url }}" alt="标准语法分篇详解" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

1. [1.1 标题、段落与文本强调]({{ '/zh/syntax/standard/01-headings-emphasis.html' | relative_url }})
2. [1.2 列表、任务清单、多色引用块与分隔线]({{ '/zh/syntax/standard/02-lists-quotes.html' | relative_url }})
3. [1.3 链接、基础图片、表格与 Excel/CSV 导入]({{ '/zh/syntax/standard/03-links-images-tables.html' | relative_url }})
4. [1.4 代码块与 Raw HTML]({{ '/zh/syntax/standard/04-code-html.html' | relative_url }})

---

[← 语法指南首页]({{ '/zh/syntax/' | relative_url }}) | [下一篇：1.1 标题、段落与文本强调 →]({{ '/zh/syntax/standard/01-headings-emphasis.html' | relative_url }})

</div>
</section>
