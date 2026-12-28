---
layout: docs
title: "3.1 Aperçu direct · Code · Vue scindée 1:1 synchronisée"
section: "Manuel Utilisateur"
version: MarkSketch v1.1.1
---

# 3.1 Aperçu direct · Code · Vue scindée 1:1 synchronisée

MarkSketch propose **3 modes d'édition** et une **synchronisation bidirectionnelle en temps réel 1:1**, permettant aux débutants d'écrire confortablement en une minute tout en offrant aux développeurs un contrôle absolu sur la source Markdown.

---

{% include manual_figure.html lang="fr" key="split_sync" %}

<section class="ms-doc-section" markdown="1">
## 1. Les 3 modes d'affichage et d'édition

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/feature_preview_split.jpg' | relative_url }}" alt="1. Les 3 modes d'affichage et d'édition" loading="lazy">
</figure>

<article class="ms-doc-article" markdown="1">
### 1. Mode Aperçu direct (par défaut) — `⌥⌘1` / `Ctrl+Alt+1`

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/strength_02_live_preview.jpg' | relative_url }}" alt="1. Mode Aperçu direct (par défaut) — ⌥⌘1 / Ctrl+Alt+1" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- Cliquez directement sur les **paragraphes, titres, listes, cases à cocher et tableaux** pour les modifier dans une mise en page éditoriale soignée.
- Pour une liste de tâches (`- [ ]`), un simple clic sur une case dans l'aperçu bascule automatiquement `[ ]` ↔ `[x]` dans le fichier source.
- Les annotations de cours (`.mkink`) se dessinent directement par-dessus la vue Aperçu (ou sur le volet Aperçu de la vue scindée).

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### 2. Mode Code source — `⌥⌘2` / `Ctrl+Alt+2`

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/course_03_developer.jpg' | relative_url }}" alt="2. Mode Code source — ⌥⌘2 / Ctrl+Alt+2" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- Idéal pour ajuster au caractère près le Markdown pur et les extensions Markdown2 (`:::columns`, `:::tip`, `{w=70% center}`, `$$formules$$`).
- Sur mobile et tablette, une barre d'outils clavier apparaît en bas du mode Code pour insérer en un toucher les symboles fréquents (`#`, `**`, `` ` ``, `- [ ]`, `>`).

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### 3. Mode Vue scindée 1:1 (Code + Aperçu) — `⌥⌘3` / `Ctrl+Alt+3`

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/feature_preview_split.jpg' | relative_url }}" alt="3. Mode Vue scindée 1:1 (Code + Aperçu) — ⌥⌘3 / Ctrl+Alt+3" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- Affiche le Code source à gauche et l'Aperçu en direct à droite afin de vérifier chaque syntaxe au fil de la frappe.
- **Défilement synchronisé bidirectionnel ligne par ligne (macOS)** : que vous fassiez défiler le volet Code ou le volet Aperçu, l'autre panneau suit avec précision la ligne source correspondante.
- **Mémorisation du ratio de division** : la largeur choisie entre les deux volets est conservée entre vos sessions.

</div>
</div>

<div class="ms-doc-article-wide" markdown="1">

> **Raccourci indispensable** : appuyez sur **`⌘/` (Mac)** ou **`Ctrl+/` (Windows)** pour basculer instantanément entre Aperçu et Code.

</div>
</article>
</section>

<section class="ms-doc-section" markdown="1">
## 2. Annuler (`⌘Z`) et Rétablir (`⇧⌘Z`) unifiés

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/strength_02_live_preview.jpg' | relative_url }}" alt="2. Annuler (⌘Z) et Rétablir (⇧⌘Z) unifiés" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

- Même si vous passez du mode Aperçu au mode Code en cours de travail, toutes vos modifications partagent **une pile d'historique unifiée** (jusqu'à 150 étapes sur macOS, 80 sur iPad/iPhone et 100 sur Android).
- **Bascule automatique en mode annotation** : tant que le mode annotation (`⌥⌘D`) est actif, `⌘Z` annule le **dernier trait d'encre** plutôt que le texte du document.

</div>
</section>

<section class="ms-doc-section" markdown="1">
## 3. Quel mode choisir selon la tâche ?

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/manual_02_editing.jpg' | relative_url }}" alt="3. Quel mode choisir selon la tâche ?" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

Rédigez en Aperçu direct, ajustez la mise en page en Vue scindée 1:1 (⌥⌘3) et contrôlez les longs documents en mode Code selon vos besoins.

</div>

<article class="ms-doc-article" markdown="1">
### Rédaction de premier jet et prise de notes

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/course_01_beginner.jpg' | relative_url }}" alt="Rédaction de premier jet et prise de notes" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **Mode Aperçu (`⌥⌘1`) + Mode Focus (`⌥⌘F`)** : concentrez-vous sur la fluidité de vos phrases sans être distrait par les balises Markdown.

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### Colonnes multiples, diagrammes Mermaid et formules mathématiques

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/feature_markdown2_mermaid.jpg' | relative_url }}" alt="Colonnes multiples, diagrammes Mermaid et formules mathématiques" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **Vue scindée 1:1 (`⌥⌘3`)** : modifiez votre code Mermaid ou vos blocs `:::columns` à gauche tout en vérifiant le rendu instantané à droite.

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### Cours, présentations et relecture

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/course_02_educator.jpg' | relative_url }}" alt="Cours, présentations et relecture" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **Mode Aperçu + Verrouillage lecture seule** : faites défiler et annotez (`⌥⌘D`) sans risque de frappe involontaire, ou lancez aussitôt la présentation 16:9 avec **`⌥⌘P`**.

</div>
</div>
</article>
</section>

<section class="ms-doc-section" markdown="1">
## 4. Dictée vocale native gratuite du système (`⌥⌘M` / `Ctrl+Alt+M` · `v1.0.4`)

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/thumb_voice_dictation.jpg' | relative_url }}" alt="4. Dictée vocale native gratuite du système (⌥⌘M / Ctrl+Alt+M · v1.0.4)" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

Dictez directement vos documents Markdown à la voix en utilisant **le moteur de reconnaissance vocale intégré à votre système d'exploitation**, sans service IA externe ni clé API payante.

- **Comment l'activer** :
  - **Windows** : bouton **`Dictée`** dans la barre d'outils, menu **Édition → Dictée vocale**, ou **`Ctrl+Alt+M`** *(même sur un PC sans pack vocal installé, le bouton **`Win+H`** de la barre flottante lance directement la saisie vocale Windows)*.
  - **macOS** : bouton **Micro** dans la barre d'outils, menu **Édition → Dictée vocale**, ou **`⌥⌘M`** (utilise en priorité la reconnaissance locale Apple sur l'appareil).
  - **iPad · iPhone** : bouton **Micro** en haut de l'éditeur, menu `⋯` Plus ou Palette de commandes.
  - **Android** : bouton **`Dictée`** de la barre de mise en forme, menu Plus ou **`Ctrl+Alt+M`** au clavier externe.
- **Insertion sécurisée au curseur & changement de langue** :
  - Pendant que vous parlez, le texte reconnu s'affiche en direct dans une **barre flottante de sous-titres**, puis s'insère proprement à la position actuelle du curseur dans l'éditeur Aperçu ou Code dès validation ou clic sur **`Arrêter`**.
  - Changez de langue de reconnaissance (`Français`, `English`, `한국어`, `日本語`, etc.) directement depuis la barre flottante et dictez de longs paragraphes sans interruption.

</div>
</section>

<section class="ms-doc-section" markdown="1">
## 5. Navigation par liens Markdown & ouverture automatique en nouvel onglet (`v1.0.4`)

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/thumb_rich_copy_paste.jpg' | relative_url }}" alt="5. Navigation par liens Markdown & ouverture automatique en nouvel onglet (v1.0.4)" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

Lorsque votre document contient des liens vers d'autres fichiers Markdown (`[Guide](./guide.md)`, `[Accueil](../index.md)`, `[Section précise](./guide.md#installation)`), naviguez entre eux d'un simple clic :

- **Comportement distinct entre mode lecture et mode édition** :
  - **Mode lecture seule** : **un clic ou un toucher simple** ouvre immédiatement la cible (raccourci de verrouillage : `Ctrl+L` sur Windows/Android · `⌘L` sur macOS).
  - **Mode édition** : un clic normal place le curseur pour **modifier le texte du lien** ; utilisez **`Ctrl + clic`** (Windows/Android) ou **`⌘ + clic`** (macOS/iPadOS) pour suivre le lien.
- **Nouvel onglet automatique & prévention des doublons** :
  - Si le fichier `.md` ciblé n'est pas encore ouvert, il s'ouvre dans **un nouvel onglet** sans fermer votre document actuel.
  - S'il est déjà ouvert, MarkSketch **bascule vers l'onglet existant** sans créer de doublon ni perdre vos modifications en cours.

---

[← Précédent : 2.4 Balayage mobile & Déplacement de fichiers]({{ '/fr/start/workspace/04-mobile-swipe-move.html' | relative_url }}) | [Accueil du manuel]({{ '/fr/start/index.html' | relative_url }}) | [Suivant : 3.2 Enregistrement · Verrouillage · Rechargement →]({{ '/fr/start/editing/02-save-lock-reload.html' | relative_url }})

</div>
</section>
