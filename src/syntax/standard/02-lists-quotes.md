---
layout: docs
title: "1.2 Lists, Checklists & Blockquotes"
---

# 1.2 Lists, Task Checklists & Blockquotes

## Unordered & Ordered Lists
```markdown
- First item
  - Nested item
- Second item

1. Step one
2. Step two
```

## Interactive Task Checklists
Click checkboxes directly in Preview mode to toggle completion in the underlying `.md` file:

```markdown
- [x] Draft lecture outline
- [ ] Record Slide 3 audio
```

## Blockquotes & Multi-Color Callout Notes (`v1.1.1`)
```markdown
> Plain local Markdown keeps your knowledge future-proof.
```

Mix up to **8 semantic colors** consecutively right inside standard `>` blockquotes — every new `[!<color>]` tag automatically splits into its own badged callout card across Preview, 16:9 Slides, Quick Look, and HTML export (macOS, Windows, iOS, and Android):

```markdown
> [!primary] Highlight key goals in Primary blue.
> [!secondary] Add secondary context notes.
> [!info] Share helpful reference information.
> [!success] Mark verified milestones in green.
> [!warning]
> Multi-line warnings stay grouped together
> until the next color tag appears.
> [!danger] Flag critical risks immediately.
> [!tip] Share practical workflow tips.
> [!note] Record supplemental notes.
```

- **Toolbar Color Picker**: Click the Blockquote (`❝`) dropdown in the formatting toolbar to insert default `>` or any of the 8 color styles with one click.
- **Aliases**: `[!warn]` → `warning`, `[!caution]` / `[!error]` → `danger`, `[!important]` → `note` (case-insensitive).
