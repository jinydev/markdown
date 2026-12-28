---
layout: docs
title: "3.2 Enregistrement · Sauvegarde auto · Verrouillage · Rechargement"
section: "Manuel Utilisateur"
version: MarkSketch v1.1.1
---

# 3.2 Enregistrement · Sauvegarde auto · Verrouillage · Rechargement (`⇧⌘R`)

MarkSketch enregistre tous vos documents en tant que **fichiers `.md` standard dans votre dossier local ou cloud**. Sans base de données propriétaire, chaque sauvegarde est immédiatement visible dans VS Code, Cursor, Git, iCloud ou OneDrive.

---

{% include manual_figure.html lang="fr" key="settings" %}

<section class="ms-doc-section" markdown="1">
## 1. Mode verrouillage d'édition par défaut (protection lecture seule)

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/thumb_autosave_lock.jpg' | relative_url }}" alt="1. Mode verrouillage d'édition par défaut (protection lecture seule)" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

Le verrouillage lecture seule empêche toute suppression accidentelle pendant la lecture, et la numérotation automatique (v1.1.1) évite d'écraser un fichier existant.

Évitez les suppressions involontaires ou l'apparition intempestive du clavier tactile pendant la lecture, le défilement ou une présentation sur tablette.

</div>

<article class="ms-doc-article" markdown="1">
### Lire en toute sérénité, éditer en un clic

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/thumb_autosave_lock.jpg' | relative_url }}" alt="Lire en toute sérénité, éditer en un clic" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **Ouverture protégée (`Lecture seule`)** : tout document existant s'ouvre verrouillé par défaut afin que vous puissiez défiler, parcourir le plan, rechercher ou présenter sans risque.

</div>
</div>

<div class="ms-doc-article-wide" markdown="1">

- **Déverrouillage immédiat (`Édition`)** : cliquez sur la **pilule de verrouillage** dans la barre d'état, sur l'icône **Cadenas** dans la barre d'outils ou le rail latéral, ou appuyez sur **`Ctrl+L`** (Windows · clavier Android) pour passer en édition.
- **Enregistrement automatique au reverrouillage** : lorsque vous reverrouillez le cadenas après édition, toute modification non enregistrée est automatiquement écrite sur le disque.
- *(Lorsque vous créez un nouveau document avec `+` ou par balayage vers la gauche, il s'ouvre directement déverrouillé pour vous permettre d'écrire sans attendre.)*

</div>
</article>
</section>

<section class="ms-doc-section" markdown="1">
## 2. Renommage en ligne, enregistrement manuel & sauvegarde automatique

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/man_editing_focus.jpg' | relative_url }}" alt="2. Renommage en ligne, enregistrement manuel & sauvegarde automatique" loading="lazy">
</figure>

<article class="ms-doc-article" markdown="1">
### Renommage en ligne dans la barre de titre (protection `.md` · `v1.1.1`)

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/thumb_tab_context_menu.jpg' | relative_url }}" alt="Renommage en ligne dans la barre de titre (protection .md · v1.1.1)" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- Cliquez sur le **badge de nom de fichier** en haut à gauche sur bureau pour renommer le document sur place sans boîte de dialogue.
- Pour un fichier Markdown (`.md`), l'extension `.md` est automatiquement masquée pendant la saisie puis réajoutée à la validation afin d'éviter toute erreur.
- Le fichier d'annotation compagnon **`.mkink`** situé dans le même dossier est renommé automatiquement en parallèle.

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### Numérotation automatique des doublons à l'enregistrement — zéro écrasement (`v1.1.1`)

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/thumb_tab_plus_unlock.jpg' | relative_url }}" alt="Numérotation automatique des doublons à l'enregistrement — zéro écrasement (v1.1.1)" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- Lors du premier enregistrement d'un nouveau document (`⌘S` / `Ctrl+S`, renommage dans la barre de titre ou création dans l'explorateur), si un fichier du même nom existe déjà dans le dossier, MarkSketch **n'écrase jamais le fichier existant** : il enregistre automatiquement sous `Nom 2.md`, `Nom 3.md`, etc.
- Un titre contenant déjà une année comme `Rapport 2026.md` devient proprement `Rapport 2026 2.md`, et si `Notes.md` et `Notes 2.md` existent déjà, le nouveau fichier devient `Notes 3.md`.

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### Enregistrement manuel & sauvegarde automatique (Auto-Save)

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/feature_local_first_ecosystem.jpg' | relative_url }}" alt="Enregistrement manuel & sauvegarde automatique (Auto-Save)" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **Enregistrement manuel** : `⌘S` / `Ctrl+S` (Enregistrer sous : `⇧⌘S` / `Ctrl+Shift+S`).

</div>
</div>

<div class="ms-doc-article-wide" markdown="1">

- **Sauvegarde automatique par plateforme** (activable/réglable dans `⌘,` / `Paramètres`) :
  - **macOS** : intervalle de 3 à 60 s (5 s par défaut), heure de dernière sauvegarde affichée dans la barre d'état.
  - **Windows** : enregistrement automatique 0,9 s après la pause de frappe.
  - **iPad · iPhone** : enregistrement 1,2 s après la pause de frappe et à la sortie de l'écran.
  - **Android** : enregistrement 1,5 s après la pause de frappe et à la sortie de l'écran.

</div>
</article>
</section>

<section class="ms-doc-section" markdown="1">
## 3. Rechargement (`⇧⌘R` / `Ctrl+Shift+R`) avec les éditeurs externes et le cloud

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/man_cloud_sync.jpg' | relative_url }}" alt="3. Rechargement (⇧⌘R / Ctrl+Shift+R) avec les éditeurs externes et le cloud" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

Lorsqu'un fichier est modifié sur le disque par VS Code, Cursor, un `git pull` dans le terminal ou une synchronisation iCloud Drive / OneDrive depuis un autre appareil, rechargez-le en toute sécurité :

</div>

<article class="ms-doc-article" markdown="1">
### Détection automatique des modifications externes

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/man_cloud_sync.jpg' | relative_url }}" alt="Détection automatique des modifications externes" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **Point de notification orange** : dès qu'un changement externe est détecté sur le disque, un point orange s'allume sur le bouton **`Recharger`** en haut de la fenêtre.

</div>
</div>

<div class="ms-doc-article-wide" markdown="1">

- **Exécuter `Recharger` (`⇧⌘R` / `Ctrl+Shift+R`)** :
  - S'il n'y a aucune modification locale en attente, MarkSketch recharge immédiatement la dernière version du `.md`, de ses annotations `.mkink` et de ses images.
  - Si des modifications locales non enregistrées existent, une boîte de confirmation apparaît d'abord afin d'éviter toute perte de travail.
  - Sur macOS, l'état précédent reste conservé dans la pile Annuler : vous pouvez revenir en arrière avec **`⌘Z`** si besoin.

</div>
</article>
</section>

<section class="ms-doc-section" markdown="1">
## 4. Enregistrement automatique des captures et images (`./img/`)

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/thumb_ai_image_svg.jpg' | relative_url }}" alt="4. Enregistrement automatique des captures et images (./img/)" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

- Lorsque vous collez une capture d'écran ou une image du presse-papiers avec **`⌘V`** (ou via le bouton Image `⇧⌘I`), le fichier est automatiquement enregistré dans **`./img/`** à côté du document et inséré en chemin relatif `![Description](./img/fichier.png)`.
- Vous pouvez personnaliser le nom du dossier d'images et la règle de chemin dans `⌘,` (Paramètres).
- Si vous tapez `![]()` dans le texte, un emplacement cliquable s'affiche pour choisir directement un fichier image.

---

[← Précédent : 3.1 Aperçu direct · Code · Vue scindée 1:1]({{ '/fr/start/editing/01-editing-modes.html' | relative_url }}) | [Accueil du manuel]({{ '/fr/start/index.html' | relative_url }}) | [Suivant : 3.3 Concentration · Pliage · 4 thèmes →]({{ '/fr/start/editing/03-focus-folding-themes.html' | relative_url }})

</div>
</section>
