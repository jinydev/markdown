---
layout: docs
title: "2.7 8 gráficos vectoriales offline y acordeón (:::collapse)"
---

# 2.7 8 gráficos vectoriales offline (`chart`/`graph`) y acordeón (`:::collapse`)

Disponible en `v1.1.1` para macOS, Windows, iOS y Android: 8 tipos de gráficos SVG 100 % sin conexión y bloques plegables Markdown2.

## 1. 8 gráficos vectoriales offline (` ```chart ` / ` ```graph `)
Incluye menú dedicado en la barra de herramientas y edición inline (Edit/Apply) desde la vista previa:
- **Barras (`bar`), Barras horizontales (`hbar`), Líneas (`line`), Área (`area`), Circular (`pie`), Donut (`donut`), Radar (`radar`) y Dispersión (`scatter`)**

````markdown
```chart
type: bar
title: Quarterly Performance
labels: Q1, Q2, Q3, Q4
series:
  - Actual: 68, 82, 91, 108
  - Target: 65, 78, 88, 100
```
````

## 2. Acordeón plegable (`:::collapse` / `:::details`)
Con despliegue interactivo en vista previa WYSIWYG, ida y vuelta sin pérdidas y exportación a `<details><summary>` compatible con GitHub.

```markdown
:::collapse Ver solución
Puedes incluir listas, tablas, código y fórmulas dentro.
:::

:::collapse{title="Abierto por defecto" open}
Añade `open` para mostrar la sección desplegada al abrir el documento.
:::
```
