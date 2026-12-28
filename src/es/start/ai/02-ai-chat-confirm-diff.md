---
layout: docs
title: "8.2 Chat IA en streaming, 5 roles y colaboración con Confirm Diff"
section: "Manual de Usuario"
version: MarkSketch v1.1.1
---

# 8.2 Chat IA en streaming, 5 roles expertos y colaboración con Confirm Diff (`⌥⌘A`)

{% include manual_figure.html lang="es" key="ai_drawer" %}

<section class="ms-doc-section" markdown="1">
## 1. Panel de colaboración con IA y capacidades por plataforma

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/feature_byok_ai_studio.jpg' | relative_url }}" alt="1. Panel de colaboración con IA y capacidades por plataforma" loading="lazy">
</figure>

<article class="ms-doc-article" markdown="1">
### macOS (`⌥⌘A` panel derecho) · iPad e iPhone (botón superior IA)

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/platform_01_mac.jpg' | relative_url }}" alt="macOS (⌥⌘A panel derecho) · iPad e iPhone (botón superior IA)" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **Respuestas en streaming en vivo y selector rápido de modelo**: Las respuestas fluyen carácter a carácter al instante y puedes alternar entre modelos en la nube o locales desde el menú superior del panel sin abrir Ajustes.
- **5 preajustes de rol experto**: Elige el rol adecuado para cada documento entre **Editor general, Redactor técnico, Editor de blog, Corrector/Traductor y Diseñador de cursos**.

</div>
</div>

<div class="ms-doc-article-wide" markdown="1">

- **3 alcances de contexto y adjunto de archivos `.md` de referencia**: Trabaja sobre el bloque seleccionado, el documento completo o una consulta libre, e incluso **adjunta otros archivos `.md` de tu espacio de trabajo como referencia** para dar un contexto exacto.
- **3 modos de aplicación segura**: **Insertar debajo del cursor, Añadir al final del documento o Reemplazo con Confirm Diff línea por línea**.

</div>
</article>

<article class="ms-doc-article" markdown="1">
### Windows (`Ctrl+Shift+A` cajón deslizable derecho) y Android (Más → Colaboración IA)

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/platform_02_windows.jpg' | relative_url }}" alt="Windows (Ctrl+Shift+A cajón deslizable derecho) y Android (Más → Colaboración IA)" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- Ejecuta preajustes (resumen, mejora de estilo, traducción, esquema de clase) o instrucciones libres tomando como base el documento actual e inserta el resultado tras revisarlo.

</div>
</div>
</article>
</section>

<section class="ms-doc-section" markdown="1">
## 2. Consultar con contexto de bloque seleccionado

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/ai/promo_ai_hero.jpg' | relative_url }}" alt="2. Consultar con contexto de bloque seleccionado" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

1. Haz clic en el icono de IA superior o pulsa **`⌥⌘A`** para abrir el **panel de Asistente IA**.
2. Selecciona en Vista previa o Código el párrafo, lista o bloque de código que quieras mejorar.
3. Mantén el alcance superior del panel en **`Bloque seleccionado`** para vincular automáticamente el conteo de caracteres y la vista previa del fragmento.
4. Pulsa uno de los chips de acción rápida o escribe tu propia instrucción en el cuadro inferior.

</div>

<article class="ms-doc-article" markdown="1">
### 5 acciones rápidas predefinidas

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/thumb_ai_chat_diff.jpg' | relative_url }}" alt="5 acciones rápidas predefinidas" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **Pulir redacción**: Corrige expresiones forzadas en un Markdown natural y fluido.
- **Resumir**: Condensa textos extensos en puntos clave claros con viñetas.
- **Traducir al inglés**: Traduce con estilo natural de documentación técnica profesional.

</div>
</div>

<div class="ms-doc-article-wide" markdown="1">

- **Convertir en tabla**: Transforma explicaciones o comparativas dispersas en una tabla Markdown (`|`) bien estructurada.
- **Texto → Diagrama Mermaid**: Convierte descripciones textuales en diagramas de flujo o secuencia Mermaid listos para renderizar sin conexión.

{% include manual_figure.html lang="es" key="integrated_studio" %}

</div>
</article>
</section>

<section class="ms-doc-section" markdown="1">
## 3. Comparación Confirm Diff línea por línea y aplicación segura

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/thumb_ai_chat_diff.jpg' | relative_url }}" alt="3. Comparación Confirm Diff línea por línea y aplicación segura" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

Recibe respuestas con 5 roles expertos y referencias multi-.md, y aplica únicamente los cambios que apruebes en la vista Confirm Diff línea por línea.

Ninguna respuesta generada por IA sobrescribe tu documento sin permiso explícito:

1. Revisa primero la respuesta completa en streaming dentro de la tarjeta de conversación.
2. Elige cómo aplicarla: **`Insertar debajo del cursor`**, **`Añadir al final`** o **`Reemplazo Confirm Diff`**.
3. En la **vista Confirm Diff**, compara lado a lado el texto eliminado (en rojo) y el texto nuevo (en verde) línea por línea antes de confirmar.
4. Incluso después de aplicar el cambio, puedes volver inmediatamente al estado previo con Deshacer (**`⌘Z` / `Ctrl+Z`**).

</div>
</section>

<section class="ms-doc-section" markdown="1">
## 4. Sinergia con Git integrado y agentes de IA externos

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/git/promo_git_hero.jpg' | relative_url }}" alt="4. Sinergia con Git integrado y agentes de IA externos" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

- **Git integrado — `Generar mensaje de commit con IA`**: En el panel Git (`⌃⌘3`), la IA analiza tu Diff y propone un mensaje de commit claro y descriptivo ([7.2 Commits y mensajes con IA]({{ '/es/start/git/02-commits-snapshots-branches.html' | relative_url }})).
- **Agentes externos de programación + `Recargar` (`⇧⌘R`)**: Mientras VS Code, Cursor o Claude Code editan tus archivos `.md` locales, mantén MarkSketch abierto como visor en vivo, pizarra de anotación y presentación, y pulsa `⇧⌘R` en cuanto se ilumine el aviso naranja de cambio externo.

---

[← Anterior: 8.1 Claves API de IA y seguridad]({{ '/es/start/ai/01-api-keys-security.html' | relative_url }}) | [Inicio del manual]({{ '/es/start/' | relative_url }}) | [Siguiente: 8.3 Generación dual Imagen/SVG y 6 estilos →]({{ '/es/start/ai/03-image-svg-styles.html' | relative_url }})

</div>
</section>
