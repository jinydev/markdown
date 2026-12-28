---
layout: docs
title: "2.2 Multi-Column Layouts (:::columns)"
section: Syntax Guide
version: MarkSketch v1.1.1
---

# 2.2 Multi-Column Layouts (`:::columns{...}` + `|||`)

Break free from single-column vertical Markdown and build **2- to 4-column side-by-side layouts** with zero HTML `<div>` clutter. Ideal for **image + explanation pairs**, **before/after comparisons**, and **3-column summary grids**.

<section class="ms-doc-section" markdown="1">
## 1. Basic Structure & Shorthand Syntax

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/thumb_syntax_columns_layout.jpg' | relative_url }}" alt="1. Basic Structure & Shorthand Syntax" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

Wrap the full block between `:::columns` and `:::`, placing `|||` on its own line between columns. Both braced attributes (`{...}`) and brace-free **shorthand syntax (`:::columns ratio=4:6 divider`)** are supported.

```markdown
:::columns{attributes}
First column content (headings, paragraphs, images, lists, and code blocks all work)
|||
Second column content
:::

<!-- Shorthand syntax without braces (macOS) -->
:::columns ratio=4:6 divider
Left column content
|||
Right column content
:::
```

---

> **Platform Compatibility**: `:::columns` + `|||` plus `ratio=` and `card` work across **all 4 platforms** (`divider` on macOS/iPadOS/Android; `gap=` on macOS/iPadOS/Windows). Interactive Preview floating toolbar controls plus `valign` and `stack` are powered by the **macOS MarkSketch Engine**.

</div>
</section>

<section class="ms-doc-section" markdown="1">
## 2. Supported Attributes

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/syntax_extended_banner.jpg' | relative_url }}" alt="2. Supported Attributes" loading="lazy">
</figure>

<article class="ms-doc-article" markdown="1">
### Core Attributes (All Platforms)

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/thumb_syntax_columns_layout.jpg' | relative_url }}" alt="Core Attributes (All Platforms)" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **`ratio=<ratios>` (shorthand `r=<ratios>`)**: Relative width proportions across columns (e.g., `ratio=4:6`, `ratio=3:7`, `ratio=1:2:1`; equal widths when omitted).
- **`card`**: Wraps each column in a subtle bordered card surface.

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### Styling, Spacing & Responsive Attributes

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/thumb_themes_four.jpg' | relative_url }}" alt="Styling, Spacing & Responsive Attributes" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **`divider`** *(macOS · iPad/iPhone · Android)*: Draws a clean 1px vertical divider between columns.
- **`gap=<px>`** *(macOS · iPad/iPhone · Windows)*: Column spacing in pixels (e.g., `gap=16`, `gap=28`; default `24px`).
- **`valign=<align>` (`top`, `middle`, `bottom`)** *(macOS · iPad/iPhone)*: Vertical alignment across columns (default `top`).
- **`stack=<px>`** *(macOS · iPad/iPhone)*: Breakpoint width at which columns stack vertically into 1 column on narrow screens (default `560px`).

</div>
</div>
</article>
</section>

<section class="ms-doc-section" markdown="1">
## 3. Practical Examples

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/feature_preview_split.jpg' | relative_url }}" alt="3. Practical Examples" loading="lazy">
</figure>

<article class="ms-doc-article" markdown="1">
### Example A: Side-by-Side Comparison (`ratio=5:5 divider`)

<div class="ms-doc-article-wide" markdown="1">

```markdown
:::columns{ratio=5:5 divider}
#### Traditional Raw HTML
Requires verbose `<div>` tags and inline styles that GitHub strips out on upload.
|||
#### MarkSketch Markdown2
Splits columns cleanly with `:::columns` and `|||`, and converts cleanly on GitHub export.
:::
```

**Rendered in MarkSketch:**
<div class="row g-0 border rounded-3 p-3 my-3 bg-white">
  <div class="col-md-6 pe-md-3">
    <h6 class="fw-bold text-dark">Traditional Raw HTML</h6>
    <p class="small text-secondary mb-0">Requires verbose <code>&lt;div&gt;</code> tags and inline styles that GitHub strips out on upload.</p>
  </div>
  <div class="col-md-6 ps-md-3 mt-3 mt-md-0" style="border-left: 1px solid #e2e8f0;">
    <h6 class="fw-bold text-dark">MarkSketch Markdown2</h6>
    <p class="small text-secondary mb-0">Splits columns cleanly with <code>:::columns</code> and <code>|||</code>, and converts cleanly on GitHub export.</p>
  </div>
</div>

</div>
</article>

<article class="ms-doc-article" markdown="1">
### Example B: Image + Explanation (`ratio=4:6 middle gap=28`)

<div class="ms-doc-article-wide" markdown="1">

```markdown
:::columns{ratio=4:6 middle gap=28}
![System Architecture](./img/arch.png){w=100% round shadow}
|||
### Architecture Highlights
- Place a diagram or screenshot on the left.
- Adding `middle` vertically centers the explanation beside the image.
:::
```

</div>
</article>

<article class="ms-doc-article" markdown="1">
### Example C: 3-Column Summary Cards (`card gap=16`)

<div class="ms-doc-article-wide" markdown="1">

```markdown
:::columns{card gap=16}
#### 1. Author
Write directly in Preview and insert columns right from the toolbar.
|||
#### 2. Modularize
Organize long books cleanly with `![Chapter](./ch1.md)` includes.
|||
#### 3. Version
Inspect diffs and restore past snapshots in Built-in Git (`⌃⌘3`).
:::
```

**Rendered in MarkSketch:**
<div class="row g-3 my-3">
  <div class="col-md-4"><div class="p-3 border rounded-3 bg-light h-100"><h6 class="fw-bold text-dark">1. Author</h6><p class="small text-secondary mb-0">Write directly in Preview and insert columns right from the toolbar.</p></div></div>
  <div class="col-md-4"><div class="p-3 border rounded-3 bg-light h-100"><h6 class="fw-bold text-dark">2. Modularize</h6><p class="small text-secondary mb-0">Organize long books cleanly with <code>![Chapter](./ch1.md)</code> includes.</p></div></div>
  <div class="col-md-4"><div class="p-3 border rounded-3 bg-light h-100"><h6 class="fw-bold text-dark">3. Version</h6><p class="small text-secondary mb-0">Inspect diffs and restore past snapshots in Built-in Git (<code>⌃⌘3</code>).</p></div></div>
</div>

</div>
</article>
</section>

<section class="ms-doc-section" markdown="1">
## 4. Cursor Insertion & Floating Column Bar (macOS Preview)

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/strength_02_live_preview.jpg' | relative_url }}" alt="4. Cursor Insertion & Floating Column Bar (macOS Preview)" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

- **One-Click Insert**: Click the **Columns** toolbar icon or choose **Format → Markdown2 Columns** to drop a ready-to-edit column template right at your Preview cursor.
- **Floating Column Toolbar**: Clicking inside any multi-column block reveals quick visual controls above it:
  - Ratio presets: `[1:1]` `[4:6]` `[6:4]` `[3:7]`
  - Vertical alignment: `[Top]` `[Middle]` `[Bottom]`
  - Visual style: `[Divider]` `[Card]`
  - Structure controls: `[+ Add Column]` `[- Remove Column]` `[Unwrap Columns]`
- **Code Block `|||` Protection**: A literal `|||` inside a fenced code block (```` ``` ````) never accidentally splits a column.
- **Outline Tree Integration**: Headings (`###`, `####`) placed inside columns appear automatically in the left Outline Tree (`⌃⌘2`).

---

[← Previous: 2.1 Image Sizing & Alignment]({{ '/syntax/extended/01-image-layout.html' | relative_url }}) | [Extended Overview]({{ '/syntax/extended/' | relative_url }}) | [Next: 2.3 Callout Boxes (`:::callout`) →]({{ '/syntax/extended/03-callouts.html' | relative_url }})

</div>
</section>
