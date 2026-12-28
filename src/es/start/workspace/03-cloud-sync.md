---
layout: docs
title: "2.3 Estrategias de sincronización en la nube (iCloud · OneDrive · Google Drive)"
section: "Manual de Usuario"
version: MarkSketch v1.1.1
---

# 2.3 Estrategias de sincronización en la nube (iCloud · OneDrive · Google Drive)

MarkSketch no encierra tus archivos en un servidor propietario: adopta un enfoque **Local-First** en el que simplemente conectas como espacio de trabajo **las carpetas de tu unidad en la nube habitual**.
Gracias a ello, **el coste adicional mensual de sincronización es de $0**, y tus archivos originales `.md`, anotaciones `.mkink` y carpetas de imágenes `./img/` se sincronizan íntegramente entre las 5 plataformas.

---

{% include manual_figure.html lang="es" key="workbench" %}

<section class="ms-doc-section" markdown="1">
## 1. Nube recomendada según tu combinación de dispositivos

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/man_cloud_sync.jpg' | relative_url }}" alt="1. Nube recomendada según tu combinación de dispositivos" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

Usa iCloud Drive en el ecosistema Apple, OneDrive en entornos mixtos con Windows y Google Drive o Git integrado en flujos Android o de equipo para sincronizar sin conflictos.

</div>

<article class="ms-doc-article" markdown="1">
### 1. Ecosistema Apple (Mac · iPad · iPhone) → **iCloud Drive**

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/platform_01_mac.jpg' | relative_url }}" alt="1. Ecosistema Apple (Mac · iPad · iPhone) → iCloud Drive" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **Mac**: Pulsa `⇧⌘O` para registrar `iCloud Drive/MarkSketch` (o cualquier carpeta de iCloud) como espacio de trabajo.
- **iPad · iPhone**: En el explorador, toca `+` → **`Conectar carpeta de iCloud Drive`** y selecciona la misma carpeta.
- **Flujo de trabajo real**: Redacta tus apuntes de clase cómodamente con teclado en el Mac; al llegar al aula, abre tu iPad y encontrarás el documento recién guardado listo para anotar con Apple Pencil (`.mkink`) y presentar diapositivas 16:9.

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### 2. Entorno mixto Windows PC + Mac + Android → **Microsoft OneDrive**

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/platform_02_windows.jpg' | relative_url }}" alt="2. Entorno mixto Windows PC + Mac + Android → Microsoft OneDrive" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **Windows**: Al instalar MarkSketch, detecta automáticamente `%OneDrive%\MarkSketch` para vincularlo con un clic.
- **macOS**: Añade tu carpeta local sincronizada de OneDrive mediante `⇧⌘O`.
- **Android**: Desde `+` → **Conectar carpeta en la nube**, vincúlala a través de OneDrive para abrir y editar al vuelo.

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### 3. Teléfonos, plegables y tablets de 14" Android → **Google Drive**

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/platform_04_android.jpg' | relative_url }}" alt="3. Teléfonos, plegables y tablets de 14&quot; Android → Google Drive" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **Android**: Registra tu carpeta de Google Drive mediante el selector del sistema (SAF) para continuar tus documentos en teléfono clásico, Galaxy Fold o tablet de 14 pulgadas.
- **Integración en escritorio**: Instala la app de escritorio de Google Drive en Mac o Windows y añade la carpeta local reflejada como espacio de trabajo para una sincronización completa.

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### 4. Desarrolladores y documentación técnica en equipo → **Git integrado + GitHub / GitLab**

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/git/promo_git_github_sync.jpg' | relative_url }}" alt="4. Desarrolladores y documentación técnica en equipo → Git integrado + GitHub / GitLab" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- Si quieres evitar conflictos de archivos en la nube y conservar historial de commits y ramas con total precisión, gestiona tu espacio de trabajo como repositorio Git.
- Consulta todos los detalles en la [guía de control de código fuente Git integrado]({{ '/es/git/' | relative_url }}).

</div>
</div>
</article>
</section>

<section class="ms-doc-section" markdown="1">
## 2. Tres consejos profesionales para evitar conflictos entre dispositivos

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/thumb_autosave_lock.jpg' | relative_url }}" alt="2. Tres consejos profesionales para evitar conflictos entre dispositivos" loading="lazy">
</figure>

<article class="ms-doc-article" markdown="1">
### 1. Pulsa `Recargar` (`⇧⌘R`) en cuanto aparezca el aviso de cambio externo

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/thumb_autosave_lock.jpg' | relative_url }}" alt="1. Pulsa Recargar (⇧⌘R) en cuanto aparezca el aviso de cambio externo" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- Si tomas notas y guardas en tu iPad y luego regresas al Mac, el botón superior **`Recargar`** en macOS encenderá automáticamente un punto naranja de aviso.
- Pulsa `⇧⌘R` antes de empezar a editar para cargar la versión más reciente del `.md` y de la tinta `.mkink`, evitando conflictos de guardado.

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### 2. Mantén siempre rutas relativas para imágenes (`./img/`)

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/thumb_rich_copy_paste.jpg' | relative_url }}" alt="2. Mantén siempre rutas relativas para imágenes (./img/)" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- Al pegar imágenes, MarkSketch las guarda por defecto en la ruta relativa `./img/` junto al documento.
- Como no utiliza rutas absolutas (`/Users/nombre/...`), una imagen insertada en Mac se muestra al 100 % sin enlaces rotos en iPad, Windows y Android.

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### 3. Guarda siempre cada documento junto a su archivo `.mkink` en la misma carpeta

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/man_mkink_sidecar.jpg' | relative_url }}" alt="3. Guarda siempre cada documento junto a su archivo .mkink en la misma carpeta" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- `clase.md` y `clase.mkink` funcionan en pareja dentro de la misma carpeta.
- Al renombrar o mover documentos desde el explorador interno de MarkSketch, el archivo `.mkink` se actualiza automáticamente, por lo que recomendamos organizar los archivos desde dentro de la propia app.

</div>
</div>

<div class="ms-doc-article-wide" markdown="1">

[← Anterior: 2.2 Multipestaña, recientes y apertura rápida]({{ '/es/start/workspace/02-multitab-quickopen.html' | relative_url }}) | [Inicio del manual]({{ '/es/start/' | relative_url }}) | [Siguiente: 2.4 Deslizar en móvil y mover archivos →]({{ '/es/start/workspace/04-mobile-swipe-move.html' | relative_url }})

</div>
</article>
</section>
