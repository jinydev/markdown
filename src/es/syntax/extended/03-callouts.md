---
layout: docs
title: "2.3 Bloques destacados (:::callout)"
section: "Guía de sintaxis"
version: MarkSketch v1.1.1
---

# 2.3 Bloques destacados (`:::callout{...}`) *(Retrocompatibilidad · desde `v1.1.1` se recomienda `> [!color]`)*

> **Aviso de cambio en `v1.1.1`**: Debido a que `:::callout` no es sintaxis estándar de Markdown y solapa funciones con las citas, **se retiró de los menús de inserción de la barra de formato**. Para nuevos documentos te recomendamos usar las **[1.2 Citas multicolores `>` (`> [!primary]` a `> [!note]`)]({{ '/es/syntax/standard/02-lists-quotes.html' | relative_url }})**, compatibles con GitHub y Obsidian. Todos los documentos existentes con `:::callout` siguen renderizándose con total normalidad por retrocompatibilidad.

Es una extensión de MarkSketch para resaltar consejos de clase, notas clave, advertencias y alertas críticas en **cajas visuales con color e icono**.

---

## 1. Estructura básica, sintaxis abreviada y los 5 tipos admitidos

Además de la forma completa `:::callout{tipo title="Título"}`, también se admite la **sintaxis abreviada sin llaves (`:::tip Título`, `:::warning Atención`, `:::caution`, `:::info`, `:::note`)**.

```markdown
:::callout{tipo title="Título personalizado"}
Escribe aquí el contenido destacado (admite listas, código, enlaces y todo Markdown).
:::

<!-- Sintaxis abreviada (macOS) -->
:::tip Consejo rápido
Puedes escribir directamente `:::tip`, `:::warning`, `:::caution`, `:::info` o `:::note` sin llaves.
:::
```

### Los 5 tipos de callout admitidos
- **`note`** — Notas complementarias y contexto → Exportación GitHub `> [!NOTE]`
- **`info`** — Información clave y guía → Exportación GitHub `> [!NOTE]` *(macOS · iPad/iPhone · Windows)*
- **`tip`** — Consejos prácticos y atajos → Exportación GitHub `> [!TIP]`
- **`warning`** — Precauciones y errores frecuentes → Exportación GitHub `> [!WARNING]`
- **`danger`** — Alertas críticas de seguridad o pérdida de datos → Exportación GitHub `> [!CAUTION]` *(Android admite también los alias `important` y `caution`)*

- Si omites `title="..."`, se muestra automáticamente el título localizado predeterminado del tipo elegido.
- **Compatibilidad común en las 4 plataformas**: Los 4 tipos principales (`note`, `tip`, `warning`, `danger`) se renderizan igual en **macOS, Windows, iPad/iPhone y Android**, y la exportación compatible con GitHub convierte automáticamente todos ellos en alertas oficiales de GitHub en las 4 plataformas.

---

## 2. Ejemplos prácticos

```markdown
:::callout{tip title="Consejo práctico"}
Haz clic en los botones de formato superiores para insertar estructuras Markdown2 justo en la posición del cursor en Vista previa.
:::

:::callout{warning title="Precaución con editores externos"}
Si modificas el archivo desde VS Code u otro editor externo, pulsa **Recargar (`⇧⌘R`)** junto al nombre del archivo para incorporar la última versión.
:::

:::callout{danger title="Advertencia de seguridad"}
Nunca escribas claves API ni Personal Access Tokens (PAT) dentro de tus documentos Markdown; guárdalos siempre en el almacenamiento cifrado de **Ajustes (`⌘,`)**.
:::
```

**Renderizado en MarkSketch:**
<div class="p-3 rounded-3 my-3" style="background: #f0fdf4; border-left: 4px solid #16a34a;">
  <div class="fw-bold small mb-1" style="color: #15803d;">Consejo práctico</div>
  <div class="small text-dark">Haz clic en los botones de formato superiores para insertar estructuras Markdown2 justo en la posición del cursor en Vista previa.</div>
</div>

<div class="p-3 rounded-3 my-3" style="background: #fffbeb; border-left: 4px solid #d97706;">
  <div class="fw-bold small mb-1" style="color: #b45309;">Precaución con editores externos</div>
  <div class="small text-dark">Si modificas el archivo desde VS Code u otro editor externo, pulsa <strong>Recargar (<code>⇧⌘R</code>)</strong> junto al nombre del archivo para incorporar la última versión.</div>
</div>

<div class="p-3 rounded-3 my-3" style="background: #fef2f2; border-left: 4px solid #dc2626;">
  <div class="fw-bold small mb-1" style="color: #b91c1c;">Advertencia de seguridad</div>
  <div class="small text-dark">Nunca escribas claves API ni Personal Access Tokens (PAT) dentro de tus documentos Markdown; guárdalos siempre en el almacenamiento cifrado de <strong>Ajustes (<code>⌘,</code>)</strong>.</div>
</div>

---

## 3. Edición en Vista previa y exportación externa

- **Edición directa**: Haz clic dentro del bloque callout en Vista previa para modificar el texto directamente.
- **Conversión automática compatible con GitHub**: Al ejecutar **Archivo → Exportar → Markdown estándar compatible con GitHub (`.md`)**, se convierte automáticamente a la sintaxis oficial de alertas de GitHub (`> [!TIP]`, `> [!WARNING]`, `> [!CAUTION]`).
- **Citas ligeras multicolores `>` (`v1.1.1`)**: Si prefieres mezclar 8 colores (`primary`, `secondary`, `info`, `success`, `warning`, `danger`, `tip`, `note`) usando únicamente citas estándar `>`, consulta [1.2 Citas multicolores `>`]({{ '/es/syntax/standard/02-lists-quotes.html' | relative_url }}).

---

[← Anterior: 2.2 Diseño multicolumna]({{ '/es/syntax/extended/02-columns.html' | relative_url }}) | [Resumen de sintaxis extendida]({{ '/es/syntax/extended/' | relative_url }}) | [Siguiente: 2.4 División modular e inclusión en línea →]({{ '/es/syntax/extended/04-includes.html' | relative_url }})
