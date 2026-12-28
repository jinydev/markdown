---
layout: docs
title: "3.3 Herramientas de enfoque, plegado de código y 4 temas editoriales"
section: "Manual de Usuario"
version: MarkSketch v1.1.1
---

# 3.3 Herramientas de enfoque, plegado de código y 4 temas editoriales

Al redactar documentos técnicos o temarios extensos durante horas, el desorden visual y la fatiga ocular reducen la concentración. MarkSketch incluye **herramientas de escritura inmersiva**, **plegado de secciones** para documentos largos y **4 temas editoriales** concebidos para sesiones prolongadas de lectura y escritura.

---

{% include manual_figure.html lang="es" key="workbench" %}

## 1. Herramientas de concentración (Focus y Typewriter)

### 1. Modo Enfoque (`⌥⌘F` / `Ctrl+Alt+F`)
- Resalta con total nitidez únicamente el **párrafo o bloque donde se encuentra el cursor** y atenúa suavemente el resto del documento.
- Resulta ideal para redactar borradores a buen ritmo o pulir frases durante la revisión.

### 2. Modo Máquina de escribir (`⇧⌘T` / `Ctrl+Shift+T`)
- Mantiene siempre **la línea que estás escribiendo centrada verticalmente en pantalla**, evitando que tu vista descienda hasta el borde inferior del monitor.
- Reduce notablemente la tensión de cuello y ojos en sesiones de escritura extensa.

### 3. Ocultar barra lateral al instante (`⌥⌘S`)
- Oculta el explorador izquierdo, el esquema y el panel Git con un solo atajo para transformar toda la ventana en una hoja de escritura despejada.

---

## 2. Números de línea y plegado de secciones (`⌥⌘L`)

Cuando un documento supera las 1.000 líneas, comprender su estructura global de un vistazo se vuelve difícil sin ayuda visual.

### Mostrar números de línea (`⌥⌘L`)
- Muestra la numeración de líneas de origen en el margen izquierdo tanto en Código como en Vista previa para referenciar líneas exactas en revisiones en equipo o depuración.

### Plegar y desplegar encabezados, bloques de código y Frontmatter (macOS)
- Haz clic en las flechas **`▾` / `▸`** del margen izquierdo en modo Código para contraer o expandir limpiamente:
  - **Secciones de encabezado (`#` a `######`)**: Contrae todo el contenido bajo un encabezado en una sola línea para inspeccionar la estructura como un índice vivo.
  - **Bloques de código cercados (```` ``` ````) y bloques Mermaid**: Pliega ejemplos largos para revisar únicamente la narrativa del documento.
  - **YAML Frontmatter (`---`)**: Contrae los metadatos superiores y empieza directamente por el cuerpo del texto.

---

## 3. Cuatro temas editoriales (gratuitos para siempre en todas las plataformas)

{% include manual_visual.html img="/assets/img/features/man_editing_focus.jpg" caption="Los 4 temas editoriales — Paper Light, GitHub Clean, Warm Sepia y Midnight Dark — son gratuitos para siempre en todas las plataformas." %}

Puedes cambiar de tema en cualquier momento desde la barra de estado inferior o en Ajustes (`⌘,`). Los 4 temas siguen disponibles gratuitamente para siempre incluso tras finalizar la prueba o suscripción.

### 1. `Paper Light` (predeterminado)
- Tema editorial luminoso con tono papel suave que minimiza el deslumbramiento; equilibrado para escribir de día y proyectar clases.

### 2. `Midnight Dark`
- Tema oscuro nativo profundo optimizado para trabajo nocturno y desarrollo, donde destacan el resaltado de sintaxis y los colores neón de anotación.

### 3. `Warm Sepia`
- Tono papel cálido que atenúa la luz azul, ideal para largas sesiones de lectura y revisión de textos extensos.

### 4. `GitHub Clean`
- Replica la tipografía y los márgenes estándar de GitHub README y wikis técnicas para previsualizar el documento exactamente tal como se verá en tu repositorio.

---

[← Anterior: 3.2 Guardado, autoguardado, bloqueo y recarga]({{ '/es/start/editing/02-save-lock-reload.html' | relative_url }}) | [Inicio del manual]({{ '/es/start/' | relative_url }}) | [Siguiente: 3.4 Copiado con formato, pegado inteligente y enlaces →]({{ '/es/start/editing/04-rich-copy-links.html' | relative_url }})
