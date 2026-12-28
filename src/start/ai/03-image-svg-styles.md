---
layout: docs
title: "8.3 Dual Image/SVG Studio & 6 Visual Style Guides"
section: User Manual
version: MarkSketch v1.1.1
---

# 8.3 Dual Cloud Image + Vector SVG Generation & 6 Style Guides

Create illustrations and conceptual diagrams for lecture decks or technical articles without ever leaving MarkSketch—open **AI Assistant (`⌥⌘A`) → Image Generation tab** (**macOS · iPad · iPhone**). Every generated asset saves as a standard relative path (`./img/ai_....png` or `.svg`) so it renders identically across all 5 platforms.

---

{% include manual_figure.html lang="en" key="ai_drawer" %}

<section class="ms-doc-section" markdown="1">
## 1. Dual Cloud Raster + Offline Vector SVG Engine

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/ai/promo_ai_dual_image_svg.jpg' | relative_url }}" alt="1. Dual Cloud Raster + Offline Vector SVG Engine" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

Even if your cloud image API hits a free-tier quota limit, MarkSketch automatically falls back to crisp Vector SVG generation and saves every asset locally in ./img/.

- **Selected-Text Context Enrichment**: Opening the Image Generation tab while highlighting a paragraph or architectural description automatically enriches your visual prompt with that context.
- **Free-Tier Quota (`HTTP 429`) & Local LLM Automatic Fallback**: If a Gemini free-tier image call hits rate limits—or when running an offline local LLM (Ollama / LM Studio) without raster image support—MarkSketch seamlessly switches to its **Text-AI Vector SVG engine** to generate clean scalable `.svg` diagrams with zero interruption.
- **In-Panel Preview Card & Controlled Insertion**: Inspect the generated PNG or SVG directly inside the preview card before inserting below your cursor or appending to the bottom of the document.

</div>
</section>

<section class="ms-doc-section" markdown="1">
## 2. Six Visual Style Guide Presets for Cohesive Documents

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/thumb_ai_image_svg.jpg' | relative_url }}" alt="2. Six Visual Style Guide Presets for Cohesive Documents" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

Configure your default visual style once in **Settings (`⌘,` / Settings icon) → Image Style Guide** so multiple illustrations across a long specification or course deck share a cohesive aesthetic.

</div>

<article class="ms-doc-article" markdown="1">
### Six Built-In Style Presets

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/thumb_ai_image_svg.jpg' | relative_url }}" alt="Six Built-In Style Presets" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **Editorial Illustration**: Technical columns, blog hero graphics, and lecture covers.
- **Minimal Flat Vector**: Clean Apple Keynote–style conceptual diagrams and icons.
- **Tech Architecture Diagram**: System architectures, software pipelines, and isometric technical visuals.

</div>
</div>

<div class="ms-doc-article-wide" markdown="1">

- **Warm Watercolor**: Essays, humanities/education handouts, and warm narrative illustrations.
- **Photorealistic Photo**: Natural photography-style product and scene renderings.
- **Custom Style Prompt**: Define your own brand palette, texture, and typography rules directly.

> Need a one-off different look for a single figure? Override the default style temporarily using the optional style field inside the Image Generation tab.

</div>
</article>
</section>

<section class="ms-doc-section" markdown="1">
## 3. Automatic `./img/` Storage & Markdown2 Visual Layout Integration

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/strength_04_charts_media.jpg' | relative_url }}" alt="3. Automatic ./img/ Storage & Markdown2 Visual Layout Integration" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

1. Describe your illustration in the **Image Generation** tab and click **Generate**.
2. MarkSketch automatically writes the image to your document's local **`./img/` folder**.
3. Click **Insert** on the preview card to insert `![Caption](./img/ai_....png)` straight into your document and render it immediately in Preview.
4. Click the inserted image in Preview to **drag-resize** visually, or pair it with **`{w=70% center}`** and **`:::columns{ratio=4:6}`** multi-column layouts for publication-grade visual documents ([Image Sizing & Layout Syntax]({{ '/syntax/extended/01-image-layout.html' | relative_url }})).

---

[← Previous: 8.2 Streaming AI Chat & Confirm Diff]({{ '/start/ai/02-ai-chat-confirm-diff.html' | relative_url }}) | [Manual Home]({{ '/start/' | relative_url }}) | [Next: Markdown & Markdown2 Syntax Guide →]({{ '/syntax/' | relative_url }})

</div>
</section>
