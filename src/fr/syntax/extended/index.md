---
layout: docs
title: "2. Syntaxe étendue (spécifique à MarkSketch · Markdown2)"
section: "Guide de syntaxe"
version: MarkSketch v1.1.1
compatibility: 100 % rétrocompatible CommonMark/GFM + conversion automatique GitHub
---

# 2. Syntaxe étendue (spécifique à MarkSketch · Markdown2)

La **syntaxe étendue (Markdown2)** complète le Markdown standard avec des blocs éditoriaux avancés conçus par MarkSketch pour structurer proprement supports de cours, documentations techniques et rapports.

> **Les 3 principes de conception de Markdown2**
> 1. **Rétrocompatibilité à 100 %** : toute votre syntaxe Markdown standard fonctionne sans changer un seul caractère.
> 2. **Attributs cohérents `{...}` & édition visuelle en Aperçu** : images, colonnes et encadrés partagent la même logique `{clé=valeur raccourci}`, éditable directement à la souris dans l'Aperçu macOS.
> 3. **Aucune captivité (No Vendor Lock-in)** : un clic sur **Exporter → Markdown compatible GitHub (`.md`)** convertit automatiquement vos documents en Markdown/HTML standard parfaitement lisible sur GitHub et Notion.

---

## 1. Les 7 familles d'extensions Markdown2

### 1. Taille, alignement, ratio & légende d'images (`![desc](./img/a.png){w=60% center}`)
- Définissez largeur, centrage, ombre, coins arrondis et légende en une ligne ; exporté en `<p align="center"><img ...></p>` pour GitHub.
- Prend en charge deux images côte à côte (`{w=48%}`) ainsi que la syntaxe de taille Obsidian (`![desc|480x320](./a.png)`, moteur Apple).

### 2. Mise en page multi-colonnes (`:::columns{ratio=4:6 divider}` + `|||`)
- Créez des grilles de 2 à 4 colonnes et des cartes comparatives ; converti automatiquement en `<table>` HTML standard à l'export GitHub.

### 3. Encadrés Callout 5 types (`:::callout{tip title="Astuce"}`)
- Encadrés `note`, `info`, `tip`, `warning` et `danger`, convertis en alertes officielles GitHub (`> [!TIP]`) *(pour les nouveaux documents `v1.1.1`, les citations `>` multicolores en 8 teintes sont également recommandées)*.

### 4. Inclusion de sous-documents modulaires (`![Chapitre 1](./ch1.md)`)
- Découpez un long ouvrage en plusieurs fichiers `.md`, visualisez-les fusionnés en ligne dans le document maître et exportez un fichier unique avec `⇧⌘M`.

### 5. Surlignage, formules LaTeX→MathML & YAML Frontmatter
- Surlignage jaune `==mot clé==`, formules 100 % hors ligne `$E=mc^2$` / `$$ ... $$` et carte de métadonnées YAML discrète `--- ... ---` en tête de document.

### 6. Diagrammes Mermaid hors ligne (6 types) & Médias unifiés `![]()` (YouTube · MP4 · MP3)
- Rendu SVG vectoriel natif sans Internet pour `flowchart`, `sequenceDiagram`, `stateDiagram-v2`, `mindmap`, `pie` et `erDiagram`.
- Syntaxe `![]()` unifiée pour images, YouTube, vidéos locales/distantes (`.mp4`, `.webm`, `.mov`, `.m4v`, `.ogv`) et audio (`.mp3`, `.wav`, `.m4a`, `.ogg`, `.aac`, `.flac`, `.opus`) avec lecteur HTML5 natif et streaming local Byte-Range.

### 7. Graphiques vectoriels hors ligne (8 types `chart`/`graph`) & Accordéons pliables (`:::collapse`)
- 8 types de graphiques vectoriels SVG 100 % hors ligne (`bar`, `hbar`, `line`, `area`, `pie`, `donut`, `radar`, `scatter`) avec menu Graphique dédié et édition en ligne (Edit/Apply) dans l'Aperçu.
- Accordéons `:::collapse Titre`, `:::collapse{title="Titre" open}` et `:::details` avec bascule au clic, aller-retour sans perte et export GitHub `<details><summary>`.

---

## 2. Étendue de prise en charge par plateforme

### macOS · iPad · iPhone (moteur partagé MarkSketch)
- **Ensemble complet Markdown2**, **inclusions de sous-documents (`![Titre](./sub.md)`)**, **lecture de taille Obsidian `|WxH`** et **export GitHub gratuit à vie**.
- Sur macOS bureau : **redimensionnement d'images par glisser-déposer en Aperçu, barre flottante multi-colonnes, extraction de bloc (`⌥⌘E`), découpage automatique et export `.md` fusionné (`⇧⌘M`)**.

### Windows (`MarkSketch.Core` C#)
- **Cœur Markdown2** (`w=`, `center`, `shadow`, `rounded`, `caption=`, `:::columns`, `:::callout`, `==`, `$$`, Frontmatter, `chart`, `:::collapse`, médias `![]()`), rendu des **inclusions (`![Titre](./sub.md)`)** et **export GitHub gratuit à vie**.

### Android (`com.markquill.app.core` Java pur)
- **Cœur Markdown2** (`w=`, `center`, `right`, `shadow`, `border`, `round/radius`, `caption=`, `:::columns`, `:::callout`, `==`, `$$`, Frontmatter, `chart`, `:::collapse`, médias `![]()`) et **export GitHub gratuit à vie**.
- *(Les inclusions `![Titre](./sub.md)` seront ajoutées dans une mise à jour ultérieure.)*

---

## 3. Pages détaillées de la syntaxe étendue
1. [2.1 Taille, alignement, ratio & légende d'images (`{...}`)]({{ '/fr/syntax/extended/01-image-layout.html' | relative_url }})
2. [2.2 Mise en page multi-colonnes (`:::columns` + `|||`)]({{ '/fr/syntax/extended/02-columns.html' | relative_url }})
3. [2.3 Encadrés Callout (`:::callout`)]({{ '/fr/syntax/extended/03-callouts.html' | relative_url }})
4. [2.4 Documents modulaires & inclusion en ligne (`![Titre](./fichier.md)`)]({{ '/fr/syntax/extended/04-includes.html' | relative_url }})
5. [2.5 Surlignage, formules MathML, Frontmatter & compatibilité GitHub]({{ '/fr/syntax/extended/05-highlight-math-yaml.html' | relative_url }})
6. [2.6 Diagrammes Mermaid hors ligne (6 types) & Médias unifiés `![]()`]({{ '/fr/syntax/extended/06-mermaid-youtube.html' | relative_url }})
7. [2.7 Graphiques vectoriels hors ligne (8 types) & Accordéons (`:::collapse`)]({{ '/fr/syntax/extended/07-charts-collapse.html' | relative_url }})

---

[← Accueil de la syntaxe]({{ '/fr/syntax/index.html' | relative_url }}) | [Voir Markdown standard]({{ '/fr/syntax/standard/index.html' | relative_url }}) | [Suivant : 2.1 Taille & alignement d'images →]({{ '/fr/syntax/extended/01-image-layout.html' | relative_url }})
