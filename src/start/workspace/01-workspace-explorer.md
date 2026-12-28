---
layout: docs
title: "2.1 Local Folders & File Explorer"
section: User Manual
version: MarkSketch v1.1.1
---

# 2.1 Workspaces & File Explorer (`⌃⌘1` / `Ctrl+Shift+1`)

MarkSketch is a true **Local-First Markdown studio** that never locks your writing inside a proprietary database or vendor cloud. Just like VS Code, it opens plain `.md` files straight from your local directories or cloud-synced folders so your work stays 100% compatible with external editors, Git, and any backup tool.

---

{% include manual_figure.html lang="en" key="workbench" %}

<section class="ms-doc-section" markdown="1">
## 1. Local & Cloud Workspace Architecture Across 5 Platforms

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/man_cloud_sync.jpg' | relative_url }}" alt="1. Local & Cloud Workspace Architecture Across 5 Platforms" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

Connect local folders and iCloud, OneDrive, or Google Drive across macOS, Windows, iPad, iPhone, and Android to keep .md files and .mkink ink seamlessly synced.

</div>

<article class="ms-doc-article" markdown="1">
### macOS

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/platform_01_mac.jpg' | relative_url }}" alt="macOS" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **Multi-Root Folders**: Press `⇧⌘O` or right-click the Explorer to register unlimited local folders (persisted cleanly via Security-Scoped Bookmarks).

</div>
</div>

<div class="ms-doc-article-wide" markdown="1">

- **Auto Workspace Registration Prompt for Standalone Files (`v1.1.0`)**: When you open a standalone `.md` or `.pdf` directly from Finder whose parent folder is not yet registered, MarkSketch asks once whether to add that folder as a workspace so you can browse sibling files and subfolders immediately *(never prompts again for already-registered folders)*.
- **Cloud Folder Integration**: Register local sync folders from **iCloud Drive**, OneDrive, Dropbox, or Google Drive directly as workspaces.

</div>
</article>

<article class="ms-doc-article" markdown="1">
### Windows

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/platform_02_windows.jpg' | relative_url }}" alt="Windows" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **Default Library Ready**: Automatically prepares `%USERPROFILE%\Documents\MarkSketch` and opens `.md`, `.markdown`, `.mkd`, and `.pdf` files directly from Windows Explorer.
- **Auto Workspace Registration Prompt (`v1.1.0`)**: Opening an unregistered standalone file offers a one-time prompt to register its parent folder in your workspace sidebar.
- **OneDrive Auto-Detection**: Automatically registers `%OneDrive%\MarkSketch` if present, and lets you add unlimited additional local or cloud folders via `Ctrl+Shift+O`.

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### iPad & iPhone (3 Storage Spaces)

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/platform_03_ios.jpg' | relative_url }}" alt="iPad & iPhone (3 Storage Spaces)" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **1. App Internal Library**: Ready to write immediately with zero setup.
- **2. On-Device External Folders**: Link folders in "On My iPad / On My iPhone" so files remain safely on disk even if you uninstall the app.
- **3. iCloud Drive**: Automatically syncs `.md` documents and `.mkink` lecture annotations across Mac, iPad, and iPhone.

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### Android (3 Storage Spaces via SAF)

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/platform_04_android.jpg' | relative_url }}" alt="Android (3 Storage Spaces via SAF)" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **1. App Internal Library (`MarkSketchDocs`)**: Instant built-in workspace for quick capture.
- **2. On-Device Local Folders**: Register internal storage or SD card directories through Android's Storage Access Framework (SAF), preserved even if the app is removed.
- **3. Cloud Storage (Google Drive · OneDrive · Dropbox)**: Link cloud folders or open individual cloud files directly.

</div>
</div>

<div class="ms-doc-article-wide" markdown="1">

> **Safe Workspace Removal**: Removing a root folder from your MarkSketch workspace list only unlinks it from the sidebar—it **never deletes** any files on your disk or cloud drive.

</div>
</article>
</section>

<section class="ms-doc-section" markdown="1">
## 2. Explorer Pro (`v1.1.1`) · Fast File Management & Mobile Swipe

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/man_explorer_drag.jpg' | relative_url }}" alt="2. Explorer Pro (v1.1.1) · Fast File Management & Mobile Swipe" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

v1.1.1 Explorer Pro adds targeted subfolder creation, cross-workspace drag-and-drop moves with .mkink sidecars, .md-safe renaming, and right-click Excel/CSV table import.

</div>

<article class="ms-doc-article" markdown="1">
### 1. Creating, Moving, Renaming & Organizing Files (`v1.1.1 Explorer Pro`)

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/man_explorer_drag.jpg' | relative_url }}" alt="1. Creating, Moving, Renaming & Organizing Files (v1.1.1 Explorer Pro)" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **Targeted New File / Subfolder Creation**: Select any workspace root or subfolder and right-click—or click the Explorer header's **New File / New Folder** buttons—to create files and nested subfolders (including paths like `chapters/week01`) right inside the selected directory.

</div>
</div>

<div class="ms-doc-article-wide" markdown="1">

- **Same-Workspace & Cross-Workspace Drag-and-Drop Move (with `.mkink` Sync)**: Drag and drop files or folders—or use right-click **Move to...**—safely within the same workspace or across different workspaces. Cycle moves (moving a parent folder into its own subfolder) are automatically blocked, and companion `.mkink` / `.pdf.mkink` sidecars plus open tab paths update automatically.
- **`.md`-Safe Rename & Duplicate**: Renaming a Markdown file automatically hides `.md` while editing and re-attaches `.md` on commit so you never accidentally strip the extension. Right-click **Duplicate** clones the `.mkink` annotation sidecar together with the note.
- **Live Quick Filter, 4 Sort Modes, Hidden Files & Path Copy**: Filter filenames in real time, sort by Name (A–Z / Z–A), Modified Date, or File Type, toggle hidden files, expand/collapse all folders, and copy absolute or relative paths.
- **Right-Click Workspace Root → Open GitHub Repository (`v1.1.1`)**: On any workspace connected to a GitHub `origin` remote, right-click the root folder and select **GitHub — Open in Default Browser** to launch the repository directly in your system browser (preserving private repository login sessions).
- **Right-Click Excel (`.xlsx`) / CSV Table Import (`v1.1.1`)**: Right-click any `.xlsx`, `.csv`, or `.tsv` file in the explorer to insert it directly as a clean GFM Markdown table in your active document.
- **Reveal in OS File Manager**: Right-click any item on desktop to choose **Reveal in Finder** (macOS) or **Open in File Explorer** (Windows).

</div>
</article>

<article class="ms-doc-article" markdown="1">
### 2. Swipe-Left Instant New Document (iPad · iPhone · Android)

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/man_mobile_swipe.jpg' | relative_url }}" alt="2. Swipe-Left Instant New Document (iPad · iPhone · Android)" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

Capture ideas immediately on mobile and tablet without pausing to name a file first:

1. **Swipe left** across the file/folder list to open a fresh, unlocked blank editor canvas immediately *(14-inch Android tablets open straight into 1:1 Split Mode)*.
2. Write or sketch freely, then tap Back to trigger the **Smart Save Dialog**.
3. MarkSketch automatically suggests the document's **first `#` heading as the filename** and lets you choose the target folder (App Internal, Local, or iCloud / Google Drive / OneDrive) in one tap.

</div>
</div>
</article>
</section>

<section class="ms-doc-section" markdown="1">
## 3. Global Search · Native Image Viewer · Read-Only PDF Viewer (`v1.1.0`)

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/feat_showcase_pdf_ink.jpg' | relative_url }}" alt="3. Global Search · Native Image Viewer · Read-Only PDF Viewer (v1.1.0)" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

{% include manual_figure.html lang="en" key="workspace_search" %}

</div>

<article class="ms-doc-article" markdown="1">
### Global Workspace Search (`⇧⌘F`)

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/man_quickopen_modes.jpg' | relative_url }}" alt="Global Workspace Search (⇧⌘F)" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- Search across every `.md` file in all registered workspaces at once and jump straight to the matching line.

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### Built-In Native Image Viewer (`10% – 500%`)

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/thumb_ai_image_svg.jpg' | relative_url }}" alt="Built-In Native Image Viewer (10% – 500%)" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- Clicking any image file (`png`, `jpg`, `webp`, `heic`, `svg`) in the macOS explorer opens a clean native image viewer—with zoom slider, pinch zoom, checkerboard transparency background, and an **Insert into Document** button—without closing your active note.

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### Read-Only PDF Viewer & `.pdf.mkink` Annotation (`v1.1.0` · All Platforms)

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/feat_showcase_pdf_ink.jpg' | relative_url }}" alt="Read-Only PDF Viewer & .pdf.mkink Annotation (v1.1.0 · All Platforms)" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- Click any `.pdf` in the workspace tree to open it in a non-destructive read-only viewer with `.pdf.mkink` multi-page vector ink and 16:9 PDF Presentation Mode. See [6.5 Read-Only PDF Viewer, `.pdf.mkink` Ink & PDF Presentation]({{ '/start/annotation/05-pdf-viewer-ink.html' | relative_url }}) for full details.

</div>
</div>

<div class="ms-doc-article-wide" markdown="1">

[← Previous: 1.3 30-Day Trial, Plans & Restore Purchases]({{ '/start/getting-started/03-plans-restore.html' | relative_url }}) | [Manual Home]({{ '/start/' | relative_url }}) | [Next: 2.2 Multi-Tab, Recents & Quick Open →]({{ '/start/workspace/02-multitab-quickopen.html' | relative_url }})

</div>
</article>
</section>
