---
layout: docs
title: "2.1 Local Folders & File Explorer"
---

# 2.1 Local Folders & File Explorer

MarkSketch is built around a **Local-First** philosophy: your folders on disk *are* your workspaces. There is no import step, no hidden SQLite vault, and no vendor lock-in.

---

{% include manual_figure.html lang="en" key="workbench" %}

## Registering Unlimited Workspaces
1. Click the **+ Add Folder** button in the File Explorer sidebar.
2. Select any directory on your local drive, external SSD, iCloud Drive, OneDrive, or Google Drive.
3. MarkSketch displays the folder hierarchy with instant filtering for `.md`, `.markdown`, and related image assets.

## Organizing Files & Folders (`v1.1.1 Explorer Pro`)
- **Targeted File & Subfolder Creation**: Use the header `+ File` / `+ Folder` buttons or right-click any workspace root or subfolder to create files and nested subfolders (`chapters/week01`) directly inside the selected folder.
- **Same-Workspace & Cross-Workspace Move**: Drag and drop files or folders — or use **Move to...** — within the same workspace or across different workspaces. Cycle moves are automatically blocked, and companion `.mkink` / `.pdf.mkink` annotation sidecars and open tab paths stay synced.
- **`.md`-Safe Rename & Duplicate**: Renaming a Markdown file automatically hides `.md` while editing and restores `.md` on save, keeping companion `.mkink` sidecars paired. Duplicating a file also duplicates its `.mkink` annotations.
- **Quick Filter, 4 Sort Modes & Hidden Files**: Filter filenames live, sort by Name (A–Z / Z–A), Modified Date, or File Type, toggle hidden files, expand/collapse all folders, and copy full or relative paths.
- **One-Click GitHub Repository Launch (`v1.1.1`)**: Right-click any GitHub-connected workspace root and select **GitHub — Open in Default Browser** to open commits, issues, and PRs directly in your system browser (preserving private repository sign-in sessions).
- **Read-Only PDF Viewer (`v1.1.0`) & Excel/CSV Table Import (`v1.1.1`)**: Click `.pdf` files for non-destructive `.pdf.mkink` annotation and 16:9 PDF Presentation, or right-click `.xlsx`/`.csv`/`.tsv` files to insert them as Markdown tables.
- **Auto Workspace Folder Prompt (`v1.1.0`)**: Opening a standalone `.md` or `.pdf` file outside registered workspaces offers a one-time prompt to register its parent folder.
- **External Change Detection**: If another app (such as Xcode, VS Code, or Git) modifies an open `.md` file, MarkSketch detects the update cleanly and lets you reload without overwriting your work.

---

Next: [2.2 Multi-Tab, Recents & Quick Open →]({{ '/start/workspace/02-multitab-quickopen.html' | relative_url }})
