---
layout: docs
title: "1.4 Fenced Code Blocks & Raw HTML"
section: Syntax Guide
version: MarkSketch v1.1.1
---

# 1.4 Fenced Code Blocks & Raw HTML

<section class="ms-doc-section" markdown="1">
## 1. Fenced Code Blocks — Full Support

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/thumb_syntax_math_code.jpg' | relative_url }}" alt="1. Fenced Code Blocks — Full Support" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

Wrap code listings with triple backticks (```` ``` ````) or triple tildes (`~~~`). Append a language identifier (`swift`, `python`, `javascript`, `typescript`, `bash`, `json`, `html`, `css`, `sql`, etc.) after the opening fence for **offline syntax highlighting** and a clean language badge.

````markdown
```swift
struct Greeting {
    let message = "Hello, MarkSketch!"
}
```
````

**Rendered Result:**

```swift
struct Greeting {
    let message = "Hello, MarkSketch!"
}
```

- **Shortcut**: `⌥⌘K` (or click the Code Block icon in the formatting toolbar).
- **Code Block Folding**: When Line Number Mode (`⌥⌘L`) is enabled on macOS, click the `-` / `+` gutter controls beside any fenced code block to collapse lengthy listings cleanly.
- **Note**: 4-space indented code blocks are not supported; always use fenced code blocks (```` ``` ````).

</div>
</section>

<section class="ms-doc-section" markdown="1">
## 2. Inline & Block Raw HTML — Full Support (Automatic XSS Sanitization)

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/course_03_developer.jpg' | relative_url }}" alt="2. Inline & Block Raw HTML — Full Support (Automatic XSS Sanitization)" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

Write semantic HTML tags such as `<kbd>`, `<u>`, `<sup>`, `<sub>`, `<details>`, and `<summary>` directly inside Markdown whenever standard syntax isn't enough.

Before rendering, MarkSketch automatically strips `<script>` tags, inline event handlers (`onclick=`, `onerror=`), and `javascript:` URLs for complete safety.

```markdown
Press <kbd>⌘</kbd> + <kbd>S</kbd> to save. Water is H<sub>2</sub>O, and 2<sup>10</sup> = 1024.

<details>
<summary>Expand additional notes</summary>
HTML details blocks work cleanly across Preview, Standalone HTML, and PDF exports.
</details>
```

**Rendered Result:**

Press <kbd>⌘</kbd> + <kbd>S</kbd> to save. Water is H<sub>2</sub>O, and 2<sup>10</sup> = 1024.

<details>
<summary>Expand additional notes</summary>
HTML details blocks work cleanly across Preview, Standalone HTML, and PDF exports.
</details>

</div>
</section>

<section class="ms-doc-section" markdown="1">
## Next Step: MarkSketch Extended Syntax (Markdown2)

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/syntax_extended_banner.jpg' | relative_url }}" alt="Next Step: MarkSketch Extended Syntax (Markdown2)" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

Ready to go beyond standard Markdown with visual image layouts, multi-column grids, modular document includes, offline LaTeX MathML, 6-type Mermaid diagrams, 8-type offline vector charts, and collapsible accordions? Continue to **[2. Extended Syntax (Markdown2) Overview]({{ '/syntax/extended/' | relative_url }})**.

---

[← Previous: 1.3 Links, Images & Tables]({{ '/syntax/standard/03-links-images-tables.html' | relative_url }}) | [Syntax Home]({{ '/syntax/' | relative_url }}) | [Next: 2. Extended Syntax (Markdown2) Overview →]({{ '/syntax/extended/' | relative_url }})

</div>
</section>
