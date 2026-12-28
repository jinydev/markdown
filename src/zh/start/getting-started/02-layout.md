---
layout: docs
title: "1.2 菜单结构与 6 大工作区"
section: "用户手册"
version: MarkSketch v1.1.1
---

# 1.2 菜单结构与 6 大工作区

初次打开 MarkSketch 时，只要熟悉各个按钮和面板的位置与职责，从第一天起就能像资深用户一样高效工作。桌面端（**macOS · Windows**）采用 6 大工作台布局，而移动端与平板端（**iPad · iPhone · Android**）则配备随屏幕尺寸自动适配的原生浏览器与图标工具栏。

<section class="ms-doc-section" markdown="1">
## 1. 桌面端 6 大工作区（macOS · Windows）

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/manual_01_start.jpg' | relative_url }}" alt="1. 桌面端 6 大工作区（macOS · Windows）" loading="lazy">
</figure>

<article class="ms-doc-article" markdown="1">
### 1. 顶部标题栏（Titlebar & Quick Actions）

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/thumb_autosave_lock.jpg' | relative_url }}" alt="1. 顶部标题栏（Titlebar & Quick Actions）" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **文件名徽章（原地重命名）**：单击当前打开的文档名称，无需弹出对话框即可直接修改文件名，配套的 `.mkink` 批注文件也会自动同步更名。
- **`保存`（`⌘S`）与 `重新加载`（`⇧⌘R`）**：存在未保存修改时高亮保存状态；当 VS Code 或云盘在外部修改了文件时，`重新加载` 按钮会亮起橙色提醒圆点。
- **查找 · AI 面板 · 设置按钮**：在右侧一键打开文档内查找、AI 协作面板（`⌥⌘A`）及偏好设置（`⌘,`）。

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### 2. 顶部多文档标签栏与格式工具栏

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/man_tab_reorder.jpg' | relative_url }}" alt="2. 顶部多文档标签栏与格式工具栏" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **多标签栏**：像浏览器标签一样并排打开多个 `.md` 文档，支持快速切换、拖拽排序与单独关闭。
- **格式工具栏**：直观排布撤销/重做、标题（`H1–H6`）、粗体/斜体/行内代码、链接、图片（`⇧⌘I`）、YouTube 嵌入、Markdown2 多栏（`:::columns`）与 5 种提示框插入按钮。
- **右侧快捷开关**：包含字体缩放倍率、行号与代码折叠（`⌥⌘L`）、课堂批注模式（`⌥⌘D`）以及 **一键 16:9 幻灯片演示（`⌥⌘P`）** 按钮。

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### 3. 左侧极简侧轨（Activity Rail）

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/man_explorer_drag.jpg' | relative_url }}" alt="3. 左侧极简侧轨（Activity Rail）" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

通过窄条竖向图标栏一键切换核心侧边面板：

- **文件资源管理器（`⌃⌘1`）**：以树形目录浏览无限数量的工作区文件夹及其中的 `.md` 与图片文件。
- **层级大纲目录树（`⌃⌘2`）**：实时解析文档中的 `#`–`######` 标题树，点击即可平滑跳转至对应段落。
- **内置 Git 版本控制（`⌃⌘3`）**：显示已修改文件数量徽章，集成 Diff 对比、提交、分支切换与远程 Push/Pull。

</div>
</div>

<div class="ms-doc-article-wide" markdown="1">

- **最近文件历史（`⌃⌘4`）**：按时间顺序或文件夹分组查看最近打开的文档，并支持将常用文档置顶固定。
- **编辑锁 · 批注 · 设置图标**：在侧轨底部快速切换只读保护锁、批注模式与偏好设置。

</div>
</article>

<article class="ms-doc-article" markdown="1">
### 4. 覆盖式动画抽屉（左/右滑出面板）

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/feature_productivity_tools.jpg' | relative_url }}" alt="4. 覆盖式动画抽屉（左/右滑出面板）" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- 左侧的资源管理器、大纲、Git、最近文件抽屉，以及右侧的 **BYOK AI 协作面板** 均采用流畅的覆盖动画展开和收起，避免挤压正文导致排版跳动闪烁。
- 需要完全沉浸写作时，按下 `⌥⌘S` 可在 0.1 秒内隐藏所有左侧边栏。

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### 5. 主画布编辑区（Preview · Code · 1:1 分屏）

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/feature_preview_split.jpg' | relative_url }}" alt="5. 主画布编辑区（Preview · Code · 1:1 分屏）" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- 默认在 **Preview 直接编辑** 视图中像使用文字处理器一样所见即所得地修改内容，也可随时切换至 **Code 源码** 或 **1:1 双向分屏模式** 进行精细排版。
- 在资源管理器中点击图片文件（`.png`、`.jpg`、`.svg`）时，主画布会直接呈现清爽的原生图片查看器。

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### 6. 底部状态栏（Status Bar）

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/thumb_themes_four.jpg' | relative_url }}" alt="6. 底部状态栏（Status Bar）" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **编辑锁胶囊（只读保护 / 编辑中）**：单击一次即可在只读保护与可编辑状态之间切换。
- **实时文档统计**：实时显示词数、字符数、行数以及预计阅读时间。
- **自动保存 · 视图 · 专注工具 · 主题**：集中展示最近一次自动保存时间、`Preview / Code / 分屏` 切换、专注/打字机模式、4 套编辑主题选择器以及当前授权状态徽章。

</div>
</div>
</article>
</section>

<section class="ms-doc-section" markdown="1">
## 2. 桌面端顶部菜单栏核心速览

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/manual_shortcuts_hero.jpg' | relative_url }}" alt="2. 桌面端顶部菜单栏核心速览" loading="lazy">
</figure>

<article class="ms-doc-article" markdown="1">
### `MarkSketch`（应用菜单）

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/course_01_beginner.jpg' | relative_url }}" alt="MarkSketch（应用菜单）" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **偏好设置（`⌘,`）**：集中管理常规选项、图片保存路径、8 种语言切换、AI/本地 LLM 配置、Finder 默认应用关联与版本信息。
- **管理 MarkSketch 订阅...**：查看 30 天试用剩余天数，升级 Basic / Pro / Premium / 永久会员，恢复购买或兑换优惠码。

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### `文件`（File）

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/thumb_pptx_docx_export.jpg' | relative_url }}" alt="文件（File）" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- 新建文档（`⌘N`）、新建标签页（`⌘T`）、快速打开文件（`⌘P`）、打开文件（`⌘O`）、添加工作区文件夹（`⇧⌘O`）、保存（`⌘S`）、另存为（`⇧⌘S`）、从磁盘重新加载（`⇧⌘R`），以及 **7 种文档导出（PDF · 16:9 幻灯片 PDF · PPTX · DOCX · HTML · GitHub `.md` · 合并 `.md`）**。

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### `编辑` 与 `格式`（Edit & Format）

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/thumb_rich_copy_paste.jpg' | relative_url }}" alt="编辑 与 格式（Edit & Format）" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- 统一撤销（`⌘Z`）与重做（`⇧⌘Z`）、**保留格式复制（`⌥⌘C`）**、**智能粘贴（`⇧⌥⌘V`）**、文本强调、标题 `H1–H6`、链接/图片/YouTube/Mermaid 代码块、Markdown2 多栏与提示框、**文档拆分与内联引用（`⌥⌘E`）**。

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### `视图`（View）

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/man_editing_focus.jpg' | relative_url }}" alt="视图（View）" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- 文内查找（`⌘F`）、**工作区全局搜索（`⇧⌘F`）**、**命令面板（`⇧⌘K`）**、视图模式切换（`⌥⌘1`/`2`/`3`、`⌘/`）、行号与代码折叠（`⌥⌘L`）、批注模式（`⌥⌘D`）、显示/隐藏批注图层（`⌥⌘H`）、**启动 16:9 幻灯片演示（`⌥⌘P`）**、专注模式（`⌥⌘F`）、打字机模式（`⇧⌘T`）及 4 套主题。

</div>
</div>
</article>
</section>

<section class="ms-doc-section" markdown="1">
## 3. 平板 · 折叠屏 · 手机界面布局（iPad · iPhone · Android）

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/man_mobile_swipe.jpg' | relative_url }}" alt="3. 平板 · 折叠屏 · 手机界面布局（iPad · iPhone · Android）" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

在手机与平板上，借助左滑快速新建文档与双指滑动切换标签页，即可拥有媲美桌面端的流畅操作体验。

</div>

<article class="ms-doc-article" markdown="1">
### 自适应单栏 / 双栏原生布局

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/platform_03_ios.jpg' | relative_url }}" alt="自适应单栏 / 双栏原生布局" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **iPad · 折叠屏展开态（`580dp+`）· 14 英寸 Android 平板（`840dp+`）**：自动切换为左侧文件浏览器与右侧文档编辑器并排显示的双栏分屏布局。
- **iPhone · 直板手机 · 折叠屏折叠态**：自动切换为清晰的单栏文件列表与编辑器界面，单手也能轻松浏览和编辑。

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### 统一的顶部图标工具栏

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/platform_04_android.jpg' | relative_url }}" alt="统一的顶部图标工具栏" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **资源管理器顶部**：直观放置 设置、新建文件夹、`+`（新建文档）图标。
- **编辑器顶部**：依次提供 返回列表、`预览 / 代码 / 分屏` 切换、编辑锁、大纲抽屉、批注、幻灯片演示以及 `更多`（导出、Git、AI、查找），操作心智与 macOS 保持一致。

</div>
</div>
</article>
</section>

<section class="ms-doc-section" markdown="1">
## 真实中文界面 4 大核心视图导览

<article class="ms-doc-article" markdown="1">
### A. 主工作区（工作区文件树 · 实时大纲 · Preview 直接编辑）

<div class="ms-doc-article-wide" markdown="1">

![MarkSketch 中文主工作区]({{ '/assets/img/screenshots/zh/main-preview.png' | relative_url }})

</div>
</article>

<article class="ms-doc-article" markdown="1">
### B. 1:1 双向同步分屏（Markdown 源码 + 实时预览）

<div class="ms-doc-article-wide" markdown="1">

![MarkSketch 中文 1:1 同步分屏]({{ '/assets/img/screenshots/zh/split-sync.png' | relative_url }})

</div>
</article>

<article class="ms-doc-article" markdown="1">
### C. 文档实时矢量批注模式（8 种工具 + `.mkink`）

<div class="ms-doc-article-wide" markdown="1">

![MarkSketch 中文实时批注模式]({{ '/assets/img/screenshots/zh/annotation-ink.png' | relative_url }})

</div>
</article>

<article class="ms-doc-article" markdown="1">
### D. 左侧内置 Git 版本控制 + 右侧 BYOK AI 助手

<div class="ms-doc-article-wide" markdown="1">

![MarkSketch 中文内置 Git 与 AI 助手界面]({{ '/assets/img/screenshots/zh/git-ai-studio.png' | relative_url }})

[← 上一篇：1.1 安装方式与界面布局]({{ '/zh/start/getting-started/01-install.html' | relative_url }}) | [手册首页]({{ '/zh/start/' | relative_url }}) | [下一篇：1.3 30 天免费试用、方案与购买恢复 →]({{ '/zh/start/getting-started/03-plans-restore.html' | relative_url }})

</div>
</article>
</section>
