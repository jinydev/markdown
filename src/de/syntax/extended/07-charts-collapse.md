---
layout: docs
title: "2.7 8 Offline-Vektordiagramme & Akkordeon (:::collapse)"
---

# 2.7 8 Offline-Vektordiagramme (`chart`/`graph`) & Klapp-Akkordeon (`:::collapse`)

Seit `v1.1.1` auf macOS, Windows, iOS und Android verfügbar: 8 rein offline gerenderte SVG-Diagrammtypen und verlustfreie Markdown2-Klappblöcke.

## 1. 8 Offline-Vektordiagramme (` ```chart ` / ` ```graph `)
Über das eigene Diagramm-Toolbar-Menü einfügbar und direkt in der Vorschau inline bearbeitbar (Edit/Apply):
- **Balken (`bar`), Horizontale Balken (`hbar`), Linie (`line`), Fläche (`area`), Kreis (`pie`), Ring (`donut`), Radar (`radar`), Streudiagramm (`scatter`)**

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

## 2. Klapp-Akkordeon (`:::collapse` / `:::details`)
Mit WYSIWYG-Umschaltung in der Vorschau, verlustfreiem Round-Trip und automatischem GitHub-Export als `<details><summary>`.

```markdown
:::collapse Lösung anzeigen
Inhalt mit Listen, Tabellen, Code oder Formeln.
:::

:::collapse{title="Standardmäßig geöffnet" open}
Mit `open` startet der Block ausgeklappt.
:::
```
