---
layout: docs
title: "5.1 Los 7 formatos de exportación (PDF · PPTX · DOCX · HTML · MD)"
section: "Manual de Usuario"
version: MarkSketch v1.1.1
---

# 5.1 Los 7 formatos de exportación de documentos (Export)

**MarkSketch** te permite exportar cualquier documento Markdown en **7 formatos** adaptados a cada destino y audiencia: **`.md` único combinado · `.md` estándar compatible con GitHub · HTML autónomo · PDF de documento · PDF de diapositivas 16:9 · PowerPoint 16:9 (`.pptx`) · Microsoft Word (`.docx`)** *(motor nativo 100 % sin conexión en macOS, Windows, iOS y Android)*.

- **4 exportaciones básicas gratuitas para siempre**: PDF de documento, HTML autónomo, `.md` compatible con GitHub y `.md` único combinado permanecen **gratuitos de forma permanente y sin límites** incluso después de terminar la prueba de 30 días o una suscripción (en modo solo lectura).
- **Exportación de oficina y presentación (`.pptx` · `.docx` · PDF de diapositivas 16:9)**: Un motor OpenXML puro 100 % sin conexión (sin pandoc, LibreOffice ni Internet) genera archivos editables directamente en Microsoft PowerPoint, Keynote, Google Slides, Word, Pages y Google Docs.

> **Dónde ejecutarlo**:
> - **macOS · Windows**: Barra de menús superior → **Archivo (File) → Exportar (Export)** o mediante la **Paleta de comandos (`⇧⌘K` / `Ctrl+Shift+P`)**.
> - **HUD del modo presentación 16:9**: Haz clic en el botón **`PPTX`** de la barra superior para guardar al instante tu presentación actual como `.pptx`.
> - **iPad · iPhone · Android**: Menú superior Compartir/Más → **Exportar**.

---

{% include manual_figure.html lang="es" key="slides" %}

## 1. Vista rápida de los 7 formatos de exportación

{% include manual_visual.html img="/assets/img/features/course_04_publishing.jpg" caption="Desde un único archivo .md fuente genera 100 % sin conexión 7 salidas profesionales: PowerPoint (.pptx), Word (.docx), PDF de documento, PDF de diapositivas 16:9, HTML autónomo, .md de GitHub y .md combinado." %}

### 1. Markdown único combinado (`.md` · `⇧⌘M`)
- **Nombre predeterminado**: `<documento>_combinado.md`
- **Uso recomendado**: Fusionar en un solo archivo todos los subdocumentos enlazados mediante inclusión conservando intacta la sintaxis extendida Markdown2 para respaldo o intercambio.

### 2. Markdown estándar compatible con GitHub (`.md` · todas las plataformas)
- **Nombre predeterminado**: `<documento>_github.md`
- **Uso recomendado**: Publicar en GitHub `README.md`, Wikis, Notion o visores Markdown estándar sin que se rompa el formato.

### 3. Documento HTML autónomo (`.html` · todas las plataformas / `⇧⌘E`)
- **Nombre predeterminado**: `<documento>.html`
- **Uso recomendado**: Compartir documentos web, comunicados internos o portafolios listos para abrir en cualquier navegador con el tema editorial activo.

### 4. PDF de documento (`.pdf` · todas las plataformas / `⇧⌘P`)
- **Nombre predeterminado**: `<documento>.pdf`
- **Uso recomendado**: Imprimir o distribuir materiales de maquetación fija para alumnos o colegas (incluyendo anotaciones `.mkink`, Mermaid sin conexión y los 8 gráficos vectoriales).

### 5. PDF de diapositivas 16:9 (`.pdf` · Pro o superior)
- **Nombre predeterminado**: `<documento>_slides.pdf`
- **Uso recomendado**: Distribuir el conjunto de diapositivas panorámicas 16:9 del modo presentación (`⌥⌘P`) como un PDF multipágina de entrega.

### 6. Diapositivas PowerPoint 16:9 (`.pptx` · `v1.1.1` 100 % sin conexión en todas las plataformas)
- **Nombre predeterminado**: `<documento>.pptx`
- **Uso recomendado**: Editar, colaborar o entregar tu presentación Markdown directamente en Microsoft PowerPoint, Apple Keynote, Google Slides o LibreOffice Impress.

### 7. Documento de Microsoft Word (`.docx` · `v1.1.1` 100 % sin conexión en todas las plataformas)
- **Nombre predeterminado**: `<documento>.docx`
- **Uso recomendado**: Entregar informes, artículos académicos, contratos o apuntes en formato estándar editable con Microsoft Word, Apple Pages, Google Docs o LibreOffice Writer.

---

## 2. Exportación a PowerPoint 16:9 (`.pptx` · `v1.1.1`)

{% include manual_visual.html img="/assets/img/annotation/promo_annotation_pdf_pptx.jpg" caption="Sin convertidores externos (pandoc ni LibreOffice), el motor OpenXML integrado genera diapositivas PowerPoint 16:9 con tablas, gráficos, imágenes y notas del orador editables." %}

Genera archivos panorámicos 16:9 (`.pptx`) mediante un **motor OpenXML puro 100 % sin conexión**, sin depender de pandoc, LibreOffice, Python ni conexión a Internet. Se abren sin avisos de reparación en PowerPoint, Keynote y Google Slides con todos los textos y formas editables.

### Cómo ejecutarlo (3 accesos)
1. **Archivo → Exportar → Diapositivas PowerPoint 16:9 (`.pptx`)**
2. Buscar `PowerPoint` o `PPTX` en la **Paleta de comandos (`⇧⌘K` / `Ctrl+Shift+P`)**
3. Pulsar el botón **`PPTX`** en el HUD superior del **modo presentación 16:9 (`⌥⌘P`)**

### Elementos Markdown conservados fielmente
- **División de diapositivas y paleta del tema**: Aplica las reglas de división (`---` / `#` / `##` / automático) y la paleta de colores de cualquiera de los 4 temas editoriales.
- **Tablas GFM y bloques de código**: Convertidos en formas de tabla nativas de PowerPoint y cajas de código legibles.
- **Citas `>` multicolores (8 tonos) y bloques plegables `:::collapse`**: Conservados como tarjetas destacadas por color y bloques estructurados.
- **Gráficos sin conexión (` ```chart `) e imágenes locales**: Incluye resumen de datos del gráfico e incrusta imágenes locales en `ppt/media/`.
- **Notas del orador (`<!-- notes: ... -->`)**: Guardadas directamente en el área nativa de notas de diapositiva (`notesSlides`) de PowerPoint.

---

## 3. Exportación a Microsoft Word (`.docx` · `v1.1.1`)

Ensambla paquetes estándar `.docx` mediante un **motor OpenXML nativo 100 % sin conexión** para abrir y editar con estilos nativos en Microsoft Word, Apple Pages, Google Docs y LibreOffice Writer.

### Cómo ejecutarlo (2 accesos)
1. **Archivo → Exportar → Documento de Microsoft Word (`.docx`)**
2. Buscar `Word` o `DOCX` en la **Paleta de comandos (`⇧⌘K` / `Ctrl+Shift+P`)**

### Elementos Markdown conservados fielmente
- **Estilos nativos de esquema de Word (`Heading1`–`Heading6`)**: Mapea los encabezados H1–H6 a estilos nativos para que el Panel de navegación y la Tabla de contenido automática (TOC) funcionen al instante.
- **Formato en línea e hipervínculos clicables**: Negrita, cursiva, tachado, resaltado, código en línea, matemáticas e hipervínculos reales (`https://`, `mailto:`).
- **Tablas GFM y listas con viñetas, numeradas y tareas**: Tablas nativas `<w:tbl>` con sombreado de cabecera y alineación de columnas, listas numeradas de Word y casillas `☑`/`☐`.
- **Citas `>` multicolores (8 tonos), columnas (`:::columns`) y bloques plegables (`:::collapse`)**: Convertidos en cajas sombreadas con borde de color, tablas multicolumna y secciones plegables estructuradas.
- **Conversión automática de gráficos sin conexión (` ```chart `) a tablas de datos**: Presenta los datos de los 8 tipos de gráficos en tablas nativas de Word fáciles de leer.
- **Incrustación proporcional de imágenes locales y fusión de subdocumentos**: Incrusta las imágenes locales respetando su relación de aspecto original en `word/media/` e inlinea automáticamente las referencias `![título](./sub.md)`.

---

## 4. Exportación a Markdown único combinado (`⇧⌘M`)

Expande en un único archivo `.md` un documento modular compuesto por subdocumentos (`![Sección](./sections/01_intro.md)`):

- Recorre recursivamente todas las referencias `![título](./ruta.md)` y las combina dentro del cuerpo principal.
- Limpia automáticamente los bloques YAML Frontmatter (`--- ... ---`) duplicados en subdocumentos y bloquea con seguridad referencias circulares (`A → B → A`).
- Respeta el texto de ejemplo dentro de bloques de código y conserva intacta la sintaxis extendida Markdown2.
- Nunca modifica el documento original ni los subdocumentos: siempre crea un archivo nuevo.

---

{% include manual_figure.html lang="es" key="annotation" %}

## 5. Exportación a Markdown estándar compatible con GitHub

Convierte automáticamente documentos enriquecidos con **Markdown2** e **inclusiones de subdocumentos** en Markdown estándar + HTML compatible que se visualiza impecable en GitHub, Notion y visores genéricos.

### Reglas de conversión automática
- **Inclusión de subdocumentos (`![título](./sub.md)`)** → Se expande recursivamente en un único documento.
- **Acordeón plegable (`:::collapse` / `:::details`)** → Se convierte en `<details><summary>Título</summary> ... </details>` estándar de GitHub.
- **Diseño multicolumna (`:::columns` + `|||`)** → Se transforma en tabla HTML estándar de 2 o 3 columnas.
- **Bloques destacados (`:::callout{tip}` · abreviado `:::tip`)** → Se convierten en la sintaxis oficial de alertas de GitHub (`> [!TIP]`, `> [!NOTE]`, `> [!WARNING]`, etc.).
- **Incrustaciones de YouTube y medios `![]()`** → Se transforman en miniaturas y enlaces clicables listos para GitHub.
- **Imágenes extendidas (`{w=60% center caption="Figura 1"}`)** → Se convierten en etiquetas estándar `<p align="center"><img ...></p>`.
- **Sintaxis de ejemplo dentro de bloques de código** → Se conserva sin alteraciones.

---

## 6. HTML autónomo (`⇧⌘E`), PDF de documento (`⇧⌘P`) y PDF de diapositivas 16:9

### Documento HTML autónomo (`⇧⌘E`)
- Guarda un archivo HTML5 completo con el CSS del tema editorial activo (`Paper Light`, `Midnight Dark`, `Warm Sepia`, `GitHub Clean`), Mermaid sin conexión y los SVG vectoriales de los 8 gráficos incrustados.
- Elimina automáticamente elementos de edición como cursores, asas de redimensionado o números de línea para entregar una página web limpia.

### PDF de documento (`⇧⌘P`)
- Exporta a PDF vectorial de alta resolución respetando el tema activo, columnas y bloques plegables de Markdown2, citas `>` en 8 colores, Mermaid sin conexión, los 8 gráficos vectoriales, fórmulas MathML y tablas.
- **Incluir o excluir anotaciones `.mkink`**: Si la capa de tinta está visible (`⌥⌘H` activado), `⇧⌘P` imprime también resaltadores, flechas y notas; si la ocultas antes de exportar, genera un PDF limpio sin anotaciones.

### PDF de diapositivas 16:9 (Pro o superior · prueba de 30 días)
- Exporta de una sola vez tu deck 16:9 dividido según `---` y encabezados en un PDF horizontal multipágina; al ejecutarlo desde el modo presentación (`⌥⌘P`), puede incluir también tus anotaciones en vivo.

---

## 7. Preguntas frecuentes (FAQ)

### P1. ¿Exportar modifica mi archivo `.md` original?
No. Las 7 exportaciones crean siempre un archivo nuevo en la ubicación que elijas y jamás alteran tu `.md` ni tu `.mkink` original.

### P2. ¿Necesito tener instalado Microsoft Office o pandoc para exportar `.pptx` o `.docx`?
No. MarkSketch incorpora su propio motor OpenXML nativo, por lo que genera `.pptx` y `.docx` 100 % sin conexión sin requerir Office, pandoc ni LibreOffice.

### P3. ¿Puedo exportar mis documentos si expira la prueba o la suscripción?
Sí. MarkSketch nunca bloquea tus documentos locales. Las 4 exportaciones básicas (PDF de documento, HTML autónomo, `.md` compatible con GitHub y `.md` combinado) son gratuitas para siempre y sin restricciones.

---

[← Anterior: 4.3 Ajustes, 8 idiomas y atajos]({{ '/es/start/productivity/03-settings-shortcuts.html' | relative_url }}) | [Inicio del manual]({{ '/es/start/' | relative_url }}) | [Siguiente: 6.1 Inicio de anotación y 8 herramientas vectoriales →]({{ '/es/start/annotation/01-tools-8types.html' | relative_url }})
