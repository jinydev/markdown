---
layout: docs
title: "4.2 Finder Quick Look、右键新建与 OS 系统集成"
section: "用户手册"
version: MarkSketch v1.1.1
---

# 4.2 Finder Quick Look、右键新建与 OS 系统集成

作为深度融合操作系统的纯原生应用，即便尚未打开 MarkSketch 主窗口，您也能在 **Finder、Windows 资源管理器、iOS 文件 App** 中直接预览排版效果、右键新建文档并一键打开编辑。

---

{% include manual_figure.html lang="zh" key="workbench" %}

<section class="ms-doc-section" markdown="1">
## 1. macOS Finder Quick Look（按 `Space` 空格键秒速预览）

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/man_quicklook_os.jpg' | relative_url }}" alt="1. macOS Finder Quick Look（按 Space 空格键秒速预览）" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

在 macOS Finder 中选中 .md 文件并按下空格键，无需启动应用即可立即预览 Markdown2、图表、Mermaid 与 .mkink 批注。

macOS 原生 Finder 对 `.md` 文件按空格键时，默认只展示毫无排版的纯文本源码。启用 MarkSketch 的 Quick Look 扩展后，Finder 立刻升级为高质量的 Markdown 预览器。

</div>

<article class="ms-doc-article" markdown="1">
### 在 Finder 预览窗中完整呈现的内容

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/feature_finder_quicklook.jpg' | relative_url }}" alt="在 Finder 预览窗中完整呈现的内容" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **标准 Markdown + Markdown2 扩展语法**：多栏卡片（`:::columns`）、提示框、图片尺寸/对齐属性与 KaTeX 数学公式全部原样渲染。
- **100% 离线 Mermaid 图表**：不再是原始代码块，而是清晰完整的矢量 SVG 图表。
- **配套 `.mkink` 课堂批注图层**：文档上绘制的荧光笔高亮、箭头与标注同样会在 Finder 预览中叠加显示。
- **自动适配系统浅色/深色外观**：随 macOS 系统外观自动切换舒适的阅读主题。

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### 启用检查方式

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/man_quicklook_os.jpg' | relative_url }}" alt="启用检查方式" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- 首次启动 MarkSketch 时会自动向系统注册扩展。如果 Finder 按空格仍显示纯文本预览，请前往 **macOS 系统设置 → 通用 → 登录项与扩展 → 快速查看（Quick Look）**，确认 **MarkSketch** 开关已打开。

</div>
</div>
</article>
</section>

<section class="ms-doc-section" markdown="1">
## 2. Finder 文件夹右键「新建 Markdown 文档」与默认应用关联

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/feature_finder_quicklook.jpg' | relative_url }}" alt="2. Finder 文件夹右键「新建 Markdown 文档」与默认应用关联" loading="lazy">
</figure>

<article class="ms-doc-article" markdown="1">
### 一键设为 `.md` 默认编辑器

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/platform_01_mac.jpg' | relative_url }}" alt="一键设为 .md 默认编辑器" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

1. 在 MarkSketch 中打开 **`⌘,`（偏好设置）→ Finder · 默认应用** 标签页。
2. 点击 **「将 MarkSketch 设为 .md 默认应用」**，之后在 Finder 中双击任意 `.md` 文件即可直接由 MarkSketch 打开。

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### 在 Finder 目录中右键新建 `.md` 文档

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/thumb_tab_context_menu.jpg' | relative_url }}" alt="在 Finder 目录中右键新建 .md 文档" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- 借助 macOS 服务（Services）集成，在 Finder 任意文件夹上 **右键 → 服务 → `New Markdown Document (MarkSketch)`**，即可在该目录立即创建新 `.md` 文件并在 MarkSketch 中打开编辑。

</div>
</div>
</article>
</section>

<section class="ms-doc-section" markdown="1">
## 3. Windows 资源管理器与移动端文件应用集成

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/platform_02_windows.jpg' | relative_url }}" alt="3. Windows 资源管理器与移动端文件应用集成" loading="lazy">
</figure>

<article class="ms-doc-article" markdown="1">
### Windows 10/11（Microsoft Store · 独立安装包）

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/platform_02_windows.jpg' | relative_url }}" alt="Windows 10/11（Microsoft Store · 独立安装包）" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- 安装官方 MSIX 包或独立 `.exe` 安装向导时，会自动注册 `.md`、`.markdown`、`.mkd` 文件关联，在资源管理器中双击即可直达 MarkSketch。
- 自动检测 `%OneDrive%\MarkSketch` 文件夹，支持一键接入工作区。

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### iPad · iPhone 文件 App 与 Android 文件管理器

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/platform_03_ios.jpg' | relative_url }}" alt="iPad · iPhone 文件 App 与 Android 文件管理器" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- 在 iOS/iPadOS **文件 App（Files）** 或 Android 文件管理器中轻点 `.md` 文件或选择 **「用 MarkSketch 打开」**，应用会直接以原始路径载入文件，方便即时编辑并写回原处。

[← 上一篇：4.1 命令面板与全局搜索]({{ '/zh/start/productivity/01-command-palette-search.html' | relative_url }}) | [手册首页]({{ '/zh/start/' | relative_url }}) | [下一篇：4.3 偏好设置、8 种语言与全平台快捷键 →]({{ '/zh/start/productivity/03-settings-shortcuts.html' | relative_url }})

</div>
</div>
</article>
</section>
