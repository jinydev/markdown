---
layout: docs
title: "7.1 Built-in Git Init, Diff & Change Management"
section: User Manual
version: MarkSketch v1.1.1
---

# 7.1 Initialize Repository, Line Diff & Staging

{% include manual_figure.html lang="en" key="git_sidebar" %}

<section class="ms-doc-section" markdown="1">
## 1. Opening the Git Panel (`⌃⌘3` / `Ctrl+Shift+3`)

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/feat_showcase_git_studio.jpg' | relative_url }}" alt="1. Opening the Git Panel (⌃⌘3 / Ctrl+Shift+3)" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

- **macOS (`⌃⌘3`) & Windows (`Ctrl+Shift+3`)**: Click the **Branch icon** on the left mini rail to open the Built-in Git Source Control drawer.
- **iPad & iPhone**: Open the Built-in Git sheet directly from the Explorer/toolbar Git menu *(Android focuses on cloud SAF sync)*.
- When multiple workspaces are registered, the Git sidebar automatically tracks the active workspace's repository status and changed-file badge count in real time.

</div>
</section>

<section class="ms-doc-section" markdown="1">
## 2. Initializing a New Git Repository (`git init` — macOS · iPad · iPhone)

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/git/promo_git_hero.jpg' | relative_url }}" alt="2. Initializing a New Git Repository (git init — macOS · iPad · iPhone)" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

Selecting a workspace folder that is not yet a Git repository presents an **Initialize Git Repository** prompt *(Windows automatically detects existing Git repositories)*.
- **Click `Initialize Git Repository`**: Initializes a standard repository on default branch `main` and generates a clean `.gitignore` excluding OS clutter (`.DS_Store`, `._*`, `Thumbs.db`).
- **`.mkink` Annotation Tracking Option**:
  - **Unchecked (Exclude)**: Adds `*.mkink` to `.gitignore` so shared repositories track only clean `.md` prose.
  - **Checked (Track)**: Tracks companion `.mkink` lecture ink sidecars right alongside your Markdown history.

</div>
</section>

<section class="ms-doc-section" markdown="1">
## 3. Status Badges & Inline Diff Viewer

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/thumb_git_diff_pat.jpg' | relative_url }}" alt="3. Status Badges & Inline Diff Viewer" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

Track M, A, U, and D file badges, inspect color-coded inline diffs, and stage or discard changes visually without opening a terminal.

- **Color-Coded Status Badges**: Both the File Explorer and Git panel display live status badges for every changed file:
  - **`M` (Modified)**: Tracked file modified on disk.
  - **`A` (Added)**: New file staged for commit.
  - **`U` (Untracked)**: Brand-new file not yet tracked by Git.
  - **`D` (Deleted)**: Previously tracked file removed from the workspace.
- **Inline Diff Viewer (macOS · iPad · iPhone)**: Click any changed file to inspect line-by-line additions (**`+` green**) and deletions (**`-` red**) cleanly inside MarkSketch.

</div>
</section>

<section class="ms-doc-section" markdown="1">
## 4. Staging, Unstaging & Discarding Changes

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/strength_05_git_export.jpg' | relative_url }}" alt="4. Staging, Unstaging & Discarding Changes" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

- **Stage (`+`)**: macOS, iPad, and iPhone support individual file staging and Stage All; Windows provides one-click **Stage & Commit** for streamlined snapshots.
- **Unstage (`-`)**: Move staged files back to the working-tree Changes list before committing.
- **Discard Changes (macOS)**: Revert a modified file back to its last committed state *(untracked new files move safely to Trash after confirmation)*.

---

[← Previous: 6.5 Read-Only PDF Viewer, .pdf.mkink Ink & PDF Presentation]({{ '/start/annotation/05-pdf-viewer-ink.html' | relative_url }}) | [Manual Home]({{ '/start/' | relative_url }}) | [Next: 7.2 Commits, Snapshots & Branches →]({{ '/start/git/02-commits-snapshots-branches.html' | relative_url }})

</div>
</section>
