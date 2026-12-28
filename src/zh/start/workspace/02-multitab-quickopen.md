---
layout: docs
title: "2.2 多标签页、最近记录与快速打开（⌘P）"
section: "工作区与文件管理"
version: MarkSketch v1.1.1
---

# 2.2 多标签页、最近记录与快速打开（`⌘P`）

即便同时处理的文档增加到 5 篇甚至 10 篇，也无需反复在文件夹树中翻找。熟练运用 MarkSketch 的多标签页、拖拽重排、最近文件历史与极速模糊搜索（Fuzzy Quick Open），文档切换效率将成倍提升。

---

{% include manual_figure.html lang="zh" key="quick_open" %}

<section class="ms-doc-section" markdown="1">
## 1. 多文档标签栏（`⌘T` · `+` · 拖拽重排 · `⌘/Ctrl+←/→`）

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/man_tab_reorder.jpg' | relative_url }}" alt="自由拖拽调整标签页顺序，点击右侧 + 按钮即使在只读模式下也能立刻新建可编辑标签页，并用 ⌘/Ctrl+←/→ 或双指滑动瞬间切换。" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

自由拖拽调整标签页顺序，点击右侧 + 按钮即使在只读模式下也能立刻新建可编辑标签页，并用 ⌘/Ctrl+←/→ 或双指滑动瞬间切换。

</div>

<article class="ms-doc-article" markdown="1">
### 并行对照与多文档编辑

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/strength_01_local_tabs.jpg' | relative_url }}" alt="每个标签页独立保存各自的撤销栈、滚动位置、光标与 .mkink 批注图层状态。" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

每个标签页独立保存各自的撤销栈、滚动位置、光标与 .mkink 批注图层状态。

- 可将参考资料放在左侧标签，将正在撰写的讲义或技术规格放在右侧标签，通过点击或快捷键瞬间切换。
- **独立上下文记忆**：每个标签页都独立保存各自的 **撤销（Undo）历史、滚动位置、光标位置与批注图层（`.mkink`）状态**。切换到其他标签查阅后再返回，刚才阅读的行与工作状态丝毫不乱。

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### 只读模式 `+` 一键新建空白标签页与常驻标签栏（`v1.0.4`）

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/thumb_tab_plus_unlock.jpg' | relative_url }}" alt="即使处于只读锁定状态，点击右侧 + 按钮也能立刻新建可编辑的空白文档标签页。" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

即使处于只读锁定状态，点击右侧 + 按钮也能立刻新建可编辑的空白文档标签页。

- **只读（锁定）状态下亦可秒建新文档**：即便正在只读浏览或开启了编辑锁，只要点击顶部标签栏右侧的 **`+`** 按钮，就会立即打开一个 **已自动解除编辑锁的空白新标签页** 并聚焦编辑器，可直接开始输入。
- **iPhone · iPad 常驻标签栏**：即使仅打开 1 篇文档或处于空白页，iPhone 与 iPad 顶部也会常驻带有 `+` 按钮的标签栏，无需展开侧边栏即可随时开启新笔记。
- **未保存草稿自动保护**：新建标签时不会影响原有标签页中尚未保存的更改；关闭标签（`⌘W` / `Ctrl+W`）时若存在未保存修改，系统会弹出确认提示防止误丢。

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### 拖拽调整标签顺序与右键菜单（`v1.0.4`）

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/thumb_tab_context_menu.jpg' | relative_url }}" alt="自由拖拽调整标签顺序，或右键菜单一键左移、右移及关闭其他标签页。" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

自由拖拽调整标签顺序，或右键菜单一键左移、右移及关闭其他标签页。

- **iPad · iPhone**：**长按目标标签并左右拖动**，即可实时调整标签排列顺序。
- **Windows（WinUI 3）**：支持 **鼠标拖拽标签** 至任意位置（包括最末尾）；**右键点击标签** 可调出 **向左移动、向右移动、关闭其他所有标签** 菜单；标签数量较多时会自动横向滚动至当前活动标签。
- **Android**：在顶部标签栏长按拖拽或通过菜单即可轻松整理标签顺序。

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### 新建、关闭与快捷键切换标签（`v1.0.4`）

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/thumb_tab_shortcuts.jpg' | relative_url }}" alt="双手无需离开键盘，即可快速新建空白标签、关闭当前标签并在相邻标签间极速跳转。" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

双手无需离开键盘，即可快速新建空白标签、关闭当前标签并在相邻标签间极速跳转。

- **新建空白标签**：顶部 **`+`** 按钮 · `⌘T`（macOS · iPad 外接键盘）· `Ctrl+T`（Windows）
- **关闭当前标签**：`⌘W`（macOS · iPad）/ `Ctrl+W`（Windows）
- **切换上/下一个标签**：macOS · iPad 外接键盘用 **`⌘ + ← / →`**，Windows · Android · DeX 用 **`Ctrl + ← / →`**
- **资源管理器联动**：点击文件树中的 `.md` 时，若已打开则直接跳转至该标签，否则新建标签打开。

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### 移动端双指左右滑动切换标签（`v1.0.4`）

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/thumb_two_finger_swipe.jpg' | relative_url }}" alt="在 iPhone、iPad 与 Android 上通过双指横向滑动，像翻页一样自然切换已打开的文档标签。" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

在 iPhone、iPad 与 Android 上通过双指横向滑动，像翻页一样自然切换已打开的文档标签。

- **直观滑动方向**：双指 **向左滑 → 下一个标签**，**向右滑 → 上一个标签**，单手或平板握持时都极易操作。
- **零手势冲突**：Preview 与 Code 模式通用，智能避开双指捏合缩放、竖向滚动与扩展边距横向滚动。

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### 硬件键盘平滑滚动文档（`v1.0.4`）

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/thumb_kbd_scroll.jpg' | relative_url }}" alt="无论在只读、批注还是编辑状态下，都能用实体键盘流畅浏览长文档且不丢失光标位置。" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

无论在只读、批注还是编辑状态下，都能用实体键盘流畅浏览长文档且不丢失光标位置。

- **只读与批注模式**：支持 `↑`/`↓`/`←`/`→`、`PageUp`/`PageDown`、`Home`/`End`、`Space`/`Shift+Space` 在 Preview 与 Code 视图平滑滚动*（macOS 批注模式保留 `Space+拖拽` 平移）*。
- **编辑中（Preview · Code · 分屏通用）**：按下 **`Ctrl + ↑ / ↓`**（Windows · Android）或 **`⌘ + ↑ / ↓`** · **`⌥⌘ + ↑ / ↓`**（macOS · iPad 外接键盘），在不丢失打字光标的情况下上下滚动。

</div>
</div>
</article>

</section>

<section class="ms-doc-section" markdown="1">
## 2. 最近文件历史（`⌃⌘4`）与置顶固定

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/man_recent_pin.jpg' | relative_url }}" alt="在最近文件历史（⌃⌘4）中自由切换时间顺序与文件夹分组视图，并将常用核心文档置顶固定。" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

在最近文件历史（⌃⌘4）中自由切换时间顺序与文件夹分组视图，并将常用核心文档置顶固定。

当挂载了多个工作区文件夹时，再也不必回忆“昨晚修改的那篇文档存在哪个目录”。

</div>

<article class="ms-doc-article" markdown="1">
### 按时间线查看 vs 按文件夹分组查看

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/thumb_recent_view_toggle.jpg' | relative_url }}" alt="一键切换按最近打开时间排列的时间线视图与按工作区文件夹分组视图。" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

一键切换按最近打开时间排列的时间线视图与按工作区文件夹分组视图。

- 点击左侧极简侧轨的 **时钟图标（`⌃⌘4`）**，即可按最近访问时间倒序列出所有近期文档。
- 通过顶部切换按钮，可在 **时间线列表** 与 **工作区文件夹分组视图** 之间自由切换。

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### 常用文档顶部置顶（Pin）

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/man_recent_pin.jpg' | relative_url }}" alt="点击常用文档旁的图钉图标，即可将其永久置顶固定在最近文件列表最上方。" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

点击常用文档旁的图钉图标，即可将其永久置顶固定在最近文件列表最上方。

- 为每天都会打开的 `TODO.md`、本学期核心讲义或项目索引文档点击右侧 **图钉图标**，即可将其永久固定在最近列表最上方。
- 即使文档随后被重命名或移动到其他文件夹，历史记录也会自动追踪最新路径。

</div>
</div>
</article>

</section>

<section class="ms-doc-section" markdown="1">
## 3. 极速模糊匹配（Fuzzy）快速打开（`⌘P`）

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/man_quickopen_modes.jpg' | relative_url }}" alt="仅用 ⌘P 快速打开搜索框即可一键切换 3 种模式：模糊搜索文件、输入 # 跳转文档标题、输入 > 直达命令面板执行任意操作。" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

仅用 ⌘P 快速打开搜索框即可一键切换 3 种模式：模糊搜索文件、输入 # 跳转文档标题、输入 > 直达命令面板执行任意操作。

熟悉 VS Code 或专业 IDE 的用户一定会爱上这个功能：双手无需离开键盘，0.1 秒内直达任意工作区的任何文档。

</div>

<article class="ms-doc-article" markdown="1">
### 模糊搜索：仅输入零散字符即可精准命中

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/man_quickopen_modes.jpg' | relative_url }}" alt="按下 ⌘P 仅需输入文件名的零散字符，模糊匹配引擎即可瞬间定位目标文档。" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

按下 ⌘P 仅需输入文件名的零散字符，模糊匹配引擎即可瞬间定位目标文档。

- 按下 `⌘P` 后输入文件名的任意片段即可。例如要打开 `04-slides-mp4.md` 或 `2026-架构设计-讲义.md`，只需输入 `架构 讲义` 或 `04 mp4` 这样跳字组合，模糊匹配引擎便会将最符合的文件排在首位。
- 使用 `↑` / `↓` 方向键选中并按 `Enter`，立即在新标签页中打开。

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### 同一搜索框内支持 `#` 标题跳转与 `>` 命令执行

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/manual_shortcuts_hero.jpg' | relative_url }}" alt="在同一 ⌘P 搜索框中输入 # 跳转标题大纲，输入 > 瞬间切换至命令面板。" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

在同一 ⌘P 搜索框中输入 # 跳转标题大纲，输入 > 瞬间切换至命令面板。

在 `⌘P` 搜索框开头加上一个前缀符号，即可即时切换模式：
- **输入 `#`（当前文档目录跳转）**：在 `#` 后输入标题关键字，快速滚动定位到长文档中的指定 `H1–H6` 章节。
- **输入 `>`（切换命令面板）**：输入 `>` 即刻转为 **命令面板（`⇧⌘K`）** 模式，直接搜索并执行切换主题、启动幻灯片演示、插入 Mermaid、导出文档等全部应用命令。

> **效率养成建议**：翻找左侧目录树之前，先试试按下 **`⌘P`**。坚持使用三天，您的文档切换与导航速度会有肉眼可见的翻倍提升。

</div>
</div>
</article>

</section>

---

[← 上一篇：2.1 工作区与文件资源管理器]({{ '/zh/start/workspace/01-workspace-explorer.html' | relative_url }}) | [手册首页]({{ '/zh/start/' | relative_url }}) | [下一篇：2.3 云盘同步策略 →]({{ '/zh/start/workspace/03-cloud-sync.html' | relative_url }})
