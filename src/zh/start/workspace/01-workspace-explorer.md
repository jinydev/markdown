---
layout: docs
title: "2.1 工作区（Workspace）与文件资源管理器"
section: "工作区与文件管理"
version: MarkSketch v1.1.1
---

# 2.1 工作区（Workspace）与文件资源管理器（`⌃⌘1` / `Ctrl+Shift+1`）

MarkSketch 是一款 **本地优先（Local-First）** 的 Markdown 应用，绝不将您的文档锁定在私有数据库或专属云端服务器中。如同 VS Code 一样，它直接挂载您指定的本地目录或云盘同步文件夹并读写纯文本 `.md` 文件，随时可与其他编辑器、Git 工具和备份方案 100% 自由互通。

---

{% include manual_figure.html lang="zh" key="workbench" %}

<section class="ms-doc-section" markdown="1">
## 1. 各平台本地与云端工作区架构

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/man_cloud_sync.jpg' | relative_url }}" alt="1. 各平台本地与云端工作区架构" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

将 macOS、Windows、iPad、iPhone、Android 五大平台的本地文件夹与 iCloud、OneDrive、Google Drive 直接挂载，原生同步 .md 与 .mkink。

</div>

<article class="ms-doc-article" markdown="1">
### macOS

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/platform_01_mac.jpg' | relative_url }}" alt="macOS" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **多根目录挂载**：使用 `⇧⌘O` 或在资源管理器中右键，可无数量限制地添加任意本地文件夹（通过 Security-Scoped Bookmark 持久化授权）。
- **单独打开文件时自动建议注册工作区（`v1.1.0`）**：当您从 Finder 直接打开尚未加入工作区的 `.md` 或 `.pdf` 文件时，应用会弹出一次提示询问是否将该文件夹注册为工作区；确认后即可在侧边栏直接浏览同目录及其子文件夹文档*（已注册的文件夹不会重复询问）*。
- **云盘同步无缝接入**：直接将 **iCloud Drive**、OneDrive、Dropbox、Google Drive 的本地同步目录添加为工作区即可。

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### Windows

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/platform_02_windows.jpg' | relative_url }}" alt="Windows" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **自动初始化默认文档库**：默认创建 `%USERPROFILE%\Documents\MarkSketch` 工作区，支持从 Windows 资源管理器直接打开 `.md` / `.markdown` / `.mkd` / `.pdf` 文件。
- **单独打开文件时自动建议注册工作区（`v1.1.0`）**：打开未注册目录中的单个文件时，会一次性询问是否将其上级目录加入工作区，方便连贯查阅子文件夹和相关文档。
- **自动检测 OneDrive**：若系统中存在 `%OneDrive%\MarkSketch`，将自动注册为工作区；同时可通过 `Ctrl+Shift+O` 无限添加其他本地或云盘文件夹。

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### iPad · iPhone（3 种存储空间）

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/platform_03_ios.jpg' | relative_url }}" alt="iPad · iPhone（3 种存储空间）" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **1. 应用内置默认文档库**：无需配置，打开即写。
- **2. 设备本地外部文件夹**：挂载「我的 iPad / iPhone」中的外部文件夹，即使卸载应用文件依然安全保留。
- **3. iCloud Drive**：在 Mac · iPad · iPhone 间自动同步 `.md` 文档与 `.mkink` 课堂批注。

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### Android（3 种存储空间 · SAF）

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/platform_04_android.jpg' | relative_url }}" alt="Android（3 种存储空间 · SAF）" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **1. 应用内置默认文档库（`MarkSketchDocs`）**：开箱即用的本地文档空间。
- **2. 设备本地文件夹**：通过 Android 官方文件选择器（SAF）挂载内部存储或 SD 卡目录（卸载应用后文件仍保留）。
- **3. 云端存储（Google Drive · OneDrive · Dropbox）**：支持挂载云端文件夹或直接打开单个云端文件。

> **移除工作区的安全保证**：从工作区列表中移除根目录仅解除应用内的挂载关联，绝不会删除磁盘或云盘中的任何真实文件。

</div>
</div>
</article>
</section>

<section class="ms-doc-section" markdown="1">
## 2. 高效文件管理、移动端左滑新建与文件夹移动

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/man_explorer_drag.jpg' | relative_url }}" alt="2. 高效文件管理、移动端左滑新建与文件夹移动" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

v1.1.1 文件资源管理器 Pro：支持创建子文件夹、工作区内/跨工作区拖拽移动（.mkink 同步跟随）、.md 扩展名自动保护重命名及右键插入 Excel/CSV 表格。

</div>

<article class="ms-doc-article" markdown="1">
### 1. 文件与文件夹的创建、移动、重命名与删除（`v1.1.1 资源管理器 Pro`）

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/man_explorer_drag.jpg' | relative_url }}" alt="1. 文件与文件夹的创建、移动、重命名与删除（v1.1.1 资源管理器 Pro）" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **基于选中目录新建文件 / 子文件夹**：选中工作区根目录或任意子文件夹后，通过右键菜单或资源管理器顶部的 **`新建文件` / `新建文件夹`** 图标，即可在当前目录下快速创建文件或嵌套子路径（如 `chapters/week01`）。
- **工作区内/跨工作区拖拽移动与移动菜单（`.mkink` 联动同步）**：支持通过拖拽或右键 **`移动到...`** 将文件/文件夹安全移动到同一工作区内的其他目录，甚至跨越到另一个工作区。系统会自动拦截循环移动（防止将父文件夹移入自身子目录），并同步迁移配套的 `.mkink` / `.pdf.mkink` 批注文件及已打开标签页的路径。
- **`.md` 扩展名自动保护重命名与复制**：重命名 Markdown 文件时自动隐藏 `.md` 后缀并在保存时自动补回，彻底避免误删扩展名。右键执行 **`创建副本`** 时，关联的 `.mkink` 批注也会一并复制。

</div>
</div>

<div class="ms-doc-article-wide" markdown="1">

- **即时筛选 · 4 种排序 · 显示隐藏文件 · 复制路径**：支持文件名实时过滤、4 种排序方式（按名称升序/降序、按最近修改时间、按文件类型）、切换隐藏文件显示、全部展开/折叠以及复制绝对/相对路径。
- **工作区根目录右键 → 在默认浏览器打开 GitHub 仓库（`v1.1.1`）**：对已关联 GitHub 远程（`origin`）的工作区根目录点击右键，选择 **`GitHub — 在默认浏览器中打开`**，即可直接调用系统默认外部浏览器访问该仓库（完美复用私有仓库的浏览器登录态）。
- **右键将 Excel（`.xlsx`）/ CSV 文件插入为表格（`v1.1.1`）**：在资源管理器中右键点击 `.xlsx`、`.csv`、`.tsv` 文件，可直接将其解析为 Markdown 表格插入当前文档。
- **打开系统文件管理器**：桌面端右键选择 **`在 Finder 中显示`（macOS）** 或 **`在 Windows 资源管理器中打开`（Windows）**，即可快速定位本地真实目录。

</div>
</article>

<article class="ms-doc-article" markdown="1">
### 2. 左滑快速新建文档（iPad · iPhone · Android）

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/man_mobile_swipe.jpg' | relative_url }}" alt="2. 左滑快速新建文档（iPad · iPhone · Android）" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

在手机和平板上，灵感来袭时无需先纠结文件夹和命名，即可零延迟开始记录：

1. 在文件/文件夹列表界面 **向左滑动**，即刻打开空白的新文档编辑页。（14 英寸 Android 平板上将自动进入 **分屏模式**）
2. 写完内容或完成批注后点击返回离开，系统会自动弹出 **保存对话框**。
3. 系统会自动提取正文中的 **第一个 `#` 标题作为推荐文件名**，选择保存位置（应用内置、本地目录或 iCloud / Google Drive / OneDrive）即可一键存盘。

</div>
</div>
</article>
</section>

<section class="ms-doc-section" markdown="1">
## 3. 全局搜索、原生图片查看器与 PDF 只读查看器（`v1.1.0`）

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/feat_showcase_pdf_ink.jpg' | relative_url }}" alt="3. 全局搜索、原生图片查看器与 PDF 只读查看器（v1.1.0）" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

{% include manual_figure.html lang="zh" key="workspace_search" %}

</div>

<article class="ms-doc-article" markdown="1">
### 工作区全局搜索（`⇧⌘F`）

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/man_quickopen_modes.jpg' | relative_url }}" alt="工作区全局搜索（⇧⌘F）" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- 在 macOS 中可一次性检索所有已注册工作区的 Markdown 正文，点击结果立即精准跳转至对应行。

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### 主画布原生图片查看器（`10% ~ 500%`）

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/thumb_ai_image_svg.jpg' | relative_url }}" alt="主画布原生图片查看器（10% ~ 500%）" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- 在 macOS 资源管理器中点击图片文件（`png`、`jpg`、`webp`、`heic`、`svg` 等），无需离开当前文档即可打开原生图片查看器，支持缩放滑块、双指捏合缩放、棋盘格透明背景以及 **`插入到文档`** 一键引用按钮。

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### PDF 只读查看器与 `.pdf.mkink` 批注（全平台 · macOS · Windows · iPadOS/iOS · Android `v1.1.0`）

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/feat_showcase_pdf_ink.jpg' | relative_url }}" alt="PDF 只读查看器与 .pdf.mkink 批注（全平台 · macOS · Windows · iPadOS/iOS · Android v1.1.0）" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- 在工作区文件树中点击 `.pdf` 文件，即可以不修改原文件的只读模式直接打开，并随时开启 `.pdf.mkink` 多页批注与 16:9 PDF 演示。详情请参考 [6.5 PDF 阅读、`.pdf.mkink` 批注与 PDF 演示]({{ '/zh/start/annotation/05-pdf-viewer-ink.html' | relative_url }})。

</div>
</div>

<div class="ms-doc-article-wide" markdown="1">

[← 上一篇：1.3 30 天免费试用、方案与购买恢复]({{ '/zh/start/getting-started/03-plans-restore.html' | relative_url }}) | [手册首页]({{ '/zh/start/' | relative_url }}) | [下一篇：2.2 多标签页、最近记录与快速打开 →]({{ '/zh/start/workspace/02-multitab-quickopen.html' | relative_url }})

</div>
</article>
</section>
