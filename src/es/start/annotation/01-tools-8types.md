---
layout: docs
title: "6.1 Inicio de anotación, 8 herramientas vectoriales y entrada con lápiz/táctil"
section: "Manual de Usuario"
version: MarkSketch v1.1.1
---

# 6.1 Inicio de anotación y 8 herramientas vectoriales

{% include manual_figure.html lang="es" key="annotation" %}

## 1. Activar o desactivar el modo de anotación (`⌥⌘D` / `Ctrl+D` / icono de lápiz)
- **macOS**: Icono de lápiz a la derecha de la barra de formato o atajo **`⌥⌘D`**.
- **Windows**: Icono de lápiz a la derecha de la barra de formato o atajo **`Ctrl+D`**.
- **iPad · iPhone · Android**: **Icono de lápiz** en la barra superior del editor (o `Ctrl+D` / `⌥⌘D` con teclado externo).
- Si activas el modo de anotación mientras estás en modo solo Código, MarkSketch **cambia automáticamente a Vista previa** para que empieces a escribir a mano al instante.

---

## 2. Entrada con lápiz, gestos táctiles y rechazo de palma por plataforma

{% include manual_visual.html img="/assets/img/annotation/promo_8tools_palm_rejection.jpg" caption="Rechazo de palma por hardware para Apple Pencil, Surface Pen y S-Pen junto con 8 herramientas vectoriales precisas para escribir apoyando la mano con naturalidad." %}

- **iPad (Apple Pencil)**: Activa el conmutador **Solo Apple Pencil** en la barra de anotación para rechazar el contacto de la palma, permitiéndote desplazarte con los dedos mientras escribes exclusivamente con el Pencil.
- **iPhone (optimizado para tacto)**: **1 dedo dibuja al instante y 2 dedos desplazan el documento**, bloqueando automáticamente los gestos accidentales de retroceso mientras anotas. Para mover el documento con una mano, usa el botón de **modo mano / desplazamiento**.
- **Android (S-Pen y táctil)**: Activa el **rechazo de palma exclusivo para S-Pen / lápiz óptico** en Ajustes (optimizado para Galaxy Note y Galaxy Tab); en modo táctil estándar admite 1 dedo para escribir, 2 dedos para desplazarse y botón de **Desplazar**.
- **Windows (Surface Pen y ratón)**: Activa **Anotación exclusiva con lápiz óptico** en Ajustes para habilitar rechazo de palma táctil y alterna rápidamente al desplazamiento con el botón **Desplazar** de la barra de anotación.

---

## 3. Las 8 herramientas vectoriales de precisión

Todos los trazos se almacenan como **vectores de alta resolución vinculados a las coordenadas del documento (`.mkink`)**, de modo que las líneas permanecen nítidas en monitores 4K, al hacer zoom o al imprimir en PDF *(las 8 herramientas en macOS, Windows, iPad e iPhone; 6 en Android)*.

### Herramientas de dibujo libre y resaltado
- **Bolígrafo (Pen)**: Escritura a mano libre, desarrollo de fórmulas, subrayado y círculos sobre palabras clave.
- **Resaltador (Highlighter)**: Banda semitransparente que destaca frases o líneas de código sin tapar el texto subyacente.

### Herramientas de formas e indicación
- **Línea recta (Line)**: Subrayados precisos, líneas divisorias y ejes de referencia sobre tablas o gráficos.
- **Flecha (Arrow)**: Señala flujos de código, tuberías de datos y relaciones causales entre conceptos.
- **Rectángulo (Rectangle)**: Enmarca bloques de código, fórmulas clave o zonas de interfaz.
- **Círculo / Elipse (Ellipse)**: Destaca palabras clave, variables o puntos importantes de un diagrama.

### Herramientas de notas y corrección
- **Nota de texto (Text)**: Haz clic en cualquier lugar para insertar aclaraciones o apuntes limpios con el teclado.
- **Borrador vectorial (Eraser)**: Toca cualquier trazo o forma para eliminarlo limpiamente por trazo completo.

---

## 4. Trucos para dibujar con precisión

- **Ajuste de ángulos y proporciones con `Shift`**:
  - Mantén pulsado `Shift` al trazar una **Línea o Flecha** para fijarla exactamente a 0° (horizontal), 90° (vertical) o 45°.
  - Mantén pulsado `Shift` al dibujar un **Rectángulo o Elipse** para obtener cuadrados y círculos perfectos.
- **Paleta de 6 colores y 4 grosores**: Alterna con un clic entre 6 colores esenciales (rojo, azul, verde, naranja, púrpura y negro) y 4 grosores de línea.
- **Deshacer dedicado a la anotación (`⌘Z` / `⇧⌘Z`)**: Mientras el modo de anotación está encendido, `⌘Z` y `⇧⌘Z` deshacen y rehacen **trazos de tinta**; al desactivarlo, vuelven al historial de edición del texto.
- **Borrar todo**: Usa el botón de borrado completo de la barra de anotación para limpiar todas las anotaciones del documento actual de una sola vez.

---

## 5. Modo Pizarra, Pizarra blanca y Cuadrícula independientes (`v1.0.4`)

Además de anotar directamente sobre el documento (`.mkink`), puedes abrir una **pizarra independiente** desde el modo documento para resolver ecuaciones, trazar arquitecturas o ampliar explicaciones.

- **Cómo abrirla**:
  - **Windows / macOS**: Botón **Pizarra** en la barra de formato, Paleta de comandos o atajo (**macOS `⌥⌘B`** · **teclado externo Android `Ctrl+Alt+B`**).
  - **iPad · iPhone · Android**: Botón **`Pizarra`** en la barra superior, menú Más o barra de anotación.
- **3 fondos y múltiples páginas**:
  - Cambia al instante con un botón entre **Pizarra (verde oscuro)**, **Pizarra blanca** y **Cuadrícula** (ajustando automáticamente el color predeterminado de tiza o marcador).
  - Usa **`◀ 1 / N ▶` y `+ Página`** para añadir y recorrer varias hojas de pizarra; las páginas creadas durante tu sesión se conservan aunque cierres y vuelvas a abrir la pizarra.
- **7 herramientas e inserción directa como PNG en el documento**:
  - Incluye bolígrafo, resaltador, línea, flecha, rectángulo, círculo y borrador, 6 colores de tiza/marcador, ajuste de grosor y deshacer/rehacer, manteniendo **Solo Apple Pencil** en iPad y **Solo S-Pen (botón lateral = borrador instantáneo)** en Galaxy Tab.
  - Pulsa **`Insertar en el documento`** para guardar la pizarra actual como PNG de alta resolución (`./img/chalkboard_YYYYMMDD_HHmmss.png`) e insertarla al instante en tu Markdown como `![Pizarra](./img/...)`.

---

[← Anterior: 5.1 Los 7 formatos de exportación]({{ '/es/start/export/01-export-formats.html' | relative_url }}) | [Inicio del manual]({{ '/es/start/' | relative_url }}) | [Siguiente: 6.2 Sincronización con scroll y guardado .mkink →]({{ '/es/start/annotation/02-scroll-mkink.html' | relative_url }})
