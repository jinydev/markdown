---
layout: docs
title: "4.3 偏好设置、8 种语言与全平台快捷键总览"
section: "效率与系统集成"
version: MarkSketch v1.1.1
---

# 4.3 偏好设置、8 种语言与全平台快捷键总览

{% include manual_figure.html lang="zh" key="settings" %}

<section class="ms-doc-section" markdown="1">
## 1. 偏好设置（`⌘,` / 设置）— 6 标签页架构与 8 种语言实时切换（`v1.1.1`）

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/strength_06_ai_global.jpg' | relative_url }}" alt="1. 偏好设置（⌘, / 设置）— 6 标签页架构与 8 种语言实时切换（v1.1.1）" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

macOS 偏好设置（`⌘,`）划分为 6 个清晰专用的标签页（新增全局共享的 **`GitHub · Git`** 标签页），并支持 **简体中文 · 繁体中文 · 英语 · 韩语 · 日语 · 德语 · 法语 · 西班牙语 8 种语言** 免重启实时切换（应用 UI、欢迎指南与 Finder 扩展同步生效）。

</div>

<article class="ms-doc-article" markdown="1">
### 1. 常规与图片标签页

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/thumb_themes_four.jpg' | relative_url }}" alt="1. 常规与图片标签页" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **语言选择（8 种语言实时切换）** · **4 套编辑主题**（`Paper Light`、`Midnight Dark`、`Warm Sepia`、`GitHub Clean`）· **字体大小**（`13pt ~ 26pt`）
- **自动保存（Auto-Save）**：各平台定制最优触发周期（**macOS** 3–60 秒，默认 5 秒 · **Windows** 0.9 秒 · **iPad/iPhone** 1.2 秒 · **Android** 1.5 秒）
- **图片存储路径设置（macOS）**：自定义粘贴、拖拽与 AI 生成图片的相对/绝对路径及子目录名（默认 `./img/`）
- **编辑锁与手写笔防误触**：配置默认只读编辑锁，以及 **Apple Pencil（iPad）** · **Surface Pen（Windows）** · **S-Pen（Android）** 专用开关

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### 2. Finder · 默认应用标签页（macOS）

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/man_quicklook_os.jpg' | relative_url }}" alt="2. Finder · 默认应用标签页（macOS）" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **`.md` 默认应用关联**：一键设置双击 Finder 中的 Markdown 文件直接用 MarkSketch 打开。
- **Finder Quick Look 与右键新建扩展**：检查空格键快速预览（`MarkSketchQuickLook`）与右键「新建 Markdown 文档」服务扩展的启用状态。

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### 3. AI · 本地 LLM 标签页

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/ai/promo_ai_byok_ollama.jpg' | relative_url }}" alt="3. AI · 本地 LLM 标签页" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **BYOK API 密钥加密存储**：采用系统级原生加密（**Apple CryptoKit AES-256-GCM** · **Windows DPAPI** · **Android AES-256-GCM**）安全保管 Gemini（`gemini-3.5-flash-lite` / `gemini-nano-banana-3`）、OpenAI（`gpt-4o-mini` / `gpt-4.1` / `gpt-image-1`）与自定义 OpenAI 兼容本地 LLM（Ollama / LM Studio）密钥，并支持在线拉取实时模型列表。

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### 4. 图片风格指南标签页（macOS）

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/thumb_ai_image_svg.jpg' | relative_url }}" alt="4. 图片风格指南标签页（macOS）" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- 统一管理 AI 插画与概念图生成时的画风、背景、配色与字体规范模板，以及云端/SVG 双引擎配置。

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### 5. GitHub · Git 全局标签页（`v1.1.1`）

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/git/promo_git_github_sync.jpg' | relative_url }}" alt="5. GitHub · Git 全局标签页（v1.1.1）" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- 在一处集中管理所有工作区共用的 **GitHub Personal Access Token（PAT）**（AES-256-GCM / Windows DPAPI 加密存储）、GitHub 账号权限校验与默认提交作者信息（`user.name` / `user.email`）。

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### 6. 关于应用、自动更新提醒与技术支持（`v1.1.1`）

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/changelog/changelog_v111_hero.jpg' | relative_url }}" alt="6. 关于应用、自动更新提醒与技术支持（v1.1.1）" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **官网联动自动更新检测**：定期查询 `mark.jiny.app/version.json`，检测到新版本时在顶部弹出更新横幅，同时底部状态栏的版本徽章会 **由灰色切换为红底白字闪烁提醒**。在“关于应用”标签页中也可随时手动点击 **`检查更新`**。
- **会员状态与官方支持邮箱**：集中查看 30 天免费试用、Basic/Pro/Premium 与永久会员统一授权状态、执行恢复购买，并提供官方支持邮箱 **`support@jiny.app`** 直达入口。
- **格式工具栏悬停提示（`v1.1.1`）**：将鼠标悬停在格式工具栏任意按钮上（移动端长按），即可即时显示功能说明与对应快捷键提示。

</div>
</div>
</article>
</section>

<section class="ms-doc-section" markdown="1">
## 2. 各平台全功能快捷键速查表

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/manual_shortcuts_hero.jpg' | relative_url }}" alt="2. 各平台全功能快捷键速查表" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

{% include manual_figure.html lang="zh" key="command_palette" %}

{% include manual_figure.html lang="zh" key="quick_open" %}

</div>

<article class="ms-doc-article" markdown="1">
### 2.1 文件、标签页、快速导航、保存与搜索

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/thumb_tab_shortcuts.jpg' | relative_url }}" alt="2.1 文件、标签页、快速导航、保存与搜索" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **新建 Markdown 文档 / 只读模式 `+` 秒建新标签 / 关闭标签（`v1.0.4`）**：顶部标签栏 **`+`** 按钮（全平台通用——只读模式下也能立即创建可编辑新标签，iPhone/iPad 常驻显示）· `⌘N` · `⌘T` · `⌘W`（Mac · iPad）· `Ctrl+N` · `Ctrl+T` · `Ctrl+W`（Windows）· `Ctrl+N`（Android）
- **调整标签顺序（`v1.0.4`）**：**拖拽标签**（iPad/iPhone 长按拖拽；Windows 鼠标拖拽或右键向左/向右移动与关闭其他标签；Android 长按拖拽）

</div>
</div>

<div class="ms-doc-article-wide" markdown="1">

- **快速切换已打开文档标签（`v1.0.4`）**：**`⌘+←` / `⌘+→`**（Mac · iPad 外接键盘）· **`Ctrl+←` / `Ctrl+→`**（Windows · Android 外接键盘/DeX）· **双指左右滑动**（iPhone · iPad · Android 触控）
- **键盘滚动文档（`v1.0.4`）**：只读与批注模式（Preview · Code 通用）支持 **`↑`/`↓`/`←`/`→`**（纵向及扩展边距横向滚动）· **`PageUp`/`PageDown`** · **`Home`/`End`** · **`Space`/`Shift+Space`** *（macOS 批注模式保留 `Space+拖拽` 平移）*；编辑中保持光标滚动（Preview · Code · 分屏通用）：**`Ctrl+↑`/`↓`**（Windows · Android）· **`⌘+↑`/`↓`** · **`⌥⌘↑`/`↓`** 与 `PageUp`/`PageDown`（Mac · iPad 外接键盘）
- **模糊快速打开文件 / 命令面板（`>` · `#`）**：`⌘P` / `⇧⌘K`（Mac）· `Ctrl+Shift+P`（Windows 命令面板）
- **打开文件**：`⌘O`（Mac）· `Ctrl+O`（Windows）
- **添加文件夹到工作区**：`⇧⌘O`（Mac）· `Ctrl+Shift+O`（Windows）· 资源管理器 `+ 文件夹`（Android）
- **保存 / 另存为**：`⌘S` / `⇧⌘S`（Mac）· `Ctrl+S` / `Ctrl+Shift+S`（Windows）· `Ctrl+S`（Android）
- **从磁盘重新加载（同步外部修改）**：`⇧⌘R`（Mac）· `Ctrl+Shift+R`（Windows）· 下拉刷新（移动端）
- **撤销 / 重做**：`⌘Z` / `⇧⌘Z`（Mac）· `Ctrl+Z` / `Ctrl+Y`（Windows）· `Ctrl+Z` / `Ctrl+Shift+Z`（Android）
- **文档内查找与替换**：`⌘F`（Mac）· `Ctrl+F`（Windows）
- **工作区全局搜索**：`⇧⌘F`（Mac）
- **打开偏好设置**：`⌘,`（Mac）· 顶部设置按钮（Windows · iPad · iPhone · Android）

</div>
</article>

<article class="ms-doc-article" markdown="1">
### 2.2 格式、编辑、复制粘贴与链接跳转

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/thumb_rich_copy_paste.jpg' | relative_url }}" alt="2.2 格式、编辑、复制粘贴与链接跳转" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **保留格式复制（HTML+RTF+纯文本）/ 智能粘贴（HTML→GFM）**：`⌥⌘C` / `⇧⌥⌘V`（Mac）
- **快速打开文档内链接（外部 URL · `#slug` · 本地 `.md` 新标签）**：`⌘+单击`（Mac Preview · Code）/ `Ctrl+单击`（Windows 编辑模式）
- **加粗 / 斜体**：`⌘B` / `⌘I`（Mac）· `Ctrl+B` / `Ctrl+I`（Windows · Android）

</div>
</div>

<div class="ms-doc-article-wide" markdown="1">

- **删除线 / 行内代码**：`⇧⌘X` / `⌘E`（Mac）· 格式工具栏 / `Ctrl+E`（Windows Preview）
- **1–6 级标题（`#` – `######`）**：`⌘1` – `⌘6`（Mac）· `Ctrl+1` – `Ctrl+6`（Windows Preview）· `Ctrl+1` – `Ctrl+3`（Android）
- **插入链接**：`⌘K`（Mac）· `Ctrl+K`（Windows Preview · Android）
- **插入图片/MP4 视频/MP3 音频/YouTube 统一 `![]()`、代码块、8 种离线图表、折叠块（`:::collapse`）、Excel/CSV 表格与 8 色 `>` 引用块（`v1.1.1`）**：`⇧⌘I` / `⌥⌘K` / 专用 Chart 工具栏 · 引用块配色菜单 · 表格菜单（导入 Excel/CSV）（全平台）
- **将选中区块拆分为独立 `.md` 文件**：`⌥⌘E`（Mac）

</div>
</article>

<article class="ms-doc-article" markdown="1">
### 2.3 视图、编辑锁、面板、批注、幻灯片演示录课与导出

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/thumb_kbd_scroll.jpg' | relative_url }}" alt="2.3 视图、编辑锁、面板、批注、幻灯片演示录课与导出" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **切换编辑锁 / 解锁（只读保护）**：状态栏或侧轨锁头按钮（Mac）· `Ctrl+L`（Windows · Android）
- **Preview / Code / 分屏模式**：`⌥⌘1` / `⌥⌘2` / `⌥⌘3`（Mac）· `Ctrl+Alt+1` / `2` / `3`（Windows）· 顶部模式切换（移动端/平板）
- **Preview ↔ Code 快速切换**：`⌘/`（Mac）· `Ctrl+/`（Windows Preview）

</div>
</div>

<div class="ms-doc-article-wide" markdown="1">

- **工作区 / 大纲 / Git / 最近文件历史面板**：`⌃⌘1` / `⌃⌘2` / `⌃⌘3` / `⌃⌘4`（Mac）· `Ctrl+Shift+1` / `2` / `3`（Windows）· 左侧滑出大纲（移动端/平板）
- **一键收起/展开左侧边栏**：`⌥⌘S`（Mac）· 顶部资源管理器开关（Windows）
- **切换 AI 助手面板**：`⌥⌘A`（Mac）· `Ctrl+Shift+A`（Windows）· 更多 → AI 协作（Android）
- **切换行号边栏**：`⌥⌘L`（Mac）· 格式栏行号开关（Windows）
- **课堂批注模式 / 批注图层显隐切换**：`⌥⌘D` / `⌥⌘H`（Mac）· `Ctrl+D` / 批注栏眼睛图标（Windows）· `Ctrl+D` / 画笔图标（Android）
- **16:9 幻灯片演示、录课工作室与 PPTX 导出（Mac · Windows）**：开始演示 `⌥⌘P`（Mac）/ `Ctrl+Alt+P`（Windows）、录制当前页 `R`、录课工作室 `M`、演示 HUD **`PPTX`** 按钮（16:9 PowerPoint 离线导出）、工具 `V`·`L`·`P`·`H`·`A`·`E`、颜色 `1`–`6`/`X`、线宽 `[`/`]`、滚动锁定 `S`、总览网格 `G`、演讲者备注 `N`、计时器 `T`、黑屏 `B`、2x PNG 截图 `⌘S`、快捷键速查 `?`
- **画面放大 / 缩小 / 恢复 100%**：`⌘+` / `⌘-` / `⌘0`（Mac）· 格式栏 `-`/`+` / `Ctrl+0`（Windows）· 双指捏合缩放（移动端/平板）
- **专注模式 / 打字机模式**：`⌥⌘F` / `⇧⌘T`（Mac）· `Ctrl+Alt+F` / `Ctrl+Shift+T`（Windows）
- **7 种格式文档导出（合并 `.md` · GitHub `.md` · HTML · 文档 PDF · PowerPoint `.pptx` · Word `.docx` · 16:9 幻灯片 PDF）**：`⇧⌘M` / `⇧⌘E` / `⇧⌘P`（Mac）· 文件/更多菜单 → 导出（全平台 100% 离线）

[← 上一篇：4.2 Finder Quick Look 与 OS 系统集成]({{ '/zh/start/productivity/02-os-quicklook.html' | relative_url }}) | [手册首页]({{ '/zh/start/' | relative_url }}) | [下一篇：5.1 7 种格式文档导出 →]({{ '/zh/start/export/01-export-formats.html' | relative_url }})

</div>
</article>
</section>
