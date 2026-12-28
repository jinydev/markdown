---
layout: docs
title: "1.3 Enlaces, imágenes, tablas GFM e inserción desde Excel/CSV"
section: "Guía de sintaxis"
version: MarkSketch v1.1.1
---

# 1.3 Enlaces, imágenes básicas y tablas (GFM Table)

<section class="ms-doc-section" markdown="1">
## 1. Enlaces en línea (`[texto](URL)`) — Compatibilidad completa

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/thumb_rich_copy_paste.jpg' | relative_url }}" alt="1. Enlaces en línea ([texto](URL)) — Compatibilidad completa" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

Escribe el texto visible entre corchetes y la URL o ruta relativa de archivo entre paréntesis:

```markdown
[Repositorio de MarkSketch en GitHub](https://github.com/jinydev/markquill_for_mac)
```

[Repositorio de MarkSketch en GitHub](https://github.com/jinydev/markquill_for_mac)

- **Atajo**: `⌘K` / `Ctrl+K` (icono de enlace en la barra de formato).
- **Seguridad (protección XSS)**: Los esquemas peligrosos como `javascript:` y `vbscript:` se bloquean automáticamente (`#`) al renderizar.
- **Nota**: Los enlaces por referencia (`[enlace][id]`) y autoenlaces entre ángulos (`<https://...>`) no están soportados; utiliza siempre enlaces en línea.

</div>
</section>

<section class="ms-doc-section" markdown="1">
## 2. Imágenes básicas (`![texto alternativo](ruta)`) — Compatibilidad completa

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/thumb_ai_image_svg.jpg' | relative_url }}" alt="2. Imágenes básicas (![texto alternativo](ruta)) — Compatibilidad completa" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

Antepón un signo de exclamación (`!`) a la sintaxis de enlace para insertar una imagen:

```markdown
![Texto alternativo](./img/sample.png)
![Imagen externa](https://example.com/logo.png)
![]()
```

- **Atajo y pegado directo**: Pulsa `⇧⌘I` para elegir un archivo de imagen o **pega desde el portapapeles (`⌘V` / `Ctrl+V`)** para guardarla automáticamente en `./img/` e insertar su ruta relativa.
- **Marcador de imagen vacío**: Escribir `![]()` muestra en Vista previa un marcador clicable para seleccionar una imagen con un clic.
- **Carga segura de rutas locales**: Las rutas relativas `./img/...` se cargan de forma segura mediante el esquema interno de MarkSketch (`markquill-local://`).
- **Control de tamaño, alineación y pie de figura**: Para definir ancho, alineación izquierda/centro/derecha, relación de aspecto (`16:9`), borde, sombra o pie de figura, consulta [2.1 Tamaño, alineación, proporción y pie de imágenes]({{ '/es/syntax/extended/01-image-layout.html' | relative_url }}).
- **Incrustación multimedia unificada `![]()` (`v1.1.1`)**: Usando esta misma sintaxis `![]()` con URLs de YouTube, vídeos externos o locales (`.mp4`, `.webm`, `.mov`, `.m4v`, `.ogv`) o archivos de audio (`.mp3`, `.wav`, `.m4a`, `.ogg`, `.aac`, `.flac`, `.opus`), MarkSketch los reproduce con reproductor HTML5 nativo y streaming local Byte-Range. Consulta [2.6 Diagramas Mermaid e incrustación multimedia `![]()`]({{ '/es/syntax/extended/06-mermaid-youtube.html' | relative_url }}).

</div>
</section>

<section class="ms-doc-section" markdown="1">
## 3. Tablas (GFM Tables) — Compatibilidad completa

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/thumb_syntax_tables_excel.jpg' | relative_url }}" alt="3. Tablas (GFM Tables) — Compatibilidad completa" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

Construye tablas con barras verticales (`|`) y guiones (`-`), y define la alineación de cada columna colocando dos puntos (`:`) en la fila separadora:

- **`:---` (o `---`)**: Alineación izquierda (predeterminada)
- **`:---:`**: Alineación centrada
- **`---:`**: Alineación derecha

```markdown
| Función | Atajo | Ejemplo de alineación |
|:---|:---:|---:|
| Guardar | `⌘S` | 100 % |
| Deshacer | `⌘Z` | 150 pasos |
| Recargar | `⇧⌘R` | Detección en vivo |
```

**Resultado renderizado:**

| Función | Atajo | Ejemplo de alineación |
|:---|:---:|---:|
| Guardar | `⌘S` | 100 % |
| Deshacer | `⌘Z` | 150 pasos |
| Recargar | `⇧⌘R` | Detección en vivo |

- Dentro de las celdas puedes usar libremente **negrita**, *cursiva*, `código en línea`, enlaces y demás formato en línea.

</div>

<article class="ms-doc-article" markdown="1">
### 3.1 Inserción automática sin conexión desde Excel (`.xlsx`), CSV y TSV (`v1.1.1`)

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/thumb_syntax_tables_excel.jpg' | relative_url }}" alt="3.1 Inserción automática sin conexión desde Excel (.xlsx), CSV y TSV (v1.1.1)" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

Convierte hojas de cálculo Excel o archivos CSV en tablas Markdown 100 % sin conexión sin teclear manualmente una sola barra vertical `|` *(compatible en macOS, Windows, iOS y Android)*.

1. Haz clic en el **icono de tabla** en la barra de formato superior → **`Insertar tabla desde Excel (.xlsx) / CSV...`** *(o haz clic derecho directamente sobre un archivo `.xlsx`, `.csv` o `.tsv` en el explorador izquierdo)*.

</div>
</div>

<div class="ms-doc-article-wide" markdown="1">

2. Ajusta en la vista previa en vivo la **selección de hoja** (soporte multihoja `.xlsx`), **usar la primera fila como encabezado**, **alinear automáticamente columnas numéricas a la derecha (`---:`)** y el **máximo de filas a insertar**.
3. Pulsa **`Insertar tabla`** para insertar en la posición del cursor una tabla GFM limpiamente escapada (`|` → `\|`, saltos de línea → `<br>`).
   - Detecta automáticamente sin corrupción de caracteres tanto **CSV UTF-8 con BOM** como archivos **CSV CP949 / EUC-KR** exportados desde Excel en Windows.
{: start="2"}

[← Anterior: 1.2 Listas, tareas y citas]({{ '/es/syntax/standard/02-lists-quotes.html' | relative_url }}) | [Resumen de sintaxis básica]({{ '/es/syntax/standard/' | relative_url }}) | [Siguiente: 1.4 Bloques de código y HTML →]({{ '/es/syntax/standard/04-code-html.html' | relative_url }})

</div>
</article>
</section>
