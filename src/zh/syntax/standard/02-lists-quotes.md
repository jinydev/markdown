---
layout: docs
title: "1.2 列表、任务清单、多色引用块与水平分隔线"
section: "Markdown 语法"
version: MarkSketch v1.1.1
---

# 1.2 列表、任务清单、多色引用块与水平分隔线

<section class="ms-doc-section" markdown="1">
## 1. 无序列表（`-`、`*`、`+`）— 一级完整支持

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/thumb_syntax_lists_quotes.jpg' | relative_url }}" alt="1. 无序列表（-、、+）— 一级完整支持" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

在 `-`、`*` 或 `+` 之后加一个空格即可编写项目符号列表：

```markdown
- 苹果
- 香蕉
- 樱桃
```

- 苹果
- 香蕉
- 樱桃

</div>
</section>

<section class="ms-doc-section" markdown="1">
## 2. 有序列表（`1.`、`2.`、...）— 一级完整支持

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/manual_02_editing.jpg' | relative_url }}" alt="2. 有序列表（1.、2.、...）— 一级完整支持" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

在数字后加英文句点（`.`）或右括号（`)`）即可编写编号列表。修改第一项的起始数字时，列表会按指定序号（`start`）自动顺延：

```markdown
1. 需求分析
2. 架构设计与编码
3. 测试与发布
```

1. 需求分析
2. 架构设计与编码
3. 测试与发布

> **说明（部分支持）**：当前 MarkSketch 解析引擎以一级列表为标准进行渲染，通过空格缩进编写的二、三级嵌套子列表会被展平至同一层级。

</div>
</section>

<section class="ms-doc-section" markdown="1">
## 3. 任务清单（GFM Task List）— 双向点击同步

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/thumb_syntax_lists_quotes.jpg' | relative_url }}" alt="3. 任务清单（GFM Task List）— 双向点击同步" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

使用 `- [ ]`（未完成）或 `- [x]`（已完成）创建待办复选框。
**在 MarkSketch Preview 视图中直接点击复选框，系统会精准定位源码对应行号并自动在 `[ ]` 与 `[x]` 之间双向切换。**

```markdown
- [x] 梳理 Markdown 标准语法
- [x] 验证 MarkSketch 全平台支持情况
- [ ] 学习 MarkSketch 扩展语法（Markdown2）
```

- [x] 梳理 Markdown 标准语法
- [x] 验证 MarkSketch 全平台支持情况
- [ ] 学习 MarkSketch 扩展语法（Markdown2）

</div>
</section>

<section class="ms-doc-section" markdown="1">
## 4. 引用块（Blockquotes）— 完整支持

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/strength_02_live_preview.jpg' | relative_url }}" alt="4. 引用块（Blockquotes）— 完整支持" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

在行首添加 `>` 即可创建引用块，并支持在引用块内部递归解析标题、列表、代码块以及使用 `>>` 构成的 **嵌套引用**：

```markdown
> 优秀的文档应当和代码一样清晰易读。
>
> > 嵌套引用块同样完整支持递归解析。
```

> 优秀的文档应当和代码一样清晰易读。
>
> > 嵌套引用块同样完整支持递归解析。

> **提示**：如需了解旧版标题式强调框，可查看 [2.3 提示框（`:::callout` 兼容说明）]({{ '/zh/syntax/extended/03-callouts.html' | relative_url }})；若想在标准 `>` 语法中直接混排多种语义色块，推荐使用下方的 **8 色语义 `>` 引用块（`v1.1.1`）**。

</div>

<article class="ms-doc-article" markdown="1">
### 4.1 8 色语义 `>` 引用块（支持连续混排 · `v1.1.1`）

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/thumb_syntax_lists_quotes.jpg' | relative_url }}" alt="4.1 8 色语义 > 引用块（支持连续混排 · v1.1.1）" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

在 `>` 后紧跟 `[!颜色]` 标签，即可无需空行直接连续混排 **8 种语义色彩（`primary`、`secondary`、`info`、`success`、`warning`、`danger`、`tip`、`note`）**。每当出现新的 `[!颜色]` 标签时，渲染引擎会自动拆分为独立彩色卡片块：

</div>
</div>

<div class="ms-doc-article-wide" markdown="1">

```markdown
> 这是默认样式的普通引用文本。
> [!primary] 使用主色调（Primary）强调核心目标。
> [!secondary] 补充次要说明（Secondary）。
> [!info] 提供背景参考信息（Info）。
> [!success] 全部校验已顺利通过（Success）。
> [!warning]
> 第一条注意事项
> 第二条注意事项（支持多行连续书写）
> [!danger] 需要立即处理的风险警告（Danger）。
> [!tip] 分享实用进阶技巧（Tip）。
> [!note] 添加补充备注（Note）。
```

- **格式工具栏配色下拉菜单**：点击顶部工具栏的引用按钮，即可从默认 `>` 与 8 种彩色圆点菜单中一键插入，或即时切换当前引用块的颜色。
- **大小写不敏感别名兼容**：`[!warn]` → `warning`，`[!caution]` / `[!error]` → `danger`，`[!important]` → `note`。
- **全平台与全模式一致渲染**：在 macOS、Windows、iOS、Android 四大平台的 Preview、Code 语法高亮、16:9 幻灯片演示、Quick Look、HTML/PDF/PPTX/DOCX 导出中均随浅色/深色主题自动适配。

</div>
</article>
</section>

<section class="ms-doc-section" markdown="1">
## 5. 水平分隔线（Horizontal Rules）— 完整支持

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/thumb_syntax_headings_format.jpg' | relative_url }}" alt="5. 水平分隔线（Horizontal Rules）— 完整支持" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

在单独一行输入 3 个及以上 `-`、`*` 或 `_`，即可绘制水平分隔线（`<hr>`）：

```markdown
---
***
___
```

- **Preview 实时转换**：在 Preview 编辑模式下于空行键入 `---` 并按 `Enter`，会立即转换为标准水平分隔线。

---

[← 上一篇：1.1 标题、段落与文本强调]({{ '/zh/syntax/standard/01-headings-emphasis.html' | relative_url }}) | [标准语法概览]({{ '/zh/syntax/standard/' | relative_url }}) | [下一篇：1.3 链接、图片与表格 →]({{ '/zh/syntax/standard/03-links-images-tables.html' | relative_url }})

</div>
</section>
