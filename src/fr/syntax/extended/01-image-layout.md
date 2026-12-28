---
layout: docs
title: "2.1 Taille, alignement, ratio & légende d'images (Markdown2)"
section: "Guide de syntaxe"
version: MarkSketch v1.1.1
---

# 2.1 Taille, alignement, ratio & légende d'images (`![alt](url){...}`)

La syntaxe Markdown standard `![alt](url)` ne permet de régler ni la largeur, ni l'alignement, ni la légende d'une image. MarkSketch ajoute un **bloc d'attributs `{...}`** concis juste après l'image, ainsi que le **redimensionnement par glisser-déposer et la barre flottante en mode Aperçu**.

---

> **Attributs essentiels communs aux 4 plateformes** : `w=<N%|Npx>`, `center`, `right`, `shadow`, `caption="..."` fonctionnent de façon identique sur **macOS, Windows, iPad/iPhone et Android**. Les attributs `ratio=`, `fit=`, `float=`, la notation Obsidian `|WxH` et le redimensionnement à la souris de la section 3 sont des extensions **macOS (moteur MarkSketch)**. *(Coins arrondis : `round`/`radius=` sur macOS/iPadOS/Android, `rounded` sur Windows.)*

<section class="ms-doc-section" markdown="1">
## 1. Liste complète des attributs pris en charge

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/thumb_ai_image_svg.jpg' | relative_url }}" alt="1. Liste complète des attributs pris en charge" loading="lazy">
</figure>

<article class="ms-doc-article" markdown="1">
### Taille et alignement (commun aux 4 plateformes)

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/thumb_syntax_columns_layout.jpg' | relative_url }}" alt="Taille et alignement (commun aux 4 plateformes)" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **`width=<valeur>` / `w=<valeur>`** : définit la largeur (`w=60%`, `w=480`, `w=480px`). Si la hauteur est omise, les proportions d'origine sont conservées automatiquement.
- **`align=<direction>` / `left`, `center`, `right`** : alignement horizontal de l'image bloc (`left` par défaut).
- **`caption="..."`** : affiche une légende sémantique `<figcaption>` sous l'image (ex. `caption="Figure 1. Architecture"`).

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### Habillage visuel

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/thumb_ai_image_svg.jpg' | relative_url }}" alt="Habillage visuel" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **`shadow`** : applique une ombre portée subtile (toutes plateformes).
- **`border`** : ajoute une bordure fine de 1 px très pratique pour détacher les captures à fond blanc (macOS · iPad/iPhone · Android).
- **`radius=<px>` / `round` / `rounded`** : arrondit les angles (macOS · iPadOS · Android : `round`/`radius=`, Windows : `rounded`).

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### Proportions et placement avancés (macOS · iPad/iPhone)

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/platform_01_mac.jpg' | relative_url }}" alt="Proportions et placement avancés (macOS · iPad/iPhone)" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **`height=<valeur>` / `h=<valeur>`** : fixe la hauteur (`h=300`, `h=300px`, `h=50vh`).
- **`ratio=<ratio>` / `aspect=<ratio>`** : impose un ratio CSS `aspect-ratio` (`16:9`, `4:3`, `1:1`, `3:2`, `21:9`, `auto`, `free`).
- **`fit=<mode>`** : mode de remplissage avec un ratio fixe (`contain` par défaut, `cover`, `fill`).
- **`float=<direction>`** : habillage du texte autour de l'image (`float=left`, `float=right`).

</div>
</div>
</article>
</section>

<section class="ms-doc-section" markdown="1">
## 2. Exemples pratiques

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/thumb_syntax_columns_layout.jpg' | relative_url }}" alt="2. Exemples pratiques" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

```markdown
<!-- 1. Largeur 60 % + centré + ombre -->
![Architecture](./img/arch.png){w=60% center shadow}

<!-- 2. Recadrage 16:9 + coins arrondis + bordure + légende -->
![Couverture de cours](./img/cover.jpg){w=80% center ratio=16:9 fit=cover border radius=12 caption="Figure 1. Interface MarkSketch"}

<!-- 3. Deux images côte à côte sur la même ligne (idéal pour avant/après) -->
![Avant](./img/before.png){w=48% border} ![Après](./img/after.png){w=48% border}

<!-- 4. Petite icône intégrée dans une phrase -->
Cliquez sur le bouton Enregistrer ![icône](./img/save.png){h=18}.

<!-- 5. Notation de taille Obsidian (compatibilité en lecture) -->
![Capture d'écran|480x320](./img/shot.png)
```

</div>
</section>

<section class="ms-doc-section" markdown="1">
## 3. Édition visuelle directe à la souris en Aperçu (WYSIWYG macOS)

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/strength_02_live_preview.jpg' | relative_url }}" alt="3. Édition visuelle directe à la souris en Aperçu (WYSIWYG macOS)" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

Nul besoin de retenir les attributs : **toute image collée, insérée ou glissée-déposée est automatiquement structurée en bloc `figure`** pour être ajustée d'un simple clic.

- **Poignée de redimensionnement en bas à droite** : faites glisser à la souris pour ajuster la largeur en direct (maintenez `Shift` pour un ratio libre).
- **Mini-barre flottante adaptative** : se positionne automatiquement à 10 px au-dessus de l'image sans jamais être coupée par la barre latérale gauche (`--mq-left-inset`) ni par la barre de défilement droite :
  - **Alignement** : `[Gauche]` `[Centré]` `[Droite]`
  - **Largeurs rapides** : `[25%]` `[50%]` `[75%]` `[100%]` `[Origine]`
  - **Ratio & remplissage** : `[Origine]` `[16:9]` `[4:3]` `[1:1]` + `[Ajuster / Remplir]`
  - **Style** : `[Bordure]` `[Ombre]` `[Arrondi]` `[Légende]`
- **Nettoyage automatique** : lorsque tous les attributs reviennent aux valeurs par défaut, le bloc `{...}` est retiré automatiquement pour revenir à un Markdown standard épuré.
- **Annuler / Rétablir intégré** : chaque redimensionnement ou changement de style est annulable instantanément avec `⌘Z` / `⇧⌘Z`.

</div>
</section>

<section class="ms-doc-section" markdown="1">
## 4. Prévention des collisions & règles de sécurité

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/thumb_autosave_lock.jpg' | relative_url }}" alt="4. Prévention des collisions & règles de sécurité" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

- **Aucun conflit avec les accolades ordinaires** : une phrase telle que `![Image](./a.png) {ceci est un commentaire ordinaire}` ne contenant pas de clé d'attribut valide est conservée telle quelle sans être interprétée à tort.
- **Protection contre l'injection CSS** : chaque longueur, ratio et alignement est validé par une liste blanche stricte d'expressions régulières et d'énumérations.
- **Export compatible GitHub** : **Fichier → Exporter → Markdown compatible GitHub (`.md`)** convertit automatiquement les images étendues en HTML standard `<p align="center"><img ...></p>`.

---

[← Vue d'ensemble Markdown2]({{ '/fr/syntax/extended/index.html' | relative_url }}) | [Accueil de la syntaxe]({{ '/fr/syntax/index.html' | relative_url }}) | [Suivant : 2.2 Mise en page multi-colonnes (`:::columns`) →]({{ '/fr/syntax/extended/02-columns.html' | relative_url }})

</div>
</section>
