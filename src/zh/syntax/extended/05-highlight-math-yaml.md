---
layout: docs
title: "2.5 荧光高亮、离线 LaTeX→MathML 数学公式、Frontmatter 与 GitHub 兼容"
section: "Markdown 语法"
version: MarkSketch v1.1.1
---

# 2.5 荧光高亮、离线 LaTeX→MathML 数学公式、Frontmatter 与 GitHub 兼容转换

<section class="ms-doc-section" markdown="1">
## 1. 荧光笔高亮（`==text==`）— 完整支持

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/thumb_syntax_headings_format.jpg' | relative_url }}" alt="1. 荧光笔高亮（==text==）— 完整支持" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

在句子中用双等号 `==` 包裹关键词或背诵要点，即可渲染出醒目的黄色荧光高亮（`<mark>`）：

```markdown
MarkSketch 同时提供 ==Preview 直接编辑== 与 ==Markdown2 扩展语法==。
```

**MarkSketch 渲染效果：**  
MarkSketch 同时提供 <mark>Preview 直接编辑</mark> 与 <mark>Markdown2 扩展语法</mark>。

</div>
</section>

<section class="ms-doc-section" markdown="1">
## 2. Zero-CDN 100% 离线 LaTeX → 原生 MathML Core 数学公式（`v1.0.4`）

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/thumb_syntax_math_code.jpg' | relative_url }}" alt="2. Zero-CDN 100% 离线 LaTeX → 原生 MathML Core 数学公式（v1.0.4）" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

自 MarkSketch `v1.0.4` 起，彻底告别对外部 CDN（KaTeX / MathJax）与网络连接的依赖，在 **macOS · iPad · iPhone · Windows · Android 全平台** 内置 **100% 离线运行的 LaTeX → W3C MathML Core 原生转换引擎**。

</div>

<article class="ms-doc-article" markdown="1">
### 为什么选择 Zero-CDN 原生 MathML Core？

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/thumb_syntax_math_code.jpg' | relative_url }}" alt="为什么选择 Zero-CDN 原生 MathML Core？" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **完全离线 · 零加载延迟**：即使身处航班、内网涉密环境或离线教室，数学公式也能在毫秒间由系统原生数学排版引擎（WebKit / WebView2 / Chromium MathML Core）高清渲染。
- **富文本复制与导出无损保留**：在 Preview 中按 `⌥⌘C` 保留格式复制，或导出独立 HTML、文档 PDF、16:9 幻灯片时，无需外部脚本即可完整保持锐利的 MathML 排版结构。
- **杜绝下划线（`_`）与斜体冲突**：解析阶段专门保护公式中的多重下标（如 `y_{real,j}`、`z_{\text{ling}}^{(t)}`），绝不会被误解析为 Markdown 斜体（`_..._`）。

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### 基础写法（`$...$` 行内公式 · `$$...$$` 块级公式）

<div class="ms-doc-article-wide" markdown="1">

```markdown
爱因斯坦质能方程为 $E = mc^2$，
讲师风格特征向量定义为 $\mathcal{P}_{\text{inst}}^{(t)} = (z_{\text{ling}}^{(t)}, z_{\text{pros}}^{(t)})$。

$$
\int_{0}^{\infty} e^{-x^2}\,dx = \frac{\sqrt{\pi}}{2}, \qquad
\hat{\sigma}_{F_0}^{(u)} = \sqrt{\frac{1}{N} \sum_{i=1}^{N} (x_i - \bar{x})^2}
$$
```

**渲染效果：**

爱因斯坦质能方程为 \(E = mc^2\)。

$$
\int_{0}^{\infty} e^{-x^2}\,dx = \frac{\sqrt{\pi}}{2}
$$

</div>
</article>

<article class="ms-doc-article" markdown="1">
### 离线 MathML 引擎核心支持语法清单（`v1.0.4`）

<div class="ms-doc-article-wide" markdown="1">

| 类别 | 支持的 LaTeX 命令示例 | 说明 |
| :--- | :--- | :--- |
| **分式与根式** | `\frac{a}{b}`, `\dfrac{a}{b}`, `\sqrt{x}`, `\sqrt[n]{x}` | 完美排版嵌套分式与 n 次方根 |
| **上下标** | `x^2`, `x_i`, `z_{\text{ling}}^{(t)}`, `A_{i,j}^{k}` | 支持多重嵌套及同时上下标（`msubsup`） |
| **大型运算符** | `\sum_{i=1}^{n}`, `\prod`, `\int_{a}^{b}`, `\lim_{x \to 0}` | 块级公式自动上下限排版（`munderover`） |
| **希腊字母与数学符号** | `\alpha`–`\omega`, `\Gamma`–`\Omega`, `\infty`, `\pm`, `\le`, `\ge`, `\neq`, `\approx`, `\in`, `\subset`, `\to`, `\Rightarrow`, `\forall`, `\exists` | 覆盖学术论文与工程常用全套数学符号 |
| **字体与文本混排** | `\mathbb{R}`, `\mathcal{D}`, `\mathrm{d}`, `\mathbf{x}`, `\text{中文/English}` | 支持黑板粗体、花体、正体及多语种文字混排 |
| **重音装饰符号（Accents）** | `\hat{\sigma}`, `\bar{x}`, `\vec{v}`, `\tilde{y}`, `\dot{x}` | 顶部重音符（`mover`）精准居中对齐 |
| **矩阵与自适应括号** | `\begin{pmatrix}...\end{pmatrix}`, `bmatrix`, `vmatrix`, `cases`, `\left( ... \right)` | 矩阵、分段函数与随内容自动伸缩的括号 |

> **写作小提示**：在普通正文中书写货币金额（如 `$10`、`$20`）时，在 `$` 后留空格或转义写作 `\$` 即可避免被识别为行内公式；围栏代码块（```` ``` ````）内的 `$` 会自动原样保留。

</div>
</article>
</section>

<section class="ms-doc-section" markdown="1">
## 3. YAML Frontmatter（`--- ... ---`）— 完整支持

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/course_03_developer.jpg' | relative_url }}" alt="3. YAML Frontmatter（--- ... ---）— 完整支持" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

在文档首行用 `---` 包裹 YAML 元数据时，MarkSketch Preview 会将其渲染为 **无边框极简浅灰元数据卡片**，并在行号模式（`⌥⌘L`）下支持一键折叠/展开（`-`/`+`）：

```markdown
---
title: MarkSketch 文档示例
author: MarkSketch
tags: [markdown2, macos]
---
```

- 在子文档包含（`![标题](./sub.md)`）或合并单文件导出（`⇧⌘M`）时，子文件里重复的 Frontmatter 会自动隐藏，不打断正文阅读流。

</div>
</section>

<section class="ms-doc-section" markdown="1">
## 4. GitHub 兼容标准 Markdown 自动转换（全平台永久免费）

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/git/promo_git_github_sync.jpg' | relative_url }}" alt="4. GitHub 兼容标准 Markdown 自动转换（全平台永久免费）" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

需要将包含 MarkSketch 扩展语法的文档发布到 GitHub `README.md`、Wiki 或 Notion 时，只需执行 **导出 → GitHub 兼容标准 Markdown（`.md`）**。**macOS · Windows · iPad · iPhone · Android 全平台永久免费提供。**

</div>

<article class="ms-doc-article" markdown="1">
### 各项语法自动转换规则

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/git/promo_git_github_sync.jpg' | relative_url }}" alt="各项语法自动转换规则" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **扩展图片** `![说明](./a.png){w=60% center caption="图 1"}` → `<p align="center"><img src="./a.png" alt="说明" width="60%" /><br /><em>图 1</em></p>`
- **多栏布局** `:::columns{ratio=4:6 middle}` + `|||` → `<table width="100%"><tr><td width="40%" valign="middle">...</td><td width="60%" valign="middle">...</td></tr></table>`
- **提示框** `:::callout{tip title="提示"}` / 简写 `:::tip` → GitHub 官方 Alerts（`> [!TIP]`）

</div>
</div>

<div class="ms-doc-article-wide" markdown="1">

- **折叠手风琴** `:::collapse` / `:::details` → GitHub 标准 `<details><summary>标题</summary> ... </details>`
- **YouTube 与媒体嵌入** `![](YouTube URL)` / `![标题](URL)`（兼容旧版 `@[youtube](URL)`）→ 可点击缩略图链接（`[![标题](缩略图)](URL)`）
- **子文档包含** `![第1章](./ch1.md)` *（macOS · iPadOS · Windows）* → 递归展开并合并子文件正文（Flatten）
- 围栏代码块（```` ``` ````）中用于文档演示的语法示例不会被转换，完整保持原貌。
- 更多导出格式与选项请参阅 [5.1 7 种格式文档导出]({{ '/zh/start/export/01-export-formats.html' | relative_url }})。

[← 上一篇：2.4 模块化文档拆分与内联合并]({{ '/zh/syntax/extended/04-includes.html' | relative_url }}) | [扩展语法概览]({{ '/zh/syntax/extended/' | relative_url }}) | [下一篇：2.6 Mermaid 图表与统一媒体嵌入 →]({{ '/zh/syntax/extended/06-mermaid-youtube.html' | relative_url }})

</div>
</article>
</section>
