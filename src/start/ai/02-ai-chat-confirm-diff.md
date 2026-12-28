---
layout: docs
title: "8.2 Streaming AI Chat, 5 Roles & Confirm Diff"
section: User Manual
version: MarkSketch v1.1.1
---

# 8.2 Streaming AI Chat, 5 Expert Roles & Confirm Diff (`⌥⌘A`)

{% include manual_figure.html lang="en" key="ai_drawer" %}

<section class="ms-doc-section" markdown="1">
## 1. AI Collaboration Capabilities by Platform

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/feature_byok_ai_studio.jpg' | relative_url }}" alt="1. AI Collaboration Capabilities by Platform" loading="lazy">
</figure>

<article class="ms-doc-article" markdown="1">
### macOS (`⌥⌘A` Right Drawer) · iPad & iPhone (Top AI Button)

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/platform_01_mac.jpg' | relative_url }}" alt="macOS (⌥⌘A Right Drawer) · iPad & iPhone (Top AI Button)" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **Live Streaming & Mid-Chat Model Switcher**: Responses stream token by token, and you can switch cloud or local models live from the drawer header without opening Settings.
- **5 Expert Persona Presets**: Pick the exact editorial voice for your task—**General Editor, Technical Writer, Blog Editor, Proofreader & Translator, or Course Designer**.

</div>
</div>

<div class="ms-doc-article-wide" markdown="1">

- **3 Context Scopes + Multi-File `.md` Reference Attachments**: Scope prompts to **Selected Block**, **Full Active Document**, or **Free Chat**, and attach **other `.md` files from your workspace** as reference context.
- **3 Safe Insertion Modes**: Choose **Insert Below Cursor**, **Append to Bottom**, or **Line-by-Line Confirm Diff Replace**.

</div>
</article>

<article class="ms-doc-article" markdown="1">
### Windows (`Ctrl+Shift+A` Right Slide Drawer) & Android (More → AI Studio)

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/platform_02_windows.jpg' | relative_url }}" alt="Windows (Ctrl+Shift+A Right Slide Drawer) & Android (More → AI Studio)" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- Run built-in presets (summarize, polish, translate, lecture outline) or custom prompts against your active document and review results before safely inserting them into your Markdown note.

</div>
</div>
</article>
</section>

<section class="ms-doc-section" markdown="1">
## 2. Asking Context-Aware Questions on a Selected Block

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/ai/promo_ai_hero.jpg' | relative_url }}" alt="2. Asking Context-Aware Questions on a Selected Block" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

1. Open the **AI Assistant Drawer** via the toolbar icon or **`⌥⌘A`**.
2. Highlight the paragraph, list, or code block you want to refine in either Preview or Code view.
3. Set the context scope at the top of the drawer to **`Selected Block`**—MarkSketch displays the live character count and snippet preview automatically.
4. Click a quick-action chip or type your own instruction in the prompt field.

</div>

<article class="ms-doc-article" markdown="1">
### 5 One-Click Quick-Action Presets

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/thumb_ai_chat_diff.jpg' | relative_url }}" alt="5 One-Click Quick-Action Presets" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **Polish**: Smooth out awkward phrasing into clear, idiomatic Markdown prose.
- **Summarize**: Distill long sections into crisp bulleted takeaways.
- **Translate to English**: Produce natural technical documentation translations while keeping Markdown syntax intact.

</div>
</div>

<div class="ms-doc-article-wide" markdown="1">

- **Convert to Table**: Organize prose comparisons or lists into clean GFM tables (`|`).
- **Text → Mermaid Diagram**: Turn plain descriptions directly into offline Mermaid flowcharts or sequence diagrams.

{% include manual_figure.html lang="en" key="integrated_studio" %}

</div>
</article>
</section>

<section class="ms-doc-section" markdown="1">
## 3. Line-by-Line Confirm Diff & Safe Approval

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/thumb_ai_chat_diff.jpg' | relative_url }}" alt="3. Line-by-Line Confirm Diff & Safe Approval" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

Pair 5 expert personas and multi-file .md references with a side-by-side Confirm Diff review so AI never overwrites your prose without explicit approval.

AI output never silently overwrites your writing:

1. Inspect the finished streaming response card inside the AI drawer.
2. Choose **Insert Below Cursor**, **Append to Bottom**, or **Confirm Diff Replace**.
3. In the **Confirm Diff view**, review every removed line (red) and proposed addition (green) side by side and click Apply only when satisfied.
4. Even after applying, unified Undo (**`⌘Z` / `Ctrl+Z`**) reverses the entire edit in one keystroke.

</div>
</section>

<section class="ms-doc-section" markdown="1">
## 4. Synergy with Built-In Git & External AI Coding Agents

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/git/promo_git_hero.jpg' | relative_url }}" alt="4. Synergy with Built-In Git & External AI Coding Agents" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

- **Built-In Git AI Commit Messages**: Let AI inspect your staged diff inside the Git panel (`⌃⌘3`) and draft clear commit messages automatically ([7.2 Commits, Snapshots & Branches]({{ '/start/git/02-commits-snapshots-branches.html' | relative_url }})).
- **External AI Coding Agents + `Reload` (`⇧⌘R`)**: While VS Code, Cursor, or Claude Code edits local `.md` files on disk, keep MarkSketch open as your live Preview, annotation, and presentation stage—whenever the orange indicator dot appears, press `⇧⌘R` to refresh instantly.

---

[← Previous: 8.1 AI API Keys & Local LLM Security]({{ '/start/ai/01-api-keys-security.html' | relative_url }}) | [Manual Home]({{ '/start/' | relative_url }}) | [Next: 8.3 Dual Image/SVG Studio & 6 Styles →]({{ '/start/ai/03-image-svg-styles.html' | relative_url }})

</div>
</section>
