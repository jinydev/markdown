---
layout: docs
title: "5.1 7 Export Formats (PDF, PPTX, DOCX, HTML, MD)"
---

# 5.1 7 Export Formats (PDF · PPTX · DOCX · HTML · Markdown)

Share polished deliverables with colleagues, students, publishers, or Microsoft Office users in one click — **100% offline** with zero pandoc or external converters required across **macOS, Windows, iOS, and Android**.

---

{% include manual_figure.html lang="en" key="slides" %}

## 4 Core Exports (Free Forever — Even After Trial Expiry)

### 1. Merged Single `.md`
Automatically expands every modular document include (`![Title](./sub.md)`) into one self-contained Markdown file.

### 2. GitHub-Compatible `.md`
Converts Markdown2 layouts (`:::columns`), collapsible accordions (`:::collapse` → `<details><summary>`), legacy `:::callout` blocks, and YouTube embeds into clean standard GitHub Flavored Markdown ready for READMEs, wikis, and pull requests.

### 3. Standalone Single-File HTML
Produces a self-contained `.html` page with embedded theme typography, syntax highlighting, MathML equations, and rendered offline Mermaid & 8-type vector charts — opens identically in any browser offline.

### 4. Document PDF (with Optional `.mkink` Annotations)
Exports crisp, print-ready vector PDFs with preserved headings, tables, Mermaid diagrams, 8-type vector charts, and optional baked-in lecture annotations.

---

{% include manual_figure.html lang="en" key="annotation" %}

## Office & Presentation Exports (`.pptx` · `.docx` · 16:9 Slide PDF)

### 5. PowerPoint 16:9 Slides Export (`.pptx`) *(New in `v1.1.1` · 100% Offline OpenXML)*
Export any Markdown deck straight into an editable widescreen 16:9 `.pptx` file that opens cleanly in Microsoft PowerPoint, Apple Keynote, Google Slides, and LibreOffice Impress.
- **3 Ways to Launch**: **File → Export → PowerPoint 16:9 Slides (`.pptx`)**, **Command Palette (`⇧⌘K` / `Ctrl+Shift+P`)**, or the **`PPTX` button** directly in the 16:9 Presentation Mode HUD.
- **Preserves Everything**: Slide breaks (`---` / `#` / `##`), theme palette, native tables, 8-color `>` blockquotes, offline charts, `:::collapse` blocks, embedded local images (`ppt/media/`), and speaker notes (`<!-- notes: ... -->`).

### 6. Microsoft Word Export (`.docx`) *(New in `v1.1.1` · 100% Offline OpenXML)*
Assemble a native OpenXML `.docx` document completely offline — ready for Microsoft Word, Apple Pages, Google Docs, and LibreOffice Writer without installing pandoc or Office.
- **2 Ways to Launch**: **File → Export → Microsoft Word (`.docx`)** or **Command Palette (`⇧⌘K` / `Ctrl+Shift+P`)**.
- **Native Word Structure**: Maps `#`–`######` to native Word outline styles (`Heading1`–`Heading6`) for instant Navigation Pane & TOC generation, plus native tables, clickable hyperlinks, 8-color `>` blockquotes, automatic data tables from ` ```chart ` blocks, `:::columns` multi-column layouts, `:::collapse` sections, and aspect-preserved embedded local images.

### 7. 16:9 Slide Deck PDF *(Pro / Premium / Lifetime)*
Transforms your `---`-separated Markdown document into a widescreen 16:9 presentation handout PDF, optionally including every slide's live vector ink sketches.

---

Next: [6.1 Live Annotation & 8 Vector Tools →]({{ '/start/annotation/01-tools-8types.html' | relative_url }})
