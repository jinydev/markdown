---
layout: docs
title: "2. Extended Syntax (Markdown2) Overview"
section: Syntax Guide
version: MarkSketch v1.1.1
compatibility: 100% CommonMark/GFM backward-compatible + automatic GitHub Markdown conversion
---

# 2. Extended Syntax (MarkSketch Markdown2) Overview

**Markdown2** is MarkSketch's clean, human-readable extension layer built for lecture decks, technical specifications, and publication-grade reports—giving you rich visual layouts without messy HTML.

> **Three Core Design Principles of Markdown2**
> 1. **100% Backward Compatible with Standard Markdown**: Existing CommonMark/GFM files work untouched without changing a single character.
> 2. **Unified `{...}` Attribute Grammar & Direct Preview Controls**: Images, columns, and collapsible containers share one consistent `{key=value shorthand}` syntax, and macOS Preview lets you resize or adjust attributes visually with your mouse.
> 3. **Zero Vendor Lock-In**: One click on **Export → GitHub-Compatible Standard Markdown (`.md`)** automatically converts every Markdown2 block into clean standard Markdown + GitHub-safe HTML for GitHub and Notion.

<section class="ms-doc-section" markdown="1">
## 1. Seven Core Markdown2 Capabilities

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/syntax_extended_banner.jpg' | relative_url }}" alt="1. Seven Core Markdown2 Capabilities" loading="lazy">
</figure>

<article class="ms-doc-article" markdown="1">
### 1. Image Sizing, Alignment, Aspect Ratio & Captions (`![Alt](./img/a.png){w=60% center}`)

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/thumb_ai_image_svg.jpg' | relative_url }}" alt="1. Image Sizing, Alignment, Aspect Ratio & Captions (![Alt](./img/a.png){w=60% center})" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- Set width, alignment, shadows, rounded corners, aspect ratios, and figure captions cleanly—auto-exporting to `<p align="center"><img ...></p>` for GitHub.
- Place two images side by side on one line (`{w=48%}`) or open existing Obsidian pipe-size syntax (`![Alt|480x320](./a.png)`, Apple engine).

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### 2. Multi-Column Layouts (`:::columns{ratio=4:6 divider}` + `|||`)

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/thumb_syntax_columns_layout.jpg' | relative_url }}" alt="2. Multi-Column Layouts (:::columns{ratio=4:6 divider} + |||)" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- Create 2- to 4-column side-by-side layouts and summary cards with zero `<div>` boilerplate—auto-exporting to standard HTML `<table>` layouts for GitHub.

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### 3. Semantic Callout Boxes (`:::callout{tip title="Tip"}`) & Multi-Color `>` Blockquotes

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/thumb_syntax_lists_quotes.jpg' | relative_url }}" alt="3. Semantic Callout Boxes (:::callout{tip title=&quot;Tip&quot;}) & Multi-Color > Blockquotes" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- Supports legacy 5-type callouts (`note`, `info`, `tip`, `warning`, `danger`) plus **v1.1.1 8-color standard `> [!color]` callout notes**—both exporting cleanly to official GitHub Alerts (`> [!TIP]`).

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### 4. Modular Document Includes (`![Chapter 1](./ch1.md)`)

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/strength_01_local_tabs.jpg' | relative_url }}" alt="4. Modular Document Includes (![Chapter 1](./ch1.md))" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- Break long books or courses into clean chapter `.md` files, render them inline inside a master document, and flatten into a single `.md` anytime (`⇧⌘M`).

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### 5. Highlights, Offline LaTeX→MathML & YAML Frontmatter

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/thumb_syntax_math_code.jpg' | relative_url }}" alt="5. Highlights, Offline LaTeX→MathML & YAML Frontmatter" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- Supports `==highlighted text==` yellow markers, Zero-CDN offline `$E=mc^2$` / `$$ ... $$` native MathML Core equations, and clean top-of-document YAML metadata cards (`--- ... ---`).

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### 6. Offline 6-Type Mermaid Diagrams & Unified `![]()` Media Embeds (YouTube · MP4 · MP3)

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/feature_markdown2_mermaid.jpg' | relative_url }}" alt="6. Offline 6-Type Mermaid Diagrams & Unified ![]() Media Embeds (YouTube · MP4 · MP3)" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- Renders `flowchart`, `sequenceDiagram`, `stateDiagram-v2`, `mindmap`, `pie`, and `erDiagram` 100% offline as pure vector SVGs, and plays images, YouTube links, external/local videos (`.mp4`, `.webm`, `.mov`, `.m4v`, `.ogv`), and audio (`.mp3`, `.wav`, `.m4a`, `.ogg`, `.aac`, `.flac`, `.opus`) inline via standard `![]()` with local Byte-Range streaming.

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### 7. Offline 8-Type Vector Charts (` ```chart ` / ` ```graph `) & Collapsible Accordions (`:::collapse`)

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/strength_04_charts_media.jpg' | relative_url }}" alt="7. Offline 8-Type Vector Charts ( chart / graph ) & Collapsible Accordions (:::collapse)" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- Renders `bar`, `hbar`, `line`, `area`, `pie`, `donut`, `radar`, and `scatter` charts 100% offline as crisp vector SVGs with a dedicated Chart toolbar menu and inline Preview Edit/Apply.
- `:::collapse Title`, `:::collapse{title="Title" open}`, and `:::details` support interactive Preview toggle, lossless round-trip editing, and automatic GitHub `<details><summary>` export.

</div>
</div>
</article>
</section>

<section class="ms-doc-section" markdown="1">
## 2. Platform Support Matrix

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/start-ecosystem.jpg' | relative_url }}" alt="2. Platform Support Matrix" loading="lazy">
</figure>

<article class="ms-doc-article" markdown="1">
### macOS · iPad · iPhone (Shared Apple MarkSketch Engine)

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/platform_01_mac.jpg' | relative_url }}" alt="macOS · iPad · iPhone (Shared Apple MarkSketch Engine)" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **Complete Markdown2 feature set**, **Modular Document Includes (`![Title](./sub.md)`)**, **Obsidian `|WxH` image sizing**, and **forever-free GitHub-Compatible Export**.
- macOS desktop additionally provides **Preview drag-resize handles, floating column toolbars, Extract Selection to File (`⌥⌘E`), Auto-Split by `##`, and Merged Single `.md` Export (`⇧⌘M`)**.

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### Windows (`MarkSketch.Core` C#)

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/platform_02_windows.jpg' | relative_url }}" alt="Windows (MarkSketch.Core C#)" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **Core Markdown2** (`w=`, `center`, `shadow`, `rounded`, `caption=`, `:::columns`, `:::callout`, `==`, `$$`, Frontmatter, 8-type offline charts, `:::collapse`), **Modular Document Includes (`![Title](./sub.md)`)**, and **forever-free GitHub-Compatible Export**.

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### Android (`com.markquill.app.core` Pure Java)

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/platform_04_android.jpg' | relative_url }}" alt="Android (com.markquill.app.core Pure Java)" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **Core Markdown2** (`w=`, `center`, `right`, `shadow`, `border`, `round/radius`, `caption=`, `:::columns`, `:::callout`, `==`, `$$`, Frontmatter, 8-type offline charts, `:::collapse`) and **forever-free GitHub-Compatible Export**.
- *(Modular includes `![Title](./sub.md)` planned for a future update.)*

</div>
</div>
</article>
</section>

<section class="ms-doc-section" markdown="1">
## 3. Extended Syntax Chapters

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/manual_03_syntax.jpg' | relative_url }}" alt="3. Extended Syntax Chapters" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

1. [2.1 Image Sizing, Alignment, Aspect Ratio & Captions (`{...}`)]({{ '/syntax/extended/01-image-layout.html' | relative_url }})
2. [2.2 Multi-Column Layouts (`:::columns` + `|||`)]({{ '/syntax/extended/02-columns.html' | relative_url }})
3. [2.3 Callout Boxes (`:::callout`)]({{ '/syntax/extended/03-callouts.html' | relative_url }})
4. [2.4 Modular Document Split & Inline Merge (`![Title](./file.md)`)]({{ '/syntax/extended/04-includes.html' | relative_url }})
5. [2.5 Highlights, Offline LaTeX→MathML, Frontmatter & GitHub Export]({{ '/syntax/extended/05-highlight-math-yaml.html' | relative_url }})
6. [2.6 Offline 6-Type Mermaid Diagrams & Unified `![]()` Media Embeds]({{ '/syntax/extended/06-mermaid-youtube.html' | relative_url }})
7. [2.7 Offline 8-Type Vector Charts (`chart`/`graph`) & Collapsible Accordions (`:::collapse`)]({{ '/syntax/extended/07-charts-collapse.html' | relative_url }})

---

[← Syntax Home]({{ '/syntax/' | relative_url }}) | [Standard Markdown Overview]({{ '/syntax/standard/' | relative_url }}) | [Next: 2.1 Image Sizing & Alignment →]({{ '/syntax/extended/01-image-layout.html' | relative_url }})

</div>
</section>
