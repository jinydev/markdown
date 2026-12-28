---
layout: docs
title: "1.2 Menus & 6 zones de travail"
section: "Manuel Utilisateur"
version: MarkSketch v1.1.1
---

# 1.2 Structure des menus & 6 zones de travail

Comprendre dès le premier jour où se trouvent chaque panneau et chaque commande dans MarkSketch vous permet de travailler avec la vitesse d'un utilisateur expert. La version bureau (**macOS · Windows**) s'articule autour de 6 zones de travail, tandis que les versions mobiles et tablettes (**iPad · iPhone · Android**) adaptent automatiquement l'explorateur natif et la barre d'icônes à la taille de votre écran.

<section class="ms-doc-section" markdown="1">
## 1. Les 6 zones de travail sur bureau (macOS · Windows)

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/manual_01_start.jpg' | relative_url }}" alt="1. Les 6 zones de travail sur bureau (macOS · Windows)" loading="lazy">
</figure>

<article class="ms-doc-article" markdown="1">
### 1. Barre de titre supérieure (Titlebar & actions rapides)

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/thumb_autosave_lock.jpg' | relative_url }}" alt="1. Barre de titre supérieure (Titlebar & actions rapides)" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **Badge de nom de fichier (renommage en ligne)** : cliquez directement sur le nom du document ouvert pour le renommer sans boîte de dialogue ; son fichier d'annotation compagnon `.mkink` est renommé automatiquement en même temps.

</div>
</div>

<div class="ms-doc-article-wide" markdown="1">

- **`Enregistrer` (`⌘S`) & `Recharger` (`⇧⌘R`)** : l'indicateur d'enregistrement s'active dès qu'il existe des modifications non sauvegardées ; si le fichier est modifié depuis VS Code ou un service cloud, un point de notification orange apparaît sur le bouton `Recharger`.
- **Boutons Recherche · Panneau IA · Paramètres** : ouvrez immédiatement la recherche dans le document, le panneau collaboratif IA (`⌥⌘A`) ou les Paramètres (`⌘,`) à droite de la barre.

</div>
</article>

<article class="ms-doc-article" markdown="1">
### 2. Barre d'onglets multi-documents & barre de mise en forme

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/man_tab_reorder.jpg' | relative_url }}" alt="2. Barre d'onglets multi-documents & barre de mise en forme" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **Barre d'onglets** : gardez plusieurs fichiers `.md` ouverts côte à côte comme dans un navigateur, basculez entre eux, réorganisez-les par glisser-déposer et fermez-les individuellement.
- **Barre de mise en forme** : accès direct à Annuler/Rétablir, Titres (`H1–H6`), gras/italique/code, liens, images (`⇧⌘I`), vidéos YouTube, colonnes multiples Markdown2 (`:::columns`) et 5 styles d'encadrés (callouts).

</div>
</div>

<div class="ms-doc-article-wide" markdown="1">

- **Commandes rapides à droite** : niveau de zoom du texte, numéros de ligne et pliage de code (`⌥⌘L`), mode annotation (`⌥⌘D`) et **présentation en diapositives 16:9 en un clic (`⌥⌘P`)**.

</div>
</article>

<article class="ms-doc-article" markdown="1">
### 3. Rail latéral gauche (Activity Rail)

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/man_explorer_drag.jpg' | relative_url }}" alt="3. Rail latéral gauche (Activity Rail)" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

Une colonne étroite d'icônes permet d'alterner instantanément entre les panneaux principaux :

- **Explorateur de fichiers (`⌃⌘1`)** : parcourez un nombre illimité de dossiers d'espace de travail et leurs fichiers `.md`, images et PDF en arborescence.
- **Plan hiérarchique (`⌃⌘2`)** : affiche en temps réel les titres `#` à `######` du document ; cliquez sur un titre pour y accéder en douceur.

</div>
</div>

<div class="ms-doc-article-wide" markdown="1">

- **Contrôle de source Git intégré (`⌃⌘3`)** : affiche le compteur de fichiers modifiés et gère Diff, commits, branches et Push/Pull distant.
- **Historique des fichiers récents (`⌃⌘4`)** : affichez les documents ouverts récemment par ordre chronologique ou par dossier, et épinglez vos fichiers favoris en haut.
- **Verrouillage d'édition · Annotation · Paramètres** : contrôles rapides en bas du rail.

</div>
</article>

<article class="ms-doc-article" markdown="1">
### 4. Tiroirs coulissants en superposition (gauche & droite)

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/feature_productivity_tools.jpg' | relative_url }}" alt="4. Tiroirs coulissants en superposition (gauche & droite)" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- Les panneaux de gauche (Explorateur, Plan, Git, Récents) et le **panneau collaboratif IA BYOK** à droite s'ouvrent et se ferment en superposition fluide afin de ne pas déplacer ni faire scintiller le texte principal.
- Pour écrire sans aucune distraction, masquez instantanément toute la barre latérale gauche avec `⌥⌘S`.

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### 5. Canevas principal (Aperçu · Code · Vue scindée 1:1)

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/feature_preview_split.jpg' | relative_url }}" alt="5. Canevas principal (Aperçu · Code · Vue scindée 1:1)" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- Rédigez directement dans l'**Aperçu direct** comme dans un traitement de texte, ou passez en **Code source** ou en **Vue scindée 1:1 bidirectionnelle** pour un contrôle syntaxique précis.
- Cliquez sur un fichier image (`.png`, `.jpg`, `.svg`) dans l'explorateur pour l'inspecter dans la visionneuse d'images native intégrée.

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### 6. Barre d'état inférieure (Status Bar)

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/thumb_themes_four.jpg' | relative_url }}" alt="6. Barre d'état inférieure (Status Bar)" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **Pilule de verrouillage (`Lecture seule` / `Édition`)** : activez ou désactivez la protection contre les modifications accidentelles en un clic.
- **Statistiques en temps réel** : nombre de mots, de caractères, de lignes et temps de lecture estimé mis à jour en direct.
- **Enregistrement auto · Mode · Outils de concentration · Thèmes** : heure de la dernière sauvegarde automatique, bascule `Aperçu / Code / Scindé`, modes Focus et Machine à écrire, choix parmi 4 thèmes éditoriaux et badge d'état de licence.

</div>
</div>
</article>
</section>

<section class="ms-doc-section" markdown="1">
## 2. Carte des menus supérieurs sur bureau

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/manual_shortcuts_hero.jpg' | relative_url }}" alt="2. Carte des menus supérieurs sur bureau" loading="lazy">
</figure>

<article class="ms-doc-article" markdown="1">
### `MarkSketch` (Menu de l'application)

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/course_01_beginner.jpg' | relative_url }}" alt="MarkSketch (Menu de l'application)" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **Paramètres (`⌘,`)** : réglages généraux, dossier d'images, bascule en direct entre 8 langues, configuration IA / LLM local, intégration Finder et informations de version.
- **Gérer l'abonnement MarkSketch...** : jours restants de l'essai 30 jours, passage à Basic / Pro / Premium / Licence À vie, restauration des achats et codes promotionnels.

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### `Fichier` (File)

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/thumb_pptx_docx_export.jpg' | relative_url }}" alt="Fichier (File)" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- Nouveau document (`⌘N`), Nouvel onglet (`⌘T`), Ouverture rapide (`⌘P`), Ouvrir (`⌘O`), Ajouter un dossier à l'espace de travail (`⇧⌘O`), Enregistrer (`⌘S`), Enregistrer sous (`⇧⌘S`), Recharger depuis le disque (`⇧⌘R`), **7 formats d'export (PDF · PDF Diaporama 16:9 · PowerPoint `.pptx` · Word `.docx` · HTML · `.md` GitHub · `.md` fusionné)**.

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### `Édition` · `Format` (Edit & Format)

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/thumb_rich_copy_paste.jpg' | relative_url }}" alt="Édition · Format (Edit & Format)" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- Annuler (`⌘Z`) et Rétablir (`⇧⌘Z`) unifiés, **Copie enrichie (`⌥⌘C`)**, **Collage intelligent (`⇧⌥⌘V`)**, mise en valeur du texte, titres `H1–H6`, liens/images/YouTube/blocs Mermaid, colonnes et encadrés Markdown2, **scission et fusion en ligne de documents (`⌥⌘E`)**.

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### `Affichage` (View)

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/man_editing_focus.jpg' | relative_url }}" alt="Affichage (View)" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- Rechercher dans le document (`⌘F`), **Recherche globale dans l'espace de travail (`⇧⌘F`)**, **Palette de commandes (`⇧⌘K`)**, changement de vue (`⌥⌘1`/`2`/`3`, `⌘/`), numéros de ligne et pliage (`⌥⌘L`), mode annotation (`⌥⌘D`), afficher/masquer la couche d'encre (`⌥⌘H`), **démarrer la présentation 16:9 (`⌥⌘P`)**, mode Focus (`⌥⌘F`), Machine à écrire (`⇧⌘T`), 4 thèmes.

</div>
</div>
</article>
</section>

<section class="ms-doc-section" markdown="1">
## 3. Organisation sur tablette, pliable et smartphone (iPad · iPhone · Android)

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/man_mobile_swipe.jpg' | relative_url }}" alt="3. Organisation sur tablette, pliable et smartphone (iPad · iPhone · Android)" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

Sur mobile et tablette, balayez vers la gauche pour créer une note et utilisez le balayage à deux doigts pour changer d'onglet aussi vite que sur bureau.

</div>

<article class="ms-doc-article" markdown="1">
### Mise en page native adaptative 1 ou 2 colonnes

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/platform_03_ios.jpg' | relative_url }}" alt="Mise en page native adaptative 1 ou 2 colonnes" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **iPad · Pliable déplié (`580dp+`) · Tablette Android 14 pouces (`840dp+`)** : mise en page automatique à 2 colonnes associant l'explorateur à gauche et l'éditeur de document à droite.
- **iPhone · Smartphone · Pliable replié** : navigation fluide sur 1 colonne dédiée à la prise en main à une seule main.

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### Barre d'icônes supérieure unifiée

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/platform_04_android.jpg' | relative_url }}" alt="Barre d'icônes supérieure unifiée" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **En-tête de l'explorateur** : icônes `Paramètres`, `Nouveau dossier` et `+` (Nouveau document).
- **En-tête de l'éditeur** : `←` (Retour/Liste), bascule `Aperçu / Code / Scindé`, `Verrouillage`, tiroir `Plan`, `Annotation`, `Présentation`, et `⋯ Plus` (Export, Git, IA, Recherche), suivant exactement la même logique que sur macOS.

</div>
</div>
</article>
</section>

<section class="ms-doc-section" markdown="1">
## Guide visuel de l'interface (UI française)

<article class="ms-doc-article" markdown="1">
### A. Espace principal (Espaces de travail · Plan temps réel · Aperçu direct)

<div class="ms-doc-article-wide" markdown="1">

![MarkSketch Interface principale]({{ '/assets/img/screenshots/fr/main-preview.png' | relative_url }})

</div>
</article>

<article class="ms-doc-article" markdown="1">
### B. Vue scindée 1:1 synchronisée (Code Markdown + Aperçu en direct)

<div class="ms-doc-article-wide" markdown="1">

![MarkSketch Vue scindée 1:1]({{ '/assets/img/screenshots/fr/split-sync.png' | relative_url }})

</div>
</article>

<article class="ms-doc-article" markdown="1">
### C. Mode Annotation vectorielle en direct (8 outils + `.mkink`)

<div class="ms-doc-article-wide" markdown="1">

![MarkSketch Mode Annotation]({{ '/assets/img/screenshots/fr/annotation-ink.png' | relative_url }})

</div>
</article>

<article class="ms-doc-article" markdown="1">
### D. Git intégré (gauche) + Studio IA BYOK (droite)

<div class="ms-doc-article-wide" markdown="1">

![MarkSketch Git et Studio IA]({{ '/assets/img/screenshots/fr/git-ai-studio.png' | relative_url }})

[← Précédent : 1.1 Installation & Premier lancement]({{ '/fr/start/getting-started/01-install.html' | relative_url }}) | [Accueil du manuel]({{ '/fr/start/index.html' | relative_url }}) | [Suivant : 1.3 Essai 30 jours, Plans & Restauration →]({{ '/fr/start/getting-started/03-plans-restore.html' | relative_url }})

</div>
</article>
</section>
