---
layout: docs
title: "7.1 仓库初始化、Diff 对比与变更管理"
section: "用户手册"
version: MarkSketch v1.1.1
---

# 7.1 仓库初始化、Diff 对比与变更管理

{% include manual_figure.html lang="zh" key="git_sidebar" %}

<section class="ms-doc-section" markdown="1">
## 1. 打开内置 Git 面板（`⌃⌘3` / `Ctrl+Shift+3`）

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/feat_showcase_git_studio.jpg' | relative_url }}" alt="1. 打开内置 Git 面板（⌃⌘3 / Ctrl+Shift+3）" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

- **macOS（`⌃⌘3`）· Windows（`Ctrl+Shift+3`）**：点击左侧极简侧轨的 **分支图标** 展开内置 Git 版本控制抽屉。
- **iPad · iPhone**：在资源管理器或顶部工具栏的 Git 菜单中打开内置 Git 版本控制面板。*（Android 端以云盘 SAF 同步为主）*
- 同时挂载了多个工作区时，面板会自动展示当前活动工作区的 Git 仓库状态与变更文件计数。

</div>
</section>

<section class="ms-doc-section" markdown="1">
## 2. 初始化新 Git 仓库（`git init` — macOS · iPad · iPhone）

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/git/promo_git_hero.jpg' | relative_url }}" alt="2. 初始化新 Git 仓库（git init — macOS · iPad · iPhone）" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

当选中尚未纳入 Git 管理的普通工作区文件夹时，面板会展示 **`初始化 Git 仓库`** 引导卡片。*（Windows 会自动识别已有 Git 仓库目录。）*
- **点击 `初始化 Git 仓库` 按钮**：以 `main` 作为默认分支创建仓库，并自动生成 `.gitignore` 忽略常见系统临时文件（`.DS_Store`、`._*`、`Thumbs.db`）。
- **`.mkink` 批注文件跟踪选项**：
  - **取消勾选（忽略）**：将 `*.mkink` 写入 `.gitignore`，团队仓库中只保存纯净的 `.md` 文档。
  - **勾选（跟踪）**：将课堂批注文件（`.mkink`）一并纳入版本历史管理。

</div>
</section>

<section class="ms-doc-section" markdown="1">
## 3. 变更状态徽章与内联 Diff 查看器

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/thumb_git_diff_pat.jpg' | relative_url }}" alt="3. 变更状态徽章与内联 Diff 查看器" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

借助 M · A · U · D 彩色状态徽章与内联 Diff 对比视图，直观核对每一行增删改动并按文件暂存或还原。

- **状态徽章**：在文件资源管理器与 Git 面板列表中，每个变更文件都会清晰标注彩色状态徽章：
  - **`M`（已修改）**：已跟踪文件的内容发生更改
  - **`A`（已新增）**：新文件已加入暂存区
  - **`U`（未跟踪）**：尚未加入 Git 跟踪的新文件
  - **`D`（已删除）**：已跟踪的文件被移除
- **内联 Diff 对比视图（macOS · iPad · iPhone）**：点击变更列表中的任意文件，即可按行清晰比对新增内容（**`+` 绿色**）与删除内容（**`-` 红色**）。

</div>
</section>

<section class="ms-doc-section" markdown="1">
## 4. 暂存、取消暂存与丢弃更改

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/strength_05_git_export.jpg' | relative_url }}" alt="4. 暂存、取消暂存与丢弃更改" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

- **暂存（`+`）**：macOS · iPad · iPhone 支持按单个文件选择性暂存或一键全部暂存；Windows 提供 **`暂存并提交`** 一键将全部改动暂存并提交。
- **取消暂存（`-`）**：将已暂存的文件撤回至工作区变更列表。
- **丢弃更改（还原 — macOS）**：将已修改文件恢复至上一次提交的内容（未跟踪的新文件经确认后安全移入废纸篓）。

---

[← 上一篇：6.5 PDF 阅读、.pdf.mkink 批注与 PDF 演示]({{ '/zh/start/annotation/05-pdf-viewer-ink.html' | relative_url }}) | [手册首页]({{ '/zh/start/' | relative_url }}) | [下一篇：7.2 提交、快照恢复与分支管理 →]({{ '/zh/start/git/02-commits-snapshots-branches.html' | relative_url }})

</div>
</section>
