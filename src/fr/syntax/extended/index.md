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

<section class="ms-doc-section" markdown="1">
## 1. Les 7 familles d'extensions Markdown2

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/syntax_extended_banner.jpg' | relative_url }}" alt="1. Les 7 familles d'extensions Markdown2" loading="lazy">
</figure>

<article class="ms-doc-article" markdown="1">
### 1. Taille, alignement, ratio & légende d'images (`![desc](./img/a.png){w=60% center}`)

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/thumb_ai_image_svg.jpg' | relative_url }}" alt="1. Taille, alignement, ratio & légende d'images (![desc](./img/a.png){w=60% center})" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- Définissez largeur, centrage, ombre, coins arrondis et légende en une ligne ; exporté en `<p align="center"><img ...></p>` pour GitHub.
- Prend en charge deux images côte à côte (`{w=48%}`) ainsi que la syntaxe de taille Obsidian (`![desc|480x320](./a.png)`, moteur Apple).

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### 2. Mise en page multi-colonnes (`:::columns{ratio=4:6 divider}` + `|||`)

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/thumb_syntax_columns_layout.jpg' | relative_url }}" alt="2. Mise en page multi-colonnes (:::columns{ratio=4:6 divider} + |||)" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- Créez des grilles de 2 à 4 colonnes et des cartes comparatives ; converti automatiquement en `<table>` HTML standard à l'export GitHub.

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### 3. Encadrés Callout 5 types (`:::callout{tip title="Astuce"}`)

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/thumb_syntax_lists_quotes.jpg' | relative_url }}" alt="3. Encadrés Callout 5 types (:::callout{tip title=&quot;Astuce&quot;})" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- Encadrés `note`, `info`, `tip`, `warning` et `danger`, convertis en alertes officielles GitHub (`> [!TIP]`) *(pour les nouveaux documents `v1.1.1`, les citations `>` multicolores en 8 teintes sont également recommandées)*.

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### 4. Inclusion de sous-documents modulaires (`![Chapitre 1](./ch1.md)`)

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/strength_01_local_tabs.jpg' | relative_url }}" alt="4. Inclusion de sous-documents modulaires (![Chapitre 1](./ch1.md))" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- Découpez un long ouvrage en plusieurs fichiers `.md`, visualisez-les fusionnés en ligne dans le document maître et exportez un fichier unique avec `⇧⌘M`.

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### 5. Surlignage, formules LaTeX→MathML & YAML Frontmatter

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/thumb_syntax_math_code.jpg' | relative_url }}" alt="5. Surlignage, formules LaTeX→MathML & YAML Frontmatter" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- Surlignage jaune `==mot clé==`, formules 100 % hors ligne `$E=mc^2$` / `$$ ... $$` et carte de métadonnées YAML discrète `--- ... ---` en tête de document.

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### 6. Diagrammes Mermaid hors ligne (6 types) & Médias unifiés `![]()` (YouTube · MP4 · MP3)

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/feature_markdown2_mermaid.jpg' | relative_url }}" alt="6. Diagrammes Mermaid hors ligne (6 types) & Médias unifiés ![]() (YouTube · MP4 · MP3)" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- Rendu SVG vectoriel natif sans Internet pour `flowchart`, `sequenceDiagram`, `stateDiagram-v2`, `mindmap`, `pie` et `erDiagram`.
- Syntaxe `![]()` unifiée pour images, YouTube, vidéos locales/distantes (`.mp4`, `.webm`, `.mov`, `.m4v`, `.ogv`) et audio (`.mp3`, `.wav`, `.m4a`, `.ogg`, `.aac`, `.flac`, `.opus`) avec lecteur HTML5 natif et streaming local Byte-Range.

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### 7. Graphiques vectoriels hors ligne (8 types `chart`/`graph`) & Accordéons pliables (`:::collapse`)

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/strength_04_charts_media.jpg' | relative_url }}" alt="7. Graphiques vectoriels hors ligne (8 types chart/graph) & Accordéons pliables (:::collapse)" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- 8 types de graphiques vectoriels SVG 100 % hors ligne (`bar`, `hbar`, `line`, `area`, `pie`, `donut`, `radar`, `scatter`) avec menu Graphique dédié et édition en ligne (Edit/Apply) dans l'Aperçu.
- Accordéons `:::collapse Titre`, `:::collapse{title="Titre" open}` et `:::details` avec bascule au clic, aller-retour sans perte et export GitHub `<details><summary>`.

</div>
</div>
</article>
</section>

<section class="ms-doc-section" markdown="1">
## 2. Étendue de prise en charge par plateforme

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/start-ecosystem.jpg' | relative_url }}" alt="2. Étendue de prise en charge par plateforme" loading="lazy">
</figure>

<article class="ms-doc-article" markdown="1">
### macOS · iPad · iPhone (moteur partagé MarkSketch)

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/platform_01_mac.jpg' | relative_url }}" alt="macOS · iPad · iPhone (moteur partagé MarkSketch)" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **Ensemble complet Markdown2**, **inclusions de sous-documents (`![Titre](./sub.md)`)**, **lecture de taille Obsidian `|WxH`** et **export GitHub gratuit à vie**.
- Sur macOS bureau : **redimensionnement d'images par glisser-déposer en Aperçu, barre flottante multi-colonnes, extraction de bloc (`⌥⌘E`), découpage automatique et export `.md` fusionné (`⇧⌘M`)**.

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### Windows (`MarkSketch.Core` C#)

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/platform_02_windows.jpg' | relative_url }}" alt="Windows (MarkSketch.Core C#)" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **Cœur Markdown2** (`w=`, `center`, `shadow`, `rounded`, `caption=`, `:::columns`, `:::callout`, `==`, `$$`, Frontmatter, `chart`, `:::collapse`, médias `![]()`), rendu des **inclusions (`![Titre](./sub.md)`)** et **export GitHub gratuit à vie**.

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### Android (`com.markquill.app.core` Java pur)

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/platform_04_android.jpg' | relative_url }}" alt="Android (com.markquill.app.core Java pur)" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **Cœur Markdown2** (`w=`, `center`, `right`, `shadow`, `border`, `round/radius`, `caption=`, `:::columns`, `:::callout`, `==`, `$$`, Frontmatter, `chart`, `:::collapse`, médias `![]()`) et **export GitHub gratuit à vie**.
- *(Les inclusions `![Titre](./sub.md)` seront ajoutées dans une mise à jour ultérieure.)*

</div>
</div>
</article>
</section>

<section class="ms-doc-section" markdown="1">
## 3. Pages détaillées de la syntaxe étendue

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/manual_03_syntax.jpg' | relative_url }}" alt="3. Pages détaillées de la syntaxe étendue" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

1. [2.1 Taille, alignement, ratio & légende d'images (`{...}`)]({{ '/fr/syntax/extended/01-image-layout.html' | relative_url }})
2. [2.2 Mise en page multi-colonnes (`:::columns` + `|||`)]({{ '/fr/syntax/extended/02-columns.html' | relative_url }})
3. [2.3 Encadrés Callout (`:::callout`)]({{ '/fr/syntax/extended/03-callouts.html' | relative_url }})
4. [2.4 Documents modulaires & inclusion en ligne (`![Titre](./fichier.md)`)]({{ '/fr/syntax/extended/04-includes.html' | relative_url }})
5. [2.5 Surlignage, formules MathML, Frontmatter & compatibilité GitHub]({{ '/fr/syntax/extended/05-highlight-math-yaml.html' | relative_url }})
6. [2.6 Diagrammes Mermaid hors ligne (6 types) & Médias unifiés `![]()`]({{ '/fr/syntax/extended/06-mermaid-youtube.html' | relative_url }})
7. [2.7 Graphiques vectoriels hors ligne (8 types) & Accordéons (`:::collapse`)]({{ '/fr/syntax/extended/07-charts-collapse.html' | relative_url }})

---

[← Accueil de la syntaxe]({{ '/fr/syntax/index.html' | relative_url }}) | [Voir Markdown standard]({{ '/fr/syntax/standard/index.html' | relative_url }}) | [Suivant : 2.1 Taille & alignement d'images →]({{ '/fr/syntax/extended/01-image-layout.html' | relative_url }})

</div>
</section>
