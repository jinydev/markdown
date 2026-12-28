---
layout: docs
title: "5.1 7 Export Formats (PDF · PPTX · DOCX · HTML · MD)"
section: User Manual
version: MarkSketch v1.1.1
---

# 5.1 7 Offline Export Formats (Export)

**MarkSketch** exports any Markdown document into **7 production-ready formats** tailored to your audience—**Merged Single `.md`, GitHub-Compatible `.md`, Standalone HTML, Document PDF, 16:9 Slide PDF, PowerPoint 16:9 Slides (`.pptx`), and Microsoft Word (`.docx`)**—powered by a **100% offline native engine** across macOS, Windows, iOS/iPadOS, and Android.

- **4 Core Exports Free Forever**: Document PDF, Standalone HTML, GitHub-compatible `.md`, and Merged Single `.md` remain **unlimited and free forever**, even after your 30-day trial or subscription expires (in Read-Only mode).
- **Office & Presentation Exports (`.pptx`, `.docx`, 16:9 Slide PDF)**: Generated 100% offline with a pure native OpenXML engine—zero pandoc, LibreOffice, or internet required—opening cleanly and editably in Microsoft PowerPoint, Apple Keynote, Google Slides, Microsoft Word, Apple Pages, and Google Docs.

> **Where to Export**:
> - **macOS & Windows**: Menu bar **File → Export** or **Command Palette (`⇧⌘K` / `Ctrl+Shift+P`)**
> - **16:9 Presentation Mode HUD**: Click the **`PPTX`** button right in the presentation HUD to export the active deck immediately
> - **iPad, iPhone & Android**: Top Share / `⋯` More menu → **Export**

---

{% include manual_figure.html lang="en" key="slides" %}

## 1. Choosing the Right Format Across All 7 Exports

{% include manual_visual.html img="/assets/img/features/course_04_publishing.jpg" caption="Turn one local .md file into 7 offline deliverables: PowerPoint (.pptx), Word (.docx), Document PDF, 16:9 Slide PDF, Standalone HTML, GitHub .md, and Merged .md." %}

### 1. Merged Single Markdown (`.md` · `⇧⌘M`)
- **Default Filename**: `<document>_merged.md`
- **Best For**: Flattening modular multi-file sub-documents into a single backup or shareable `.md` file while keeping all Markdown2 extensions intact.

### 2. GitHub-Compatible Standard Markdown (`.md` · All Platforms)
- **Default Filename**: `<document>_github.md`
- **Best For**: Publishing cleanly to GitHub `README.md`, GitHub Wikis, Notion, or standard Markdown viewers with zero broken syntax.

### 3. Standalone Single-File HTML (`.html` · All Platforms / `⇧⌘E`)
- **Default Filename**: `<document>.html`
- **Best For**: Sharing self-contained web documents, internal announcements, or portfolios preserving your exact editorial theme in any browser offline.

### 4. Document PDF (`.pdf` · All Platforms / `⇧⌘P`)
- **Default Filename**: `<document>.pdf`
- **Best For**: Distributing print-ready, fixed-layout handouts for students or colleagues—including optional live vector ink, offline Mermaid diagrams, and 8-type vector charts.

### 5. 16:9 Slide Deck PDF (`.pdf` · Pro and Above)
- **Default Filename**: `<document>_slides.pdf`
- **Best For**: Sharing widescreen 16:9 presentation decks from Slide Mode (`⌥⌘P`) as multi-page PDF handouts.

### 6. PowerPoint 16:9 Slides (`.pptx` · `v1.1.1` All Platforms, 100% Offline)
- **Default Filename**: `<document>.pptx`
- **Best For**: Editing, collaborating on, or submitting Markdown presentations natively in Microsoft PowerPoint, Apple Keynote, Google Slides, or LibreOffice Impress.

### 7. Microsoft Word Document (`.docx` · `v1.1.1` All Platforms, 100% Offline)
- **Default Filename**: `<document>.docx`
- **Best For**: Delivering editable reports, papers, proposals, or syllabi natively in Microsoft Word, Apple Pages, Google Docs, or LibreOffice Writer.

---

## 2. PowerPoint 16:9 Slides Export (`.pptx` · `v1.1.1`)

{% include manual_visual.html img="/assets/img/annotation/promo_annotation_pdf_pptx.jpg" caption="Pure offline OpenXML generation builds editable 16:9 PowerPoint (.pptx) decks with native tables, charts, images, and speaker notes—no pandoc or LibreOffice needed." %}

Assembles a valid 16:9 widescreen `.pptx` package completely offline via MarkSketch's built-in OpenXML engine—opening with zero repair warnings in PowerPoint, Keynote, and Google Slides with every text box, table, and shape fully editable.

### Three Ways to Export
1. **File → Export → PowerPoint 16:9 Slides (`.pptx`)**
2. **Command Palette (`⇧⌘K` / `Ctrl+Shift+P`)** → search `PowerPoint` or `PPTX`
3. Click the **`PPTX`** button directly in the **16:9 Slide Presentation HUD (`⌥⌘P`)**

### Preserved Markdown Elements
- **Slide Breaks & Theme Palette**: Respects `---` / `#` / `##` / Auto slide splitting and applies your chosen 4-theme color palette.
- **GFM Tables & Code Blocks**: Converts directly into native PowerPoint table shapes and formatted code containers.
- **8-Color `>` Blockquotes & `:::collapse` Accordions**: Preserves color-coded emphasis cards and structured content blocks.
- **Offline Charts (`` ```chart ``) & Local Images**: Includes chart summaries and embeds local images directly inside `ppt/media/`.
- **Speaker Notes (`<!-- notes: ... -->`)**: Writes cleanly into PowerPoint's native slide notes (`notesSlides`).

---

## 3. Microsoft Word Export (`.docx` · `v1.1.1`)

Builds a standards-compliant `.docx` OpenXML document 100% offline—ready for Microsoft Word, Apple Pages, Google Docs, and LibreOffice Writer without installing any external converter.

### Two Ways to Export
1. **File → Export → Microsoft Word Document (`.docx`)**
2. **Command Palette (`⇧⌘K` / `Ctrl+Shift+P`)** → search `Word` or `DOCX`

### Preserved Markdown Elements
- **Native Word Heading Outline Styles (`Heading1` – `Heading6`)**: Maps `#`–`######` headings to native Word outline styles so Word's Navigation Pane and automatic Table of Contents (TOC) work immediately.
- **Inline Formatting & Clickable Hyperlinks**: Preserves bold, italic, strikethrough, highlight, inline code, equations, and clickable external links (`https://`, `mailto:`).
- **GFM Tables & Lists / Checklists**: Native `<w:tbl>` tables with shaded headers and column alignments, Word list numbering, and `☑` / `☐` task lists.
- **8-Color `>` Blockquotes, Multi-Column Layouts (`:::columns`) & `:::collapse` Blocks**: Converts into color-accented callout boxes, multi-column layout tables, and structured collapsible sections.
- **Offline Chart (`` ```chart ``) Data Tables**: Automatically formats 8-type chart datasets into clean native Word data tables.
- **Aspect-Preserved Local Images & Sub-Document Merging**: Embeds local images at exact pixel aspect ratios inside `word/media/` and automatically expands `![Title](./sub.md)` sub-document includes inline.

---

## 4. Merged Single Markdown Export (`⇧⌘M`)

Expands modular multi-file Markdown documents (`![Title](./sections/01_intro.md)`) into a single self-contained `.md` file:
- Recursively resolves every `![Title](./path.md)` include into inline content.
- Automatically strips duplicate YAML Frontmatter (`--- ... ---`) from included child files and safely blocks circular includes (`A → B → A`).
- Leaves example syntax inside fenced code blocks untouched and keeps Markdown2 syntax intact.
- Creates a brand-new output file without ever altering your original source or child `.md` files.

---

{% include manual_figure.html lang="en" key="annotation" %}

## 5. GitHub-Compatible Standard Markdown Export

Transforms Markdown2 visual layouts and sub-document includes into clean standard Markdown + GitHub-safe HTML for GitHub, Notion, and generic viewers.

### Automatic Conversion Rules
- **Sub-Document Includes (`![Title](./sub.md)`)** → Recursively flattened inline into one document.
- **Collapsible Accordions (`:::collapse` / `:::details`)** → Standard GitHub `<details><summary>Title</summary> ... </details>` HTML blocks.
- **Multi-Column Layouts (`:::columns` + `|||`)** → Clean 2-column / 3-column HTML layout tables.
- **Callout Boxes (`:::callout{tip}` / `:::tip`)** → Official GitHub Alerts (`> [!TIP]`, `> [!NOTE]`, `> [!WARNING]`, etc.).
- **YouTube & `![]()` Media Embeds** → Clickable GitHub-ready thumbnail/media links.
- **Extended Images (`{w=60% center caption="Figure 1"}`)** → Standard aligned `<p align="center"><img ...></p>` markup.
- **Code Blocks** → Left completely untouched.

---

## 6. Standalone HTML (`⇧⌘E`), Document PDF (`⇧⌘P`) & 16:9 Slide PDF

### Standalone Single-File HTML (`⇧⌘E`)
- Bundles your active editorial theme CSS (`Paper Light`, `Midnight Dark`, `Warm Sepia`, or `GitHub Clean`) along with rendered offline Mermaid SVGs and 8-type vector charts into one portable HTML5 file.
- Strips editor-only UI (cursors, resize handles, line-number gutters) automatically for clean publication output.

### Document PDF (`⇧⌘P`)
- Produces crisp vector PDFs preserving your active theme, Markdown2 columns and accordions, 8-color `>` blockquotes, offline Mermaid and 8-type vector charts, MathML equations, and tables.
- **Optional `.mkink` Ink Layer**: Export with Ink Layer visibility (`⌥⌘H`) **ON** to include highlights, arrows, and handwritten notes, or toggle it **OFF** to export a clean text-only original PDF.

### 16:9 Slide Deck PDF (Pro and Above · 30-Day Trial)
- Exports your entire `---`/heading-split 16:9 slide deck as a multi-page widescreen presentation PDF—including live stage ink when exported from Presentation Mode (`⌥⌘P`).

---

## 7. Frequently Asked Questions (FAQ)

### Q1. Does exporting modify my original `.md` file?
No. All 7 export formats always write a brand-new output file at your chosen destination and never touch your original `.md` or `.mkink` files.

### Q2. Do `.pptx` or `.docx` exports require Microsoft Office or pandoc?
No. MarkSketch embeds a pure native OpenXML packaging engine, generating `.pptx` and `.docx` files 100% offline with zero external tools or internet connection.

### Q3. Can I still export documents if my trial or subscription expires?
Yes. MarkSketch never locks your local files. All 4 core exports (Document PDF, Standalone HTML, GitHub-compatible `.md`, and Merged `.md`) remain permanently free with no limits.

---

[← Previous: 4.3 Settings, 8 Languages & Shortcuts]({{ '/start/productivity/03-settings-shortcuts.html' | relative_url }}) | [Manual Home]({{ '/start/' | relative_url }}) | [Next: 6.1 Live Annotation & 8 Vector Tools →]({{ '/start/annotation/01-tools-8types.html' | relative_url }})
