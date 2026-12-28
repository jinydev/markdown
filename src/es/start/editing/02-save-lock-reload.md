---
layout: docs
title: "3.2 Guardado, autoguardado, bloqueo de edición y recarga"
section: "Manual de Usuario"
version: MarkSketch v1.1.1
---

# 3.2 Guardado, autoguardado, bloqueo de edición y recarga (`⇧⌘R`)

MarkSketch guarda todos tus documentos como **archivos `.md` puros directamente en tus carpetas locales o sincronizadas en la nube**. Al no existir una base de datos propietaria, en cuanto guardas puedes ver los cambios al instante en VS Code, Cursor, Git, iCloud o OneDrive.

---

{% include manual_figure.html lang="es" key="settings" %}

<section class="ms-doc-section" markdown="1">
## 1. Bloqueo de edición por defecto (protección de solo lectura)

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/thumb_autosave_lock.jpg' | relative_url }}" alt="1. Bloqueo de edición por defecto (protección de solo lectura)" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

El bloqueo de edición por defecto protege contra borrados accidentales durante la lectura, y la numeración automática al guardar (v1.1.1) evita sobrescribir archivos existentes con el mismo nombre.

Evita por completo el problema de borrar texto por accidente o desplegar el teclado en pantalla mientras lees, te desplazas o presentas un documento en tablet.

</div>

<article class="ms-doc-article" markdown="1">
### Lectura segura, edición en un clic

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/thumb_autosave_lock.jpg' | relative_url }}" alt="Lectura segura, edición en un clic" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **Estado de apertura predeterminado (`Solo lectura`)**: Los documentos existentes se abren bloqueados para que puedas desplazarte, navegar por el esquema, buscar o presentar con tranquilidad.

</div>
</div>

<div class="ms-doc-article-wide" markdown="1">

- **Desbloqueo instantáneo (`Editando`)**: Haz clic en la **píldora de bloqueo** de la barra de estado inferior, en el **icono de candado** superior/izquierdo o pulsa **`Ctrl+L`** (Windows · teclado Android) para pasar al instante al modo de edición.
- **Guardado automático al volver a bloquear**: Cuando terminas de editar y vuelves a activar el candado, los cambios pendientes se guardan automáticamente en disco.
- *(Los documentos nuevos creados mediante `+` o deslizando a la izquierda se abren ya desbloqueados para que empieces a escribir de inmediato.)*

</div>
</article>
</section>

<section class="ms-doc-section" markdown="1">
## 2. Renombrado en línea, guardado manual y autoguardado

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/man_editing_focus.jpg' | relative_url }}" alt="2. Renombrado en línea, guardado manual y autoguardado" loading="lazy">
</figure>

<article class="ms-doc-article" markdown="1">
### Renombrado en línea en la barra de título (protección automática de `.md` · `v1.1.1`)

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/thumb_tab_context_menu.jpg' | relative_url }}" alt="Renombrado en línea en la barra de título (protección automática de .md · v1.1.1)" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- Haz clic en la **insignia con el nombre del archivo** en la parte superior izquierda del escritorio para cambiar el nombre sin cuadros de diálogo adicionales.
- En los archivos `.md`, el campo de edición oculta automáticamente la extensión `.md` y la vuelve a añadir al confirmar, impidiendo que la borres por error.
- Al cambiar el nombre del documento, su archivo de tinta asociado **`.mkink` en la misma carpeta se renombra automáticamente junto con él**.

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### Numeración automática al guardar documentos nuevos — protección contra sobrescritura (`v1.1.1`)

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/thumb_tab_plus_unlock.jpg' | relative_url }}" alt="Numeración automática al guardar documentos nuevos — protección contra sobrescritura (v1.1.1)" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- Al guardar por primera vez un documento nuevo (`⌘S` / `Ctrl+S`, renombrado en barra de título o nuevo archivo en el explorador), si ya existe un archivo con el mismo nombre en la carpeta de destino, MarkSketch **nunca sobrescribe el archivo existente: añade numeración automática como `Nombre 2.md`, `Nombre 3.md`**.
- Si el título ya contiene un año como `Informe 2026.md`, lo conserva intacto como `Informe 2026 2.md`; y si ya existen `Acta.md` y `Acta 2.md`, continúa de forma natural con `Acta 3.md`.

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### Guardado manual y autoguardado (Auto-Save)

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/feature_local_first_ecosystem.jpg' | relative_url }}" alt="Guardado manual y autoguardado (Auto-Save)" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **Guardado manual**: `⌘S` / `Ctrl+S` (Guardar como: `⇧⌘S` / `Ctrl+Shift+S`).
- **Autoguardado por plataforma** (configurable en `⌘,` / Ajustes):
  - **macOS**: Guardado periódico cada 3 a 60 segundos (predeterminado: 5 s), mostrando la hora del último guardado en la barra de estado.
  - **Windows**: Autoguardado con retardo de 0,9 s tras dejar de escribir.
  - **iPad · iPhone**: Autoguardado tras 1,2 s de pausa y al salir de la pantalla.
  - **Android**: Autoguardado tras 1,5 s de pausa y al salir de la pantalla.

</div>
</div>
</article>
</section>

<section class="ms-doc-section" markdown="1">
## 3. Integración con editores externos y nube mediante `Recargar` (`⇧⌘R` / `Ctrl+Shift+R`)

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/man_cloud_sync.jpg' | relative_url }}" alt="3. Integración con editores externos y nube mediante Recargar (⇧⌘R / Ctrl+Shift+R)" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

Cuando un archivo cambia en disco desde VS Code, Cursor, un `git pull` en terminal o una sincronización de iCloud Drive / OneDrive desde otro dispositivo, MarkSketch te ayuda a incorporar los cambios de forma segura.

</div>

<article class="ms-doc-article" markdown="1">
### Detección automática de cambios y recarga segura

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/man_cloud_sync.jpg' | relative_url }}" alt="Detección automática de cambios y recarga segura" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **Punto naranja de aviso**: Cuando el archivo en disco cambia externamente, aparece automáticamente un indicador naranja sobre el botón superior **`Recargar`**.

</div>
</div>

<div class="ms-doc-article-wide" markdown="1">

- **Ejecutar `Recargar` (`⇧⌘R` / `Ctrl+Shift+R`)**:
  - Si no tienes cambios locales sin guardar, recarga al instante el `.md`, la anotación `.mkink` y las imágenes más recientes desde disco.
  - Si quedan cambios locales sin guardar, muestra primero un diálogo de confirmación para evitar perder tu trabajo.
  - En macOS, el estado previo a la recarga también se conserva en la pila de deshacer para poder recuperarlo con **`⌘Z`** si fuera necesario.

</div>
</article>
</section>

<section class="ms-doc-section" markdown="1">
## 4. Guardado automático de capturas e imágenes (`./img/`)

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/thumb_ai_image_svg.jpg' | relative_url }}" alt="4. Guardado automático de capturas e imágenes (./img/)" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

- Al **pegar (`⌘V` / `Ctrl+V`)** una captura de pantalla o imagen del portapapeles, o insertarla desde el botón de imagen (`⇧⌘I`), el archivo se guarda automáticamente en **`./img/`** junto al documento y se inserta la ruta relativa `![descripción](./img/archivo.png)`.
- Puedes personalizar el nombre de la carpeta de imágenes y las reglas de ruta en los Ajustes (`⌘,`) según la convención de tu proyecto.
- Si escribes `![]()` en el documento, se muestra una tarjeta de marcador clicable para seleccionar una imagen al instante.

---

[← Anterior: 3.1 Modos de edición y división 1:1]({{ '/es/start/editing/01-editing-modes.html' | relative_url }}) | [Inicio del manual]({{ '/es/start/' | relative_url }}) | [Siguiente: 3.3 Herramientas de enfoque, plegado y 4 temas →]({{ '/es/start/editing/03-focus-folding-themes.html' | relative_url }})

</div>
</section>
