---
layout: docs
title: "2.4 Mobile Swipe New Note & Safe File Move"
section: User Manual
version: MarkSketch v1.1.1
---

# 2.4 Mobile Swipe Quick Capture & Safe File Move

When an idea hits on the move, stopping to choose a folder and filename breaks your momentum. MarkSketch for **iPad, iPhone, and Android** supports **write-first, save-later swipe capture** and **sidecar-safe file/folder moves** that keep your `.mkink` ink attached.

---

{% include manual_figure.html lang="en" key="annotation" %}

<section class="ms-doc-section" markdown="1">
## 1. Swipe Left to Start a New Document in 0.5 Seconds

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/man_mobile_swipe.jpg' | relative_url }}" alt="1. Swipe Left to Start a New Document in 0.5 Seconds" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

Swipe left on the file list to open a blank writable draft in half a second, and use two-finger horizontal swipes to switch between open tabs.

</div>

<article class="ms-doc-article" markdown="1">
### How It Works

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/thumb_tab_plus_unlock.jpg' | relative_url }}" alt="How It Works" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

1. **Swipe Left on the File List**: Swipe right-to-left across any empty space or file list area in the Explorer.
2. **Instant Blank Editor**: An unlocked, clean Markdown canvas opens immediately with zero filename prompt *(on 14-inch Android tablets, it launches straight into 1:1 Split Mode)*.

</div>
</div>

<div class="ms-doc-article-wide" markdown="1">

3. **Capture Freely**: Write your heading (`# Meeting Notes`) and ideas right away.
4. **Smart Save Dialog on Exit**: When you tap Back (`←`) or switch away, the save sheet appears automatically:
   - **Auto-Suggested Filename from First `#` Heading**: Reads the document's first `#` heading and pre-fills the filename field automatically.
   - **Pick Target Location**: Save straight into App Internal, On-Device Local, or iCloud Drive / Google Drive / OneDrive—or discard temporary scratch notes in one tap.
{: start="3"}

</div>
</article>
</section>

<section class="ms-doc-section" markdown="1">
## 2. Two-Finger Horizontal Swipe to Switch Open Tabs (`v1.0.4`)

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/thumb_two_finger_swipe.jpg' | relative_url }}" alt="2. Two-Finger Horizontal Swipe to Switch Open Tabs (v1.0.4)" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

With multiple documents open on **iPhone, iPad, or Android**, swipe left or right using **two fingers** anywhere on the canvas to cycle tabs without reaching for the top tab bar:
- **Two-finger swipe left**: Jump to the next open tab (wraps around).
- **Two-finger swipe right**: Jump to the previous open tab (wraps around).
- **Works in Both Preview & Code Modes**: Delivers subtle haptic confirmation while staying cleanly isolated from pinch-to-zoom, vertical scrolling, and horizontal scrolling across extended-margin ink.

</div>
</section>

<section class="ms-doc-section" markdown="1">
## 3. Safe File & Folder Moves (with Automatic `.mkink` Sidecar Sync)

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/man_explorer_drag.jpg' | relative_url }}" alt="3. Safe File & Folder Moves (with Automatic .mkink Sidecar Sync)" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

Moving any document or folder automatically moves its paired .mkink and .pdf.mkink sidecar files together.

</div>

<article class="ms-doc-article" markdown="1">
### Why Move Files Inside MarkSketch?

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/man_mkink_sidecar.jpg' | relative_url }}" alt="Why Move Files Inside MarkSketch?" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

If you move only a `.md` file using your OS's default file manager, its companion `.mkink` annotation sidecar can be left behind in the original folder. Using MarkSketch's built-in move action moves **the document and its `.mkink` sidecar together as one unit**.

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### How to Move by Platform

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/platform_04_android.jpg' | relative_url }}" alt="How to Move by Platform" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **iPad & iPhone**: Long-press any file or folder → **Move...**, then tap the target workspace and subfolder.
- **Android**: Long-press an item or tap its `⋮` menu → **Move**, then pick the destination folder.
- **macOS & Windows**: Drag and drop or right-click **Move to...** in the Explorer—renames also sync companion `.mkink` filenames automatically.

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### Built-In Safety Protections

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/thumb_autosave_lock.jpg' | relative_url }}" alt="Built-In Safety Protections" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **Duplicate Name Protection**: If the destination folder already holds a file with the same name, MarkSketch warns you or appends a safe unique suffix rather than silently overwriting data.
- **Cycle Move Prevention**: Attempting to move a folder inside one of its own subfolders is blocked automatically.

</div>
</div>
</article>
</section>

<section class="ms-doc-section" markdown="1">
## 4. "Open in MarkSketch" from External File Apps (iPad · iPhone · Android)

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/platform_03_ios.jpg' | relative_url }}" alt="4. &quot;Open in MarkSketch&quot; from External File Apps (iPad · iPhone · Android)" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

- From Apple **Files**, Android File Manager, chat apps, or email attachments, tap any `.md` file and choose **Share → Open in MarkSketch** to load it straight into an editable canvas.
- Saving writes directly back to the original location via OS security-scoped access instead of creating cluttered duplicate copies.

---

[← Previous: 2.3 Cloud Sync Strategy]({{ '/start/workspace/03-cloud-sync.html' | relative_url }}) | [Manual Home]({{ '/start/' | relative_url }}) | [Next: 3.1 Preview Edit, Code & 1:1 Split Sync →]({{ '/start/editing/01-editing-modes.html' | relative_url }})

</div>
</section>
