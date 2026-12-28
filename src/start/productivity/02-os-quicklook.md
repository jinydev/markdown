---
layout: docs
title: "4.2 Finder Quick Look & Native OS Integration"
section: User Manual
version: MarkSketch v1.1.1
---

# 4.2 Finder Quick Look, Right-Click New Document & OS Integration

Because MarkSketch is built natively for each operating system, you can preview, create, and open Markdown documents directly from **macOS Finder, Windows File Explorer, Apple Files, and Android File Manager**—even before opening the app.

---

{% include manual_figure.html lang="en" key="workbench" %}

## 1. macOS Finder Quick Look (`Spacebar` Instant Preview)

{% include manual_visual.html img="/assets/img/features/man_quicklook_os.jpg" caption="Select any .md file in macOS Finder and press Spacebar to preview Markdown2 layouts, offline charts, Mermaid diagrams, and .mkink ink without opening the app." %}

By default, macOS Finder shows `.md` files as raw plain text when you press `Space`. Enabling MarkSketch's Quick Look extension turns Finder into a publication-grade Markdown viewer instantly.

### What Renders Directly Inside Finder
- **Standard Markdown + Markdown2 Extended Syntax**: Multi-column cards (`:::columns`), callout boxes, aligned/sized images, and math equations render faithfully.
- **100% Offline Mermaid Diagrams**: Displays crisp vector SVG diagrams instead of raw fenced code blocks.
- **Companion `.mkink` Vector Ink Overlay**: Displays your highlights, arrows, and handwritten notes right on top of the Finder preview.
- **Automatic Light/Dark Adaptation**: Matches your macOS system appearance automatically.

### How to Enable
- Running MarkSketch once registers the extension automatically. If Finder still displays plain text, open **macOS System Settings → General → Login Items & Extensions → Quick Look** and verify that **MarkSketch** is switched on.

---

## 2. Finder Right-Click "New Markdown Document" & Default App Registration

### Set MarkSketch as Default `.md` App in One Click
1. In MarkSketch, open **Settings (`⌘,`) → Finder & Default App**.
2. Click **Set MarkSketch as Default App for `.md`** so double-clicking any Markdown file in Finder launches directly into MarkSketch.

### Create a New `.md` File Directly Inside Any Finder Folder
- Using the macOS Services extension, right-click any Finder folder and choose **Services → `New Markdown Document (MarkSketch)`** to create a fresh `.md` file in that directory and open it immediately in MarkSketch.

---

## 3. Windows File Explorer & Mobile File Manager Integration

### Windows 10 / 11 (Microsoft Store & Standalone)
- Installing the official MSIX package or Standalone `.exe` automatically registers `.md`, `.markdown`, and `.mkd` file associations so double-clicking in Explorer opens straight into MarkSketch.
- Automatically detects `%OneDrive%\MarkSketch` for effortless cloud workspace setup.

### iPad, iPhone & Android File Managers
- Tap any `.md` document in Apple **Files** or an Android file explorer and select **Open in MarkSketch** to edit and save directly back to the original file path.

---

[← Previous: 4.1 Command Palette & Global Search]({{ '/start/productivity/01-command-palette-search.html' | relative_url }}) | [Manual Home]({{ '/start/' | relative_url }}) | [Next: 4.3 Settings, 8 Languages & Shortcuts →]({{ '/start/productivity/03-settings-shortcuts.html' | relative_url }})
