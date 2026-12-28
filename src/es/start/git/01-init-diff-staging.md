---
layout: docs
title: "7.1 Inicialización de repositorio Git, Diff y gestión de cambios"
section: "Manual de Usuario"
version: MarkSketch v1.1.1
---

# 7.1 Inicialización de repositorio Git, Diff y gestión de cambios

{% include manual_figure.html lang="es" key="git_sidebar" %}

<section class="ms-doc-section" markdown="1">
## 1. Abrir el panel de Git (`⌃⌘3` / `Ctrl+Shift+3`)

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/feat_showcase_git_studio.jpg' | relative_url }}" alt="1. Abrir el panel de Git (⌃⌘3 / Ctrl+Shift+3)" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

- **macOS (`⌃⌘3`) · Windows (`Ctrl+Shift+3`)**: Haz clic en el **icono de rama** del mini carril izquierdo para abrir el cajón de control de código fuente Git integrado.
- **iPad · iPhone**: Abre la hoja de control de versiones Git integrado desde el explorador o el menú de la barra de herramientas *(en Android se prioriza la sincronización en la nube vía SAF)*.
- Si tienes varios espacios de trabajo registrados, podrás ver en tiempo real el estado del repositorio y el número de archivos modificados del espacio de trabajo activo.

</div>
</section>

<section class="ms-doc-section" markdown="1">
## 2. Inicializar un nuevo repositorio Git (`git init` — macOS · iPad · iPhone)

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/git/promo_git_hero.jpg' | relative_url }}" alt="2. Inicializar un nuevo repositorio Git (git init — macOS · iPad · iPhone)" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

Si seleccionas una carpeta de espacio de trabajo que aún no es un repositorio Git, verás la opción **`Inicializar repositorio Git`** *(Windows reconoce automáticamente carpetas que ya sean repositorios Git)*.
- **Botón `Inicializar repositorio Git`**: Crea el repositorio con rama predeterminada `main` y genera automáticamente un archivo `.gitignore` que excluye archivos temporales del SO (`.DS_Store`, `._*`, `Thumbs.db`).
- **Opción de seguimiento de anotaciones `.mkink`**:
  - **Desmarcado (excluir)**: Añade `*.mkink` a `.gitignore` para registrar únicamente archivos `.md` puros en el repositorio del equipo.
  - **Marcado (rastrear)**: Incluye también tus archivos de anotación `.mkink` bajo control de versiones.

</div>
</section>

<section class="ms-doc-section" markdown="1">
## 3. Insignias de archivos modificados y visor Diff en línea

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/thumb_git_diff_pat.jpg' | relative_url }}" alt="3. Insignias de archivos modificados y visor Diff en línea" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

Revisa visualmente líneas añadidas y eliminadas con insignias M, A, U y D junto al visor Diff en línea, preparando o descartando cambios archivo por archivo.

- **Insignias de estado**: Tanto el explorador de archivos como el panel Git muestran el estado de cada archivo mediante insignias de color:
  - **`M` (Modificado)**: Archivo rastreado con cambios pendientes.
  - **`A` (Añadido)**: Archivo nuevo preparado en el área de staging.
  - **`U` (Sin seguimiento)**: Archivo nuevo aún no registrado en Git.
  - **`D` (Eliminado)**: Archivo rastreado que fue borrado.
- **Visor Diff en línea (macOS · iPad · iPhone)**: Haz clic en cualquier archivo de la lista de cambios para comparar con nitidez línea por línea las líneas añadidas (**`+` en verde**) y eliminadas (**`-` en rojo**).

</div>
</section>

<section class="ms-doc-section" markdown="1">
## 4. Preparar (Stage), retirar (Unstage) y descartar cambios

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/strength_05_git_export.jpg' | relative_url }}" alt="4. Preparar (Stage), retirar (Unstage) y descartar cambios" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

- **Preparar (`+`)**: En macOS, iPad e iPhone puedes preparar archivos individualmente o todos a la vez; en Windows, **`Stage & Commit`** prepara y confirma todos los cambios en un paso.
- **Retirar (`-`)**: Devuelve archivos preparados a la lista de cambios del árbol de trabajo.
- **Descartar cambios (Revert — macOS)**: Revierte las modificaciones de un archivo al último commit *(los archivos nuevos sin seguimiento se envían con seguridad a la Papelera tras confirmación)*.

---

[← Anterior: 6.5 Visor PDF, anotación `.pdf.mkink` y presentación]({{ '/es/start/annotation/05-pdf-viewer-ink.html' | relative_url }}) | [Inicio del manual]({{ '/es/start/' | relative_url }}) | [Siguiente: 7.2 Commits, restauración de instantáneas y ramas →]({{ '/es/start/git/02-commits-snapshots-branches.html' | relative_url }})

</div>
</section>
