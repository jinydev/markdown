---
layout: docs
title: "2.4 移动端左滑快速写作与安全文件移动"
section: "用户手册"
version: MarkSketch v1.1.1
---

# 2.4 移动端左滑快速写作与安全文件移动

在通勤或会议间隙灵光一闪时，如果还要先纠结“存进哪个文件夹、起什么名字”，灵感往往转瞬即逝。
面向 iPad · iPhone · Android 的 MarkSketch 专门打造了 **先写后存的左滑快速草稿** 以及 **连同 `.mkink` 批注一起同步迁移的安全文件移动** 功能。

---

{% include manual_figure.html lang="zh" key="annotation" %}

<section class="ms-doc-section" markdown="1">
## 1. 向左滑动 0.5 秒新建空白文档

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/man_mobile_swipe.jpg' | relative_url }}" alt="1. 向左滑动 0.5 秒新建空白文档" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

在文件列表向左轻滑即可在 0.5 秒内开启新文档，双指左右滑动则可在已打开的标签页之间流畅切换。

</div>

<article class="ms-doc-article" markdown="1">
### 操作流程

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/thumb_tab_plus_unlock.jpg' | relative_url }}" alt="操作流程" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

1. **在资源管理器列表向左滑动**：在文件列表界面的任意空白区域或条目上，从右向左轻轻滑动。
2. **即刻进入空白编辑器**：系统不询问文件名，直接打开已解除编辑锁的清爽 Markdown 编辑页。（在 14 英寸 Android 平板上会自动进入 1:1 分屏模式）
3. **自由记录灵感**：直接键入标题（如 `# 今日会议纪要`）与正文内容。
4. **离开时智能保存弹窗**：轻点返回（`←`）离开编辑页或切换其他文件时，自动弹出保存窗口：
   - **自动提取首个 `#` 标题**：自动读取正文首行的 `#` 一级标题，填入文件名输入框作为默认建议。
   - **灵活选择保存位置**：可选择保存至应用内置文档库、设备本地目录或 iCloud Drive / Google Drive / OneDrive；若只是临时草稿，也可直接放弃不保存。

</div>
</div>
</article>
</section>

<section class="ms-doc-section" markdown="1">
## 2. 双指左右滑动切换已打开文档标签（`v1.0.4`）

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/thumb_two_finger_swipe.jpg' | relative_url }}" alt="2. 双指左右滑动切换已打开文档标签（v1.0.4）" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

在 iPhone · iPad · Android 上同时打开多篇文档时，无需费力点击顶部标签栏，直接 **双指在屏幕上向左或向右滑动** 即可快速穿梭于各标签页之间：
- **双指左滑**：切换至下一个文档标签（循环切换）
- **双指右滑**：切换至上一个文档标签（循环切换）
- **Preview 与 Code 模式通用**：切换时伴有轻柔触感反馈，并能智能区分双指 **捏合缩放**、**竖向滚动** 以及 **扩展边距批注横向滚动**，互不干扰。

</div>
</section>

<section class="ms-doc-section" markdown="1">
## 3. 安全移动文件与文件夹（`.mkink` 批注自动跟随）

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/man_explorer_drag.jpg' | relative_url }}" alt="3. 安全移动文件与文件夹（.mkink 批注自动跟随）" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

将文件或文件夹移动到其他目录时，关联的 .mkink 与 .pdf.mkink 批注伴随文件也会自动同步迁移。

</div>

<article class="ms-doc-article" markdown="1">
### 为什么要在 MarkSketch 内部移动文件？

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/man_mkink_sidecar.jpg' | relative_url }}" alt="为什么要在 MarkSketch 内部移动文件？" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

如果在系统自带的文件 App 中仅移动 `.md` 文件，原本同目录存放的伴随批注文件（`.mkink`）会遗留在旧文件夹中，导致笔迹与文档脱节。通过 MarkSketch 的移动功能，系统会 **自动将文档与配套 `.mkink` 批注打包同步迁移**。

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### 各平台移动方法

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/platform_04_android.jpg' | relative_url }}" alt="各平台移动方法" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **iPad · iPhone**：**长按文件或文件夹（呼出上下文菜单）→ `移动到...`**，然后选择目标工作区与子文件夹。
- **Android**：**长按目标项或点击右侧 `⋮` 菜单 → `移动`**，指定目标文件夹即可。
- **macOS · Windows**：在资源管理器中通过右键菜单或拖拽整理文件与文件夹，重命名时配套 `.mkink` 文件名也会自动同步更新。

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### 移动过程中的自动安全保护

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/thumb_autosave_lock.jpg' | relative_url }}" alt="移动过程中的自动安全保护" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **防覆盖保护**：若目标文件夹中已存在同名文件，系统会弹出警告或自动追加唯一编号，避免误覆盖已有内容。
- **循环移动拦截**：自动阻止将父文件夹误移入其自身子文件夹的非法操作。

</div>
</div>
</article>
</section>

<section class="ms-doc-section" markdown="1">
## 4. 从外部文件应用“用 MarkSketch 打开”（iPad · iPhone · Android）

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/platform_03_ios.jpg' | relative_url }}" alt="4. 从外部文件应用“用 MarkSketch 打开”（iPad · iPhone · Android）" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

- 在 iPhone/iPad 的 **文件 App（Files）** 或 Android 文件管理器、聊天工具、邮件附件中选中 `.md` 文件，点击 **共享 → 用 MarkSketch 打开**，应用会直接载入该文档并进入可编辑状态。
- 保存时将通过系统安全授权直接写回原始路径，不会在本地留下杂乱的重复副本。

---

[← 上一篇：2.3 云盘同步策略]({{ '/zh/start/workspace/03-cloud-sync.html' | relative_url }}) | [手册首页]({{ '/zh/start/' | relative_url }}) | [下一篇：3.1 Preview 直接编辑、Code 与 1:1 分屏 →]({{ '/zh/start/editing/01-editing-modes.html' | relative_url }})

</div>
</section>
