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

<section class="ms-doc-section" markdown="1">
## 1. macOS Finder Quick Look (`Spacebar` Instant Preview)

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/man_quicklook_os.jpg' | relative_url }}" alt="1. macOS Finder Quick Look (Spacebar Instant Preview)" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

Select any .md file in macOS Finder and press Spacebar to preview Markdown2 layouts, offline charts, Mermaid diagrams, and .mkink ink without opening the app.

By default, macOS Finder shows `.md` files as raw plain text when you press `Space`. Enabling MarkSketch's Quick Look extension turns Finder into a publication-grade Markdown viewer instantly.

</div>

<article class="ms-doc-article" markdown="1">
### What Renders Directly Inside Finder

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/feature_finder_quicklook.jpg' | relative_url }}" alt="What Renders Directly Inside Finder" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **Standard Markdown + Markdown2 Extended Syntax**: Multi-column cards (`:::columns`), callout boxes, aligned/sized images, and math equations render faithfully.
- **100% Offline Mermaid Diagrams**: Displays crisp vector SVG diagrams instead of raw fenced code blocks.
- **Companion `.mkink` Vector Ink Overlay**: Displays your highlights, arrows, and handwritten notes right on top of the Finder preview.
- **Automatic Light/Dark Adaptation**: Matches your macOS system appearance automatically.

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### How to Enable

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/man_quicklook_os.jpg' | relative_url }}" alt="How to Enable" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- Running MarkSketch once registers the extension automatically. If Finder still displays plain text, open **macOS System Settings → General → Login Items & Extensions → Quick Look** and verify that **MarkSketch** is switched on.

</div>
</div>
</article>
</section>

<section class="ms-doc-section" markdown="1">
## 2. Finder Right-Click "New Markdown Document" & Default App Registration

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/feature_finder_quicklook.jpg' | relative_url }}" alt="2. Finder Right-Click &quot;New Markdown Document&quot; & Default App Registration" loading="lazy">
</figure>

<article class="ms-doc-article" markdown="1">
### Set MarkSketch as Default `.md` App in One Click

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/platform_01_mac.jpg' | relative_url }}" alt="Set MarkSketch as Default .md App in One Click" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

1. In MarkSketch, open **Settings (`⌘,`) → Finder & Default App**.
2. Click **Set MarkSketch as Default App for `.md`** so double-clicking any Markdown file in Finder launches directly into MarkSketch.

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### Create a New `.md` File Directly Inside Any Finder Folder

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/thumb_tab_context_menu.jpg' | relative_url }}" alt="Create a New .md File Directly Inside Any Finder Folder" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- Using the macOS Services extension, right-click any Finder folder and choose **Services → `New Markdown Document (MarkSketch)`** to create a fresh `.md` file in that directory and open it immediately in MarkSketch.

</div>
</div>
</article>
</section>

<section class="ms-doc-section" markdown="1">
## 3. Windows File Explorer & Mobile File Manager Integration

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/platform_02_windows.jpg' | relative_url }}" alt="3. Windows File Explorer & Mobile File Manager Integration" loading="lazy">
</figure>

<article class="ms-doc-article" markdown="1">
### Windows 10 / 11 (Microsoft Store & Standalone)

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/platform_02_windows.jpg' | relative_url }}" alt="Windows 10 / 11 (Microsoft Store & Standalone)" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- Installing the official MSIX package or Standalone `.exe` automatically registers `.md`, `.markdown`, and `.mkd` file associations so double-clicking in Explorer opens straight into MarkSketch.
- Automatically detects `%OneDrive%\MarkSketch` for effortless cloud workspace setup.

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### iPad, iPhone & Android File Managers

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/platform_03_ios.jpg' | relative_url }}" alt="iPad, iPhone & Android File Managers" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- Tap any `.md` document in Apple **Files** or an Android file explorer and select **Open in MarkSketch** to edit and save directly back to the original file path.

</div>
</div>

<div class="ms-doc-article-wide" markdown="1">

[← Previous: 4.1 Command Palette & Global Search]({{ '/start/productivity/01-command-palette-search.html' | relative_url }}) | [Manual Home]({{ '/start/' | relative_url }}) | [Next: 4.3 Settings, 8 Languages & Shortcuts →]({{ '/start/productivity/03-settings-shortcuts.html' | relative_url }})

</div>
</article>
</section>
