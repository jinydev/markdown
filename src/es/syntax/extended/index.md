---
layout: docs
title: "2. Sintaxis extendida (Markdown2 propio de MarkSketch)"
section: "Guía de sintaxis"
version: MarkSketch v1.1.1
compatibility: "100 % retrocompatible con CommonMark/GFM + conversión automática a Markdown estándar de GitHub"
---

# 2. Sintaxis extendida (Markdown2 propio de MarkSketch)

La **sintaxis extendida (Markdown2)** es el conjunto de extensiones propias de MarkSketch diseñadas para maquetar apuntes de clase, documentación técnica e informes con una riqueza visual imposible en Markdown clásico.

> **Los 3 principios de diseño de Markdown2**
> 1. **100 % retrocompatible con el estándar**: Toda la sintaxis estándar de Markdown sigue funcionando sin cambiar una sola letra.
> 2. **Sistema coherente de atributos `{...}` y edición visual en Vista previa**: Imágenes, columnas y callouts comparten el mismo patrón `{clave=valor atajo}`, y en macOS pueden ajustarse directamente con clic y arrastre en la Vista previa.
> 3. **Portabilidad total sin bloqueo de proveedor (No Vendor Lock-in)**: Con un clic en **Exportar → Markdown estándar compatible con GitHub (`.md`)**, todo se convierte automáticamente a formato compatible con GitHub y Notion.

<section class="ms-doc-section" markdown="1">
## 1. Las 7 grandes extensiones de Markdown2

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/syntax_extended_banner.jpg' | relative_url }}" alt="1. Las 7 grandes extensiones de Markdown2" loading="lazy">
</figure>

<article class="ms-doc-article" markdown="1">
### 1. Tamaño, alineación, proporción y pie de imágenes (`![alt](./img/a.png){w=60% center}`)

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/thumb_ai_image_svg.jpg' | relative_url }}" alt="1. Tamaño, alineación, proporción y pie de imágenes (![alt](./img/a.png){w=60% center})" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- Define ancho, alineación, sombra, bordes redondeados y pie de figura de forma concisa; al exportar a GitHub se convierte en `<p align="center"><img ...></p>`.
- Admite imágenes en paralelo en la misma línea (`{w=48%}`) y lectura de la notación de tamaño de Obsidian (`![alt|480x320](./a.png)`, motor Apple).

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### 2. Diseño multicolumna (`:::columns{ratio=4:6 divider}` + `|||`)

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/thumb_syntax_columns_layout.jpg' | relative_url }}" alt="2. Diseño multicolumna (:::columns{ratio=4:6 divider} + |||)" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- Crea distribuciones de 2 a 4 columnas y tarjetas lado a lado, convirtiéndose automáticamente en `<table>` HTML estándar al exportar para GitHub.

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### 3. Cinco bloques destacados (Callouts: `:::callout{tip title="Consejo"}`)

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/thumb_syntax_lists_quotes.jpg' | relative_url }}" alt="3. Cinco bloques destacados (Callouts: :::callout{tip title=&quot;Consejo&quot;})" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- Ofrece los estilos `note`, `info`, `tip`, `warning` y `danger`, traducidos automáticamente a las alertas oficiales de GitHub (`> [!TIP]`) al exportar.

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### 4. Inclusión modular de subdocumentos (`![Capítulo 1](./ch1.md)`)

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/strength_01_local_tabs.jpg' | relative_url }}" alt="4. Inclusión modular de subdocumentos (![Capítulo 1](./ch1.md))" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- Combina en línea múltiples archivos `.md` dentro de un documento maestro y genera un único archivo fusionado mediante Exportar combinado (`⇧⌘M`).

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### 5. Resaltador, fórmulas LaTeX y YAML Frontmatter

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/thumb_syntax_math_code.jpg' | relative_url }}" alt="5. Resaltador, fórmulas LaTeX y YAML Frontmatter" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- Admite resaltado amarillo `==texto destacado==`, fórmulas `$E=mc^2$` y `$$ ... $$`, y tarjetas de metadatos `--- ... ---` al principio del documento.

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### 6. Seis diagramas Mermaid offline e incrustación multimedia `![]()` (YouTube · MP4 · MP3)

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/feature_markdown2_mermaid.jpg' | relative_url }}" alt="6. Seis diagramas Mermaid offline e incrustación multimedia ![]() (YouTube · MP4 · MP3)" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- Renderiza 100 % sin conexión `flowchart`, `sequenceDiagram`, `stateDiagram-v2`, `mindmap`, `pie` y `erDiagram` en SVG nítido, y reproduce imágenes, YouTube, vídeos locales/remotos (`.mp4`, `.webm`, `.mov`, `.m4v`, `.ogv`) y audio (`.mp3`, `.wav`, `.m4a`, `.ogg`, `.aac`, `.flac`, `.opus`) mediante una sola sintaxis `![]()` con reproductor HTML5 nativo y streaming local Byte-Range.

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### 7. Ocho gráficos vectoriales offline (` ```chart ` / ` ```graph `) y acordeón plegable (`:::collapse`)

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/strength_04_charts_media.jpg' | relative_url }}" alt="7. Ocho gráficos vectoriales offline ( chart / graph ) y acordeón plegable (:::collapse)" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- Renderiza 100 % sin conexión 8 tipos de gráficos SVG (`bar`, `hbar`, `line`, `area`, `pie`, `donut`, `radar`, `scatter`) con barra de herramientas Chart dedicada y edición en línea desde Vista previa (Editar/Aplicar).
- Los bloques plegables `:::collapse Título`, `:::collapse{title="Título" open}` y `:::details` permiten abrir/cerrar con un clic en Vista previa, editar sin pérdida y exportar automáticamente como `<details><summary>` para GitHub.

</div>
</div>
</article>
</section>

<section class="ms-doc-section" markdown="1">
## 2. Alcance de compatibilidad por plataforma

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/start-ecosystem.jpg' | relative_url }}" alt="2. Alcance de compatibilidad por plataforma" loading="lazy">
</figure>

<article class="ms-doc-article" markdown="1">
### macOS · iPad · iPhone (motor compartido MarkSketch)

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/platform_01_mac.jpg' | relative_url }}" alt="macOS · iPad · iPhone (motor compartido MarkSketch)" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- Compatibilidad con **todo Markdown2**, **inclusión de subdocumentos (`![título](./sub.md)`)**, **lectura de tamaño Obsidian `|WxH`** y **exportación compatible con GitHub (gratuita para siempre)**.
- En macOS escritorio incluye además **redimensionado de imágenes por arrastre en Vista previa, barra flotante de columnas, extracción de selección (`⌥⌘E`), división automática y exportación `.md` combinada (`⇧⌘M`)**.

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### Windows (`MarkSketch.Core` C#)

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/platform_02_windows.jpg' | relative_url }}" alt="Windows (MarkSketch.Core C#)" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- Compatibilidad con **Markdown2 esencial** (`w=`, `center`, `shadow`, `rounded`, `caption=`, `:::columns`, `:::callout`, `==`, `$$`, Frontmatter), renderizado de **inclusión de subdocumentos (`![título](./sub.md)`)** y **exportación compatible con GitHub (gratuita para siempre)**.

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### Android (`com.markquill.app.core` Java puro)

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/platform_04_android.jpg' | relative_url }}" alt="Android (com.markquill.app.core Java puro)" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- Compatibilidad con **Markdown2 esencial** (`w=`, `center`, `right`, `shadow`, `border`, `round/radius`, `caption=`, `:::columns`, `:::callout`, `==`, `$$`, Frontmatter) y **exportación compatible con GitHub (gratuita para siempre)**.
- *(La inclusión de subdocumentos `![título](./sub.md)` se ampliará en próximas actualizaciones.)*

</div>
</div>
</article>
</section>

<section class="ms-doc-section" markdown="1">
## 3. Guías detalladas de sintaxis extendida

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/manual_03_syntax.jpg' | relative_url }}" alt="3. Guías detalladas de sintaxis extendida" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

1. [2.1 Tamaño, alineación, proporción y pie de imágenes (`{...}`)]({{ '/es/syntax/extended/01-image-layout.html' | relative_url }})
2. [2.2 Diseño multicolumna (`:::columns` + `|||`)]({{ '/es/syntax/extended/02-columns.html' | relative_url }})
3. [2.3 Bloques destacados (`:::callout`)]({{ '/es/syntax/extended/03-callouts.html' | relative_url }})
4. [2.4 División modular de documentos e inclusión en línea]({{ '/es/syntax/extended/04-includes.html' | relative_url }}) (`![título](./archivo.md)`)
5. [2.5 Resaltador, fórmulas LaTeX, Frontmatter y exportación GitHub]({{ '/es/syntax/extended/05-highlight-math-yaml.html' | relative_url }})
6. [2.6 Diagramas Mermaid offline (6 tipos) e incrustación multimedia `![]()`]({{ '/es/syntax/extended/06-mermaid-youtube.html' | relative_url }})
7. [2.7 Ocho gráficos vectoriales offline (`chart`/`graph`) y acordeón plegable (`:::collapse`)]({{ '/es/syntax/extended/07-charts-collapse.html' | relative_url }})

---

[← Inicio de sintaxis]({{ '/es/syntax/' | relative_url }}) | [Ver sintaxis básica]({{ '/es/syntax/standard/' | relative_url }}) | [Siguiente: 2.1 Tamaño y alineación de imágenes →]({{ '/es/syntax/extended/01-image-layout.html' | relative_url }})

</div>
</section>
