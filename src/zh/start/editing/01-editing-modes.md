---
layout: docs
title: "3.1 Preview 直接编辑、Code 与 1:1 双向分屏同步"
section: "用户手册"
version: MarkSketch v1.1.1
---

# 3.1 Preview 直接编辑、Code 与 1:1 双向分屏同步

MarkSketch 同时兼顾了新手的直觉体验与开发者的精准控制：内置 **3 种编辑视图模式** 与 **1:1 双向实时同步分屏**，无论您偏好所见即所得写作还是源码级排版，都能游刃有余。

---

{% include manual_figure.html lang="zh" key="split_sync" %}

<section class="ms-doc-section" markdown="1">
## 1. 三种视图与编辑模式

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/feature_preview_split.jpg' | relative_url }}" alt="1. 三种视图与编辑模式" loading="lazy">
</figure>

<article class="ms-doc-article" markdown="1">
### 1. Preview 直接编辑模式（默认）— `⌥⌘1` / `Ctrl+Alt+1`

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/strength_02_live_preview.jpg' | relative_url }}" alt="1. Preview 直接编辑模式（默认）— ⌥⌘1 / Ctrl+Alt+1" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- 在出版级排版渲染视图中，直接 **点击段落、标题、列表、复选框或表格即可原地编辑**。
- 待办清单（`- [ ]`）只需在预览画面中轻点复选框，就会自动在源码中切换 `[ ]` 与 `[x]`。
- 课堂矢量批注（`.mkink`）直接在 Preview（或分屏模式的右侧 Preview 区域）上书写。

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### 2. Code 源码模式 — `⌥⌘2` / `Ctrl+Alt+2`

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/course_03_developer.jpg' | relative_url }}" alt="2. Code 源码模式 — ⌥⌘2 / Ctrl+Alt+2" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- 需要逐字符精细控制纯 Markdown 原文或 Markdown2 扩展语法（`:::columns`、`:::tip`、`{w=70% center}`、`$$公式$$`）时，可切换至源码模式。
- 在手机和平板上，Code 模式底部会显示常用 Markdown 符号辅助键盘栏（`#`、`**`、`` ` ``、`- [ ]`、`>`），一键即可输入。

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### 3. 1:1 分屏模式（Code + Preview）— `⌥⌘3` / `Ctrl+Alt+3`

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/feature_preview_split.jpg' | relative_url }}" alt="3. 1:1 分屏模式（Code + Preview）— ⌥⌘3 / Ctrl+Alt+3" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- 左侧编辑 Code 原文，右侧实时呈现 Preview 渲染效果，修改语法即可毫秒级看到成稿变化。
- **双向源码行号滚动同步（macOS）**：无论滚动左侧 Code 还是右侧 Preview，引擎都会精准追踪源码行号，让另一侧平滑同步跟随。
- **记忆分屏比例**：用鼠标拖动中间分隔线调整左右宽度后，下次启动会自动恢复您偏好的分屏比例。

> **最高频快捷键**：按下 **`⌘/`（Mac）** 或 **`Ctrl+/`（Windows）**，即可在 Preview 与 Code 之间瞬间切换。

</div>
</div>
</article>
</section>

<section class="ms-doc-section" markdown="1">
## 2. 统一撤销（`⌘Z`）与重做（`⇧⌘Z`）

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/strength_02_live_preview.jpg' | relative_url }}" alt="2. 统一撤销（⌘Z）与重做（⇧⌘Z）" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

- 即便先在 Preview 中编辑，又切到 Code 模式继续修改，所有操作都会记录在 **同一条统一撤销历史栈** 中，随时连贯回退（macOS 最高 150 步、iPad/iPhone 80 步、Android 100 步）。
- **批注模式自动切换作用域**：开启课堂批注模式（`⌥⌘D`）期间，按下 `⌘Z` 会优先撤销 **刚刚画下的批注笔迹（Stroke）**，而不会误撤正文文字。

</div>
</section>

<section class="ms-doc-section" markdown="1">
## 3. 分场景推荐工作流

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/manual_02_editing.jpg' | relative_url }}" alt="3. 分场景推荐工作流" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

起草初稿用 Preview 直接编辑，精修语法用 1:1 分屏同步（⌥⌘3），梳理长文切入源码模式，按场景秒级切换。

</div>

<article class="ms-doc-article" markdown="1">
### 起草初稿与整理思路

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/course_01_beginner.jpg' | relative_url }}" alt="起草初稿与整理思路" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **Preview 模式（`⌥⌘1`）+ 专注模式（`⌥⌘F`）**：屏蔽语法符号干扰，全心沉浸在行文节奏与思路表达中。

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### 精修多栏排版、Mermaid 图表与数学公式

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/feature_markdown2_mermaid.jpg' | relative_url }}" alt="精修多栏排版、Mermaid 图表与数学公式" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **1:1 分屏模式（`⌥⌘3`）**：在左侧调整 Mermaid 代码或 `:::columns` 语法的同时，右侧以 0.1 秒级实时预览校对排版细节。

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### 授课、演示与审阅文档

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/course_02_educator.jpg' | relative_url }}" alt="授课、演示与审阅文档" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **Preview 模式 + 编辑锁**：开启只读保护防止误触键盘，安心滚动并开启批注（`⌥⌘D`），或直接按下 **`⌥⌘P`** 进入 16:9 幻灯片演示。

</div>
</div>
</article>
</section>

<section class="ms-doc-section" markdown="1">
## 4. 免费 OS 内置语音听写（`⌥⌘M` / `Ctrl+Alt+M` · `v1.0.4`）

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/thumb_voice_dictation.jpg' | relative_url }}" alt="4. 免费 OS 内置语音听写（⌥⌘M / Ctrl+Alt+M · v1.0.4）" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

无需外部 AI 服务或付费 API 密钥，直接调用 **各操作系统内置的原生语音识别引擎**，通过口述高效生成 Markdown 文稿。

- **启动方式**：
  - **Windows**：点击顶部工具栏 **`语音听写`** 按钮、菜单 **编辑 → 语音听写**，或按 **`Ctrl+Alt+M`**（即使当前 PC 未安装 Windows 语音语言包，也可点击浮动条中的 **`Win+H`** 按钮立即唤起系统语音输入）
  - **macOS**：点击顶部工具栏 **麦克风** 按钮、菜单 **编辑 → 语音听写**，或按 **`⌥⌘M`**（优先使用 Apple 端侧离线语音识别）
  - **iPad · iPhone**：点击编辑器顶部 **麦克风** 按钮，或通过 `⋯` 更多菜单 / 命令面板启动
  - **Android**：点击格式工具栏 **`语音听写`** 按钮、顶部更多菜单，或外接键盘 **`Ctrl+Alt+M`**
- **安全光标插入与多语言实时切换**：
  - 说话过程中，正在识别的文本会实时展示在底部 **浮动实时字幕条** 中；语句确认或点击 **`停止`** 后，安全插入到 Preview / Code 编辑器的当前光标处。
  - 在浮动字幕条内可随时切换识别语言（如 **`中文` · `English` · `日本語` · `한국어`** 等），长段口述也能连续流畅输入。

</div>
</section>

<section class="ms-doc-section" markdown="1">
## 5. Markdown 文档内链导航与新标签自动打开（`v1.0.4`）

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/thumb_rich_copy_paste.jpg' | relative_url }}" alt="5. Markdown 文档内链导航与新标签自动打开（v1.0.4）" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

当通过资源管理器、Finder 或文件 App 打开的 Markdown 文档中包含指向其他文档的相对链接（如 `[指南](./guide.md)`、`[上级目录](../index.md)`、`[指定章节](./guide.md#安装)`）时，只需点击即可自由穿梭：

- **只读模式 vs 编辑模式区分操作**：
  - **只读模式**：**单击/轻点一次** 即可直接跳转。（快捷键：Windows/Android `Ctrl+L` · macOS `⌘L`）
  - **编辑模式**：普通点击用于定位光标 **编辑链接文字**；按住 **`Ctrl + 单击`**（Windows/Android）或 **`⌘ + 单击`**（macOS/iPadOS）即可打开目标链接。
- **自动新标签打开与防重复标签**：
  - 若目标 `.md` 尚未打开，将自动以 **新标签页** 打开，不会丢失当前正在阅读的文档。
  - 若目标文档已在标签栏打开，则 **不会重复创建标签**，而是直接切换至已有标签页并完整保留未保存状态。

---

[← 上一篇：2.4 移动端左滑新建与安全移动]({{ '/zh/start/workspace/04-mobile-swipe-move.html' | relative_url }}) | [手册首页]({{ '/zh/start/' | relative_url }}) | [下一篇：3.2 保存、自动保存、编辑锁与重新加载 →]({{ '/zh/start/editing/02-save-lock-reload.html' | relative_url }})

</div>
</section>
