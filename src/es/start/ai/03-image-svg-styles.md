---
layout: docs
title: "8.3 Generación dual de Imagen/SVG y 6 guías de estilo"
section: "Manual de Usuario"
version: MarkSketch v1.1.1
---

# 8.3 Generación dual de Imagen/SVG y 6 guías de estilo

Sin salir de MarkSketch hacia herramientas externas de diseño, puedes crear ilustraciones y diagramas conceptuales para tus clases o artículos técnicos directamente desde **Panel de Asistente IA (`⌥⌘A`) → pestaña `Generar imagen`** (**macOS · iPad · iPhone**). Las imágenes se guardan con ruta relativa estándar (`./img/ai_....png` o `.svg`), garantizando visualización al 100 % en las 5 plataformas.

---

{% include manual_figure.html lang="es" key="ai_drawer" %}

<section class="ms-doc-section" markdown="1">
## 1. Motor dual: imagen en la nube + vector SVG sin conexión

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/ai/promo_ai_dual_image_svg.jpg' | relative_url }}" alt="1. Motor dual: imagen en la nube + vector SVG sin conexión" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

Incluso al alcanzar la cuota gratuita de la API de imagen en la nube, el motor cambia automáticamente a generación vectorial SVG limpia y la guarda en ./img/.

- **Contexto automático del texto seleccionado**: Si seleccionas un párrafo o estructura en el documento antes de abrir la pestaña Generar imagen, el prompt se enriquece automáticamente con ese contexto.
- **Respaldo automático ante límites gratuitos (`HTTP 429`) o LLM locales**: Si alcanzas la cuota de imágenes del plan gratuito de Gemini o utilizas un LLM local que no genera mapas de bits (Ollama · LM Studio), el flujo no se detiene: **cambia automáticamente al motor de diagramas vectoriales SVG mediante IA de texto** y genera un `.svg` nítido al instante.
- **Tarjeta de vista previa en el panel e inserción segura**: Inspecciona la imagen o SVG generado dentro del panel antes de decidir si insertarlo debajo del cursor o añadirlo al final del documento.

</div>
</section>

<section class="ms-doc-section" markdown="1">
## 2. Seis preajustes de guía de estilo para unificar todo el documento

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/thumb_ai_image_svg.jpg' | relative_url }}" alt="2. Seis preajustes de guía de estilo para unificar todo el documento" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

Define una sola vez tu estilo visual predeterminado en **Ajustes (`⌘,` / icono de Ajustes) → Guía de estilo de imagen** para que todas las ilustraciones generadas a lo largo de un documento mantengan una identidad visual coherente.

</div>

<article class="ms-doc-article" markdown="1">
### Los 6 preajustes de estilo disponibles

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/thumb_ai_image_svg.jpg' | relative_url }}" alt="Los 6 preajustes de estilo disponibles" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **Ilustración editorial**: Columnas técnicas, portadas de blog y cabeceras de curso.
- **Vector plano minimalista**: Diagramas conceptuales e iconos limpios estilo Apple Keynote.
- **Diagrama de arquitectura tecnológica**: Estructuras de sistemas, pipelines de software y gráficos técnicos isométricos.

</div>
</div>

<div class="ms-doc-article-wide" markdown="1">

- **Acuarela cálida**: Ensayos, materiales educativos y humanísticos con estética cercana.
- **Fotografía fotorrealista**: Escenas de producto o fotografías realistas.
- **Personalizado (Custom)**: Define tu propio prompt de estilo con los colores y texturas de tu marca o equipo.

> Si necesitas un estilo distinto para una sola ilustración puntual, puedes sobrescribirlo temporalmente en el campo de estilo adicional dentro de la pestaña `Generar imagen`.

</div>
</article>
</section>

<section class="ms-doc-section" markdown="1">
## 3. Guardado automático en `./img/` y edición visual con Markdown2

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/strength_04_charts_media.jpg' | relative_url }}" alt="3. Guardado automático en ./img/ y edición visual con Markdown2" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

1. Escribe la descripción de la ilustración en la pestaña `Generar imagen` y haz clic en **Generar**.
2. El archivo generado se guarda automáticamente en la carpeta **`./img/`** junto al documento actual.
3. Haz clic en insertar en la tarjeta de vista previa para añadir `![descripción](./img/ai_....png)` y verlo al instante en la Vista previa.
4. Haz clic sobre la imagen en la Vista previa para **redimensionarla arrastrando** o combínala con **`{w=70% center}` y `:::columns{ratio=4:6}`** para lograr una maquetación editorial profesional ([Sintaxis de tamaño y disposición de imágenes]({{ '/es/syntax/extended/01-image-layout.html' | relative_url }})).

---

[← Anterior: 8.2 Chat IA en streaming y Confirm Diff]({{ '/es/start/ai/02-ai-chat-confirm-diff.html' | relative_url }}) | [Inicio del manual]({{ '/es/start/' | relative_url }}) | [Siguiente: Guía avanzada de sintaxis →]({{ '/es/syntax/' | relative_url }})

</div>
</section>
