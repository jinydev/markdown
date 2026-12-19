---
layout: docs
title: "6.2 Scroll Sync & .mkink Non-Destructive Sidecar"
---

# 6.2 Scroll Sync & `.mkink` Non-Destructive Sidecar

Unlike screen-overlay tools that break the instant you scroll, MarkSketch anchors every stroke directly to your document's coordinate space.

---

{% include manual_figure.html lang="en" key="annotation" %}

## Scroll-Synchronized Vector Canvas
Scroll up or down freely through a 20-page lecture note — every highlight, arrow, and handwritten equation travels smoothly with the exact paragraph it belongs to and stays razor-sharp at any zoom level.

## Why `.mkink` Sidecar Files Matter
When you annotate `lecture01.md`, MarkSketch saves your strokes into `lecture01.mkink` in the exact same folder:
- **Zero Markdown Pollution**: `lecture01.md` remains 100% standard plain text readable in GitHub, VS Code, or any static site generator.
- **Git & Cloud Ready**: `.mkink` files are lightweight JSON files that sync cleanly over iCloud Drive, OneDrive, Google Drive, and Git across all 5 platforms.

---

Next: [6.3 Lectures & Annotated PDF Export →]({{ '/start/annotation/03-lecture-pdf.html' | relative_url }})
