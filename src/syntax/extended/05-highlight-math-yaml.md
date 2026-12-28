---
layout: docs
title: "2.5 Highlights, Offline LaTeX MathML & YAML Frontmatter"
section: Syntax Guide
version: MarkSketch v1.1.1
---

# 2.5 Highlights, Zero-CDN Offline LaTeX→MathML, Frontmatter & GitHub Conversion

<section class="ms-doc-section" markdown="1">
## 1. Highlight Text (`==text==`) — Full Support

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/thumb_syntax_headings_format.jpg' | relative_url }}" alt="1. Highlight Text (==text==) — Full Support" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

Wrap key terms or study highlights with `==` on both sides to render editorial yellow highlight markers (`<mark>`).

```markdown
MarkSketch combines ==Preview Direct Edit== with ==Markdown2 Extended Syntax==.
```

**Rendered Result:**  
MarkSketch combines <mark>Preview Direct Edit</mark> with <mark>Markdown2 Extended Syntax</mark>.

</div>
</section>

<section class="ms-doc-section" markdown="1">
## 2. Zero-CDN 100% Offline LaTeX → Native MathML Core (`v1.0.4`)

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/thumb_syntax_math_code.jpg' | relative_url }}" alt="2. Zero-CDN 100% Offline LaTeX → Native MathML Core (v1.0.4)" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

Starting with **`v1.0.4`**, MarkSketch ships a unified **100% offline LaTeX-to-W3C MathML Core engine** across **macOS, iPad, iPhone, Windows, and Android**—eliminating external CDN dependencies (no KaTeX or MathJax network calls).

</div>

<article class="ms-doc-article" markdown="1">
### Why Zero-CDN Native MathML Core?

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/thumb_syntax_math_code.jpg' | relative_url }}" alt="Why Zero-CDN Native MathML Core?" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **100% Offline & Instant**: Renders in under a millisecond on flights, air-gapped networks, and offline lecture halls via each OS's built-in native MathML Core layout engine (WebKit / WebView2 / Chromium).
- **Preserved Across Rich Copy & Exports**: Equations survive `⌥⌘C` Rich Copy, Standalone HTML, Document PDF, and 16:9 Slide Presentations as native MathML without external JavaScript.

</div>
</div>

<div class="ms-doc-article-wide" markdown="1">

- **Protected Against Underscore (`_`) Italic Conflicts**: Complex multi-subscript expressions like `y_{real,j}` and `z_{\text{ling}}^{(t)}` are shielded at the parser stage so underscores never trigger accidental Markdown italics.

</div>
</article>

<article class="ms-doc-article" markdown="1">
### Basic Syntax (`$...$` Inline · `$$...$$` Display Block)

<div class="ms-doc-article-wide" markdown="1">

```markdown
Einstein's mass-energy equivalence is $E = mc^2$, and an instructor persona profile is defined as $\mathcal{P}_{\text{inst}}^{(t)} = (z_{\text{ling}}^{(t)}, z_{\text{pros}}^{(t)})$.

$$
\int_{0}^{\infty} e^{-x^2}\,dx = \frac{\sqrt{\pi}}{2}, \qquad
\hat{\sigma}_{F_0}^{(u)} = \sqrt{\frac{1}{N} \sum_{i=1}^{N} (x_i - \bar{x})^2}
$$
```

</div>
</article>

<article class="ms-doc-article" markdown="1">
### Supported Offline MathML Constructs (`v1.0.4`)

<div class="ms-doc-article-wide" markdown="1">

| Category | Supported LaTeX Commands | Notes |
| :--- | :--- | :--- |
| **Fractions & Roots** | `\frac{a}{b}`, `\dfrac{a}{b}`, `\sqrt{x}`, `\sqrt[n]{x}` | Nested fractions and nth roots |
| **Subscripts & Superscripts** | `x^2`, `x_i`, `z_{\text{ling}}^{(t)}`, `A_{i,j}^{k}` | Nested and simultaneous sub/superscripts (`msubsup`) |
| **Large Operators** | `\sum_{i=1}^{n}`, `\prod`, `\int_{a}^{b}`, `\lim_{x \to 0}` | Display-mode over/under limits (`munderover`) |
| **Greek & Relations** | `\alpha`–`\omega`, `\Gamma`–`\Omega`, `\infty`, `\pm`, `\le`, `\ge`, `\neq`, `\approx`, `\in`, `\subset`, `\to`, `\Rightarrow`, `\forall`, `\exists` | Full academic & engineering math symbol coverage |
| **Fonts & Text** | `\mathbb{R}`, `\mathcal{D}`, `\mathrm{d}`, `\mathbf{x}`, `\text{multilingual}` | Blackboard, calligraphic, upright, bold & multilingual text |
| **Accents** | `\hat{\sigma}`, `\bar{x}`, `\vec{v}`, `\tilde{y}`, `\dot{x}` | Precision native `mover` accents |
| **Matrices & Delimiters** | `\begin{pmatrix}...\end{pmatrix}`, `bmatrix`, `vmatrix`, `cases`, `\left( ... \right)` | Matrices, piecewise definitions & auto-sizing fences |

> **Writing Tip**: When writing currency amounts like `$10` or `$20` in ordinary prose, keep a space after `$` or escape it as `\$` so it is never parsed as math. Dollar signs inside fenced code blocks (```` ``` ````) are automatically ignored.

</div>
</article>
</section>

<section class="ms-doc-section" markdown="1">
## 3. YAML Frontmatter (`--- ... ---`) — Full Support

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/course_03_developer.jpg' | relative_url }}" alt="3. YAML Frontmatter (--- ... ---) — Full Support" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

Place YAML metadata between `---` lines at the very top of a document. MarkSketch displays it as a **borderless soft-gray editorial YAML card** in Preview and supports folding (`-`/`+`) in Line Number Mode (`⌥⌘L`) while staying 100% compatible with Jekyll, Hugo, and Obsidian.

```markdown
---
title: MarkSketch Documentation
author: MarkSketch
tags: [markdown2, macos]
---
```

- Duplicate Frontmatter inside included child documents (`![Title](./sub.md)`) is automatically hidden during inline rendering and Merged Single `.md` export (`⇧⌘M`).

</div>
</section>

<section class="ms-doc-section" markdown="1">
## 4. Automatic GitHub-Compatible Markdown Conversion (Free Forever on All Platforms)

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/git/promo_git_github_sync.jpg' | relative_url }}" alt="4. Automatic GitHub-Compatible Markdown Conversion (Free Forever on All Platforms)" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

When sharing Markdown2 documents on GitHub `README.md`, Wikis, or Notion, run **Export → GitHub-Compatible Standard Markdown (`.md`)**—**permanently free across macOS, Windows, iPad, iPhone, and Android**.

</div>

<article class="ms-doc-article" markdown="1">
### Automatic Conversion Rules

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/git/promo_git_github_sync.jpg' | relative_url }}" alt="Automatic Conversion Rules" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **Extended Images** `![Caption](./a.png){w=60% center caption="Figure 1"}` → `<p align="center"><img src="./a.png" alt="Caption" width="60%" /><br /><em>Figure 1</em></p>`
- **Multi-Column Layouts** `:::columns{ratio=4:6 middle}` + `|||` → `<table width="100%"><tr><td width="40%" valign="middle">...</td><td width="60%" valign="middle">...</td></tr></table>`

</div>
</div>

<div class="ms-doc-article-wide" markdown="1">

- **Callout Boxes** `:::callout{tip title="Tip"}` / `:::tip` → Official GitHub Alerts (`> [!TIP]`)
- **Collapsible Accordions** `:::collapse` / `:::details` → Standard `<details><summary>Title</summary> ... </details>`
- **YouTube Embeds** `![](YouTube URL)` / `![Title](URL)` *(and legacy `@[youtube](URL)`)* → Clickable thumbnail link (`[![Title](thumbnail)](URL)`)
- **Modular Includes** `![Chapter 1](./ch1.md)` *(macOS · iPadOS · Windows)* → Recursively flattened inline
- Syntax examples inside fenced code blocks (```` ``` ````) are left completely untouched.
- For full details across all 7 offline exports, see [5.1 7 Offline Export Formats]({{ '/start/export/01-export-formats.html' | relative_url }}).

[← Previous: 2.4 Modular Document Split & Merge]({{ '/syntax/extended/04-includes.html' | relative_url }}) | [Extended Overview]({{ '/syntax/extended/' | relative_url }}) | [Next: 2.6 Offline Mermaid & Unified Media Embeds →]({{ '/syntax/extended/06-mermaid-youtube.html' | relative_url }})

</div>
</article>
</section>
