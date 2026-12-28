---
layout: docs
title: "3.1 Preview Edit, Code & 1:1 Split Sync"
section: User Manual
version: MarkSketch v1.1.1
---

# 3.1 Preview Direct Edit, Code Mode & 1:1 Split Sync

MarkSketch offers **three tailored editing modes** and **1:1 bidirectional scroll synchronization** so newcomers feel at home within a minute while seasoned developers retain character-level control over Markdown source.

---

{% include manual_figure.html lang="en" key="split_sync" %}

<section class="ms-doc-section" markdown="1">
## 1. Three Viewing & Editing Modes

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/feature_preview_split.jpg' | relative_url }}" alt="1. Three Viewing & Editing Modes" loading="lazy">
</figure>

<article class="ms-doc-article" markdown="1">
### 1. Preview Direct Edit (Default) — `⌥⌘1` / `Ctrl+Alt+1`

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/strength_02_live_preview.jpg' | relative_url }}" alt="1. Preview Direct Edit (Default) — ⌥⌘1 / Ctrl+Alt+1" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- Click directly inside paragraphs, headings, lists, checklists, and tables on the publication-grade rendered canvas to edit in place.
- Clicking a checklist box (`- [ ]`) in Preview toggles `[ ]` ↔ `[x]` directly in the underlying Markdown source.
- Live vector ink (`.mkink`) is drawn directly over the Preview canvas (or the right-hand Preview pane in Split Mode).

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### 2. Raw Code Mode — `⌥⌘2` / `Ctrl+Alt+2`

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/course_03_developer.jpg' | relative_url }}" alt="2. Raw Code Mode — ⌥⌘2 / Ctrl+Alt+2" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- Ideal for fine-grained control over standard Markdown and Markdown2 extended syntax (`:::columns`, `:::tip`, `{w=70% center}`, `$$math$$`).
- On mobile and tablets, Code Mode reveals a one-tap Markdown accessory keyboard bar for frequent tokens (`#`, `**`, `` ` ``, `- [ ]`, `>`).

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### 3. 1:1 Split Sync Mode (Code + Preview) — `⌥⌘3` / `Ctrl+Alt+3`

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/feature_preview_split.jpg' | relative_url }}" alt="3. 1:1 Split Sync Mode (Code + Preview) — ⌥⌘3 / Ctrl+Alt+3" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- Displays raw Markdown on the left and live rendered Preview on the right so you see layout changes in real time as you type.
- **Bidirectional Source-Line Scroll Sync (macOS)**: Scrolling either Code or Preview accurately tracks source line numbers and glides the opposite pane in sync.
- **Persistent Split Ratio**: Drag the center divider to your preferred proportion—MarkSketch remembers it across sessions.

</div>
</div>

<div class="ms-doc-article-wide" markdown="1">

> **Most-Used Shortcut**: Press **`⌘/` (macOS)** or **`Ctrl+/` (Windows)** to toggle instantly between Preview and Code.

</div>
</article>
</section>

<section class="ms-doc-section" markdown="1">
## 2. Unified Undo (`⌘Z`) & Redo (`⇧⌘Z`)

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/strength_02_live_preview.jpg' | relative_url }}" alt="2. Unified Undo (⌘Z) & Redo (⇧⌘Z)" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

- Edits made in Preview and Code share **one continuous Undo history** (up to 150 steps on macOS, 80 on iPad/iPhone, and 100 on Android), so switching views never fragments your undo stack.
- **Context-Aware Annotation Undo**: While Live Annotation Mode (`⌥⌘D`) is active, `⌘Z` undoes your **latest ink stroke** rather than document text; turning off Annotation Mode returns `⌘Z` to text editing automatically.

</div>
</section>

<section class="ms-doc-section" markdown="1">
## 3. Recommended Workflows by Task

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/manual_02_editing.jpg' | relative_url }}" alt="3. Recommended Workflows by Task" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

Draft effortlessly in Preview Direct Edit, polish visual syntax in 1:1 Split Sync (⌥⌘3), or edit raw source in Code Mode.

</div>

<article class="ms-doc-article" markdown="1">
### Drafting & Idea Capture

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/course_01_beginner.jpg' | relative_url }}" alt="Drafting & Idea Capture" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **Preview Mode (`⌥⌘1`) + Focus Mode (`⌥⌘F`)**: Write continuously without visual noise from raw syntax symbols.

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### Multi-Column Layouts, Mermaid Diagrams & Math

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/feature_markdown2_mermaid.jpg' | relative_url }}" alt="Multi-Column Layouts, Mermaid Diagrams & Math" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **1:1 Split Sync (`⌥⌘3`)**: Refine Mermaid syntax or `:::columns` layouts on the left while inspecting live rendering on the right with zero lag.

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### Lecturing, Presenting & Reading

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/course_02_educator.jpg' | relative_url }}" alt="Lecturing, Presenting & Reading" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **Preview Mode + Edit Lock**: Scroll safely without accidental edits, annotate live (`⌥⌘D`), or jump straight into 16:9 Slide Presentation (`⌥⌘P`).

</div>
</div>
</article>
</section>

<section class="ms-doc-section" markdown="1">
## 4. Free OS-Native Voice Dictation (`⌥⌘M` / `Ctrl+Alt+M` · `v1.0.4`)

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/thumb_voice_dictation.jpg' | relative_url }}" alt="4. Free OS-Native Voice Dictation (⌥⌘M / Ctrl+Alt+M · v1.0.4)" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

Draft Markdown hands-free using **your operating system's built-in speech recognition engine**—with zero external AI subscriptions or API keys required.

- **How to Launch**:
  - **Windows**: Click **Dictation** in the top toolbar, choose **Edit → Voice Dictation**, or press **`Ctrl+Alt+M`** *(even on PCs without a Windows speech language pack installed, click **`Win+H`** on the floating bar to invoke Windows System Voice Typing immediately)*.
  - **macOS**: Click the toolbar **Microphone** button, choose **Edit → Voice Dictation**, or press **`⌥⌘M`** *(prioritizes Apple on-device speech recognition)*.
  - **iPad & iPhone**: Tap the editor **Microphone** icon, `⋯` More menu, or Command Palette.
  - **Android**: Tap **Dictation** on the formatting bar, open the top More menu, or press **`Ctrl+Alt+M`** on a hardware keyboard.
- **Safe Cursor Insertion & Multi-Language Switching**:
  - Live speech previews in a floating caption bar at the bottom and inserts cleanly at your active Preview or Code cursor when finalized or stopped.
  - Switch recognition languages (`English`, `한국어`, `日本語`, and more) on the fly right inside the floating bar for uninterrupted long-form dictation.

</div>
</section>

<section class="ms-doc-section" markdown="1">
## 5. Markdown Document Link Navigation & Auto New Tab (`v1.0.4`)

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/thumb_rich_copy_paste.jpg' | relative_url }}" alt="5. Markdown Document Link Navigation & Auto New Tab (v1.0.4)" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

Click links between Markdown notes (`[Guide](./guide.md)`, `[Parent](../index.md)`, `[Section](./guide.md#install)`) to navigate local and cloud folders like a wiki.

- **Read-Only vs. Editing Behavior**:
  - **Read-Only Mode**: A single click or tap opens the target immediately *(toggle lock with `Ctrl+L` on Windows/Android or the lock button on macOS)*.
  - **Editing Mode**: Normal click/tap places your text cursor inside the link label for editing; hold **`Ctrl + Click`** (Windows/Android) or **`⌘ + Click`** (macOS/iPadOS) to follow the link.
- **Automatic New Tab & Duplicate-Tab Prevention**:
  - If the linked `.md` document is not yet open, it opens cleanly in a **new tab** without losing your current place.
  - If the document is already open in a tab, MarkSketch focuses that **existing tab** immediately rather than opening a duplicate (preserving any unsaved edits).

---

[← Previous: 2.4 Mobile Swipe & File Move]({{ '/start/workspace/04-mobile-swipe-move.html' | relative_url }}) | [Manual Home]({{ '/start/' | relative_url }}) | [Next: 3.2 Save, Auto-Save, Edit Lock & Reload →]({{ '/start/editing/02-save-lock-reload.html' | relative_url }})

</div>
</section>
