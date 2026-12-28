---
layout: docs
title: "1.1 Encabezados, párrafos y énfasis de texto"
section: "Guía de sintaxis"
version: MarkSketch v1.1.1
---

# 1.1 Encabezados, párrafos y énfasis de texto

<section class="ms-doc-section" markdown="1">
## 1. Encabezados (Headings) — Compatibilidad completa

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/thumb_syntax_headings_format.jpg' | relative_url }}" alt="1. Encabezados (Headings) — Compatibilidad completa" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

Utiliza de 1 a 6 símbolos `#` para definir la jerarquía del documento. Deja siempre un espacio después de los símbolos `#`.

```markdown
# Encabezado 1 (H1)
## Encabezado 2 (H2)
### Encabezado 3 (H3)
#### Encabezado 4 (H4)
##### Encabezado 5 (H5)
###### Encabezado 6 (H6)
```

- **Atajos de teclado**: Pulsa `⌘1` a `⌘6` (`Ctrl+1` a `Ctrl+6` en Windows) para asignar al instante el nivel de encabezado de la línea actual.
- **Sincronización automática con el esquema**: MarkSketch analiza todos los encabezados en tiempo real para construir el **Esquema jerárquico (`⌃⌘2`)** izquierdo y ofrece botones de **plegar/desplegar (`-`/`+`)** junto a cada título al activar números de línea (`⌥⌘L`).
- **Nota**: No se admiten encabezados subrayados estilo Setext (`===`, `---`), ya que `---` se interpreta como línea horizontal. Usa siempre la forma ATX (`#`).

</div>
</section>

<section class="ms-doc-section" markdown="1">
## 2. Párrafos y saltos de línea — Compatibilidad completa

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/manual_02_editing.jpg' | relative_url }}" alt="2. Párrafos y saltos de línea — Compatibilidad completa" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

- **Nuevo párrafo**: Inserta **una línea en blanco** entre frases para crear un nuevo párrafo (`<p>`).
- **Salto de línea dentro del párrafo**: Escribir en la línea siguiente sin línea en blanco genera un salto `<br />`.
- **Edición en Vista previa**: Pulsar `Enter` en Vista previa crea un párrafo nuevo con naturalidad.

```markdown
Este es el primer párrafo.
Aquí solo hay un salto de línea dentro del mismo párrafo.

Al dejar una línea en blanco comienza el segundo párrafo.
```

</div>
</section>

<section class="ms-doc-section" markdown="1">
## 3. Énfasis de texto (Formato en línea) — Compatibilidad completa

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/strength_02_live_preview.jpg' | relative_url }}" alt="3. Énfasis de texto (Formato en línea) — Compatibilidad completa" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

Puedes combinar negrita, cursiva, tachado y código en línea dentro de cualquier oración:

- **Negrita**: `**texto en negrita**` o `__texto en negrita__` (`⌘B` / `Ctrl+B`) → **texto en negrita**
- **Cursiva**: `*texto en cursiva*` o `_texto en cursiva_` (`⌘I` / `Ctrl+I`) → *texto en cursiva*
- **Negrita y cursiva**: `***negrita y cursiva***` → ***negrita y cursiva***
- **Tachado (GFM)**: `~~texto tachado~~` (`⇧⌘X` / barra de formato) → ~~texto tachado~~
- **Código en línea**: `` `let value = 42` `` (`⌘E` / `Ctrl+E`) → `let value = 42`

```markdown
**texto en negrita** o __texto en negrita__
*texto en cursiva* o _texto en cursiva_
***negrita y cursiva***
~~texto tachado~~
El código en línea se rodea con acentos graves como `let value = 42`.
```

> **Resultado renderizado:**  
> **texto en negrita** o __texto en negrita__ / *texto en cursiva* o _texto en cursiva_ / ***negrita y cursiva*** / ~~texto tachado~~ / `let value = 42`

> **Consejo**: El resaltador de texto (`==resaltado==`) es una extensión propia de MarkSketch (Markdown2). Consúltalo en [2.5 Resaltado, fórmulas matemáticas y Frontmatter]({{ '/es/syntax/extended/05-highlight-math-yaml.html' | relative_url }}).

</div>
</section>

<section class="ms-doc-section" markdown="1">
## 4. Escape con barra invertida (`\`) — Compatibilidad completa

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/thumb_syntax_math_code.jpg' | relative_url }}" alt="4. Escape con barra invertida (\) — Compatibilidad completa" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

Para mostrar un carácter de formato Markdown **de forma literal** sin aplicar formato, escribe una barra invertida (`\`) justo delante:

```markdown
\*Mostrar asteriscos literalmente\*
\# Almohadilla literal, no un encabezado
\| Barra vertical literal, no un separador de tabla
```

**Resultado renderizado:**  
\*Mostrar asteriscos literalmente\* / \# Almohadilla literal, no un encabezado / \| Barra vertical literal, no un separador de tabla

- 17 símbolos admitidos: `` \ * _ { } [ ] ( ) # + - . ! ~ $ | = ``

---

[← Resumen de sintaxis básica]({{ '/es/syntax/standard/' | relative_url }}) | [Inicio de sintaxis]({{ '/es/syntax/' | relative_url }}) | [Siguiente: 1.2 Listas, tareas y citas →]({{ '/es/syntax/standard/02-lists-quotes.html' | relative_url }})

</div>
</section>
