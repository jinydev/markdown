---
layout: docs
title: "2.3 提示框（:::callout 向下兼容说明）"
section: "Markdown 语法"
version: MarkSketch v1.1.1
---

# 2.3 提示框（`:::callout{...}`）*（向下兼容 · `v1.1.1` 起推荐使用 `> [!颜色]`）*

> **`v1.1.1` 变更说明**：由于 `:::callout` 不属于标准 Markdown 语法且与引用块功能重叠，已从 **格式工具栏与菜单插入项中移除**。撰写新文档时，推荐使用与 GitHub、Obsidian 互通的标准 **[1.2 8 色语义 `>` 引用块（`> [!primary]` – `> [!note]`）]({{ '/zh/syntax/standard/02-lists-quotes.html' | relative_url }})**。既有文档中的 `:::callout` 语法将继续完整向下兼容渲染。

`:::callout` 用于在讲义提示、核心指引、注意事项与风险警告等场景中渲染带有色彩标识与标题栏的 **可视化强调框**。

<section class="ms-doc-section" markdown="1">
## 1. 基础结构、简写语法与 5 种预设类型

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/thumb_syntax_lists_quotes.jpg' | relative_url }}" alt="1. 基础结构、简写语法与 5 种预设类型" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

除标准的 `:::callout{类型 title="标题"}` 写法外，还支持省略花括号的 **简写写法（`:::tip 标题`、`:::warning 注意`、`:::caution`、`:::info`、`:::note`）**。

```markdown
:::callout{类型 title="自定义标题"}
在此填写需要重点强调的内容（完整支持列表、代码、链接等 Markdown 语法）。
:::

<!-- 简写语法（macOS） -->
:::tip 快速提示
无需花括号，直接使用 `:::tip`、`:::warning`、`:::caution`、`:::info`、`:::note` 即可编写。
:::
```

</div>

<article class="ms-doc-article" markdown="1">
### 支持的 5 种提示框类型

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/thumb_syntax_lists_quotes.jpg' | relative_url }}" alt="支持的 5 种提示框类型" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **`note`（默认标题：备注）** — 补充说明与背景知识 → GitHub 导出为 `> [!NOTE]`
- **`info`（默认标题：信息）** — 核心说明与指引 → GitHub 导出为 `> [!NOTE]` *（macOS · iPad/iPhone · Windows）*
- **`tip`（默认标题：提示）** — 实战技巧与快捷键建议 → GitHub 导出为 `> [!TIP]`

</div>
</div>

<div class="ms-doc-article-wide" markdown="1">

- **`warning`（默认标题：注意）** — 常见易错点与注意事项 → GitHub 导出为 `> [!WARNING]`
- **`danger`（默认标题：警告）** — 数据丢失、安全风险等重要警示 → GitHub 导出为 `> [!CAUTION]` *（Android 额外支持 `important`、`caution` 别名）*
- 若省略 `title="..."`，将自动显示对应类型的本地化默认标题。
- **四平台通用兼容**：`note`、`tip`、`warning`、`danger` 4 种类型在 **macOS · Windows · iPad/iPhone · Android** 均一致渲染为强调框（macOS · iPadOS · Windows 同时支持 `info`，Android 额外支持 `important`/`caution` 别名），且全平台在导出 GitHub 兼容 Markdown 时均自动转为 GitHub Alerts 语法。

</div>
</article>
</section>

<section class="ms-doc-section" markdown="1">
## 2. 实战写法示例

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/manual_03_syntax.jpg' | relative_url }}" alt="2. 实战写法示例" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

```markdown
:::callout{tip title="实用技巧"}
在工具栏选择对应布局或引用配色，即可直接在 Preview 当前光标位置快速插入结构化区块。
:::

:::callout{warning title="外部编辑器联动注意"}
如果使用 VS Code 等外部编辑器修改了文件，请点击顶部文件名旁的 **重新加载（`⇧⌘R`）** 同步最新内容。
:::

:::callout{danger title="安全警告"}
切勿将 API 密钥或 Personal Access Token（PAT）明文写入 Markdown 正文，请务必使用 **偏好设置（`⌘,`）** 的本地加密存储。
:::
```

**MarkSketch 渲染效果：**
<div class="p-3 rounded-3 my-3" style="background: #f0fdf4; border-left: 4px solid #16a34a;">
  <div class="fw-bold small mb-1" style="color: #15803d;">提示：实用技巧</div>
  <div class="small text-dark">在工具栏选择对应布局或引用配色，即可直接在 Preview 当前光标位置快速插入结构化区块。</div>
</div>

<div class="p-3 rounded-3 my-3" style="background: #fffbeb; border-left: 4px solid #d97706;">
  <div class="fw-bold small mb-1" style="color: #b45309;">注意：外部编辑器联动注意</div>
  <div class="small text-dark">如果使用 VS Code 等外部编辑器修改了文件，请点击顶部文件名旁的 <strong>重新加载（<code>⇧⌘R</code>）</strong> 同步最新内容。</div>
</div>

<div class="p-3 rounded-3 my-3" style="background: #fef2f2; border-left: 4px solid #dc2626;">
  <div class="fw-bold small mb-1" style="color: #b91c1c;">警告：安全警告</div>
  <div class="small text-dark">切勿将 API 密钥或 Personal Access Token（PAT）明文写入 Markdown 正文，请务必使用 <strong>偏好设置（<code>⌘,</code>）</strong> 的本地加密存储。</div>
</div>

</div>
</section>

<section class="ms-doc-section" markdown="1">
## 3. Preview 原地编辑与外部共享

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/git/promo_git_github_sync.jpg' | relative_url }}" alt="3. Preview 原地编辑与外部共享" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

- **所见即所得编辑**：在 Preview 模式下直接点击提示框内部即可修改文本内容。
- **GitHub 兼容自动转换**：执行 **文件 → 导出 → GitHub 兼容标准 Markdown（`.md`）** 时，自动转换为 GitHub 官方 Alerts 语法（`> [!TIP]`、`> [!WARNING]`、`> [!CAUTION]`）。
- **更轻量的 8 色 `>` 引用块（`v1.1.1`）**：若希望用标准 `>` 语法直接连续混排 `primary`、`secondary`、`info`、`success`、`warning`、`danger`、`tip`、`note` 8 种颜色，请参阅 [1.2 8 色语义 `>` 引用块]({{ '/zh/syntax/standard/02-lists-quotes.html' | relative_url }})。

---

[← 上一篇：2.2 多栏布局]({{ '/zh/syntax/extended/02-columns.html' | relative_url }}) | [扩展语法概览]({{ '/zh/syntax/extended/' | relative_url }}) | [下一篇：2.4 模块化文档拆分与内联合并 →]({{ '/zh/syntax/extended/04-includes.html' | relative_url }})

</div>
</section>
