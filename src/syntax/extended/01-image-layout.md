---
layout: docs
title: "2.1 Image Sizing, Alignment, Aspect Ratio & Captions"
section: Syntax Guide
version: MarkSketch v1.1.1
---

# 2.1 Image Sizing, Alignment, Aspect Ratio & Captions (`![alt](url){...}`)

Standard Markdown `![alt](url)` cannot specify width, horizontal alignment, or captions. MarkSketch appends a concise **`{...}` attribute block** right after standard image syntax—and adds **interactive drag-resize handles and a floating toolbar in Preview**.

---

> **Cross-Platform Core Attributes**: `w=<N%|Npx>`, `center`, `right`, `shadow`, and `caption="..."` render consistently across **macOS, Windows, iPad/iPhone, and Android**. Advanced `ratio=`, `fit=`, `float=`, Obsidian `|WxH` compatibility, and interactive Preview drag-resize (Section 3) are powered by the **macOS / Apple MarkSketch Engine** *(rounded corners: `round`/`radius=` on macOS/iPadOS/Android, `rounded` on Windows)*.

## 1. Complete Attribute Reference

### Sizing & Alignment (All 4 Platforms)
- **`width=<value>` / `w=<value>`**: Set image width (`w=60%`, `w=480`, `w=480px`). Omitting height preserves the natural aspect ratio automatically.
- **`align=<dir>` / `left`, `center`, `right`**: Horizontal alignment for block images (default `left`).
- **`caption="..."`**: Renders a semantic `<figcaption>` beneath the image (e.g., `caption="Figure 1. System Architecture"`).

### Visual Styling
- **`shadow`**: Adds a subtle drop shadow (all platforms).
- **`border`**: Adds a crisp 1px border—ideal for light screenshots on white backgrounds (macOS · iPad/iPhone · Android).
- **`radius=<px>` / `round` / `rounded`**: Applies rounded corners (`round`/`radius=` on macOS/iPadOS/Android, `rounded` on Windows).

### Aspect Ratio & Float Layout (macOS · iPad/iPhone MarkSketch Engine)
- **`height=<value>` / `h=<value>`**: Explicit height (`h=300`, `h=300px`, `h=50vh`).
- **`ratio=<ratio>` / `aspect=<ratio>`**: Enforces CSS `aspect-ratio` (`16:9`, `4:3`, `1:1`, `3:2`, `21:9`, `auto`, `free`).
- **`fit=<mode>`**: Object-fit behavior when an aspect ratio is set (`contain` default, `cover`, `fill`).
- **`float=<side>`**: Wraps surrounding body text beside the image (`float=left`, `float=right`).

---

## 2. Practical Examples

```markdown
<!-- 1. 60% width + centered + subtle drop shadow -->
![Architecture](./img/arch.png){w=60% center shadow}

<!-- 2. 16:9 cropped cover + rounded corners + border + caption -->
![Lecture Cover](./img/cover.jpg){w=80% center ratio=16:9 fit=cover border radius=12 caption="Figure 1. MarkSketch Workspace"}

<!-- 3. Two images side by side on a single line (great for before/after) -->
![Before](./img/before.png){w=48% border} ![After](./img/after.png){w=48% border}

<!-- 4. Small inline icon inside a sentence -->
Click the Save icon ![Save](./img/save.png){h=18} to commit changes.

<!-- 5. Obsidian pipe-size syntax (read-compatible) -->
![Screenshot|480x320](./img/shot.png)
```

---

## 3. Interactive Mouse Editing in Preview (macOS WYSIWYG)

You never need to memorize attribute keys. **Images added via clipboard paste, file insertion, or drag-and-drop are automatically wrapped as `figure` blocks** ready for one-click visual adjustment:

- **Bottom-Right Drag-Resize Handle**: Drag to scale smoothly in real time *(hold `Shift` while dragging for free aspect ratio)*.
- **Boundary-Aware Floating Mini Toolbar**: Positions cleanly with a consistent 10px top clearance while avoiding the left sidebar (`--mq-left-inset`) and right scrollbar:
  - **Alignment**: `[Left]` `[Center]` `[Right]`
  - **Width Presets**: `[25%]` `[50%]` `[75%]` `[100%]` `[Original]`
  - **Aspect & Fit**: `[Auto]` `[16:9]` `[4:3]` `[1:1]` + `[Contain / Cover]`
  - **Styling**: `[Border]` `[Shadow]` `[Round]` `[Caption]`
- **Automatic Cleanup**: Resetting every attribute back to defaults removes the `{...}` suffix automatically, leaving clean standard Markdown.
- **Unified Undo**: Resizes and attribute tweaks undo/redo seamlessly with `⌘Z` / `⇧⌘Z`.

---

## 4. Safety & Compatibility Rules

- **No Brace Collisions**: Ordinary prose braces such as `![Chart](./a.png) {this is plain text}` are ignored by the attribute parser and preserved verbatim.
- **CSS Injection Blocking**: Every length, aspect ratio, and alignment token is validated strictly against whitelisted patterns and enums.
- **GitHub-Compatible Conversion**: Exporting via **File → Export → GitHub-Compatible Standard Markdown (`.md`)** automatically converts figures into standard `<p align="center"><img ...></p>` HTML.

---

[← Extended Overview]({{ '/syntax/extended/' | relative_url }}) | [Syntax Home]({{ '/syntax/' | relative_url }}) | [Next: 2.2 Multi-Column Layouts (`:::columns`) →]({{ '/syntax/extended/02-columns.html' | relative_url }})
