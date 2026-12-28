---
layout: docs
title: "1.1 标题、段落与文本强调"
section: "Markdown 语法"
version: MarkSketch v1.1.1
---

# 1.1 标题、段落与文本强调

<section class="ms-doc-section" markdown="1">
## 1. 标题（Headings）— 完整支持

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/thumb_syntax_headings_format.jpg' | relative_url }}" alt="1. 标题（Headings）— 完整支持" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

使用 1 到 6 个 `#` 号定义文档的层级结构，`#` 后请保留一个半角空格。

```markdown
# 一级标题 (H1)
## 二级标题 (H2)
### 三级标题 (H3)
#### 四级标题 (H4)
##### 五级标题 (H5)
###### 六级标题 (H6)
```

- **快捷键**：按 `⌘1` – `⌘6`（macOS）或 `Ctrl+1` – `Ctrl+6`（Windows Preview）可一键设定当前行的标题级别。
- **实时联动大纲**：MarkSketch 自动提取所有标题，在左侧 **大纲目录树（`⌃⌘2`）** 实时构建层级导航；开启行号模式（`⌥⌘L`）后，还可在各标题左侧点击 **折叠/展开（`-`/`+`）** 按钮收拢章节。
- **注意**：不支持下划线式（Setext）标题（`===`、`---`），`---` 固定解析为水平分隔线，请统一使用 ATX（`#`）标题语法。

</div>
</section>

<section class="ms-doc-section" markdown="1">
## 2. 段落与换行 — 完整支持

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/manual_02_editing.jpg' | relative_url }}" alt="2. 段落与换行 — 完整支持" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

- **新建段落**：两段文字之间留出 **一个空行** 即可切分为独立段落（`<p>`）。
- **段内换行**：不留空行直接另起一行时，自动渲染为段内换行（`<br />`）。
- **Preview 直接编辑**：在 Preview 模式下按下 `Enter` 即可自然开启新段落。

```markdown
这是第一段内容。
同一段落内换行继续书写。

插入一个空行后，开始第二段内容。
```

</div>
</section>

<section class="ms-doc-section" markdown="1">
## 3. 文本强调格式（Inline Formatting）— 完整支持

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/strength_02_live_preview.jpg' | relative_url }}" alt="3. 文本强调格式（Inline Formatting）— 完整支持" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

可在句子中自由组合加粗、斜体、删除线与行内代码：

- **加粗**：`**加粗文字**` 或 `__加粗文字__`（`⌘B` / `Ctrl+B`）→ **加粗文字**
- **斜体**：`*斜体文字*` 或 `_斜体文字_`（`⌘I` / `Ctrl+I`）→ *斜体文字*
- **粗斜体**：`***粗斜体文字***` → ***粗斜体文字***
- **删除线（GFM）**：`~~删除线~~`（`⇧⌘X` / 格式工具栏）→ ~~删除线~~
- **行内代码**：`` `let value = 42` ``（`⌘E` / `Ctrl+E`）→ `let value = 42`

```markdown
**加粗文字** 或 __加粗文字__
*斜体文字* 或 _斜体文字_
***粗斜体文字***
~~删除线~~
行内代码用反引号包裹，例如 `let value = 42`。
```

> **实际渲染效果：**  
> **加粗文字** 或 __加粗文字__ / *斜体文字* 或 _斜体文字_ / ***粗斜体文字*** / ~~删除线~~ / `let value = 42`

> **提示**：荧光高亮语法（`==高亮==`）属于 MarkSketch 扩展语法，详情请参阅 [2.5 荧光高亮、数学公式与 Frontmatter]({{ '/zh/syntax/extended/05-highlight-math-yaml.html' | relative_url }})。

</div>
</section>

<section class="ms-doc-section" markdown="1">
## 4. 反斜杠转义（`\`）— 完整支持

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/thumb_syntax_math_code.jpg' | relative_url }}" alt="4. 反斜杠转义（\）— 完整支持" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

如果需要将 Markdown 语法符号按 **原样字符** 显示而不是触发格式渲染，只需在符号前添加反斜杠（`\`）：

```markdown
\*按原样显示星号\*
\# 这是普通井号而不是标题
\| 这是普通竖线而不是表格分隔符
```

**渲染效果：**  
\*按原样显示星号\* / \# 这是普通井号而不是标题 / \| 这是普通竖线而不是表格分隔符

- 支持转义的 17 种符号：`` \ * _ { } [ ] ( ) # + - . ! ~ $ | = ``

---

[← 标准语法概览]({{ '/zh/syntax/standard/' | relative_url }}) | [语法指南首页]({{ '/zh/syntax/' | relative_url }}) | [下一篇：1.2 列表、任务清单与多色引用 →]({{ '/zh/syntax/standard/02-lists-quotes.html' | relative_url }})

</div>
</section>
