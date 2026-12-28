---
layout: docs
title: "3.4 Rich Copy, Smart Paste & Cloud/Relative Links"
section: User Manual
version: MarkSketch v1.1.1
---

# 3.4 Rich Copy, Smart Paste & Relative/Cloud Markdown Links

Move polished writing smoothly into email, chat, Word, or Notion, convert web articles into clean Markdown on paste, and link dozens of local or cloud `.md` notes into an offline personal wiki.

---

{% include manual_figure.html lang="en" key="split_sync" %}

<section class="ms-doc-section" markdown="1">
## 1. Rich Copy (`⌥⌘C`)

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/thumb_rich_copy_paste.jpg' | relative_url }}" alt="1. Rich Copy (⌥⌘C)" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

Copies **formatted rendered output (HTML + RTF + plain text)** to your clipboard instead of raw Markdown symbols (`#`, `**`, `|---|---|`).

</div>

<article class="ms-doc-article" markdown="1">
### Paste Directly Into Everyday Apps

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/thumb_rich_copy_paste.jpg' | relative_url }}" alt="Paste Directly Into Everyday Apps" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **Apple Notes, Apple Mail & Gmail**: Preserves heading hierarchy, bold text, lists, tables, blockquotes, shaded code blocks, and **offline MathML equations (`v1.0.4`)**.
- **Notion, Google Docs, Microsoft Word & Apple Pages**: Markdown tables and formatted blocks paste naturally as native tables and rich text.
- **Selection or Full Document**: Select a portion of text and press `⌥⌘C` to copy just that excerpt, or press `⌥⌘C` with no selection to rich-copy the entire document.

</div>
</div>
</article>
</section>

<section class="ms-doc-section" markdown="1">
## 2. Smart Paste as Markdown (`⇧⌥⌘V`)

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/manual_02_editing.jpg' | relative_url }}" alt="2. Smart Paste as Markdown (⇧⌥⌘V)" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

Use Smart Paste (⇧⌥⌘V) to convert copied web pages, Notion blocks, or Word tables into crisp, clean GFM Markdown automatically.

MarkSketch inspects clipboard content automatically and pastes the cleanest possible Markdown representation:

</div>

<article class="ms-doc-article" markdown="1">
### 1. Web Pages, Notion & Word HTML → Clean GFM Markdown

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/manual_03_syntax.jpg' | relative_url }}" alt="1. Web Pages, Notion & Word HTML → Clean GFM Markdown" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- Copy any browser article or Notion page and press `⇧⌥⌘V` to automatically convert headings (`#`), emphasis (`**`), links, lists, tables, and code blocks into clutter-free standard Markdown.

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### 2. Selected Text + Clipboard URL → Instant `[Text](URL)` Link

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/strength_02_live_preview.jpg' | relative_url }}" alt="2. Selected Text + Clipboard URL → Instant [Text](URL) Link" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- With a URL like `https://mark.jiny.app` on your clipboard, highlight a phrase such as `Official Website` and press `⇧⌥⌘V`.
- Instead of overwriting the text, MarkSketch wraps it immediately into **`[Official Website](https://mark.jiny.app)`**.

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### 3. Clipboard Images & Image URLs → Automatic Figure Insertion

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/thumb_ai_image_svg.jpg' | relative_url }}" alt="3. Clipboard Images & Image URLs → Automatic Figure Insertion" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- Screenshots or copied images are automatically saved into `./img/` and inserted with clean Markdown image syntax.

</div>
</div>
</article>
</section>

<section class="ms-doc-section" markdown="1">
## 3. Relative/Subfolder `.md` Link Tabs & Auto Cloud Permission Recovery (`v1.0.4`)

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/man_cloud_sync.jpg' | relative_url }}" alt="3. Relative/Subfolder .md Link Tabs & Auto Cloud Permission Recovery (v1.0.4)" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

Connect documents together like a local wiki and jump across files with one click or tap.

</div>

<article class="ms-doc-article" markdown="1">
### Three Supported Link Types

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/man_tab_reorder.jpg' | relative_url }}" alt="Three Supported Link Types" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **External Web URLs (`https://...`)**: Open in your default system browser.
- **In-Document Heading Anchors (`#section-title`)**: Smooth-scroll to the matching `H1`–`H6` heading inside the current note.

</div>
</div>

<div class="ms-doc-article-wide" markdown="1">

- **Relative & Subfolder Markdown Links (`./chapter2.md`, `./sub/01_design.md#algorithm`)**:
  - **Read-Only Mode**: Single-click (desktop) or single-tap (mobile) opens the linked `.md` note directly in a **new MarkSketch tab**.
  - **Editing Mode**: Hold **`⌘ + Click`** (macOS) or **`Ctrl + Click`** (Windows) to open the linked note without disturbing inline cursor editing.

</div>
</article>

<article class="ms-doc-article" markdown="1">
### Automatic Cloud Permission, Unicode & Multi-Encoding Recovery (`v1.0.4`)

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/man_cloud_sync.jpg' | relative_url }}" alt="Automatic Cloud Permission, Unicode & Multi-Encoding Recovery (v1.0.4)" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

MarkSketch resolves OS-specific hurdles automatically when following relative links inside external or cloud folders:

- **iCloud Drive (macOS · iPadOS · iOS)**: Detects un-downloaded `.icloud` placeholder files and triggers automatic hydration before opening; prompts once for parent folder access when needed so all nested links open smoothly afterward.

</div>
</div>

<div class="ms-doc-article-wide" markdown="1">

- **Android SAF (Storage Access Framework)**: If a single opened file lacks sibling/subfolder read permission, MarkSketch opens the parent folder grant sheet and automatically retries the exact link you tapped as soon as permission is approved.
- **Windows OneDrive (Files On-Demand)**: Automatically retries hydration for cloud-only files so links open reliably.
- **Unicode NFC/NFD Filename Matching**: Seamlessly matches Korean and CJK filenames synced between macOS (NFD) and Windows/Android (NFC) without broken links.
- **Multi-Encoding Auto-Detection**: Opens legacy documents encoded in **UTF-8, UTF-16, CP949, EUC-KR, and Shift-JIS** cleanly with zero garbled characters.

> **Pro Tip**: Place a `00_master_index.md` file at your project root linking chapters like `[Chapter 1 Overview](./01_planning/01-overview.md)` to turn any local, iCloud, or OneDrive folder into an ultra-fast offline personal knowledge base.

[← Previous: 3.3 Focus Tools, Folding & 4 Themes]({{ '/start/editing/03-focus-folding-themes.html' | relative_url }}) | [Manual Home]({{ '/start/' | relative_url }}) | [Next: 4.1 Command Palette & Global Search →]({{ '/start/productivity/01-command-palette-search.html' | relative_url }})

</div>
</article>
</section>
