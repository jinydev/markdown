---
layout: docs
title: "2.6 Diagramas Mermaid sin conexión e incrustación multimedia ![]() (YouTube · MP4 · MP3)"
section: "Guía de sintaxis"
version: MarkSketch v1.1.1
---

# 2.6 Diagramas Mermaid sin conexión (6 tipos) e incrustación multimedia unificada `![]()` (YouTube · MP4 · MP3)

En documentación técnica y material docente, los diagramas de arquitectura y los recursos audiovisuales resultan esenciales. MarkSketch integra un **motor vectorial Mermaid 100 % nativo y sin conexión (sin CDNs externos)** y una **incrustación multimedia unificada mediante la sintaxis estándar `![]()`** para reproducir imágenes, YouTube, vídeos (MP4) y audio (MP3) en línea.

<section class="ms-doc-section" markdown="1">
## 1. Diagramas vectoriales Mermaid 100 % sin conexión (6 tipos)

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/feature_markdown2_mermaid.jpg' | relative_url }}" alt="1. Diagramas vectoriales Mermaid 100 % sin conexión (6 tipos)" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

Escribe un bloque de código ` ```mermaid ` sin depender de JavaScript CDN ni conexión a Internet: el motor nativo de MarkSketch lo dibuja al instante como gráfico vectorial SVG nítido.

</div>

<article class="ms-doc-article" markdown="1">
### Los 6 tipos de diagramas admitidos

<div class="ms-doc-article-wide" markdown="1">

#### 1. Diagrama de flujo (`flowchart TD` / `flowchart LR`)

Representa flujos de trabajo, decisiones y tuberías de sistemas con nodos y flechas:

````markdown
```mermaid
flowchart TD
    A[Redactar Markdown] --> B{¿Necesitas presentar?}
    B -->|Sí| C[Presentación 16:9 ⌥⌘P]
    B -->|No| D[Exportar PDF · HTML]
    C --> E[Grabar y fusionar MP4 por diapositiva]
```
````

#### 2. Diagrama de secuencia (`sequenceDiagram`)

Visualiza el intercambio de mensajes a lo largo del tiempo entre usuario, aplicación y disco:

````markdown
```mermaid
sequenceDiagram
    participant User as Autor
    participant App as MarkSketch
    participant Disk as Carpeta local
    User->>App: Edición directa en Vista previa
    App->>Disk: Autoguardado puro .md
    User->>App: Anotación en vivo (⌥⌘D)
    App->>Disk: Guardado no destructivo .mkink
```
````

#### 3. Diagrama de estados (`stateDiagram-v2`)

Documenta con claridad las transiciones de estado de procesos, documentos o pedidos:

````markdown
```mermaid
stateDiagram-v2
    [*] --> Borrador
    Borrador --> EnRevision
    EnRevision --> Publicado
    EnRevision --> Borrador
    Publicado --> [*]
```
````

#### 4. Mapa mental (`mindmap`)

Despliega temarios de curso o sesiones de lluvia de ideas en ramas jerárquicas:

````markdown
```mermaid
mindmap
  root((MarkSketch))
    Edición
      Vista previa directa
      Multipestaña
    Docencia
      Anotación sincronizada
      Diapositivas 16:9
      Estudio MP4
    Visualización
      Mermaid offline
      Multimedia integrada
```
````

#### 5. Gráfico circular (`pie`)

Muestra distribuciones porcentuales de un vistazo:

````markdown
```mermaid
pie title Distribución de una clase
    "Explicación de conceptos" : 45
    "Ejemplos prácticos" : 35
    "Preguntas y resumen" : 20
```
````

#### 6. Diagrama entidad-relación (`erDiagram`)

Modela tablas de bases de datos y relaciones entre entidades:

````markdown
```mermaid
erDiagram
    WORKSPACE ||--o{ DOCUMENT : contains
    DOCUMENT ||--o| MKINK : annotates
    DOCUMENT ||--o{ SLIDE_CLIP : records
```
````

</div>
</article>

<article class="ms-doc-article" markdown="1">
### Edición en línea desde Vista previa y conservación al exportar

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/strength_02_live_preview.jpg' | relative_url }}" alt="Edición en línea desde Vista previa y conservación al exportar" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **Editar desde Vista previa**: Al pasar el cursor sobre el diagrama renderizado aparece el botón **Editar** en la esquina superior derecha para ajustar el código Mermaid y ver el resultado al instante.
- **Exportación offline a HTML y PDF**: Al exportar como HTML autónomo (`⇧⌘E`), PDF de documento (`⇧⌘P`) o PDF de diapositivas 16:9, el SVG vectorial se incluye intacto sin necesidad de red.

</div>
</div>
</article>
</section>

<section class="ms-doc-section" markdown="1">
## 2. Incrustación multimedia unificada `![]()` — YouTube, vídeos (MP4) y audio (MP3) (`v1.1.1`)

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/strength_04_charts_media.jpg' | relative_url }}" alt="2. Incrustación multimedia unificada ![]() — YouTube, vídeos (MP4) y audio (MP3) (v1.1.1)" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

Desde `v1.1.1` no hace falta recordar sintaxis especiales distintas: **la misma sintaxis estándar `![]()` sirve para incrustar imágenes, vídeos de YouTube, vídeos locales/externos y audio local/externo** *(en macOS, Windows, iOS y Android)*.

</div>

<article class="ms-doc-article" markdown="1">
### Cuatro tipos de medios bajo una sola sintaxis

<div class="ms-doc-article-wide" markdown="1">

```markdown
<!-- 1. Imagen estándar -->
![Diagrama de arquitectura](./img/architecture.png)

<!-- 2. Vídeo de YouTube (tarjeta 16:9 → reproducción en línea) -->
![](https://youtu.be/dQw4w9WgXcQ)
![Demo clave de arquitectura](https://www.youtube.com/watch?v=dQw4w9WgXcQ&t=90)

<!-- 3. Vídeo local o externo (reproductor HTML5 <video> + streaming local Byte-Range) -->
![Clip de demostración](./videos/demo.mp4)
![Grabación de clase](https://example.com/lecture.webm)

<!-- 4. Audio local o externo (reproductor HTML5 <audio> + streaming local Byte-Range) -->
![Pronunciación guiada](./audio/pronunciation.mp3)
![Grabación del seminario](./audio/session01.m4a)
```

</div>
</article>

<article class="ms-doc-article" markdown="1">
### Extensiones compatibles y streaming local Byte-Range

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/thumb_voice_dictation.jpg' | relative_url }}" alt="Extensiones compatibles y streaming local Byte-Range" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **Vídeo (`<video controls>`)**: `.mp4`, `.webm`, `.mov`, `.m4v`, `.ogv` (tanto URLs `https://` como rutas locales `./videos/...`).
- **Audio (`<audio controls>`)**: `.mp3`, `.wav`, `.m4a`, `.ogg`, `.aac`, `.flac`, `.opus` (tanto URLs externas como rutas locales `./audio/...`).

</div>
</div>

<div class="ms-doc-article-wide" markdown="1">

- **Streaming local Byte-Range**: Los archivos locales de vídeo y audio se sirven mediante HTTP `206 Partial Content`, garantizando **arranque instantáneo y desplazamiento fluido por la barra de tiempo incluso en archivos MP4/MP3 grandes**.
- **Reproducción integrada en Vista previa y presentación 16:9**: Reproduce los medios dentro del propio documento o en la pantalla de diapositivas sin cambiar a reproductores externos.

</div>
</article>

<article class="ms-doc-article" markdown="1">
### Diálogo rápido de inserción (`Formato → Insertar vídeo de YouTube...`)

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/feature_slide_recording.jpg' | relative_url }}" alt="Diálogo rápido de inserción (Formato → Insertar vídeo de YouTube...)" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

1. Pulsa el botón **Insertar YouTube** en la barra de formato, ve a **Formato → Insertar vídeo de YouTube...** o ejecútalo desde la Paleta de comandos (`⇧⌘K`).
2. Si ya copiaste un enlace de YouTube en el portapapeles, **el campo URL se rellena automáticamente**.
3. Opcionalmente añade un título visible y un **tiempo de inicio (`?t=90`, `1m30s`, etc.)** para insertar una tarjeta 16:9 limpia.

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### Sintaxis heredada compatible

<div class="ms-doc-article-wide" markdown="1">

```markdown
@[youtube](https://youtu.be/dQw4w9WgXcQ)
@[youtube: Demo clave de arquitectura](https://www.youtube.com/watch?v=dQw4w9WgXcQ&t=90)
@youtube(https://youtu.be/dQw4w9WgXcQ)
```

```html
<iframe src="https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ" title="YouTube video"></iframe>
```

</div>
</article>

<article class="ms-doc-article" markdown="1">
### Reproducción privada en línea y conversión compatible con GitHub

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/git/promo_git_github_sync.jpg' | relative_url }}" alt="Reproducción privada en línea y conversión compatible con GitHub" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **Reproducción centrada en la privacidad**: Al hacer clic en la tarjeta 16:9 de YouTube, se reproduce en línea mediante el dominio reforzado de privacidad (`youtube-nocookie.com`) tanto en el documento como en presentaciones 16:9.
- **Exportación automática para GitHub**: Al ejecutar **Archivo → Exportar → Markdown estándar compatible con GitHub (`.md`)**, los vídeos de YouTube se convierten en miniaturas clicables y los vídeos/audios locales en enlaces compatibles:

</div>
</div>

<div class="ms-doc-article-wide" markdown="1">

```markdown
[![Demo clave de arquitectura](https://img.youtube.com/vi/dQw4w9WgXcQ/hqdefault.jpg)](https://www.youtube.com/watch?v=dQw4w9WgXcQ&t=90)
```

[← Anterior: 2.5 Resaltador, fórmulas matemáticas y Frontmatter]({{ '/es/syntax/extended/05-highlight-math-yaml.html' | relative_url }}) | [Resumen de sintaxis extendida]({{ '/es/syntax/extended/' | relative_url }}) | [Siguiente: 2.7 Ocho gráficos vectoriales offline y acordeón (`:::collapse`) →]({{ '/es/syntax/extended/07-charts-collapse.html' | relative_url }})

</div>
</article>
</section>
