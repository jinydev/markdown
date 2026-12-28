---
layout: docs
title: "2.4 Modular Document Split & Inline Merge"
section: Syntax Guide
version: MarkSketch v1.1.1
---

# 2.4 Modular Document Split & Inline Merge (`![Title](./file.md)`)

Manage long courses, technical books, and specifications as clean modular `.md` chapter files—while **viewing, navigating, and exporting them inline as one seamless master document**.

> **Platform Support Status**:
> - **macOS**: Full support (inline rendering, Extract Selection to File `⌥⌘E`, Auto-Split by `##`, inline card controls, and Merged Single `.md` Export `⇧⌘M`).
> - **iPad & iPhone**: Inline include rendering, unified Outline Tree, and circular-reference guards via the shared Apple MarkSketch Engine.
> - **Windows**: Inline `![Title](./sub.md)` rendering plus flattening in Standalone HTML, Word `.docx`, and GitHub-Compatible exports.
> - **Android**: Planned for a future update.

---

## 1. Basic Syntax

Place a standalone line matching image embed syntax (`![...]`) pointing to a `.md`, `.markdown`, or `.mkd` file. MarkSketch expands that file's contents **inline right at that position**:

```markdown
# Complete MarkSketch Course Handbook

![Chapter 1. Getting Started](./chapters/01_intro.md)

![Chapter 2. Core Syntax](./chapters/02_syntax.md)

![Chapter 3. Practical Project](./chapters/03_project.md)
```

- Never conflicts with standard images (`![Diagram](./img/a.png)`): document inclusion triggers strictly when the path ends with `.md`, `.markdown`, or `.mkd`.

---

## 2. Splitting & Merging Workflow

### 1. Extract Selection into a Separate File (`⌥⌘E`)
1. Highlight the lines or section you want to extract in Code or Preview mode.
2. Right-click → **Extract Selection to Separate Markdown File & Include...** *(or press **`⌥⌘E`**)*.
3. MarkSketch writes the new `.md` file at your chosen path and replaces the selection with a clean `![Title](./new-file.md)` reference line automatically.

### 2. Insert an Existing Sub-Document Inline
- Pick an existing `.md` file from the formatting toolbar's **Document Split / Merge** menu, or
- Right-click any `.md` file in the left File Explorer and choose **Include as Link in Active Document** to insert a relative include immediately.

### 3. Auto-Split by `##` Headings
- Choose **Format → Document Split & Merge → Auto-Split into Files by `##` Headings...** to generate numbered child files (`01_section.md`, `02_section.md`, ...) for every `##` section and automatically replace the master document body with inline includes.

### 4. Inline Preview Card Controls
Each expanded sub-document displays a compact control bar at the top in Preview:
- **Collapse / Expand**: Temporarily fold a lengthy included chapter out of the way.
- **Open**: Jump straight into editing the child `.md` file in its own tab.
- **Merge Into Body**: Flatten that single include back into the master document in place.
- **Create New File**: If you typed a path that does not exist yet on disk, click once to create the file automatically.

### 5. Flatten All Includes or Export Merged Single `.md`
- Flatten into the current source file permanently: **Format → Document Split & Merge → Merge All Sub-Documents Into Body**.
- Keep your modular source files intact while generating one flat copy for sharing: **File → Export → Merged Single Markdown (`⇧⌘M`)** *(see [5.1 7 Offline Export Formats]({{ '/start/export/01-export-formats.html' | relative_url }}))*.

---

## 3. Built-In Safety Guards
- **Circular Include Protection**: Automatically detects and safely halts cycles such as `A.md → B.md → A.md`.
- **Maximum Nesting Depth**: Caps recursion at 5 nested levels to prevent infinite loops.
- **Child YAML Frontmatter Hiding**: Strips duplicate `--- ... ---` frontmatter headers from included child files so prose flows uninterrupted.
- **Relative Child Image Path Resolution**: Images referenced as `./img/...` inside subfolder chapters resolve accurately inside the parent master document.
- **Unified Outline Tree**: Headings (`#`–`######`) inside included child documents automatically integrate into the master Outline Tree (`⌃⌘2`).

---

[← Previous: 2.3 Callout Boxes]({{ '/syntax/extended/03-callouts.html' | relative_url }}) | [Extended Overview]({{ '/syntax/extended/' | relative_url }}) | [Next: 2.5 Highlights, Offline LaTeX→MathML & Frontmatter →]({{ '/syntax/extended/05-highlight-math-yaml.html' | relative_url }})
