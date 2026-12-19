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

## Organizing Files & Folders
- **Create New Document / Folder**: Use the top explorer icons or right-click any directory.
- **Rename & Delete Safely**: Renaming a `.md` file automatically keeps its companion `.mkink` annotation file paired so your ink is never orphaned.
- **External Change Detection**: If another app (such as Xcode, VS Code, or Git) modifies an open `.md` file, MarkSketch detects the update cleanly and lets you reload without overwriting your work.

---

Next: [2.2 Multi-Tab, Recents & Quick Open →]({{ '/start/workspace/02-multitab-quickopen.html' | relative_url }})
