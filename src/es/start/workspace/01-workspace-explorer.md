---
layout: docs
title: "2.1 Espacio de trabajo y explorador de archivos"
section: "Espacio de trabajo y gestión de archivos"
version: MarkSketch v1.1.1
---

# 2.1 Espacio de trabajo (Workspace) y explorador de archivos (`⌃⌘1` / `Ctrl+Shift+1`)

MarkSketch es una **aplicación Markdown Local-First** que nunca encierra tus documentos en una base de datos propietaria ni en un servidor en la nube cerrado. Igual que en VS Code, abre y gestiona **archivos `.md` puros directamente desde tus carpetas locales o sincronizadas en la nube**, manteniendo compatibilidad al 100 % con otros editores, Git y tus copias de seguridad.

---

{% include manual_figure.html lang="es" key="workbench" %}

<section class="ms-doc-section" markdown="1">
## 1. Estructura de espacios de trabajo locales y en la nube por plataforma

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/man_cloud_sync.jpg' | relative_url }}" alt="1. Estructura de espacios de trabajo locales y en la nube por plataforma" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

Conecta directamente carpetas locales y de iCloud, OneDrive o Google Drive en las 5 plataformas (macOS, Windows, iPad, iPhone y Android) para sincronizar .md y .mkink.

</div>

<article class="ms-doc-article" markdown="1">
### macOS

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/platform_01_mac.jpg' | relative_url }}" alt="macOS" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **Registro multi-raíz ilimitado**: Añade cualquier número de carpetas locales con `⇧⌘O` o haciendo clic derecho en el explorador (se guardan de forma persistente mediante Security-Scoped Bookmarks).

</div>
</div>

<div class="ms-doc-article-wide" markdown="1">

- **Propuesta automática de registro al abrir un archivo suelto (`v1.1.0`)**: Cuando abres directamente un `.md` o `.pdf` desde Finder cuya carpeta aún no forma parte del espacio de trabajo, MarkSketch te pregunta una sola vez si deseas registrarla para explorar al instante el resto de archivos y subcarpetas en la barra lateral *(no vuelve a preguntar por carpetas ya registradas)*.
- **Integración con sincronización en la nube**: Registra directamente tus carpetas sincronizadas localmente de **iCloud Drive**, OneDrive, Dropbox o Google Drive como espacio de trabajo.

</div>
</article>

<article class="ms-doc-article" markdown="1">
### Windows

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/platform_02_windows.jpg' | relative_url }}" alt="Windows" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **Carpeta de documentos predeterminada**: Se crea automáticamente `%USERPROFILE%\Documents\MarkSketch` como espacio de trabajo inicial y se admite la apertura directa de `.md`, `.markdown`, `.mkd` y `.pdf` desde el Explorador de Windows.

</div>
</div>

<div class="ms-doc-article-wide" markdown="1">

- **Propuesta automática de registro al abrir un archivo suelto (`v1.1.0`)**: Al abrir un archivo fuera de tus carpetas registradas, ofrece una vez añadir su carpeta padre al espacio de trabajo para continuar leyendo documentos relacionados sin fricción.
- **Detección automática de OneDrive**: Si existe `%OneDrive%\MarkSketch`, se registra automáticamente; además puedes añadir carpetas locales o en la nube sin límite con `Ctrl+Shift+O`.

</div>
</article>

<article class="ms-doc-article" markdown="1">
### iPad · iPhone (3 espacios de almacenamiento)

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/platform_03_ios.jpg' | relative_url }}" alt="iPad · iPhone (3 espacios de almacenamiento)" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **1. Biblioteca interna de la app**: Espacio listo para empezar a escribir sin configuración previa.
- **2. Carpetas locales externas del dispositivo**: Vincula carpetas de «En mi iPad/iPhone» para conservar tus archivos incluso si eliminas la app.
- **3. iCloud Drive**: Sincroniza automáticamente documentos `.md` y anotaciones `.mkink` entre Mac, iPad e iPhone.

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### Android (3 espacios de almacenamiento · SAF)

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/platform_04_android.jpg' | relative_url }}" alt="Android (3 espacios de almacenamiento · SAF)" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **1. Biblioteca interna (`MarkSketchDocs`)**: Espacio predeterminado para crear y organizar notas de inmediato.
- **2. Carpetas locales del dispositivo**: Registra carpetas del almacenamiento interno o tarjeta SD mediante el selector oficial de Android (SAF), conservando los archivos tras desinstalar la app.
- **3. Almacenamiento en la nube (Google Drive · OneDrive · Dropbox)**: Conecta carpetas en la nube o abre archivos individuales directamente.

</div>
</div>

<div class="ms-doc-article-wide" markdown="1">

> **Seguridad al desvincular un espacio de trabajo**: Quitar una carpeta raíz de la lista de espacios de trabajo nunca borra archivos reales del disco ni de la nube; únicamente elimina el vínculo dentro de la aplicación.

</div>
</article>
</section>

<section class="ms-doc-section" markdown="1">
## 2. Gestión rápida de archivos, gesto móvil para nota nueva y movimiento de carpetas

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/man_explorer_drag.jpg' | relative_url }}" alt="2. Gestión rápida de archivos, gesto móvil para nota nueva y movimiento de carpetas" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

Explorador Pro v1.1.1: creación de subcarpetas, arrastre intra y entre espacios de trabajo (moviendo .mkink junto al archivo), renombrado con protección automática de .md e inserción por clic derecho de Excel/CSV.

</div>

<article class="ms-doc-article" markdown="1">
### 1. Crear, mover, renombrar y eliminar archivos y carpetas (`Explorador Pro v1.1.1`)

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/man_explorer_drag.jpg' | relative_url }}" alt="1. Crear, mover, renombrar y eliminar archivos y carpetas (Explorador Pro v1.1.1)" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **Crear archivo o subcarpeta en la carpeta seleccionada**: Con una raíz o subcarpeta seleccionada, haz clic derecho o pulsa los iconos **`Nuevo archivo` / `Nueva carpeta`** de la cabecera del explorador para crear archivos o rutas anidadas (como `capitulos/semana01`) justo en esa ubicación.

</div>
</div>

<div class="ms-doc-article-wide" markdown="1">

- **Arrastrar y soltar y menú Mover dentro y entre espacios de trabajo (sincronización de `.mkink`)**: Mueve archivos o carpetas con seguridad dentro del mismo espacio de trabajo o hacia otro espacio de trabajo mediante arrastrar y soltar o el menú contextual **`Mover...`**. Bloquea automáticamente movimientos circulares (meter una carpeta padre dentro de sí misma) y actualiza de forma sincronizada los archivos `.mkink` / `.pdf.mkink` asociados y las rutas de las pestañas abiertas.
- **Renombrado con protección automática de `.md` y duplicación**: Al renombrar un archivo Markdown, la extensión `.md` se oculta automáticamente y se vuelve a añadir al guardar para evitar borrarla por accidente. Al usar **`Duplicar`** en el menú contextual, la capa de anotación `.mkink` también se duplica.
- **Filtro rápido, 4 órdenes, archivos ocultos y copia de ruta**: Filtra nombres de archivo en tiempo real, ordena en 4 modos (nombre A–Z / Z–A, modificado recientemente, tipo de archivo), alterna la visibilidad de archivos ocultos, expande/contrae todo y copia rutas absolutas o relativas.
- **Abrir repositorio de GitHub desde la raíz del espacio de trabajo (`v1.1.1`)**: Haz clic derecho en una raíz vinculada a un remoto de GitHub (`origin`) y elige **`GitHub — Abrir en el navegador predeterminado`** para abrir el repositorio en tu navegador del sistema (compatible con sesiones autenticadas de repositorios privados).
- **Insertar tabla desde archivos Excel (`.xlsx`) o CSV por clic derecho (`v1.1.1`)**: Haz clic derecho sobre un archivo `.xlsx`, `.csv` o `.tsv` en el explorador para insertarlo directamente como tabla Markdown en el documento actual.
- **Abrir en el gestor de archivos del sistema**: En escritorio, haz clic derecho → **`Mostrar en Finder` (macOS)** o **`Abrir en el Explorador de Windows` (Windows)** para ir a la ubicación real en disco.

</div>
</article>

<article class="ms-doc-article" markdown="1">
### 2. Gesto de deslizar a la izquierda para crear documento nuevo (iPad · iPhone · Android)

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/man_mobile_swipe.jpg' | relative_url }}" alt="2. Gesto de deslizar a la izquierda para crear documento nuevo (iPad · iPhone · Android)" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

Captura ideas al instante en móvil y tablet sin detenerte a pensar un nombre de archivo antes de escribir:

1. En la lista de archivos/carpetas, **desliza hacia la izquierda** para abrir al instante un documento vacío listo para escribir *(en tablets Android de 14" entra automáticamente en modo dividido)*.
2. Redacta tu nota o añade anotaciones y, al volver atrás, aparecerá el **diálogo de guardado**.

</div>
</div>

<div class="ms-doc-article-wide" markdown="1">

3. El **primer encabezado `#` del texto se propone automáticamente como nombre de archivo** y solo debes elegir la carpeta de destino (interna, local o iCloud/Google Drive/OneDrive) para guardarlo de una vez.
{: start="3"}

</div>
</article>
</section>

<section class="ms-doc-section" markdown="1">
## 3. Búsqueda global, visor de imágenes nativo y visor PDF de solo lectura (`v1.1.0`)

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/feat_showcase_pdf_ink.jpg' | relative_url }}" alt="3. Búsqueda global, visor de imágenes nativo y visor PDF de solo lectura (v1.1.0)" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

{% include manual_figure.html lang="es" key="workspace_search" %}

</div>

<article class="ms-doc-article" markdown="1">
### Búsqueda global en todo el espacio de trabajo (`⇧⌘F`)

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/man_quickopen_modes.jpg' | relative_url }}" alt="Búsqueda global en todo el espacio de trabajo (⇧⌘F)" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- Busca simultáneamente dentro del contenido de todos los archivos Markdown registrados en tus espacios de trabajo y salta directamente a la línea exacta.

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### Visor nativo de imágenes integrado (`10 % ~ 500 %`)

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/thumb_ai_image_svg.jpg' | relative_url }}" alt="Visor nativo de imágenes integrado (10 % ~ 500 %)" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- Al hacer clic en una imagen (`png`, `jpg`, `webp`, `heic`, `svg`, etc.) en el explorador, se abre el visor nativo manteniendo tu documento abierto, con control deslizante de zoom, pellizco para ampliar, fondo ajedrezado y botón **`Insertar en el documento`**.

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### Visor PDF de solo lectura y anotación `.pdf.mkink` (5 plataformas · `v1.1.0`)

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/feat_showcase_pdf_ink.jpg' | relative_url }}" alt="Visor PDF de solo lectura y anotación .pdf.mkink (5 plataformas · v1.1.0)" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- Al hacer clic en cualquier archivo `.pdf` del árbol de archivos, se abre inmediatamente en un visor de solo lectura que protege el PDF original, listo para anotar varias páginas en `.pdf.mkink` o presentar en formato 16:9. Consulta [6.5 Lectura de PDF, anotación `.pdf.mkink` y presentación]({{ '/es/start/annotation/05-pdf-viewer-ink.html' | relative_url }}).

</div>
</div>

<div class="ms-doc-article-wide" markdown="1">

[← Anterior: 1.3 Prueba de 30 días, planes y restauración]({{ '/es/start/getting-started/03-plans-restore.html' | relative_url }}) | [Inicio del manual]({{ '/es/start/' | relative_url }}) | [Siguiente: 2.2 Multipestaña, recientes y apertura rápida →]({{ '/es/start/workspace/02-multitab-quickopen.html' | relative_url }})

</div>
</article>
</section>
