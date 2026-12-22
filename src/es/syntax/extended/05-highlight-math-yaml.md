---
layout: docs
title: "2.5 Resaltado, Fórmulas y Frontmatter"
---

# 2.5 Resaltado, Fórmulas LaTeX y Frontmatter YAML

```markdown
Texto ==resaltado== y fórmula:
$$
\int_{0}^{\infty} e^{-x^2}\,dx = \frac{\sqrt{\pi}}{2}
$$
```

## Motor LaTeX → MathML Core 100% offline sin CDN (`v1.0.4`)
- Renderiza `$...$` y `$$...$$` completamente sin conexión ni CDN externo en macOS, iOS/iPadOS, Windows y Android.
- Compatible con `\frac`, `\sqrt`, subíndices/superíndices, símbolos griegos, `\mathbb`/`\mathcal`, matrices (`pmatrix`/`bmatrix`) y acentos (`\hat`/`\bar`/`\vec`), conservado en copia enriquecida, HTML/PDF y diapositivas 16:9.
