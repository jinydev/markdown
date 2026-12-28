---
layout: docs
title: "2.4 Escritura rápida por gesto móvil y traslado seguro de archivos"
section: "Manual de Usuario"
version: MarkSketch v1.1.1
---

# 2.4 Escritura rápida por gesto móvil y traslado seguro de archivos

Cuando surge una idea sobre la marcha, detenerse a decidir «en qué carpeta y con qué nombre crear el archivo» suele hacer que se pierda el hilo.
MarkSketch para iPad, iPhone y Android ofrece **borradores instantáneos deslizando a la izquierda para escribir primero y guardar después**, junto con **traslado seguro de archivos y carpetas que mueve también las anotaciones `.mkink`**.

---

{% include manual_figure.html lang="es" key="annotation" %}

<section class="ms-doc-section" markdown="1">
## 1. Crear un documento nuevo en 0,5 segundos deslizando a la izquierda

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/man_mobile_swipe.jpg' | relative_url }}" alt="1. Crear un documento nuevo en 0,5 segundos deslizando a la izquierda" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

Desliza hacia la izquierda en la lista de archivos para abrir un documento nuevo en 0,5 segundos, y desliza con dos dedos a izquierda o derecha para alternar entre pestañas abiertas.

</div>

<article class="ms-doc-article" markdown="1">
### Cómo funciona

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/thumb_tab_plus_unlock.jpg' | relative_url }}" alt="Cómo funciona" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

1. **Desliza hacia la izquierda en la lista del explorador**: Desliza de derecha a izquierda sobre cualquier zona de la lista de archivos o carpetas.
2. **Editor vacío abierto al instante**: Sin preguntar por un nombre de archivo, se abre directamente un nuevo editor Markdown desbloqueado y listo para escribir *(en tablets Android de 14" entra automáticamente en modo dividido 1:1)*.

</div>
</div>

<div class="ms-doc-article-wide" markdown="1">

3. **Captura tus ideas sin interrupciones**: Escribe un título (`# Notas de la reunión de hoy`) y el contenido con total libertad.
4. **Diálogo inteligente de guardado al salir**: Al pulsar atrás (`←`) o cambiar a otro archivo, aparece automáticamente el diálogo de guardado:
   - **Sugerencia automática desde el primer `#`**: Toma automáticamente el primer encabezado `#` del texto como nombre de archivo sugerido.
   - **Selección de ubicación**: Elige guardar en la biblioteca interna, carpeta local del dispositivo o iCloud Drive / Google Drive / OneDrive, o descarta el borrador al instante si solo era una nota temporal.
{: start="3"}

</div>
</article>
</section>

<section class="ms-doc-section" markdown="1">
## 2. Cambiar entre pestañas abiertas deslizando con dos dedos (`v1.0.4`)

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/thumb_two_finger_swipe.jpg' | relative_url }}" alt="2. Cambiar entre pestañas abiertas deslizando con dos dedos (v1.0.4)" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

Cuando tienes varios documentos abiertos en iPhone, iPad o Android, puedes **deslizar la pantalla hacia izquierda o derecha con dos dedos** para moverte entre pestañas sin tener que alcanzar la barra superior:
- **Deslizar con dos dedos hacia la izquierda**: Ir a la siguiente pestaña abierta (cíclico).
- **Deslizar con dos dedos hacia la derecha**: Ir a la pestaña anterior (cíclico).
- **Compatible en Vista previa y Código**: Incluye respuesta háptica sutil y se distingue inteligentemente del **pellizco para zoom**, el **desplazamiento vertical** y el **desplazamiento horizontal en márgenes de anotación expandidos** para evitar conflictos.

</div>
</section>

<section class="ms-doc-section" markdown="1">
## 3. Traslado seguro de archivos y carpetas (con acompañamiento de `.mkink`)

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/man_explorer_drag.jpg' | relative_url }}" alt="3. Traslado seguro de archivos y carpetas (con acompañamiento de .mkink)" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

Al mover archivos o carpetas a otra ubicación, los archivos secundarios de anotación .mkink y .pdf.mkink se trasladan juntos de forma segura.

</div>

<article class="ms-doc-article" markdown="1">
### Por qué conviene mover archivos dentro de MarkSketch

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/man_mkink_sidecar.jpg' | relative_url }}" alt="Por qué conviene mover archivos dentro de MarkSketch" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

Si mueves únicamente el archivo `.md` desde el gestor de archivos del sistema operativo, el archivo de tinta asociado (`.mkink`) puede quedar atrás en la carpeta original y desconectarse de tus notas. Con la función de traslado de MarkSketch, **el documento y su archivo `.mkink` se mueven juntos como una sola unidad**.

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### Cómo mover en cada plataforma

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/platform_04_android.jpg' | relative_url }}" alt="Cómo mover en cada plataforma" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **iPad · iPhone**: **Mantén pulsado** el archivo o carpeta (menú contextual) → **`Mover...`** y toca el espacio de trabajo y subcarpeta de destino.
- **Android**: **Mantén pulsado** el elemento o toca el menú de opciones → **`Mover`** y selecciona la carpeta de destino.
- **macOS · Windows**: Usa el clic derecho o arrastra y suelta desde el explorador; al renombrar, el archivo `.mkink` asociado también sincroniza su nombre automáticamente.

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### Protecciones automáticas al mover

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/thumb_autosave_lock.jpg' | relative_url }}" alt="Protecciones automáticas al mover" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- Si en la carpeta de destino ya existe **un archivo con el mismo nombre**, la app avisa para evitar sobrescrituras accidentales o añade automáticamente un número único seguro.
- **Bloqueo de movimientos circulares**: Impide automáticamente mover una carpeta dentro de una de sus propias subcarpetas.

</div>
</div>
</article>
</section>

<section class="ms-doc-section" markdown="1">
## 4. «Abrir en MarkSketch» desde gestores de archivos externos (iPad · iPhone · Android)

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/platform_03_ios.jpg' | relative_url }}" alt="4. «Abrir en MarkSketch» desde gestores de archivos externos (iPad · iPhone · Android)" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

- Desde la app **Archivos (Files)** de iOS/iPadOS, el gestor de archivos de Android, apps de mensajería o adjuntos de correo, selecciona un `.md` y toca **Compartir → Abrir en MarkSketch** para cargar el documento al instante listo para editar.
- Al guardar, los cambios se escriben directamente sobre la ubicación original mediante los permisos seguros del sistema, evitando copias duplicadas desordenadas.

---

[← Anterior: 2.3 Estrategias de sincronización en la nube]({{ '/es/start/workspace/03-cloud-sync.html' | relative_url }}) | [Inicio del manual]({{ '/es/start/' | relative_url }}) | [Siguiente: 3.1 Modos de edición y división 1:1 →]({{ '/es/start/editing/01-editing-modes.html' | relative_url }})

</div>
</section>
