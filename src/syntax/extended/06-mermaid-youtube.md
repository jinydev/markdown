---
layout: docs
title: "2.6 Offline Mermaid & Unified ![]() Media Embeds"
section: Syntax Guide
version: MarkSketch v1.1.1
---

# 2.6 Offline 6-Type Mermaid Diagrams & Unified `![]()` Media Embeds (YouTube · MP4 · MP3)

Architecture diagrams, walkthrough clips, and audio notes belong right inside your documentation. MarkSketch bundles a **100% offline Pure Native Mermaid vector engine** (zero CDN or internet required) alongside **unified standard `![]()` media embeds** that play images, YouTube links, video (MP4), and audio (MP3) natively inline.

<section class="ms-doc-section" markdown="1">
## 1. Offline Pure Native Mermaid Vector Diagrams (6 Types)

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/feature_markdown2_mermaid.jpg' | relative_url }}" alt="1. Offline Pure Native Mermaid Vector Diagrams (6 Types)" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

Write standard ` ```mermaid ` fenced code blocks and MarkSketch's core engine renders razor-sharp vector SVG diagrams completely offline with zero external JavaScript downloads.

</div>

<article class="ms-doc-article" markdown="1">
### Six Supported Diagram Families

<div class="ms-doc-article-wide" markdown="1">

#### 1. Flowchart (`flowchart TD` / `flowchart LR`)

Visualize workflows, branching logic, and system pipelines cleanly with nodes and arrows:

````markdown
```mermaid
flowchart TD
    A[Write Markdown] --> B{Need to Present?}
    B -->|Yes| C[16:9 Slide Mode ⌥⌘P]
    B -->|No| D[Export PDF / HTML / Office]
    C --> E[Per-Slide MP4 Record & Merge]
```
````

#### 2. Sequence Diagram (`sequenceDiagram`)

Map request/response timelines across users, apps, APIs, and storage:

````markdown
```mermaid
sequenceDiagram
    participant User as Author
    participant App as MarkSketch
    participant Disk as Local Folder
    User->>App: Preview Direct Edit
    App->>Disk: Auto-save pure .md
    User->>App: Live Annotation (⌥⌘D)
    App->>Disk: Save non-destructive .mkink
```
````

#### 3. State Diagram (`stateDiagram-v2`)

Document lifecycles and state transitions cleanly:

````markdown
```mermaid
stateDiagram-v2
    [*] --> Draft
    Draft --> InReview
    InReview --> Published
    InReview --> Draft
    Published --> [*]
```
````

#### 4. Mindmap (`mindmap`)

Structure course curricula and brainstorm trees hierarchically:

````markdown
```mermaid
mindmap
  root((MarkSketch))
    Writing
      Preview Direct Edit
      Multi-Document Tabs
    Teaching
      Scroll-Synced Ink
      16:9 Slides
      MP4 Studio
    Visuals
      Offline Mermaid
      Unified Media Embeds
```
````

#### 5. Pie Chart (`pie`)

Show category proportions at a glance:

````markdown
```mermaid
pie title Course Material Breakdown
    "Core Concepts" : 45
    "Hands-On Labs" : 35
    "Q&A and Review" : 20
```
````

#### 6. Entity-Relationship Diagram (`erDiagram`)

Model database tables and schema relationships clearly:

````markdown
```mermaid
erDiagram
    WORKSPACE ||--o{ DOCUMENT : contains
    DOCUMENT ||--o| MKINK : annotates
    DOCUMENT ||--o{ SLIDE_CLIP : records
```
````

</div>
</article>

<article class="ms-doc-article" markdown="1">
### Inline Preview Editing & Offline Export Fidelity

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/strength_02_live_preview.jpg' | relative_url }}" alt="Inline Preview Editing & Offline Export Fidelity" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **Inline Edit Button**: Hover over any rendered Mermaid diagram in Preview and click **Edit** at the top right to tweak diagram code and re-render immediately.
- **Offline HTML & PDF Exports**: Standalone HTML (`⇧⌘E`), Document PDF (`⇧⌘P`), and 16:9 Slide PDF embed the exact crisp vector SVG with zero network dependency.

</div>
</div>
</article>
</section>

<section class="ms-doc-section" markdown="1">
## 2. Unified `![]()` Media Embeds — YouTube · Video (MP4) · Audio (MP3) (`v1.1.1`)

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/strength_04_charts_media.jpg' | relative_url }}" alt="2. Unified ![]() Media Embeds — YouTube · Video (MP4) · Audio (MP3) (v1.1.1)" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

Starting in **`v1.1.1`**, you no longer need special proprietary syntax—**the exact same standard Markdown `![]()` syntax embeds images, YouTube links, external/local video, and external/local audio** across **macOS, Windows, iOS/iPadOS, and Android**.

</div>

<article class="ms-doc-article" markdown="1">
### Four Media Types Through One Syntax

<div class="ms-doc-article-wide" markdown="1">

```markdown
<!-- 1. Standard Image -->
![Architecture Diagram](./img/architecture.png)

<!-- 2. YouTube Video (16:9 poster card → inline playback) -->
![](https://youtu.be/dQw4w9WgXcQ)
![System Architecture Walkthrough](https://www.youtube.com/watch?v=dQw4w9WgXcQ&t=90)

<!-- 3. Local or Remote Video (native HTML5 <video> player + local Byte-Range streaming) -->
![Lecture Demo Clip](./videos/demo.mp4)
![Recorded Session](https://example.com/lecture.webm)

<!-- 4. Local or Remote Audio (native HTML5 <audio> player + local Byte-Range streaming) -->
![Pronunciation Guide](./audio/pronunciation.mp3)
![Seminar Voice Recording](./audio/session01.m4a)
```

</div>
</article>

<article class="ms-doc-article" markdown="1">
### Supported Formats & Local Byte-Range Streaming

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/thumb_voice_dictation.jpg' | relative_url }}" alt="Supported Formats & Local Byte-Range Streaming" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **Video (`<video controls>`)**: `.mp4`, `.webm`, `.mov`, `.m4v`, `.ogv` (both remote `https://` URLs and local relative paths like `./videos/...`).
- **Audio (`<audio controls>`)**: `.mp3`, `.wav`, `.m4a`, `.ogg`, `.aac`, `.flac`, `.opus` (remote URLs and local relative paths like `./audio/...`).

</div>
</div>

<div class="ms-doc-article-wide" markdown="1">

- **Local Byte-Range Streaming**: Local video and audio assets stream via HTTP `206 Partial Content` Byte-Range responses, guaranteeing **instant playback start and smooth timeline scrubbing even on large local MP4 and MP3 files**.
- **Inline Playback in Preview & 16:9 Slides**: Play videos and audio clips straight inside your document or live on stage without switching apps or browsers.

</div>
</article>

<article class="ms-doc-article" markdown="1">
### Quick Insert Dialog (YouTube Toolbar Button / `Format → Insert YouTube Video...`)

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/feature_slide_recording.jpg' | relative_url }}" alt="Quick Insert Dialog (YouTube Toolbar Button / Format → Insert YouTube Video...)" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

1. Click the YouTube insert button on the formatting toolbar, open **Format → Insert YouTube Video...**, or trigger it from Command Palette (`⇧⌘K`).
2. If a YouTube URL is already on your clipboard, the input field **auto-fills immediately**.
3. Optionally enter a display title and start timestamp (`?t=90`, `1m30s`, etc.) to insert a clean 16:9 poster card.

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### Backward-Compatible Legacy Embed Forms

<div class="ms-doc-article-wide" markdown="1">

```markdown
@[youtube](https://youtu.be/dQw4w9WgXcQ)
@[youtube: System Architecture Walkthrough](https://www.youtube.com/watch?v=dQw4w9WgXcQ&t=90)
@youtube(https://youtu.be/dQw4w9WgXcQ)
```

```html
<iframe src="https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ" title="YouTube video"></iframe>
```

</div>
</article>

<article class="ms-doc-article" markdown="1">
### Privacy-Enhanced Playback & GitHub-Compatible Export

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/git/promo_git_github_sync.jpg' | relative_url }}" alt="Privacy-Enhanced Playback & GitHub-Compatible Export" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **Privacy-Enhanced Inline Playback**: Clicking a YouTube 16:9 poster card loads the video inside the privacy-enhanced `youtube-nocookie.com` embed domain right inside your document or 16:9 slide.
- **Automatic GitHub Export Conversion**: Exporting via **File → Export → GitHub-Compatible Standard Markdown (`.md`)** turns YouTube cards into clickable thumbnail links and converts video/audio embeds into clean compatible links automatically:

</div>
</div>

<div class="ms-doc-article-wide" markdown="1">

```markdown
[![System Architecture Walkthrough](https://img.youtube.com/vi/dQw4w9WgXcQ/hqdefault.jpg)](https://www.youtube.com/watch?v=dQw4w9WgXcQ&t=90)
```

[← Previous: 2.5 Highlights, Offline LaTeX→MathML & Frontmatter]({{ '/syntax/extended/05-highlight-math-yaml.html' | relative_url }}) | [Extended Overview]({{ '/syntax/extended/' | relative_url }}) | [Next: 2.7 Offline 8-Type Vector Charts & Collapsible Accordions →]({{ '/syntax/extended/07-charts-collapse.html' | relative_url }})

</div>
</article>
</section>
