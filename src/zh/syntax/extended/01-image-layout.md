---
layout: docs
title: "2.1 图片尺寸、对齐、比例与图注（Markdown2）"
section: "Markdown 语法"
version: MarkSketch v1.1.1
---

# 2.1 图片尺寸、对齐、比例与图注（`![alt](url){...}`）

标准 Markdown 的 `![alt](url)` 无法指定显示宽度、水平对齐或图片说明。
MarkSketch 在标准图片语法后方追加简洁的 **`{...}` 属性块**，并在 macOS Preview 中提供 **鼠标拖拽缩放与浮动工具栏**，让图文排版优雅又轻松。

---

> **四大平台通用核心属性**：`w=<N%|Npx>`、`center`、`right`、`shadow`、`caption="..."` 在 **macOS · Windows · iPad/iPhone · Android 全平台** 均一致渲染。`ratio=`、`fit=`、`float=`、Obsidian `|WxH` 写法及第 3 节的 Preview 拖拽调图属于 **macOS（MarkSketch 引擎）** 进阶特性。*（圆角属性在 macOS/iPadOS/Android 支持 `round`/`radius=`，Windows 支持 `rounded`）*

<section class="ms-doc-section" markdown="1">
## 1. 支持属性完整清单

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/thumb_ai_image_svg.jpg' | relative_url }}" alt="1. 支持属性完整清单" loading="lazy">
</figure>

<article class="ms-doc-article" markdown="1">
### 尺寸与对齐（四平台核心）

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/thumb_syntax_columns_layout.jpg' | relative_url }}" alt="尺寸与对齐（四平台核心）" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **`width=<值>` / `w=<值>`**：指定宽度（`w=60%`、`w=480`、`w=480px`）；省略高度时自动保持原图比例。
- **`align=<方向>` / `left`、`center`、`right`**：设置块级图片的水平对齐方式（默认 `left`）。
- **`caption="..."`**：在图片下方渲染语义化 `<figcaption>` 图注（例如 `caption="图 1. 系统架构图"`）。

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### 装饰样式

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/thumb_ai_image_svg.jpg' | relative_url }}" alt="装饰样式" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **`shadow`**：添加柔和立体的投影效果（全平台）。
- **`border`**：添加 1px 精致边框，便于区分白底截图与页面背景（macOS · iPad/iPhone · Android）。
- **`radius=<px>` / `round` / `rounded`**：设置圆角效果（macOS · iPadOS · Android 使用 `round`/`radius=`，Windows 使用 `rounded`）。

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### 高级宽高比与文字环绕（macOS · iPad/iPhone MarkSketch 引擎）

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/platform_01_mac.jpg' | relative_url }}" alt="高级宽高比与文字环绕（macOS · iPad/iPhone MarkSketch 引擎）" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **`height=<值>` / `h=<值>`**：指定高度（`h=300`、`h=300px`、`h=50vh`）。
- **`ratio=<比例>` / `aspect=<比例>`**：通过 CSS `aspect-ratio` 锁定展示比例（`16:9`、`4:3`、`1:1`、`3:2`、`21:9`、`auto`、`free`）。
- **`fit=<填充方式>`**：配合比例使用（`contain` 默认、`cover`、`fill`）。
- **`float=<方向>`**：允许正文文字环绕图片排布（`float=left`、`float=right`）。

</div>
</div>
</article>
</section>

<section class="ms-doc-section" markdown="1">
## 2. 实战写法示例

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/thumb_syntax_columns_layout.jpg' | relative_url }}" alt="2. 实战写法示例" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

```markdown
<!-- 1. 宽度 60% + 居中对齐 + 柔和阴影 -->
![系统架构](./img/arch.png){w=60% center shadow}

<!-- 2. 16:9 裁剪比例 + 圆角 + 边框 + 图注 -->
![课程封面](./img/cover.jpg){w=80% center ratio=16:9 fit=cover border radius=12 caption="图 1. MarkSketch 实机界面"}

<!-- 3. 两张图并排放在同一行（非常适合前后对比） -->
![优化前](./img/before.png){w=48% border} ![优化后](./img/after.png){w=48% border}

<!-- 4. 嵌入正文行内的小图标 -->
点击保存按钮 ![图标](./img/save.png){h=18} 完成存盘。

<!-- 5. 兼容读取 Obsidian 竖线尺寸写法 -->
![应用截图|480x320](./img/shot.png)
```

</div>
</section>

<section class="ms-doc-section" markdown="1">
## 3. 在 Preview 中用鼠标直接调图（macOS 所见即所得）

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/strength_02_live_preview.jpg' | relative_url }}" alt="3. 在 Preview 中用鼠标直接调图（macOS 所见即所得）" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

无需背诵任何属性名。通过 **剪贴板粘贴、工具栏插入或拖拽导入的图片都会立即封装为 `figure` 块**，单击图片即可所见即所得调整尺寸、对齐与图注：

- **右下角拖拽缩放手柄**：拖动鼠标实时缩放图片宽度（按住 `Shift` 拖拽可自由调整宽高比）
- **智能避障迷你浮动工具栏**：自动避开左侧边栏（`--mq-left-inset`）与右侧滚动条，始终在图片上方 10px 处完整呈现：
  - **对齐**：`[居左]` `[居中]` `[居右]`
  - **宽度预设**：`[25%]` `[50%]` `[75%]` `[100%]` `[原始尺寸]`
  - **比例与填充**：`[原始比例]` `[16:9]` `[4:3]` `[1:1]` + `[适应 / 铺满]`
  - **样式**：`[边框]` `[阴影]` `[圆角]` `[图注]`
- **自动清理源码**：所有属性重置为默认值时，自动移除源码中的 `{...}` 属性块，还原为最纯净的标准 Markdown。
- **接入统一撤销栈**：调图与样式改动同样支持 `⌘Z` / `⇧⌘Z` 一键撤销或重做。

</div>
</section>

<section class="ms-doc-section" markdown="1">
## 4. 防误判与安全规范

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/thumb_autosave_lock.jpg' | relative_url }}" alt="4. 防误判与安全规范" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

- **避免与普通花括号冲突**：像 `![示意图](./a.png) {这是一段普通注释}` 这样不包含合法属性键的文本不会被误识别为属性块，原样保留。
- **防范 CSS 注入**：所有长度、比例与对齐参数均经过严格白名单正则与枚举校验，彻底杜绝恶意 CSS 注入。
- **GitHub 兼容自动转换**：执行 **文件 → 导出 → GitHub 兼容标准 Markdown（`.md`）** 时，自动转为 `<p align="center"><img ...></p>` 标准 HTML。

---

[← 扩展语法概览]({{ '/zh/syntax/extended/' | relative_url }}) | [语法指南首页]({{ '/zh/syntax/' | relative_url }}) | [下一篇：2.2 多栏布局（:::columns） →]({{ '/zh/syntax/extended/02-columns.html' | relative_url }})

</div>
</section>
