---
layout: docs
title: "4.2 Finder Quick Look, nuevo documento contextual e integración con el SO"
section: "Manual de Usuario"
version: MarkSketch v1.1.1
---

# 4.2 Finder Quick Look, nuevo documento por clic derecho e integración con el SO

MarkSketch es una aplicación puramente nativa integrada a fondo con tu sistema operativo. Incluso sin abrir la aplicación, puedes previsualizar, crear y abrir documentos Markdown directamente desde **Finder, el Explorador de Windows o la app Archivos de iOS**.

---

{% include manual_figure.html lang="es" key="workbench" %}

<section class="ms-doc-section" markdown="1">
## 1. Vista rápida en macOS Finder Quick Look (previsualización con `Espacio`)

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/man_quicklook_os.jpg' | relative_url }}" alt="1. Vista rápida en macOS Finder Quick Look (previsualización con Espacio)" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

Selecciona cualquier archivo .md en macOS Finder y pulsa Espacio para previsualizar Markdown2, gráficos, Mermaid y hasta tus anotaciones .mkink sin abrir la app.

Por defecto, Finder solo muestra texto plano sin formato cuando pulsas `Espacio` sobre un archivo `.md`. Al activar la extensión Quick Look de MarkSketch, Finder se convierte de inmediato en un visor Markdown de alta calidad.

</div>

<article class="ms-doc-article" markdown="1">
### Qué se renderiza directamente en Finder

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/feature_finder_quicklook.jpg' | relative_url }}" alt="Qué se renderiza directamente en Finder" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **Markdown estándar + sintaxis extendida Markdown2**: Columnas (`:::columns`), cajas destacadas (callouts), tamaño y alineación de imágenes y fórmulas matemáticas KaTeX.
- **Diagramas Mermaid 100 % sin conexión**: Muestra el diagrama vectorial SVG renderizado en lugar de código fuente.

</div>
</div>

<div class="ms-doc-article-wide" markdown="1">

- **Superposición de anotaciones `.mkink`**: Incluso los trazos de resaltador y flechas guardados en el archivo `.mkink` asociado se visualizan en la vista rápida de Finder.
- **Adaptación automática al modo Claro/Oscuro del sistema**: Ajusta su aspecto automáticamente según la apariencia de macOS.

</div>
</article>

<article class="ms-doc-article" markdown="1">
### Cómo verificar su activación

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/man_quicklook_os.jpg' | relative_url }}" alt="Cómo verificar su activación" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- Al abrir MarkSketch por primera vez, la extensión se registra automáticamente. Si Finder sigue mostrando texto plano, comprueba en **Ajustes del Sistema de macOS → General → Ítems de inicio de sesión y extensiones → Vista rápida (Quick Look)** que el interruptor de **MarkSketch** esté activado.

</div>
</div>
</article>
</section>

<section class="ms-doc-section" markdown="1">
## 2. «Nuevo documento Markdown» en Finder y asociación como app predeterminada

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/feature_finder_quicklook.jpg' | relative_url }}" alt="2. «Nuevo documento Markdown» en Finder y asociación como app predeterminada" loading="lazy">
</figure>

<article class="ms-doc-article" markdown="1">
### Establecer MarkSketch como editor predeterminado de `.md` en un clic

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/platform_01_mac.jpg' | relative_url }}" alt="Establecer MarkSketch como editor predeterminado de .md en un clic" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

1. En MarkSketch, abre **`⌘,` (Ajustes) → Finder · App predeterminada**.
2. Haz clic en **«Establecer MarkSketch como app predeterminada para .md»**; a partir de ese momento, al hacer doble clic en cualquier archivo `.md` en Finder se abrirá al instante en MarkSketch.

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### Crear un nuevo archivo `.md` por clic derecho en cualquier carpeta de Finder

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/thumb_tab_context_menu.jpg' | relative_url }}" alt="Crear un nuevo archivo .md por clic derecho en cualquier carpeta de Finder" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- Gracias a la integración con los Servicios de macOS, haz **clic derecho en la carpeta deseada en Finder → Servicios → `New Markdown Document (MarkSketch)`** para crear un archivo `.md` nuevo y abrirlo de inmediato en el editor.

</div>
</div>
</article>
</section>

<section class="ms-doc-section" markdown="1">
## 3. Integración con el Explorador de Windows y gestores de archivos móviles

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/platform_02_windows.jpg' | relative_url }}" alt="3. Integración con el Explorador de Windows y gestores de archivos móviles" loading="lazy">
</figure>

<article class="ms-doc-article" markdown="1">
### Windows 10/11 (Microsoft Store)

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/platform_02_windows.jpg' | relative_url }}" alt="Windows 10/11 (Microsoft Store)" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- La instalación del paquete oficial MSIX registra automáticamente las asociaciones de archivos `.md`, `.markdown` y `.mkd` para abrirlos con doble clic desde el Explorador de Windows.
- Detecta automáticamente `%OneDrive%\MarkSketch` para conectarlo a tu espacio de trabajo al instante.

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### App Archivos en iPad/iPhone y gestores de archivos en Android

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/platform_03_ios.jpg' | relative_url }}" alt="App Archivos en iPad/iPhone y gestores de archivos en Android" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- Toca un archivo `.md` o elige **«Abrir en MarkSketch»** desde la app **Archivos** de iOS/iPadOS o el gestor de archivos de Android para editar y guardar directamente en su ruta original.

</div>
</div>

<div class="ms-doc-article-wide" markdown="1">

[← Anterior: 4.1 Paleta de comandos y búsqueda global]({{ '/es/start/productivity/01-command-palette-search.html' | relative_url }}) | [Inicio del manual]({{ '/es/start/' | relative_url }}) | [Siguiente: 4.3 Ajustes, 8 idiomas y todos los atajos →]({{ '/es/start/productivity/03-settings-shortcuts.html' | relative_url }})

</div>
</article>
</section>
