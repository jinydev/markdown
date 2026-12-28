---
layout: docs
title: "2.3 Estrategias de sincronización en la nube (iCloud · OneDrive · Google Drive)"
section: "Manual de Usuario"
version: MarkSketch v1.1.1
---

# 2.3 Estrategias de sincronización en la nube (iCloud · OneDrive · Google Drive)

MarkSketch no encierra tus archivos en un servidor propietario: adopta un enfoque **Local-First** en el que simplemente conectas como espacio de trabajo **las carpetas de tu unidad en la nube habitual**.
Gracias a ello, **el coste adicional mensual de sincronización es de $0**, y tus archivos originales `.md`, anotaciones `.mkink` y carpetas de imágenes `./img/` se sincronizan íntegramente entre las 5 plataformas.

---

{% include manual_figure.html lang="es" key="workbench" %}

## 1. Nube recomendada según tu combinación de dispositivos

{% include manual_visual.html img="/assets/img/features/man_cloud_sync.jpg" caption="Usa iCloud Drive en el ecosistema Apple, OneDrive en entornos mixtos con Windows y Google Drive o Git integrado en flujos Android o de equipo para sincronizar sin conflictos." %}

### 1. Ecosistema Apple (Mac · iPad · iPhone) → **iCloud Drive**
- **Mac**: Pulsa `⇧⌘O` para registrar `iCloud Drive/MarkSketch` (o cualquier carpeta de iCloud) como espacio de trabajo.
- **iPad · iPhone**: En el explorador, toca `+` → **`Conectar carpeta de iCloud Drive`** y selecciona la misma carpeta.
- **Flujo de trabajo real**: Redacta tus apuntes de clase cómodamente con teclado en el Mac; al llegar al aula, abre tu iPad y encontrarás el documento recién guardado listo para anotar con Apple Pencil (`.mkink`) y presentar diapositivas 16:9.

### 2. Entorno mixto Windows PC + Mac + Android → **Microsoft OneDrive**
- **Windows**: Al instalar MarkSketch, detecta automáticamente `%OneDrive%\MarkSketch` para vincularlo con un clic.
- **macOS**: Añade tu carpeta local sincronizada de OneDrive mediante `⇧⌘O`.
- **Android**: Desde `+` → **Conectar carpeta en la nube**, vincúlala a través de OneDrive para abrir y editar al vuelo.

### 3. Teléfonos, plegables y tablets de 14" Android → **Google Drive**
- **Android**: Registra tu carpeta de Google Drive mediante el selector del sistema (SAF) para continuar tus documentos en teléfono clásico, Galaxy Fold o tablet de 14 pulgadas.
- **Integración en escritorio**: Instala la app de escritorio de Google Drive en Mac o Windows y añade la carpeta local reflejada como espacio de trabajo para una sincronización completa.

### 4. Desarrolladores y documentación técnica en equipo → **Git integrado + GitHub / GitLab**
- Si quieres evitar conflictos de archivos en la nube y conservar historial de commits y ramas con total precisión, gestiona tu espacio de trabajo como repositorio Git.
- Consulta todos los detalles en la [guía de control de código fuente Git integrado]({{ '/es/git/' | relative_url }}).

---

## 2. Tres consejos profesionales para evitar conflictos entre dispositivos

### 1. Pulsa `Recargar` (`⇧⌘R`) en cuanto aparezca el aviso de cambio externo
- Si tomas notas y guardas en tu iPad y luego regresas al Mac, el botón superior **`Recargar`** en macOS encenderá automáticamente un punto naranja de aviso.
- Pulsa `⇧⌘R` antes de empezar a editar para cargar la versión más reciente del `.md` y de la tinta `.mkink`, evitando conflictos de guardado.

### 2. Mantén siempre rutas relativas para imágenes (`./img/`)
- Al pegar imágenes, MarkSketch las guarda por defecto en la ruta relativa `./img/` junto al documento.
- Como no utiliza rutas absolutas (`/Users/nombre/...`), una imagen insertada en Mac se muestra al 100 % sin enlaces rotos en iPad, Windows y Android.

### 3. Guarda siempre cada documento junto a su archivo `.mkink` en la misma carpeta
- `clase.md` y `clase.mkink` funcionan en pareja dentro de la misma carpeta.
- Al renombrar o mover documentos desde el explorador interno de MarkSketch, el archivo `.mkink` se actualiza automáticamente, por lo que recomendamos organizar los archivos desde dentro de la propia app.

---

[← Anterior: 2.2 Multipestaña, recientes y apertura rápida]({{ '/es/start/workspace/02-multitab-quickopen.html' | relative_url }}) | [Inicio del manual]({{ '/es/start/' | relative_url }}) | [Siguiente: 2.4 Deslizar en móvil y mover archivos →]({{ '/es/start/workspace/04-mobile-swipe-move.html' | relative_url }})
