---
layout: docs
title: "1.4 代码块与 Raw HTML"
section: "Markdown 语法"
version: MarkSketch v1.1.1
---

# 1.4 代码块与 Raw HTML

<section class="ms-doc-section" markdown="1">
## 1. 围栏代码块（Fenced Code Blocks）— 完整支持

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/thumb_syntax_math_code.jpg' | relative_url }}" alt="1. 围栏代码块（Fenced Code Blocks）— 完整支持" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

使用三个反引号（```` ``` ````）或三个波浪号（`~~~`）包裹多行代码。在起始行末尾标注语言名称（如 `swift`、`python`、`javascript`、`typescript`、`bash`、`json`、`html`、`css`、`sql` 等），即可启用 **离线语法高亮** 与语言徽章展示：

````markdown
```swift
struct Greeting {
    let message = "Hello, MarkSketch!"
}
```
````

**实际渲染效果：**

```swift
struct Greeting {
    let message = "Hello, MarkSketch!"
}
```

- **快捷键**：`⌥⌘K`（格式工具栏代码块图标）
- **代码块折叠**：开启行号模式（`⌥⌘L`）后，长代码块左侧会显示 `-`/`+` 折叠按钮，可随时收起代码聚焦正文。
- **说明**：不支持 4 空格缩进式代码块，请统一使用围栏代码块（```` ``` ````）。

</div>
</section>

<section class="ms-doc-section" markdown="1">
## 2. Raw HTML 行内与块级标签 — 完整支持（自动 XSS 防护）

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/course_03_developer.jpg' | relative_url }}" alt="2. Raw HTML 行内与块级标签 — 完整支持（自动 XSS 防护）" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

当需要标准 Markdown 无法直接表达的语义标签（如 `<kbd>`、`<u>`、`<sup>`、`<sub>`、`<details>`、`<summary>`）时，可直接写入原生 HTML。

MarkSketch 在渲染前会自动执行安全清洗（Sanitizing），彻底剔除 `<script>` 标签、`onclick=`/`onerror=` 等事件属性以及 `javascript:` 链接，保障本地预览安全。

```markdown
保存快捷键为 <kbd>⌘</kbd> + <kbd>S</kbd>，水的化学式为 H<sub>2</sub>O，2<sup>10</sup> = 1024。

<details>
<summary>点击展开补充说明</summary>
原生 HTML details 折叠块在 Preview 与 HTML/PDF 导出中同样完整生效。
</details>
```

**实际渲染效果：**

保存快捷键为 <kbd>⌘</kbd> + <kbd>S</kbd>，水的化学式为 H<sub>2</sub>O，2<sup>10</sup> = 1024。

<details>
<summary>点击展开补充说明</summary>
原生 HTML details 折叠块在 Preview 与 HTML/PDF 导出中同样完整生效。
</details>

</div>
</section>

<section class="ms-doc-section" markdown="1">
## 下一章：MarkSketch 扩展语法（Markdown2）

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/syntax_extended_banner.jpg' | relative_url }}" alt="下一章：MarkSketch 扩展语法（Markdown2）" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

希望突破标准 Markdown 在图片尺寸对齐、多栏排版、模块化文档拆分、荧光高亮、离线数学公式、Mermaid 图表与 8 种矢量数据图表方面的限制？请继续阅读 **[第 2 章：扩展语法（Markdown2）]({{ '/zh/syntax/extended/' | relative_url }})**。

---

[← 上一篇：1.3 链接、图片与表格]({{ '/zh/syntax/standard/03-links-images-tables.html' | relative_url }}) | [语法指南首页]({{ '/zh/syntax/' | relative_url }}) | [下一篇：2. 扩展语法（Markdown2）概览 →]({{ '/zh/syntax/extended/' | relative_url }})

</div>
</section>
