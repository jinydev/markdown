---
layout: docs
title: "6.2 Défilement & Zoom synchronisés · Stockage non destructif .mkink"
section: "Manuel Utilisateur"
version: MarkSketch v1.1.1
---

# 6.2 Défilement & Zoom synchronisés · Stockage non destructif `.mkink`

{% include manual_figure.html lang="fr" key="annotation" %}

<section class="ms-doc-section" markdown="1">
## 1. Ancrage 1:1 aux coordonnées du document (défilement & zoom)

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/feature_ink_annotation.jpg' | relative_url }}" alt="1. Ancrage 1:1 aux coordonnées du document (défilement & zoom)" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

Les outils d'annotation d'écran classiques posent simplement un calque transparent sur le moniteur : dès que vous faites défiler ou zoomez le document, les traits se décalent du texte.

Dans MarkSketch, la couche d'annotation est **directement liée au repère interne du document Markdown rendu** :
- **Synchronisation au défilement** : faites défiler librement vers le haut ou le bas ; chaque soulignement, flèche et note texte reste solidement attaché à son paragraphe ou sa ligne de code.
- **Synchronisation au zoom** : agrandissez ou réduisez la taille du texte pendant un cours (`⌘+`/`⌘-`/`⌘0` sur macOS, boutons zoom/`Ctrl+0` sur Windows, pincement sur mobile) : vos annotations conservent exactement leur échelle et leur netteté vectorielle.
- **Marges latérales étendues annotables & Aperçu large (`v1.0.4` → `v1.1.0`)** :
  - Sur écran large ou en plein écran, la largeur de lecture principale s'étend confortablement (`1020px`) et **toute la marge gauche et droite autour du texte devient une zone d'annotation active**. Sur bureau (Windows · macOS), **iPad**, **Galaxy Tab** ou **Galaxy Z Fold déplié**, écrivez librement remarques, flèches et annotations complémentaires dans les marges.
  - Toutes les coordonnées sont enregistrées par rapport à l'origine `(0, 0)` en haut à gauche du corps de texte (`x` négatif dans la marge gauche, `x` supérieur à la largeur dans la marge droite) : vos traits restent alignés 1:1 quelle que soit la taille de fenêtre ou l'appareil.
  - Lorsque vous ouvrez un document contenant des notes en marge sur un écran étroit (**petite fenêtre, iPhone, smartphone Galaxy, Z Fold replié**), le **défilement horizontal** s'active automatiquement pour ne rien couper ; sur un document sans note en marge, aucune barre horizontale superflue n'apparaît.

</div>
</section>

<section class="ms-doc-section" markdown="1">
## 2. Stockage non destructif en fichier compagnon `.mkink`

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/man_mkink_sidecar.jpg' | relative_url }}" alt="2. Stockage non destructif en fichier compagnon .mkink" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

Le fichier .md source reste 100 % intact : seule la couche vectorielle transparente est enregistrée séparément dans un fichier compagnon .mkink synchronisé au défilement.

MarkSketch n'injecte jamais de données d'annotation à l'intérieur de votre fichier Markdown (`.md`).

```text
Mon_Cours_Projet/
├── 01_architecture.md        ← Markdown pur (jamais pollué par l'encre)
├── 01_architecture.mkink     ← Vecteurs d'annotation Markdown (v1)
├── 01_architecture.pdf       ← PDF d'origine (lecture seule · v1.1.0)
├── 01_architecture.pdf.mkink ← Vecteurs d'annotation PDF multi-pages (v2 · sans conflit)
└── img/
    └── diagram.png
```

- **Sauvegarde et restauration automatiques** : dès que vous tracez ou effacez un trait, `<document>.mkink` est enregistré automatiquement dans le même dossier puis rechargé à l'ouverture suivante.
- **Nettoyage automatique des fichiers vides** : si vous effacez toutes les annotations d'un document, le fichier `.mkink` devenu vide est supprimé automatiquement du disque.
- **Suivi automatique lors des déplacements, renommages et suppressions** :
  - Sur toutes les plateformes, renommer ou déplacer un document dans MarkSketch renomme ou déplace automatiquement son `.mkink`.
  - Supprimer un document nettoie proprement son fichier `.mkink` compagnon.
- **Continuité sur les 5 plateformes via le cloud** : en synchronisant `.md` et `.mkink` via iCloud Drive, OneDrive, Google Drive ou Git, vous pouvez **annoter à l'Apple Pencil sur iPad ou au S-Pen sur Galaxy Tab puis présenter et exporter en PDF sur Mac ou Windows**.
- **Sauvegarde de secours sécurisée** : même lorsque vous ouvrez un fichier isolé dans un dossier en lecture seule, vos annotations sont sauvegardées en sécurité dans le stockage interne de l'application.

</div>
</section>

<section class="ms-doc-section" markdown="1">
## 3. Afficher / masquer la couche d'annotation (`⌥⌘H`)

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/annotation/promo_annotation_hero.jpg' | relative_url }}" alt="3. Afficher / masquer la couche d'annotation (⌥⌘H)" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

- Masquez ou réaffichez temporairement **l'ensemble des annotations à l'écran sans effacer une seule donnée**.
- **Raccourci** : **`⌥⌘H`** (ou l'icône Œil dans la barre de mise en forme, ou **Affichage → Afficher la couche d'annotation**).
- Idéal pour démarrer un nouveau cours sur une page vierge, puis réafficher vos annotations préparées au moment de la synthèse ou des révisions.

</div>
</section>

<section class="ms-doc-section" markdown="1">
## 4. Utiliser `.mkink` avec le contrôle de source Git intégré

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/git/promo_git_hero.jpg' | relative_url }}" alt="4. Utiliser .mkink avec le contrôle de source Git intégré" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

Lors de l'initialisation d'un dépôt dans le panneau Git (`⌃⌘3`), vous choisissez librement comment traiter les fichiers `.mkink` via `.gitignore` :
- **Prise de notes personnelle (exclure recommandé)** : ajoutez `*.mkink` à `.gitignore` afin de ne versionner que le texte `.md` pur dans le dépôt d'équipe.
- **Supports de cours et partage d'équipe (suivre recommandé)** : versionnez également `.mkink` avec Git pour historiser, restaurer et synchroniser vos annotations de cours entre appareils.

---

[← Précédent : 6.1 Démarrer l'annotation & 8 outils vectoriels]({{ '/fr/start/annotation/01-tools-8types.html' | relative_url }}) | [Accueil du manuel]({{ '/fr/start/index.html' | relative_url }}) | [Suivant : 6.3 Cours en direct & Export PDF annoté →]({{ '/fr/start/annotation/03-lecture-pdf.html' | relative_url }})

</div>
</section>
