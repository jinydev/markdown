---
layout: docs
title: "1.4 Bloques de código y HTML sin procesar"
section: "Guía de sintaxis"
version: MarkSketch v1.1.1
---

# 1.4 Bloques de código y HTML sin procesar

<section class="ms-doc-section" markdown="1">
## 1. Bloques de código cercados (Fenced Code Blocks) — Compatibilidad completa

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/thumb_syntax_math_code.jpg' | relative_url }}" alt="1. Bloques de código cercados (Fenced Code Blocks) — Compatibilidad completa" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

Rodea el código con tres acentos graves (```` ``` ````) o tres virgulillas (`~~~`). Si indicas el lenguaje justo después de la línea de apertura (`swift`, `python`, `javascript`, `typescript`, `bash`, `json`, `html`, `css`, `sql`, etc.), se aplican **resaltado de sintaxis sin conexión** e insignia del lenguaje.

````markdown
```swift
struct Greeting {
    let message = "Hello, MarkSketch!"
}
```
````

**Resultado renderizado:**

```swift
struct Greeting {
    let message = "Hello, MarkSketch!"
}
```

- **Atajo**: `⌥⌘K` (icono de bloque de código en la barra de formato).
- **Plegado de bloques de código**: Al activar números de línea (`⌥⌘L`), puedes contraer bloques extensos pulsando el botón `-`/`+` a su izquierda.
- **Nota**: No se admiten bloques de código sangrados con 4 espacios; usa siempre bloques cercados (```` ``` ````).

</div>
</section>

<section class="ms-doc-section" markdown="1">
## 2. HTML sin procesar en línea y en bloque — Compatibilidad completa (protección XSS automática)

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/course_03_developer.jpg' | relative_url }}" alt="2. HTML sin procesar en línea y en bloque — Compatibilidad completa (protección XSS automática)" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

Cuando necesites etiquetas HTML que el Markdown estándar no cubre directamente —como `<kbd>`, `<u>`, `<sup>`, `<sub>`, `<details>` o `<summary>`—, puedes incluirlas en el cuerpo del documento.

Antes de renderizar, MarkSketch sanea automáticamente el contenido eliminando etiquetas `<script>`, manejadores de eventos (`onclick=`, `onerror=`) y URLs `javascript:` para garantizar total seguridad.

```markdown
El atajo para guardar es <kbd>⌘</kbd> + <kbd>S</kbd>, la fórmula del agua es H<sub>2</sub>O y 2<sup>10</sup> = 1024.

<details>
<summary>Desplegar para ver explicación adicional</summary>
Los bloques HTML details funcionan igualmente en Vista previa y en exportaciones HTML/PDF.
</details>
```

**Resultado renderizado:**

El atajo para guardar es <kbd>⌘</kbd> + <kbd>S</kbd>, la fórmula del agua es H<sub>2</sub>O y 2<sup>10</sup> = 1024.

<details>
<summary>Desplegar para ver explicación adicional</summary>
Los bloques HTML details funcionan igualmente en Vista previa y en exportaciones HTML/PDF.
</details>

</div>
</section>

<section class="ms-doc-section" markdown="1">
## Siguiente paso: Sintaxis extendida de MarkSketch (Markdown2)

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/syntax_extended_banner.jpg' | relative_url }}" alt="Siguiente paso: Sintaxis extendida de MarkSketch (Markdown2)" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

Para superar las limitaciones del Markdown clásico (tamaño, alineación y proporción de imágenes, diseños multicolumna, bloques destacados, división e inclusión modular de documentos, resaltador, fórmulas matemáticas, gráficos offline y bloques plegables), explora la **[Rama 2: Sintaxis extendida (Markdown2)]({{ '/es/syntax/extended/' | relative_url }})**.

---

[← Anterior: 1.3 Enlaces, imágenes y tablas]({{ '/es/syntax/standard/03-links-images-tables.html' | relative_url }}) | [Inicio de sintaxis]({{ '/es/syntax/' | relative_url }}) | [Siguiente: 2. Resumen de sintaxis extendida (Markdown2) →]({{ '/es/syntax/extended/' | relative_url }})

</div>
</section>
