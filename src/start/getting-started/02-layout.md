---
layout: docs
title: "1.2 Menus & 6 Workspace Areas"
section: User Manual
version: MarkSketch v1.1.1
---

# 1.2 Menu Structure & 6 Workspace Areas

Knowing where every button, drawer, and menu lives lets you work like a power user from day one. Desktop builds (**macOS & Windows**) use a unified 6-zone workbench, while mobile and tablet builds (**iPad, iPhone, and Android**) adapt automatically with native split explorers and consistent icon toolbars.

---

## 1. Desktop 6-Zone Workbench (macOS & Windows)

### 1. Top Titlebar & Quick Actions
- **Inline Filename Badge**: Click the active document's title to rename it inline without a modal dialog—its companion `.mkink` annotation sidecar renames automatically alongside it.
- **Save (`⌘S`) & Reload (`⇧⌘R`)**: Highlights when unsaved edits exist, and displays an orange indicator dot on **Reload** whenever an external editor (VS Code, Git, or cloud sync) updates the file on disk.
- **Search, AI Drawer & Settings**: One-click access on the right to in-document search, the BYOK AI collaboration drawer (`⌥⌘A`), and Preferences (`⌘,`).

### 2. Multi-Document Tab Bar & Formatting Toolbar
- **Multi-Tab Bar**: Keep multiple `.md` files open side by side like browser tabs with instant switching, drag-and-drop reordering, and individual close controls.
- **Formatting Toolbar**: Direct controls for Undo/Redo, headings (`H1`–`H6`), Bold/Italic/Code, links, images (`⇧⌘I`), YouTube embeds, and Markdown2 multi-column (`:::columns`) and 5-type callout insertion.
- **Right-Side Quick Toggles**: Font zoom controls, line numbers & code folding (`⌥⌘L`), Live Annotation Mode (`⌥⌘D`), and **one-click 16:9 Slide Presentation (`⌥⌘P`)**.

### 3. Left Mini Rail (Activity Rail)
Switch between all core sidebar panels from a slim vertical icon rail:
- **File Explorer (`⌃⌘1`)**: Browse unlimited workspace folders and nested `.md` / image / `.pdf` files in a clean folder tree.
- **Hierarchical Outline Tree (`⌃⌘2`)**: Live navigable tree of every `#`–`######` heading in the current document; click any heading to scroll smoothly into view.
- **Built-in Git Source Control (`⌃⌘3`)**: Displays a live changed-file badge and manages inline diffs, commits, branches, and remote Push/Pull.
- **Recent File History (`⌃⌘4`)**: Browse recently opened notes chronologically or grouped by workspace folder, and pin frequently used files to the top.
- **Edit Lock, Annotation & Settings**: Quick-access toggles pinned to the bottom of the rail.

### 4. Animated Overlay Drawers (Left & Right Slide Panels)
- Both the left sidebars (Explorer, Outline, Git, Recents) and the right **BYOK AI Collaboration Drawer** slide smoothly as overlays so the Preview canvas never flickers or reflows awkwardly.
- Press `⌥⌘S` to collapse all left panels in 0.1 seconds whenever you want maximum writing space.

### 5. Main Document Canvas (Preview · Code · 1:1 Split)
- Edit directly inside the rendered **Preview** view like a word processor, or switch to **Raw Code** or **1:1 Bidirectional Split Sync** for fine-grained Markdown control.
- Clicking any image file (`.png`, `.jpg`, `.svg`) in the explorer opens a clean native image viewer right inside the main canvas.

### 6. Bottom Status Bar
- **Edit Lock Pill (`Read-Only` / `Editing`)**: Toggle accidental-edit protection with a single click.
- **Live Document Statistics**: Real-time word count, character count, line count, and estimated reading time.
- **Auto-Save, Modes, Focus & Themes**: Last auto-save timestamp, `Preview / Code / Split` switcher, Focus & Typewriter modes, 4 editorial themes, and your current plan/license status badge.

---

## 2. Desktop Top Menu Bar Map

### `MarkSketch` (Application Menu)
- **Settings (`⌘,`)**: General preferences, image storage paths, 8-language live switching, AI/Local LLM credentials, Finder default app integration, and app version info.
- **Manage MarkSketch Subscription...**: View 30-day trial days remaining, upgrade across Basic/Pro/Premium/Lifetime, restore purchases, or redeem offer codes.

### `File`
- New Document (`⌘N`), New Tab (`⌘T`), Quick Open (`⌘P`), Open File (`⌘O`), Add Workspace Folder (`⇧⌘O`), Save (`⌘S`), Save As (`⇧⌘S`), Reload from Disk (`⇧⌘R`), and **7 Offline Document Exports** (Document PDF, 16:9 Slide PDF, PowerPoint `.pptx`, Word `.docx`, Standalone HTML, GitHub `.md`, Merged `.md`).

### `Edit` & `Format`
- Unified Undo (`⌘Z`) & Redo (`⇧⌘Z`), **Rich Copy (`⌥⌘C`)**, **Smart Paste (`⇧⌥⌘V`)**, text emphasis, headings `H1`–`H6`, links/images/YouTube/Mermaid blocks, Markdown2 columns & callouts, and **Extract Selection to Sub-Document (`⌥⌘E`)**.

### `View`
- Find in Document (`⌘F`), **Global Workspace Search (`⇧⌘F`)**, **Command Palette (`⇧⌘K`)**, View Modes (`⌥⌘1` / `2` / `3`, `⌘/`), Line Numbers & Folding (`⌥⌘L`), Annotation Mode (`⌥⌘D`), Show/Hide Ink Layer (`⌥⌘H`), **Start 16:9 Slide Presentation (`⌥⌘P`)**, Focus Mode (`⌥⌘F`), Typewriter Mode (`⇧⌘T`), and 4 editorial themes.

---

## 3. Tablet, Foldable & Smartphone Layout (iPad · iPhone · Android)

{% include manual_visual.html img="/assets/img/features/man_mobile_swipe.jpg" caption="On mobile and tablets, swipe left to draft a new note instantly and use two-finger horizontal swipes to jump between open tabs." %}

### Adaptive 1-Pane & 2-Pane Native Layouts
- **iPad, Unfolded Foldables (`580dp+`) & 14-Inch Android Tablets (`840dp+`)**: Automatically present a 2-pane split layout with the File Explorer sidebar on the left and the active document editor on the right.
- **iPhone, Bar Smartphones & Folded Cover Screens**: Clean single-pane navigation and editing optimized for effortless one-handed use.

### Consistent Top Icon Toolbars
- **Explorer Header**: Settings, New Folder, and `+` (New Document) placed cleanly at the top.
- **Editor Header**: Back/List, `Preview / Code / Split` switcher, Edit Lock, Outline drawer, Live Annotation, 16:9 Slide Presentation, and `⋯` More menu (Export, Git, AI, Search)—mirroring the exact workflow of macOS and Windows.

---

[← Previous: 1.1 Install & Screen Layout]({{ '/start/getting-started/01-install.html' | relative_url }}) | [Manual Home]({{ '/start/' | relative_url }}) | [Next: 1.3 30-Day Trial, Plans & Restore Purchases →]({{ '/start/getting-started/03-plans-restore.html' | relative_url }})

---

## Visual Screen Guide (Real English UI)

### A. Main Workspace, File Explorer & Live Outline
![MarkSketch Main Workspace & Outline]({{ '/assets/img/screenshots/en/main-preview.png' | relative_url }})

### B. 1:1 Bidirectional Split Sync (Code + Live Preview)
![MarkSketch 1:1 Split Sync]({{ '/assets/img/screenshots/en/split-sync.png' | relative_url }})

### C. Live Vector Ink Annotation Mode (8 Tools + `.mkink`)
![MarkSketch Live Vector Ink Mode]({{ '/assets/img/screenshots/en/annotation-ink.png' | relative_url }})

### D. Built-in Visual Git Sidebar + Right BYOK AI Studio
![MarkSketch Built-in Git and BYOK AI Studio]({{ '/assets/img/screenshots/en/git-ai-studio.png' | relative_url }})
