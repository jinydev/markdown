---
layout: docs
title: "2.2 多栏布局（:::columns）"
section: "Markdown 语法"
version: MarkSketch v1.1.1
---

# 2.2 多栏布局（`:::columns{...}` + `|||`）

打破传统 Markdown 只能自上而下单列堆叠的束缚，无需手写繁琐的 HTML `<div>` 与样式代码，就能简洁地排布 **2 栏至 4 栏左右分栏布局**。
非常适合 **左图右文讲解、双栏代码对比** 或 **三栏核心要点卡片**。

<section class="ms-doc-section" markdown="1">
## 1. 基础结构与简写语法

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/thumb_syntax_columns_layout.jpg' | relative_url }}" alt="1. 基础结构与简写语法" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

使用 `:::columns` 与 `:::` 包裹整个多栏区块，并在各栏之间用单独一行 `|||` 分隔。除标准的 `{...}` 花括号属性语法外，也支持省去花括号的 **简写形式（`:::columns ratio=4:6 divider`）**。

```markdown
:::columns{属性}
第一栏内容（支持标题、段落、图片、列表、代码块等全部语法）
|||
第二栏内容
:::

<!-- 简写语法（可省略花括号 · macOS） -->
:::columns ratio=4:6 divider
左侧栏内容
|||
右侧栏内容
:::
```

---

> **平台支持说明**：`:::columns` + `|||` 以及 `ratio=`、`card` 在 **四大平台全部支持**（`divider` 支持 macOS · iPad/iPhone · Android，`gap=` 支持 macOS · iPad/iPhone · Windows）。第 4 节的 Preview 浮动控制栏与 `valign` / `stack` 为 **macOS（MarkSketch 引擎）** 专属增强功能。

</div>
</section>

<section class="ms-doc-section" markdown="1">
## 2. 支持属性清单

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/syntax_extended_banner.jpg' | relative_url }}" alt="2. 支持属性清单" loading="lazy">
</figure>

<article class="ms-doc-article" markdown="1">
### 全平台核心属性

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/thumb_syntax_columns_layout.jpg' | relative_url }}" alt="全平台核心属性" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **`ratio=<比例>`（简写 `r=<比例>`）**：指定各栏宽度比例（如 `ratio=4:6`、`ratio=3:7`、`ratio=1:2:1`，省略时各栏等宽均分）。
- **`card`**：为每一栏自动加上柔和底色与精致边框，形成卡片风格。

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### 样式、间距与响应式属性

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/thumb_themes_four.jpg' | relative_url }}" alt="样式、间距与响应式属性" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **`divider`** *（macOS · iPad/iPhone · Android）*：在各栏之间绘制 1px 竖向分隔线。
- **`gap=<px>`** *（macOS · iPad/iPhone · Windows）*：自定义栏间距（如 `gap=16`、`gap=28`，默认 `24px`）。
- **`valign=<对齐>`（`top`、`middle`、`bottom`）** *（macOS · iPad/iPhone）*：控制各栏垂直对齐方式（默认 `top`）。
- **`stack=<px>`** *（macOS · iPad/iPhone）*：指定在窄窗口或移动端自动折叠为单列堆叠的宽度阈值（默认 `560px`）。

</div>
</div>
</article>
</section>

<section class="ms-doc-section" markdown="1">
## 3. 实战排版示例

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/feature_preview_split.jpg' | relative_url }}" alt="3. 实战排版示例" loading="lazy">
</figure>

<article class="ms-doc-article" markdown="1">
### 示例 A：双栏对照（`ratio=5:5 divider`）

<div class="ms-doc-article-wide" markdown="1">

```markdown
:::columns{ratio=5:5 divider}
#### 传统写法（Raw HTML）
需要手写冗长的 `<div>` 标签与内联样式，上传至 GitHub 时内联样式还会被剥离。
|||
#### MarkSketch Markdown2 写法
只需 `:::columns` 与 `|||` 即可清爽分栏，并支持一键导出 GitHub 兼容格式。
:::
```

**MarkSketch 渲染效果：**
<div class="row g-0 border rounded-3 p-3 my-3 bg-white">
  <div class="col-md-6 pe-md-3 border-end-md">
    <h6 class="fw-bold text-dark">传统写法（Raw HTML）</h6>
    <p class="small text-secondary mb-0">需要手写冗长的 <code>&lt;div&gt;</code> 标签与内联样式，上传至 GitHub 时内联样式还会被剥离。</p>
  </div>
  <div class="col-md-6 ps-md-3 mt-3 mt-md-0" style="border-left: 1px solid #e2e8f0;">
    <h6 class="fw-bold text-dark">MarkSketch Markdown2 写法</h6>
    <p class="small text-secondary mb-0">只需 <code>:::columns</code> 与 <code>|||</code> 即可清爽分栏，并支持一键导出 GitHub 兼容格式。</p>
  </div>
</div>

</div>
</article>

<article class="ms-doc-article" markdown="1">
### 示例 B：左图右文双栏（`ratio=4:6 middle gap=28`）

<div class="ms-doc-article-wide" markdown="1">

```markdown
:::columns{ratio=4:6 middle gap=28}
![系统架构](./img/arch.png){w=100% round shadow}
|||
### 核心架构要点
- 左侧展示架构图或产品截图。
- 配合 `middle` 属性，右侧文字会自动与左侧图片垂直居中对齐。
:::
```

</div>
</article>

<article class="ms-doc-article" markdown="1">
### 示例 C：三栏摘要卡片（`card gap=16`）

<div class="ms-doc-article-wide" markdown="1">

```markdown
:::columns{card gap=16}
#### 1. 创作
在 Preview 直接打字写作，点击工具栏一键插入多栏布局。
|||
#### 2. 模块化
长篇文稿使用 `![章节](./ch1.md)` 拆分维护、内联审阅。
|||
#### 3. 版本控制
借助内置 Git（`⌃⌘3`）对比 Diff 并随时恢复历史快照。
:::
```

**MarkSketch 渲染效果：**
<div class="row g-3 my-3">
  <div class="col-md-4"><div class="p-3 border rounded-3 bg-light h-100"><h6 class="fw-bold text-dark">1. 创作</h6><p class="small text-secondary mb-0">在 Preview 直接打字写作，点击工具栏一键插入多栏布局。</p></div></div>
  <div class="col-md-4"><div class="p-3 border rounded-3 bg-light h-100"><h6 class="fw-bold text-dark">2. 模块化</h6><p class="small text-secondary mb-0">长篇文稿使用 <code>![章节](./ch1.md)</code> 拆分维护、内联审阅。</p></div></div>
  <div class="col-md-4"><div class="p-3 border rounded-3 bg-light h-100"><h6 class="fw-bold text-dark">3. 版本控制</h6><p class="small text-secondary mb-0">借助内置 Git（<code>⌃⌘3</code>）对比 Diff 并随时恢复历史快照。</p></div></div>
</div>

</div>
</article>
</section>

<section class="ms-doc-section" markdown="1">
## 4. Preview 光标插入与浮动控制栏操作（macOS）

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/strength_02_live_preview.jpg' | relative_url }}" alt="4. Preview 光标插入与浮动控制栏操作（macOS）" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

- **一键插入模板**：点击格式工具栏的 **多栏图标** 或菜单 **格式 → Markdown2 多栏布局**，立即在 Preview 当前光标处插入多栏模板。
- **Preview 顶部浮动控制栏**：点击多栏区块即可唤出快捷工具条：
  - 切换比例：`[1:1]` `[4:6]` `[6:4]` `[3:7]`
  - 垂直对齐：`[顶对齐]` `[居中]` `[底对齐]`
  - 视觉样式：`[分隔线]` `[卡片]`
  - 调整结构：`[+ 添加一栏]` `[- 删除一栏]` `[取消分栏]`
- **保护代码块内的 `|||`**：若栏内的围栏代码块（```` ``` ````）里包含 `|||` 字符，解析器会严格保护，绝不会误拆为分栏线。
- **同步大纲目录树**：多栏内部编写的各级标题（`###`、`####`）同样会自动同步显示到左侧大纲目录树（`⌃⌘2`）中。

---

[← 上一篇：2.1 图片尺寸、对齐与图注]({{ '/zh/syntax/extended/01-image-layout.html' | relative_url }}) | [扩展语法概览]({{ '/zh/syntax/extended/' | relative_url }}) | [下一篇：2.3 提示框（:::callout 兼容说明） →]({{ '/zh/syntax/extended/03-callouts.html' | relative_url }})

</div>
</section>
