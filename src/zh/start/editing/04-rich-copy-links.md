---
layout: docs
title: "3.4 富文本复制、智能粘贴与相对/云端文档链接"
section: "文档编辑与格式"
version: MarkSketch v1.1.1
---

# 3.4 富文本复制、智能粘贴与相对/云端文档链接

当您需要将 MarkSketch 中的文稿粘贴到邮件、聊天工具、Word 或 Notion，或者将网页资料整理为干净的 Markdown，乃至把几十篇本地/云端 `.md` 文件编织成个人 Wiki 时，这三项核心工具将为您节省大量时间。

---

{% include manual_figure.html lang="zh" key="split_sync" %}

<section class="ms-doc-section" markdown="1">
## 1. 保留格式复制（`⌥⌘C` · Rich Copy）

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/thumb_rich_copy_paste.jpg' | relative_url }}" alt="1. 保留格式复制（⌥⌘C · Rich Copy）" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

不同于只复制 `#`、`**`、`|---|---|` 纯源码，富文本复制会同时将 **渲染后的富文本（HTML + RTF + 纯文本）** 写入剪贴板。

</div>

<article class="ms-doc-article" markdown="1">
### 开箱即用的目标应用

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/thumb_rich_copy_paste.jpg' | relative_url }}" alt="开箱即用的目标应用" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **Apple 备忘录 · Apple 邮件 · Gmail**：标题层级、加粗、列表、表格、引用块、代码背景色乃至 **离线 MathML 数学公式（`v1.0.4`）** 都能清晰保留。
- **Notion · Google Docs · Microsoft Word · Pages**：Markdown 表格与格式块可自然转为目标软件的原生表格和段落样式。
- **局部或全文复制**：选中部分文字按 `⌥⌘C` 仅复制选中区域；未选中任何文字时按 `⌥⌘C` 则整篇保留格式复制。

</div>
</div>
</article>
</section>

<section class="ms-doc-section" markdown="1">
## 2. 智能粘贴（`⇧⌥⌘V` · Smart Paste as Markdown）

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/manual_02_editing.jpg' | relative_url }}" alt="2. 智能粘贴（⇧⌥⌘V · Smart Paste as Markdown）" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

从网页、Notion 或 Word 复制内容后按下 ⇧⌥⌘V 智能粘贴，自动提纯为整洁标准的 GFM Markdown。

MarkSketch 会自动识别剪贴板内容的类型，并将其转换为最整洁的 Markdown 语法粘贴进文档。

</div>

<article class="ms-doc-article" markdown="1">
### 1. 网页 · Notion · Word HTML → 标准 GFM Markdown 自动清洗

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/manual_03_syntax.jpg' | relative_url }}" alt="1. 网页 · Notion · Word HTML → 标准 GFM Markdown 自动清洗" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- 从浏览器文章或 Notion 页面复制内容后按 `⇧⌥⌘V` 粘贴，标题（`#`）、加粗（`**`）、链接、列表、表格与代码块都会自动清洗为无冗余标签的标准 Markdown。

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### 2. 选中文本 + 粘贴 URL → 一键包裹为 `[文本](URL)` 链接

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/strength_02_live_preview.jpg' | relative_url }}" alt="2. 选中文本 + 粘贴 URL → 一键包裹为 [文本](URL) 链接" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- 当剪贴板中存有 `https://mark.jiny.app` 等网址时，在文档里选中 `官方网站` 四个字并按 `⇧⌥⌘V`：
- 不会覆盖原有文字，而是直接生成 **`[官方网站](https://mark.jiny.app)`** 标准链接。

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### 3. 图片链接与剪贴板图片 → 自动保存并插入图注语法

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/thumb_ai_image_svg.jpg' | relative_url }}" alt="3. 图片链接与剪贴板图片 → 自动保存并插入图注语法" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- 剪贴板包含截图或图像时，会自动保存到 `./img/` 目录并插入附带对齐/尺寸属性的 Markdown 图片语法。

</div>
</div>
</article>
</section>

<section class="ms-doc-section" markdown="1">
## 3. 相对/子目录 `.md` 链接标签跳转与云端权限自愈（`v1.0.4`）

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/man_cloud_sync.jpg' | relative_url }}" alt="3. 相对/子目录 .md 链接标签跳转与云端权限自愈（v1.0.4）" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

像搭建 Wiki 一样用标准链接串联所有文档，单击或轻点即可自由跳转。

</div>

<article class="ms-doc-article" markdown="1">
### 支持的 3 类链接

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/man_tab_reorder.jpg' | relative_url }}" alt="支持的 3 类链接" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **外部网页 URL（`https://...`）**：调用系统默认浏览器打开网页。
- **文内目录锚点（`#章节标题`）**：平滑滚动到当前文档中对应的 `H1–H6` 标题处。
- **相对路径 / 子文件夹 Markdown 链接（`./chapter2.md`、`./sub/01_设计.md#算法`）**：
  - **只读模式**：桌面端单击或移动端轻点，即刻在 **MarkSketch 新标签页** 中打开目标 `.md` 文档。
  - **编辑模式**：桌面端按住 **`⌘ + 单击`（macOS）** 或 **`Ctrl + 单击`（Windows）**，在不影响文字编辑的前提下新标签跳转。

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### 云盘权限自动恢复与多语言编码识别（`v1.0.4`）

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/man_cloud_sync.jpg' | relative_url }}" alt="云盘权限自动恢复与多语言编码识别（v1.0.4）" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

当索引文档位于外部文件夹或云盘中、点击链接跳转到子目录 `.md` 文件时，MarkSketch 会自动化解各操作系统的沙盒与同步限制：

- **iCloud Drive（iOS · iPadOS · macOS）**：检测到尚未下载到本机的 `.icloud` 占位文件时，自动触发下载并随后在新标签打开；若需上级目录权限，只需一次性授权父目录，之后所有子链接均可畅通跳转。
- **Android SAF（Storage Access Framework）**：当仅打开单个文件而缺少同级/子目录权限时，自动弹出目录授权面板，授权完成后立即自动重试刚才点击的链接。
- **Windows OneDrive（按需文件 Files On-Demand）**：遇到云端按需文件加载延迟时自动重试，确保文档稳定载入。

</div>
</div>

<div class="ms-doc-article-wide" markdown="1">

- **Unicode NFC/NFD 规范化兼容**：自动适配 macOS（NFD）与 Windows/Android（NFC）之间同步产生的字符编码差异，跨平台中文/多语种文件名链接准确命中。
- **多编码自动检测**：除 UTF-8 外，还自动识别 **UTF-16、CP949、EUC-KR、Shift-JIS** 等历史编码文档，彻底告别乱码。

> **高效知识库技巧**：在项目根目录建立一份 `00_总目录.md`，将各章节与子目录文档写成 `[第 1 章 概述](./01_规划/01-overview.md)`。无论存放在 iCloud、OneDrive 还是本地磁盘，MarkSketch 都会化身为您专属的极速离线个人知识库（Personal Knowledge Base）。

[← 上一篇：3.3 专注工具、代码折叠与 4 套主题]({{ '/zh/start/editing/03-focus-folding-themes.html' | relative_url }}) | [手册首页]({{ '/zh/start/' | relative_url }}) | [下一篇：4.1 命令面板与全局搜索 →]({{ '/zh/start/productivity/01-command-palette-search.html' | relative_url }})

</div>
</article>
</section>
