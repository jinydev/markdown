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

## 1. Barra de pestañas múltiples (`⌘T` · `+` · reordenar arrastrando · `⌘/Ctrl+←/→`)

{% include manual_visual.html img="/assets/img/features/strength_01_local_tabs.jpg" caption="Edita varios documentos .md en paralelo con pestañas, reordénalas arrastrando y cambia al instante con ⌘/Ctrl+←·→." %}

### Consultar y editar varios documentos a la vez
- Mantén documentación de referencia en la pestaña izquierda y tu guion de clase o especificación técnica en la derecha para saltar entre ellos con un clic o un atajo de teclado.
- **Estado independiente por pestaña**: Cada pestaña recuerda por separado su propia **pila de deshacer (Undo), posición de desplazamiento, posición del cursor y estado de la capa de tinta `.mkink`**. Al volver de otra pestaña, retomas exactamente donde lo dejaste.

### Botón `+` para nuevo documento desde modo lectura y barra siempre visible (`v1.0.4`)
- **Crea notas al instante incluso en solo lectura (bloqueado)**: Aunque estés leyendo un documento con el bloqueo de edición activado, al pulsar el botón **`+`** a la derecha de la barra superior de pestañas se abre de inmediato una **nueva pestaña vacía ya desbloqueada** con el foco listo para escribir.
- **Barra de pestañas siempre visible en iPhone e iPad**: Incluso con un solo documento abierto o una pantalla vacía, el botón `+` permanece visible para iniciar una nota nueva sin abrir la barra lateral.
- **Protección automática de borradores sin guardar**: Abrir una pestaña nueva conserva intactos los cambios no guardados de las pestañas existentes, y al cerrar una pestaña (`⌘W` / `Ctrl+W`) con cambios pendientes se solicita confirmación antes de cerrar.

### Reordenar pestañas arrastrando y menú contextual (`v1.0.4`)
- **iPad · iPhone**: Mantén pulsada cualquier pestaña en la barra superior y **arrástrala a izquierda o derecha** para reordenarla en tiempo real.
- **Windows (WinUI 3)**: **Arrastra y suelta las pestañas con el ratón** hasta cualquier posición (incluido el final) o haz **clic derecho** para usar el menú contextual (**Mover a la izquierda · Mover a la derecha · Cerrar las demás pestañas**). Cuando hay muchas pestañas, la barra se desplaza automáticamente hasta la pestaña activa.
- **Android**: Mantén pulsada una pestaña para arrastrarla o usa el menú de pestañas para organizar su orden.

### Atajos clave de pestañas, desplazamiento con teclado y gestos táctiles (`v1.0.4`)
- **Abrir nueva pestaña vacía**: Botón superior **`+`** · `⌘T` (macOS · teclado externo iPad) · `Ctrl+T` (Windows)
- **Cerrar pestaña actual**: `⌘W` (macOS · iPad) / `Ctrl+W` (Windows)
- **Cambio rápido entre pestaña anterior y siguiente (`v1.0.4`)**:
  - **macOS / teclado externo iPad**: **`⌘ + ←`** (pestaña anterior) / **`⌘ + →`** (pestaña siguiente)
  - **Windows / teclado externo Android · DeX**: **`Ctrl + ←`** (pestaña anterior) / **`Ctrl + →`** (pestaña siguiente)
  - **Táctil en iPhone · iPad · Android**: **Deslizar con dos dedos a izquierda/derecha** (izquierda → siguiente pestaña, derecha → pestaña anterior), compatible tanto en Vista previa como en Código sin interferir con pellizco de zoom, desplazamiento vertical ni desplazamiento horizontal de márgenes.
- **Desplazamiento del documento con teclado físico (`v1.0.4`)**:
  - **Modo solo lectura y anotación**: Usa `↑` / `↓` / `←` / `→`, `PageUp` / `PageDown`, `Home` / `End` y `Espacio` / `Shift+Espacio` para desplazarte suavemente tanto en Vista previa como en Código *(en macOS se conserva `Espacio+arrastrar` para panoramizar en modo anotación)*.
  - **Durante la edición (Vista previa · Código · Dividido)**: Pulsa **`Ctrl + ↑` / `↓`** (Windows · Android) o **`⌘ + ↑` / `↓`** · **`⌥⌘ + ↑` / `↓`** (macOS · teclado externo iPad) para desplazar el documento arriba y abajo sin perder el cursor de escritura.
- **Abrir desde el explorador**: Al hacer clic en un `.md` en el explorador, si ya está abierto salta a su pestaña; si no, lo abre en una nueva pestaña.

---

## 2. Historial de archivos recientes (`⌃⌘4`) y fijación superior

Cuando manejas varias carpetas de espacio de trabajo, ya no tienes que recordar en qué subcarpeta guardaste el documento que editaste anoche.

### Vista cronológica frente a agrupación por carpeta
- Pulsa el icono de reloj (**`⌃⌘4`**) en el mini carril izquierdo para listar tus documentos abiertos recientemente por orden de uso.
- Usa el conmutador superior para alternar entre **lista cronológica** y **vista agrupada por carpeta de espacio de trabajo**.

### Fijar documentos frecuentes arriba (Pin)
- Haz clic en el icono de **chincheta (Pin)** junto a archivos diarios como `TODO.md`, el temario principal del semestre o el índice de un proyecto para mantenerlos fijos en la parte superior.
- Si renombras o mueves el archivo, el historial sigue rastreando automáticamente su nueva ruta.

---

## 3. Apertura rápida difusa ultrarrápida (`⌘P`)

Una de las funciones favoritas de quienes vienen de VS Code o IDEs profesionales: abre cualquier documento de todos tus espacios de trabajo en 0,1 segundos sin apartar las manos del teclado.

### Coincidencia difusa escribiendo solo fragmentos
- Pulsa `⌘P` (o `Ctrl+P`) y escribe solo parte del nombre del archivo. Por ejemplo, para abrir `04-slides-mp4.md`, basta con teclear `sli mp4` o `04 mp4` para que el motor difuso sitúe el archivo exacto en primer lugar.
- Selecciona con las flechas `↑` / `↓` y pulsa `Enter` para abrirlo inmediatamente en una pestaña.

### Salto a encabezados con `#` y comandos con `>` desde el mismo cuadro
Añade un solo símbolo al principio del cuadro `⌘P` para cambiar de modo al instante:
- **Escribir `#` (saltar al esquema del documento actual)**: Teclea `#` seguido de palabras clave de un título para desplazarte al instante a esa sección `H1–H6` dentro de documentos largos.
- **Escribir `>` (cambiar a la paleta de comandos)**: Al introducir `>` pasas directamente a la **Paleta de comandos (`⇧⌘K`)** para cambiar de tema, iniciar la presentación de diapositivas, insertar Mermaid o exportar sin usar el ratón.

> **Hábito recomendado**: Antes de navegar por el árbol de carpetas, prueba a pulsar **`⌘P`**. En solo tres días notarás que duplicas tu ritmo de trabajo documental.

---

[← Anterior: 2.1 Espacio de trabajo y explorador]({{ '/es/start/workspace/01-workspace-explorer.html' | relative_url }}) | [Inicio del manual]({{ '/es/start/' | relative_url }}) | [Siguiente: 2.3 Estrategias de sincronización en la nube →]({{ '/es/start/workspace/03-cloud-sync.html' | relative_url }})
