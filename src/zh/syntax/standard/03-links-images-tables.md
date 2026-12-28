---
layout: docs
title: "1.3 链接、基础图片、表格（GFM Table）与 Excel/CSV 自动转表"
section: "Markdown 语法"
version: MarkSketch v1.1.1
---

# 1.3 链接、基础图片与表格（GFM Table）

<section class="ms-doc-section" markdown="1">
## 1. 行内链接（`[文本](URL)`）— 完整支持

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/thumb_rich_copy_paste.jpg' | relative_url }}" alt="1. 行内链接（[文本](URL)）— 完整支持" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

方括号内填写显示文本，圆括号内填写目标网址或本地相对文件路径：

```markdown
[MarkSketch GitHub 仓库](https://github.com/jinydev/markquill_for_mac)
```

[MarkSketch GitHub 仓库](https://github.com/jinydev/markquill_for_mac)

- **快捷键**：`⌘K` / `Ctrl+K`（格式工具栏链接图标）
- **XSS 安全防护**：渲染时自动拦截 `javascript:` 与 `vbscript:` 协议链接并转为 `#`。
- **说明**：当前不支持引用式链接（`[链接][id]`）与尖括号自动链接（`<https://...>`），请统一使用行内链接格式。

</div>
</section>

<section class="ms-doc-section" markdown="1">
## 2. 基础图片（`![替代文本](路径)`）— 完整支持

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/thumb_ai_image_svg.jpg' | relative_url }}" alt="2. 基础图片（![替代文本](路径)）— 完整支持" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

在链接语法前加上感叹号（`!`）即可插入图片：

```markdown
![替代文本](./img/sample.png)
![网络图片](https://example.com/logo.png)
![]()
```

- **快捷键与剪贴板粘贴**：按 `⇧⌘I` 选择图片文件，或直接按 **`⌘V` / `Ctrl+V` 粘贴剪贴板截图**，图片将自动保存到当前文档子目录 `./img/` 并插入相对路径引用。
- **空白图片占位符**：输入路径为空的 `![]()` 时，Preview 视图会显示可点击占位徽章，点一下即可挑选本地图片。
- **本地相对路径安全加载**：`./img/...` 相对路径通过 MarkSketch 内部专用协议（`markquill-local://`）安全渲染。
- **尺寸、对齐、比例与图注**：如需精确控制宽度、居中对齐、宽高比（`16:9`）、边框、阴影或图注，请参阅扩展语法 [2.1 图片尺寸、对齐、比例与说明]({{ '/zh/syntax/extended/01-image-layout.html' | relative_url }})。
- **统一 `![]()` 媒体嵌入（`v1.1.1`）**：在相同的 `![]()` 语法中直接填入 YouTube 链接、外部/本地视频（`.mp4`、`.webm`、`.mov`、`.m4v`、`.ogv`）或音频（`.mp3`、`.wav`、`.m4a`、`.ogg`、`.aac`、`.flac`、`.opus`），即可调用原生 HTML5 播放器与本地 Byte-Range 流式播放。详见 [2.6 Mermaid 与统一媒体嵌入]({{ '/zh/syntax/extended/06-mermaid-youtube.html' | relative_url }})。

</div>
</section>

<section class="ms-doc-section" markdown="1">
## 3. 表格（GFM Tables）— 完整支持

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/thumb_syntax_tables_excel.jpg' | relative_url }}" alt="3. 表格（GFM Tables）— 完整支持" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

使用竖线（`|`）与连字符（`-`）构建表格，并通过表头下方分隔行的冒号（`:`）位置控制列对齐方式：

- **`:---`（或 `---`）**：左对齐（默认）
- **`:---:`**：居中对齐
- **`---:`**：右对齐

```markdown
| 功能 | 快捷键 | 对齐示例 |
|:---|:---:|---:|
| 保存 | `⌘S` | 100% |
| 撤销 | `⌘Z` | 150 步 |
| 重新加载 | `⇧⌘R` | 实时检测 |
```

**实际渲染效果：**

| 功能 | 快捷键 | 对齐示例 |
|:---|:---:|---:|
| 保存 | `⌘S` | 100% |
| 撤销 | `⌘Z` | 150 步 |
| 重新加载 | `⇧⌘R` | 实时检测 |

- 单元格内同样支持 **加粗**、*斜体*、`行内代码`、链接等所有行内格式。

</div>

<article class="ms-doc-article" markdown="1">
### 3.1 离线 Excel（`.xlsx`）· CSV · TSV 一键转 Markdown 表格（`v1.1.1`）

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/thumb_syntax_tables_excel.jpg' | relative_url }}" alt="3.1 离线 Excel（.xlsx）· CSV · TSV 一键转 Markdown 表格（v1.1.1）" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

无需手敲繁琐的竖线（`|`），即可 100% 离线将现有 Excel 或 CSV 数据解析为标准 Markdown 表格插入文档*（macOS · Windows · iOS · Android 全平台支持）*：

1. 点击顶部格式工具栏的 **表格图标** → 选择 **`从 Excel (.xlsx) / CSV 文件插入表格...`**。*（也可直接在左侧文件资源管理器中右键点击 `.xlsx`、`.csv`、`.tsv` 文件一键插入。）*
2. 在弹窗中自由调整 **工作表选择**（支持 `.xlsx` 多工作表）、**首行作为表头**、**数字列自动右对齐（`---:`）**、**最大导入行数**，并实时预览转换结果。
3. 点击 **`插入表格`**，系统会在光标位置自动插入已安全转义（`|` → `\|`、换行 → `<br>`）的标准 GFM 表格。
   - 自动识别 Windows Excel 常见的 **CP949 / EUC-KR / UTF-8 BOM CSV** 编码，杜绝中文与多语种乱码。

</div>
</div>

<div class="ms-doc-article-wide" markdown="1">

[← 上一篇：1.2 列表、任务清单与多色引用]({{ '/zh/syntax/standard/02-lists-quotes.html' | relative_url }}) | [标准语法概览]({{ '/zh/syntax/standard/' | relative_url }}) | [下一篇：1.4 代码块与 Raw HTML →]({{ '/zh/syntax/standard/04-code-html.html' | relative_url }})

</div>
</article>
</section>
