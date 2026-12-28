---
layout: docs
title: "1. Standard Markdown (CommonMark / GFM) Overview"
section: Syntax Guide
version: MarkSketch v1.1.1
standard: CommonMark / GFM (GitHub Flavored Markdown)
---

# 1. Standard Markdown (CommonMark / GFM) Overview

**Standard Markdown** is the universal plain-text format shared across GitHub, Notion, static-site generators, blogs, and developer wikis. MarkSketch parses and renders standard Markdown natively at high speed across every platform using its dedicated native engines (**Apple MarkSketch Engine on macOS & iPadOS/iOS · Windows C# Core · Android Pure Java Core**).

<section class="ms-doc-section" markdown="1">
## MarkSketch Standard Markdown Support Matrix

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/manual_03_syntax.jpg' | relative_url }}" alt="MarkSketch Standard Markdown Support Matrix" loading="lazy">
</figure>

<article class="ms-doc-article" markdown="1">
### Full Support (Core Syntax Across All Platforms)

<div class="ms-doc-article-wide" markdown="1">

#### Headings, Paragraphs & Emphasis

- **ATX Headings (`#` – `######`)**: Unique multilingual slugs, real-time hierarchical Outline Tree (`⌃⌘2`), and section folding on macOS.
- **Paragraphs & Line Breaks**: Blank lines separate paragraphs (`<p>`), consecutive lines break cleanly (`<br />`), and pressing `Enter` in Preview creates a new paragraph.
- **Bold (`**text**`, `__text__`)**: `⌘B` / `Ctrl+B` and formatting toolbar.
- **Italic (`*text*`, `_text_`)**: `⌘I` / `Ctrl+I` and formatting toolbar.
- **Strikethrough (`~~text~~`)**: `⇧⌘X` and formatting toolbar.
- **Inline Code (`` `code` ``)**: `⌘E` / `Ctrl+E` with automatic HTML escaping.
- **Backslash Escapes (`\*`, `\#`, `\|`)**: Supports all 17 escapable punctuation characters (`` \*_{}[]()#+-.!~$|= ``).

#### Lists, Blockquotes, Code & Dividers

- **Interactive Task Lists (GFM `- [ ]`, `- [x]`)**: Click or tap checkboxes directly in Preview with line-accurate two-way sync to source.
- **Blockquotes (`> ...`)**: Recursive parsing of headings, lists, code, nested quotes (`>>`), and **v1.1.1 8-color `[!color]` callout notes**.
- **Fenced Code Blocks (```` ```lang ```` / `~~~`)**: Language badge, offline syntax highlighting, and macOS gutter code folding.
- **Horizontal Rules (`---`, `***`, `___`)**: Instant `<hr>` rendering and automatic slide dividers in 16:9 Presentation Mode.

#### Links, Images & GFM Tables

- **Inline Links (`[Text](URL)`)**: `⌘K` / `Ctrl+K` with automatic `javascript:` / `vbscript:` XSS blocking.
- **Standard Images (`![Alt](path)`)**: Remote URLs, local relative paths (`./img/`), clickable empty `![]()` placeholders on macOS, plus **v1.1.1 unified `![]()` video/audio/YouTube embeds**.
- **GFM Tables**: `:---` / `:---:` / `---:` column alignment, inline formatting inside cells, and **v1.1.1 offline Excel (`.xlsx`) / CSV / TSV table import**.

</div>
</article>

<article class="ms-doc-article" markdown="1">
### Partial Support or Platform Differences

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/platform_01_mac.jpg' | relative_url }}" alt="Partial Support or Platform Differences" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **Unordered & Ordered Lists (`-`, `*`, `+`, `1.`)**: Single-level lists are fully supported across all platforms (deep multi-level indentation is flattened in the core parser).
- **Raw HTML (`<details>`, `<kbd>`, `<u>`, etc.)**: Rendered on **macOS, iPad, and iPhone** after automatic `<script>` and `on*=` XSS sanitization *(escaped safely on Windows and Android)*.

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### Intentionally Unsupported (Recommended Standard Alternatives)

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/thumb_syntax_math_code.jpg' | relative_url }}" alt="Intentionally Unsupported (Recommended Standard Alternatives)" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **Setext Underlined Headings (`===` / `---`)**: Because `---` serves as a horizontal rule and slide divider, always use ATX (`#`) headings.
- **4-Space Indented Code Blocks**: Use fenced code blocks (```` ``` ````) for clarity and language highlighting.
- **Reference-Style & Angle-Bracket Autolinks (`[home][1]`, `<https://...>`)**: Use standard inline links `[Text](URL)`.
- **Footnotes (`[^1]`)**: Planned for future evaluation.

</div>
</div>
</article>
</section>

<section class="ms-doc-section" markdown="1">
## Standard Markdown Chapters

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/syntax_hub_hero.jpg' | relative_url }}" alt="Standard Markdown Chapters" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

1. [1.1 Headings, Paragraphs & Text Emphasis]({{ '/syntax/standard/01-headings-emphasis.html' | relative_url }})
2. [1.2 Lists, Checklists, Multi-Color Blockquotes & Dividers]({{ '/syntax/standard/02-lists-quotes.html' | relative_url }})
3. [1.3 Links, Standard Images, Tables & Excel/CSV Import]({{ '/syntax/standard/03-links-images-tables.html' | relative_url }})
4. [1.4 Fenced Code Blocks & Raw HTML]({{ '/syntax/standard/04-code-html.html' | relative_url }})

---

[← Syntax Home]({{ '/syntax/' | relative_url }}) | [Next: 1.1 Headings, Paragraphs & Emphasis →]({{ '/syntax/standard/01-headings-emphasis.html' | relative_url }})

</div>
</section>
