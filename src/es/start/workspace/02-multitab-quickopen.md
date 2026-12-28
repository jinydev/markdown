---
layout: docs
title: "2.2 Multipestaña, recientes y apertura rápida (⌘P)"
section: "Espacio de trabajo y gestión de archivos"
version: MarkSketch v1.1.1
---

# 2.2 Multipestaña, recientes y apertura rápida (`⌘P`)

Aunque trabajes simultáneamente con 5 o 10 documentos, no hace falta rebuscar una y otra vez en el árbol de carpetas. Dominar las pestañas múltiples, el reordenamiento por arrastre, el historial de archivos recientes y la apertura rápida difusa (Fuzzy) multiplica tu velocidad de navegación.

---

{% include manual_figure.html lang="es" key="quick_open" %}

<section class="ms-doc-section" markdown="1">
## 1. Barra de pestañas múltiples (`⌘T` · `+` · reordenar arrastrando · `⌘/Ctrl+←/→`)

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/man_tab_reorder.jpg' | relative_url }}" alt="Arrastra pestañas para reordenarlas, pulsa + a la derecha para crear un borrador incluso en modo lectura y cambia de pestaña con ⌘/Ctrl+←/→ o deslizando con dos dedos." loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

Arrastra pestañas para reordenarlas, pulsa + a la derecha para crear un borrador incluso en modo lectura y cambia de pestaña con ⌘/Ctrl+←/→ o deslizando con dos dedos.

</div>

<article class="ms-doc-article" markdown="1">
### Consultar y editar varios documentos a la vez

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/strength_01_local_tabs.jpg' | relative_url }}" alt="Cada pestaña conserva de forma independiente su historial Deshacer, scroll, cursor y capa .mkink." loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

Cada pestaña conserva de forma independiente su historial Deshacer, scroll, cursor y capa .mkink.

- Mantén documentación de referencia en la pestaña izquierda y tu guion de clase o especificación técnica en la derecha para saltar entre ellos con un clic o un atajo de teclado.
- **Estado independiente por pestaña**: Cada pestaña recuerda por separado su propia **pila de deshacer (Undo), posición de desplazamiento, posición del cursor y estado de la capa de tinta `.mkink`**. Al volver de otra pestaña, retomas exactamente donde lo dejaste.

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### Botón `+` para nuevo documento desde modo lectura y barra siempre visible (`v1.0.4`)

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/thumb_tab_plus_unlock.jpg' | relative_url }}" alt="Incluso en modo solo lectura, un clic en + abre al instante una nueva pestaña desbloqueada." loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

Incluso en modo solo lectura, un clic en + abre al instante una nueva pestaña desbloqueada.

- **Crea notas al instante incluso en solo lectura (bloqueado)**: Aunque estés leyendo un documento con el bloqueo de edición activado, al pulsar el botón **`+`** a la derecha de la barra superior de pestañas se abre de inmediato una **nueva pestaña vacía ya desbloqueada** con el foco listo para escribir.
- **Barra de pestañas siempre visible en iPhone e iPad**: Incluso con un solo documento abierto o una pantalla vacía, el botón `+` permanece visible para iniciar una nota nueva sin abrir la barra lateral.
- **Protección automática de borradores sin guardar**: Abrir una pestaña nueva conserva intactos los cambios no guardados de las pestañas existentes, y al cerrar una pestaña (`⌘W` / `Ctrl+W`) con cambios pendientes se solicita confirmación antes de cerrar.

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### Reordenar pestañas arrastrando y menú contextual (`v1.0.4`)

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/thumb_tab_context_menu.jpg' | relative_url }}" alt="Arrastra pestañas para reordenarlas o haz clic derecho para mover o cerrar las demás." loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

Arrastra pestañas para reordenarlas o haz clic derecho para mover o cerrar las demás.

- **iPad · iPhone**: Mantén pulsada cualquier pestaña en la barra superior y **arrástrala a izquierda o derecha** para reordenarla en tiempo real.
- **Windows (WinUI 3)**: **Arrastra y suelta las pestañas con el ratón** hasta cualquier posición (incluido el final) o haz **clic derecho** para usar el menú contextual (**Mover a la izquierda · Mover a la derecha · Cerrar las demás pestañas**). Cuando hay muchas pestañas, la barra se desplaza automáticamente hasta la pestaña activa.
- **Android**: Mantén pulsada una pestaña para arrastrarla o usa el menú de pestañas para organizar su orden.

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### Abrir, cerrar y cambiar pestañas con atajos (`v1.0.4`)

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/thumb_tab_shortcuts.jpg' | relative_url }}" alt="Crea, cierra y salta entre pestañas abiertas al instante sin separar las manos del teclado." loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

Crea, cierra y salta entre pestañas abiertas al instante sin separar las manos del teclado.

- **Abrir nueva pestaña vacía**: Botón **`+`** · `⌘T` (macOS · teclado iPad) · `Ctrl+T` (Windows)
- **Cerrar pestaña actual**: `⌘W` (macOS · iPad) / `Ctrl+W` (Windows)
- **Pestaña anterior / siguiente**: **`⌘ + ← / →`** en macOS y teclado iPad; **`Ctrl + ← / →`** en Windows, teclado Android y DeX
- **Apertura inteligente desde el explorador**: Al hacer clic en un `.md`, si ya está abierto salta a su pestaña; si no, abre una nueva.

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### Cambio de pestañas con deslizamiento de dos dedos (`v1.0.4`)

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/thumb_two_finger_swipe.jpg' | relative_url }}" alt="En iPhone, iPad y Android desliza con dos dedos hacia izquierda o derecha para pasar de pestaña con fluidez." loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

En iPhone, iPad y Android desliza con dos dedos hacia izquierda o derecha para pasar de pestaña con fluidez.

- **Dirección natural**: Desliza con dos dedos **hacia la izquierda → siguiente pestaña**, **hacia la derecha → pestaña anterior**.
- **Sin conflictos de gestos**: Compatible en Vista previa y Código sin interferir con el pellizco de zoom ni el desplazamiento vertical o de márgenes.

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### Desplazamiento del documento con teclado físico (`v1.0.4`)

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/thumb_kbd_scroll.jpg' | relative_url }}" alt="Desplázate suavemente por documentos extensos con teclado físico tanto al leer o anotar como al editar." loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

Desplázate suavemente por documentos extensos con teclado físico tanto al leer o anotar como al editar.

- **Solo lectura y anotación**: Usa `↑`/`↓`/`←`/`→`, `PageUp`/`PageDown`, `Home`/`End` y `Espacio`/`Shift+Espacio` en Vista previa y Código *(macOS conserva `Espacio+arrastrar` para panoramizar)*.
- **Durante la edición (Vista previa · Código · Dividido)**: Pulsa **`Ctrl + ↑ / ↓`** (Windows · Android) o **`⌘ + ↑ / ↓`** · **`⌥⌘ + ↑ / ↓`** (macOS · teclado iPad) para desplazarte sin perder el cursor.

</div>
</div>
</article>

</section>

<section class="ms-doc-section" markdown="1">
## 2. Historial de archivos recientes (`⌃⌘4`) y fijación superior

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/man_recent_pin.jpg' | relative_url }}" alt="Alterna entre vista cronológica y agrupada por carpeta en Recientes (⌃⌘4) y fija tus documentos clave en la parte superior." loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

Alterna entre vista cronológica y agrupada por carpeta en Recientes (⌃⌘4) y fija tus documentos clave en la parte superior.

Cuando manejas varias carpetas de espacio de trabajo, ya no tienes que recordar en qué subcarpeta guardaste el documento que editaste anoche.

</div>

<article class="ms-doc-article" markdown="1">
### Vista cronológica frente a agrupación por carpeta

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/thumb_recent_view_toggle.jpg' | relative_url }}" alt="Alterna con un toque entre el historial cronológico y la vista agrupada por carpetas." loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

Alterna con un toque entre el historial cronológico y la vista agrupada por carpetas.

- Pulsa el icono de reloj (**`⌃⌘4`**) en el mini carril izquierdo para listar tus documentos abiertos recientemente por orden de uso.
- Usa el conmutador superior para alternar entre **lista cronológica** y **vista agrupada por carpeta de espacio de trabajo**.

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### Fijar documentos frecuentes arriba (Pin)

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/man_recent_pin.jpg' | relative_url }}" alt="Pulsa el icono de chincheta para fijar tus documentos diarios arriba en Recientes." loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

Pulsa el icono de chincheta para fijar tus documentos diarios arriba en Recientes.

- Haz clic en el icono de **chincheta (Pin)** junto a archivos diarios como `TODO.md`, el temario principal del semestre o el índice de un proyecto para mantenerlos fijos en la parte superior.
- Si renombras o mueves el archivo, el historial sigue rastreando automáticamente su nueva ruta.

</div>
</div>
</article>

</section>

<section class="ms-doc-section" markdown="1">
## 3. Apertura rápida difusa ultrarrápida (`⌘P`)

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/man_quickopen_modes.jpg' | relative_url }}" alt="Un solo buscador ⌘P ofrece 3 modos al instante: búsqueda difusa de archivos, salto a encabezados con # y comandos con >." loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

Un solo buscador ⌘P ofrece 3 modos al instante: búsqueda difusa de archivos, salto a encabezados con # y comandos con >.

Una de las funciones favoritas de quienes vienen de VS Code o IDEs profesionales: abre cualquier documento de todos tus espacios de trabajo en 0,1 segundos sin apartar las manos del teclado.

</div>

<article class="ms-doc-article" markdown="1">
### Coincidencia difusa escribiendo solo fragmentos

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/man_quickopen_modes.jpg' | relative_url }}" alt="Pulsa ⌘P y escribe fragmentos sueltos del nombre para localizar cualquier archivo al instante." loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

Pulsa ⌘P y escribe fragmentos sueltos del nombre para localizar cualquier archivo al instante.

- Pulsa `⌘P` (o `Ctrl+P`) y escribe solo parte del nombre del archivo. Por ejemplo, para abrir `04-slides-mp4.md`, basta con teclear `sli mp4` o `04 mp4` para que el motor difuso sitúe el archivo exacto en primer lugar.
- Selecciona con las flechas `↑` / `↓` y pulsa `Enter` para abrirlo inmediatamente en una pestaña.

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### Salto a encabezados con `#` y comandos con `>` desde el mismo cuadro

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/manual_shortcuts_hero.jpg' | relative_url }}" alt="Escribe # en ⌘P para saltar a encabezados H1–H6 o > para abrir la Paleta de Comandos." loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

Escribe # en ⌘P para saltar a encabezados H1–H6 o > para abrir la Paleta de Comandos.

Añade un solo símbolo al principio del cuadro `⌘P` para cambiar de modo al instante:
- **Escribir `#` (saltar al esquema del documento actual)**: Teclea `#` seguido de palabras clave de un título para desplazarte al instante a esa sección `H1–H6` dentro de documentos largos.
- **Escribir `>` (cambiar a la paleta de comandos)**: Al introducir `>` pasas directamente a la **Paleta de comandos (`⇧⌘K`)** para cambiar de tema, iniciar la presentación de diapositivas, insertar Mermaid o exportar sin usar el ratón.

> **Hábito recomendado**: Antes de navegar por el árbol de carpetas, prueba a pulsar **`⌘P`**. En solo tres días notarás que duplicas tu ritmo de trabajo documental.

</div>
</div>
</article>

</section>

---

[← Anterior: 2.1 Espacio de trabajo y explorador]({{ '/es/start/workspace/01-workspace-explorer.html' | relative_url }}) | [Inicio del manual]({{ '/es/start/' | relative_url }}) | [Siguiente: 2.3 Estrategias de sincronización en la nube →]({{ '/es/start/workspace/03-cloud-sync.html' | relative_url }})
