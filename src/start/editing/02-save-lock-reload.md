---
layout: docs
title: "3.2 Save, Auto-Save, Edit Lock & Reload"
---

# 3.2 Save, Auto-Save, Default Edit Lock & Reload

MarkSketch protects your documents both from accidental typing during lectures and from unexpected crashes.

---

{% include manual_figure.html lang="en" key="settings" %}

## Default Edit Lock Protection
By default, documents open in **Edit Lock** mode so scrolling, touching a tablet screen, or presenting on a projector never inserts stray characters. Tap the **Lock/Unlock** toolbar button (or press `⌘E`) whenever you are ready to edit. You can customize default lock behavior in Settings.

## Smart Auto-Save, Manual Save (`⌘S`) & Overwrite-Safe Auto-Numbering (`v1.1.1`)
Enable Auto-Save in Settings to flush changes cleanly after a short typing pause, or rely on explicit `⌘S` / `Ctrl+S` saves when you prefer manual checkpoints.

- **Automatic Numbering on Name Collision (`v1.1.1`)**: When creating or saving a new document (`⌘S`, inline titlebar rename, or Explorer New File), if a file with the same name already exists, MarkSketch **never overwrites the existing file** — it automatically saves with a sequential suffix (`notes 2.md`, `notes 3.md`, while preserving year titles such as `Report 2026.md` → `Report 2026 2.md`).
- **`.md`-Safe Inline Rename (`v1.1.1`)**: Clicking the titlebar filename hides `.md` while editing and automatically restores `.md` on commit.

## Safe Disk Reload
When an open document changes externally (e.g., via `git pull` or iCloud sync), MarkSketch displays a non-intrusive reload prompt so you can refresh from disk or keep your current buffer.

---

Next: [3.3 Focus Tools, Folding & 4 Themes →]({{ '/start/editing/03-focus-folding-themes.html' | relative_url }})
