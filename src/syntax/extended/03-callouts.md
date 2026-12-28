---
layout: docs
title: "2.3 Callout Boxes (:::callout)"
section: Syntax Guide
version: MarkSketch v1.1.1
---

# 2.3 Callout Boxes (`:::callout{...}`) *(Legacy Compatibility — Prefer Multi-Color `> [!color]` in `v1.1.1+`)*

> **Change Notice (`v1.1.1`)**: Because `:::callout` is non-standard Markdown and overlaps with blockquotes, its formatting toolbar and menu insertion items were removed in `v1.1.1`. For new documents, use standard GitHub/Obsidian-friendly **[1.2 Multi-Color `>` Blockquotes (`> [!primary]` – `> [!note]`)]({{ '/syntax/standard/02-lists-quotes.html' | relative_url }})**. Existing documents using `:::callout` continue to render cleanly for full backward compatibility.

Use semantic color-coded callout containers to spotlight lecture tips, important reminders, warnings, and critical notices.

<section class="ms-doc-section" markdown="1">
## 1. Basic Syntax, Shorthand Forms & 5 Callout Types

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/thumb_syntax_lists_quotes.jpg' | relative_url }}" alt="1. Basic Syntax, Shorthand Forms & 5 Callout Types" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

Both standard `:::callout{type title="Title"}` and brace-free shorthand (`:::tip Title`, `:::warning Caution`, `:::caution`, `:::info`, `:::note`) are supported:

```markdown
:::callout{type title="Custom Title"}
Write emphasized callout content here (lists, code, links, and inline formatting all work).
:::

<!-- Shorthand syntax without braces (macOS) -->
:::tip Quick Authoring Tip
Write `:::tip`, `:::warning`, `:::caution`, `:::info`, or `:::note` directly without braces.
:::
```

</div>

<article class="ms-doc-article" markdown="1">
### Five Supported Callout Types

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/thumb_syntax_lists_quotes.jpg' | relative_url }}" alt="Five Supported Callout Types" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **`note` (Default title: Note)** — Supplemental notes and background context → GitHub Export: `> [!NOTE]`
- **`info` (Default title: Info)** — Core guidance and reference notices → GitHub Export: `> [!NOTE]` *(macOS · iPad/iPhone · Windows)*
- **`tip` (Default title: Tip)** — Practical advice and shortcut recommendations → GitHub Export: `> [!TIP]`

</div>
</div>

<div class="ms-doc-article-wide" markdown="1">

- **`warning` (Default title: Warning)** — Pitfalls and precautions → GitHub Export: `> [!WARNING]`
- **`danger` (Default title: Danger)** — Security or data-loss alerts → GitHub Export: `> [!CAUTION]` *(Android also accepts `important` and `caution` aliases)*
- Omitting `title="..."` automatically displays the localized default title for that callout type.
- **Cross-Platform Support**: `note`, `tip`, `warning`, and `danger` render consistently across **macOS, Windows, iPad/iPhone, and Android** (`info` is also supported on macOS/iPadOS/Windows, and `important`/`caution` aliases on Android). GitHub-Compatible Export converts all types cleanly to official GitHub Alerts on every platform.

</div>
</article>
</section>

<section class="ms-doc-section" markdown="1">
## 2. Practical Examples

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/manual_03_syntax.jpg' | relative_url }}" alt="2. Practical Examples" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

```markdown
:::callout{tip title="Workflow Tip"}
Use the formatting toolbar or Command Palette (⇧⌘K) to insert structured blocks right at your Preview cursor.
:::

:::callout{warning title="External Editor Sync"}
If you edit the file externally in VS Code, click **Reload (`⇧⌘R`)** next to the titlebar filename to pull in the latest changes safely.
:::

:::callout{danger title="Security Reminder"}
Never write API keys or Personal Access Tokens (PATs) inside Markdown documents — always store them in **Settings (`⌘,`)** encrypted storage.
:::
```

**Rendered in MarkSketch:**
<div class="p-3 rounded-3 my-3" style="background: #f0fdf4; border-left: 4px solid #16a34a;">
  <div class="fw-bold small mb-1" style="color: #15803d;">Workflow Tip</div>
  <div class="small text-dark">Use the formatting toolbar or Command Palette (<code>⇧⌘K</code>) to insert structured blocks right at your Preview cursor.</div>
</div>

<div class="p-3 rounded-3 my-3" style="background: #fffbeb; border-left: 4px solid #d97706;">
  <div class="fw-bold small mb-1" style="color: #b45309;">External Editor Sync</div>
  <div class="small text-dark">If you edit the file externally in VS Code, click <strong>Reload (<code>⇧⌘R</code>)</strong> next to the titlebar filename to pull in the latest changes safely.</div>
</div>

<div class="p-3 rounded-3 my-3" style="background: #fef2f2; border-left: 4px solid #dc2626;">
  <div class="fw-bold small mb-1" style="color: #b91c1c;">Security Reminder</div>
  <div class="small text-dark">Never write API keys or Personal Access Tokens (PATs) inside Markdown documents — always store them in <strong>Settings (<code>⌘,</code>)</strong> encrypted storage.</div>
</div>

</div>
</section>

<section class="ms-doc-section" markdown="1">
## 3. Direct Preview Editing & External Sharing

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/git/promo_git_github_sync.jpg' | relative_url }}" alt="3. Direct Preview Editing & External Sharing" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

- **Direct Editing**: Click inside any callout box in Preview mode to edit text directly.
- **Automatic GitHub Alerts Conversion**: **File → Export → GitHub-Compatible Standard Markdown (`.md`)** converts callout containers into standard GitHub Alerts (`> [!TIP]`, `> [!WARNING]`, `> [!CAUTION]`).
- **Lightweight Multi-Color `>` Blockquotes (`v1.1.1`)**: To mix 8 semantic colors (`primary`, `secondary`, `info`, `success`, `warning`, `danger`, `tip`, `note`) consecutively using standard `>` quotes, see [1.2 Multi-Color `>` Blockquotes]({{ '/syntax/standard/02-lists-quotes.html' | relative_url }}).

---

[← Previous: 2.2 Multi-Column Layouts]({{ '/syntax/extended/02-columns.html' | relative_url }}) | [Extended Overview]({{ '/syntax/extended/' | relative_url }}) | [Next: 2.4 Modular Document Split & Inline Merge →]({{ '/syntax/extended/04-includes.html' | relative_url }})

</div>
</section>
