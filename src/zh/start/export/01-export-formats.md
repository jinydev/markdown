---
layout: docs
title: "5.1 7 种格式文档导出（PDF · PPTX · DOCX · HTML · MD）"
section: "用户手册"
version: MarkSketch v1.1.1
---

# 5.1 7 种格式文档导出（Export）

**MarkSketch** 支持按使用场景与分发对象，将一份 Markdown 源文档导出为 **合并单一 `.md` · GitHub 兼容标准 `.md` · 独立 HTML · 文档 PDF · 16:9 幻灯片 PDF · PowerPoint 16:9 幻灯片（`.pptx`）· Microsoft Word（`.docx`）** 共 7 种格式。*（macOS · Windows · iOS · Android 全平台纯离线内置引擎）*

- **永久免费的 4 种基础导出**：文档 PDF、独立 HTML、GitHub 兼容 `.md`、合并单一 `.md` 在 **30 天试用或订阅到期后（只读模式下）依然永久免费**，无任何导出次数限制。
- **办公与演示级导出（`.pptx` · `.docx` · 16:9 幻灯片 PDF）**：无需安装 pandoc 或 LibreOffice 等外部 CLI，也无需联网，通过 100% 离线纯 OpenXML 引擎直接生成可在 Microsoft PowerPoint、Keynote、Google Slides、Word、Pages、Google Docs 中原生编辑的文件。

> **导出入口**：
> - **macOS · Windows**：顶部菜单栏 → **文件（File）→ 导出（Export）**，或 **命令面板（`⇧⌘K` / `Ctrl+Shift+P`）**
> - **16:9 演示模式 HUD**：点击演示画面顶部的 **`PPTX`** 按钮，立即将当前演示文稿保存为 `.pptx`
> - **iPad · iPhone · Android**：编辑页顶部共享 / 更多（`⋯`）菜单 → **导出**

---

{% include manual_figure.html lang="zh" key="slides" %}

<section class="ms-doc-section" markdown="1">
## 1. 7 种导出格式按场景速览

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/course_04_publishing.jpg' | relative_url }}" alt="1. 7 种导出格式按场景速览" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

只需维护一份原始 .md 文档，即可 100% 离线输出 PowerPoint（.pptx）、Word（.docx）、文档 PDF、16:9 幻灯片 PDF、独立 HTML、GitHub .md 与合并 .md 7 种格式。

</div>

<article class="ms-doc-article" markdown="1">
### 1. 合并单一 Markdown（`.md` · `⇧⌘M`）

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/strength_01_local_tabs.jpg' | relative_url }}" alt="1. 合并单一 Markdown（.md · ⇧⌘M）" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **默认文件名**：`<文档名>_merged.md`
- **适用场景**：将拆分为多个子文件的模块化 Markdown 保留全部 MarkSketch 扩展语法合并为一个独立文件，便于归档或分享。

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### 2. GitHub 兼容标准 Markdown（`.md` · 全平台）

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/git/promo_git_github_sync.jpg' | relative_url }}" alt="2. GitHub 兼容标准 Markdown（.md · 全平台）" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **默认文件名**：`<文档名>_github.md`
- **适用场景**：将文档无损发布到 GitHub `README.md`、Wiki、Notion 或其他标准 Markdown 阅读器。

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### 3. 独立 HTML 文档（`.html` · 全平台 / `⇧⌘E`）

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/strength_02_live_preview.jpg' | relative_url }}" alt="3. 独立 HTML 文档（.html · 全平台 / ⇧⌘E）" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **默认文件名**：`<文档名>.html`
- **适用场景**：保持当前编辑主题样式，导出为浏览器直接打开的静态网页、团队公告或个人作品集。

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### 4. 文档 PDF（`.pdf` · 全平台 / `⇧⌘P`）

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/feat_showcase_pdf_ink.jpg' | relative_url }}" alt="4. 文档 PDF（.pdf · 全平台 / ⇧⌘P）" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **默认文件名**：`<文档名>.pdf`
- **适用场景**：保留固定排版（含课堂批注、离线 Mermaid 与 8 种矢量图表），面向学员或同事打印及分发。

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### 5. 16:9 幻灯片 PDF（`.pdf` · Pro 及以上）

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/feat_showcase_slides_studio.jpg' | relative_url }}" alt="5. 16:9 幻灯片 PDF（.pdf · Pro 及以上）" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **默认文件名**：`<文档名>_slides.pdf`
- **适用场景**：将幻灯片演示模式（`⌥⌘P`）中的 16:9 横屏分页布局原样导出为多页演示讲义 PDF。

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### 6. PowerPoint 16:9 幻灯片（`.pptx` · `v1.1.1` 全平台纯离线）

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/annotation/promo_annotation_pdf_pptx.jpg' | relative_url }}" alt="6. PowerPoint 16:9 幻灯片（.pptx · v1.1.1 全平台纯离线）" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **默认文件名**：`<文档名>.pptx`
- **适用场景**：需要将 Markdown 演示文稿交付至 Microsoft PowerPoint、Apple Keynote、Google Slides 或 LibreOffice Impress 进行二次编辑、团队协作或正式提交。

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### 7. Microsoft Word 文档（`.docx` · `v1.1.1` 全平台纯离线）

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/feat_showcase_office_export.jpg' | relative_url }}" alt="7. Microsoft Word 文档（.docx · v1.1.1 全平台纯离线）" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **默认文件名**：`<文档名>.docx`
- **适用场景**：需要将报告、论文、合同或讲义输出为 Microsoft Word、Apple Pages、Google Docs 或 LibreOffice 可直接编辑的标准文稿。

</div>
</div>
</article>
</section>

<section class="ms-doc-section" markdown="1">
## 2. PowerPoint 16:9 幻灯片导出（`.pptx` · `v1.1.1`）

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/annotation/promo_annotation_pdf_pptx.jpg' | relative_url }}" alt="2. PowerPoint 16:9 幻灯片导出（.pptx · v1.1.1）" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

无需 pandoc 或 LibreOffice，纯 OpenXML 离线引擎直接生成完整保留表格、图表、图片与演讲者备注的 PowerPoint 16:9 幻灯片。

不依赖任何外部转换器（pandoc / LibreOffice / Python）或网络连接，内置 **100% 离线纯 OpenXML 引擎** 打包标准 16:9 宽屏 `.pptx`。在 PowerPoint、Keynote、Google Slides 中打开无任何修复警告，所有文本框与图形均可自由编辑。

</div>

<article class="ms-doc-article" markdown="1">
### 3 种快捷入口

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/thumb_pptx_docx_export.jpg' | relative_url }}" alt="3 种快捷入口" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

1. **文件 → 导出 → PowerPoint 16:9 幻灯片（`.pptx`）**
2. 在 **命令面板（`⇧⌘K` / `Ctrl+Shift+P`）** 中搜索 `PowerPoint` 或 `PPTX` 执行
3. 点击 **16:9 幻灯片演示模式（`⌥⌘P`）顶部 HUD 中的 `PPTX` 按钮**

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### 原样保留的 Markdown 元素

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/strength_04_charts_media.jpg' | relative_url }}" alt="原样保留的 Markdown 元素" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **分页规则与主题配色**：完整继承 `---` / `#` / `##` / 自动分页规则与当前所选 4 套主题的配色方案
- **GFM 表格与代码块**：精准转换为原生 PowerPoint 表格对象与高亮代码卡片
- **8 色 `>` 引用块与 `:::collapse` 折叠块**：保留对应的彩色强调卡片与结构化内容区

</div>
</div>

<div class="ms-doc-article-wide" markdown="1">

- **离线图表（```` ```chart ````）与本地图片**：自动包含图表数据摘要并将本地图片嵌入 `ppt/media/`
- **演讲者备注（`<!-- notes: ... -->`）**：原样写入 PowerPoint 原生备注区（`notesSlides`）

</div>
</article>
</section>

<section class="ms-doc-section" markdown="1">
## 3. Microsoft Word 文档导出（`.docx` · `v1.1.1`）

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/feat_showcase_office_export.jpg' | relative_url }}" alt="3. Microsoft Word 文档导出（.docx · v1.1.1）" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

同样通过 **100% 离线纯 OpenXML 引擎** 封装标准 `.docx` 文件，可在 Microsoft Word、Apple Pages、Google Docs 与 LibreOffice Writer 中带着完整原生样式直接编辑。

</div>

<article class="ms-doc-article" markdown="1">
### 2 种快捷入口

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/feat_showcase_office_export.jpg' | relative_url }}" alt="2 种快捷入口" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

1. **文件 → 导出 → Microsoft Word 文档（`.docx`）**
2. 在 **命令面板（`⇧⌘K` / `Ctrl+Shift+P`）** 中搜索 `Word` 或 `DOCX` 执行

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### 原样保留的 Markdown 元素

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/manual_03_syntax.jpg' | relative_url }}" alt="原样保留的 Markdown 元素" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **原生 Word 标题大纲样式（`Heading1`–`Heading6`）**：将 H1–H6 标题映射为 Word 原生标题样式，打开 Word 导航窗格即可浏览大纲并自动生成目录（TOC）
- **行内格式与可点击超链接**：完整支持加粗、斜体、删除线、荧光高亮、行内代码、数学公式以及真实可点击的外部超链接（`https://`、`mailto:`）
- **GFM 表格与项目符号/编号/任务清单**：输出带表头底纹和列对齐的原生 `<w:tbl>` 表格、Word 原生编号体系与 `☑`/`☐` 复选清单

</div>
</div>

<div class="ms-doc-article-wide" markdown="1">

- **8 色 `>` 引用块、多栏布局（`:::columns`）与折叠块（`:::collapse`）**：转为带色条边框的底纹框、多栏布局表格及结构化折叠区块
- **离线图表（```` ```chart ````）自动转为数据表**：将文档中的 8 种图表数据自动整理为清晰易读的 Word 原生数据表格
- **本地图片按原比例嵌入与子文档自动合并**：保持真实像素宽高比将本地图片嵌入 `word/media/`，同时递归内联展开 `![标题](./sub.md)` 子文档引用。

</div>
</article>
</section>

<section class="ms-doc-section" markdown="1">
## 4. 合并单一 Markdown 导出（`⇧⌘M`）

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/strength_05_git_export.jpg' | relative_url }}" alt="4. 合并单一 Markdown 导出（⇧⌘M）" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

将使用子文档引用（`![标题](./sections/01_intro.md)`）模块化管理的 Markdown 工程，完整展开并合并保存为一个 `.md` 文件：

- 递归解析文档中的所有 `![标题](./path.md)` 引用并内联合并到正文中。
- 自动剥离子文档中重复的 YAML Frontmatter（`--- ... ---`），并安全拦截循环引用（`A → B → A`）。
- 严格忽略代码块内的示例语法，保留所有 Markdown2 扩展语法原样不变。
- 仅在目标位置生成新文件，绝不改动原文档及任何子 `.md` 文件。

---

{% include manual_figure.html lang="zh" key="annotation" %}

</div>
</section>

<section class="ms-doc-section" markdown="1">
## 5. GitHub 兼容标准 Markdown 导出

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/git/promo_git_github_sync.jpg' | relative_url }}" alt="5. GitHub 兼容标准 Markdown 导出" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

将使用 MarkSketch **Markdown2 扩展语法** 与 **子文档包含** 编写的文档，自动转换为在 GitHub、Notion 与通用 Markdown 查看器中都能完美渲染的标准 Markdown + 兼容 HTML。

</div>

<article class="ms-doc-article" markdown="1">
### 自动转换规则

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/syntax_extended_banner.jpg' | relative_url }}" alt="自动转换规则" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **子文档包含（`![标题](./sub.md)`）** → 递归展开子文档正文并合并为单文件
- **折叠手风琴（`:::collapse` / `:::details`）** → 自动转换为 GitHub 原生 `<details><summary>标题</summary> ... </details>` 折叠块
- **多栏布局（`:::columns` + `|||`）** → 自动转换为标准 HTML 双栏/三栏表格布局

</div>
</div>

<div class="ms-doc-article-wide" markdown="1">

- **提示框（`:::callout{tip}` / 简写 `:::tip`）** → 转换为 GitHub 官方 Alerts 语法（`> [!TIP]`、`> [!NOTE]`、`> [!WARNING]` 等）
- **YouTube 与 `![]()` 媒体嵌入** → 自动转换为在 GitHub 中可直接点击播放的缩略图/媒体链接
- **扩展图片语法（`{w=60% center caption="图 1"}`）** → 转换为标准对齐的 `<p align="center"><img ...></p>` 标签
- **代码块内的示例文本** → 原样保护不做转换

</div>
</article>
</section>

<section class="ms-doc-section" markdown="1">
## 6. 独立 HTML（`⇧⌘E`）、文档 PDF（`⇧⌘P`）与 16:9 幻灯片 PDF

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/thumb_pptx_docx_export.jpg' | relative_url }}" alt="6. 独立 HTML（⇧⌘E）、文档 PDF（⇧⌘P）与 16:9 幻灯片 PDF" loading="lazy">
</figure>

<article class="ms-doc-article" markdown="1">
### 独立 HTML 文档（`⇧⌘E`）

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/course_04_publishing.jpg' | relative_url }}" alt="独立 HTML 文档（⇧⌘E）" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- 将当前编辑主题（`Paper Light`、`Midnight Dark`、`Warm Sepia`、`GitHub Clean`）的完整 CSS 以及离线 Mermaid 与 8 种矢量图表 SVG 一并内嵌至单个自包含 HTML5 文件。
- 自动剥离光标、图片拖拽手柄、行号等编辑辅助元素，输出干净精致的最终网页。

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### 文档 PDF（`⇧⌘P`）

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/man_mkink_sidecar.jpg' | relative_url }}" alt="文档 PDF（⇧⌘P）" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- 将当前主题、Markdown2 多栏与折叠排版、8 色 `>` 引用块、离线 Mermaid 与 8 种矢量图表、MathML 公式及表格输出为高分辨率矢量 PDF。
- **自由控制是否包含课堂批注（`.mkink`）**：保持批注图层显示（`⌥⌘H` 开启）时导出 `⇧⌘P`，文档上的荧光笔、箭头与标注会一并印入 PDF；先关闭批注图层再导出，则输出纯净无笔迹的原稿 PDF。

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### 16:9 幻灯片 PDF（Pro 及以上 · 含 30 天试用）

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/strength_03_ink_slides.jpg' | relative_url }}" alt="16:9 幻灯片 PDF（Pro 及以上 · 含 30 天试用）" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- 按文档中的 `---` 分隔线或标题结构切分 16:9 宽屏幻灯片并一次输出为多页横向演示 PDF；在演示模式（`⌥⌘P`）中导出时还可连同现场批注一起保存。

</div>
</div>
</article>
</section>

<section class="ms-doc-section" markdown="1">
## 7. 常见问题解答（FAQ）

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/pricing_trial_ownership.jpg' | relative_url }}" alt="7. 常见问题解答（FAQ）" loading="lazy">
</figure>

<article class="ms-doc-article" markdown="1">
### Q1. 执行导出会修改我的原始 `.md` 文件吗？

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/thumb_autosave_lock.jpg' | relative_url }}" alt="Q1. 执行导出会修改我的原始 .md 文件吗？" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

不会。7 种导出均会在您指定的位置创建全新文件，原始 `.md` 与 `.mkink` 文件不会被做任何改动。

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### Q2. 导出 `.pptx` 或 `.docx` 需要提前安装 Microsoft Office 或 pandoc 吗？

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/thumb_pptx_docx_export.jpg' | relative_url }}" alt="Q2. 导出 .pptx 或 .docx 需要提前安装 Microsoft Office 或 pandoc 吗？" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

不需要。MarkSketch 内置纯原生 OpenXML 打包引擎，无需安装 Office、pandoc 或 LibreOffice，也无需联网即可 100% 离线即时生成。

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### Q3. 试用期或订阅到期后，还能导出我的文档吗？

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/pricing_trial_ownership.jpg' | relative_url }}" alt="Q3. 试用期或订阅到期后，还能导出我的文档吗？" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

完全可以。MarkSketch 绝不锁定本地文档，4 种基础导出（文档 PDF、独立 HTML、GitHub 兼容 `.md`、合并单一 `.md`）在试用或订阅结束后依然永久免费开放。

[← 上一篇：4.3 偏好设置、8 种语言与全平台快捷键]({{ '/zh/start/productivity/03-settings-shortcuts.html' | relative_url }}) | [手册首页]({{ '/zh/start/' | relative_url }}) | [下一篇：6.1 批注启动与 8 种矢量工具 →]({{ '/zh/start/annotation/01-tools-8types.html' | relative_url }})

</div>
</div>
</article>
</section>
