---
layout: docs
title: "2.5 Surlignage, Maths & Frontmatter"
---

# 2.5 Surlignage, Maths LaTeX & Frontmatter YAML

```markdown
Texte ==surligné== et équation :
$$
\int_{0}^{\infty} e^{-x^2}\,dx = \frac{\sqrt{\pi}}{2}
$$
```

## Moteur LaTeX → MathML Core 100% hors ligne sans CDN (`v1.0.4`)
- Affiche `$...$` et `$$...$$` sans aucun CDN externe sur macOS, iOS/iPadOS, Windows et Android.
- Prend en charge `\frac`, `\sqrt`, indices/exposants, symboles grecs, `\mathbb`/`\mathcal`, matrices (`pmatrix`/`bmatrix`) et accents (`\hat`/`\bar`/`\vec`), préservés en copie riche, export HTML/PDF et diapositives 16:9.
