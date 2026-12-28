---
layout: docs
title: "6.2 滚动与缩放同步及 .mkink 无损存储"
section: "用户手册"
version: MarkSketch v1.1.1
---

# 6.2 滚动与缩放同步及 `.mkink` 无损存储

{% include manual_figure.html lang="zh" key="annotation" %}

<section class="ms-doc-section" markdown="1">
## 1. 基于文档坐标系的 1:1 滚动与缩放同步

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/feature_ink_annotation.jpg' | relative_url }}" alt="1. 基于文档坐标系的 1:1 滚动与缩放同步" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

传统的屏幕画笔工具只是在显示器顶层覆盖一层透明玻璃，只要文档稍微滚动或缩放，画好的线条就会立刻和文字错位。

MarkSketch 的批注图层 **直接绑定在 Markdown 渲染文档的内部坐标系中**：
- **滚动精准跟随**：上下自由滚动长文档时，所有下划线、箭头与文字旁注都会牢牢吸附在对应段落和代码行上同步移动。
- **缩放比例跟随**：授课时无论放大还是缩小字号（macOS `⌘+`/`⌘-`/`⌘0`、Windows 缩放按钮/`Ctrl+0`、移动端双指捏合缩放），矢量笔迹都会以完全一致的比例与位置保持锐利对齐。
- **左右扩展边距自由批注与宽幅预览（`v1.0.4` → `v1.1.0`）**：
  - 在宽屏显示器与全屏状态下，正文阅读宽度已舒展至 **`1020px`**；不仅正文上方可写，**文档左右两侧的宽敞留白区域也会自动开放为扩展批注区**。在桌面端（Windows · macOS）、**iPad**、**Galaxy Tab**、**展开的 Galaxy Z Fold** 等宽屏设备上，您可以像在纸质书页边一样，在正文旁白自由添加批注、指向箭头与补充推导。
  - 所有笔迹坐标均以正文左上角 `(0, 0)` 为基准原点存储（左侧留白为负 `x`、右侧留白为超出正文宽度的 `x`），因此无论调整窗口大小还是跨设备打开，正文与笔迹始终保持 1:1 精准对齐。
  - 当包含页边批注的文档在 **小窗口、iPhone、直板手机或折叠态 Z Fold** 等窄屏设备上打开时，系统会自动开启 **横向滚动** 以完整呈现全部旁白笔记；而无页边批注的普通文档则不会出现多余的横向滚动条。

</div>
</section>

<section class="ms-doc-section" markdown="1">
## 2. 不污染原文的 `.mkink` 伴随文件无损存储

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/man_mkink_sidecar.jpg' | relative_url }}" alt="2. 不污染原文的 .mkink 伴随文件无损存储" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

绝不改动原始 .md 文档一字一行，仅将透明矢量批注图层独立保存在 .mkink 伴随文件中，与滚动 1:1 锁定。

MarkSketch 绝不会把批注数据混写进您的 Markdown（`.md`）源文件中。

```text
我的课程项目/
├── 01_架构介绍.md            ← 纯净标准 Markdown（绝不被批注数据污染）
├── 01_架构介绍.mkink         ← Markdown 矢量批注数据（v1）
├── 01_架构介绍.pdf           ← 原始 PDF（只读保护 · v1.1.0）
├── 01_架构介绍.pdf.mkink     ← PDF 多页矢量批注数据（v2 · 互不冲突）
└── img/
    └── diagram.png
```

- **自动保存与还原**：每画一笔或擦除一笔，系统都会自动写入同目录下的 `<文档名>.mkink` 文件，下次重新打开文档时自动无缝还原。
- **空文件自动清理**：当清空某篇文档的全部批注后，磁盘上不再需要的 `.mkink` 文件会自动清理。
- **移动、重命名、删除全链路联动**：
  - 在任意平台移动或重命名文档时，配套的 `.mkink` 文件会自动跟随迁移和改名。
  - 删除文档时，关联的 `.mkink` 文件也会同步安全清理。
- **五大平台云端无缝接力**：只需将 `.md` 与 `.mkink` 一起放在 iCloud Drive、OneDrive、Google Drive 或 Git 目录中，即可在 **iPad（Apple Pencil）或 Galaxy Tab（S-Pen）上完成手写批注，再回到 Mac / Windows 桌面端直接用于演示和导出 PDF**。
- **受限环境安全回退存储**：在仅具备只读目录权限的独立文件打开场景下，批注仍会自动保存在应用内部安全沙盒中，确保笔迹不丢失。

</div>
</section>

<section class="ms-doc-section" markdown="1">
## 3. 一键显示 / 隐藏批注图层（`⌥⌘H`）

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/annotation/promo_annotation_hero.jpg' | relative_url }}" alt="3. 一键显示 / 隐藏批注图层（⌥⌘H）" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

- 无需删除已有笔迹，随时可在画面上 **暂时隐藏或重新显示批注图层**。
- **快捷键**：**`⌥⌘H`**（或点击格式工具栏的批注眼睛图标，或菜单 **视图 → 显示批注图层**）
- 重新开讲新一期课程时，可以先隐藏历史批注从干净页面讲起；复习答疑时再一键打开全部批注进行回顾。

</div>
</section>

<section class="ms-doc-section" markdown="1">
## 4. 内置 Git 与 `.mkink` 协同策略

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/git/promo_git_hero.jpg' | relative_url }}" alt="4. 内置 Git 与 .mkink 协同策略" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

在内置 Git 面板（`⌃⌘3`）初始化新仓库时，可自由选择是否 **将 `.mkink` 批注加入 `.gitignore` 忽略列表**：
- **个人学习笔记（推荐忽略）**：将 `*.mkink` 写入 `.gitignore`，团队 Git 仓库中只提交纯净的 `.md` 文稿。
- **教学讲义 / 团队共创（推荐纳入跟踪）**：将 `.mkink` 一并纳入 Git 版本控制，实现课堂板书历史追溯、回滚与多设备同步。

---

[← 上一篇：6.1 批注启动与 8 种矢量工具]({{ '/zh/start/annotation/01-tools-8types.html' | relative_url }}) | [手册首页]({{ '/zh/start/' | relative_url }}) | [下一篇：6.3 授课实战与批注 PDF 导出 →]({{ '/zh/start/annotation/03-lecture-pdf.html' | relative_url }})

</div>
</section>
