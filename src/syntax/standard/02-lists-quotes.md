---
layout: docs
title: "1.2 Lists, Checklists, Multi-Color Blockquotes & Dividers"
section: Syntax Guide
version: MarkSketch v1.1.1
---

# 1.2 Lists, Task Checklists, Multi-Color Blockquotes & Horizontal Rules

<section class="ms-doc-section" markdown="1">
## 1. Unordered Lists (`-`, `*`, `+`) — Single-Level Full Support

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/thumb_syntax_lists_quotes.jpg' | relative_url }}" alt="1. Unordered Lists (-, , +) — Single-Level Full Support" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

Begin each item with `-`, `*`, or `+` followed by a space.

```markdown
- Apple
- Banana
- Cherry
```

- Apple
- Banana
- Cherry

</div>
</section>

<section class="ms-doc-section" markdown="1">
## 2. Ordered Lists (`1.`, `2.`, ...) — Single-Level Full Support

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/manual_02_editing.jpg' | relative_url }}" alt="2. Ordered Lists (1., 2., ...) — Single-Level Full Support" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

Start items with a number followed by a period (`.`) or closing parenthesis (`)`). Changing the first item's number sets the list's starting index (`start`).

```markdown
1. Define requirements
2. Design and implement
3. Test and ship
```

1. Define requirements
2. Design and implement
3. Test and ship

> **Partial Support Note**: The current MarkSketch core parser renders single-level lists cleanly; deeper 2- or 3-level indented sublists are flattened to the same list level.

</div>
</section>

<section class="ms-doc-section" markdown="1">
## 3. Interactive Task Checklists (GFM) — Bidirectional Preview Toggle

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/thumb_syntax_lists_quotes.jpg' | relative_url }}" alt="3. Interactive Task Checklists (GFM) — Bidirectional Preview Toggle" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

Create checkboxes with `- [ ]` (unchecked) or `- [x]` (checked). **Clicking or tapping any checkbox in MarkSketch Preview automatically toggles `[ ]` ↔ `[x]` on the exact matching source line.**

```markdown
- [x] Review standard Markdown basics
- [x] Verify MarkSketch rendering
- [ ] Learn Markdown2 extended layouts
```

- [x] Review standard Markdown basics
- [x] Verify MarkSketch rendering
- [ ] Learn Markdown2 extended layouts

</div>
</section>

<section class="ms-doc-section" markdown="1">
## 4. Blockquotes (`>`) — Full Support

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/strength_02_live_preview.jpg' | relative_url }}" alt="4. Blockquotes (>) — Full Support" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

Prefix lines with `>` to format quotations. Headings, lists, code blocks, and **nested blockquotes (`>>`)** parse recursively inside quotes.

```markdown
> Great documentation should be just as readable as great code.
>
> > Nested blockquotes are parsed recursively as well.
```

> Great documentation should be just as readable as great code.
>
> > Nested blockquotes are parsed recursively as well.

> **Tip**: For legacy titled callout containers see [2.3 Callout Boxes (`:::callout`)]({{ '/syntax/extended/03-callouts.html' | relative_url }}), or use the new standard-compatible **Multi-Color `>` Blockquotes (`v1.1.1`)** below.

</div>

<article class="ms-doc-article" markdown="1">
### 4.1 Multi-Color `>` Blockquotes (8 Consecutive Semantic Colors · `v1.1.1`)

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/thumb_syntax_lists_quotes.jpg' | relative_url }}" alt="4.1 Multi-Color > Blockquotes (8 Consecutive Semantic Colors · v1.1.1)" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

Place a `[!<color>]` tag immediately after `>` to mix **8 semantic colors (`primary`, `secondary`, `info`, `success`, `warning`, `danger`, `tip`, `note`)** back-to-back with no blank lines required. Each new `[!<color>]` tag automatically splits into its own color-badged block.

</div>
</div>

<div class="ms-doc-article-wide" markdown="1">

```markdown
> Standard neutral blockquote.
> [!primary] Highlight core objectives in Primary blue.
> [!secondary] Add supporting context in Secondary gray.
> [!info] Share helpful reference information (Info).
> [!success] All verification checks passed (Success).
> [!warning]
> First warning item
> Second warning item (multi-line grouping supported)
> [!danger] Flag critical risks requiring immediate action (Danger).
> [!tip] Share practical workflow tips (Tip).
> [!note] Record supplemental notes (Note).
```

- **Formatting Toolbar Color Dropdown**: Click the Blockquote (`❝`) button in the toolbar to insert standard `>` or pick any of the 8 color dots to insert or recolor an existing quote immediately.
- **Case-Insensitive Aliases**: `[!warn]` → `warning`, `[!caution]` / `[!error]` → `danger`, `[!important]` → `note`.
- **Consistent Everywhere**: Adapts cleanly to Light and Dark themes across macOS, Windows, iOS/iPadOS, Android, Preview, Code highlighting, 16:9 Slide Presentation, Finder Quick Look, and HTML/PDF/PPTX/DOCX exports.

</div>
</article>
</section>

<section class="ms-doc-section" markdown="1">
## 5. Horizontal Rules (`---`, `***`, `___`) — Full Support

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/thumb_syntax_headings_format.jpg' | relative_url }}" alt="5. Horizontal Rules (---, , ___) — Full Support" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

Place three or more `-`, `*`, or `_` characters on a standalone line to draw a horizontal rule (`<hr>`).

```markdown
---
***
___
```

- **Live Preview Conversion**: Typing `---` on an empty line in Preview and pressing `Enter` converts it immediately into a horizontal divider (and marks a slide break in 16:9 Presentation Mode).

---

[← Previous: 1.1 Headings, Paragraphs & Emphasis]({{ '/syntax/standard/01-headings-emphasis.html' | relative_url }}) | [Standard Overview]({{ '/syntax/standard/' | relative_url }}) | [Next: 1.3 Links, Images & Tables →]({{ '/syntax/standard/03-links-images-tables.html' | relative_url }})

</div>
</section>
