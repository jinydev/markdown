---
layout: docs
title: "6.3 Lecture Workflows & Annotated PDF Export"
section: User Manual
version: MarkSketch v1.1.1
---

# 6.3 Real-World Lecture Workflows & Annotated PDF Export

{% include manual_figure.html lang="en" key="annotation" %}

## 1. Recommended Live Lecture Workflows (Desktop & Tablet)

### Desktop (macOS & Windows)
1. **Collapse the Sidebar (`⌥⌘S` / Explorer toggle)**: Give your audience a clean, wide canvas focused purely on your material.
2. **Dial In Projector Zoom (`⌘+` / Toolbar `+`)**: Scale typography to `110% – 130%` for effortless readability over screen share or classroom projectors.
3. **Annotate Live Over Code & Math (`⌥⌘D` / `Ctrl+D`)**:
   - Emphasize key passages with the **Highlighter** and trace algorithms or architecture diagrams with **Arrows and Shapes**.
   - Every stroke remains anchored to its paragraph as you scroll and stays saved for review.
4. **Distribute Review PDFs Seconds After Class**: Export straight to PDF with your ink layer visible so students receive complete annotated handouts immediately.

### Tablet Stylus Teaching (iPad Apple Pencil · Galaxy Tab S-Pen · Surface Pen)
- Connect your tablet to a projector, Zoom, or AirPlay/mirrored display, leave **Edit Lock (Read-Only)** enabled, and switch on Stylus-Only ink—you can rest your palm comfortably on screen and write freely without triggering accidental text edits.
- Share annotated handouts immediately via the system share sheet PDF or sync via cloud to export from desktop.

---

## 2. Annotated Study PDF vs. Clean Original PDF

{% include manual_visual.html img="/assets/img/features/man_mkink_sidecar.jpg" caption="After every lecture, export both an Annotated Review PDF (with live strokes baked in) and a clean Original Handout PDF without erasing a single stroke." %}

MarkSketch's **Document PDF Export (`⇧⌘P`)** directly mirrors your current **Ink Layer visibility (`⌥⌘H`)**:

### Annotated Lecture Review PDF
- Keep the ink layer **visible (`⌥⌘H` Eye Icon ON)** and press `⇧⌘P` to bake every highlight, arrow, shape, and handwritten note crisply into the PDF.

### Clean Original Handout PDF
- Toggle the ink layer **hidden (`⌥⌘H` Eye Icon OFF)** and export PDF—you get a spotless original handout while keeping all `.mkink` strokes safely intact.

- **Light Background Tip for Printing**: If you taught in **`Midnight Dark`**, switch the bottom status bar theme to **`Paper Light`** or **`GitHub Clean`** right before exporting so students receive printer-friendly white pages.
- For all 7 export formats (including PowerPoint `.pptx` and Word `.docx`), see [5.1 7 Offline Export Formats]({{ '/start/export/01-export-formats.html' | relative_url }}).

---

## 3. Team Code Reviews & Technical Design Meetings

- **Markdown2 Columns + Live Ink**: Place legacy code or a screenshot on the left and refactored code on the right with `:::columns{divider}`, then highlight exact diffs with arrows and boxes during live reviews.
- **Zero-Cleanup Review Notes**: Because every review sketch lives strictly in `.mkink`, your underlying `.md` design spec remains spotless after the meeting ends.

---

[← Previous: 6.2 Scroll Sync & .mkink Sidecar]({{ '/start/annotation/02-scroll-mkink.html' | relative_url }}) | [Manual Home]({{ '/start/' | relative_url }}) | [Next: 6.4 16:9 Slide Presentation & MP4 Studio →]({{ '/start/annotation/04-slides-mp4.html' | relative_url }})
