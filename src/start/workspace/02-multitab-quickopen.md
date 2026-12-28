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

<section class="ms-doc-section" markdown="1">
## 1. Multi-Document Tab Bar (`⌘T` · `+` · Drag Reorder · `⌘/Ctrl+←/→`)

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/man_tab_reorder.jpg' | relative_url }}" alt="Drag tabs to reorder freely, click + on the right to open a fresh unlocked draft even from Read-Only mode, and switch tabs instantly with ⌘/Ctrl+←/→ or a two-finger swipe." loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

Drag tabs to reorder freely, click + on the right to open a fresh unlocked draft even from Read-Only mode, and switch tabs instantly with ⌘/Ctrl+←/→ or a two-finger swipe.

</div>

<article class="ms-doc-article" markdown="1">
### Reference & Edit Multiple Notes in Parallel

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/strength_01_local_tabs.jpg' | relative_url }}" alt="Each tab preserves its own Undo stack, scroll position, cursor, and .mkink ink layer independently." loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

Each tab preserves its own Undo stack, scroll position, cursor, and .mkink ink layer independently.

- Keep reference specs in your left tabs while authoring a lecture deck or technical guide on the right, switching instantly by click, shortcut, or swipe.
- **Independent Per-Tab State**: Every tab preserves its own **Undo history, scroll offset, cursor position, and `.mkink` annotation layer**—returning to any tab puts you right back on the exact line you left.

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### Reading-Mode `+` Instant Writable Tab & Always-Visible Tab Bar (`v1.0.4`)

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/thumb_tab_plus_unlock.jpg' | relative_url }}" alt="Even from Read-Only lock mode, one click on + opens a fresh unlocked draft tab ready for typing." loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

Even from Read-Only lock mode, one click on + opens a fresh unlocked draft tab ready for typing.

- **Start a New Note Even While Read-Only Locked**: Clicking or tapping the **`+`** button at the right end of the top tab bar opens a fresh **unlocked blank draft tab** with editor focus ready for immediate typing—even if the previous document was locked in Read-Only mode.
- **Always-Visible iPhone & iPad Tab Bar**: The top tab bar and its `+` button remain visible on iPhone and iPad even with just one open document or an empty state, so you can start a note without opening the sidebar.
- **Unsaved Draft Protection**: Opening a new tab never discards unsaved edits in existing tabs, and closing a tab (`⌘W` / `Ctrl+W`) always prompts before discarding unsaved changes.

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### Drag-and-Drop Tab Reordering & Context Menu (`v1.0.4`)

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/thumb_tab_context_menu.jpg' | relative_url }}" alt="Drag tabs to reorder freely or right-click to Move Left, Move Right, or Close Other Tabs." loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

Drag tabs to reorder freely or right-click to Move Left, Move Right, or Close Other Tabs.

- **iPad & iPhone**: Long-press any tab in the top tab bar and drag left or right to reorder open documents live.
- **Windows (WinUI 3)**: Drag and drop tabs across the tab strip (including the trailing drop zone), or **right-click** any tab for **Move Left**, **Move Right**, and **Close Other Tabs**. The tab strip auto-scrolls smoothly to keep the active tab visible.
- **Android**: Long-press and drag tabs or use the tab menu to rearrange open documents.

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### Open, Close & Switch Tabs with Shortcuts (`v1.0.4`)

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/thumb_tab_shortcuts.jpg' | relative_url }}" alt="Create, close, and hop across open tabs instantaneously without lifting your hands from the keyboard." loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

Create, close, and hop across open tabs instantaneously without lifting your hands from the keyboard.

- **Open New Blank Tab**: Top **`+`** button · `⌘T` (macOS · iPad keyboard) · `Ctrl+T` (Windows)
- **Close Active Tab**: `⌘W` (macOS · iPad) / `Ctrl+W` (Windows)
- **Previous / Next Tab**: **`⌘ + ← / →`** on macOS & iPad keyboards, **`Ctrl + ← / →`** on Windows, Android keyboards & DeX
- **Smart Explorer Focus**: Clicking an already-open `.md` file jumps to its existing tab instead of opening a duplicate.

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### Two-Finger Mobile Swipe Tab Switching (`v1.0.4`)

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/thumb_two_finger_swipe.jpg' | relative_url }}" alt="Glide effortlessly between open documents on iPhone, iPad, and Android with a two-finger horizontal swipe." loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

Glide effortlessly between open documents on iPhone, iPad, and Android with a two-finger horizontal swipe.

- **Natural Swipe Direction**: Swipe left with two fingers for the **next tab**, or swipe right for the **previous tab**.
- **Zero Gesture Conflicts**: Works in both Preview and Code modes without interfering with pinch-to-zoom, vertical scrolling, or extended-margin panning.

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### Hardware Keyboard Document Scrolling (`v1.0.4`)

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/thumb_kbd_scroll.jpg' | relative_url }}" alt="Scroll long documents smoothly via keyboard in read-only, annotation, and active editing modes alike." loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

Scroll long documents smoothly via keyboard in read-only, annotation, and active editing modes alike.

- **Read-Only & Annotation Modes**: Use `↑`/`↓`/`←`/`→`, `PageUp`/`PageDown`, `Home`/`End`, and `Space`/`Shift+Space` across Preview and Code views *(macOS Annotation preserves `Space+Drag` panning)*.
- **While Editing (Preview · Code · Split)**: Press **`Ctrl + ↑ / ↓`** (Windows · Android) or **`⌘ + ↑ / ↓`** · **`⌥⌘ + ↑ / ↓`** (macOS · iPad keyboard) to scroll without moving your typing cursor.

</div>
</div>
</article>

</section>

<section class="ms-doc-section" markdown="1">
## 2. Recent File History (`⌃⌘4`) & Top Pinning

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/man_recent_pin.jpg' | relative_url }}" alt="Switch between chronological timeline and folder-grouped views in Recent Files (⌃⌘4), and pin everyday documents permanently to the top." loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

Switch between chronological timeline and folder-grouped views in Recent Files (⌃⌘4), and pin everyday documents permanently to the top.

Never waste time wondering which workspace folder held the note you edited last night.

</div>

<article class="ms-doc-article" markdown="1">
### Chronological vs. Workspace-Grouped Views

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/thumb_recent_view_toggle.jpg' | relative_url }}" alt="Toggle effortlessly between a chronological clock timeline and folder-grouped document stacks." loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

Toggle effortlessly between a chronological clock timeline and folder-grouped document stacks.

- Click the clock icon (`⌃⌘4`) on the left mini rail to view recently opened documents in reverse-chronological order.
- Toggle the header switch to group recent files either **chronologically** or **by workspace folder**.

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### Pin Frequently Used Notes to the Top

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/man_recent_pin.jpg' | relative_url }}" alt="Click the pin icon beside everyday notes to keep them locked permanently at the top of Recents." loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

Click the pin icon beside everyday notes to keep them locked permanently at the top of Recents.

- Click the **Pin** icon beside daily dashboards (`TODO.md`), active course outlines, or project index files to lock them permanently to the top of Recent History.
- History automatically tracks renamed or moved files so pinned links stay valid.

</div>
</div>
</article>

</section>

<section class="ms-doc-section" markdown="1">
## 3. Ultra-Fast Fuzzy Quick Open (`⌘P`)

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/man_quickopen_modes.jpg' | relative_url }}" alt="Use a single ⌘P Quick Open spotlight for 3 instant modes: fuzzy file search, # heading jump inside long documents, and > Command Palette actions." loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

Use a single ⌘P Quick Open spotlight for 3 instant modes: fuzzy file search, # heading jump inside long documents, and > Command Palette actions.

Borrowed from pro IDEs, Quick Open lets you open any file across all registered workspaces in 0.1 seconds without leaving the keyboard.

</div>

<article class="ms-doc-article" markdown="1">
### Fuzzy Substring Matching

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/man_quickopen_modes.jpg' | relative_url }}" alt="Press ⌘P and type a few scattered characters to fuzzy-match any file across all workspaces." loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

Press ⌘P and type a few scattered characters to fuzzy-match any file across all workspaces.

- Press `⌘P` and type any scattered fragments of a filename—for example, typing `04 slide` or `mp4 studio` matches `04-slides-mp4.md` immediately and ranks the best match at the top.
- Use `↑` / `↓` and press `Enter` to open the document in a tab.

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### `#` Heading Jump & `>` Command Palette Switching

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/manual_shortcuts_hero.jpg' | relative_url }}" alt="Prefix # inside ⌘P to jump to any H1–H6 heading, or > to switch straight to Command Palette." loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

Prefix # inside ⌘P to jump to any H1–H6 heading, or > to switch straight to Command Palette.

Prefix your `⌘P` query with a single character to switch modes on the fly:
- **`#` (Jump to Heading in Current Document)**: Type `#` followed by any heading keyword to scroll directly to that `H1`–`H6` section.
- **`>` (Switch to Command Palette)**: Type `>` to enter **Command Palette (`⇧⌘K`)** mode and trigger themes, 16:9 slide presentation, Mermaid insertion, exports, or any other command.

> **Pro Habit**: Reach for **`⌘P`** before expanding folder trees. After three days, navigating large Markdown libraries feels twice as fast.

</div>
</div>
</article>

</section>

---

[← Previous: 2.1 Local Folders & File Explorer]({{ '/start/workspace/01-workspace-explorer.html' | relative_url }}) | [Manual Home]({{ '/start/' | relative_url }}) | [Next: 2.3 Cloud Sync Strategy →]({{ '/start/workspace/03-cloud-sync.html' | relative_url }})
