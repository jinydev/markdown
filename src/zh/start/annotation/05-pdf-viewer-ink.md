---
layout: docs
title: "6.5 PDF 阅读、.pdf.mkink 多页批注与 16:9 PDF 演示"
section: "用户手册"
version: MarkSketch v1.1.1
---

# 6.5 PDF 只读查看器、`.pdf.mkink` 多页批注与 16:9 PDF 演示（`v1.1.0`）

自 MarkSketch **v1.1.0**（macOS · Windows · iPadOS/iOS · Android 四大平台同步推出）起，您无需跳出应用去切换外部阅读器，即可直接在工作区内打开项目目录里的 **论文、教材与讲义 `.pdf` 文件**，进行 **绝不改动原 PDF 的无损 `.pdf.mkink` 多页矢量批注**，并无缝衔接 **16:9 PDF 演示模式**。

> **核心设计原则（只读浏览 · 原件保护）**：MarkSketch 专注打造本地 Markdown 创作工作室，因此刻意不提供会改写原文件的 PDF 编辑功能（如删改原文或拆分合并页面），而是 **始终以只读模式安全保护原始 `.pdf` 文件**。所有下划线、荧光笔与批注文字均独立存储于 `.pdf.mkink` 矢量伴随文件中。

<section class="ms-doc-section" markdown="1">
## 1. 打开 PDF 与只读查看器控制栏

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/feat_showcase_pdf_ink.jpg' | relative_url }}" alt="1. 打开 PDF 与只读查看器控制栏" loading="lazy">
</figure>

<article class="ms-doc-article" markdown="1">
### 4 种打开 PDF 的方式

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/man_explorer_drag.jpg' | relative_url }}" alt="4 种打开 PDF 的方式" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

1. **工作区文件资源管理器**：在左侧文件树中直接点击带有红色 PDF 标识的 `.pdf` 文件
2. **Markdown 文档内相对链接**：点击笔记 `.md` 中写好的 `[参考文献](./papers/paper01.pdf)` 链接直接跳转
3. **打开快捷键（`⌘O` / `Ctrl+O`）**：在系统文件对话框中选取 `.pdf` 文件
4. **系统文件管理器关联打开**：在 macOS Finder、Windows 资源管理器、iOS/iPadOS 文件 App 或 Android 文件管理器中选择用 MarkSketch 打开*（桌面端单独打开未注册目录的 `.pdf` 时，会一次性询问是否将该文件夹注册为工作区）*

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### PDF 专属顶部控制栏（完整支持 8 种语言实时切换）

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/strength_06_ai_global.jpg' | relative_url }}" alt="PDF 专属顶部控制栏（完整支持 8 种语言实时切换）" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **只读标识（`只读`）**：在 PDF 标签页中自动隐藏 Markdown 格式工具栏与 `Code`/`分屏` 切换，强制启用只读保护。
- **翻页导航（`◀ 当前页 / 总页数 ▶`）**：支持连续平滑滚动或按钮精确跳转页码。
- **目录大纲（`目录` · macOS · iPad/iPhone · Android）**：弹出 PDF 内置书签树（Outline），一键跳至论文各章节。

</div>
</div>

<div class="ms-doc-article-wide" markdown="1">

- **全文检索（`⌘F` · macOS · iPad/iPhone）**：搜索 PDF 正文文本并快速定位高亮匹配处。
- **缩放控制（`-` · `%` · `+` · `适应宽度`）**：自由缩放页面或一键贴合窗口宽度。
- **导出带批注 PDF 副本（`⇪`）**：在不触碰原始 PDF 的前提下，将当前 `.pdf.mkink` 批注合并输出为独立的分发副本（`<文件名>_annotated.pdf`）。
- **在外部应用中打开（`↗`）**：一键转交系统默认 PDF 阅读器（预览、Edge、Acrobat 等）。

</div>
</article>
</section>

<section class="ms-doc-section" markdown="1">
## 2. 无损原件的 `.pdf.mkink` v2 多页矢量批注

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/man_mkink_sidecar.jpg' | relative_url }}" alt="2. 无损原件的 .pdf.mkink v2 多页矢量批注" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

绝不修改原始 PDF 文件，将逐页矢量批注独立存储在 .pdf.mkink 伴随文件中，在四大平台间 100% 精准互通。

因为 Markdown 是单一连续滚动视图，使用 `<文件名>.mkink`（v1）；而 PDF 由多个独立页面构成，且同一文件夹内经常同时存在同名的 `.md` 与 `.pdf`。为了彻底避免命名与结构冲突，MarkSketch 引入了专属的 **`.pdf.mkink` v2 格式**。

```text
学术研讨项目/
├── 01_论文精读.md            ← Markdown 笔记
├── 01_论文精读.mkink         ← Markdown 专用批注（v1）
├── 01_论文精读.pdf           ← 原始 PDF（只读，绝不改动）
└── 01_论文精读.pdf.mkink     ← PDF 专用多页批注（v2 · 互不冲突）
```

</div>

<article class="ms-doc-article" markdown="1">
### `.pdf.mkink` v2 核心特性

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/feat_showcase_pdf_ink.jpg' | relative_url }}" alt=".pdf.mkink v2 核心特性" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **逐页归一化坐标（`0.0 ~ 1.0`）**：以每一页（`"0"`、`"1"`、`"2"` ...）左上角为原点的相对比例坐标记录矢量路径。无论切换屏幕分辨率、缩放比例，还是在 **macOS · Windows · iPad · iPhone · Android 五大平台设备之间跨端共享文件，下划线与荧光笔位置都能保持 1px 零偏移对齐**。
- **手写笔专用模式与 8 种矢量工具**：完整支持 iPad **Apple Pencil**、Galaxy Tab **S-Pen** 与 Windows **Surface Pen** 专属批注模式；点击顶部 **`批注`** 按钮即可调出完整工具栏（画笔、正片叠底 Multiply 混合荧光笔、直线、箭头、矩形、椭圆、文本注释、橡皮擦、`Shift` 正交/水平吸附，以及撤销/重做/清空）。
- **自动保存与文件管理联动**：落笔即自动写入 `.pdf.mkink`；在工作区对 PDF 执行重命名、移动或删除时，配套 `.pdf.mkink` 文件会自动同步处理；清空所有批注后自动清理空文件。

</div>
</div>
</article>
</section>

<section class="ms-doc-section" markdown="1">
## 3. 16:9 PDF 演示模式（`⌥⌘P` / `演示`）

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/feat_showcase_slides_studio.jpg' | relative_url }}" alt="3. 16:9 PDF 演示模式（⌥⌘P / 演示）" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

在 PDF 演示模式下，竖版论文自动贴合宽度高清放大并支持流畅上下滚动与现场实时批注。

无论是论文组会研讨、PDF 教材授课还是幻灯片 PDF 汇报，您都可以直接在 PDF 标签页启动与 Markdown 完全一致的 **16:9 演示工作室**。

</div>

<article class="ms-doc-article" markdown="1">
### 单页对应一页幻灯片与智能宽幅滚动

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/thumb_kbd_scroll.jpg' | relative_url }}" alt="单页对应一页幻灯片与智能宽幅滚动" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **竖版文档（A4 论文 · 双栏期刊 · 教材 PDF）**：为避免文字在 16:9 屏幕上缩得太小，系统会自动 **按页面宽度 100% 铺满高清放大**，同时支持触控板、鼠标滚轮与 `↑`/`↓` 键 **流畅上下滚动** 精讲细节。
- **横版幻灯片 PDF（16:9 演示稿）**：自动居中严丝合缝铺满演示舞台。
- **叠加显示历史 `.pdf.mkink` + 现场实时批注层**：提前画好的 `.pdf.mkink` 重点标注作为背景层随滚动同步呈现，现场用激光笔、画笔、荧光笔和箭头即兴画下的笔迹同样与滚动位置 1:1 联动。
- **共享全套演示工作室工具**：
  - **`←` / `→` · `Space`**：切换上一页 / 下一页（直接从当前阅读的 PDF 页起播）
  - **`G`**：展开整份 PDF 的缩略图网格，一键跳转任意页
  - **`K`**：随时呼出独立 **黑板 / 白板 / 方格纸** 进行推导板书
  - **`R` / `M`（macOS）**：将整场 PDF 论文精讲的滚动、现场批注与黑板板书一并录制成 **1080p/4K MP4 课程视频** 并自动合成

</div>
</div>

<div class="ms-doc-article-wide" markdown="1">

[← 上一篇：6.4 16:9 幻灯片演示与 MP4 录课工作室]({{ '/zh/start/annotation/04-slides-mp4.html' | relative_url }}) | [手册首页]({{ '/zh/start/' | relative_url }}) | [下一篇：7.1 内置 Git 仓库初始化与 Diff 管理 →]({{ '/zh/start/git/01-init-diff-staging.html' | relative_url }})

</div>
</article>
</section>
