---
layout: docs
title: "6.2 Scroll Sync & .mkink Non-Destructive Sidecar"
section: User Manual
version: MarkSketch v1.1.1
---

# 6.2 Scroll & Zoom Sync and `.mkink` Non-Destructive Storage

{% include manual_figure.html lang="en" key="annotation" %}

<section class="ms-doc-section" markdown="1">
## 1. Document-Anchored 1:1 Scroll & Zoom Sync

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/feature_ink_annotation.jpg' | relative_url }}" alt="1. Document-Anchored 1:1 Scroll & Zoom Sync" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

Conventional screen-drawing tools float a transparent overlay above your monitor, so the moment you scroll or zoom, every annotation detaches from the text underneath.

MarkSketch binds its vector ink layer **directly to the rendered Markdown document's coordinate space**:
- **True Scroll Lock**: Scroll freely up and down a 20-page lecture note—every underline, arrow, and margin note stays glued to its exact sentence or code line.
- **True Zoom Lock**: Zoom text up or down mid-lecture (`⌘+` / `⌘-` / `⌘0` on macOS, zoom buttons / `Ctrl+0` on Windows, pinch zoom on mobile) and every vector stroke scales proportionally with razor-sharp edges.
- **Extended Left/Right Margin Ink & Wide Preview (`v1.0.4` → `v1.1.0`)**:
  - Wide monitors and full-screen windows expand comfortable reading width (`1020px`), and **the entire empty left and right margin space outside the body column opens automatically as drawable ink canvas**. On desktop (macOS · Windows), **iPad**, **Galaxy Tab**, and **unfolded Galaxy Z Fold**, you can sketch side comments, callout arrows, and derivations right in the margins.
  - Coordinates anchor strictly to the document's top-left origin `(0, 0)` (negative `x` in the left margin, `x > bodyWidth` in the right margin), preserving exact 1:1 alignment across window resizes and all 5 platforms.
  - Opening a margin-annotated document on a compact screen (**narrow desktop window, iPhone, Galaxy phone, or folded Z Fold**) automatically enables **horizontal scrolling** so nothing is clipped—while ordinary notes without margin ink remain cleanly free of horizontal scrollbars.

</div>
</section>

<section class="ms-doc-section" markdown="1">
## 2. Non-Destructive `.mkink` Sidecar Files

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/man_mkink_sidecar.jpg' | relative_url }}" alt="2. Non-Destructive .mkink Sidecar Files" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

Your original .md prose stays 100% untouched while vector ink saves in a separate lightweight .mkink sidecar locked 1:1 to scroll coordinates.

MarkSketch never injects proprietary markup or binary blobs inside your `.md` files:

```text
My_Lecture_Project/
├── 01_architecture_intro.md        ← Pure standard Markdown (never polluted by ink)
├── 01_architecture_intro.mkink     ← Markdown vector ink sidecar (v1)
├── 01_architecture_intro.pdf       ← Original PDF (read-only · v1.1.0)
├── 01_architecture_intro.pdf.mkink ← Multi-page PDF vector ink sidecar (v2 · zero collision)
└── img/
    └── diagram.png
```

- **Automatic Save & Restore**: Every stroke or erase automatically saves to `<document>.mkink` in the same folder and restores seamlessly the next time you open the note.
- **Automatic Empty-File Cleanup**: Clearing all strokes on a document automatically removes the empty `.mkink` file from disk.
- **Synchronized Move, Rename & Delete**:
  - Moving or renaming a document inside MarkSketch on any platform moves or renames its paired `.mkink` sidecar automatically.
  - Deleting a document cleans up its companion `.mkink` file cleanly too.
- **5-Platform Cloud Continuity**: Store `.md` and `.mkink` together in iCloud Drive, OneDrive, Google Drive, or Git—**handwrite on iPad (Apple Pencil) or Galaxy Tab (S-Pen), then open on Mac or Windows desktop to present or export to PDF**.
- **Safe Fallback Storage**: Even when opening a standalone file from a read-only or restricted folder, ink saves safely inside MarkSketch's private app storage.

</div>
</section>

<section class="ms-doc-section" markdown="1">
## 3. Show / Hide Ink Layer Toggle (`⌥⌘H`)

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/annotation/promo_annotation_hero.jpg' | relative_url }}" alt="3. Show / Hide Ink Layer Toggle (⌥⌘H)" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

- Temporarily **hide or reveal your annotations on screen without erasing any strokes**.
- **Shortcut**: **`⌥⌘H`** *(or click the Ink Eye icon on the formatting toolbar, or choose **View → Show Annotation Layer**)*.
- Ideal when re-teaching a lecture from a clean slate or toggling your pre-drawn highlights back on during review.

</div>
</section>

<section class="ms-doc-section" markdown="1">
## 4. Using `.mkink` Alongside Built-In Git

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/git/promo_git_hero.jpg' | relative_url }}" alt="4. Using .mkink Alongside Built-In Git" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

When initializing a Git repository in the Built-in Git panel (`⌃⌘3`), you choose whether to **exclude `.mkink` files in `.gitignore`**:
- **Personal Study Notes (Exclude Recommended)**: Add `*.mkink` to `.gitignore` so shared team repositories receive only pure `.md` prose.
- **Shared Courseware & Team Reviews (Track Recommended)**: Track `.mkink` in Git to version-control, restore, and sync your lecture annotations across devices.

---

[← Previous: 6.1 Live Annotation & 8 Vector Tools]({{ '/start/annotation/01-tools-8types.html' | relative_url }}) | [Manual Home]({{ '/start/' | relative_url }}) | [Next: 6.3 Lectures & Annotated PDF Export →]({{ '/start/annotation/03-lecture-pdf.html' | relative_url }})

</div>
</section>
