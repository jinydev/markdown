---
layout: docs
title: "6.2 Sincronización con scroll/zoom y guardado no destructivo .mkink"
section: "Manual de Usuario"
version: MarkSketch v1.1.1
---

# 6.2 Sincronización con desplazamiento/zoom y guardado no destructivo `.mkink`

{% include manual_figure.html lang="es" key="annotation" %}

<section class="ms-doc-section" markdown="1">
## 1. Sincronización 1:1 con las coordenadas del documento al desplazarse o hacer zoom

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/feature_ink_annotation.jpg' | relative_url }}" alt="1. Sincronización 1:1 con las coordenadas del documento al desplazarse o hacer zoom" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

Las herramientas habituales de anotación en pantalla superponen una capa transparente sobre el monitor; en cuanto desplazas el documento o cambias el zoom, los trazos se desalinean del texto.

La capa de anotación de MarkSketch está **anclada directamente al sistema de coordenadas interno del documento Markdown renderizado**:
- **Sincronización con desplazamiento**: Al desplazarte hacia arriba o abajo, tus subrayados, flechas y notas de texto permanecen adheridos con precisión a la frase o bloque de código exacto.
- **Sincronización con zoom**: Aunque aumentes o reduzcas el texto durante una clase (`⌘+`/`⌘-`/`⌘0` en macOS, botones de zoom/`Ctrl+0` en Windows o pellizco en móvil), las anotaciones conservan su proporción y posición nítidas.
- **Anotación en márgenes laterales expandidos y vista panorámica (`v1.0.4` → `v1.1.0`)**:
  - En monitores panorámicos y pantalla completa se amplía el ancho de lectura (`1020px`), y además del cuerpo principal se habilitan **ambos márgenes laterales como zonas escribibles expandidas**. En escritorio (Windows · macOS), **iPad**, **Galaxy Tab** y **Galaxy Z Fold desplegado**, puedes escribir comentarios marginales, flechas y apuntes complementarios al costado del texto.
  - Todas las coordenadas se almacenan tomando la esquina superior izquierda del texto como origen `(0, 0)` (coordenadas `x` negativas en el margen izquierdo y superiores al ancho del cuerpo en el margen derecho), asegurando alineación 1:1 al redimensionar la ventana o cambiar de dispositivo.
  - Al abrir un documento con notas marginales en pantallas estrechas (**ventanas pequeñas, iPhone, teléfonos Galaxy o Z Fold plegado**), se activa automáticamente el **desplazamiento horizontal** para ver toda la anotación sin recortes, sin añadir barras innecesarias en documentos que no tengan notas en los márgenes.

</div>
</section>

<section class="ms-doc-section" markdown="1">
## 2. Guardado no destructivo en archivo secundario `.mkink`

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/man_mkink_sidecar.jpg' | relative_url }}" alt="2. Guardado no destructivo en archivo secundario .mkink" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

Sin tocar un solo carácter de tu .md original, la capa vectorial transparente se guarda aparte en un archivo secundario .mkink anclado 1:1 al desplazamiento.

MarkSketch jamás contamina tu archivo Markdown (`.md`) incrustando datos de dibujo dentro del texto.

```text
mi_proyecto_curso/
├── 01_intro_arquitectura.md        ← Markdown puro (nunca alterado por las anotaciones)
├── 01_intro_arquitectura.mkink     ← Datos vectoriales de anotación Markdown (v1)
├── 01_intro_arquitectura.pdf       ← PDF original (solo lectura · v1.1.0)
├── 01_intro_arquitectura.pdf.mkink ← Datos vectoriales multipágina para PDF (v2 · sin conflictos)
└── img/
    └── diagram.png
```

- **Guardado y restauración automáticos**: Cada vez que dibujas o borras, los cambios se guardan automáticamente en `<documento>.mkink` en la misma carpeta y se restauran intactos al volver a abrir el archivo.
- **Limpieza automática de archivos vacíos**: Si borras todas las anotaciones de un documento, el archivo `.mkink` vacío se elimina automáticamente del disco.
- **Sincronización al mover, renombrar o eliminar**:
  - En todas las plataformas, al renombrar o mover un documento desde MarkSketch, su archivo `.mkink` asociado se actualiza y traslada automáticamente.
  - Al eliminar el documento, su archivo `.mkink` compañero también se limpia de forma segura.
- **Continuidad en la nube entre las 5 plataformas**: Manteniendo `.md` y `.mkink` juntos en iCloud Drive, OneDrive, Google Drive o Git, puedes **anotar con Apple Pencil en iPad o S-Pen en Galaxy Tab y abrir al instante esas mismas notas en Mac o Windows para presentar o exportar a PDF**.
- **Almacenamiento seguro de respaldo**: Incluso al abrir un archivo suelto en una ubicación de solo lectura sin permiso de escritura, las anotaciones se resguardan en el almacenamiento seguro interno de la app.

</div>
</section>

<section class="ms-doc-section" markdown="1">
## 3. Alternar visibilidad de la capa de tinta (`⌥⌘H`)

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/annotation/promo_annotation_hero.jpg' | relative_url }}" alt="3. Alternar visibilidad de la capa de tinta (⌥⌘H)" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

- Puedes **ocultar o mostrar temporalmente las anotaciones en pantalla** sin borrar ningún dato.
- **Atajo**: **`⌥⌘H`** (o el icono de ojo en la barra de formato / menú **Visualización → Mostrar capa de anotación**).
- Muy práctico para comenzar una clase nueva con el texto limpio y activar después las anotaciones previas durante el repaso.

</div>
</section>

<section class="ms-doc-section" markdown="1">
## 4. Uso conjunto de `.mkink` y Git integrado

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/git/promo_git_hero.jpg' | relative_url }}" alt="4. Uso conjunto de .mkink y Git integrado" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

Al inicializar un repositorio desde el panel Git integrado (`⌃⌘3`), puedes decidir si añadir **`*.mkink` a `.gitignore`**:
- **Para apuntes personales (recomendado excluir)**: Añade `*.mkink` a `.gitignore` para subir al repositorio del equipo únicamente el código fuente `.md`.
- **Para temarios compartidos o clases (recomendado rastrear)**: Mantén `.mkink` bajo control de versiones Git para guardar historial, restaurar versiones y sincronizar anotaciones entre dispositivos.

---

[← Anterior: 6.1 Inicio de anotación y 8 herramientas vectoriales]({{ '/es/start/annotation/01-tools-8types.html' | relative_url }}) | [Inicio del manual]({{ '/es/start/' | relative_url }}) | [Siguiente: 6.3 Uso en clases y exportación PDF con anotaciones →]({{ '/es/start/annotation/03-lecture-pdf.html' | relative_url }})

</div>
</section>
