---
layout: docs
title: "2.5 Highlights, Offline LaTeX MathML & YAML"
---

# 2.5 Highlights, Zero-CDN Offline LaTeX→MathML & YAML Frontmatter

## 1. Highlight Text (`==text==`)
Wrap key phrases with `==highlighted text==` to render soft editorial yellow highlights (`<mark>`).

## 2. Zero-CDN 100% Offline LaTeX → Native MathML Core (`v1.0.4`)

Starting in **`v1.0.4`**, MarkSketch ships a unified **100% offline LaTeX-to-W3C MathML Core engine** across **macOS, iOS/iPadOS, Windows, and Android** — with zero external CDN requests (no KaTeX/MathJax network dependency).

- **Instant Offline Rendering**: Works on flights, locked corporate networks, and offline lecture halls via each platform's native MathML Core layout engine.
- **Preserved Everywhere**: Math renders identically in Preview, Rich Copy (`⌥⌘C`), Standalone HTML, Document PDF, and 16:9 Slide Presentations.
- **Underscore & Subscript Safe**: Complex expressions such as `z_{	ext{ling}}^{(t)}` or `y_{real,j}` are protected from Markdown italic (`_..._`) conflicts.

### Syntax Example (`$...$` inline · `$$...$$` display)

```markdown
Inline energy equation: $E = mc^2$, and policy $\pi_{	heta_t}(y \mid x, z_{	ext{pros}}^{(t)}, \mathcal{B}_t)$.

$$
\int_{0}^{\infty} e^{-x^2}\,dx = rac{\sqrt{\pi}}{2}, \qquad
\hat{\sigma}_{F_0}^{(u)} = \sqrt{rac{1}{N} \sum_{i=1}^{N} (x_i - ar{x})^2}
$$
```

### Supported Offline MathML Constructs (`v1.0.4`)

| Category | Supported LaTeX Commands | Notes |
| --- | --- | --- |
| **Fractions & Roots** | `rac{a}{b}`, `\dfrac{a}{b}`, `\sqrt{x}`, `\sqrt[n]{x}` | Nested fractions & nth roots |
| **Scripts** | `x^2`, `x_i`, `z_{	ext{ling}}^{(t)}`, `A_{i,j}^{k}` | Combined superscript + subscript (`msubsup`) |
| **Big Operators** | `\sum_{i=1}^{n}`, `\prod`, `\int_{a}^{b}`, `\lim_{x 	o 0}` | Display-mode over/under limits (`munderover`) |
| **Greek & Relations** | `lpha`–`\omega`, `\Gamma`–`\Omega`, `\infty`, `\le`, `\ge`, `
eq`, `pprox`, `\in`, `\subset`, `	o`, `\Rightarrow`, `orall`, `\exists` | Full academic symbol coverage |
| **Fonts & Text** | `\mathbb{R}`, `\mathcal{D}`, `\mathrm{d}`, `\mathbf{x}`, `	ext{...}` | Blackboard, calligraphic, bold & multilingual text |
| **Accents** | `\hat{\sigma}`, `ar{x}`, `ec{v}`, `	ilde{y}`, `\dot{x}` | Native `mover` accents |
| **Matrices & Delimiters** | `egin{pmatrix}`, `bmatrix`, `vmatrix`, `cases`, `\left( ... ight)` | Matrices, piecewise functions & stretchy fences |

## 3. YAML Frontmatter Cards
Add standard YAML metadata (`title`, `author`, `date`, `tags`) at the top of a file — MarkSketch renders it as a clean editorial header card while maintaining full compatibility with Jekyll, Hugo, and Obsidian.

---

Next: [2.6 Offline Mermaid Diagrams & YouTube Embeds →]({{ '/syntax/extended/06-mermaid-youtube.html' | relative_url }})
