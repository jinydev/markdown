---
layout: docs
title: "2.5 Resaltador, LaTeX a MathML sin conexión, Frontmatter y compatibilidad GitHub"
section: "Guía de sintaxis"
version: MarkSketch v1.1.1
---

# 2.5 Resaltador, fórmulas LaTeX→MathML sin conexión, Frontmatter y conversión compatible con GitHub

<section class="ms-doc-section" markdown="1">
## 1. Resaltador de texto (`==text==`) — Compatibilidad completa

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/thumb_syntax_headings_format.jpg' | relative_url }}" alt="1. Resaltador de texto (==text==) — Compatibilidad completa" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

Rodea palabras clave o conceptos importantes con `==` para destacarlos con resaltador amarillo (`<mark>`):

```markdown
MarkSketch ofrece ==edición directa en Vista previa== junto con ==sintaxis extendida Markdown2==.
```

**Renderizado en MarkSketch:**  
MarkSketch ofrece <mark>edición directa en Vista previa</mark> junto con <mark>sintaxis extendida Markdown2</mark>.

</div>
</section>

<section class="ms-doc-section" markdown="1">
## 2. Motor Zero-CDN 100 % sin conexión de LaTeX a MathML Core nativo (`v1.0.4`)

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/thumb_syntax_math_code.jpg' | relative_url }}" alt="2. Motor Zero-CDN 100 % sin conexión de LaTeX a MathML Core nativo (v1.0.4)" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

Desde MarkSketch `v1.0.4`, las fórmulas matemáticas ya no dependen de CDNs externos (KaTeX/MathJax) ni de conexión a Internet: las **4 grandes plataformas (macOS · iPad · iPhone · Windows · Android)** incorporan un **conversor integrado 100 % sin conexión de LaTeX a W3C MathML Core**.

</div>

<article class="ms-doc-article" markdown="1">
### Ventajas de MathML Core nativo sin CDN

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/thumb_syntax_math_code.jpg' | relative_url }}" alt="Ventajas de MathML Core nativo sin CDN" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **100 % sin conexión y latencia cero**: En vuelos, redes seguras o aulas sin Internet, las fórmulas se componen en milisegundos con el motor matemático nativo del navegador (WebKit / WebView2 / Chromium MathML Core).

</div>
</div>

<div class="ms-doc-article-wide" markdown="1">

- **Fidelidad en Copiado con formato y exportaciones**: Al copiar con formato (`⌥⌘C`) o exportar a HTML autónomo, PDF de documento o diapositivas 16:9, las ecuaciones se conservan nítidas en MathML sin scripts externos.
- **Sin conflictos con guiones bajos (`_`) ni cursivas**: Los subíndices múltiples (`y_{real,j}`, `z_{\text{ling}}^{(t)}`) están protegidos a nivel de analizador para que nunca se confundan con cursivas Markdown (`_..._`).

</div>
</article>

<article class="ms-doc-article" markdown="1">
### Sintaxis básica (`$...$` en línea · `$$...$$` en bloque)

<div class="ms-doc-article-wide" markdown="1">

```markdown
La equivalencia masa-energía de Einstein es $E = mc^2$, y
el perfil del instructor se define como $\mathcal{P}_{\text{inst}}^{(t)} = (z_{\text{ling}}^{(t)}, z_{\text{pros}}^{(t)})$.

$$
\int_{0}^{\infty} e^{-x^2}\,dx = \frac{\sqrt{\pi}}{2}, \qquad
\hat{\sigma}_{F_0}^{(u)} = \sqrt{\frac{1}{N} \sum_{i=1}^{N} (x_i - \bar{x})^2}
$$
```

**Resultado renderizado:**

La equivalencia masa-energía de Einstein es \(E = mc^2\).

$$
\int_{0}^{\infty} e^{-x^2}\,dx = \frac{\sqrt{\pi}}{2}
$$

</div>
</article>

<article class="ms-doc-article" markdown="1">
### Comandos principales compatibles del motor MathML sin conexión (`v1.0.4`)

<div class="ms-doc-article-wide" markdown="1">

| Categoría | Ejemplos de comandos LaTeX admitidos | Descripción |
| --- | --- | --- |
| **Fracciones y raíces** | `\frac{a}{b}`, `\dfrac{a}{b}`, `\sqrt{x}`, `\sqrt[n]{x}` | Fracciones anidadas y raíces enésimas con composición exacta |
| **Subíndices y superíndices** | `x^2`, `x_i`, `z_{\text{ling}}^{(t)}`, `A_{i,j}^{k}` | Anidación múltiple y sub/superíndices simultáneos (`msubsup`) |
| **Operadores grandes** | `\sum_{i=1}^{n}`, `\prod`, `\int_{a}^{b}`, `\lim_{x \to 0}` | Límites superiores e inferiores automáticos (`munderover`) en bloque |
| **Letras griegas y símbolos** | `\alpha`~`\omega`, `\Gamma`~`\Omega`, `\infty`, `\pm`, `\le`, `\ge`, `\neq`, `\approx`, `\in`, `\subset`, `\to`, `\Rightarrow`, `\forall`, `\exists` | Repertorio completo de símbolos científicos y de ingeniería |
| **Tipografía y texto** | `\mathbb{R}`, `\mathcal{D}`, `\mathrm{d}`, `\mathbf{x}`, `\text{texto}` | Negrita de pizarra, caligráfica, romana y texto multilingüe |
| **Acentos matemáticos** | `\hat{\sigma}`, `\bar{x}`, `\vec{v}`, `\tilde{y}`, `\dot{x}` | Alineación precisa de signos sobre símbolos (`mover`) |
| **Matrices y delimitadores** | `\begin{pmatrix}...\end{pmatrix}`, `bmatrix`, `vmatrix`, `cases`, `\left( ... \right)` | Matrices, sistemas por partes y paréntesis adaptables |

> **Consejo**: Para escribir importes en texto normal (`$10`, `$20`), deja un espacio o escápalo con barra invertida para evitar que se interprete como delimitador matemático. Dentro de bloques de código (```` ``` ````), el símbolo `$` siempre se mantiene literal.

</div>
</article>
</section>

<section class="ms-doc-section" markdown="1">
## 3. YAML Frontmatter (`--- ... ---`) — Compatibilidad completa

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/course_03_developer.jpg' | relative_url }}" alt="3. YAML Frontmatter (--- ... ---) — Compatibilidad completa" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

Si colocas metadatos YAML rodeados por `---` en la primera línea del documento, MarkSketch los muestra en Vista previa como una **tarjeta gris minimalista sin bordes**, con opción de plegar/desplegar (`-`/`+`) al activar números de línea (`⌥⌘L`).

```markdown
---
title: Documento de MarkSketch
author: MarkSketch
tags: [markdown2, macos]
---
```

- Al incluir subdocumentos (`![Título](./sub.md)`) o exportar un archivo único combinado (`⇧⌘M`), el Frontmatter duplicado de los subdocumentos se oculta automáticamente.

</div>
</section>

<section class="ms-doc-section" markdown="1">
## 4. Conversión automática a Markdown compatible con GitHub (gratuita para siempre en todas las plataformas)

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/git/promo_git_github_sync.jpg' | relative_url }}" alt="4. Conversión automática a Markdown compatible con GitHub (gratuita para siempre en todas las plataformas)" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

Cuando necesites publicar documentos enriquecidos con Markdown2 en GitHub `README.md`, Wikis o Notion, ejecuta **Exportar → Markdown estándar compatible con GitHub (`.md`)**. Disponible de forma gratuita para siempre en **macOS, Windows, iPad, iPhone y Android**.

</div>

<article class="ms-doc-article" markdown="1">
### Reglas de conversión automática por elemento

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/git/promo_git_github_sync.jpg' | relative_url }}" alt="Reglas de conversión automática por elemento" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **Imágenes extendidas** `![alt](./a.png){w=60% center caption="Figura 1"}` → `<p align="center"><img src="./a.png" alt="alt" width="60%" /><br /><em>Figura 1</em></p>`
- **Diseño multicolumna** `:::columns{ratio=4:6 middle}` + `|||` → `<table width="100%"><tr><td width="40%" valign="middle">...</td><td width="60%" valign="middle">...</td></tr></table>`

</div>
</div>

<div class="ms-doc-article-wide" markdown="1">

- **Bloques destacados** `:::callout{tip title="Consejo"}` · `:::tip` → Alertas oficiales de GitHub (`> [!TIP]`)
- **Incrustación de YouTube** `![](URL de YouTube)` / `![Título](URL)` (compatible con `@[youtube](URL)`) → Enlace con miniatura clicable (`[![Título](miniatura)](URL)`)
- **Inclusión de subdocumentos** `![Capítulo 1](./ch1.md)` *(macOS · iPadOS · Windows)* → Fusión recursiva automática (Flatten)
- Los ejemplos de sintaxis dentro de bloques cercados (```` ``` ````) se conservan intactos sin transformarse.
- Consulta todas las reglas en [5.1 Los 7 formatos de exportación]({{ '/es/start/export/01-export-formats.html' | relative_url }}).

[← Anterior: 2.4 División modular e inclusión en línea]({{ '/es/syntax/extended/04-includes.html' | relative_url }}) | [Resumen de sintaxis extendida]({{ '/es/syntax/extended/' | relative_url }}) | [Siguiente: 2.6 Diagramas Mermaid e incrustación multimedia `![]()` →]({{ '/es/syntax/extended/06-mermaid-youtube.html' | relative_url }})

</div>
</article>
</section>
