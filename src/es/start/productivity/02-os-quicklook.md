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

## 1. Vista rápida en macOS Finder Quick Look (previsualización con `Espacio`)

{% include manual_visual.html img="/assets/img/features/man_quicklook_os.jpg" caption="Selecciona cualquier archivo .md en macOS Finder y pulsa Espacio para previsualizar Markdown2, gráficos, Mermaid y hasta tus anotaciones .mkink sin abrir la app." %}

Por defecto, Finder solo muestra texto plano sin formato cuando pulsas `Espacio` sobre un archivo `.md`. Al activar la extensión Quick Look de MarkSketch, Finder se convierte de inmediato en un visor Markdown de alta calidad.

### Qué se renderiza directamente en Finder
- **Markdown estándar + sintaxis extendida Markdown2**: Columnas (`:::columns`), cajas destacadas (callouts), tamaño y alineación de imágenes y fórmulas matemáticas KaTeX.
- **Diagramas Mermaid 100 % sin conexión**: Muestra el diagrama vectorial SVG renderizado en lugar de código fuente.
- **Superposición de anotaciones `.mkink`**: Incluso los trazos de resaltador y flechas guardados en el archivo `.mkink` asociado se visualizan en la vista rápida de Finder.
- **Adaptación automática al modo Claro/Oscuro del sistema**: Ajusta su aspecto automáticamente según la apariencia de macOS.

### Cómo verificar su activación
- Al abrir MarkSketch por primera vez, la extensión se registra automáticamente. Si Finder sigue mostrando texto plano, comprueba en **Ajustes del Sistema de macOS → General → Ítems de inicio de sesión y extensiones → Vista rápida (Quick Look)** que el interruptor de **MarkSketch** esté activado.

---

## 2. «Nuevo documento Markdown» en Finder y asociación como app predeterminada

### Establecer MarkSketch como editor predeterminado de `.md` en un clic
1. En MarkSketch, abre **`⌘,` (Ajustes) → Finder · App predeterminada**.
2. Haz clic en **«Establecer MarkSketch como app predeterminada para .md»**; a partir de ese momento, al hacer doble clic en cualquier archivo `.md` en Finder se abrirá al instante en MarkSketch.

### Crear un nuevo archivo `.md` por clic derecho en cualquier carpeta de Finder
- Gracias a la integración con los Servicios de macOS, haz **clic derecho en la carpeta deseada en Finder → Servicios → `New Markdown Document (MarkSketch)`** para crear un archivo `.md` nuevo y abrirlo de inmediato en el editor.

---

## 3. Integración con el Explorador de Windows y gestores de archivos móviles

### Windows 10/11 (Microsoft Store)
- La instalación del paquete oficial MSIX registra automáticamente las asociaciones de archivos `.md`, `.markdown` y `.mkd` para abrirlos con doble clic desde el Explorador de Windows.
- Detecta automáticamente `%OneDrive%\MarkSketch` para conectarlo a tu espacio de trabajo al instante.

### App Archivos en iPad/iPhone y gestores de archivos en Android
- Toca un archivo `.md` o elige **«Abrir en MarkSketch»** desde la app **Archivos** de iOS/iPadOS o el gestor de archivos de Android para editar y guardar directamente en su ruta original.

---

[← Anterior: 4.1 Paleta de comandos y búsqueda global]({{ '/es/start/productivity/01-command-palette-search.html' | relative_url }}) | [Inicio del manual]({{ '/es/start/' | relative_url }}) | [Siguiente: 4.3 Ajustes, 8 idiomas y todos los atajos →]({{ '/es/start/productivity/03-settings-shortcuts.html' | relative_url }})
