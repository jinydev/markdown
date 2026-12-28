---
layout: docs
title: "6.3 Uso práctico en clases y exportación de PDF con anotaciones"
section: "Manual de Usuario"
version: MarkSketch v1.1.1
---

# 6.3 Uso práctico en clases, presentaciones y exportación de PDF con anotaciones

{% include manual_figure.html lang="es" key="annotation" %}

## 1. Flujos recomendados para clases en vivo en escritorio y tablet

### Escritorio (macOS · Windows)
1. **Ocultar la barra lateral (`⌥⌘S` / alternar explorador)**: Pliega los paneles izquierdos para proyectar únicamente el documento con máxima amplitud.
2. **Ajustar la escala de legibilidad (`⌘+` / zoom `+`)**: Amplía la fuente al 110–130 % según la resolución del proyector, la pantalla compartida o la grabación.
3. **Anotación en directo sobre código y fórmulas (`⌥⌘D` / `Ctrl+D`)**:
   - Subraya ideas clave con el **resaltador** y explica flujos de código o arquitecturas usando **flechas y formas**.
   - Al desplazarte por el documento, todas las marcas permanecen fijadas a su párrafo exacto para repasarlas más tarde.
4. **Distribución inmediata del PDF de repaso**: Al terminar la clase, exporta a PDF con la capa de anotaciones visible para entregar al instante los apuntes anotados a tus estudiantes.

### Clases con lápiz óptico en tablet (iPad Apple Pencil · Galaxy Tab S-Pen · Surface Pen)
- Conecta tu tablet al proyector, Zoom o duplicación de pantalla, mantén el **bloqueo de edición (solo lectura)** y activa la anotación con lápiz para escribir libremente con rechazo de palma sin toques accidentales.
- Al concluir, comparte el PDF mediante la hoja de compartir del sistema o sincroniza en la nube para exportarlo desde escritorio.

---

## 2. PDF con anotaciones frente a PDF original limpio

{% include manual_visual.html img="/assets/img/features/man_mkink_sidecar.jpg" caption="Al finalizar la sesión, genera con un clic tanto un PDF de repaso con todas tus anotaciones como un PDF original limpio sin borrar tus trazos." %}

La **exportación de PDF de documento (`⇧⌘P`)** de MarkSketch respeta directamente el estado actual de **visibilidad de la capa de tinta (`⌥⌘H`)**:

### PDF de repaso de clase con anotaciones incluidas
- Con la capa de anotación **activada (`⌥⌘H`, icono de ojo encendido)**, al ejecutar Exportar PDF (`⇧⌘P`) se imprimen también todos tus trazos, resaltados y flechas.

### PDF original limpio para distribución sin marcas
- Si **ocultas temporalmente la capa (`⌥⌘H`, icono de ojo apagado)** antes de exportar a PDF, obtendrás un documento original impoluto sin borrar tus datos `.mkink`.

- **Consejo de fondo claro para impresión**: Si impartiste la clase en tema oscuro (`Midnight Dark`), cambia un momento a **`Paper Light`** o **`GitHub Clean`** desde la barra de estado justo antes de exportar a PDF para obtener un fondo blanco óptimo para imprimir.
- Consulta todas las opciones de salida en [5.1 Los 7 formatos de exportación]({{ '/es/start/export/01-export-formats.html' | relative_url }}).

---

## 3. Consejos para revisiones de código y reuniones técnicas en equipo

- **Combina columnas Markdown2 + anotación**: Coloca capturas o código antiguo a la izquierda y el código mejorado a la derecha mediante `:::columns{divider}`, y señala los cambios clave en directo con flechas y rectángulos.
- **Notas de revisión no destructivas**: Como toda la tinta vive únicamente en `.mkink`, al terminar la reunión no hace falta limpiar nada dentro del archivo `.md` original.

---

[← Anterior: 6.2 Sincronización con scroll y guardado .mkink]({{ '/es/start/annotation/02-scroll-mkink.html' | relative_url }}) | [Inicio del manual]({{ '/es/start/' | relative_url }}) | [Siguiente: 6.4 Presentación 16:9 y estudio de grabación MP4 →]({{ '/es/start/annotation/04-slides-mp4.html' | relative_url }})
