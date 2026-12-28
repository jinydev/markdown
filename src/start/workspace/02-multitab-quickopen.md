---
layout: docs
title: "2.2 Multi-Tab, Recents & Quick Open"
section: User Manual
version: MarkSketch v1.1.1
---

# 2.2 Multi-Tab, Recent Files & Quick Open (`⌘P`)

Even when you are juggling 5 or 10 documents at once, you never need to hunt through nested folders repeatedly. Mastering MarkSketch's multi-document tabs, drag-and-drop reordering, Recent File History, and instant fuzzy Quick Open multiplies your navigation speed.

---

{% include manual_figure.html lang="en" key="quick_open" %}

## 1. Multi-Document Tab Bar (`⌘T` · `+` · Drag Reorder · `⌘/Ctrl+←/→`)

{% include manual_visual.html img="/assets/img/features/strength_01_local_tabs.jpg" caption="Keep multiple .md notes open side by side, reorder tabs via drag-and-drop, and switch effortlessly with ⌘/Ctrl+←/→ or ⌘P Quick Open." %}

### Reference & Edit Multiple Notes in Parallel
- Keep reference specs in your left tabs while authoring a lecture deck or technical guide on the right, switching instantly by click, shortcut, or swipe.
- **Independent Per-Tab State**: Every tab preserves its own **Undo history, scroll offset, cursor position, and `.mkink` annotation layer**—returning to any tab puts you right back on the exact line you left.

### Reading-Mode `+` Instant Writable Tab & Always-Visible Tab Bar (`v1.0.4`)
- **Start a New Note Even While Read-Only Locked**: Clicking or tapping the **`+`** button at the right end of the top tab bar opens a fresh **unlocked blank draft tab** with editor focus ready for immediate typing—even if the previous document was locked in Read-Only mode.
- **Always-Visible iPhone & iPad Tab Bar**: The top tab bar and its `+` button remain visible on iPhone and iPad even with just one open document or an empty state, so you can start a note without opening the sidebar.
- **Unsaved Draft Protection**: Opening a new tab never discards unsaved edits in existing tabs, and closing a tab (`⌘W` / `Ctrl+W`) always prompts before discarding unsaved changes.

### Drag-and-Drop Tab Reordering & Context Menu (`v1.0.4`)
- **iPad & iPhone**: Long-press any tab in the top tab bar and drag left or right to reorder open documents live.
- **Windows (WinUI 3)**: Drag and drop tabs across the tab strip (including the trailing drop zone), or **right-click** any tab for **Move Left**, **Move Right**, and **Close Other Tabs**. The tab strip auto-scrolls smoothly to keep the active tab visible.
- **Android**: Long-press and drag tabs or use the tab menu to rearrange open documents.

### Core Tab Shortcuts, Keyboard Scrolling & Mobile Gestures (`v1.0.4`)
- **Open New Blank Tab**: Top tab bar **`+`** button · `⌘T` (macOS · iPad keyboard) · `Ctrl+T` (Windows)
- **Close Active Tab**: `⌘W` (macOS · iPad) / `Ctrl+W` (Windows)
- **Instant Previous / Next Tab Switching (`v1.0.4`)**:
  - **macOS / iPad External Keyboard**: **`⌘ + ←`** (previous tab) / **`⌘ + →`** (next tab)
  - **Windows / Android Keyboard & DeX**: **`Ctrl + ←`** (previous tab) / **`Ctrl + →`** (next tab)
  - **iPhone · iPad · Android Touch**: **Two-finger horizontal swipe** (swipe left → next tab, swipe right → previous tab) in both Preview and Code modes—tuned so it never conflicts with pinch-to-zoom, vertical scrolling, or extended-margin horizontal scrolling.
- **Hardware Keyboard Document Scrolling (`v1.0.4`)**:
  - **Read-Only & Annotation Modes**: Use `↑` / `↓` / `←` / `→`, `PageUp` / `PageDown`, `Home` / `End`, and `Space` / `Shift+Space` across both Preview and Code views *(macOS Annotation preserves `Space+Drag` panning)*.
  - **While Editing (Preview · Code · Split)**: Use **`Ctrl + ↑` / `↓`** (Windows · Android) or **`⌘ + ↑` / `↓`** / **`⌥⌘ + ↑` / `↓`** (macOS · iPad external keyboard) to scroll smoothly without moving your typing cursor.
- **Smart Explorer Tab Focus**: Clicking an already-open `.md` file in the explorer jumps directly to its existing tab instead of opening a duplicate.

---

## 2. Recent File History (`⌃⌘4`) & Top Pinning

Never waste time wondering which workspace folder held the note you edited last night.

### Chronological vs. Workspace-Grouped Views
- Click the clock icon (`⌃⌘4`) on the left mini rail to view recently opened documents in reverse-chronological order.
- Toggle the header switch to group recent files either **chronologically** or **by workspace folder**.

### Pin Frequently Used Notes to the Top
- Click the **Pin** icon beside daily dashboards (`TODO.md`), active course outlines, or project index files to lock them permanently to the top of Recent History.
- History automatically tracks renamed or moved files so pinned links stay valid.

---

## 3. Ultra-Fast Fuzzy Quick Open (`⌘P`)

Borrowed from pro IDEs, Quick Open lets you open any file across all registered workspaces in 0.1 seconds without leaving the keyboard.

### Fuzzy Substring Matching
- Press `⌘P` and type any scattered fragments of a filename—for example, typing `04 slide` or `mp4 studio` matches `04-slides-mp4.md` immediately and ranks the best match at the top.
- Use `↑` / `↓` and press `Enter` to open the document in a tab.

### `#` Heading Jump & `>` Command Palette Switching
Prefix your `⌘P` query with a single character to switch modes on the fly:
- **`#` (Jump to Heading in Current Document)**: Type `#` followed by any heading keyword to scroll directly to that `H1`–`H6` section.
- **`>` (Switch to Command Palette)**: Type `>` to enter **Command Palette (`⇧⌘K`)** mode and trigger themes, 16:9 slide presentation, Mermaid insertion, exports, or any other command.

> **Pro Habit**: Reach for **`⌘P`** before expanding folder trees. After three days, navigating large Markdown libraries feels twice as fast.

---

[← Previous: 2.1 Local Folders & File Explorer]({{ '/start/workspace/01-workspace-explorer.html' | relative_url }}) | [Manual Home]({{ '/start/' | relative_url }}) | [Next: 2.3 Cloud Sync Strategy →]({{ '/start/workspace/03-cloud-sync.html' | relative_url }})
