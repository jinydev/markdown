---
layout: docs
title: "7.2 Commits, AI Messages, Snapshots & Branches"
section: User Manual
version: MarkSketch v1.1.1
---

# 7.2 Commits, AI Commit Messages, Snapshot Restore & Branches

{% include manual_figure.html lang="en" key="git_sidebar" %}

<section class="ms-doc-section" markdown="1">
## 1. Creating Commits & Generating AI Commit Messages

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/thumb_ai_chat_diff.jpg' | relative_url }}" alt="1. Creating Commits & Generating AI Commit Messages" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

1. Enter a concise summary of your edits in the commit message box at the top of the Git panel (**macOS · Windows · iPad · iPhone**).
2. **AI Commit Message Suggestions (macOS · iPad · iPhone · Premium)**: Click **Generate AI Message** to let AI analyze your staged (or working-tree) diff and draft a clear, accurate commit message automatically *(requires a configured BYOK API key or local Ollama model in Settings)*.
3. Click **Commit** *(or **Stage & Commit** on Windows)* to record the milestone snapshot.
4. **Automatic Commit Author Handling**: macOS and iPadOS apply your configured GitHub/Git author identity (falling back safely to `MarkSketch User`), while Windows respects your local `git config user.name` and `user.email`.

</div>
</section>

<section class="ms-doc-section" markdown="1">
## 2. Inspecting Historical Snapshots & One-Click Restore (macOS)

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/git/promo_git_snapshot_time.jpg' | relative_url }}" alt="2. Inspecting Historical Snapshots & One-Click Restore (macOS)" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

Open any past commit in the visual timeline to inspect historical Markdown text and restore a previous snapshot safely in one click.

Whenever a major rewrite makes you wish you had kept an earlier section or draft, step back in time safely like a built-in time machine *(iPad and iPhone also support browsing recent commit history)*:

1. Click any past commit in the **Recent Commit History** list at the bottom of the Git panel.
2. The **Snapshot Viewer sheet** displays every file touched in that commit along with its full historical Markdown source.
3. Click **Restore** to roll that document back to the selected revision—and even your pre-restore state stays protected on the Undo stack (`⌘Z`).

</div>
</section>

<section class="ms-doc-section" markdown="1">
## 3. Branch Management (Switch & Create Branches — macOS)

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/feat_showcase_git_studio.jpg' | relative_url }}" alt="3. Branch Management (Switch & Create Branches — macOS)" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

Experiment with a major revision, new semester edition, or draft chapter on an isolated branch without disturbing `main` *(Windows, iPad, and iPhone display the active branch badge)*:

- **Switch Branch**: Open the top branch dropdown in the Git panel and pick any local branch to switch cleanly.
- **Create New Branch**: Select **New Branch...**, enter a branch name (e.g., `draft/chapter2`), and MarkSketch creates and checks out the new branch from the current commit.
- If uncommitted edits could conflict with a branch switch, MarkSketch warns you clearly to protect your work.

---

[← Previous: 7.1 Built-in Git Init, Diff & Change Management]({{ '/start/git/01-init-diff-staging.html' | relative_url }}) | [Manual Home]({{ '/start/' | relative_url }}) | [Next: 7.3 Remote Sync (GitHub) & PAT Security →]({{ '/start/git/03-remote-pat-security.html' | relative_url }})

</div>
</section>
