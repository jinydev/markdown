---
layout: docs
title: "6.5 Visor PDF de solo lectura, anotación multipágina .pdf.mkink y presentación 16:9"
section: "Manual de Usuario"
version: MarkSketch v1.1.1
---

# 6.5 Visor PDF de solo lectura, anotación multipágina `.pdf.mkink` y presentación 16:9 (`v1.1.0`)

A partir de MarkSketch **v1.1.0** (en las 4 familias de plataformas: macOS, Windows, iPadOS/iOS y Android), puedes abrir directamente dentro de la app los **archivos `.pdf` de artículos académicos, libros de texto y diapositivas** de tu carpeta de proyecto, añadir **anotaciones vectoriales multipágina `.pdf.mkink` que nunca modifican el PDF original** y pasar a una **presentación PDF 16:9** sin cambiar de programa.

> **Principio de diseño (solo lectura · protección del original)**: La misión de MarkSketch es ser un estudio de creación Markdown. Por eso no altera el contenido interno del PDF (no borra texto ni combina páginas) y **mantiene el archivo `.pdf` original intacto en modo solo lectura**. Todos los subrayados, resaltados y notas se almacenan como vectores en un archivo secundario independiente (`.pdf.mkink`).

<section class="ms-doc-section" markdown="1">
## 1. Apertura de archivos PDF y visor de solo lectura

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/feat_showcase_pdf_ink.jpg' | relative_url }}" alt="1. Apertura de archivos PDF y visor de solo lectura" loading="lazy">
</figure>

<article class="ms-doc-article" markdown="1">
### Cuatro formas de abrir un PDF

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/man_explorer_drag.jpg' | relative_url }}" alt="Cuatro formas de abrir un PDF" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

1. **Explorador del espacio de trabajo**: Haz clic en cualquier archivo `.pdf` (identificado con insignia roja PDF) en el árbol izquierdo.
2. **Enlace interno en un documento Markdown**: Haz clic en enlaces relativos dentro de tus apuntes `.md`, como `[Artículo de referencia](./papers/paper01.pdf)`.

</div>
</div>

<div class="ms-doc-article-wide" markdown="1">

3. **Atajo Abrir (`⌘O` / `Ctrl+O`)**: Selecciona cualquier archivo `.pdf` desde el diálogo de archivos.
4. **Desde el gestor de archivos del sistema**: Abre un `.pdf` con MarkSketch desde Finder, Explorador de Windows, Archivos de iOS/iPadOS o el gestor de Android *(en escritorio, al abrir un `.pdf` suelto, te propondrá una vez añadir su carpeta al espacio de trabajo)*.
{: start="3"}

</div>
</article>

<article class="ms-doc-article" markdown="1">
### Barra de control superior dedicada a PDF (en 8 idiomas)

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/strength_06_ai_global.jpg' | relative_url }}" alt="Barra de control superior dedicada a PDF (en 8 idiomas)" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **Insignia de solo lectura (`Solo lectura`)**: En las pestañas PDF se ocultan automáticamente la barra de formato Markdown y los modos `Código`/`Dividido`, aplicando protección de solo lectura.
- **Navegación de páginas (`◀ Actual / Total ▶`)**: Recorre páginas mediante desplazamiento continuo o saltando con los botones.

</div>
</div>

<div class="ms-doc-article-wide" markdown="1">

- **Esquema / Índice (`Esquema` · macOS · iPad/iPhone · Android)**: Abre los marcadores internos del PDF en un panel emergente para saltar en un clic a cualquier capítulo o sección.
- **Búsqueda de texto (`⌘F` · macOS · iPad/iPhone)**: Busca texto dentro del contenido del PDF y salta directamente a las coincidencias.
- **Control de zoom (`-` · `%` · `+` · `Ajustar`)**: Amplía, reduce o ajusta la página al ancho de la ventana.
- **Exportar copia PDF con anotaciones**: Guarda una copia independiente para compartir (`<archivo>_annotated.pdf`) que incluye tus trazos `.pdf.mkink` sin tocar el PDF original.
- **Abrir en app externa**: Pasa el archivo al instante al visor PDF predeterminado del sistema (Vista Previa, Edge, Acrobat, etc.).

</div>
</article>
</section>

<section class="ms-doc-section" markdown="1">
## 2. Anotación multipágina no destructiva `.pdf.mkink` v2

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/man_mkink_sidecar.jpg' | relative_url }}" alt="2. Anotación multipágina no destructiva .pdf.mkink v2" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

Sin alterar el PDF original, los trazos vectoriales de cada página se guardan aparte en un archivo secundario .pdf.mkink compatible al 100 % entre las 4 plataformas.

Mientras los documentos Markdown son una sola página continua y usan `<documento>.mkink` (v1), los PDF tienen múltiples páginas y a menudo conviven con un `.md` homónimo en la misma carpeta. Para mantener ambos completamente separados sin colisiones existe el **formato `.pdf.mkink` v2**:

```text
seminario_investigacion/
├── 01_resumen_paper.md            ← Documento Markdown
├── 01_resumen_paper.mkink         ← Anotación de Markdown (v1)
├── 01_resumen_paper.pdf           ← PDF original (nunca se modifica)
└── 01_resumen_paper.pdf.mkink     ← Anotación multipágina del PDF (v2 · sin conflictos)
```

</div>

<article class="ms-doc-article" markdown="1">
### Claves del formato `.pdf.mkink` v2

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/feat_showcase_pdf_ink.jpg' | relative_url }}" alt="Claves del formato .pdf.mkink v2" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **Coordenadas normalizadas por página (`0.0 ~ 1.0`)**: Cada página (`"0"`, `"1"`, `"2"`...) guarda sus trazos vectoriales como coordenadas proporcionales respecto a la esquina superior izquierda. Aunque cambies de resolución, zoom o **compartas el archivo entre macOS, Windows, iPad, iPhone y Android, cada subrayado y resaltado encaja con precisión exacta**.

</div>
</div>

<div class="ms-doc-article-wide" markdown="1">

- **Modo exclusivo para lápiz óptico y las 8 herramientas vectoriales**: Compatible con **Apple Pencil** (iPad), **S-Pen** (Galaxy Tab) y **Surface Pen** (Windows). Pulsa el botón **`Anotar`** para usar toda la barra de anotación (bolígrafo, resaltador con mezcla Multiply, línea, flecha, rectángulo, elipse, nota de texto, borrador, ajuste con `Shift`, deshacer/rehacer y borrar todo).
- **Autoguardado y sincronización en el explorador**: Se guarda automáticamente en `.pdf.mkink` al instante; al renombrar, mover o eliminar el PDF desde el espacio de trabajo, su `.pdf.mkink` se gestiona en paralelo. Si borras todas las anotaciones, el archivo `.pdf.mkink` vacío se elimina automáticamente.

</div>
</article>
</section>

<section class="ms-doc-section" markdown="1">
## 3. Modo de presentación PDF 16:9 (`⌥⌘P` / `Presentar`)

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/feat_showcase_slides_studio.jpg' | relative_url }}" alt="3. Modo de presentación PDF 16:9 (⌥⌘P / Presentar)" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

En el modo presentación PDF 16:9, las páginas verticales se ajustan con nitidez al ancho de pantalla permitiendo desplazarse y anotar en directo.

Para seminarios de artículos, clases con libros PDF o presentaciones de diapositivas PDF, puedes lanzar el mismo **estudio de presentación 16:9** directamente desde cualquier pestaña PDF.

</div>

<article class="ms-doc-article" markdown="1">
### 1 página = 1 diapositiva con ajuste inteligente al ancho y desplazamiento fluido

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/thumb_kbd_scroll.jpg' | relative_url }}" alt="1 página = 1 diapositiva con ajuste inteligente al ancho y desplazamiento fluido" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **Documentos verticales (artículos A4, dos columnas, libros PDF)**: Para evitar letras diminutas en pantallas 16:9, cada página **se amplía al 100 % del ancho de pantalla** y puedes **desplazarte suavemente arriba y abajo** con trackpad, rueda del ratón o teclas `↑`/`↓` mientras explicas.
- **PDF panorámicos de diapositivas (16:9)**: Se muestran centrados y ajustados a pantalla completa sin márgenes desaprovechados.

</div>
</div>

<div class="ms-doc-article-wide" markdown="1">

- **Anotaciones `.pdf.mkink` existentes + capa de tinta en directo**: Tus subrayados previos en `.pdf.mkink` se desplazan junto a la página como fondo, y cualquier puntero láser, bolígrafo, resaltador o flecha dibujado en directo queda sincronizado 1:1 con el desplazamiento.
- **Herramientas compartidas del estudio de presentación**:
  - **`←` / `→` · `Espacio`**: Avanzar o retroceder página (iniciando desde la página PDF actual).
  - **`G`**: Cuadrícula de miniaturas de todas las páginas para saltar en un clic.
  - **`K`**: Cambiar a **Pizarra · Pizarra blanca · Cuadrícula** independiente.
  - **`R` / `M` (macOS)**: Grabar y fusionar la presentación del PDF —incluyendo desplazamiento, tinta en vivo y pizarra— en un **vídeo de clase MP4 1080p/4K**.

[← Anterior: 6.4 Presentación 16:9 y estudio MP4]({{ '/es/start/annotation/04-slides-mp4.html' | relative_url }}) | [Inicio del manual]({{ '/es/start/' | relative_url }}) | [Siguiente: 7.1 Inicialización Git, Diff y Staging →]({{ '/es/start/git/01-init-diff-staging.html' | relative_url }})

</div>
</article>
</section>
