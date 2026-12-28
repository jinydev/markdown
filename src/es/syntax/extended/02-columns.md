---
layout: docs
title: "2.2 Diseño multicolumna (:::columns)"
section: "Guía de sintaxis"
version: MarkSketch v1.1.1
---

# 2.2 Diseño multicolumna (`:::columns{...}` + `|||`)

Supera la limitación vertical del Markdown tradicional creando **diseños divididos de 2 a 4 columnas** sin escribir etiquetas HTML `<div>` complejas.  
Es ideal para colocar **imagen o código a la izquierda y explicación a la derecha**, realizar **comparativas en 2 columnas** o diseñar **tarjetas de resumen en 3 columnas**.

<section class="ms-doc-section" markdown="1">
## 1. Estructura básica y sintaxis abreviada

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/thumb_syntax_columns_layout.jpg' | relative_url }}" alt="1. Estructura básica y sintaxis abreviada" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

Envuelve el bloque completo entre `:::columns` y `:::`, y separa cada columna con una línea independiente `|||`. Además del formato con llaves `{...}`, también se admite la **sintaxis abreviada sin llaves (`:::columns ratio=4:6 divider`)**.

```markdown
:::columns{atributos}
Contenido de la primera columna (admite títulos, párrafos, imágenes, listas y código)
|||
Contenido de la segunda columna
:::

<!-- Sintaxis abreviada (sin llaves · macOS) -->
:::columns ratio=4:6 divider
Contenido de la columna izquierda
|||
Contenido de la columna derecha
:::
```

---

> **Compatibilidad por plataforma**: `:::columns` + `|||`, `ratio=` y `card` son compatibles en **las 4 plataformas** (`divider` en macOS, iPad/iPhone y Android; `gap=` en macOS, iPad/iPhone y Windows). La barra flotante interactiva de Vista previa (sección 4) y los atributos `valign`/`stack` son funciones del motor **macOS (MarkSketch)**.

</div>
</section>

<section class="ms-doc-section" markdown="1">
## 2. Lista de atributos compatibles

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/syntax_extended_banner.jpg' | relative_url }}" alt="2. Lista de atributos compatibles" loading="lazy">
</figure>

<article class="ms-doc-article" markdown="1">
### Atributos esenciales en todas las plataformas

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/thumb_syntax_columns_layout.jpg' | relative_url }}" alt="Atributos esenciales en todas las plataformas" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **`ratio=<proporción>` (abreviado `r=<proporción>`)**: Define la proporción relativa de ancho de cada columna (p. ej. `ratio=4:6`, `ratio=3:7`, `ratio=1:2:1`; si se omite, divide en partes iguales).
- **`card`**: Envuelve cada columna como una tarjeta limpia con fondo sutil y borde.

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### Atributos de estilo, espaciado y diseño adaptable

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/thumb_themes_four.jpg' | relative_url }}" alt="Atributos de estilo, espaciado y diseño adaptable" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **`divider`** *(macOS · iPad/iPhone · Android)*: Dibuja una línea divisoria vertical de 1px entre columnas.
- **`gap=<px>`** *(macOS · iPad/iPhone · Windows)*: Ajusta la separación entre columnas (p. ej. `gap=16`, `gap=28`; predeterminado `24px`).
- **`valign=<alineación>` (`top`, `middle`, `bottom`)** *(macOS · iPad/iPhone)*: Controla la alineación vertical entre columnas (predeterminado `top`).

</div>
</div>

<div class="ms-doc-article-wide" markdown="1">

- **`stack=<px>`** *(macOS · iPad/iPhone)*: Define el ancho umbral a partir del cual las columnas se apilan verticalmente en ventanas estrechas o móviles (predeterminado `560px`).

</div>
</article>
</section>

<section class="ms-doc-section" markdown="1">
## 3. Ejemplos prácticos

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/feature_preview_split.jpg' | relative_url }}" alt="3. Ejemplos prácticos" loading="lazy">
</figure>

<article class="ms-doc-article" markdown="1">
### Ejemplo A: Comparativa en 2 columnas (`ratio=5:5 divider`)

<div class="ms-doc-article-wide" markdown="1">

```markdown
:::columns{ratio=5:5 divider}
#### Método tradicional (HTML sin procesar)
Obliga a escribir etiquetas `<div>` complejas y estilos en línea que GitHub elimina al renderizar.
|||
#### Enfoque Markdown2 de MarkSketch
Solo con `:::columns` y `|||` divides columnas limpiamente con exportación automática compatible con GitHub.
:::
```

**Renderizado en MarkSketch:**
<div class="row g-0 border rounded-3 p-3 my-3 bg-white">
  <div class="col-md-6 pe-md-3 border-end-md">
    <h6 class="fw-bold text-dark">Método tradicional (HTML sin procesar)</h6>
    <p class="small text-secondary mb-0">Obliga a escribir etiquetas <code>&lt;div&gt;</code> complejas y estilos en línea que GitHub elimina al renderizar.</p>
  </div>
  <div class="col-md-6 ps-md-3 mt-3 mt-md-0" style="border-left: 1px solid #e2e8f0;">
    <h6 class="fw-bold text-dark">Enfoque Markdown2 de MarkSketch</h6>
    <p class="small text-secondary mb-0">Solo con <code>:::columns</code> y <code>|||</code> divides columnas limpiamente con exportación automática compatible con GitHub.</p>
  </div>
</div>

</div>
</article>

<article class="ms-doc-article" markdown="1">
### Ejemplo B: Imagen + explicación en 2 columnas (`ratio=4:6 middle gap=28`)

<div class="ms-doc-article-wide" markdown="1">

```markdown
:::columns{ratio=4:6 middle gap=28}
![Arquitectura del sistema](./img/arch.png){w=100% round shadow}
|||
### Resumen de arquitectura
- A la izquierda coloca diagramas o capturas de pantalla.
- Con `middle`, el texto de la derecha se centra verticalmente respecto a la imagen.
:::
```

</div>
</article>

<article class="ms-doc-article" markdown="1">
### Ejemplo C: 3 tarjetas de resumen (`card gap=16`)

<div class="ms-doc-article-wide" markdown="1">

```markdown
:::columns{card gap=16}
#### 1. Escritura
Edita directamente en Vista previa e inserta columnas desde la barra de formato.
|||
#### 2. Modularización
Divide documentos extensos con inclusiones `![Capítulo](./ch1.md)`.
|||
#### 3. Control de versiones
Inspecciona Diffs y restaura instantáneas con Git integrado (`⌃⌘3`).
:::
```

**Renderizado en MarkSketch:**
<div class="row g-3 my-3">
  <div class="col-md-4"><div class="p-3 border rounded-3 bg-light h-100"><h6 class="fw-bold text-dark">1. Escritura</h6><p class="small text-secondary mb-0">Edita directamente en Vista previa e inserta columnas desde la barra de formato.</p></div></div>
  <div class="col-md-4"><div class="p-3 border rounded-3 bg-light h-100"><h6 class="fw-bold text-dark">2. Modularización</h6><p class="small text-secondary mb-0">Divide documentos extensos con inclusiones <code>![Capítulo](./ch1.md)</code>.</p></div></div>
  <div class="col-md-4"><div class="p-3 border rounded-3 bg-light h-100"><h6 class="fw-bold text-dark">3. Control de versiones</h6><p class="small text-secondary mb-0">Inspecciona Diffs y restaura instantáneas con Git integrado (<code>⌃⌘3</code>).</p></div></div>
</div>

</div>
</article>
</section>

<section class="ms-doc-section" markdown="1">
## 4. Inserción en el cursor y barra flotante en Vista previa (macOS)

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/strength_02_live_preview.jpg' | relative_url }}" alt="4. Inserción en el cursor y barra flotante en Vista previa (macOS)" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

- **Inserción en un clic**: Usa el **icono de columnas** en la barra de formato o el menú **Formato → Diseño multicolumna Markdown2** para insertar la plantilla justo donde está el cursor en Vista previa.
- **Barra flotante superior en Vista previa**: Haz clic sobre cualquier bloque multicolumna para ajustar al vuelo:
  - Proporción: `[1:1]` `[4:6]` `[6:4]` `[3:7]`
  - Alineación vertical: `[Arriba]` `[Centro]` `[Abajo]`
  - Estilo: `[Divisor]` `[Tarjeta]`
  - Estructura: `[+ Añadir columna]` `[- Quitar columna]` `[Desagrupar]`
- **Protección de `|||` dentro de bloques de código**: Si una columna contiene un bloque cercado (```` ``` ````) con texto `|||`, nunca se confunde con un separador de columna.
- **Sincronización con el Esquema**: Los encabezados (`###`, `####`) escritos dentro de columnas se integran automáticamente en el Esquema jerárquico (`⌃⌘2`).

---

[← Anterior: 2.1 Tamaño y alineación de imágenes]({{ '/es/syntax/extended/01-image-layout.html' | relative_url }}) | [Resumen de sintaxis extendida]({{ '/es/syntax/extended/' | relative_url }}) | [Siguiente: 2.3 Bloques destacados (`:::callout`) →]({{ '/es/syntax/extended/03-callouts.html' | relative_url }})

</div>
</section>
