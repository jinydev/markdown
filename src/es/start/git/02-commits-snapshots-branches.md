---
layout: docs
title: "7.2 Commits, mensajes con IA, restauración de instantáneas y ramas"
section: "Manual de Usuario"
version: MarkSketch v1.1.1
---

# 7.2 Commits, mensajes de commit con IA, restauración de instantáneas y ramas

{% include manual_figure.html lang="es" key="git_sidebar" %}

<section class="ms-doc-section" markdown="1">
## 1. Crear commits y «Generar mensaje con IA»

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/thumb_ai_chat_diff.jpg' | relative_url }}" alt="1. Crear commits y «Generar mensaje con IA»" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

1. Escribe un resumen de tus cambios en el campo de mensaje de commit en la parte superior del panel Git (**macOS · Windows · iPad · iPhone**).
2. **Sugerencia automática de mensaje de commit con IA (macOS · iPad · iPhone · Premium)**: Pulsa **`Generar mensaje con IA`** para que la IA analice el Diff preparado (o del árbol de trabajo) y redacte automáticamente un mensaje claro y preciso *(requiere tener configurada una clave API de IA o un LLM local en Ajustes)*.
3. Pulsa **`Commit`** (o **`Stage & Commit`** en Windows) para guardar la instantánea.
4. **Autoría automática**: macOS e iPadOS utilizan el autor definido en la configuración de remoto/autenticación (o `MarkSketch User` por defecto), mientras que Windows emplea tu `git config user.name/email` local.

</div>
</section>

<section class="ms-doc-section" markdown="1">
## 2. Explorar instantáneas de commits anteriores y restaurar en un clic (macOS)

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/git/promo_git_snapshot_time.jpg' | relative_url }}" alt="2. Explorar instantáneas de commits anteriores y restaurar en un clic (macOS)" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

Haz clic en cualquier punto de la línea temporal de commits para inspeccionar el texto original de aquella fecha y restaurar esa instantánea con total seguridad en un clic.

Cuando necesitas recuperar un párrafo o una versión completa anterior tras realizar grandes cambios, puedes viajar en el tiempo con seguridad *(iPad e iPhone permiten consultar el historial reciente de commits)*.

1. Haz clic en cualquier commit anterior dentro del **Historial de commits recientes** en la parte inferior del panel Git.
2. Se abre el **visor de instantáneas**, donde puedes explorar los archivos modificados en ese commit y leer el contenido Markdown íntegro de aquel momento.
3. Tras verificar el documento deseado, pulsa **Restaurar** para devolverlo a ese estado exacto; el estado inmediatamente anterior queda además protegido en tu pila de deshacer (`⌘Z`).

</div>
</section>

<section class="ms-doc-section" markdown="1">
## 3. Gestión de ramas (cambiar y crear ramas nuevas — macOS)

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/feat_showcase_git_studio.jpg' | relative_url }}" alt="3. Gestión de ramas (cambiar y crear ramas nuevas — macOS)" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

Al preparar una nueva edición o borrador experimental de un documento largo, trabaja en una rama separada sin tocar tu rama principal (`main`) *(Windows, iPad e iPhone muestran la rama activa actual)*.

- **Cambiar de rama**: Selecciona otra rama local en el desplegable superior del panel Git para cambiar al instante.
- **Crear rama nueva**: Elige **`Crear rama nueva...`** en el menú de ramas, introduce un nombre (por ejemplo `draft/capitulo2`) y se creará y activará a partir del commit actual.
- Si existen cambios sin guardar con riesgo de conflicto en el árbol de trabajo, la aplicación te avisa con claridad para proteger tus datos.

---

[← Anterior: 7.1 Inicialización de repositorio Git y Diff]({{ '/es/start/git/01-init-diff-staging.html' | relative_url }}) | [Inicio del manual]({{ '/es/start/' | relative_url }}) | [Siguiente: 7.3 Repositorio remoto (GitHub) y autenticación segura con PAT →]({{ '/es/start/git/03-remote-pat-security.html' | relative_url }})

</div>
</section>
