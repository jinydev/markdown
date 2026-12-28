---
layout: docs
title: "4.3 Ajustes, 8 idiomas y referencia completa de atajos"
section: "Productividad y personalización"
version: MarkSketch v1.1.1
---

# 4.3 Ajustes, 8 idiomas y referencia completa de atajos

{% include manual_figure.html lang="es" key="settings" %}

<section class="ms-doc-section" markdown="1">
## 1. Ajustes (`⌘,` / icono de Ajustes) — Sistema de 6 pestañas y cambio en vivo entre 8 idiomas (`v1.1.1`)

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/strength_06_ai_global.jpg' | relative_url }}" alt="1. Ajustes (⌘, / icono de Ajustes) — Sistema de 6 pestañas y cambio en vivo entre 8 idiomas (v1.1.1)" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

La ventana de Ajustes en macOS (`⌘,`) se organiza en 6 pestañas dedicadas (incluida la pestaña global **`GitHub · Git`**) y permite cambiar en vivo sin reiniciar la app entre **8 idiomas: coreano, inglés, japonés, chino simplificado, chino tradicional, alemán, francés y español** (actualizando al instante la interfaz, la guía de bienvenida y las extensiones de Finder).

</div>

<article class="ms-doc-article" markdown="1">
### 1. Pestaña General e imágenes

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/thumb_themes_four.jpg' | relative_url }}" alt="1. Pestaña General e imágenes" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **Selección de idioma (cambio en vivo entre 8 idiomas)** · **4 temas editoriales** (`Paper Light`, `Midnight Dark`, `Warm Sepia`, `GitHub Clean`) · **Tamaño de fuente** (`13pt ~ 26pt`).
- **Autoguardado (Auto-Save)**: Intervalo óptimo por plataforma (**macOS**: 3 a 60 s, predeterminado 5 s · **Windows**: 0,9 s · **iPad/iPhone**: 1,2 s · **Android**: 1,5 s).

</div>
</div>

<div class="ms-doc-article-wide" markdown="1">

- **Ruta de guardado de imágenes (macOS)**: Configura rutas relativas/absolutas y el nombre de la subcarpeta para imágenes pegadas, arrastradas o generadas por IA (predeterminado `./img/`).
- **Bloqueo de edición y rechazo de palma para lápiz óptico**: Bloqueo predeterminado de solo lectura y conmutadores dedicados para **Apple Pencil (iPad)**, **Surface Pen (Windows)** y **S-Pen (Android)**.

</div>
</article>

<article class="ms-doc-article" markdown="1">
### 2. Pestaña Finder y app predeterminada (macOS)

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/man_quicklook_os.jpg' | relative_url }}" alt="2. Pestaña Finder y app predeterminada (macOS)" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **Asociación predeterminada para `.md`**: Vincula los archivos Markdown para abrirse directamente en MarkSketch al hacer doble clic desde Finder.
- **Finder Quick Look y extensión «Nuevo documento Markdown»**: Verifica el estado de activación de la vista rápida con `Espacio` (`MarkSketchQuickLook`) y del servicio de creación desde el menú contextual de Finder.

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### 3. Pestaña IA y LLM local

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/ai/promo_ai_byok_ollama.jpg' | relative_url }}" alt="3. Pestaña IA y LLM local" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **Almacenamiento seguro de claves API BYOK**: Guarda cifradas mediante criptografía nativa del SO (**Apple CryptoKit AES-256-GCM** · **Windows DPAPI** · **Android AES-256-GCM**) tus claves de Gemini (`gemini-3.5-flash-lite` / `gemini-nano-banana-3`), OpenAI (`gpt-4o-mini` / `gpt-4.1` / `gpt-image-1`) o LLM locales compatibles con OpenAI (Ollama / LM Studio) y consulta en vivo los modelos disponibles.

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### 4. Pestaña Guía de estilo de imagen (macOS)

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/thumb_ai_image_svg.jpg' | relative_url }}" alt="4. Pestaña Guía de estilo de imagen (macOS)" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- Administra las plantillas de guía de estilo (tono, fondo, paleta de colores y tipografía) para generar ilustraciones y diagramas coherentes con el motor dual Cloud/SVG.

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### 5. Pestaña compartida GitHub · Git (`v1.1.1`)

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/git/promo_git_github_sync.jpg' | relative_url }}" alt="5. Pestaña compartida GitHub · Git (v1.1.1)" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- Gestiona en un único lugar el **Personal Access Token (PAT) de GitHub** compartido entre todos tus espacios de trabajo (cifrado con AES-256-GCM / Windows DPAPI), la verificación de cuenta de GitHub y el autor predeterminado de commits (`user.name` / `user.email`).

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### 6. Pestaña Información de la app, aviso automático de actualización y soporte (`v1.1.1`)

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/changelog/changelog_v111_hero.jpg' | relative_url }}" alt="6. Pestaña Información de la app, aviso automático de actualización y soporte (v1.1.1)" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **Comprobación automática de actualizaciones desde la web**: Consulta periódicamente `mark.jiny.app/version.json`; si existe una versión nueva, muestra un aviso superior y hace parpadear la insignia de versión de la barra de estado **de gris a fondo rojo con texto blanco**. También puedes pulsar **`Buscar actualizaciones`** manualmente en cualquier momento.

</div>
</div>

<div class="ms-doc-article-wide" markdown="1">

- **Membresía y correo oficial de soporte**: Consulta el estado de la prueba de 30 días, planes Basic/Pro/Premium o licencia vitalicia, restaura compras anteriores y accede directamente al correo de soporte **`support@jiny.app`**.
- **Descripciones emergentes (tooltips) en la barra de formato (`v1.1.1`)**: Al pasar el puntero sobre cualquier botón de la barra de formato (o mantener pulsado en móvil), aparece un tooltip con su función y atajo de teclado.

</div>
</article>
</section>

<section class="ms-doc-section" markdown="1">
## 2. Guía completa de atajos de teclado por plataforma

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/manual_shortcuts_hero.jpg' | relative_url }}" alt="2. Guía completa de atajos de teclado por plataforma" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

{% include manual_figure.html lang="es" key="command_palette" %}

{% include manual_figure.html lang="es" key="quick_open" %}

</div>

<article class="ms-doc-article" markdown="1">
### 2.1 Archivos, pestañas, navegación rápida, guardado y búsqueda

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/thumb_tab_shortcuts.jpg' | relative_url }}" alt="2.1 Archivos, pestañas, navegación rápida, guardado y búsqueda" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **Nuevo documento Markdown / nueva pestaña `+` desde modo lectura / cerrar pestaña (`v1.0.4`)**: Botón **`+`** en la barra de pestañas (en todas las plataformas; crea una pestaña editable incluso en solo lectura y permanece visible en iPhone/iPad) · `⌘N` · `⌘T` · `⌘W` (Mac · iPad) · `Ctrl+N` · `Ctrl+T` · `Ctrl+W` (Windows) · `Ctrl+N` (Android).

</div>
</div>

<div class="ms-doc-article-wide" markdown="1">

- **Reordenar pestañas (`v1.0.4`)**: **Arrastrar y soltar** pestañas (pulsación larga en iPad/iPhone; arrastre con ratón y clic derecho Mover a izquierda/derecha o Cerrar otras en Windows; arrastre en Android).
- **Cambio rápido entre pestañas abiertas (`v1.0.4`)**: **`⌘+←` / `⌘+→`** (Mac · teclado externo iPad) · **`Ctrl+←` / `Ctrl+→`** (Windows · teclado externo Android/DeX) · **Deslizar con dos dedos a izquierda/derecha** (táctil en iPhone · iPad · Android).
- **Desplazamiento del documento con teclado (`v1.0.4`)**: En modo solo lectura y anotación (Vista previa y Código): **`↑`/`↓`/`←`/`→`** (desplazamiento vertical y por márgenes expandidos) · **`PageUp`/`PageDown`** · **`Home`/`End`** · **`Espacio`/`Shift+Espacio`** *(mantiene `Espacio+arrastrar` para panoramizar en anotación en macOS)*. Durante la edición (Vista previa, Código y Dividido): **`Ctrl+↑`/`↓`** (Windows · Android) · **`⌘+↑`/`↓`** · **`⌥⌘↑`/`↓`** y `PageUp`/`PageDown` (Mac · teclado externo iPad).
- **Apertura rápida difusa / Paleta de comandos (`>` · `#`)**: `⌘P` / `⇧⌘K` (Mac).
- **Abrir archivo**: `⌘O` (Mac) · `Ctrl+O` (Windows).
- **Añadir carpeta al espacio de trabajo**: `⇧⌘O` (Mac) · `Ctrl+Shift+O` (Windows) · botón `+ Carpeta` en explorador (Android).
- **Guardar / Guardar como**: `⌘S` / `⇧⌘S` (Mac) · `Ctrl+S` / `Ctrl+Shift+S` (Windows) · `Ctrl+S` (Android).
- **Recargar desde disco (cambios externos)**: `⇧⌘R` (Mac) · `Ctrl+Shift+R` (Windows) · deslizar hacia abajo para actualizar (móvil).
- **Deshacer / Rehacer**: `⌘Z` / `⇧⌘Z` (Mac) · `Ctrl+Z` / `Ctrl+Y` (Windows) · `Ctrl+Z` / `Ctrl+Shift+Z` (Android).
- **Buscar y reemplazar en el documento**: `⌘F` (Mac) · `Ctrl+F` (Windows).
- **Búsqueda global en todo el espacio de trabajo**: `⇧⌘F` (Mac).
- **Abrir Ajustes**: `⌘,` (Mac) · botón superior de Ajustes (Windows · iPad · iPhone · Android).

</div>
</article>

<article class="ms-doc-article" markdown="1">
### 2.2 Formato, edición, copiado/pegado y navegación por enlaces

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/thumb_rich_copy_paste.jpg' | relative_url }}" alt="2.2 Formato, edición, copiado/pegado y navegación por enlaces" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **Copiar con formato (HTML+RTF+texto plano) / Pegado inteligente (HTML→GFM)**: `⌥⌘C` / `⇧⌥⌘V` (Mac).
- **Abrir enlaces del documento al instante (URL externa · `#slug` · pestaña `.md` local)**: `⌘+clic` (Vista previa y Código en Mac).
- **Negrita / Cursiva**: `⌘B` / `⌘I` (Mac) · `Ctrl+B` / `Ctrl+I` (Windows · Android).

</div>
</div>

<div class="ms-doc-article-wide" markdown="1">

- **Tachado / Código en línea**: `⇧⌘X` / `⌘E` (Mac) · barra de formato / `Ctrl+E` (Vista previa Windows).
- **Encabezado 1 a Encabezado 6 (`#` a `######`)**: `⌘1` ~ `⌘6` (Mac) · `Ctrl+1` ~ `Ctrl+6` (Vista previa Windows) · `Ctrl+1` ~ `Ctrl+3` (Android).
- **Insertar enlace**: `⌘K` (Mac) · `Ctrl+K` (Vista previa Windows · Android).
- **Inserción unificada `![]()` de imagen, vídeo MP4, audio MP3 y YouTube / bloque de código / 8 gráficos offline / bloque plegable (`:::collapse`) / tabla Excel·CSV / citas `>` en 8 colores (`v1.1.1`)**: `⇧⌘I` / `⌥⌘K` / barra de gráficos · selector de color de citas · menú de tabla (importar Excel/CSV) en todas las plataformas.
- **Extraer bloque seleccionado a archivo `.md` independiente**: `⌥⌘E` (Mac).

</div>
</article>

<article class="ms-doc-article" markdown="1">
### 2.3 Vistas, bloqueo, paneles, anotación, diapositivas, grabación y exportación

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/thumb_kbd_scroll.jpg' | relative_url }}" alt="2.3 Vistas, bloqueo, paneles, anotación, diapositivas, grabación y exportación" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **Alternar bloqueo de edición (protección de solo lectura)**: Botón de candado (Mac) · `Ctrl+L` (Windows · Android).
- **Modo Vista previa / Código / Dividido**: `⌥⌘1` / `⌥⌘2` / `⌥⌘3` (Mac) · `Ctrl+Alt+1` / `2` / `3` (Windows) · selector superior (móvil/tablet).
- **Alternar rápido Vista previa ↔ Código**: `⌘/` (Mac) · `Ctrl+/` (Vista previa Windows).

</div>
</div>

<div class="ms-doc-article-wide" markdown="1">

- **Paneles Espacio de trabajo / Esquema / Git / Recientes**: `⌃⌘1` / `⌃⌘2` / `⌃⌘3` / `⌃⌘4` (Mac) · `Ctrl+Shift+1` / `2` / `3` (Windows) · cajón deslizable izquierdo de esquema (móvil/tablet).
- **Mostrar/ocultar toda la barra lateral izquierda**: `⌥⌘S` (Mac) · botón de explorador superior (Windows).
- **Mostrar/ocultar panel de asistente IA**: `⌥⌘A` (Mac) · `Ctrl+Shift+A` (Windows) · Más → Colaboración IA (Android).
- **Mostrar/ocultar números de línea**: `⌥⌘L` (Mac) · botón de números de línea en barra de formato (Windows).
- **Modo de anotación / visibilidad de la capa de tinta**: `⌥⌘D` / `⌥⌘H` (Mac) · `Ctrl+D` / icono de ojo en barra de anotación (Windows) · `Ctrl+D` / icono de lápiz (Android).
- **Presentación de diapositivas 16:9, estudio de grabación y exportación PPTX (Mac · Windows)**: Iniciar presentación `⌥⌘P` (Mac) / `Ctrl+Alt+P` (Windows), grabar durante la presentación `R`, estudio de grabación `M`, botón **PPTX** del HUD (exportación PowerPoint 16:9 sin conexión), herramientas `V`·`L`·`P`·`H`·`A`·`E`, colores `1`~`6`/`X`, grosor `[`/`]`, bloqueo de desplazamiento `S`, cuadrícula `G`, notas `N`, temporizador `T`, pantalla negra `B`, captura PNG 2x `⌘S`, guía rápida `?`.
- **Acercar / alejar / restablecer zoom al 100 %**: `⌘+` / `⌘-` / `⌘0` (Mac) · botones `-`/`+` / `Ctrl+0` (Windows) · pellizco para zoom (móvil/tablet).
- **Modo Enfoque / Modo Máquina de escribir**: `⌥⌘F` / `⇧⌘T` (Mac) · `Ctrl+Alt+F` / `Ctrl+Shift+T` (Windows).
- **7 formatos de exportación (`.md` combinado · `.md` GitHub · HTML · PDF · PowerPoint `.pptx` · Word `.docx` · PDF diapositivas 16:9)**: `⇧⌘M` / `⇧⌘E` / `⇧⌘P` (Mac) · menú Archivo/Más → Exportar (100 % sin conexión en todas las plataformas).

[← Anterior: 4.2 Finder Quick Look e integración con el SO]({{ '/es/start/productivity/02-os-quicklook.html' | relative_url }}) | [Inicio del manual]({{ '/es/start/' | relative_url }}) | [Siguiente: 5.1 Los 7 formatos de exportación →]({{ '/es/start/export/01-export-formats.html' | relative_url }})

</div>
</article>
</section>
