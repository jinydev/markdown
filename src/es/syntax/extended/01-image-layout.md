---
layout: docs
title: "2.1 Tamaño, alineación, proporción y pie de imágenes (Markdown2)"
section: "Guía de sintaxis"
version: MarkSketch v1.1.1
---

# 2.1 Tamaño, alineación, proporción y pie de imágenes (`![alt](url){...}`)

El Markdown estándar `![alt](url)` no permite especificar ancho, alineación ni pie de figura.  
MarkSketch añade un **bloque de atributos `{...}`** justo detrás de la sintaxis de imagen estándar, junto con **redimensionado por arrastre y barra flotante en Vista previa**.

---

> **Atributos esenciales compartidos en las 4 plataformas**: `w=<N%|Npx>`, `center`, `right`, `shadow` y `caption="..."` se renderizan igual en **macOS, Windows, iPad/iPhone y Android**. Los atributos `ratio=`, `fit=`, `float=`, la notación Obsidian `|WxH` y el redimensionado interactivo de la sección 3 son extensiones del motor **macOS / Apple** *(para esquinas redondeadas: `round`/`radius=` en macOS/iPadOS/Android y `rounded` en Windows)*.

<section class="ms-doc-section" markdown="1">
## 1. Lista completa de atributos compatibles

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/thumb_ai_image_svg.jpg' | relative_url }}" alt="1. Lista completa de atributos compatibles" loading="lazy">
</figure>

<article class="ms-doc-article" markdown="1">
### Tamaño y alineación (esenciales en las 4 plataformas)

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/thumb_syntax_columns_layout.jpg' | relative_url }}" alt="Tamaño y alineación (esenciales en las 4 plataformas)" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **`width=<valor>` / `w=<valor>`**: Define el ancho (`w=60%`, `w=480`, `w=480px`). Si omites la altura, conserva automáticamente la relación de aspecto original.
- **`align=<dirección>` / `left`, `center`, `right`**: Controla la alineación horizontal de imágenes en bloque (predeterminado: `left`).
- **`caption="..."`**: Muestra un pie de figura semántico `<figcaption>` debajo de la imagen (p. ej. `caption="Figura 1. Arquitectura"`).

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### Estilo decorativo

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/thumb_ai_image_svg.jpg' | relative_url }}" alt="Estilo decorativo" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **`shadow`**: Aplica una sombra sutil con profundidad (todas las plataformas).
- **`border`**: Añade un borde de 1px muy útil para delimitar capturas con fondo blanco (macOS · iPad/iPhone · Android).
- **`radius=<px>` / `round` / `rounded`**: Aplica esquinas redondeadas (`round`/`radius=` en macOS/iPadOS/Android; `rounded` en Windows).

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### Proporción y disposición avanzada (motor MarkSketch en macOS · iPad/iPhone)

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/platform_01_mac.jpg' | relative_url }}" alt="Proporción y disposición avanzada (motor MarkSketch en macOS · iPad/iPhone)" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **`height=<valor>` / `h=<valor>`**: Define la altura (`h=300`, `h=300px`, `h=50vh`).
- **`ratio=<proporción>` / `aspect=<proporción>`**: Fuerza `aspect-ratio` CSS (`16:9`, `4:3`, `1:1`, `3:2`, `21:9`, `auto`, `free`).
- **`fit=<modo>`**: Modo de ajuste cuando se fija relación de aspecto (`contain` predeterminado, `cover`, `fill`).
- **`float=<dirección>`**: Permite que el texto rodee la imagen flotando a la izquierda o derecha (`float=left`, `float=right`).

</div>
</div>
</article>
</section>

<section class="ms-doc-section" markdown="1">
## 2. Ejemplos prácticos

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/thumb_syntax_columns_layout.jpg' | relative_url }}" alt="2. Ejemplos prácticos" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

```markdown
<!-- 1. Ancho 60 % + centrado + sombra -->
![Arquitectura](./img/arch.png){w=60% center shadow}

<!-- 2. Recorte 16:9 + esquinas redondeadas + borde + pie de figura -->
![Portada del curso](./img/cover.jpg){w=80% center ratio=16:9 fit=cover border radius=12 caption="Figura 1. Pantalla de MarkSketch"}

<!-- 3. Dos imágenes en paralelo en la misma línea (ideal para comparativas) -->
![Antes](./img/before.png){w=48% border} ![Después](./img/after.png){w=48% border}

<!-- 4. Pequeño icono en línea dentro de una oración -->
Pulsa el botón Guardar ![icono](./img/save.png){h=18} para confirmar.

<!-- 5. Notación de tamaño con barra vertical estilo Obsidian (lectura compatible) -->
![Captura|480x320](./img/shot.png)
```

</div>
</section>

<section class="ms-doc-section" markdown="1">
## 3. Edición directa con el ratón en Vista previa (macOS WYSIWYG)

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/strength_02_live_preview.jpg' | relative_url }}" alt="3. Edición directa con el ratón en Vista previa (macOS WYSIWYG)" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

No necesitas memorizar ningún atributo. **Las imágenes añadidas por pegado, inserción o arrastre se envuelven automáticamente como bloque `figure`**, permitiéndote ajustar tamaño, alineación y pie de figura con un solo clic:

- **Asa de redimensionado inferior derecha**: Arrastra con el ratón para cambiar el tamaño en vivo *(mantén `Shift` para ajustar proporciones libremente)*.
- **Mini barra flotante consciente de los bordes**: Se coloca con un margen limpio de 10px evitando la barra lateral izquierda (`--mq-left-inset`) y la barra de desplazamiento derecha:
  - **Alineación**: `[Izquierda]` `[Centro]` `[Derecha]`
  - **Preajustes de ancho**: `[25%]` `[50%]` `[75%]` `[100%]` `[Original]`
  - **Proporción y ajuste**: `[Original]` `[16:9]` `[4:3]` `[1:1]` + `[Ajustar / Rellenar]`
  - **Estilo**: `[Borde]` `[Sombra]` `[Redondeado]` `[Pie]`
- **Limpieza automática**: Al devolver todos los atributos a sus valores por defecto, el bloque `{...}` se elimina automáticamente dejando Markdown estándar impecable.
- **Integración con Deshacer**: Cada ajuste visual se puede deshacer y rehacer con `⌘Z` / `⇧⌘Z`.

</div>
</section>

<section class="ms-doc-section" markdown="1">
## 4. Prevención de conflictos y reglas de seguridad

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/thumb_autosave_lock.jpg' | relative_url }}" alt="4. Prevención de conflictos y reglas de seguridad" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

- **Sin conflictos con llaves normales**: Un texto como `![imagen](./a.png) {esto es una nota normal}` que no contiene claves válidas se conserva intacto sin interpretarse como atributo.
- **Protección contra inyección CSS**: Todas las dimensiones, proporciones y alineaciones se validan mediante listas blancas estrictas para impedir inyección CSS arbitraria.
- **Conversión compatible con GitHub**: Al ejecutar **Archivo → Exportar → Markdown estándar compatible con GitHub (`.md`)**, se convierte automáticamente a `<p align="center"><img ...></p>`.

---

[← Resumen de sintaxis extendida]({{ '/es/syntax/extended/' | relative_url }}) | [Inicio de sintaxis]({{ '/es/syntax/' | relative_url }}) | [Siguiente: 2.2 Diseño multicolumna (`:::columns`) →]({{ '/es/syntax/extended/02-columns.html' | relative_url }})

</div>
</section>
