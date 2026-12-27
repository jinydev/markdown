---
layout: docs
title: "2.3 Callout Boxes (:::callout)"
---

# 2.3 Callout Boxes (`:::callout`) *(Legacy Compatibility — Use Multi-Color `> [!color]` in `v1.1.1+`)*

> **Note (`v1.1.1`)**: Because `:::callout` is non-standard and overlaps with blockquotes, its toolbar/menu insertion buttons have been removed in `v1.1.1`. For new documents, use standard **[1.2 Multi-Color `>` Blockquotes (`> [!primary]` – `> [!note]`)](../standard/02-lists-quotes.html)**. Existing documents containing `:::callout` continue to render cleanly for backwards compatibility.

Highlight tips, warnings, definitions, and key summaries with 5 color-coded semantic callouts:

```markdown
:::tip Pro Tip
Press `⌥⌘P` to transform this document into a 16:9 slide presentation immediately.
:::

:::warning Important Note
Always back up important repositories via the built-in Git sidebar or cloud drive.
:::
```

Supported types: `info`, `tip`, `note`, `warning`, and `danger`.

> **Lightweight Multi-Color `>` Notes (`v1.1.1`)**: Need to mix multiple colors (`primary`, `secondary`, `info`, `success`, `warning`, `danger`, `tip`, `note`) consecutively using standard `>` syntax? See [1.2 Lists, Checklists & Multi-Color Blockquotes](../standard/02-lists-quotes.html).
