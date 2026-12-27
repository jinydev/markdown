---
layout: docs
title: "2.7 8 graphiques vectoriels hors ligne & accordéon (:::collapse)"
---

# 2.7 8 graphiques vectoriels hors ligne (`chart`/`graph`) & accordéon (`:::collapse`)

Disponible en `v1.1.1` sur macOS, Windows, iOS et Android : 8 types de graphiques SVG 100 % hors ligne et blocs repliables Markdown2.

## 1. 8 graphiques vectoriels hors ligne (` ```chart ` / ` ```graph `)
Menu Graphiques dédié dans la barre d'outils et édition en ligne (Edit/Apply) directement dans l'aperçu :
- **Barres (`bar`), Barres horizontales (`hbar`), Courbes (`line`), Aires (`area`), Secteurs (`pie`), Anneau (`donut`), Radar (`radar`), Nuage de points (`scatter`)**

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

## 2. Accordéon repliable (`:::collapse` / `:::details`)
Bascule interactive en aperçu WYSIWYG, aller-retour sans perte et export GitHub automatique en `<details><summary>`.

```markdown
:::collapse Afficher la réponse
Contenu libre avec listes, tableaux, code et formules.
:::

:::collapse{title="Ouvert par défaut" open}
Ajoutez `open` pour afficher le bloc déplié à l'ouverture.
:::
```
