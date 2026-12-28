---
layout: docs
title: "2.7 Ocho gráficos vectoriales sin conexión (chart/graph) y acordeón plegable (:::collapse)"
section: "Guía de sintaxis"
version: MarkSketch v1.1.1
---

# 2.7 Ocho gráficos vectoriales sin conexión (`chart`/`graph`) y acordeón plegable (`:::collapse`)

Desde `v1.1.1`, **todas las plataformas (macOS · Windows · iOS · Android)** incorporan de serie **8 tipos de gráficos de datos vectoriales SVG 100 % sin conexión** (sin Internet ni CDNs de JavaScript) y **bloques plegables tipo acordeón (`:::collapse`)** para organizar explicaciones largas, soluciones, fragmentos de código o preguntas frecuentes.

<section class="ms-doc-section" markdown="1">
## 1. Ocho gráficos vectoriales sin conexión (` ```chart ` / ` ```graph `)

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/strength_04_charts_media.jpg' | relative_url }}" alt="1. Ocho gráficos vectoriales sin conexión ( chart / graph )" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

Escribe tus datos en formato clave-valor conciso dentro de un bloque ` ```chart ` o ` ```graph `, y el motor nativo de MarkSketch lo dibuja al instante como **gráfico vectorial SVG 100 % sin conexión**.

- **Menú dedicado Chart en la barra de formato**: Inserta en un clic cualquiera de las 8 plantillas desde el desplegable de gráficos de la barra superior.
- **Edición en línea desde Vista previa (Editar / Aplicar)**: Haz clic en **Editar (Edit)** en la esquina superior derecha del gráfico para modificar los datos sin cambiar a modo Código y pulsa **Aplicar (Apply)** para actualizar al instante.
- **Temas y exportación totalmente sincronizados**: Adapta automáticamente su paleta a los 4 temas claros/oscuros y se conserva al exportar a **HTML autónomo, PDF de documento, presentación 16:9, PowerPoint (`.pptx`) y Microsoft Word (`.docx`, convertido en tabla de datos nativa)**.

</div>

<article class="ms-doc-article" markdown="1">
### Los 8 tipos de gráficos disponibles

<div class="ms-doc-article-wide" markdown="1">

#### 1. Barras verticales (`type: bar`) — Comparación simple o multiserie agrupada

````markdown
```chart
type: bar
title: Quarterly Performance
xLabel: Quarter
yLabel: Score
labels: Q1, Q2, Q3, Q4
series:
  - Actual: 68, 82, 91, 108
  - Target: 65, 78, 88, 100
```
````

#### 2. Barras horizontales (`type: hbar`) — Comparativa de benchmarks y rankings

````markdown
```chart
type: hbar
title: Model Benchmark Comparison
xLabel: Accuracy (%)
data:
  Model A: 94.2
  Model B: 89.6
  Model C: 84.1
  Baseline: 76.5
```
````

#### 3. Gráfico de líneas (`type: line`) — Tendencias en series temporales

````markdown
```chart
type: line
title: Monthly Active Users
xLabel: Month
yLabel: Users (K)
labels: Jan, Feb, Mar, Apr, May, Jun
series:
  - macOS: 12, 18, 25, 34, 46, 58
  - Windows: 9, 14, 21, 29, 38, 49
```
````

#### 4. Gráfico de áreas (`type: area`) — Evolución acumulada y volumen

````markdown
```chart
type: area
title: Cumulative Documents Created
xLabel: Week
yLabel: Documents
labels: W1, W2, W3, W4, W5, W6
series:
  - Notes: 15, 32, 54, 80, 112, 148
  - Slides: 5, 14, 26, 40, 58, 79
```
````

#### 5. Gráfico circular (`type: pie`) — Porcentajes por categoría con leyenda

````markdown
```chart
type: pie
title: Platform Share
data:
  macOS: 42
  Windows: 28
  iPadOS: 18
  Android: 12
```
````

#### 6. Gráfico de anillo (`type: donut`) — Total central destacado y leyenda

````markdown
```chart
type: donut
title: Research Time Breakdown
data:
  Writing: 40
  Experiments: 30
  Reading: 20
  Presentation: 10
```
````

#### 7. Gráfico radar (`type: radar`) — Comparativa multieje y multiserie

````markdown
```chart
type: radar
title: System Evaluation
labels: Speed, Accuracy, Usability, Offline, Security
series:
  - v1.1: 92, 95, 90, 100, 96
  - v1.0: 78, 84, 80, 90, 85
```
````

#### 8. Diagrama de dispersión (`type: scatter`) — Distribución por coordenadas `(x, y)`

````markdown
```chart
type: scatter
title: Latency vs Quality
xLabel: Latency (ms)
yLabel: MOS Score
series:
  - Fast Model: (18, 4.1), (25, 4.3), (34, 4.5), (42, 4.6)
  - Large Model: (55, 4.7), (70, 4.8), (85, 4.85)
```
````

</div>
</article>
</section>

<section class="ms-doc-section" markdown="1">
## 2. Acordeón plegable de Markdown2 (`:::collapse` / `:::details`)

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/syntax_extended_banner.jpg' | relative_url }}" alt="2. Acordeón plegable de Markdown2 (:::collapse / :::details)" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

Oculta explicaciones extensas, respuestas a ejercicios, registros de código o preguntas frecuentes en bloques desplegables que el lector abre solo cuando lo necesita.

</div>

<article class="ms-doc-article" markdown="1">
### Las 3 sintaxis admitidas

<div class="ms-doc-article-wide" markdown="1">

```markdown
<!-- 1. Sintaxis abreviada concisa (cerrada por defecto) -->
:::collapse Ver solución del ejercicio
La respuesta correcta es **42**. Dentro puedes incluir listas, tablas, fórmulas, bloques de código o cualquier elemento Markdown.
:::

<!-- 2. Sintaxis con atributos entre llaves (usa open para iniciar desplegado) -->
:::collapse{title="Explicación detallada de arquitectura" open}
- Con el atributo `open`, el bloque aparece desplegado al abrir el documento.
- Haz clic en la cabecera desde Vista previa para abrirlo o cerrarlo cuando quieras.
:::

<!-- 3. Alias :::details -->
:::details Referencias y fuentes
Para quienes prefieren la convención HTML `<details>`, el alias `:::details` funciona de forma idéntica.
:::
```

</div>
</article>

<article class="ms-doc-article" markdown="1">
### Edición WYSIWYG, ida y vuelta sin pérdida y exportación compatible

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/git/promo_git_github_sync.jpg' | relative_url }}" alt="Edición WYSIWYG, ida y vuelta sin pérdida y exportación compatible" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **Alternancia con clic y edición directa en Vista previa**: Despliega o contrae el bloque haciendo clic en su título; al desbloquear la edición puedes modificar tanto el encabezado como el cuerpo interior directamente en Vista previa.

</div>
</div>

<div class="ms-doc-article-wide" markdown="1">

- **Ida y vuelta sin pérdida (Lossless Round-Trip)**: Al editar y guardar desde Vista previa se conservan intactos la sintaxis original (`:::collapse`, `:::collapse{title="..." open}` o `:::details`) y su estado `open`.
- **Conversión automática compatible con GitHub**: Al exportar a **Markdown estándar compatible con GitHub (`.md`)**, se transforma automáticamente en `<details><summary>Título</summary> ... </details>` listo para GitHub y Notion.
- **Conservación en PowerPoint (`.pptx`), Word (`.docx`), PDF y HTML**: El título y contenido del bloque plegable se preservan de forma estructurada en todas las exportaciones.

[← Anterior: 2.6 Diagramas Mermaid e incrustación multimedia]({{ '/es/syntax/extended/06-mermaid-youtube.html' | relative_url }}) | [Resumen de sintaxis extendida]({{ '/es/syntax/extended/' | relative_url }}) | [Siguiente: Anotación vectorial `.mkink` →]({{ '/es/annotation/' | relative_url }})

</div>
</article>
</section>
