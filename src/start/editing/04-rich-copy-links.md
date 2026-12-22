---
layout: docs
title: "3.4 Rich Copy, Smart Paste & Links"
---

# 3.4 Rich Copy, Smart Paste & Cloud/Relative Markdown Links

Move content cleanly between MarkSketch, web browsers, email clients, and office suites — and connect local or cloud `.md` notes into an offline personal wiki.

---

{% include manual_figure.html lang="en" key="split_sync" %}

## 1. Rich Copy (`⌥⌘C`)
Copies your selected Markdown section (or entire document) as clean formatted rich text (HTML + RTF + plain text) so pasting into Apple Mail, Microsoft Word, Google Docs, or Slack preserves headings, bold text, lists, tables, and **offline MathML equations (`v1.0.4`)** accurately.

## 2. Smart Paste (`⇧⌥⌘V`)
Paste copied web articles, docs, or formatted tables directly into MarkSketch — Smart Paste automatically converts HTML structure into clean, readable Markdown syntax, wraps selected text with clipboard URLs into `[text](URL)`, and saves clipboard images into `./img/`.

## 3. Relative/Subfolder `.md` Link Tabs & Auto Permission Recovery (`v1.0.4`)

In **Read-Only mode**, simply click (or tap) any link; while **Editing**, hold `⌘` (macOS) or `Ctrl` (Windows) and click:
- **External URLs (`https://...`)**: Opens in your default browser.
- **Internal Anchors (`#section-id`)**: Scrolls smoothly to the matching heading.
- **Relative & Subfolder Markdown Links (`./chapter2.md`, `./sub/01_plan.md#goals`)**: Opens the linked local or cloud note directly in a **new MarkSketch tab**.

### Automatic Cloud Permission, Unicode & Encoding Recovery (`v1.0.4`)
- **iCloud Drive (macOS · iOS · iPadOS)**: Detects `.icloud` placeholder files and triggers automatic download before opening; guides one-time parent folder permission when needed.
- **Android SAF (Storage Access Framework)**: If a single file lacks sibling/subfolder read permission, prompts for the parent folder tree grant and automatically retries opening the clicked link.
- **Windows OneDrive (Files On-Demand)**: Automatically retries hydration for cloud-only files so links open reliably.
- **NFC/NFD Unicode Matching**: Resolves Korean/CJK filenames seamlessly across macOS (NFD) and Windows/Android (NFC) cloud sync.
- **Multi-Encoding Auto-Detection**: Decodes **UTF-8, UTF-16, CP949, EUC-KR, and Shift-JIS** files cleanly without garbled text.

---

Next: [4.1 Command Palette & Global Search →]({{ '/start/productivity/01-command-palette-search.html' | relative_url }})
