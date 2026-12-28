---
layout: docs
title: "3.2 保存、自动保存、编辑锁与重新加载"
section: "用户手册"
version: MarkSketch v1.1.1
---

# 3.2 保存、自动保存、编辑锁与重新加载（`⇧⌘R`）

MarkSketch 将所有文档以 **标准纯文本 `.md` 文件** 直接保存在您的本地目录或云盘同步文件夹中。因为没有任何私有数据库包装，保存后即刻就能在 VS Code、Cursor、Git、iCloud、OneDrive 中看到最新内容。

---

{% include manual_figure.html lang="zh" key="settings" %}

<section class="ms-doc-section" markdown="1">
## 1. 默认编辑锁（只读保护模式）

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/thumb_autosave_lock.jpg' | relative_url }}" alt="1. 默认编辑锁（只读保护模式）" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

默认编辑锁防止阅读或演示时误删文字，v1.1.1 同名自动编号保存机制进一步杜绝误覆盖。

彻底解决阅读文档、平板滚动或现场演示时不小心删掉文字、误触弹出虚拟键盘的烦恼。

</div>

<article class="ms-doc-article" markdown="1">
### 安心浏览，一键解锁编辑

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/thumb_autosave_lock.jpg' | relative_url }}" alt="安心浏览，一键解锁编辑" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **默认打开状态（只读保护）**：打开现有文档时默认处于编辑锁定状态，您可以放心滚动、点击大纲、检索或演示。
- **即刻解锁（进入编辑）**：点击底部状态栏的 **编辑锁胶囊**、顶部/左侧的 **锁头图标**，或按 **`Ctrl+L`**（Windows · Android 外接键盘），瞬间切换为可编辑模式。
- **重新锁定时自动保存**：编辑完成后再次上锁，任何尚未保存的更改都会自动写入磁盘。
- *（通过 `+` 按钮或移动端左滑刚刚新建的空白文档，会自动以解锁状态打开，方便立刻开始输入。）*

</div>
</div>
</article>
</section>

<section class="ms-doc-section" markdown="1">
## 2. 原地重命名、手动保存与自动保存

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/man_editing_focus.jpg' | relative_url }}" alt="2. 原地重命名、手动保存与自动保存" loading="lazy">
</figure>

<article class="ms-doc-article" markdown="1">
### 顶部标题栏原地重命名（`.md` 自动保护 · `v1.1.1`）

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/thumb_tab_context_menu.jpg' | relative_url }}" alt="顶部标题栏原地重命名（.md 自动保护 · v1.1.1）" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- 单击桌面端左上角的 **文件名徽章**，无需弹窗即可原地修改文件名。
- 重命名 Markdown（`.md`）文件时，输入框会自动隐藏 `.md` 后缀并在确认时自动补全，杜绝误删扩展名。
- 修改文件名时，同目录的配套 **`.mkink` 批注文件会自动同步更名**。

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### 新建文档重名自动编号 — 防止覆盖已有文件（`v1.1.1`）

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/thumb_tab_plus_unlock.jpg' | relative_url }}" alt="新建文档重名自动编号 — 防止覆盖已有文件（v1.1.1）" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- 首次保存新建文档时（通过 `⌘S` / `Ctrl+S`、标题栏命名或资源管理器新建），如果目标文件夹中已存在同名文件，系统 **绝不会覆盖原文件，而是自动编号为 `文件名 2.md`、`文件名 3.md` 安全保存**。
- 对于本身带有年份的文件名（如 `Report 2026.md`），会妥善保留原名并生成 `Report 2026 2.md`；若已存在 `会议纪要.md` 与 `会议纪要 2.md`，则自然顺延为 `会议纪要 3.md`。

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### 手动保存与自动保存（Auto-Save）

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/feature_local_first_ecosystem.jpg' | relative_url }}" alt="手动保存与自动保存（Auto-Save）" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **手动保存**：`⌘S` / `Ctrl+S`（另存为：`⇧⌘S` / `Ctrl+Shift+S`）。
- **各平台自动保存策略**（可在 `⌘,` / 设置中开关并调节间隔）：
  - **macOS**：支持 3 秒 – 60 秒（默认 5 秒）定时自动保存，并在底部状态栏显示最近保存时间
  - **Windows**：停止输入 0.9 秒后防抖自动保存
  - **iPad · iPhone**：停止输入 1.2 秒后防抖自动保存，离开界面时自动保存
  - **Android**：停止输入 1.5 秒后防抖自动保存，离开界面时自动保存

</div>
</div>
</article>
</section>

<section class="ms-doc-section" markdown="1">
## 3. 联动外部编辑器与云盘同步：`重新加载`（`⇧⌘R` / `Ctrl+Shift+R`）

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/man_cloud_sync.jpg' | relative_url }}" alt="3. 联动外部编辑器与云盘同步：重新加载（⇧⌘R / Ctrl+Shift+R）" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

当 VS Code、Cursor、终端 `git pull` 或其他设备的 iCloud Drive / OneDrive 同步更新了当前文件时，借助 `重新加载` 可安全同步磁盘最新版本。

</div>

<article class="ms-doc-article" markdown="1">
### 自动变更监测与安全刷新

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/man_cloud_sync.jpg' | relative_url }}" alt="自动变更监测与安全刷新" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **橙色提醒圆点**：一旦检测到磁盘文件在外部被修改，顶部 **`重新加载`** 按钮会自动亮起橙色提示点。
- **执行 `重新加载`（`⇧⌘R` / `Ctrl+Shift+R`）**：
  - 若当前没有未保存的本地更改，立即重新载入磁盘上最新的 `.md`、`.mkink` 批注与图片。
  - 若存在未保存的编辑内容，系统会先弹出确认框，防止误覆盖本地修改。
  - 在 macOS 上，重新加载前的状态依然保留在撤销栈中，必要时可按 **`⌘Z`** 一键回退。

</div>
</div>
</article>
</section>

<section class="ms-doc-section" markdown="1">
## 4. 截图与图片自动保存（`./img/`）

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/thumb_ai_image_svg.jpg' | relative_url }}" alt="4. 截图与图片自动保存（./img/）" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

- 编辑时直接按 **`⌘V` / `Ctrl+V` 粘贴截图或剪贴板图片**，或点击工具栏图片按钮（`⇧⌘I`）插入图片，文件会自动保存到当前文档同级的 **`./img/`** 文件夹中，并插入相对路径语法 `![说明](./img/文件名.png)`。
- 图片存储目录名称与路径规则均可在 `⌘,` 偏好设置中按项目规范自定义。
- 在正文中键入 `![]()` 占位符后，预览画面会渲染可点击的占位卡片，点一下即可挑选本地图片文件。

---

[← 上一篇：3.1 Preview 直接编辑、Code 与 1:1 分屏]({{ '/zh/start/editing/01-editing-modes.html' | relative_url }}) | [手册首页]({{ '/zh/start/' | relative_url }}) | [下一篇：3.3 专注工具、代码折叠与 4 套主题 →]({{ '/zh/start/editing/03-focus-folding-themes.html' | relative_url }})

</div>
</section>
