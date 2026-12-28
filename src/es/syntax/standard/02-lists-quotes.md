---
layout: docs
title: "1.2 Listas, tareas, citas multicolores y líneas horizontales"
section: "Guía de sintaxis"
version: MarkSketch v1.1.1
---

# 1.2 Listas, tareas, citas multicolores y líneas horizontales

## 1. Listas sin ordenar (`-`, `*`, `+`) — Compatibilidad completa de primer nivel

Escribe `-`, `*` o `+` seguido de un espacio para enumerar elementos:

```markdown
- Manzana
- Plátano
- Cereza
```

- Manzana
- Plátano
- Cereza

---

## 2. Listas ordenadas (`1.`, `2.`, ...) — Compatibilidad completa de primer nivel

Usa un número seguido de punto (`.`) o paréntesis de cierre (`)`). Si cambias el número del primer elemento, la numeración continuará a partir de ese valor (`start`).

```markdown
1. Definición de requisitos
2. Diseño e implementación
3. Pruebas y despliegue
```

1. Definición de requisitos
2. Diseño e implementación
3. Pruebas y despliegue

> **Nota (compatibilidad parcial)**: El analizador actual renderiza listas de primer nivel; las sublistas sangradas de 2.º o 3.er nivel se aplanan al mismo nivel.

---

## 3. Listas de tareas (GFM Task List) — Clic bidireccional

Crea casillas de verificación con `- [ ]` (pendiente) o `- [x]` (completada).  
**Al hacer clic en una casilla en la Vista previa de MarkSketch, el texto fuente cambia automáticamente entre `[ ]` y `[x]` en la línea exacta.**

```markdown
- [x] Repasar sintaxis básica de Markdown
- [x] Verificar compatibilidad en MarkSketch
- [ ] Aprender la sintaxis extendida Markdown2
```

- [x] Repasar sintaxis básica de Markdown
- [x] Verificar compatibilidad en MarkSketch
- [ ] Aprender la sintaxis extendida Markdown2

---

## 4. Citas en bloque (Blockquotes) — Compatibilidad completa

Empieza la línea con `>` para crear una cita. Admite de forma recursiva encabezados, listas, bloques de código y **citas anidadas** con `>>`.

```markdown
> Una buena documentación debe ser tan legible como el propio código.
>
> > Las citas anidadas también se procesan recursivamente.
```

> Una buena documentación debe ser tan legible como el propio código.
>
> > Las citas anidadas también se procesan recursivamente.

> **Consejo**: Para cuadros destacados con icono y título consulta [2.3 Bloques destacados (`:::callout`)]({{ '/es/syntax/extended/03-callouts.html' | relative_url }}), y para combinar varios colores en líneas consecutivas usa las **citas multicolores `>` (`v1.1.1`)** que se muestran a continuación.

### 4.1 Citas multicolores `>` (8 tonos mezclables de forma continua · `v1.1.1`)

Añade una etiqueta `[!color]` justo después de `>` para mezclar **8 colores semánticos (`primary`, `secondary`, `info`, `success`, `warning`, `danger`, `tip`, `note`)** en líneas seguidas sin necesidad de líneas en blanco. Cada vez que aparece una etiqueta `[!color]` nueva, se separa automáticamente en su propio bloque de color.

```markdown
> Cita estándar normal.
> [!primary] Destaca el objetivo principal en azul (Primary).
> [!secondary] Añade una nota secundaria complementaria (Secondary).
> [!info] Información de referencia (Info).
> [!success] Todas las validaciones se completaron con éxito (Success).
> [!warning]
> Primer punto de advertencia
> Segundo punto de advertencia (admite varias líneas continuas)
> [!danger] Elemento crítico que requiere atención inmediata (Danger).
> [!tip] Consejo práctico de uso (Tip).
> [!note] Aclaración adicional (Note).
```

- **Selector de color en la barra de formato**: Haz clic en el botón de cita de la barra superior para insertar una cita estándar `>` o elegir cualquiera de los 8 puntos de color, o cambiar el color de la cita actual al instante.
- **Alias compatibles (sin distinguir mayúsculas/minúsculas)**: `[!warn]` → `warning`, `[!caution]` / `[!error]` → `danger`, `[!important]` → `note`.
- **Soporte unificado en todas las plataformas y modos**: Se renderiza automáticamente adaptándose al tema claro u oscuro en Vista previa, resaltado de Código, presentación 16:9, Quick Look y exportación HTML/PDF/PPTX/DOCX en macOS, Windows, iOS y Android.

---

## 5. Líneas horizontales (Horizontal Rules) — Compatibilidad completa

Escribe tres o más guiones (`-`), asteriscos (`*`) o guiones bajos (`_`) en una línea independiente para trazar un divisor horizontal (`<hr>`).

```markdown
---
***
___
```

- **Conversión instantánea en Vista previa**: Al escribir `---` en una línea vacía en Vista previa y pulsar `Enter`, se transforma de inmediato en una línea horizontal.

---

[← Anterior: 1.1 Encabezados, párrafos y énfasis]({{ '/es/syntax/standard/01-headings-emphasis.html' | relative_url }}) | [Resumen de sintaxis básica]({{ '/es/syntax/standard/' | relative_url }}) | [Siguiente: 1.3 Enlaces, imágenes y tablas →]({{ '/es/syntax/standard/03-links-images-tables.html' | relative_url }})
