---
layout: docs
title: "3.4 Copiado con formato, pegado inteligente y enlaces relativos/nube"
section: "Edición y formato de documentos"
version: MarkSketch v1.1.1
---

# 3.4 Copiado con formato, pegado inteligente y enlaces relativos/en la nube

Estas son las herramientas esenciales cuando necesitas llevar tus documentos de MarkSketch a correo electrónico, mensajería, Word o Notion, importar artículos web a Markdown o conectar decenas de documentos `.md` locales y en la nube como una wiki personal.

---

{% include manual_figure.html lang="es" key="split_sync" %}

<section class="ms-doc-section" markdown="1">
## 1. Copiado con formato (`⌥⌘C` · Rich Copy)

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/thumb_rich_copy_paste.jpg' | relative_url }}" alt="1. Copiado con formato (⌥⌘C · Rich Copy)" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

En lugar de copiar símbolos crudos de Markdown (`#`, `**`, `|---|---|`), copia en el portapapeles **el formato renderizado completo (HTML + RTF + texto plano)**.

</div>

<article class="ms-doc-article" markdown="1">
### Dónde pegarlo directamente

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/thumb_rich_copy_paste.jpg' | relative_url }}" alt="Dónde pegarlo directamente" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **Apple Notas · Apple Mail · Gmail**: Conserva la jerarquía de títulos, negritas, listas, tablas, citas, bloques de código e incluso **fórmulas matemáticas MathML sin conexión (`v1.0.4`)**.
- **Notion · Google Docs · Microsoft Word · Pages**: Las tablas y bloques con formato se convierten de forma natural en tablas y estilos nativos.
- **Selección o documento completo**: Si seleccionas un fragmento y pulsas `⌥⌘C`, solo se copia ese fragmento con formato; sin selección, se copia el documento completo.

</div>
</div>
</article>
</section>

<section class="ms-doc-section" markdown="1">
## 2. Pegado inteligente (`⇧⌥⌘V` · Smart Paste as Markdown)

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/manual_02_editing.jpg' | relative_url }}" alt="2. Pegado inteligente (⇧⌥⌘V · Smart Paste as Markdown)" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

Al usar Pegado inteligente (⇧⌥⌘V) con contenido copiado de páginas web, Notion o Word, MarkSketch lo depura automáticamente a Markdown GFM limpio.

MarkSketch detecta automáticamente qué tipo de contenido hay en tu portapapeles y lo transforma en el Markdown más limpio posible.

</div>

<article class="ms-doc-article" markdown="1">
### 1. HTML de páginas web, Notion o Word → Markdown GFM estándar

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/manual_03_syntax.jpg' | relative_url }}" alt="1. HTML de páginas web, Notion o Word → Markdown GFM estándar" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- Copia un artículo del navegador o una página de Notion y pega con `⇧⌥⌘V`: encabezados (`#`), énfasis (`**`), enlaces, listas, tablas y bloques de código quedan convertidos en Markdown limpio sin ruido HTML.

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### 2. Texto seleccionado + pegar URL → enlace `[texto](URL)` al instante

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/strength_02_live_preview.jpg' | relative_url }}" alt="2. Texto seleccionado + pegar URL → enlace [texto](URL) al instante" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- Con una URL como `https://mark.jiny.app` copiada en el portapapeles, selecciona las palabras `Sitio oficial` en tu documento y pulsa `⇧⌥⌘V`.
- En lugar de sobrescribir el texto, lo envuelve automáticamente como **`[Sitio oficial](https://mark.jiny.app)`**.

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### 3. URL de imagen o imagen en el portapapeles → inserción automática de figura

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/thumb_ai_image_svg.jpg' | relative_url }}" alt="3. URL de imagen o imagen en el portapapeles → inserción automática de figura" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- Si el portapapeles contiene una captura o imagen, la guarda automáticamente en `./img/` e inserta la sintaxis de imagen lista para ajustar tamaño y alineación.

</div>
</div>
</article>
</section>

<section class="ms-doc-section" markdown="1">
## 3. Navegación por enlaces `.md` relativos/subcarpetas y recuperación automática de permisos en la nube (`v1.0.4`)

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/man_cloud_sync.jpg' | relative_url }}" alt="3. Navegación por enlaces .md relativos/subcarpetas y recuperación automática de permisos en la nube (v1.0.4)" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

Conecta tus documentos entre sí como una wiki personal y salta de uno a otro con un solo clic o toque.

</div>

<article class="ms-doc-article" markdown="1">
### Tres tipos de enlaces admitidos

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/man_tab_reorder.jpg' | relative_url }}" alt="Tres tipos de enlaces admitidos" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **URL web externa (`https://...`)**: Abre la página en el navegador predeterminado del sistema.
- **Ancla interna del documento (`#titulo-de-seccion`)**: Desplaza suavemente hasta el encabezado `H1–H6` correspondiente en el documento actual.

</div>
</div>

<div class="ms-doc-article-wide" markdown="1">

- **Enlace Markdown relativo o en subcarpeta (`./capitulo2.md`, `./sub/01_diseno.md#algoritmo`)**:
  - **Modo solo lectura**: Un clic normal (escritorio) o toque (móvil) abre inmediatamente el archivo `.md` destino en una **nueva pestaña de MarkSketch**.
  - **Modo edición**: En escritorio, usa **`⌘ + clic`** (macOS) o **`Ctrl + clic`** (Windows) para abrir el enlace en una nueva pestaña sin interrumpir la edición de texto.

</div>
</article>

<article class="ms-doc-article" markdown="1">
### Recuperación automática de permisos en la nube y detección multilingüe de codificación (`v1.0.4`)

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/man_cloud_sync.jpg' | relative_url }}" alt="Recuperación automática de permisos en la nube y detección multilingüe de codificación (v1.0.4)" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

MarkSketch resuelve automáticamente las limitaciones propias de cada sistema operativo al seguir enlaces `.md` relativos dentro de carpetas externas o unidades en la nube:

- **iCloud Drive (iOS · iPadOS · macOS)**: Si el destino es un marcador `.icloud` aún no descargado localmente, inicia su descarga automática y lo abre en una pestaña. Si necesita acceso a la carpeta padre, basta aprobarla una vez para que todos los enlaces subordinados funcionen sin fricción.

</div>
</div>

<div class="ms-doc-article-wide" markdown="1">

- **Android SAF (Storage Access Framework)**: Cuando abres un archivo suelto sin permiso sobre su carpeta hermana/subcarpeta, muestra automáticamente la hoja de autorización de carpeta y reintenta al instante abrir el enlace en una nueva pestaña en cuanto concedes permiso.
- **Windows OneDrive (Archivos a petición)**: Reintenta de forma automática si un archivo solo en la nube tarda en descargarse, asegurando una carga fiable.
- **Coincidencia automática Unicode NFC/NFD**: Encuentra sin fallos nombres de archivo con tildes o caracteres descompuestos sincronizados entre macOS (NFD) y Windows/Android (NFC).
- **Detección automática de codificación multilingüe**: Además de UTF-8, decodifica correctamente documentos heredados guardados en **UTF-16, CP949, EUC-KR y Shift-JIS** sin caracteres corruptos.

> **Consejo profesional**: Crea un archivo `00_indice_maestro.md` en la raíz de tu proyecto enlazando cada capítulo y subcarpeta (`[Capítulo 1](./01_plan/01-resumen.md)`). Tendrás una base de conocimiento personal ultrarrápida y sin conexión que funciona igual en iCloud, OneDrive y carpetas locales.

[← Anterior: 3.3 Herramientas de enfoque, plegado y 4 temas]({{ '/es/start/editing/03-focus-folding-themes.html' | relative_url }}) | [Inicio del manual]({{ '/es/start/' | relative_url }}) | [Siguiente: 4.1 Paleta de comandos y búsqueda global →]({{ '/es/start/productivity/01-command-palette-search.html' | relative_url }})

</div>
</article>
</section>
