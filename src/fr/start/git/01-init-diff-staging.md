---
layout: docs
title: "7.1 Initialisation de dépôt · Diff · Gestion des modifications"
section: "Manuel Utilisateur"
version: MarkSketch v1.1.1
---

# 7.1 Initialisation de dépôt · Diff · Gestion des modifications

{% include manual_figure.html lang="fr" key="git_sidebar" %}

<section class="ms-doc-section" markdown="1">
## 1. Ouvrir le panneau Git (`⌃⌘3` / `Ctrl+Shift+3`)

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/feat_showcase_git_studio.jpg' | relative_url }}" alt="1. Ouvrir le panneau Git (⌃⌘3 / Ctrl+Shift+3)" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

- **macOS (`⌃⌘3`) · Windows (`Ctrl+Shift+3`)** : cliquez sur l'icône **Branche** dans le rail latéral gauche pour ouvrir le tiroir de contrôle de source Git intégré.
- **iPad · iPhone** : ouvrez la feuille Git intégrée depuis le menu de l'explorateur ou la barre d'outils. *(Android privilégie la synchronisation cloud SAF.)*
- Lorsque plusieurs espaces de travail sont ajoutés, vous visualisez en temps réel l'état du dépôt Git et le nombre de fichiers modifiés de l'espace de travail actif.

</div>
</section>

<section class="ms-doc-section" markdown="1">
## 2. Initialiser un nouveau dépôt Git (`git init` — macOS · iPad · iPhone)

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/git/promo_git_hero.jpg' | relative_url }}" alt="2. Initialiser un nouveau dépôt Git (git init — macOS · iPad · iPhone)" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

Lorsque le dossier sélectionné n'est pas encore un dépôt Git, une invite **`Initialiser un dépôt Git`** s'affiche. *(Sur Windows, les dépôts Git existants sont détectés automatiquement.)*
- **Cliquer sur `Initialiser un dépôt Git`** : crée un dépôt sur la branche par défaut `main` et génère automatiquement un fichier `.gitignore` excluant les fichiers système temporaires (`.DS_Store`, `._*`, `Thumbs.db`).
- **Option de suivi des annotations `.mkink`** :
  - **Décochée (exclure)** : ajoute `*.mkink` dans `.gitignore` afin de ne versionner que vos fichiers `.md` purs dans le dépôt d'équipe.
  - **Cochée (suivre)** : inclut également les fichiers d'annotation `.mkink` dans le suivi de versions.

</div>
</section>

<section class="ms-doc-section" markdown="1">
## 3. Badges d'état & visionneuse Diff en ligne

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/thumb_git_diff_pat.jpg' | relative_url }}" alt="3. Badges d'état & visionneuse Diff en ligne" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

Repérez vos modifications grâce aux badges M · A · U · D et comparez chaque ligne ajoutée ou supprimée dans la visionneuse Diff avant d'indexer ou d'annuler.

- **Badges d'état** : chaque fichier affiche son statut en couleur dans l'explorateur et le panneau Git :
  - **`M` (Modifié)** : un fichier suivi a été modifié.
  - **`A` (Ajouté)** : un nouveau fichier a été indexé (staged).
  - **`U` (Non suivi)** : nouveau fichier pas encore enregistré dans Git.
  - **`D` (Supprimé)** : fichier suivi retiré du dossier.
- **Visionneuse Diff en ligne (macOS · iPad · iPhone)** : cliquez sur un fichier modifié pour comparer clairement ligne par ligne les ajouts (**`+` vert**) et les suppressions (**`-` rouge**).

</div>
</section>

<section class="ms-doc-section" markdown="1">
## 4. Indexer (Stage), désindexer (Unstage) & annuler des modifications

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/strength_05_git_export.jpg' | relative_url }}" alt="4. Indexer (Stage), désindexer (Unstage) & annuler des modifications" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

- **Indexer (`+`)** : sur macOS, iPad et iPhone, indexez fichier par fichier ou tout à la fois ; sur Windows, **`Indexer & Committer`** indexe et valide l'ensemble des changements en un clic.
- **Désindexer (`-`)** : renvoie un fichier indexé vers la liste des modifications de l'arbre de travail.
- **Annuler les modifications (Discard — macOS)** : restaure un fichier modifié à son état du dernier commit *(les nouveaux fichiers non suivis sont envoyés en toute sécurité à la Corbeille après confirmation)*.

---

[← Précédent : 6.5 Lecteur PDF · .pdf.mkink · Présentation PDF]({{ '/fr/start/annotation/05-pdf-viewer-ink.html' | relative_url }}) | [Accueil du manuel]({{ '/fr/start/index.html' | relative_url }}) | [Suivant : 7.2 Commits · Restauration d'instantanés · Branches →]({{ '/fr/start/git/02-commits-snapshots-branches.html' | relative_url }})

</div>
</section>
