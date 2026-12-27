---
layout: docs
title: "1.3 Links, Images & Tables"
---

# 1.3 Links, Standard Images & Tables

## External & Local Links
```markdown
[MarkSketch Official Site](https://mark.jiny.app)
[Next Chapter](./chapter2.md)
```
Hold `⌘` (macOS) or `Ctrl` (Windows) and click any link in Preview to open URLs in your browser or local `.md` files in a new tab.

## Standard Images & Unified `![]()` Media Embeds (`v1.1.1`)
```markdown
![Architecture overview](./images/architecture.png)
![Walkthrough](https://youtu.be/dQw4w9WgXcQ)
![Lecture clip](./videos/demo.mp4)
![Audio explanation](./audio/notes.mp3)
```
The same `![]()` syntax automatically detects images, YouTube links, video (`.mp4`, `.webm`, `.mov`, `.m4v`, `.ogv`), and audio (`.mp3`, `.wav`, `.m4a`, `.ogg`, `.aac`, `.flac`, `.opus`) with native HTML5 playback and local Byte-Range streaming. See [2.6 Unified Media Embeds](../extended/06-mermaid-youtube.html).

## GitHub Flavored Tables
```markdown
| Plan | Billing | Key Focus |
| :--- | :---: | :--- |
| Basic | $9.99/yr | Writing, Markdown2, Git |
| Pro | $19.99/yr | Vector Ink & 16:9 Slides |
| Premium | $29.99/yr | MP4 Recording & BYOK AI |
```

## Offline Excel (`.xlsx`) / CSV / TSV → Markdown Table Importer (`v1.1.1`)
Convert spreadsheet files directly into clean GFM tables 100% offline across macOS, Windows, iOS, and Android:
1. Click the **Table (`⊞`)** dropdown in the formatting toolbar and choose **Import Table from Excel (`.xlsx`) / CSV...** *(or right-click any `.xlsx`, `.csv`, or `.tsv` file in the File Explorer)*.
2. Pick a worksheet (multi-sheet `.xlsx` supported), toggle **First row as header**, enable **Auto right-align numbers (`---:`)**, and verify the live preview.
3. Click **Insert Table** to paste properly escaped (`|` → `\|`, newlines → `<br>`) Markdown right at your cursor — with automatic UTF-8 BOM and Korean CP949/EUC-KR CSV detection.
