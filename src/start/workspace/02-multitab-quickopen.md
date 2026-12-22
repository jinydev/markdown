---
layout: docs
title: "2.2 Multi-Tab, Recents & Quick Open"
---

# 2.2 Multi-Tab, Recent Files & Quick Open

Move effortlessly across large documentation projects, lecture series, and research notes without touching the mouse.

---

{% include manual_figure.html lang="en" key="quick_open" %}

## 1. Multi-Document Tabs, Reading-Mode `+` Drafts & Drag Reordering (`v1.0.4`)

### One-Click `+` Instant Writable Tab from Reading Mode (`v1.0.4`)
- Tap **`+`** on the top tab bar — or press `⌘T` (macOS · iPad) / `Ctrl+T` (Windows) — even while the current document is locked in read-only mode.
- MarkSketch immediately opens a fresh **unlocked draft tab** ready for typing (focusing Preview or Code automatically) while preserving unsaved work in your existing tabs.
- **Always-Visible iPhone & iPad Tab Bar**: The top tab bar stays visible even with a single open document so you can start a new note in one tap without opening the sidebar.
- Press `⌘W` / `Ctrl+W` to close the current tab (unsaved edits are always protected with a confirmation prompt).

### Drag-and-Drop Tab Reordering & Context Menu (`v1.0.4`)
- **iPad & iPhone**: Long-press any tab in the top tab bar and drag left/right to reorder your tabs in real time.
- **Windows (WinUI 3)**: Drag and drop tabs directly across the tab strip (including the trailing drop zone), or **right-click** any tab to **Move Left**, **Move Right**, or **Close Other Tabs**. The tab strip auto-scrolls to keep the active tab in view.
- **Android**: Long-press and drag tabs or use the tab menu to rearrange open documents.

### Universal Hardware Keyboard Tab Switching & Scrolling (`v1.0.4`)
- **Switch Tabs Instantly**:
  - **macOS / iPad External Keyboard**: **`⌘ + ←`** (previous tab) / **`⌘ + →`** (next tab)
  - **Windows / Android Keyboard & DeX**: **`Ctrl + ←`** (previous tab) / **`Ctrl + →`** (next tab)
  - **iPhone · iPad · Android Touch**: **Two-finger swipe left/right** anywhere in Preview or Code mode to cycle through open tabs cleanly without conflicting with pinch-zoom or margin scrolling.
- **Smooth Keyboard Document Scrolling**:
  - **Read-Only & Annotation Modes**: Use `↑` / `↓` / `←` / `→`, `PageUp` / `PageDown`, `Home` / `End`, and `Space` / `Shift+Space` across Preview and Code views *(macOS Annotation preserves `Space+Drag` panning)*.
  - **While Editing (Preview · Code · Split)**: Use **`Ctrl + ↑` / `↓`** (Windows · Android) or **`⌘ + ↑` / `↓`** / **`⌥⌘ + ↑` / `↓`** (macOS · iPad external keyboard) to scroll smoothly without losing your cursor.

## 2. Quick Open (`⌘P` / `Ctrl+P`)
Type any fragment of a filename or folder path to fuzzy-search across your entire active workspace and jump straight to the document in milliseconds. Prefix with `#` to jump to headings inside the active document, or `>` to switch into the Command Palette.

## 3. Recent File History (`⌃⌘4`)
Open the Recent History sidebar view to see your most recently accessed Markdown files across all registered workspaces, complete with relative paths, timestamps, and top Pin support.

---

Next: [2.3 Cloud Sync Strategy →]({{ '/start/workspace/03-cloud-sync.html' | relative_url }})
