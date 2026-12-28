---
layout: docs
title: "2.4 模块化文档拆分与内联合并（![标题](./文件.md)）"
section: "Markdown 语法"
version: MarkSketch v1.1.1
---

# 2.4 模块化文档拆分与内联合并（`![标题](./文件.md)`）

撰写长篇课程讲义、技术手册或书稿时，可以将内容拆分为多个独立的 `.md` 子文件分别维护，再在 **主文档（Master Document）中像一整篇完整文档一样内联展开预览与导出**。

> **各平台支持情况**：
> - **macOS**：完整支持（内联渲染 · 选区拆分 `⌥⌘E` · 按 `##` 自动拆分 · 内联卡片控制条 · 单文件 `.md` 合并导出 `⇧⌘M`）
> - **iPad · iPhone**：基于共享 MarkSketch 核心引擎支持内联包含渲染、汇总大纲目录与循环引用防护
> - **Windows**：支持 `![标题](./sub.md)` 内联包含渲染，以及独立 HTML / GitHub 导出自动合并
> - **Android**：暂未支持*（计划于后续更新中补齐）*

<section class="ms-doc-section" markdown="1">
## 1. 基础写法

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/strength_01_local_tabs.jpg' | relative_url }}" alt="1. 基础写法" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

在单独一行上，采用与图片相同的 `![...]` 语法填入 `.md` / `.markdown` / `.mkd` 文件相对路径，MarkSketch 会将该子文件的正文 **无缝内联展开渲染到当前位置**：

```markdown
# MarkSketch 完整实战教程

![第 1 章. 快速上手](./chapters/01_intro.md)

![第 2 章. 核心语法](./chapters/02_syntax.md)

![第 3 章. 综合实战](./chapters/03_project.md)
```

- 与普通图片语法（`![示意图](./img/a.png)`）完全不冲突——仅当目标文件扩展名为 `.md`、`.markdown` 或 `.mkd` 时触发文档包含（Include）机制。

</div>
</section>

<section class="ms-doc-section" markdown="1">
## 2. 文档拆分与合并完整工作流

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/man_explorer_drag.jpg' | relative_url }}" alt="2. 文档拆分与合并完整工作流" loading="lazy">
</figure>

<article class="ms-doc-article" markdown="1">
### 1. 将选中区块拆分为独立文件（`⌥⌘E`）

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/thumb_rich_copy_paste.jpg' | relative_url }}" alt="1. 将选中区块拆分为独立文件（⌥⌘E）" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

1. 在 Code 或 Preview 中选中希望独立成篇的若干行或区块。
2. 右键选择 **`将选中区块拆分为独立 Markdown 文件并内联引用...`**（或按快捷键 **`⌥⌘E`**）。
3. 系统会在指定路径创建新的 `.md` 文件，并将原选区自动替换为 `![标题](./新文件.md)` 一行引用。

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### 2. 插入已有子文档引用

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/man_explorer_drag.jpg' | relative_url }}" alt="2. 插入已有子文档引用" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- 通过格式工具栏的 **文档拆分/合并菜单** 挑选已有 `.md` 文件；
- 或在左侧文件资源管理器中右键目标 `.md` 文件 → 点击 **`以链接形式合并到当前文档`**，即刻插入相对路径引用。

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### 3. 按二级标题（`##`）一键自动拆分

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/thumb_syntax_headings_format.jpg' | relative_url }}" alt="3. 按二级标题（##）一键自动拆分" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- 执行菜单 **格式 → 文档拆分与合并 → 按标题（##）自动拆分为多个文件...**，系统将把当前文档的每一个 `##` 章节批量导出为独立子文件（`01_标题.md`、`02_标题.md` ...），同时自动将主文档重写为整洁的内联引用目录。

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### 4. Preview 内联卡片快捷控制条

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/strength_02_live_preview.jpg' | relative_url }}" alt="4. Preview 内联卡片快捷控制条" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

展开在 Preview 中的每一篇子文档顶部都配有便捷控制条，可一键完成以下操作：

- **`折叠 / 展开`**：临时折叠较长的子文档内容以便浏览全局。
- **`打开`**：立即跳转打开该子 `.md` 文件进行独立编辑。
- **`合并回正文`**：仅将该引用展开为实际文本写回主文档。
- **`创建新文件`**：若提前写下了尚未创建的子文件路径，点击一下即可自动新建该 `.md` 文件。

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### 5. 全量合并与单文件导出

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/thumb_pptx_docx_export.jpg' | relative_url }}" alt="5. 全量合并与单文件导出" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- 直接将原主文档展平为单文件：**格式 → 文档拆分与合并 → 将全部子文档合并至正文**
- 保持原有拆分结构不变，另行输出一份合集文件：**文件 → 导出 → 导出为合并单一 Markdown（`⇧⌘M`）** *（详情见 [5.1 7 种格式文档导出]({{ '/zh/start/export/01-export-formats.html' | relative_url }})）*

</div>
</div>
</article>
</section>

<section class="ms-doc-section" markdown="1">
## 3. 内置安全防护机制

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/thumb_autosave_lock.jpg' | relative_url }}" alt="3. 内置安全防护机制" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

- **自动拦截循环引用**：检测到 `A.md → B.md → A.md` 循环包含时自动安全终止。
- **最大嵌套深度保护**：限制最多 5 层嵌套，彻底杜绝无限递归。
- **自动隐藏子文档 YAML Frontmatter**：自动剔除子文件顶部的 `--- ... ---` 元数据区，保证正文连贯流畅。
- **自动修正子文档图片相对路径**：子文件夹内引用的 `./img/...` 图片在主文档中依然能精准加载，绝不裂图。
- **汇总统一大纲目录**：所有被包含子文档中的 `#`–`######` 标题都会汇总呈现在左侧大纲目录树（`⌃⌘2`）中。

---

[← 上一篇：2.3 提示框（:::callout 兼容说明）]({{ '/zh/syntax/extended/03-callouts.html' | relative_url }}) | [扩展语法概览]({{ '/zh/syntax/extended/' | relative_url }}) | [下一篇：2.5 荧光高亮、离线数学公式与 Frontmatter →]({{ '/zh/syntax/extended/05-highlight-math-yaml.html' | relative_url }})

</div>
</section>
