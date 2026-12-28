---
layout: docs
title: "6.4 16:9 Slide Presentation & MP4 Recording Studio"
section: User Manual
version: MarkSketch v1.1.1
---

# 6.4 One-Click 16:9 Slide Presentation (`⌥⌘P`) & MP4 Recording Studio (`R` / `M`)

In MarkSketch (**macOS · Windows · iPad · iPhone**), you never need to rebuild your Markdown notes in PowerPoint or launch an external screen recorder. Press **`⌥⌘P` once to launch a 16:9 widescreen presentation starting on the exact slide you are reading**, annotate live on stage, and complete **per-slide MP4 lecture recording, partial re-recording, and single-MP4 auto-merging** all inside one studio.

<div class="my-4 py-2">
  <svg viewBox="0 0 880 190" width="100%" role="img" aria-label="MarkSketch Slide Presentation and Lecture Video Studio Workflow: 16:9 Slide Launch, Live Ink, Per-Slide MP4 Recording and Re-Record, Single MP4 Auto-Merge" xmlns="http://www.w3.org/2000/svg" style="display:block;height:auto;">
    <defs>
      <marker id="slideArr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#2563eb"/>
      </marker>
    </defs>

    <rect x="12" y="24" width="194" height="140" rx="14" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>
    <text x="28" y="50" font-size="11" font-weight="700" fill="#2563eb">STEP 1 · ⌥⌘P</text>
    <text x="28" y="74" font-size="13.5" font-weight="800" fill="#0f172a">One-Click Slide Launch</text>
    <text x="28" y="98" font-size="11.2" fill="#475569">• Starts at active paragraph</text>
    <text x="28" y="118" font-size="11.2" fill="#475569">• Auto / --- / #·## splitting</text>
    <text x="28" y="138" font-size="11.2" fill="#475569">• 16:9 widescreen stage</text>

    <line x1="208" y1="94" x2="232" y2="94" stroke="#2563eb" stroke-width="2" marker-end="url(#slideArr)"/>

    <rect x="236" y="24" width="202" height="140" rx="14" fill="#0f172a"/>
    <text x="252" y="50" font-size="11" font-weight="700" fill="#fbbf24">STEP 2 · LIVE INK</text>
    <text x="252" y="74" font-size="13.5" font-weight="800" fill="#ffffff">Live Ink &amp; Presenting</text>
    <text x="252" y="98" font-size="11.2" fill="#cbd5e1">• IME-safe physical hotkeys</text>
    <text x="252" y="118" font-size="11.2" fill="#cbd5e1">• Laser · Pen · Highlighter · Arrow</text>
    <text x="252" y="138" font-size="11.2" fill="#93c5fd">• Pinch zoom · Scroll lock (S)</text>

    <line x1="440" y1="94" x2="464" y2="94" stroke="#2563eb" stroke-width="2" marker-end="url(#slideArr)"/>

    <rect x="468" y="24" width="194" height="140" rx="14" fill="#fffbeb" stroke="#fcd34d" stroke-width="1.5"/>
    <text x="484" y="50" font-size="11" font-weight="700" fill="#b45309">STEP 3 · R / M</text>
    <text x="484" y="74" font-size="13.5" font-weight="800" fill="#78350f">Per-Slide MP4 Recording</text>
    <text x="484" y="98" font-size="11.2" fill="#78350f">• 1080p Full HD native capture</text>
    <text x="484" y="118" font-size="11.2" fill="#78350f">• Clean stage (HUD excluded)</text>
    <text x="484" y="138" font-size="11.2" fill="#78350f">• Re-record only 1 slip slide</text>

    <line x1="664" y1="94" x2="688" y2="94" stroke="#2563eb" stroke-width="2" marker-end="url(#slideArr)"/>

    <rect x="692" y="24" width="176" height="140" rx="14" fill="#eff6ff" stroke="#93c5fd" stroke-width="1.5"/>
    <text x="708" y="50" font-size="11" font-weight="700" fill="#1d4ed8">STEP 4 · MERGE</text>
    <text x="708" y="74" font-size="13.5" font-weight="800" fill="#0f172a">Single MP4 &amp; Exports</text>
    <text x="708" y="98" font-size="11.2" fill="#475569">• videos/deck.mp4</text>
    <text x="708" y="118" font-size="11.2" fill="#475569">• 16:9 Slide PDF &amp; PPTX</text>
    <text x="708" y="138" font-size="11.2" fill="#475569">• 2x PNG capture (⌘S)</text>
  </svg>
</div>

---

{% include manual_figure.html lang="en" key="slides" %}

<section class="ms-doc-section" markdown="1">
## 1. One-Click 16:9 Slide Launch (`⌥⌘P`)

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/feat_showcase_slides_studio.jpg' | relative_url }}" alt="1. One-Click 16:9 Slide Launch (⌥⌘P)" loading="lazy">
</figure>

<article class="ms-doc-article" markdown="1">
### Starts at Your Active Paragraph & 3 Slide-Splitting Modes

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/feat_showcase_slides_studio.jpg' | relative_url }}" alt="Starts at Your Active Paragraph & 3 Slide-Splitting Modes" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- Launch from the top toolbar **Present** button, **View → Slide Presentation Mode (`⌥⌘P` / `Ctrl+Alt+P`)**, or Command Palette (`⇧⌘K`)—MarkSketch immediately opens on **the slide containing the paragraph currently centered in your editor**.

</div>
</div>

<div class="ms-doc-article-wide" markdown="1">

- Choose how slides divide from the top split selector:
  - **Auto (Default)**: Splits on `---` dividers if present; otherwise splits automatically on `#` / `##` headings.
  - **`---` Horizontal Rules**: Starts a new slide at every explicit `---` divider.
  - **`# · ##` Headings**: Splits lecture decks cleanly by major chapter and section headings.

</div>
</article>

<article class="ms-doc-article" markdown="1">
### Dedicated Arrow Controls & Natural Trackpad / Stylus Gestures

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/thumb_kbd_scroll.jpg' | relative_url }}" alt="Dedicated Arrow Controls & Natural Trackpad / Stylus Gestures" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **Slide Navigation**: `←` / `→`, `Space` / `⇧Space`, `PageDown` / `PageUp`, `Home` / `End` *(left/right swipe on iPad & iPhone)*.
- **Scrolling Tall Slides**: `↑` / `↓` scrolls inside a long slide (`⇧↑` / `⇧↓` 3x speed, `⌥↑` / `⌥↓` jump to top/bottom); two-finger trackpad scroll, pinch zoom, and smart zoom stay active across every tool.

</div>
</div>

<div class="ms-doc-article-wide" markdown="1">

- **iPad Apple Pencil & Galaxy Tab S-Pen Dedicated Ink (`v1.0.4`)**: Toggle **Pencil Only / Finger + Pencil** in the iPad presentation HUD (`⋯` menu) or **S-Pen Only / Finger + Pen** on Galaxy Tab to split stylus and finger roles cleanly. In stylus-only mode, Apple Pencil / S-Pen sketches directly even while the pointer tool is active (with smart palm rejection, S-Pen side-button instant eraser, and hover cursor), while fingers scroll slides, swipe pages, zoom, and play embedded YouTube videos.
- **Scroll Lock (`S`)**: Press `S` to freeze slide scrolling while drawing detailed notes with the pen or highlighter.

</div>
</article>
</section>

<section class="ms-doc-section" markdown="1">
## 2. IME-Safe Physical Hotkeys & Live Stage Annotation Tools

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/thumb_ink_8tools.jpg' | relative_url }}" alt="2. IME-Safe Physical Hotkeys & Live Stage Annotation Tools" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

Every stage shortcut responds by physical key position—even when your keyboard is switched to Korean, Japanese, or Chinese IME—and hovering over any bottom HUD tool shows instant zero-delay shortcut tooltips.

</div>

<article class="ms-doc-article" markdown="1">
### Stage Tool Switching

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/thumb_ink_8tools.jpg' | relative_url }}" alt="Stage Tool Switching" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **`V`**: Standard Pointer (text selection, YouTube playback, scrolling)
- **`L`**: Laser Pointer (vivid red fading trail)
- **`P`**: Freehand Pen (per-slide vector ink)

</div>
</div>

<div class="ms-doc-article-wide" markdown="1">

- **`H`**: Translucent Highlighter
- **`A`**: Arrow (callout pointer)
- **`E`**: Stroke-level Eraser

</div>
</article>

<article class="ms-doc-article" markdown="1">
### Colors, Stroke Width, Undo & Clearing

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/annotation/promo_8tools_palm_rejection.jpg' | relative_url }}" alt="Colors, Stroke Width, Undo & Clearing" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **Instant Color Pick (`1` – `6`) / Cycle (`X` · `⇧X`)**: Pressing a number key or `X` switches ink color and—if you were on Pointer or Eraser—automatically activates the Pen so you can draw immediately.
- **Stroke Width (`[` / `]`)**: Adjust live from `2pt` to `12pt`.
- **Undo & Clear**: `⌫` / `Z` / `⌘Z` undo, `⇧Z` / `⇧⌘Z` redo, `C` / `⇧⌫` clear current slide ink, `⇧C` / `⌘⌫` clear ink across all slides.

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### Presenter Utilities & Smart Cascading `ESC`

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/manual_shortcuts_hero.jpg' | relative_url }}" alt="Presenter Utilities & Smart Cascading ESC" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **`G`**: Full Slide Overview Grid (jump to any slide in one click).
- **`N` & `T`**: Speaker Notes panel (`<!-- notes: ... -->` comments) and live elapsed Timer.
- **`B`**: Screen Blackout to refocus audience attention.

</div>
</div>

<div class="ms-doc-article-wide" markdown="1">

- **`K` (Stage Chalkboard Mode · `v1.0.4`)**: Open a multi-page **Chalkboard / Whiteboard / Grid** board (`◀ 1/N ▶`, `+ Page`, `←`/`→`, or swipe) right inside the 16:9 stage whenever you need extra room for derivations. Because the chalkboard renders inside the 16:9 stage, **MP4 video recording (`R`) and 2x PNG capture (`⌘S`) record your entire chalkboard walkthrough seamlessly**; press `K` or `ESC` to return cleanly to your slide and its existing ink.
- **`F`**: Toggle Full Screen.
- **`?`**: Open the Presenter Shortcut Cheat Sheet overlay.
- **Smart Cascading `ESC`**: Closes open overlays (notes, grid, cheat sheet) first, returns active drawing tools to Pointer next, and exits Presentation Mode only once all overlays are cleared.

</div>
</article>
</section>

<section class="ms-doc-section" markdown="1">
## 3. 2x PNG Capture, 16:9 Slide PDF & Offline PowerPoint (`.pptx`)

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/annotation/promo_annotation_pdf_pptx.jpg' | relative_url }}" alt="3. 2x PNG Capture, 16:9 Slide PDF & Offline PowerPoint (.pptx)" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

Click PPTX right inside the 16:9 presentation HUD to generate an editable offline PowerPoint (.pptx) deck with tables, charts, and speaker notes preserved.

</div>

<article class="ms-doc-article" markdown="1">
### High-Resolution Slide Capture (`⌘S`)

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/strength_03_ink_slides.jpg' | relative_url }}" alt="High-Resolution Slide Capture (⌘S)" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- Press `⌘S` during a presentation to save the current slide—including your live vector ink—as a crisp **2x PNG image**.

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### One-Click PowerPoint 16:9 Slides Export (`PPTX` Button · `v1.1.1`)

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/annotation/promo_annotation_pdf_pptx.jpg' | relative_url }}" alt="One-Click PowerPoint 16:9 Slides Export (PPTX Button · v1.1.1)" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- Click the **`PPTX`** button in the presentation HUD (or choose **File → Export → PowerPoint 16:9 Slides (`.pptx`)** / Command Palette) to generate a 100% offline OpenXML `.pptx` file with zero external tools.
- Preserves tables, 8-color `>` blockquotes, offline charts, `:::collapse` sections, embedded local images, and speaker notes (`<!-- notes: ... -->`) as native editable slides in PowerPoint, Keynote, and Google Slides.

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### 16:9 Multi-Page Slide PDF Export (Pro and Above · 30-Day Trial)

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/thumb_pptx_docx_export.jpg' | relative_url }}" alt="16:9 Multi-Page Slide PDF Export (Pro and Above · 30-Day Trial)" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- Export directly from the presentation HUD or **File → Export → 16:9 Slide PDF** to produce a widescreen multi-page presentation handout PDF.

</div>
</div>
</article>
</section>

<section class="ms-doc-section" markdown="1">
## 4. Per-Slide MP4 Lecture Recording, Partial Re-Record & Auto-Merge Studio (`R` / `M` · Premium)

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/annotation/promo_rerecord_merge_workflow.jpg' | relative_url }}" alt="4. Per-Slide MP4 Lecture Recording, Partial Re-Record & Auto-Merge Studio (R / M · Premium)" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

Record individual MP4 clips per slide (R), re-record only the single slide where you misspoke, and auto-merge everything into one 1080p Full-HD lecture video (M).

Never restart a 30-minute recording because of one stumble on slide 14. MarkSketch records **independently per slide**, lets you re-record any single slide in seconds, and **auto-merges every clip into one polished MP4 video**.

</div>

<article class="ms-doc-article" markdown="1">
### Clean 16:9 Native Capture

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/feature_slide_recording.jpg' | relative_url }}" alt="Clean 16:9 Native Capture" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- Press **`R`** (or click the HUD Record button) to start recording immediately.
- **Captures strictly the pure 16:9 stage with HUD controls and toast banners excluded**, recording live ink, laser trails, slide scrolling, pinch zoom, and voice narration directly to H.264 / AAC `.mp4`.
- **Auto-Save on Slide Advance**: Advancing to the next slide automatically finalizes and saves the current slide's clip.

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### Audio, Resolution & Microphone Controls

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/thumb_voice_dictation.jpg' | relative_url }}" alt="Audio, Resolution & Microphone Controls" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **3 Audio Modes**: Microphone only / Microphone + Slide Audio (e.g., embedded YouTube audio) / Silent capture.
- **Microphone Picker**: Switch among built-in mic, USB condenser mics, or AirPods straight inside the Studio.
- **Resolution**: `1080p Full HD` or `720p HD`.

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### Recording Studio (`M`) — Review, Re-Record & Single-MP4 Auto-Merge

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/annotation/promo_rerecord_merge_workflow.jpg' | relative_url }}" alt="Recording Studio (M) — Review, Re-Record & Single-MP4 Auto-Merge" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- Press **`M`** to open the Recording Studio and view every slide's recording status and duration at a glance.
- **Inline Playback & Selective Re-Record**: Preview any slide clip right inside the studio, re-record just the slides you want to polish, or export/delete individual clips.
- **Auto-Merge to Single MP4**: Stitches all recorded slide clips with frame-accurate audio/video sync into one finished lecture video.

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### Automatic `videos/` Folder & Cross-Session Persistence

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/man_explorer_drag.jpg' | relative_url }}" alt="Automatic videos/ Folder & Cross-Session Persistence" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

All per-slide clips and merged videos organize automatically inside a `videos/` subfolder next to your `.md` file—and reopen cleanly across sessions so you can record half a course today and finish tomorrow:

</div>
</div>

<div class="ms-doc-article-wide" markdown="1">

```text
My_Lecture_Folder/
├── week01-architecture.md
├── week01-architecture.mkink
└── videos/
    ├── week01-architecture/
    │   ├── slide_001.mp4
    │   ├── slide_002.mp4
    │   └── slide_003.mp4
    └── week01-architecture.mp4   ← Single auto-merged final lecture video
```

> On first recording, your OS prompts once for **Screen Recording (macOS)** and **Microphone** permissions. After granting access, every future recording starts instantly.

[← Previous: 6.3 Lectures & Annotated PDF Export]({{ '/start/annotation/03-lecture-pdf.html' | relative_url }}) | [Manual Home]({{ '/start/' | relative_url }}) | [Next: 6.5 Read-Only PDF Viewer, .pdf.mkink Ink & PDF Presentation →]({{ '/start/annotation/05-pdf-viewer-ink.html' | relative_url }})

</div>
</article>
</section>
