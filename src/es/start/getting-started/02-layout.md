---
layout: docs
title: "1.2 Menús y 6 áreas de trabajo"
section: "Manual de Usuario"
version: MarkSketch v1.1.1
---

# 1.2 Menús y 6 áreas de trabajo

Conocer la ubicación y función de cada botón y panel al abrir MarkSketch por primera vez te permitirá trabajar con agilidad profesional desde el primer día. En escritorio (**macOS · Windows**) la interfaz se organiza en 6 áreas de trabajo unificadas, mientras que en móviles y tablets (**iPad · iPhone · Android**) se adapta automáticamente con un explorador nativo y barras de iconos consistentes.

<section class="ms-doc-section" markdown="1">
## 1. Las 6 áreas de escritorio (macOS · Windows)

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/manual_01_start.jpg' | relative_url }}" alt="1. Las 6 áreas de escritorio (macOS · Windows)" loading="lazy">
</figure>

<article class="ms-doc-article" markdown="1">
### 1. Barra de título superior (Titlebar y acciones rápidas)

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/thumb_autosave_lock.jpg' | relative_url }}" alt="1. Barra de título superior (Titlebar y acciones rápidas)" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **Insignia de nombre de archivo (renombrado en línea)**: Haz clic directamente en el nombre del documento abierto para renombrarlo sin abrir cuadros de diálogo; su archivo de tinta asociado `.mkink` se renombra automáticamente al mismo tiempo.

</div>
</div>

<div class="ms-doc-article-wide" markdown="1">

- **`Guardar` (`⌘S`) y `Recargar` (`⇧⌘R`)**: El indicador de guardado se resalta cuando hay cambios pendientes; si el archivo cambia externamente (por VS Code o sincronización en la nube), aparece un punto naranja de aviso en el botón `Recargar`.
- **Búsqueda, panel IA y Ajustes**: Desde el lado derecho puedes abrir al instante la búsqueda en el documento, el panel de colaboración con IA (`⌥⌘A`) y los Ajustes (`⌘,`).

</div>
</article>

<article class="ms-doc-article" markdown="1">
### 2. Barra superior de pestañas múltiples y barra de formato

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/man_tab_reorder.jpg' | relative_url }}" alt="2. Barra superior de pestañas múltiples y barra de formato" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **Barra de pestañas múltiples**: Mantén varios documentos `.md` abiertos en paralelo como en un navegador, alterna entre ellos, reordénalos arrastrando o ciérralos individualmente.

</div>
</div>

<div class="ms-doc-article-wide" markdown="1">

- **Barra de herramientas de formato**: Reúne de forma intuitiva deshacer/rehacer, encabezados (`H1–H6`), negrita/cursiva/código, enlaces, imágenes (`⇧⌘I`), inserción de YouTube, columnas de Markdown2 (`:::columns`) y 5 tipos de bloques destacados (callouts).
- **Controles rápidos a la derecha**: Zoom de fuente, números de línea y plegado de código (`⌥⌘L`), modo de anotación para clases (`⌥⌘D`) y **presentación de diapositivas 16:9 en un clic (`⌥⌘P`)**.

</div>
</article>

<article class="ms-doc-article" markdown="1">
### 3. Mini carril lateral izquierdo (Activity Rail)

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/man_explorer_drag.jpg' | relative_url }}" alt="3. Mini carril lateral izquierdo (Activity Rail)" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

Un carril vertical compacto para alternar entre los paneles laterales esenciales con un solo clic:

- **Explorador de archivos (`⌃⌘1`)**: Navega en árbol por carpetas ilimitadas del espacio de trabajo y sus archivos `.md` e imágenes.
- **Esquema jerárquico (`⌃⌘2`)**: Muestra en tiempo real los encabezados `#` a `######` del documento; haz clic en cualquiera para desplazarte suavemente a esa sección.

</div>
</div>

<div class="ms-doc-article-wide" markdown="1">

- **Control de código fuente Git integrado (`⌃⌘3`)**: Muestra la insignia con el número de archivos modificados y permite gestionar Diff, commits, ramas y Push/Pull remotos.
- **Historial de archivos recientes (`⌃⌘4`)**: Consulta documentos recientes por orden cronológico o agrupados por carpeta, y fija tus archivos frecuentes en la parte superior.
- **Bloqueo de edición, anotación y Ajustes**: Accesos rápidos en la parte inferior del carril para proteger contra ediciones accidentales, activar la anotación o abrir Ajustes.

</div>
</article>

<article class="ms-doc-article" markdown="1">
### 4. Cajón deslizante superpuesto (paneles izquierdo y derecho)

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/feature_productivity_tools.jpg' | relative_url }}" alt="4. Cajón deslizante superpuesto (paneles izquierdo y derecho)" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- Los paneles izquierdos (Explorador, Esquema, Git y Recientes) y el **panel derecho de colaboración IA BYOK** se despliegan suavemente sobre el lienzo sin empujar el texto ni provocar parpadeos de maquetación.
- Cuando necesites concentración total para escribir, pulsa `⌥⌘S` para ocultar todos los paneles laterales izquierdos en 0,1 segundos.

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### 5. Lienzo principal del documento (Vista previa · Código · División 1:1)

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/feature_preview_split.jpg' | relative_url }}" alt="5. Lienzo principal del documento (Vista previa · Código · División 1:1)" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- Edita directamente en la **Vista previa** como en un procesador de texto moderno, o cambia a **Código fuente** o **División bidireccional 1:1** para control preciso de sintaxis.
- Al hacer clic en una imagen (`.png`, `.jpg`, `.svg`) en el explorador, se abre un visor de imágenes nativo directamente en el lienzo principal.

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### 6. Barra de estado inferior (Status Bar)

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/thumb_themes_four.jpg' | relative_url }}" alt="6. Barra de estado inferior (Status Bar)" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **Píldora de bloqueo de edición (`Solo lectura` / `Editando`)**: Alterna la protección contra modificaciones accidentales con un clic.
- **Estadísticas en tiempo real**: Muestra número de palabras, caracteres, líneas y tiempo estimado de lectura al instante.
- **Autoguardado, modos, herramientas de enfoque y temas**: Reúne la hora del último autoguardado, el selector `Vista previa / Código / Dividido`, modos Enfoque y Máquina de escribir, 4 temas editoriales e insignia del plan activo.

</div>
</div>
</article>
</section>

<section class="ms-doc-section" markdown="1">
## 2. Mapa de la barra de menús superior en escritorio

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/manual_shortcuts_hero.jpg' | relative_url }}" alt="2. Mapa de la barra de menús superior en escritorio" loading="lazy">
</figure>

<article class="ms-doc-article" markdown="1">
### `MarkSketch` (Menú de la aplicación)

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/course_01_beginner.jpg' | relative_url }}" alt="MarkSketch (Menú de la aplicación)" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **Ajustes (`⌘,`)**: Configuración general, ruta de guardado de imágenes, cambio entre 8 idiomas, ajustes de IA/LLM local, asociación predeterminada en Finder e información de versión.
- **Gestionar suscripción de MarkSketch...**: Consulta días restantes de la prueba de 30 días, mejora a Basic/Pro/Premium/Vitalicio, restaura compras o canjea códigos promocionales.

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### `Archivo` (File)

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/thumb_pptx_docx_export.jpg' | relative_url }}" alt="Archivo (File)" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- Nuevo documento (`⌘N`), nueva pestaña (`⌘T`), apertura rápida (`⌘P`), abrir archivo (`⌘O`), añadir carpeta al espacio de trabajo (`⇧⌘O`), guardar (`⌘S`), guardar como (`⇧⌘S`), recargar desde disco (`⇧⌘R`) y **5 formatos de exportación (PDF · PDF de diapositivas 16:9 · HTML · `.md` GitHub · `.md` combinado)**.

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### `Edición` y `Formato` (Edit & Format)

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/thumb_rich_copy_paste.jpg' | relative_url }}" alt="Edición y Formato (Edit & Format)" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- Deshacer unificado (`⌘Z`) y rehacer (`⇧⌘Z`), **copiar con formato (`⌥⌘C`)**, **pegado inteligente (`⇧⌥⌘V`)**, énfasis de texto, encabezados `H1–H6`, enlaces, imágenes, YouTube, bloques Mermaid, columnas y callouts de Markdown2, y **dividir o combinar documentos en línea (`⌥⌘E`)**.

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### `Visualización` (View)

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/man_editing_focus.jpg' | relative_url }}" alt="Visualización (View)" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- Buscar en el documento actual (`⌘F`), **búsqueda global en todo el espacio de trabajo (`⇧⌘F`)**, **paleta de comandos (`⇧⌘K`)**, cambio de modo de vista (`⌥⌘1`/`2`/`3`, `⌘/`), números de línea y plegado (`⌥⌘L`), modo de anotación (`⌥⌘D`), mostrar/ocultar capa de tinta (`⌥⌘H`), **iniciar presentación 16:9 (`⌥⌘P`)**, modo Enfoque (`⌥⌘F`), modo Máquina de escribir (`⇧⌘T`) y los 4 temas.

</div>
</div>
</article>
</section>

<section class="ms-doc-section" markdown="1">
## 3. Distribución en tablets, plegables y teléfonos (iPad · iPhone · Android)

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/man_mobile_swipe.jpg' | relative_url }}" alt="3. Distribución en tablets, plegables y teléfonos (iPad · iPhone · Android)" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

En móviles y tablets, deslizar a la izquierda para crear un documento nuevo y deslizar con dos dedos para cambiar de pestaña te permite trabajar tan rápido como en escritorio.

</div>

<article class="ms-doc-article" markdown="1">
### Diseño nativo adaptable de 1 y 2 columnas

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/platform_03_ios.jpg' | relative_url }}" alt="Diseño nativo adaptable de 1 y 2 columnas" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **iPad · Plegables desplegados (`580dp+`) · Tablets Android de 14" (`840dp+`)**: Se optimiza automáticamente en un diseño dividido de 2 paneles con el explorador a la izquierda y el editor a la derecha.
- **iPhone · Teléfonos Android · Plegables plegados**: Cambia a una vista limpia de 1 columna para navegar y editar cómodamente con una sola mano.

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### Barra superior de iconos unificada

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/platform_04_android.jpg' | relative_url }}" alt="Barra superior de iconos unificada" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **Cabecera del explorador**: Iconos claros para `Ajustes`, `Nueva carpeta` y `+` (nuevo documento).
- **Cabecera del editor**: Botón `←` (volver a la lista), cambio `Vista previa / Código / Dividido`, `Bloqueo de edición`, cajón de `Esquema`, `Anotación`, `Presentación de diapositivas` y menú `Más` (exportación, Git, IA y búsqueda) siguiendo el mismo flujo que en macOS.

</div>
</div>

<div class="ms-doc-article-wide" markdown="1">

[← Anterior: 1.1 Instalación y primeros pasos]({{ '/es/start/getting-started/01-install.html' | relative_url }}) | [Inicio del manual]({{ '/es/start/' | relative_url }}) | [Siguiente: 1.3 Prueba de 30 días, planes y restauración →]({{ '/es/start/getting-started/03-plans-restore.html' | relative_url }})

</div>
</article>
</section>

<section class="ms-doc-section" markdown="1">
## Guía visual de las 4 pantallas clave (Interfaz en español)

<article class="ms-doc-article" markdown="1">
### A. Pantalla principal de trabajo (Espacio de trabajo · Esquema en vivo · Edición directa en Vista previa)

<div class="ms-doc-article-wide" markdown="1">

![Pantalla principal de trabajo de MarkSketch]({{ '/assets/img/screenshots/es/main-preview.png' | relative_url }})

</div>
</article>

<article class="ms-doc-article" markdown="1">
### B. División bidireccional 1:1 sincronizada (Código Markdown + Vista previa en vivo)

<div class="ms-doc-article-wide" markdown="1">

![División 1:1 sincronizada de MarkSketch]({{ '/assets/img/screenshots/es/split-sync.png' | relative_url }})

</div>
</article>

<article class="ms-doc-article" markdown="1">
### C. Modo de anotación vectorial en vivo (8 herramientas + `.mkink`)

<div class="ms-doc-article-wide" markdown="1">

![Modo de anotación en vivo de MarkSketch]({{ '/assets/img/screenshots/es/annotation-ink.png' | relative_url }})

</div>
</article>

<article class="ms-doc-article" markdown="1">
### D. Control Git integrado a la izquierda + Asistente IA BYOK a la derecha

<div class="ms-doc-article-wide" markdown="1">

![Git integrado y Estudio IA en MarkSketch]({{ '/assets/img/screenshots/es/git-ai-studio.png' | relative_url }})

</div>
</article>
</section>
