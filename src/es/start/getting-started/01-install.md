---
layout: docs
title: "1.1 Instalación y primeros pasos"
section: "Primeros pasos y configuración"
version: MarkSketch v1.1.1
---

# 1.1 Instalación y primeros pasos

MarkSketch ofrece dos métodos de instalación según tu entorno y preferencia de pago: **1. Tiendas oficiales de aplicaciones** y **2. Descarga directa con licencia perpetua (Standalone · compra única en Polar)**. **Ambos métodos incluyen el 100 % de las mismas funciones**; solo cambian el sistema de activación de licencia y el método de actualización.

<section class="ms-doc-section" markdown="1">
## Comparativa de los dos métodos de instalación y compra

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/download/download_hero_desktop.jpg' | relative_url }}" alt="Comparativa de los dos métodos de instalación y compra" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

| Criterio | Método 1 · Tiendas oficiales | Método 2 · Compra directa (Windows Standalone) |
| :--- | :--- | :--- |
| **Canal de distribución** | **Apple App Store · Microsoft Store · Google Play** | Descarga directa de `.dmg` para macOS y `.exe` para Windows desde el sitio oficial (`mark.jiny.app`) |
| **Diferencia de funciones** | **100 % idénticas** (edición · anotación con margen expandido · pizarra · presentación 16:9 · grabación MP4 · dictado · Git · IA) | **100 % idénticas** |
| **Pago y licencia** | Compras dentro de la app (**suscripción Basic/Pro/Premium** + opción Vitalicia) | **Sin suscripción · licencia perpetua de pago único ($79.99, Polar.sh MoR)** → activación por clave de serie *(incluye claves sin conexión `MSK1-...`)* |
| **Actualizaciones** | Actualización automática en segundo plano desde cada tienda oficial | El instalador detecta la instalación existente automáticamente (actualizar o desinstalar) |
| **Recomendado para** | Quienes prefieren actualizaciones automáticas y una cuenta unificada de tienda | Quienes desean compra única sin suscripción o PCs/instituciones Windows con acceso restringido a la tienda |

</div>

<article class="ms-doc-article" markdown="1">
### Método 1 · Tiendas oficiales (acceso directo a cada tienda tras aprobación)

<div class="ms-doc-article-wide" markdown="1">

{% include store_badges.html local_anchor=true %}

</div>
</article>

<article class="ms-doc-article" markdown="1">
### Método 2 · Descarga directa y licencia perpetua de pago único en Polar (Windows Standalone) {#install-direct}

<div class="ms-doc-article-wide" markdown="1">

{% include standalone_download.html %}

</div>
</article>

<article class="ms-doc-article" markdown="1">
### Guía de compra directa para Windows Standalone y activación por clave de Polar

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/pricing_polar_license.jpg' | relative_url }}" alt="Guía de compra directa para Windows Standalone y activación por clave de Polar" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

1. **Descargar el instalador y ejecutar el asistente**
   - Descarga el instalador correspondiente a la arquitectura de tu PC desde la sección superior:
     - PC Windows de 64 bits Intel / AMD: [`MarkSketch_Setup_1.1.1_x64.exe`]({{ site.data.stores.standalone.download_base }}{{ site.data.stores.standalone.win_x64_url }}) (`51.6 MB`)
     - PC Windows ARM64 (Surface Pro 11 · Snapdragon X · Parallels): [`MarkSketch_Setup_1.1.1_ARM64.exe`]({{ site.data.stores.standalone.download_base }}{{ site.data.stores.standalone.win_arm64_url }}) (`47.4 MB`)
   - El asistente de instalación está disponible en **8 idiomas**, instala la app en `JinyDev\MarkSketch` y registra automáticamente las asociaciones de archivos `.md`/`.markdown` junto con la entrada de desinstalación en el Panel de control. Si lo ejecutas de nuevo en un equipo ya instalado, te permitirá elegir entre **Actualizar/Reinstalar** o **Desinstalar**.
   - *(Aviso de Windows SmartScreen)* Si aparece el aviso de protección de Windows al ejecutar el `.exe` por primera vez, haz clic en **`Más información → Ejecutar de todas formas`**.

</div>
</div>

<div class="ms-doc-article-wide" markdown="1">

2. **Iniciar la prueba gratuita completa de 30 días**
   - Nada más instalar la aplicación, disfruta de todas las funciones Premium durante 30 días sin registrar ninguna tarjeta de pago.
3. **Adquirir la licencia perpetua de pago único en Polar.sh (MoR)**
   - Haz clic en el botón **`Comprar licencia vitalicia en Polar`** (o en **`Comprar en Polar`** dentro de la app) para ir a la página de pago de **Polar.sh**.
   - Polar actúa como **Merchant of Record (MoR)** oficial, gestionando pagos con tarjeta internacionales e impuestos (VAT/GST) con factura, y envía automáticamente tu **clave de serie personal por correo electrónico** al instante.
4. **Activar la clave en la app y transferirla a otro PC**
   - Haz clic en la insignia de prueba en la esquina superior derecha de MarkSketch (o ve a **`Ajustes → Introducir clave de serie / Comprar`**), pega la **clave recibida de Polar** y pulsa **`[Activar clave de serie]`** para desbloquear de forma permanente todas las funciones Premium.
   - *(Claves para beta testers, colaboradores o instituciones)* Las claves firmadas sin conexión (`MSK1-...`) emitidas por el desarrollador se validan al instante en el mismo campo sin necesidad de conexión a Internet.
   - Para migrar a un nuevo equipo, ve a **`Ajustes → Información / Liberar licencia → Liberar licencia en este PC`** (o utiliza el **portal de clientes de Polar**) para desactivar el equipo anterior y vuelve a introducir tu clave en el nuevo PC.
{: start="2"}

{% include manual_figure.html lang="es" key="workbench" %}

</div>
</article>
</section>

<section class="ms-doc-section" markdown="1">
## 1. Requisitos del sistema por plataforma

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/start-ecosystem.jpg' | relative_url }}" alt="1. Requisitos del sistema por plataforma" loading="lazy">
</figure>

<article class="ms-doc-article" markdown="1">
### macOS

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/platform_01_mac.jpg' | relative_url }}" alt="macOS" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **SO compatible**: macOS 14.0 (Sonoma) o posterior (Apple Silicon · Intel)
- **Características**: App 100 % nativa de macOS · control de versiones Git integrado · Vista rápida en Finder (Quick Look) · 8 idiomas
- **Distribución**: **Apple App Store** (suscripción unificada con iPad e iPhone) e instalador directo `.dmg`

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### Windows

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/platform_02_windows.jpg' | relative_url }}" alt="Windows" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **SO compatible**: Windows 10 (19041+) / Windows 11 (`x64` · `ARM64` nativo)
- **Tecnología nativa**: WinUI 3 + Windows App SDK 1.6 + Edge WebView2 integrado en el SO (interfaz Mica)
- **Distribución**: Paquete oficial MSIX en **Microsoft Store** + **instalador independiente Standalone `.exe` con compra única en Polar**

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### iPad · iPhone

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/platform_03_ios.jpg' | relative_url }}" alt="iPad · iPhone" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **SO compatible**: iPadOS 17.0 o posterior · iOS 17.0 o posterior (app Universal)
- **Características**: App nativa de iPadOS e iOS · rechazo de palma con Apple Pencil · Git integrado · 8 idiomas
- **Distribución**: **Apple App Store** (incluido en la misma suscripción que Mac)

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### Android

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/platform_04_android.jpg' | relative_url }}" alt="Android" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **SO compatible**: Android 8.0 (API 26) o posterior — teléfonos clásicos · plegables · tablets de 14"
- **Tecnología nativa**: Java 17 puro + AndroidX + Material 3 + WebView
- **Distribución**: **Google Play** (unificado para todos los factores de forma)

</div>
</div>

<div class="ms-doc-article-wide" markdown="1">

> **Prueba gratuita de 30 días con todas las funciones Premium**: Al instalar la aplicación desde cualquier tienda, dispones de 30 días de acceso completo sin introducir datos de pago. Una vez finalizada la prueba, la lectura de tus archivos `.md` locales (solo lectura) y las 4 exportaciones básicas (PDF · HTML · `.md` compatible con GitHub · `.md` combinado) siguen siendo gratuitas para siempre.

</div>
</article>
</section>

<section class="ms-doc-section" markdown="1">
## 2. Descarga e instalación detallada por plataforma

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/platform_02_windows.jpg' | relative_url }}" alt="2. Descarga e instalación detallada por plataforma" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

Instala con un clic desde las tiendas oficiales o mediante los instaladores directos (.exe en Windows y .dmg notarizado por Apple en macOS) con 30 días de prueba Premium completa.

</div>

<article class="ms-doc-article" markdown="1">
### Apple App Store — macOS · iPad · iPhone {#install-apple}

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/platform_01_mac.jpg' | relative_url }}" alt="Apple App Store — macOS · iPad · iPhone {#install-apple}" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

Disponible como una sola aplicación universal en **Mac App Store** e **iOS/iPadOS App Store**.

#### Instalación en macOS

1. Abre la app **App Store** en tu Mac y busca **`MarkSketch`**.
2. Haz clic en **`Obtener`** para descargarla con verificación de firma de Apple directamente en la carpeta `Aplicaciones`.

</div>
</div>

<div class="ms-doc-article-wide" markdown="1">

3. Tras el primer inicio, selecciona **`Añadir carpeta al espacio de trabajo` (`⇧⌘O`)** en el explorador izquierdo para vincular de inmediato tus carpetas locales de Markdown o de **iCloud Drive**.
4. *(Instalación con paquete directo)* Abre `MarkSketch-1.1.1-Standalone-arm64.dmg` (Apple Silicon) o `MarkSketch-1.1.1-Standalone-x86_64.dmg` (Intel), ambos notarizados oficialmente por Apple, y arrastra `MarkSketch.app` a la carpeta `Applications`.
{: start="3"}

#### Instalación en iPad · iPhone

1. Abre la **App Store** en tu iPad o iPhone, busca **`MarkSketch`** y toca **`Obtener`**.
2. Al abrir la app, tendrás listos tu biblioteca predeterminada y la guía de bienvenida, con tres espacios de almacenamiento a elegir: **1. Biblioteca interna de la app, 2. Carpetas locales externas del dispositivo y 3. iCloud Drive**.
3. Si ya cuentas con una suscripción anual unificada en Mac, toca **`Ajustes → Restaurar compras anteriores`** para activarla al instante en iPad e iPhone sin coste adicional.

</div>
</article>

<article class="ms-doc-article" markdown="1">
### Microsoft Store — Windows 10 / 11 (`x64` · `ARM64`) {#install-windows}

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/platform_02_windows.jpg' | relative_url }}" alt="Microsoft Store — Windows 10 / 11 (x64 · ARM64) {#install-windows}" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

La edición de Windows se distribuye como paquete oficial **MSIX** de Microsoft para una instalación, actualización y desinstalación limpias sin instalar runtimes manualmente.

1. Abre **Microsoft Store** desde el menú Inicio de Windows y busca **`MarkSketch`**.
2. Haz clic en **`Descargar / Instalar`** para instalar automáticamente el paquete nativo correspondiente a tu arquitectura (`x64` Intel/AMD o `ARM64` Snapdragon X).

</div>
</div>

<div class="ms-doc-article-wide" markdown="1">

3. Al completar la instalación, se configuran automáticamente las siguientes integraciones:
   - **Asociación en el Explorador de Windows**: Al hacer doble clic en archivos `.md`, `.markdown` o `.mkd`, se abren directamente en MarkSketch.
   - **Carpeta predeterminada y detección de OneDrive**: Se prepara automáticamente `Documentos\MarkSketch` y, si existe `%OneDrive%\MarkSketch`, se añade de forma automática a tu espacio de trabajo.
   - **Edge WebView2 nativo del sistema**: Aprovecha Edge WebView2 y el material Mica integrados en Windows 11 para ofrecer un rendimiento ligero y nítido.
{: start="3"}

</div>
</article>

<article class="ms-doc-article" markdown="1">
### Google Play — Teléfonos Android · Plegables · Tablets de 14" {#install-android}

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/platform_04_android.jpg' | relative_url }}" alt="Google Play — Teléfonos Android · Plegables · Tablets de 14&quot; {#install-android}" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

La edición de Android está desarrollada en **Java 17 puro y nativo** (sin Kotlin ni Flutter), lo que le permite ejecutarse con fluidez desde teléfonos veteranos (Android 8.0) hasta los últimos plegables y tablets de gran formato de 14 pulgadas.

1. Abre **Google Play Store** en tu teléfono o tablet y busca **`MarkSketch`**.

</div>
</div>

<div class="ms-doc-article-wide" markdown="1">

2. Toca **`Instalar`** y abre la app; la interfaz se adaptará automáticamente al tamaño de tu pantalla:
   - **Teléfono clásico**: Explorador de 1 columna optimizado para una mano + barra superior de iconos + gesto de deslizar a la izquierda para crear documento nuevo.
   - **Teléfono plegable**: Transición fluida sin pérdida de contexto entre pantalla externa (1 columna) y pantalla desplegada (explorador de 2 paneles + edición dividida).
   - **Tablet de 14" / Samsung DeX**: Explorador de 2 paneles de nivel escritorio + edición dividida + atajos de teclado externo.
3. Desde las acciones inferiores del explorador, conecta **carpetas locales del dispositivo** o carpetas/archivos de **Google Drive y OneDrive** mediante el selector oficial de Android (SAF) para gestionar tus `.md` y anotaciones `.mkink` en la nube.
{: start="2"}

</div>
</article>
</section>

<section class="ms-doc-section" markdown="1">
## 3. Interfaz de escritorio (6 áreas unificadas en macOS y Windows)

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/manual_01_start.jpg' | relative_url }}" alt="3. Interfaz de escritorio (6 áreas unificadas en macOS y Windows)" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

![Las 6 áreas principales de escritorio de MarkSketch]({{ '/assets/img/screenshots/es/main-preview.png' | relative_url }})

Las versiones de macOS y Windows comparten las mismas **6 áreas de trabajo** diseñadas para eliminar distracciones y centrarte en la escritura y la gestión local de Markdown.

</div>

<article class="ms-doc-article" markdown="1">
### 1. Barra de título superior

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/thumb_autosave_lock.jpg' | relative_url }}" alt="1. Barra de título superior" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- Renombrado en línea al hacer clic en el nombre del archivo, botón **`Guardar`** (`⌘S` / `Ctrl+S`), **`Recargar`** (`⇧⌘R` / `Ctrl+Shift+R`) al detectar cambios externos, búsqueda en el documento (`⌘F` / `Ctrl+F`), panel de IA (`⌥⌘A` / `Ctrl+Shift+A`) y Ajustes (`⌘,` / icono de engranaje).

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### 2. Barra de herramientas de formato

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/manual_02_editing.jpg' | relative_url }}" alt="2. Barra de herramientas de formato" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- Deshacer (`⌘Z` / `Ctrl+Z`) y rehacer, encabezados H1–H3, estilos de énfasis, listas, enlaces, imágenes, **columnas y bloques destacados de Markdown2**, tablas, código y fórmulas matemáticas.
- En el extremo derecho permite alternar al instante el zoom, la columna de números de línea y el modo de anotación (`⌥⌘D` / `Ctrl+D`).

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### 3. Mini carril lateral izquierdo

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/man_explorer_drag.jpg' | relative_url }}" alt="3. Mini carril lateral izquierdo" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- Acceso fijo a Espacio de trabajo (`⌃⌘1` / `Ctrl+Shift+1`), Esquema (`⌃⌘2` / `Ctrl+Shift+2`), Control de código fuente Git (`⌃⌘3` / `Ctrl+Shift+3`), bloqueo de edición, anotación y ajustes.

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### 4. Cajón deslizante superpuesto

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/feature_productivity_tools.jpg' | relative_url }}" alt="4. Cajón deslizante superpuesto" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- El explorador del espacio de trabajo, el esquema jerárquico (H1–H6) y el panel de Git se abren y cierran mediante una animación superpuesta suave para evitar saltos o parpadeos en el reflujo de la vista previa.

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### 5. Lienzo principal del documento

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/feature_preview_split.jpg' | relative_url }}" alt="5. Lienzo principal del documento" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- Alterna entre **Vista previa editable directamente (protegida por defecto contra ediciones accidentales)**, **Código fuente** y **Modo dividido 1:1** para redactar con máxima concentración.

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### 6. Barra de estado inferior

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/thumb_themes_four.jpg' | relative_url }}" alt="6. Barra de estado inferior" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- Incluye la píldora de **bloqueo de edición (`Solo lectura` ↔ `Editando`)**, recuento de palabras, caracteres, líneas y tiempo estimado de lectura, estado de autoguardado, selector de vista (`Vista previa / Código / Dividido`), modo enfoque/máquina de escribir y selector de 4 temas.

</div>
</div>
</article>
</section>

<section class="ms-doc-section" markdown="1">
## 4. Interfaz adaptable en tablets, plegables y teléfonos (iPad · iPhone · Android)

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/man_mobile_swipe.jpg' | relative_url }}" alt="4. Interfaz adaptable en tablets, plegables y teléfonos (iPad · iPhone · Android)" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

Interfaz 100 % nativa que se adapta automáticamente a iPad, iPhone, teléfonos Android, dispositivos plegables y tablets de 14 pulgadas.

![Edición dividida y anotación en tablet con MarkSketch]({{ '/assets/img/screenshots/android-tablet-split.png' | relative_url }})

</div>

<article class="ms-doc-article" markdown="1">
### iPad · Tablets Android de 14" (incluido DeX)

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/platform_03_ios.jpg' | relative_url }}" alt="iPad · Tablets Android de 14&quot; (incluido DeX)" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **Explorador**: Diseño de **2 paneles** con barra lateral izquierda y vista previa en vivo a la derecha.
- **Editor**: Muestra el nombre del archivo en la parte superior y ofrece **Vista previa / Código / División 1:1**, rechazo de palma con Apple Pencil y S-Pen, además de atajos con Magic Keyboard y teclados externos.

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### Teléfonos plegables (Galaxy Z Fold, etc.)

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/platform_04_android.jpg' | relative_url }}" alt="Teléfonos plegables (Galaxy Z Fold, etc.)" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **Continuidad de diseño**: Cambia al instante sin perder tu posición entre 1 columna en la pantalla de cubierta y **2 paneles + edición dividida** al desplegar el dispositivo.

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### iPhone · Teléfonos Android clásicos

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/man_mobile_swipe.jpg' | relative_url }}" alt="iPhone · Teléfonos Android clásicos" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **Optimizado para una mano**: Lista limpia en 1 columna, barra superior de iconos (Ajustes, nueva carpeta, `+`), **deslizar a la izquierda para nota rápida**, cajón deslizable izquierdo de esquema, bloqueo de edición por defecto con desbloqueo de un toque en la píldora inferior y escritura con 1 dedo / desplazamiento con 2 dedos.

</div>
</div>

<div class="ms-doc-article-wide" markdown="1">

[← Inicio del manual]({{ '/es/start/' | relative_url }}) | [Siguiente: 1.2 Menús y 6 áreas de trabajo →]({{ '/es/start/getting-started/02-layout.html' | relative_url }})

</div>
</article>
</section>
