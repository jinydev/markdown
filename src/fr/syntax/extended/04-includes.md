---
layout: docs
title: "2.4 Documents modulaires & Inclusion en ligne (![Titre](./fichier.md))"
section: "Guide de syntaxe"
version: MarkSketch v1.1.1
---

# 2.4 Documents modulaires & Inclusion en ligne (`![Titre](./fichier.md)`)

Cette syntaxe étendue spécifique à MarkSketch vous permet de découper un long support de cours, une documentation technique ou un manuscrit de livre en plusieurs fichiers `.md`, tout en **les visualisant et en les exportant comme un seul document continu depuis un document maître**.

> **Prise en charge par plateforme** :
> - **macOS** : prise en charge complète (rendu en ligne · extraction de bloc `⌥⌘E` · découpage automatique par `##` · barre de contrôle en ligne · export `.md` fusionné `⇧⌘M`)
> - **iPad · iPhone** : rendu des inclusions en ligne, plan unifié et protection contre les références circulaires via le moteur partagé MarkSketch
> - **Windows** : rendu des inclusions `![Titre](./sub.md)` et fusion automatique lors des exports HTML, `.docx` et GitHub
> - **Android** : prévu dans une mise à jour ultérieure

<section class="ms-doc-section" markdown="1">
## 1. Syntaxe de base

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/strength_01_local_tabs.jpg' | relative_url }}" alt="1. Syntaxe de base" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

Sur une ligne seule, utilisez la même forme qu'une image (`![...]`) en pointant vers un fichier `.md`, `.markdown` ou `.mkd` : MarkSketch **incorpore et rend automatiquement le contenu de ce fichier en ligne** à cet endroit.

```markdown
# Cours complet MarkSketch

![Chapitre 1. Démarrage](./chapters/01_intro.md)

![Chapitre 2. Syntaxe essentielle](./chapters/02_syntax.md)

![Chapitre 3. Projet pratique](./chapters/03_project.md)
```

- Aucun conflit avec les images ordinaires (`![Figure](./img/a.png)`) : l'inclusion de document ne s'active que lorsque l'extension cible est `.md`, `.markdown` ou `.mkd`.

</div>
</section>

<section class="ms-doc-section" markdown="1">
## 2. Flux de travail pour découper et fusionner vos documents

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/man_explorer_drag.jpg' | relative_url }}" alt="2. Flux de travail pour découper et fusionner vos documents" loading="lazy">
</figure>

<article class="ms-doc-article" markdown="1">
### 1. Extraire un bloc sélectionné vers un fichier séparé (`⌥⌘E`)

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/thumb_rich_copy_paste.jpg' | relative_url }}" alt="1. Extraire un bloc sélectionné vers un fichier séparé (⌥⌘E)" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

1. Sélectionnez les lignes ou le bloc à isoler en mode Code ou Aperçu.
2. Faites un **clic droit → `Extraire la sélection vers un fichier Markdown lié...`** (ou appuyez sur **`⌥⌘E`**).
3. Un nouveau fichier `.md` est créé à l'emplacement choisi et remplacé sur place par une seule ligne de référence `![Titre](./nouveau-fichier.md)`.

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### 2. Insérer un sous-document existant en ligne

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/man_explorer_drag.jpg' | relative_url }}" alt="2. Insérer un sous-document existant en ligne" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- Choisissez un fichier `.md` existant depuis le **menu Division / Fusion de documents** de la barre d'outils, ou
- Faites un **clic droit sur un fichier `.md` dans l'explorateur de gauche → `Inclure par lien dans le document actif`** pour insérer immédiatement sa référence relative.

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### 3. Découpage automatique par titres (`##`)

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/thumb_syntax_headings_format.jpg' | relative_url }}" alt="3. Découpage automatique par titres (##)" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- Choisissez **Format → Division et fusion de documents → Découper automatiquement en fichiers par titres (`##`)...** : MarkSketch crée un fichier par section `##` (`01_titre.md`, `02_titre.md`, ...) et génère automatiquement la liste d'inclusions dans le document maître.

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### 4. Contrôles de carte en ligne dans l'Aperçu

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/strength_02_live_preview.jpg' | relative_url }}" alt="4. Contrôles de carte en ligne dans l'Aperçu" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

Une barre de contrôle discrète apparaît en haut de chaque sous-document déplié en Aperçu :

- **`Replier / Déplier`** : masque temporairement un long sous-document.
- **`Ouvrir`** : bascule directement dans le sous-fichier `.md` pour l'éditer.
- **`Fusionner dans le texte`** : remplace uniquement cette référence par son contenu réel dans le document maître.
- **`Créer le fichier`** : si le chemin saisi n'existe pas encore sur le disque, crée le nouveau `.md` en un clic.

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### 5. Fusion complète et export en fichier unique

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/thumb_pptx_docx_export.jpg' | relative_url }}" alt="5. Fusion complète et export en fichier unique" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- Pour fusionner définitivement le document source : **Format → Division et fusion de documents → Fusionner tous les sous-documents dans le corps**.
- Pour conserver vos fichiers séparés et générer un seul `.md` assemblé : **Fichier → Exporter → Markdown fusionné unique (`⇧⌘M`)** *(voir [5.1 7 formats d'export]({{ '/fr/start/export/01-export-formats.html' | relative_url }}))*.

</div>
</div>
</article>
</section>

<section class="ms-doc-section" markdown="1">
## 3. Garde-fous automatiques

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/thumb_autosave_lock.jpg' | relative_url }}" alt="3. Garde-fous automatiques" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

- **Blocage des références circulaires** : détecte et interrompt en sécurité toute boucle (`A.md → B.md → A.md`).
- **Profondeur maximale de 5 niveaux** : empêche toute récursion infinie.
- **Masquage automatique des Frontmatter secondaires** : les blocs YAML `--- ... ---` des sous-fichiers sont masqués afin de ne pas casser le fil de lecture.
- **Correction automatique des chemins d'images** : les images `./img/...` référencées dans des sous-dossiers s'affichent sans lien cassé depuis le document maître.
- **Plan unifié** : tous les titres (`#` à `######`) des sous-documents inclus apparaissent dans le Plan hiérarchique (`⌃⌘2`).

---

[← Précédent : 2.3 Encadrés Callout]({{ '/fr/syntax/extended/03-callouts.html' | relative_url }}) | [Vue d'ensemble Markdown2]({{ '/fr/syntax/extended/index.html' | relative_url }}) | [Suivant : 2.5 Surlignage · Formules · Frontmatter →]({{ '/fr/syntax/extended/05-highlight-math-yaml.html' | relative_url }})

</div>
</section>
