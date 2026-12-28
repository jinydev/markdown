---
layout: docs
title: "2.4 División modular de documentos e inclusión en línea (![Título](./archivo.md))"
section: "Guía de sintaxis"
version: MarkSketch v1.1.1
---

# 2.4 División modular de documentos e inclusión en línea (`![Título](./archivo.md)`)

Una extensión única de MarkSketch que te permite dividir cursos extensos, documentación técnica o libros en múltiples archivos `.md` independientes, mientras los **visualizas y exportas unidos en línea como un único documento completo** desde tu archivo maestro.

> **Estado de compatibilidad por plataforma**:
> - **macOS**: Compatibilidad total (renderizado en línea · extracción de selección `⌥⌘E` · división automática por `##` · controles de tarjeta en línea · exportación combinada `.md` `⇧⌘M`).
> - **iPad · iPhone**: Renderizado en línea mediante el motor compartido MarkSketch, esquema unificado y protección contra referencias circulares.
> - **Windows**: Renderizado en línea de `![Título](./sub.md)` y fusión automática al exportar a HTML autónomo o Markdown compatible con GitHub.
> - **Android**: Actualmente no disponible *(previsto para próximas actualizaciones)*.

<section class="ms-doc-section" markdown="1">
## 1. Sintaxis básica

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/strength_01_local_tabs.jpg' | relative_url }}" alt="1. Sintaxis básica" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

Escribe en una línea independiente una ruta a un archivo `.md`, `.markdown` o `.mkd` con la misma forma que una imagen (`![...]`), y MarkSketch **incrustará y renderizará en línea** todo el contenido de ese archivo justo ahí:

```markdown
# Curso completo de MarkSketch

![Capítulo 1. Primeros pasos](./chapters/01_intro.md)

![Capítulo 2. Sintaxis esencial](./chapters/02_syntax.md)

![Capítulo 3. Proyecto práctico](./chapters/03_project.md)
```

- Nunca entra en conflicto con imágenes normales (`![Figura](./img/a.png)`): solo actúa como inclusión de documento cuando la extensión es `.md`, `.markdown` o `.mkd`.

</div>
</section>

<section class="ms-doc-section" markdown="1">
## 2. Flujo de trabajo para dividir y combinar documentos

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/man_explorer_drag.jpg' | relative_url }}" alt="2. Flujo de trabajo para dividir y combinar documentos" loading="lazy">
</figure>

<article class="ms-doc-article" markdown="1">
### 1. Extraer un bloque seleccionado a un archivo separado (`⌥⌘E`)

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/thumb_rich_copy_paste.jpg' | relative_url }}" alt="1. Extraer un bloque seleccionado a un archivo separado (⌥⌘E)" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

1. Selecciona las líneas o bloques que deseas separar en Código o Vista previa.
2. Haz **clic derecho → `Extraer selección a archivo Markdown separado e incluir...`** (o pulsa **`⌥⌘E`**).
3. Se crea el nuevo archivo `.md` en la ubicación elegida y la selección original se sustituye automáticamente por `![Título](./nuevo-archivo.md)`.

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### 2. Insertar un subdocumento en línea

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/man_explorer_drag.jpg' | relative_url }}" alt="2. Insertar un subdocumento en línea" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- Elige un archivo `.md` existente desde el **menú de división/combinación** en la barra de formato, o
- Haz **clic derecho sobre un `.md`** en el explorador izquierdo → **`Incluir como enlace en el documento actual`** para insertar de inmediato su referencia relativa.

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### 3. División automática por encabezados (`##`)

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/thumb_syntax_headings_format.jpg' | relative_url }}" alt="3. División automática por encabezados (##)" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- En **Formato → Dividir y combinar documentos → Dividir automáticamente en archivos por encabezados (##)...**, MarkSketch genera en lote un archivo por cada sección `##` (`01_titulo.md`, `02_titulo.md`, ...) y deja el documento maestro organizado con todas las inclusiones.

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### 4. Controles de tarjeta en línea en Vista previa

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/strength_02_live_preview.jpg' | relative_url }}" alt="4. Controles de tarjeta en línea en Vista previa" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

Cada subdocumento incrustado muestra una barra discreta superior con acciones de un clic:

- **`Contraer / Expandir`**: Pliega temporalmente un subdocumento extenso.
- **`Abrir`**: Salta directamente a editar ese archivo `.md` hijo.
- **`Fusionar en el documento`**: Incorpóralo de vuelta al cuerpo real del documento maestro en esa posición.
- **`Crear archivo nuevo`**: Si escribiste una ruta que aún no existe en disco, crea el nuevo `.md` con un clic.

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### 5. Fusión masiva y exportación en archivo único

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/thumb_pptx_docx_export.jpg' | relative_url }}" alt="5. Fusión masiva y exportación en archivo único" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- Para unir permanentemente el archivo maestro actual: **Formato → Dividir y combinar documentos → Fusionar todos los subdocumentos en el cuerpo**.
- Para conservar tu estructura modular y generar un `.md` único aparte: **Archivo → Exportar → Exportar como Markdown único combinado (`⇧⌘M`)** *(consulta [5.1 Los 7 formatos de exportación]({{ '/es/start/export/01-export-formats.html' | relative_url }}))*.

</div>
</div>
</article>
</section>

<section class="ms-doc-section" markdown="1">
## 3. Protecciones automáticas

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/thumb_autosave_lock.jpg' | relative_url }}" alt="3. Protecciones automáticas" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

- **Bloqueo de referencias circulares**: Detecta y detiene de forma segura inclusiones cíclicas como `A.md → B.md → A.md`.
- **Límite de profundidad de anidación**: Permite hasta 5 niveles de anidación para evitar recursión infinita.
- **Ocultación de YAML Frontmatter duplicado**: Los metadatos `--- ... ---` de los subdocumentos se ocultan automáticamente para no interrumpir la lectura.
- **Resolución automática de imágenes relativas**: Las imágenes `./img/...` referenciadas dentro de subcarpetas se resuelven sin romperse desde el documento maestro.
- **Esquema unificado**: Los encabezados (`#` a `######`) de los subdocumentos incluidos aparecen integrados en el Esquema izquierdo (`⌃⌘2`).

---

[← Anterior: 2.3 Bloques destacados]({{ '/es/syntax/extended/03-callouts.html' | relative_url }}) | [Resumen de sintaxis extendida]({{ '/es/syntax/extended/' | relative_url }}) | [Siguiente: 2.5 Resaltador, fórmulas matemáticas y Frontmatter →]({{ '/es/syntax/extended/05-highlight-math-yaml.html' | relative_url }})

</div>
</section>
