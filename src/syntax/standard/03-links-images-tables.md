---
layout: docs
title: "1.3 Links, Images, GFM Tables & Excel/CSV Import"
section: Syntax Guide
version: MarkSketch v1.1.1
---

# 1.3 Links, Standard Images, Tables & Excel/CSV Table Import

<section class="ms-doc-section" markdown="1">
## 1. Inline Links (`[Text](URL)`) — Full Support

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/thumb_rich_copy_paste.jpg' | relative_url }}" alt="1. Inline Links ([Text](URL)) — Full Support" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

Place visible link text inside square brackets and the target URL or relative `.md` path inside parentheses.

```markdown
[MarkSketch Official Site](https://mark.jiny.app)
```

[MarkSketch Official Site](https://mark.jiny.app)

- **Shortcut**: `⌘K` (macOS) / `Ctrl+K` (Windows & Android) or the toolbar Link button.
- **XSS Protection**: Dangerous schemes such as `javascript:` and `vbscript:` are automatically neutralized (`#`) during rendering.
- **Note**: Reference-style links (`[link][id]`) and angle-bracket autolinks (`<https://...>`) are currently not supported; always use standard inline link syntax.

</div>
</section>

<section class="ms-doc-section" markdown="1">
## 2. Standard Images (`![Alt Text](path)`) — Full Support

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/thumb_ai_image_svg.jpg' | relative_url }}" alt="2. Standard Images (![Alt Text](path)) — Full Support" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

Prefix link syntax with an exclamation mark (`!`) to embed images.

```markdown
![Alt text](./img/sample.png)
![Remote image](https://example.com/logo.png)
![]()
```

- **Shortcuts & Clipboard Paste**: Press `⇧⌘I` to choose an image file, or paste screenshots directly with **`⌘V`** to save them automatically into `./img/` and insert clean relative Markdown links.
- **Interactive Empty Placeholder**: Typing `![]()` renders a clickable badge in Preview so you can pick an image file in one click.
- **Secure Local Asset Loading**: Relative paths like `./img/...` load securely through MarkSketch's internal asset scheme.
- **Sizing, Alignment & Captions**: To control width, alignment, aspect ratios (`16:9`), shadows, borders, and captions, see [2.1 Image Sizing, Alignment & Captions]({{ '/syntax/extended/01-image-layout.html' | relative_url }}).
- **Unified `![]()` Media Embeds (`v1.1.1`)**: Placing a YouTube URL, external/local video (`.mp4`, `.webm`, `.mov`, `.m4v`, `.ogv`), or audio file (`.mp3`, `.wav`, `.m4a`, `.ogg`, `.aac`, `.flac`, `.opus`) inside `![]()` renders native HTML5 players with local Byte-Range streaming. See [2.6 Offline Mermaid & Unified Media Embeds]({{ '/syntax/extended/06-mermaid-youtube.html' | relative_url }}).

</div>
</section>

<section class="ms-doc-section" markdown="1">
## 3. GFM Tables — Full Support

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/thumb_syntax_tables_excel.jpg' | relative_url }}" alt="3. GFM Tables — Full Support" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

Build tables using pipes (`|`) and hyphens (`-`), controlling column alignment with colons (`:`) in the separator row:

- **`:---` (or `---`)**: Left-aligned (default)
- **`:---:`**: Center-aligned
- **`---:`**: Right-aligned

```markdown
| Action | Shortcut | Alignment Example |
|:---|:---:|---:|
| Save | `⌘S` | 100% |
| Undo | `⌘Z` | 150 steps |
| Reload | `⇧⌘R` | Live watch |
```

**Rendered Result:**

| Action | Shortcut | Alignment Example |
|:---|:---:|---:|
| Save | `⌘S` | 100% |
| Undo | `⌘Z` | 150 steps |
| Reload | `⇧⌘R` | Live watch |

- Table cells support full inline formatting including **bold**, *italic*, `inline code`, and links.

</div>

<article class="ms-doc-article" markdown="1">
### 3.1 Offline Excel (`.xlsx`) · CSV · TSV → Markdown Table Importer (`v1.1.1`)

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/thumb_syntax_tables_excel.jpg' | relative_url }}" alt="3.1 Offline Excel (.xlsx) · CSV · TSV → Markdown Table Importer (v1.1.1)" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

Convert spreadsheet data directly into clean GFM tables **100% offline** across macOS, Windows, iOS/iPadOS, and Android—without typing a single pipe character:

1. Click the **Table (`⊞`)** button on the formatting toolbar → **Import Table from Excel (`.xlsx`) / CSV...** *(or right-click any `.xlsx`, `.csv`, or `.tsv` file directly in the File Explorer)*.

</div>
</div>

<div class="ms-doc-article-wide" markdown="1">

2. Select the target worksheet (multi-sheet `.xlsx` workbooks supported), toggle **Use first row as table header**, enable **Auto right-align numeric columns (`---:`)**, adjust max row limits, and verify the live preview.
3. Click **Insert Table** to insert a cleanly escaped (`|` → `\|`, line breaks → `<br>`) GFM table straight at your cursor.
   - Automatically decodes both **UTF-8 BOM CSV** and Windows Korean **CP949 / EUC-KR CSV** without garbled text.
{: start="2"}

[← Previous: 1.2 Lists, Checklists & Blockquotes]({{ '/syntax/standard/02-lists-quotes.html' | relative_url }}) | [Standard Overview]({{ '/syntax/standard/' | relative_url }}) | [Next: 1.4 Code Blocks & Raw HTML →]({{ '/syntax/standard/04-code-html.html' | relative_url }})

</div>
</article>
</section>
