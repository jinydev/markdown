---
layout: docs
title: "8.2 Streaming AI Chat, 5 Roles & Confirm Diff"
section: User Manual
version: MarkSketch v1.1.1
---

# 8.2 Streaming AI Chat, 5 Expert Roles & Confirm Diff (`⌥⌘A`)

{% include manual_figure.html lang="en" key="ai_drawer" %}

## 1. AI Collaboration Capabilities by Platform

### macOS (`⌥⌘A` Right Drawer) · iPad & iPhone (Top AI Button)
- **Live Streaming & Mid-Chat Model Switcher**: Responses stream token by token, and you can switch cloud or local models live from the drawer header without opening Settings.
- **5 Expert Persona Presets**: Pick the exact editorial voice for your task—**General Editor, Technical Writer, Blog Editor, Proofreader & Translator, or Course Designer**.
- **3 Context Scopes + Multi-File `.md` Reference Attachments**: Scope prompts to **Selected Block**, **Full Active Document**, or **Free Chat**, and attach **other `.md` files from your workspace** as reference context.
- **3 Safe Insertion Modes**: Choose **Insert Below Cursor**, **Append to Bottom**, or **Line-by-Line Confirm Diff Replace**.

### Windows (`Ctrl+Shift+A` Right Slide Drawer) & Android (More → AI Studio)
- Run built-in presets (summarize, polish, translate, lecture outline) or custom prompts against your active document and review results before safely inserting them into your Markdown note.

---

## 2. Asking Context-Aware Questions on a Selected Block

1. Open the **AI Assistant Drawer** via the toolbar icon or **`⌥⌘A`**.
2. Highlight the paragraph, list, or code block you want to refine in either Preview or Code view.
3. Set the context scope at the top of the drawer to **`Selected Block`**—MarkSketch displays the live character count and snippet preview automatically.
4. Click a quick-action chip or type your own instruction in the prompt field.

### 5 One-Click Quick-Action Presets
- **Polish**: Smooth out awkward phrasing into clear, idiomatic Markdown prose.
- **Summarize**: Distill long sections into crisp bulleted takeaways.
- **Translate to English**: Produce natural technical documentation translations while keeping Markdown syntax intact.
- **Convert to Table**: Organize prose comparisons or lists into clean GFM tables (`|`).
- **Text → Mermaid Diagram**: Turn plain descriptions directly into offline Mermaid flowcharts or sequence diagrams.

---

{% include manual_figure.html lang="en" key="integrated_studio" %}

## 3. Line-by-Line Confirm Diff & Safe Approval

{% include manual_visual.html img="/assets/img/ai/promo_ai_hero.jpg" caption="Pair 5 expert personas and multi-file .md references with a side-by-side Confirm Diff review so AI never overwrites your prose without explicit approval." %}

AI output never silently overwrites your writing:

1. Inspect the finished streaming response card inside the AI drawer.
2. Choose **Insert Below Cursor**, **Append to Bottom**, or **Confirm Diff Replace**.
3. In the **Confirm Diff view**, review every removed line (red) and proposed addition (green) side by side and click Apply only when satisfied.
4. Even after applying, unified Undo (**`⌘Z` / `Ctrl+Z`**) reverses the entire edit in one keystroke.

---

## 4. Synergy with Built-In Git & External AI Coding Agents

- **Built-In Git AI Commit Messages**: Let AI inspect your staged diff inside the Git panel (`⌃⌘3`) and draft clear commit messages automatically ([7.2 Commits, Snapshots & Branches]({{ '/start/git/02-commits-snapshots-branches.html' | relative_url }})).
- **External AI Coding Agents + `Reload` (`⇧⌘R`)**: While VS Code, Cursor, or Claude Code edits local `.md` files on disk, keep MarkSketch open as your live Preview, annotation, and presentation stage—whenever the orange indicator dot appears, press `⇧⌘R` to refresh instantly.

---

[← Previous: 8.1 AI API Keys & Local LLM Security]({{ '/start/ai/01-api-keys-security.html' | relative_url }}) | [Manual Home]({{ '/start/' | relative_url }}) | [Next: 8.3 Dual Image/SVG Studio & 6 Styles →]({{ '/start/ai/03-image-svg-styles.html' | relative_url }})
