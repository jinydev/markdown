---
layout: docs
title: "2.7 Graphiques vectoriels hors ligne (8 types) & Accordéons (:::collapse)"
section: "Guide de syntaxe"
version: MarkSketch v1.1.1
---

# 2.7 Graphiques vectoriels hors ligne (`chart`/`graph`) & Accordéons pliables (`:::collapse`)

Depuis `v1.1.1`, **les 4 plateformes (macOS · Windows · iOS · Android)** intègrent nativement **8 types de graphiques de données rendus en SVG vectoriel 100 % hors ligne** sans aucun CDN JavaScript, ainsi que les **blocs accordéons pliables Markdown2 (`:::collapse`)** pour organiser corrigés, détails techniques, extraits de code et FAQ.

<section class="ms-doc-section" markdown="1">
## 1. Graphiques vectoriels hors ligne — 8 types (```` ```chart ```` / ```` ```graph ````)

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/strength_04_charts_media.jpg' | relative_url }}" alt="1. Graphiques vectoriels hors ligne — 8 types ( chart / graph )" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

Saisissez vos données en format clé-valeur concis dans un bloc ```` ```chart ```` ou ```` ```graph ```` : le moteur natif de MarkSketch les transforme aussitôt en **graphique SVG vectoriel 100 % hors ligne**.

- **Menu Graphique dédié dans la barre d'outils** : insérez en un clic l'un des 8 modèles prêts à l'emploi depuis le menu déroulant **Graphique**.
- **Édition en ligne dans l'Aperçu (Edit / Apply)** : cliquez sur **Modifier (Edit)** en haut à droite d'un graphique rendu pour ajuster les chiffres sans passer en mode Code, puis validez avec **Appliquer (Apply)**.
- **Harmonisation des thèmes & exports** : les couleurs s'adaptent aux 4 thèmes clair/sombre et vos graphiques sont préservés en **HTML autonome, PDF document, Présentation 16:9, PowerPoint (`.pptx`) et Microsoft Word (`.docx` converti en tableau de données natif)**.

</div>

<article class="ms-doc-article" markdown="1">
### Les 8 types de graphiques pris en charge

<div class="ms-doc-article-wide" markdown="1">

#### 1. Histogramme vertical (`type: bar`) — comparaison simple ou multi-séries

````markdown
```chart
type: bar
title: Quarterly Performance
xLabel: Quarter
yLabel: Score
labels: Q1, Q2, Q3, Q4
series:
  - Actual: 68, 82, 91, 108
  - Target: 65, 78, 88, 100
```
````

#### 2. Barres horizontales (`type: hbar`) — classements et benchmarks

````markdown
```chart
type: hbar
title: Model Benchmark Comparison
xLabel: Accuracy (%)
data:
  Model A: 94.2
  Model B: 89.6
  Model C: 84.1
  Baseline: 76.5
```
````

#### 3. Graphique en courbes (`type: line`) — évolution temporelle

````markdown
```chart
type: line
title: Monthly Active Users
xLabel: Month
yLabel: Users (K)
labels: Jan, Feb, Mar, Apr, May, Jun
series:
  - macOS: 12, 18, 25, 34, 46, 58
  - Windows: 9, 14, 21, 29, 38, 49
```
````

#### 4. Graphique en aires (`type: area`) — tendances cumulées et volumes

````markdown
```chart
type: area
title: Cumulative Documents Created
xLabel: Week
yLabel: Documents
labels: W1, W2, W3, W4, W5, W6
series:
  - Notes: 15, 32, 54, 80, 112, 148
  - Slides: 5, 14, 26, 40, 58, 79
```
````

#### 5. Diagramme circulaire (`type: pie`) — proportions (%) avec légende

````markdown
```chart
type: pie
title: Platform Share
data:
  macOS: 42
  Windows: 28
  iPadOS: 18
  Android: 12
```
````

#### 6. Diagramme en anneau (`type: donut`) — total au centre et légende

````markdown
```chart
type: donut
title: Research Time Breakdown
data:
  Writing: 40
  Experiments: 30
  Reading: 20
  Presentation: 10
```
````

#### 7. Diagramme radar (`type: radar`) — comparaison multicritères multi-séries

````markdown
```chart
type: radar
title: System Evaluation
labels: Speed, Accuracy, Usability, Offline, Security
series:
  - v1.1: 92, 95, 90, 100, 96
  - v1.0: 78, 84, 80, 90, 85
```
````

#### 8. Nuage de points (`type: scatter`) — analyse de distribution `(x, y)`

````markdown
```chart
type: scatter
title: Latency vs Quality
xLabel: Latency (ms)
yLabel: MOS Score
series:
  - Fast Model: (18, 4.1), (25, 4.3), (34, 4.5), (42, 4.6)
  - Large Model: (55, 4.7), (70, 4.8), (85, 4.85)
```
````

</div>
</article>
</section>

<section class="ms-doc-section" markdown="1">
## 2. Accordéons pliables Markdown2 (`:::collapse` / `:::details`)

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/syntax_extended_banner.jpg' | relative_url }}" alt="2. Accordéons pliables Markdown2 (:::collapse / :::details)" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

Masquez proprement corrigés d'exercices, explications détaillées, journaux techniques ou FAQ dans des sections dépliables au clic.

</div>

<article class="ms-doc-article" markdown="1">
### Trois syntaxes équivalentes

<div class="ms-doc-article-wide" markdown="1">

```markdown
<!-- 1. Syntaxe abrégée concise (repliée par défaut) -->
:::collapse Voir le corrigé de l'exercice
La réponse est **42**. Vous pouvez placer listes, tableaux, formules et blocs de code à l'intérieur.
:::

<!-- 2. Syntaxe à attributs (attribut open pour démarrer déplié) -->
:::collapse{title="Détails de l'architecture" open}
- L'attribut `open` affiche la section déjà dépliée à l'ouverture du document.
- Cliquez sur l'en-tête en mode Aperçu pour la replier ou la déplier à volonté.
:::

<!-- 3. Alias :::details -->
:::details Références et sources
Pour les utilisateurs habitués à la balise `<details>`, l'alias `:::details` est également pris en charge.
:::
```

</div>
</article>

<article class="ms-doc-article" markdown="1">
### Édition directe WYSIWYG, aller-retour sans perte & exports compatibles

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/git/promo_git_github_sync.jpg' | relative_url }}" alt="Édition directe WYSIWYG, aller-retour sans perte & exports compatibles" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **Bascule au clic & édition directe en Aperçu** : cliquez sur l'en-tête pour ouvrir/fermer l'accordéon ; une fois l'édition déverrouillée, modifiez directement le titre et le contenu en WYSIWYG.
- **Aller-retour sans perte (Lossless Round-Trip)** : l'enregistrement depuis l'Aperçu préserve intacte votre syntaxe source `:::collapse`, `:::collapse{title="..." open}` ou `:::details` ainsi que l'état `open`.

</div>
</div>

<div class="ms-doc-article-wide" markdown="1">

- **Conversion automatique GitHub** : **Fichier → Exporter → Markdown compatible GitHub (`.md`)** convertit automatiquement chaque bloc en HTML standard `<details><summary>Titre</summary> ... </details>`, prêt pour GitHub et Notion.
- **Préservé en PowerPoint (`.pptx`), Word (`.docx`), PDF et HTML** : le titre et le contenu structuré de chaque bloc accordéon restent parfaitement lisibles dans tous les formats d'export.

[← Précédent : 2.6 Diagrammes Mermaid & Médias unifiés]({{ '/fr/syntax/extended/06-mermaid-youtube.html' | relative_url }}) | [Vue d'ensemble Markdown2]({{ '/fr/syntax/extended/index.html' | relative_url }}) | [Suivant : Annotation vectorielle (.mkink) →]({{ '/fr/annotation/index.html' | relative_url }})

</div>
</article>
</section>
