---
layout: docs
title: "1.1 Headings, Paragraphs & Text Emphasis"
section: Syntax Guide
version: MarkSketch v1.1.1
---

# 1.1 Headings, Paragraphs & Text Emphasis

<section class="ms-doc-section" markdown="1">
## 1. Headings (`#` – `######`) — Full Support

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/thumb_syntax_headings_format.jpg' | relative_url }}" alt="1. Headings (# – ######) — Full Support" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

Define document structure using 1 to 6 `#` characters followed by a single space.

```markdown
# Heading 1 (H1)
## Heading 2 (H2)
### Heading 3 (H3)
#### Heading 4 (H4)
##### Heading 5 (H5)
###### Heading 6 (H6)
```

- **Keyboard Shortcuts**: Press `⌘1` – `⌘6` (macOS) or `Ctrl+1` – `Ctrl+6` (Windows Preview) to set the active line's heading level instantly.
- **Live Outline & Folding**: MarkSketch parses every heading in real time to populate the left **Outline Tree (`⌃⌘2`)** and adds section **fold/unfold (`▾`/`▸`)** controls in Line Number Mode (`⌥⌘L`).
- **Note**: Underlined Setext headings (`===`, `---`) are not used—`---` is reserved for horizontal rules and slide breaks. Always use ATX (`#`) headings.

</div>
</section>

<section class="ms-doc-section" markdown="1">
## 2. Paragraphs & Line Breaks — Full Support

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/manual_02_editing.jpg' | relative_url }}" alt="2. Paragraphs & Line Breaks — Full Support" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

- **New Paragraph**: Insert **one blank line** between sentences to start a new paragraph (`<p>`).
- **Soft Line Break**: Continue on the next line with no blank line to insert a `<br />` break inside the same paragraph.
- **Preview Editing**: Pressing `Enter` in Preview Direct Edit mode cleanly creates a new paragraph.

```markdown
This is the first paragraph.
This line breaks inside the same paragraph.

Adding a blank line starts the second paragraph.
```

</div>
</section>

<section class="ms-doc-section" markdown="1">
## 3. Inline Text Emphasis — Full Support

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/strength_02_live_preview.jpg' | relative_url }}" alt="3. Inline Text Emphasis — Full Support" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

Combine bold, italic, strikethrough, and inline code freely inside any sentence:

- **Bold**: `**bold text**` or `__bold text__` (`⌘B` / `Ctrl+B`) → **bold text**
- **Italic**: `*italic text*` or `_italic text_` (`⌘I` / `Ctrl+I`) → *italic text*
- **Bold Italic**: `***bold italic***` → ***bold italic***
- **Strikethrough (GFM)**: `~~strikethrough~~` (`⇧⌘X` / formatting toolbar) → ~~strikethrough~~
- **Inline Code**: `` `let value = 42` `` (`⌘E` / `Ctrl+E`) → `let value = 42`

```markdown
**bold text** or __bold text__
*italic text* or _italic text_
***bold italic***
~~strikethrough~~
Wrap inline code in backticks like `let value = 42`.
```

> **Rendered Result:**  
> **bold text** or __bold text__ / *italic text* or _italic text_ / ***bold italic*** / ~~strikethrough~~ / `let value = 42`

> **Tip**: Yellow highlighter markup (`==highlight==`) is a MarkSketch Markdown2 extension. See [2.5 Highlights, Offline LaTeX MathML & YAML Frontmatter]({{ '/syntax/extended/05-highlight-math-yaml.html' | relative_url }}).

</div>
</section>

<section class="ms-doc-section" markdown="1">
## 4. Backslash Escapes (`\`) — Full Support

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/thumb_syntax_math_code.jpg' | relative_url }}" alt="4. Backslash Escapes (\) — Full Support" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

Prefix any Markdown formatting character with a backslash (`\`) to display it literally instead of triggering formatting.

```markdown
\*Display literal asterisks\*
\# A hash sign, not a heading
\| A literal pipe outside a table
```

**Rendered Result:**  
\*Display literal asterisks\* / \# A hash sign, not a heading / \| A literal pipe outside a table

- Supported 17 characters: `` \ * _ { } [ ] ( ) # + - . ! ~ $ | = ``

---

[← Standard Markdown Overview]({{ '/syntax/standard/' | relative_url }}) | [Syntax Home]({{ '/syntax/' | relative_url }}) | [Next: 1.2 Lists, Checklists & Blockquotes →]({{ '/syntax/standard/02-lists-quotes.html' | relative_url }})

</div>
</section>
