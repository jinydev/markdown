---
layout: docs
title: "3.2 Guardado, autoguardado, bloqueo de edición y recarga"
section: "Manual de Usuario"
version: MarkSketch v1.1.1
---

# 3.2 Guardado, autoguardado, bloqueo de edición y recarga (`⇧⌘R`)

MarkSketch guarda todos tus documentos como **archivos `.md` puros directamente en tus carpetas locales o sincronizadas en la nube**. Al no existir una base de datos propietaria, en cuanto guardas puedes ver los cambios al instante en VS Code, Cursor, Git, iCloud o OneDrive.

---

{% include manual_figure.html lang="es" key="settings" %}

## 1. Bloqueo de edición por defecto (protección de solo lectura)

{% include manual_visual.html img="/assets/img/features/man_editing_focus.jpg" caption="El bloqueo de edición por defecto protege contra borrados accidentales durante la lectura, y la numeración automática al guardar (v1.1.1) evita sobrescribir archivos existentes con el mismo nombre." %}

Evita por completo el problema de borrar texto por accidente o desplegar el teclado en pantalla mientras lees, te desplazas o presentas un documento en tablet.

### Lectura segura, edición en un clic
- **Estado de apertura predeterminado (`Solo lectura`)**: Los documentos existentes se abren bloqueados para que puedas desplazarte, navegar por el esquema, buscar o presentar con tranquilidad.
- **Desbloqueo instantáneo (`Editando`)**: Haz clic en la **píldora de bloqueo** de la barra de estado inferior, en el **icono de candado** superior/izquierdo o pulsa **`Ctrl+L`** (Windows · teclado Android) para pasar al instante al modo de edición.
- **Guardado automático al volver a bloquear**: Cuando terminas de editar y vuelves a activar el candado, los cambios pendientes se guardan automáticamente en disco.
- *(Los documentos nuevos creados mediante `+` o deslizando a la izquierda se abren ya desbloqueados para que empieces a escribir de inmediato.)*

---

## 2. Renombrado en línea, guardado manual y autoguardado

### Renombrado en línea en la barra de título (protección automática de `.md` · `v1.1.1`)
- Haz clic en la **insignia con el nombre del archivo** en la parte superior izquierda del escritorio para cambiar el nombre sin cuadros de diálogo adicionales.
- En los archivos `.md`, el campo de edición oculta automáticamente la extensión `.md` y la vuelve a añadir al confirmar, impidiendo que la borres por error.
- Al cambiar el nombre del documento, su archivo de tinta asociado **`.mkink` en la misma carpeta se renombra automáticamente junto con él**.

### Numeración automática al guardar documentos nuevos — protección contra sobrescritura (`v1.1.1`)
- Al guardar por primera vez un documento nuevo (`⌘S` / `Ctrl+S`, renombrado en barra de título o nuevo archivo en el explorador), si ya existe un archivo con el mismo nombre en la carpeta de destino, MarkSketch **nunca sobrescribe el archivo existente: añade numeración automática como `Nombre 2.md`, `Nombre 3.md`**.
- Si el título ya contiene un año como `Informe 2026.md`, lo conserva intacto como `Informe 2026 2.md`; y si ya existen `Acta.md` y `Acta 2.md`, continúa de forma natural con `Acta 3.md`.

### Guardado manual y autoguardado (Auto-Save)
- **Guardado manual**: `⌘S` / `Ctrl+S` (Guardar como: `⇧⌘S` / `Ctrl+Shift+S`).
- **Autoguardado por plataforma** (configurable en `⌘,` / Ajustes):
  - **macOS**: Guardado periódico cada 3 a 60 segundos (predeterminado: 5 s), mostrando la hora del último guardado en la barra de estado.
  - **Windows**: Autoguardado con retardo de 0,9 s tras dejar de escribir.
  - **iPad · iPhone**: Autoguardado tras 1,2 s de pausa y al salir de la pantalla.
  - **Android**: Autoguardado tras 1,5 s de pausa y al salir de la pantalla.

---

## 3. Integración con editores externos y nube mediante `Recargar` (`⇧⌘R` / `Ctrl+Shift+R`)

Cuando un archivo cambia en disco desde VS Code, Cursor, un `git pull` en terminal o una sincronización de iCloud Drive / OneDrive desde otro dispositivo, MarkSketch te ayuda a incorporar los cambios de forma segura.

### Detección automática de cambios y recarga segura
- **Punto naranja de aviso**: Cuando el archivo en disco cambia externamente, aparece automáticamente un indicador naranja sobre el botón superior **`Recargar`**.
- **Ejecutar `Recargar` (`⇧⌘R` / `Ctrl+Shift+R`)**:
  - Si no tienes cambios locales sin guardar, recarga al instante el `.md`, la anotación `.mkink` y las imágenes más recientes desde disco.
  - Si quedan cambios locales sin guardar, muestra primero un diálogo de confirmación para evitar perder tu trabajo.
  - En macOS, el estado previo a la recarga también se conserva en la pila de deshacer para poder recuperarlo con **`⌘Z`** si fuera necesario.

---

## 4. Guardado automático de capturas e imágenes (`./img/`)

- Al **pegar (`⌘V` / `Ctrl+V`)** una captura de pantalla o imagen del portapapeles, o insertarla desde el botón de imagen (`⇧⌘I`), el archivo se guarda automáticamente en **`./img/`** junto al documento y se inserta la ruta relativa `![descripción](./img/archivo.png)`.
- Puedes personalizar el nombre de la carpeta de imágenes y las reglas de ruta en los Ajustes (`⌘,`) según la convención de tu proyecto.
- Si escribes `![]()` en el documento, se muestra una tarjeta de marcador clicable para seleccionar una imagen al instante.

---

[← Anterior: 3.1 Modos de edición y división 1:1]({{ '/es/start/editing/01-editing-modes.html' | relative_url }}) | [Inicio del manual]({{ '/es/start/' | relative_url }}) | [Siguiente: 3.3 Herramientas de enfoque, plegado y 4 temas →]({{ '/es/start/editing/03-focus-folding-themes.html' | relative_url }})
