---
layout: docs
title: "6.5 Read-Only PDF Viewer, .pdf.mkink Ink & PDF Presentation"
section: User Manual
version: MarkSketch v1.1.1
---

# 6.5 Read-Only PDF Viewer, `.pdf.mkink` Multi-Page Ink & 16:9 PDF Presentation (`v1.1.0`)

Starting in **MarkSketch v1.1.0** across all 4 native platforms (**macOS · Windows · iPadOS/iOS · Android**), you can open research papers, textbooks, and slide decks (`.pdf`) inside your workspace without leaving the app—adding **non-destructive `.pdf.mkink` multi-page vector ink** and launching **16:9 PDF Presentation Mode** without ever modifying the original PDF file.

> **Design Principle (Read-Only Original Protection)**: MarkSketch is built first and foremost as a Markdown studio. Accordingly, it does not offer destructive PDF text editing or page deletion—**original `.pdf` files always remain strictly read-only and untouched**, while every underline, highlight, and note saves cleanly to a separate `.pdf.mkink` vector sidecar.

<section class="ms-doc-section" markdown="1">
## 1. Opening PDFs & Dedicated Read-Only Viewer Controls

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/feat_showcase_pdf_ink.jpg' | relative_url }}" alt="1. Opening PDFs & Dedicated Read-Only Viewer Controls" loading="lazy">
</figure>

<article class="ms-doc-article" markdown="1">
### Four Ways to Open a PDF

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/man_explorer_drag.jpg' | relative_url }}" alt="Four Ways to Open a PDF" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

1. **Workspace Explorer**: Click any `.pdf` file (marked with a red PDF badge) directly in your folder tree.
2. **Relative Link Inside Markdown**: Click links such as `[Reference Paper](./papers/paper01.pdf)` right inside your `.md` lecture notes.

</div>
</div>

<div class="ms-doc-article-wide" markdown="1">

3. **Open Shortcut (`⌘O` / `Ctrl+O`)**: Select any `.pdf` file via the native Open dialog.
4. **OS File Managers**: Open via macOS Finder, Windows Explorer, Apple Files, or Android File Manager *(opening a standalone desktop `.pdf` outside registered workspaces offers a one-time prompt to register its parent folder)*.
{: start="3"}

</div>
</article>

<article class="ms-doc-article" markdown="1">
### PDF-Specific Top Control Bar (Live 8-Language UI)

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/strength_06_ai_global.jpg' | relative_url }}" alt="PDF-Specific Top Control Bar (Live 8-Language UI)" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **Read-Only Badge**: PDF tabs automatically hide Markdown formatting toolbars and `Code`/`Split` views while enforcing read-only protection.
- **Page Navigation (`◀ Current / Total ▶`)**: Scroll continuously or step directly to any page.
- **Table of Contents (`Outline` · macOS · iPad/iPhone · Android)**: Open the PDF's embedded bookmark tree in a popover to jump straight to paper sections or chapters.

</div>
</div>

<div class="ms-doc-article-wide" markdown="1">

- **In-PDF Search (`⌘F` · macOS · iPad/iPhone)**: Search full text inside the PDF and step through matches immediately.
- **Zoom Controls (`-` · `%` · `+` · `Fit`)**: Zoom smoothly or fit cleanly to window width.
- **Export Annotated PDF Copy (`⇪`)**: Save a shareable copy (`<filename>_annotated.pdf`) with `.pdf.mkink` strokes baked in while keeping the original PDF untouched.
- **Open in External App (`↗`)**: Hand off immediately to Preview, Edge, Acrobat, or your default OS PDF viewer whenever needed.

</div>
</article>
</section>

<section class="ms-doc-section" markdown="1">
## 2. Non-Destructive `.pdf.mkink` v2 Multi-Page Vector Ink

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/man_mkink_sidecar.jpg' | relative_url }}" alt="2. Non-Destructive .pdf.mkink v2 Multi-Page Vector Ink" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

Per-page vector annotations save separately to .pdf.mkink without modifying the original PDF, syncing cleanly across all platforms.

Because a single Markdown note scrolls as one continuous canvas (`<name>.mkink`, v1) while a PDF has discrete pages—and a folder often holds both `paper.md` and `paper.pdf`—MarkSketch introduces the dedicated **`.pdf.mkink` v2** sidecar format:

```text
Research_Seminar/
├── 01_paper_summary.md            ← Markdown reading notes
├── 01_paper_summary.mkink         ← Markdown ink sidecar (v1)
├── 01_paper_summary.pdf           ← Original PDF (never modified)
└── 01_paper_summary.pdf.mkink     ← Multi-page PDF ink sidecar (v2 · zero collision)
```

</div>

<article class="ms-doc-article" markdown="1">
### Key Advantages of `.pdf.mkink` v2

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/feat_showcase_pdf_ink.jpg' | relative_url }}" alt="Key Advantages of .pdf.mkink v2" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **Per-Page Normalized Coordinates (`0.0 – 1.0`)**: Stores every vector stroke relative to each page's top-left corner (`"0"`, `"1"`, `"2"`, ...). Even across different monitor resolutions, zoom levels, and **cross-platform sharing among macOS, Windows, iPad, iPhone, and Android**, highlights and underlines stay aligned with zero drift.

</div>
</div>

<div class="ms-doc-article-wide" markdown="1">

- **Stylus-Only Mode & Full 8 Vector Tools**: Works seamlessly with **Apple Pencil (iPad)**, **S-Pen (Galaxy Tab)**, and **Surface Pen (Windows)**—tap **Annotate** to use all 8 tools (Pen, Multiply-blended Highlighter, Line, Arrow, Rectangle, Ellipse, Text Memo, Eraser, `Shift` angle snap, Undo/Redo, and Clear).
- **Auto-Save & Explorer Lifecycle Sync**: Saves automatically on every stroke; renaming, moving, or deleting a PDF in your workspace updates or removes its companion `.pdf.mkink` sidecar automatically, and clearing all ink cleans up empty sidecars.

</div>
</article>
</section>

<section class="ms-doc-section" markdown="1">
## 3. 16:9 PDF Presentation Mode (`⌥⌘P` / `Present`)

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/feat_showcase_slides_studio.jpg' | relative_url }}" alt="3. 16:9 PDF Presentation Mode (⌥⌘P / Present)" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

PDF Presentation Mode fits portrait papers cleanly to full screen width so you can scroll smoothly and annotate live on stage.

Launch the exact same **16:9 Presentation Studio** directly from any PDF for paper seminars, textbook lectures, or PDF slide decks.

</div>

<article class="ms-doc-article" markdown="1">
### 1 Page = 1 Slide & Smart Width-Fit Vertical Scrolling

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/thumb_kbd_scroll.jpg' | relative_url }}" alt="1 Page = 1 Slide & Smart Width-Fit Vertical Scrolling" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **Portrait Documents (A4 Papers, 2-Column Articles & Textbooks)**: Automatically **scales to 100% of the stage width** so text stays large and legible on projectors, letting you **scroll smoothly up and down** via trackpad, mouse wheel, or `↑`/`↓` keys.
- **Landscape Slide PDFs (16:9 Decks)**: Fit edge-to-edge cleanly in the center of the stage.

</div>
</div>

<div class="ms-doc-article-wide" markdown="1">

- **Saved `.pdf.mkink` + Live Stage Ink Together**: Pre-drawn `.pdf.mkink` highlights scroll cleanly beneath the page while live stage laser trails, pen strokes, highlights, and arrows stay locked 1:1 as you scroll.
- **Shared Presentation Studio Toolkit**:
  - **`←` / `→` · `Space`**: Previous / next page (launches on the exact PDF page you were reading).
  - **`G`**: Full-page thumbnail Overview Grid for one-click jumps.
  - **`K`**: Switch instantly into standalone **Chalkboard / Whiteboard / Grid** mode.
  - **`R` / `M` (macOS)**: Record your entire PDF seminar—including vertical scrolling, live ink, and chalkboard sessions—into **1080p/4K MP4** videos and auto-merge.

[← Previous: 6.4 16:9 Slide Presentation & MP4 Studio]({{ '/start/annotation/04-slides-mp4.html' | relative_url }}) | [Manual Home]({{ '/start/' | relative_url }}) | [Next: 7.1 Built-in Git Init, Diff & Staging →]({{ '/start/git/01-init-diff-staging.html' | relative_url }})

</div>
</article>
</section>
