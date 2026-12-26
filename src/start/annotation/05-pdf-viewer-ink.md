---
layout: docs
title: "6.5 Read-Only PDF Viewer, .pdf.mkink Ink & PDF Presentation"
---

# 6.5 Read-Only PDF Viewer, `.pdf.mkink` Multi-Page Ink & 16:9 PDF Presentation (`v1.1.0`)

Starting with **MarkSketch v1.1.0** (macOS, Windows, iPadOS/iOS & Android), you can open research papers, textbooks, and slide decks (`.pdf`) directly inside MarkSketch — without switching apps, without modifying the original PDF, and with full **`.pdf.mkink` v2 non-destructive vector ink** and **16:9 PDF Presentation Mode**.

---

## 1. Read-Only PDF Viewer (Zero Original File Modification)
MarkSketch remains focused on Markdown authoring, so PDF files always open strictly **Read-Only** to protect your original documents:
- **4 Ways to Open**: Click any `.pdf` in the Workspace Explorer, click a relative `[Paper](./papers/paper.pdf)` link inside a Markdown note, open via `⌘O` / `Ctrl+O`, or open from Finder / File Explorer.
- **Native Performance**: Powered natively by Apple **PDFKit** on macOS & iPadOS/iOS (with Outline popover, in-PDF search, and 240Hz Apple Pencil separation), WinRT **`Windows.Data.Pdf`** on Windows, and **`android.graphics.pdf.PdfRenderer`** on Android (with S-Pen separation) — zero external dependencies, 100% offline.
- **Safe Export**: Export an annotated copy (`<name>_annotated.pdf`) at any time while keeping the original PDF untouched.

## 2. `.pdf.mkink` v2 Multi-Page Non-Destructive Sidecar
Because a folder may contain both `lecture.md` and `lecture.pdf`, MarkSketch v1.1.0 stores PDF annotations in a dedicated `<file>.pdf.mkink` v2 JSON sidecar:
- **Zero Filename Collisions**: `lecture.md` → `lecture.mkink` (v1), `lecture.pdf` → `lecture.pdf.mkink` (v2).
- **Per-Page Normalized Coordinates (`0.0–1.0`)**: Every stroke across all 8 tools (pen, multiply-blended highlighter, line, arrow, rect, ellipse, text memo, eraser) is stored relative to each page's top-left corner, staying perfectly aligned across zoom levels and **100% compatible across macOS, Windows, iPadOS/iOS, and Android**.
- **Automatic Lifecycle**: Renaming, moving, or deleting a PDF in the workspace automatically updates or cleans up its `.pdf.mkink` sidecar.

## 3. 16:9 PDF Presentation Mode (`⌥⌘P` / Present)
- **Width-Fit + Vertical Scroll for Papers**: Portrait A4/two-column papers automatically fit to the full 16:9 width so text stays large and crisp while you scroll smoothly up and down — with both saved `.pdf.mkink` ink and live presentation ink staying locked to the page as you scroll.
- **Center-Fit for 16:9 Slide PDFs**: Landscape slide decks fit cleanly inside the 16:9 stage.
- **Full Studio Toolkit**: Page thumbnail grid (`G`), Chalkboard/Whiteboard mode (`K`), live laser/pen/highlighter ink, and per-page MP4 recording on macOS.

---

[← Previous: 6.4 16:9 Slide Presentation & MP4 Studio]({{ '/start/annotation/04-slides-mp4.html' | relative_url }}) | Next: [7.1 Init Repository, Diff & Staging →]({{ '/start/git/01-init-diff-staging.html' | relative_url }})
