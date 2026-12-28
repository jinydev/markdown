---
layout: docs
title: "6.3 Cours en direct, Présentations & Export PDF annoté"
section: "Manuel Utilisateur"
version: MarkSketch v1.1.1
---

# 6.3 Cours en direct, Présentations & Export PDF annoté

{% include manual_figure.html lang="fr" key="annotation" %}

<section class="ms-doc-section" markdown="1">
## 1. Flux de travail recommandé pour l'enseignement en direct

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/course_02_educator.jpg' | relative_url }}" alt="1. Flux de travail recommandé pour l'enseignement en direct" loading="lazy">
</figure>

<article class="ms-doc-article" markdown="1">
### Sur ordinateur (macOS · Windows)

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/platform_01_mac.jpg' | relative_url }}" alt="Sur ordinateur (macOS · Windows)" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

1. **Replier la barre latérale (`⌥⌘S` / bouton Explorateur)** : masquez la colonne de gauche afin de consacrer toute la surface de l'écran au contenu du cours.
2. **Ajuster le zoom de lecture (`⌘+` / bouton `+`)** : agrandissez le texte à 110–130 % pour assurer une lisibilité parfaite en partage d'écran ou en enregistrement.

</div>
</div>

<div class="ms-doc-article-wide" markdown="1">

3. **Annoter en direct le code et les formules (`⌥⌘D` / `Ctrl+D`)** :
   - Mettez en valeur les phrases clés au **surligneur** et tracez des **flèches et cadres** pour expliquer un flux de code ou une architecture.
   - En faisant défiler le document, chaque annotation reste parfaitement ancrée à son paragraphe pour les révisions.
4. **Distribuer aussitôt le PDF de révision** : dès la fin du cours, exportez en PDF avec la couche d'annotation affichée pour remettre aux étudiants le support complet avec vos explications manuscrites.
{: start="3"}

</div>
</article>

<article class="ms-doc-article" markdown="1">
### Sur tablette au stylet (iPad Apple Pencil · Galaxy Tab S-Pen · Surface Pen)

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/annotation/promo_8tools_palm_rejection.jpg' | relative_url }}" alt="Sur tablette au stylet (iPad Apple Pencil · Galaxy Tab S-Pen · Surface Pen)" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- Connectez votre tablette à un vidéoprojecteur, à Zoom ou en recopie d'écran, activez le **verrouillage lecture seule** puis le mode annotation : vous écrivez librement sans erreur de paume grâce au rejet de la paume.
- En fin de séance, partagez directement le PDF via la feuille de partage système ou exportez-le sur ordinateur après synchronisation cloud.

</div>
</div>
</article>
</section>

<section class="ms-doc-section" markdown="1">
## 2. Exporter un PDF avec annotations ou un PDF vierge d'origine

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/man_mkink_sidecar.jpg' | relative_url }}" alt="2. Exporter un PDF avec annotations ou un PDF vierge d'origine" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

À la fin d'une séance, exportez en un clic soit un PDF de révision contenant vos annotations, soit un PDF propre sans aucune marque manuscrite.

L'export **PDF document (`⇧⌘P`)** de MarkSketch reflète directement l'état actuel de la bascule **Afficher la couche d'annotation (`⌥⌘H`)**.

</div>

<article class="ms-doc-article" markdown="1">
### PDF de révision avec annotations

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/feat_showcase_pdf_ink.jpg' | relative_url }}" alt="PDF de révision avec annotations" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- Laissez la couche d'annotation **affichée (`⌥⌘H` / icône Œil activée)** avant de lancer l'export PDF (`⇧⌘P`) : surlignages, flèches, cadres et notes sont imprimés avec précision dans le PDF.

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### PDF propre sans annotations (distribution vierge)

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/course_04_publishing.jpg' | relative_url }}" alt="PDF propre sans annotations (distribution vierge)" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **Masquez temporairement la couche d'annotation (`⌥⌘H` / icône Œil désactivée)** puis exportez en PDF : vous obtenez un document parfaitement vierge sans effacer aucune de vos annotations `.mkink`.

</div>
</div>

<div class="ms-doc-article-wide" markdown="1">

- **Astuce fond clair pour l'impression** : si vous avez animé votre cours en thème sombre (`Midnight Dark`), basculez sur **`Paper Light`** ou **`GitHub Clean`** dans la barre d'état juste avant l'export PDF pour obtenir un fond blanc économique à imprimer.
- Pour tous les détails d'export, consultez [5.1 7 formats d'export]({{ '/fr/start/export/01-export-formats.html' | relative_url }}).

</div>
</article>
</section>

<section class="ms-doc-section" markdown="1">
## 3. Revues de code et réunions techniques en équipe

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/strength_03_ink_slides.jpg' | relative_url }}" alt="3. Revues de code et réunions techniques en équipe" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

- **Colonnes Markdown2 + annotation en direct** : placez une capture d'écran ou l'ancien code à gauche et la version améliorée à droite grâce à `:::columns{divider}`, puis commentez les points clés en direct avec des flèches et rectangles.
- **Commentaires non destructifs** : vos annotations de réunion étant isolées dans `.mkink`, vous n'avez aucun nettoyage à faire dans le fichier `.md` source après la session.

---

[← Précédent : 6.2 Défilement synchronisé & Stockage .mkink]({{ '/fr/start/annotation/02-scroll-mkink.html' | relative_url }}) | [Accueil du manuel]({{ '/fr/start/index.html' | relative_url }}) | [Suivant : 6.4 Présentation 16:9 & Studio vidéo MP4 →]({{ '/fr/start/annotation/04-slides-mp4.html' | relative_url }})

</div>
</section>
