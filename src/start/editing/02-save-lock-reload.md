---
layout: docs
title: "3.2 Save, Auto-Save, Edit Lock & Reload"
section: User Manual
version: MarkSketch v1.1.1
---

# 3.2 Save, Auto-Save, Edit Lock & Reload (`⇧⌘R`)

MarkSketch writes every document directly as a **plain `.md` file inside your local or cloud-synced folder**. Because there is no proprietary database, changes appear immediately in VS Code, Cursor, Git, iCloud Drive, and OneDrive the moment you save.

---

{% include manual_figure.html lang="en" key="settings" %}

<section class="ms-doc-section" markdown="1">
## 1. Default Edit Lock (Read-Only Protection)

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/thumb_autosave_lock.jpg' | relative_url }}" alt="1. Default Edit Lock (Read-Only Protection)" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

Default Edit Lock prevents stray keystrokes while reading or presenting, and v1.1.1 auto-numbered saving guarantees existing files are never overwritten.

Prevent accidental deletions or unwanted mobile keyboards popping up while reading, scrolling on a tablet, or presenting to an audience.

</div>

<article class="ms-doc-article" markdown="1">
### Read Safely, Unlock in One Click

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/thumb_autosave_lock.jpg' | relative_url }}" alt="Read Safely, Unlock in One Click" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **Default Read-Only State (`Read-Only`)**: Existing documents open locked so you can scroll, jump through the outline, search, and present worry-free.
- **Instant Unlock (`Editing`)**: Click the bottom status bar **Edit Lock pill**, tap the top/rail **Lock icon**, or press **`Ctrl+L`** (Windows · Android hardware keyboard) to switch into active editing immediately.

</div>
</div>

<div class="ms-doc-article-wide" markdown="1">

- **Auto-Save on Re-Lock**: Locking the document again after editing automatically flushes any unsaved changes to disk.
- *(Brand-new drafts created via `+` or mobile swipe-left open unlocked so you can start typing right away.)*

</div>
</article>
</section>

<section class="ms-doc-section" markdown="1">
## 2. Inline Filename Rename, Manual Save & Auto-Save

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/man_editing_focus.jpg' | relative_url }}" alt="2. Inline Filename Rename, Manual Save & Auto-Save" loading="lazy">
</figure>

<article class="ms-doc-article" markdown="1">
### Titlebar Inline Rename with `.md` Protection (`v1.1.1`)

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/thumb_tab_context_menu.jpg' | relative_url }}" alt="Titlebar Inline Rename with .md Protection (v1.1.1)" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- Click the **filename badge** in the desktop top-left titlebar to rename the current file inline with no modal dialog.
- For `.md` files, the inline input hides `.md` while editing and re-attaches `.md` automatically on commit so you never accidentally drop the extension.
- Renaming a file also renames its companion **`.mkink` annotation sidecar** in the same directory automatically.

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### Overwrite-Safe Auto-Numbering for New Documents (`v1.1.1`)

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/thumb_tab_plus_unlock.jpg' | relative_url }}" alt="Overwrite-Safe Auto-Numbering for New Documents (v1.1.1)" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- When saving a newly created document for the first time (`⌘S` / `Ctrl+S`, titlebar rename, or Explorer New File), if a file with the same name already exists in the target folder, MarkSketch **never overwrites the existing file**—it automatically appends a sequential number (`Notes 2.md`, `Notes 3.md`).
- Year-based titles like `Report 2026.md` are preserved cleanly as `Report 2026 2.md`, while existing `Minutes.md` and `Minutes 2.md` continue naturally to `Minutes 3.md`.

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### Manual Save & Platform Auto-Save

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/feature_local_first_ecosystem.jpg' | relative_url }}" alt="Manual Save & Platform Auto-Save" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **Manual Save**: `⌘S` / `Ctrl+S` (Save As: `⇧⌘S` / `Ctrl+Shift+S`).
- **Configurable Auto-Save** (toggle On/Off and adjust interval in `⌘,` / Settings):
  - **macOS**: Periodic interval from 3 to 60 seconds (default 5 seconds), displaying the last saved timestamp in the bottom status bar.
  - **Windows**: 0.9-second idle debounce after typing pauses.
  - **iPad & iPhone**: 1.2-second idle debounce plus automatic save on screen exit.
  - **Android**: 1.5-second idle debounce plus automatic save on screen exit.

</div>
</div>
</article>
</section>

<section class="ms-doc-section" markdown="1">
## 3. External Editor & Cloud Sync Reload (`⇧⌘R` / `Ctrl+Shift+R`)

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/man_cloud_sync.jpg' | relative_url }}" alt="3. External Editor & Cloud Sync Reload (⇧⌘R / Ctrl+Shift+R)" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

Keep MarkSketch open alongside VS Code, Cursor, terminal `git pull`, or cloud sync from another device without ever losing edits.

</div>

<article class="ms-doc-article" markdown="1">
### Automatic Detection & Safe Refresh

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/man_cloud_sync.jpg' | relative_url }}" alt="Automatic Detection & Safe Refresh" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **Orange Notification Dot**: Whenever an external app or cloud sync updates the file on disk, an orange dot lights up on the top **Reload** button.

</div>
</div>

<div class="ms-doc-article-wide" markdown="1">

- **Running Reload (`⇧⌘R` / `Ctrl+Shift+R`)**:
  - If there are no unsaved local edits, MarkSketch immediately refreshes the latest `.md` text, `.mkink` ink, and images from disk.
  - If unsaved local changes exist, MarkSketch asks for confirmation first so nothing is overwritten by accident.
  - On macOS, the pre-reload state is also preserved on the Undo stack so you can press **`⌘Z`** to step back if needed.

</div>
</article>
</section>

<section class="ms-doc-section" markdown="1">
## 4. Automatic Screenshot & Image Saving (`./img/`)

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/thumb_ai_image_svg.jpg' | relative_url }}" alt="4. Automatic Screenshot & Image Saving (./img/)" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

- Pasting a screenshot or clipboard image with **`⌘V`**—or inserting via the toolbar Image button (`⇧⌘I`)—automatically saves the image inside **`./img/`** under the current document's directory and inserts a clean relative link (`![Caption](./img/filename.png)`).
- Customize the image directory name and path convention anytime in Settings (`⌘,`).
- Typing `![]()` directly in the document renders an interactive placeholder card you can click to pick an image file immediately.

---

[← Previous: 3.1 Preview Edit, Code & 1:1 Split Sync]({{ '/start/editing/01-editing-modes.html' | relative_url }}) | [Manual Home]({{ '/start/' | relative_url }}) | [Next: 3.3 Focus Tools, Folding & 4 Themes →]({{ '/start/editing/03-focus-folding-themes.html' | relative_url }})

</div>
</section>
