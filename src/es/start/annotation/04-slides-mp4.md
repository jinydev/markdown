---
layout: docs
title: "6.4 Presentación de diapositivas 16:9 y estudio de grabación MP4"
section: "Manual de Usuario"
version: MarkSketch v1.1.1
---

# 6.4 Presentación de diapositivas 16:9 en un clic (`⌥⌘P`) y estudio de grabación MP4 (`R` / `M`)

En MarkSketch (**macOS · iPad · iPhone**) no necesitas convertir tus documentos Markdown a PowerPoint o Keynote ni abrir grabadores de pantalla externos. Con **`⌥⌘P` inicias de inmediato una presentación panorámica 16:9 desde la diapositiva del párrafo que estás leyendo**, con anotación en vivo, **grabación MP4 por diapositiva, regrabación parcial y fusión automática en un solo vídeo MP4** dentro de la misma aplicación.

<div class="my-4 py-2">
  <svg viewBox="0 0 880 190" width="100%" role="img" aria-label="Flujo de presentación de diapositivas y grabación de vídeo de MarkSketch: desde documento Markdown a presentación 16:9, anotación en vivo, grabación y regrabación MP4 por diapositiva y fusión automática en un único MP4" xmlns="http://www.w3.org/2000/svg" style="display:block;height:auto;">
    <defs>
      <marker id="slideArr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#2563eb"/>
      </marker>
    </defs>

    <rect x="12" y="24" width="194" height="140" rx="14" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>
    <text x="28" y="50" font-size="11" font-weight="700" fill="#2563eb">PASO 1 · ⌥⌘P</text>
    <text x="28" y="74" font-size="14" font-weight="800" fill="#0f172a">Inicio en un clic</text>
    <text x="28" y="98" font-size="11.5" fill="#475569">• Abre en el párrafo actual</text>
    <text x="28" y="118" font-size="11.5" fill="#475569">• División auto / --- / #·##</text>
    <text x="28" y="138" font-size="11.5" fill="#475569">• Escenario panorámico 16:9</text>

    <line x1="208" y1="94" x2="232" y2="94" stroke="#2563eb" stroke-width="2" marker-end="url(#slideArr)"/>

    <rect x="236" y="24" width="202" height="140" rx="14" fill="#0f172a"/>
    <text x="252" y="50" font-size="11" font-weight="700" fill="#fbbf24">PASO 2 · TINTA EN VIVO</text>
    <text x="252" y="74" font-size="14" font-weight="800" fill="#ffffff">Anotación y exposición</text>
    <text x="252" y="98" font-size="11.5" fill="#cbd5e1">• Atajos seguros con IME</text>
    <text x="252" y="118" font-size="11.5" fill="#cbd5e1">• Láser·Bolígrafo·Resaltador</text>
    <text x="252" y="138" font-size="11.5" fill="#93c5fd">• Zoom y bloqueo scroll (S)</text>

    <line x1="440" y1="94" x2="464" y2="94" stroke="#2563eb" stroke-width="2" marker-end="url(#slideArr)"/>

    <rect x="468" y="24" width="194" height="140" rx="14" fill="#fffbeb" stroke="#fcd34d" stroke-width="1.5"/>
    <text x="484" y="50" font-size="11" font-weight="700" fill="#b45309">PASO 3 · R / M</text>
    <text x="484" y="74" font-size="14" font-weight="800" fill="#78350f">MP4 por diapositiva</text>
    <text x="484" y="98" font-size="11.5" fill="#78350f">• Grabación nativa 1080p HD</text>
    <text x="484" y="118" font-size="11.5" fill="#78350f">• Escenario limpio sin HUD</text>
    <text x="484" y="138" font-size="11.5" fill="#78350f">• Regraba solo si te equivocas</text>

    <line x1="664" y1="94" x2="688" y2="94" stroke="#2563eb" stroke-width="2" marker-end="url(#slideArr)"/>

    <rect x="692" y="24" width="176" height="140" rx="14" fill="#eff6ff" stroke="#93c5fd" stroke-width="1.5"/>
    <text x="708" y="50" font-size="11" font-weight="700" fill="#1d4ed8">PASO 4 · FUSIÓN</text>
    <text x="708" y="74" font-size="14" font-weight="800" fill="#0f172a">Fusión en 1 MP4</text>
    <text x="708" y="98" font-size="11.5" fill="#475569">• videos/documento.mp4</text>
    <text x="708" y="118" font-size="11.5" fill="#475569">• PDF diapositivas 16:9</text>
    <text x="708" y="138" font-size="11.5" fill="#475569">• Captura PNG 2x (⌘S)</text>
  </svg>
</div>

---

{% include manual_figure.html lang="es" key="slides" %}

<section class="ms-doc-section" markdown="1">
## 1. Inicio de presentación 16:9 en un clic (`⌥⌘P`)

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/feat_showcase_slides_studio.jpg' | relative_url }}" alt="1. Inicio de presentación 16:9 en un clic (⌥⌘P)" loading="lazy">
</figure>

<article class="ms-doc-article" markdown="1">
### Inicio en el párrafo actual y 3 reglas de división de diapositivas

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/feat_showcase_slides_studio.jpg' | relative_url }}" alt="Inicio en el párrafo actual y 3 reglas de división de diapositivas" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- Al pulsar el botón **Presentar** de la barra superior, **Visualización → Modo presentación de diapositivas (`⌥⌘P`)** o desde la Paleta de comandos (`⇧⌘K`), la presentación 16:9 arranca directamente en **la diapositiva que contiene el párrafo visible en el centro de tu pantalla**.

</div>
</div>

<div class="ms-doc-article-wide" markdown="1">

- Desde el menú superior de división puedes elegir cómo partir las diapositivas:
  - **Automático (predeterminado)**: Si el documento contiene separadores `---`, divide por ellos; si no, divide automáticamente por encabezados `#` y `##`.
  - **Separador `---`**: Crea una nueva diapositiva en cada línea horizontal `---`.
  - **Encabezados `# · ##`**: Organiza capítulos de clase tomando títulos principales y subtítulos.

</div>
</article>

<article class="ms-doc-article" markdown="1">
### Separación de flechas y gestos naturales de trackpad y pantalla táctil

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/thumb_kbd_scroll.jpg' | relative_url }}" alt="Separación de flechas y gestos naturales de trackpad y pantalla táctil" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **Cambiar de diapositiva**: Usa `←` / `→`, `Espacio` / `⇧Espacio`, `PageDown` / `PageUp`, `Home` / `End` (o desliza a izquierda/derecha en iPad/iPhone).

</div>
</div>

<div class="ms-doc-article-wide" markdown="1">

- **Desplazar diapositivas largas**: Usa `↑` / `↓` para recorrer el interior de la diapositiva (`⇧↑` / `⇧↓` a velocidad 3x, `⌥↑` / `⌥↓` para ir arriba/abajo del todo); además, el desplazamiento con dos dedos, el pellizco para zoom y el zoom inteligente funcionan con cualquier herramienta activa.
- **Modo exclusivo para Apple Pencil en iPad y S-Pen en Galaxy Tab (`v1.0.4`)**: Los conmutadores **Solo Pencil / Dedo+Pencil** en iPad y **Solo S-Pen / Dedo+Lápiz** en Android separan el rol del lápiz y del dedo. En modo exclusivo, el lápiz siempre escribe incluso estando en modo puntero (con rechazo inteligente de palma, cursor flotante y borrador inmediato con el botón lateral del S-Pen), mientras el dedo sirve libremente para desplazarse, cambiar de página, hacer zoom o reproducir YouTube.
- **Bloqueo de desplazamiento (`S`)**: Pulsa `S` para fijar el desplazamiento cuando necesites escribir con detalle con bolígrafo o resaltador sin mover la diapositiva.

</div>
</article>
</section>

<section class="ms-doc-section" markdown="1">
## 2. Atajos seguros con cualquier distribución de teclado y herramientas en vivo

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/thumb_ink_8tools.jpg' | relative_url }}" alt="2. Atajos seguros con cualquier distribución de teclado y herramientas en vivo" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

Todos los atajos responden a la posición física de la tecla, funcionando al instante sin importar el idioma de teclado activo. Al pasar el ratón por los botones del HUD inferior verás el atajo sin retardo.

</div>

<article class="ms-doc-article" markdown="1">
### Cambio de herramientas de anotación en vivo

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/thumb_ink_8tools.jpg' | relative_url }}" alt="Cambio de herramientas de anotación en vivo" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **`V`**: Puntero estándar (selección de texto, reproducción de YouTube y desplazamiento)
- **`L`**: Puntero láser (estela roja temporal que se desvanece suavemente)
- **`P`**: Bolígrafo vectorial a mano alzada (capa exclusiva de la diapositiva actual)

</div>
</div>

<div class="ms-doc-article-wide" markdown="1">

- **`H`**: Resaltador semitransparente
- **`A`**: Flecha para señalar elementos clave
- **`E`**: Borrador por trazo

</div>
</article>

<article class="ms-doc-article" markdown="1">
### Color, grosor, deshacer y limpieza

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/annotation/promo_8tools_palm_rejection.jpg' | relative_url }}" alt="Color, grosor, deshacer y limpieza" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **Selección rápida de color (`1` ~ `6`) o ciclo (`X` · `⇧X`)**: Cambia de color al instante y, si estabas en puntero o borrador, cambia automáticamente a bolígrafo para escribir sin pasos extra.
- **Ajuste de grosor (`[` / `]`)**: Regula el trazo en tiempo real de `2pt` a `12pt`.
- **Deshacer y borrar**: `⌫` / `Z` / `⌘Z` deshacer, `⇧Z` / `⇧⌘Z` rehacer, `C` / `⇧⌫` limpiar la diapositiva actual, `⇧C` / `⌘⌫` limpiar todas las diapositivas.

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### Utilidades de presentación y salida escalonada inteligente con `ESC`

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/manual_shortcuts_hero.jpg' | relative_url }}" alt="Utilidades de presentación y salida escalonada inteligente con ESC" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **`G`**: Cuadrícula general de todas las diapositivas para saltar al instante a cualquiera.
- **`N` y `T`**: Panel de notas del orador (muestra comentarios `<!-- notes: ... -->`) y temporizador de exposición.
- **`B`**: Pantalla en negro para centrar la atención del público.

</div>
</div>

<div class="ms-doc-article-wide" markdown="1">

- **`K` (Modo Pizarra durante la presentación · `v1.0.4`)**: Despliega al instante un lienzo multipágina de **Pizarra · Pizarra blanca · Cuadrícula** (`◀ 1/N ▶`, `+ Página`, `←`/`→` o deslizamiento táctil) para explicaciones improvisadas. Como se renderiza dentro del escenario 16:9, **la grabación MP4 (`R`) y la captura PNG 2x (`⌘S`) capturan íntegro todo lo que dibujes en la pizarra**; pulsa `K` o `ESC` para volver a tu diapositiva con sus trazos intactos.
- **`F`**: Alternar pantalla completa.
- **`?`**: Superposición de guía rápida de atajos de presentación.
- **Salida inteligente con `ESC`**: Cierra primero paneles abiertos (notas, cuadrícula o guía rápida); si estabas usando una herramienta de tinta, vuelve al puntero; y solo cuando todo está limpio cierra el modo presentación.

</div>
</article>
</section>

<section class="ms-doc-section" markdown="1">
## 3. Captura, PDF de diapositivas 16:9 y exportación a PowerPoint (`.pptx`)

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/annotation/promo_annotation_pdf_pptx.jpg' | relative_url }}" alt="3. Captura, PDF de diapositivas 16:9 y exportación a PowerPoint (.pptx)" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

Un clic en el botón PPTX del HUD en el modo presentación 16:9 genera sin conexión un archivo PowerPoint (.pptx) conservando tablas, gráficos y notas del orador.

</div>

<article class="ms-doc-article" markdown="1">
### Captura en alta resolución de la diapositiva actual (`⌘S`)

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/strength_03_ink_slides.jpg' | relative_url }}" alt="Captura en alta resolución de la diapositiva actual (⌘S)" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- Pulsa `⌘S` durante la presentación para guardar la diapositiva actual junto con sus anotaciones en vivo como **imagen PNG de resolución 2x**.

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### Exportación a PowerPoint 16:9 (botón `PPTX` · `v1.1.1`)

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/annotation/promo_annotation_pdf_pptx.jpg' | relative_url }}" alt="Exportación a PowerPoint 16:9 (botón PPTX · v1.1.1)" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- Haz clic en el botón **`PPTX`** del HUD superior (o usa **Archivo → Exportar → Diapositivas PowerPoint 16:9 (`.pptx`)** o la Paleta de comandos) para generar un archivo `.pptx` OpenXML 100 % sin conexión.
- Conserva tablas, citas `>` en 8 colores, gráficos sin conexión, bloques `:::collapse`, imágenes locales y notas del orador (`<!-- notes: ... -->`) editables en PowerPoint, Keynote y Google Slides.

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### Exportación a PDF multipágina 16:9 (Pro o superior · prueba de 30 días)

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/thumb_pptx_docx_export.jpg' | relative_url }}" alt="Exportación a PDF multipágina 16:9 (Pro o superior · prueba de 30 días)" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- Desde el HUD superior o **Archivo → Exportar → PDF de diapositivas 16:9**, exporta todas las diapositivas como un PDF panorámico listo para compartir.

</div>
</div>
</article>
</section>

<section class="ms-doc-section" markdown="1">
## 4. Estudio de grabación de vídeo por diapositiva, regrabación parcial y fusión MP4 (`R` / `M` · Premium)

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/annotation/promo_rerecord_merge_workflow.jpg' | relative_url }}" alt="4. Estudio de grabación de vídeo por diapositiva, regrabación parcial y fusión MP4 (R / M · Premium)" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

Graba cada diapositiva como clip MP4 independiente, regraba solo la diapositiva con errores pulsando R y fusiona toda la clase en un único vídeo 1080p HD con la tecla M.

Si cometes un desliz al hablar en medio de una clase larga, ya no hace falta empezar desde cero. MarkSketch integra un estudio que **graba cada diapositiva por separado**, permite regrabar únicamente la que quieras corregir y **fusiona todo automáticamente en un único MP4**.

</div>

<article class="ms-doc-article" markdown="1">
### Grabación nativa limpia en 16:9

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/feature_slide_recording.jpg' | relative_url }}" alt="Grabación nativa limpia en 16:9" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- Pulsa **`R`** (o el botón de grabación inferior) durante la presentación para comenzar al instante.
- **Captura únicamente el escenario 16:9 limpio sin HUD ni notificaciones flotantes**, grabando en H.264 / AAC `.mp4` tu voz, la tinta en vivo, el puntero láser, el desplazamiento interno y el zoom.
- **Guardado automático al pasar de diapositiva**: Cuando avanzas a la siguiente diapositiva mientras grabas, el clip de la diapositiva recién explicada se guarda automáticamente.

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### Opciones de audio, resolución y micrófono

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/thumb_voice_dictation.jpg' | relative_url }}" alt="Opciones de audio, resolución y micrófono" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **3 fuentes de audio**: Solo micrófono / Micrófono + audio de diapositiva (como vídeos de YouTube) / Grabación muda.
- **Selector de micrófono**: Elige en el estudio entre micrófono integrado, condensador USB o AirPods.
- **Resolución**: `1080p Full HD` o `720p HD`.

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### Estudio de grabación (`M`) — Revisión, regrabación parcial y fusión en un MP4

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/annotation/promo_rerecord_merge_workflow.jpg' | relative_url }}" alt="Estudio de grabación (M) — Revisión, regrabación parcial y fusión en un MP4" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- Pulsa **`M`** para abrir el estudio y ver la lista completa de diapositivas junto con su estado y duración grabada.
- **Reproducción integrada y regrabación selectiva**: Revisa cada clip dentro del estudio, vuelve a grabar únicamente la diapositiva que desees mejorar, expórtala aparte o elimínala.
- **Fusión automática en un solo MP4**: Combina todos los clips grabados con sincronización precisa de audio y vídeo en una única lección terminada.

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### Estructura automática de carpetas y persistencia entre sesiones

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/man_explorer_drag.jpg' | relative_url }}" alt="Estructura automática de carpetas y persistencia entre sesiones" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

Los clips individuales y el vídeo final fusionado se organizan automáticamente en una carpeta `videos/` junto a tu archivo Markdown; si cierras la app y vuelves al día siguiente, todas tus grabaciones por diapositiva siguen listas para continuar.

</div>
</div>

<div class="ms-doc-article-wide" markdown="1">

```text
mi_carpeta_clase/
├── semana01-arquitectura.md
├── semana01-arquitectura.mkink
└── videos/
    ├── semana01-arquitectura/
    │   ├── slide_001.mp4
    │   ├── slide_002.mp4
    │   └── slide_003.mp4
    └── semana01-arquitectura.mp4   ← Vídeo final fusionado en un solo MP4
```

> Al iniciar tu primera grabación, el sistema operativo solicitará permiso de **Grabación de pantalla (macOS)** y **Micrófono**. Una vez concedido, las siguientes grabaciones comenzarán de inmediato.

[← Anterior: 6.3 Uso práctico en clases y PDF]({{ '/es/start/annotation/03-lecture-pdf.html' | relative_url }}) | [Inicio del manual]({{ '/es/start/' | relative_url }}) | [Siguiente: 6.5 Lectura de PDF, anotación `.pdf.mkink` y presentación →]({{ '/es/start/annotation/05-pdf-viewer-ink.html' | relative_url }})

</div>
</article>
</section>
