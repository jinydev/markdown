---
layout: docs
title: "3.1 Edición en Vista previa, Código y División 1:1 sincronizada"
section: "Manual de Usuario"
version: MarkSketch v1.1.1
---

# 3.1 Edición directa en Vista previa, Código y División 1:1 sincronizada

MarkSketch ofrece **3 modos de edición** y **sincronización bidireccional 1:1 en tiempo real**, pensados para que tanto principiantes en Markdown se adapten en un minuto como desarrolladores experimentados controlen el texto fuente con precisión milimétrica.

---

{% include manual_figure.html lang="es" key="split_sync" %}

<section class="ms-doc-section" markdown="1">
## 1. Los 3 modos de visualización y edición

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/feature_preview_split.jpg' | relative_url }}" alt="1. Los 3 modos de visualización y edición" loading="lazy">
</figure>

<article class="ms-doc-article" markdown="1">
### 1. Modo de edición directa en Vista previa (predeterminado) — `⌥⌘1` / `Ctrl+Alt+1`

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/strength_02_live_preview.jpg' | relative_url }}" alt="1. Modo de edición directa en Vista previa (predeterminado) — ⌥⌘1 / Ctrl+Alt+1" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- Mientras visualizas el documento maquetado con calidad editorial, puedes hacer clic directamente sobre **párrafos, encabezados, listas, casillas de verificación y tablas para editarlos en línea**.
- En las listas de tareas (`- [ ]`), basta hacer clic sobre la casilla en la vista previa para alternar automáticamente entre `[ ]` y `[x]` en el texto fuente.
- Las anotaciones de clase (`.mkink`) se dibujan directamente sobre la Vista previa (o sobre el panel de Vista previa en modo dividido).

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### 2. Modo Código fuente — `⌥⌘2` / `Ctrl+Alt+2`

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/course_03_developer.jpg' | relative_url }}" alt="2. Modo Código fuente — ⌥⌘2 / Ctrl+Alt+2" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- Ideal para controlar carácter a carácter Markdown puro y sintaxis extendida Markdown2 (`:::columns`, `:::tip`, `{w=70% center}`, `$$fórmulas$$`).
- En móviles y tablets, la parte inferior del modo Código muestra una barra auxiliar de teclado con símbolos frecuentes (`#`, `**`, `` ` ``, `- [ ]`, `>`) insertables con un toque.

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### 3. Modo Dividido 1:1 (Código + Vista previa) — `⌥⌘3` / `Ctrl+Alt+3`

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/feature_preview_split.jpg' | relative_url }}" alt="3. Modo Dividido 1:1 (Código + Vista previa) — ⌥⌘3 / Ctrl+Alt+3" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- Muestra el Código fuente a la izquierda y la Vista previa en vivo a la derecha para comprobar al instante cada cambio de sintaxis.
- **Sincronización bidireccional por línea de origen (macOS)**: Tanto si desplazas el Código izquierdo como la Vista previa derecha, el panel opuesto sigue suavemente el número de línea exacto.
- **Memoria de proporción dividida**: Ajusta el separador central con el ratón y MarkSketch recordará tu proporción preferida en futuras sesiones.

</div>
</div>

<div class="ms-doc-article-wide" markdown="1">

> **El atajo más usado**: Pulsa **`⌘/` (Mac)** o **`Ctrl+/` (Windows)** para alternar al instante entre Vista previa y Código.

</div>
</article>
</section>

<section class="ms-doc-section" markdown="1">
## 2. Deshacer (`⌘Z`) y Rehacer (`⇧⌘Z`) unificados

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/strength_02_live_preview.jpg' | relative_url }}" alt="2. Deshacer (⌘Z) y Rehacer (⇧⌘Z) unificados" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

- Aunque edites primero en Vista previa y luego continúes en Código, todos los cambios se registran en **un único historial unificado** (hasta 150 pasos en macOS, 80 en iPad/iPhone y 100 en Android).
- **Cambio automático en modo anotación**: Mientras el modo de anotación (`⌥⌘D`) está activo, `⌘Z` deshace el **último trazo de tinta dibujado** en lugar de alterar el texto del documento.

</div>
</section>

<section class="ms-doc-section" markdown="1">
## 3. Flujos de trabajo recomendados según la tarea

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/manual_02_editing.jpg' | relative_url }}" alt="3. Flujos de trabajo recomendados según la tarea" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

Usa Vista previa directa para redactar borradores, División 1:1 sincronizada (⌥⌘3) para ajustar sintaxis compleja y modo Código para documentos extensos.

</div>

<article class="ms-doc-article" markdown="1">
### Redacción de borradores y organización de ideas

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/course_01_beginner.jpg' | relative_url }}" alt="Redacción de borradores y organización de ideas" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **Vista previa (`⌥⌘1`) + Modo Enfoque (`⌥⌘F`)**: Escribe con fluidez sin distraerte con los símbolos de sintaxis.

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### Columnas, diagramas Mermaid y fórmulas matemáticas

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/feature_markdown2_mermaid.jpg' | relative_url }}" alt="Columnas, diagramas Mermaid y fórmulas matemáticas" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **Modo Dividido 1:1 (`⌥⌘3`)**: Edita bloques Mermaid o `:::columns` a la izquierda mientras validas el resultado renderizado en décimas de segundo a la derecha.

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### Clases, presentaciones y lectura de documentos

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/course_02_educator.jpg' | relative_url }}" alt="Clases, presentaciones y lectura de documentos" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **Vista previa + Bloqueo de edición**: Desplázate y anota (`⌥⌘D`) sin riesgo de pulsaciones accidentales, o pulsa **`⌥⌘P`** para pasar directamente a presentación de diapositivas 16:9.

</div>
</div>
</article>
</section>

<section class="ms-doc-section" markdown="1">
## 4. Dictado por voz gratuito integrado en el SO (`⌥⌘M` / `Ctrl+Alt+M` · `v1.0.4`)

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/thumb_voice_dictation.jpg' | relative_url }}" alt="4. Dictado por voz gratuito integrado en el SO (⌥⌘M / Ctrl+Alt+M · v1.0.4)" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

Redacta documentos Markdown hablando mediante **el motor de reconocimiento de voz nativo de cada sistema operativo**, sin servicios de IA externos ni claves API de pago.

- **Cómo iniciarlo**:
  - **Windows**: Botón **`Dictado`** en la barra superior, menú **Edición → Dictado por voz** o **`Ctrl+Alt+M`** *(en PCs sin paquete de idioma de voz instalado, el botón **`Win+H`** de la barra flotante abre al instante el dictado del sistema de Windows)*.
  - **macOS**: Botón de **micrófono** en la barra superior, menú **Edición → Dictado por voz** o **`⌥⌘M`** (prioriza el reconocimiento local en dispositivo de Apple).
  - **iPad · iPhone**: Botón de **micrófono** en la cabecera del editor, menú Más o paleta de comandos.
  - **Android**: Botón **`Dictado`** en la barra de formato, menú superior o **`Ctrl+Alt+M`** con teclado externo.
- **Inserción segura en el cursor y cambio de idioma**:
  - Mientras hablas, la transcripción parcial aparece en tiempo real en una **barra flotante inferior de subtítulos** y, al confirmarse cada frase o pulsar **`Detener`**, se inserta de forma segura en la posición actual del cursor (Vista previa o Código).
  - Puedes cambiar al instante el idioma de reconocimiento desde la barra flotante y dictar textos largos de forma continua.

</div>
</section>

<section class="ms-doc-section" markdown="1">
## 5. Navegación por enlaces entre documentos Markdown y apertura en nueva pestaña (`v1.0.4`)

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/thumb_rich_copy_paste.jpg' | relative_url }}" alt="5. Navegación por enlaces entre documentos Markdown y apertura en nueva pestaña (v1.0.4)" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

Cuando un documento Markdown contiene enlaces a otros archivos Markdown (`[Guía](./guia.md)`, `[Índice](../index.md)`, `[Sección](./guia.md#instalacion)`), puedes navegar entre ellos con un simple clic:

- **Comportamiento distinto entre modo lectura y modo edición**:
  - **Modo solo lectura**: **Un clic o toque** abre inmediatamente el destino (atajo de bloqueo: `Ctrl+L` en Windows/Android · `⌘L` en macOS).
  - **Modo edición**: Un clic normal sitúa el cursor para **editar el texto del enlace**; usa **`Ctrl + clic`** (Windows/Android) o **`⌘ + clic`** (macOS/iPadOS) para abrir el enlace.
- **Apertura en pestaña nueva y prevención de duplicados**:
  - Si el archivo `.md` enlazado aún no está abierto, se abre en una **pestaña nueva** para no perder el documento actual.
  - Si ya está abierto en otra pestaña, **salta directamente a la pestaña existente sin duplicarlo**, preservando cualquier edición en curso.

---

[← Anterior: 2.4 Escritura rápida por gesto móvil y traslado seguro]({{ '/es/start/workspace/04-mobile-swipe-move.html' | relative_url }}) | [Inicio del manual]({{ '/es/start/' | relative_url }}) | [Siguiente: 3.2 Guardado, autoguardado, bloqueo y recarga →]({{ '/es/start/editing/02-save-lock-reload.html' | relative_url }})

</div>
</section>
