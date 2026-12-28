---
layout: docs
title: "1. Sintaxis básica (Markdown estándar · CommonMark / GFM)"
section: "Guía de sintaxis"
version: MarkSketch v1.1.1
standard: "CommonMark / GFM (GitHub Flavored Markdown)"
---

# 1. Sintaxis básica (Markdown estándar · CommonMark / GFM)

La **sintaxis básica** es el estándar universal compatible con GitHub, Notion, blogs, wikis y prácticamente cualquier herramienta Markdown.
MarkSketch analiza y renderiza el Markdown estándar a toda velocidad mediante su propio motor nativo en cada plataforma (**motor MarkSketch en macOS/iPadOS · C# Core en Windows · Java Core en Android**).

---

## Estado de compatibilidad de la sintaxis básica en MarkSketch

### Compatibilidad completa (sintaxis esencial en todas las plataformas)

#### Encabezados, párrafos y énfasis
- **Encabezados ATX (`#` a `######`)**: Slugs únicos multilingües, esquema jerárquico en vivo y plegado de secciones en macOS.
- **Párrafos y saltos de línea**: Línea en blanco para separar párrafos, líneas consecutivas como `<br />`, y `Enter` en Vista previa para crear un párrafo nuevo.
- **Negrita (`**text**`, `__text__`)**: `⌘B` / `Ctrl+B` y barra de formato.
- **Cursiva (`*text*`, `_text_`)**: `⌘I` / `Ctrl+I` y barra de formato.
- **Tachado (`~~text~~`)**: `⇧⌘X` y barra de formato.
- **Código en línea (`` `code` ``)**: `⌘E` / `Ctrl+E` con escape automático de HTML.
- **Escape con barra invertida (`\*`, `\#`, `\|`)**: Compatible con los 17 símbolos `` \*_{}[]()#+-.!~$|= ``.

#### Listas, citas, código y líneas horizontales
- **Listas de tareas (GFM `- [ ]`, `- [x]`)**: Alternancia al hacer clic o tocar en Vista previa con sincronización bidireccional exacta por número de línea en el texto fuente.
- **Citas (`> ...`)**: Análisis recursivo de encabezados, listas, código y citas anidadas (`>>`), además de citas multicolores `[!color]` en 8 tonos (`v1.1.1`).
- **Bloques de código cercados (```` ```lang ```` / `~~~`)**: Insignia de lenguaje, resaltado de sintaxis y plegado en macOS.
- **Línea horizontal (`---`, `***`, `___`)**: Conversión instantánea a `<hr>` en Vista previa.

#### Enlaces, imágenes y tablas GFM
- **Enlaces en línea (`[texto](URL)`)**: `⌘K` / `Ctrl+K` con bloqueo automático de `javascript:` frente a XSS.
- **Imágenes básicas (`![descripción](ruta)`)**: URLs remotas, rutas relativas locales (`./img/`) y marcador clicable `![]()` en macOS.
- **Tablas (GFM Table)**: Alineación izquierda/centro/derecha (`:---` / `:---:` / `---:`), formato en línea dentro de celdas e inserción offline desde Excel/CSV (`v1.1.1`).

---

### Compatibilidad parcial o diferencias por plataforma
- **Listas ordenadas y sin ordenar (`-`, `*`, `+`, `1.`)**: Compatibilidad completa de primer nivel en todas las plataformas (la anidación multinivel por sangría se aplana).
- **HTML sin procesar (`<details>`, `<kbd>`, `<u>`, etc.)**: En **macOS · iPad/iPhone** se renderiza tras saneamiento de seguridad de `<script>` y atributos `on*=` *(en Windows y Android se escapa el HTML por seguridad)*.

---

### Elementos no admitidos intencionadamente (usa la alternativa estándar)
- **Encabezados Setext subrayados (`===` / `---`)**: Dado que `---` se interpreta como línea horizontal, se recomienda usar siempre encabezados `#`.
- **Bloques de código sangrados con 4 espacios**: Se recomienda usar bloques cercados (```` ``` ````) por su mayor claridad.
- **Enlaces por referencia o automáticos (`[inicio][1]`, `<https://...>`)**: Usa enlaces en línea `[texto](URL)`.
- **Notas al pie (`[^1]`)**: Evaluadas para futuras ampliaciones.

---

## Documentación detallada de sintaxis básica
1. [1.1 Encabezados, párrafos y énfasis de texto]({{ '/es/syntax/standard/01-headings-emphasis.html' | relative_url }})
2. [1.2 Listas, tareas, citas multicolores y líneas horizontales]({{ '/es/syntax/standard/02-lists-quotes.html' | relative_url }})
3. [1.3 Enlaces, imágenes, tablas GFM e importación Excel/CSV]({{ '/es/syntax/standard/03-links-images-tables.html' | relative_url }})
4. [1.4 Bloques de código y HTML sin procesar]({{ '/es/syntax/standard/04-code-html.html' | relative_url }})

---

[← Inicio de sintaxis]({{ '/es/syntax/' | relative_url }}) | [Siguiente: 1.1 Encabezados, párrafos y énfasis →]({{ '/es/syntax/standard/01-headings-emphasis.html' | relative_url }})
