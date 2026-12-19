---
layout: docs
title: "2.5 Highlight, Math & YAML Frontmatter"
---

# 2.5 Text Highlight, LaTeX Math & YAML Frontmatter

## Inline Text Highlight
Wrap key terms in double equals signs to apply a clean yellow marker highlight:

```markdown
MarkSketch stores notes as ==100% plain local Markdown== files.
```

## LaTeX Math Equations
Write inline math with `$E = mc^2$` or display blocks with `$$ ... $$`:

```markdown
$$
\int_{0}^{\infty} e^{-x^2}\,dx = \frac{\sqrt{\pi}}{2}
$$
```

## YAML Frontmatter Cards
Add standard YAML metadata (`title`, `author`, `date`, `tags`) at the top of a file — MarkSketch renders it as a clean editorial header card while maintaining full compatibility with Jekyll, Hugo, and Obsidian.
