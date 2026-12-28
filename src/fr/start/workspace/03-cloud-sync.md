---
layout: docs
title: "2.3 Stratégies de synchronisation cloud (iCloud · OneDrive · Google Drive)"
section: "Manuel Utilisateur"
version: MarkSketch v1.1.1
---

# 2.3 Stratégies de synchronisation cloud (iCloud · OneDrive · Google Drive)

MarkSketch n'enferme pas vos documents sur un serveur propriétaire : il adopte une approche Local-First qui **connecte directement vos dossiers de synchronisation cloud existants en tant qu'espaces de travail**.
Vous bénéficiez ainsi de **0 € de frais mensuels supplémentaires pour la synchronisation**, tout en retrouvant vos fichiers `.md`, vos annotations `.mkink` et votre dossier d'images `./img/` à 100 % à l'identique sur vos 5 plateformes.

---

{% include manual_figure.html lang="fr" key="workbench" %}

<section class="ms-doc-section" markdown="1">
## 1. Quel service cloud choisir selon vos appareils ?

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/man_cloud_sync.jpg' | relative_url }}" alt="1. Quel service cloud choisir selon vos appareils ?" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

Utilisez iCloud Drive dans l'écosystème Apple, OneDrive en environnement mixte Windows, et Google Drive ou le dépôt Git intégré sur Android et en équipe.

</div>

<article class="ms-doc-article" markdown="1">
### 1. Écosystème Apple (Mac · iPad · iPhone) → **iCloud Drive**

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/platform_01_mac.jpg' | relative_url }}" alt="1. Écosystème Apple (Mac · iPad · iPhone) → iCloud Drive" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **Mac** : appuyez sur `⇧⌘O` pour enregistrer `iCloud Drive/MarkSketch` (ou le dossier iCloud de votre choix) comme espace de travail.
- **iPad · iPhone** : dans l'explorateur, touchez `+` → **`Connecter un dossier iCloud Drive`** et sélectionnez le même dossier.
- **Flux de travail concret** : rédigez votre support de cours au clavier sur Mac ; en arrivant en salle, ouvrez votre iPad pour retrouver immédiatement le fichier prêt à être annoté à l'Apple Pencil (`.mkink`) et projeté en diapositives 16:9.

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### 2. Environnement mixte Windows + Mac + Android → **Microsoft OneDrive**

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/platform_02_windows.jpg' | relative_url }}" alt="2. Environnement mixte Windows + Mac + Android → Microsoft OneDrive" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **Windows** : lors de l'installation de MarkSketch, le dossier `%OneDrive%\MarkSketch` est détecté automatiquement et connecté en un clic.
- **macOS** : ajoutez votre dossier local synchronisé OneDrive avec `⇧⌘O`.
- **Android** : utilisez `+` → **Connecter un dossier cloud** pour ouvrir et éditer directement vos fichiers via l'application OneDrive.

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### 3. Smartphones, pliables et tablettes 14" Android → **Google Drive**

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/platform_04_android.jpg' | relative_url }}" alt="3. Smartphones, pliables et tablettes 14&quot; Android → Google Drive" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **Android** : connectez votre dossier Google Drive via le sélecteur système (SAF) pour poursuivre votre rédaction sur smartphone classique, Galaxy Z Fold ou tablette 14 pouces.
- **Lien avec le bureau** : installez l'application Google Drive pour ordinateur sur Mac/Windows et ajoutez le dossier miroir local en tant qu'espace de travail pour une synchronisation transparente.

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### 4. Développeurs et équipes de documentation technique → **Git intégré + GitHub / GitLab**

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/git/promo_git_github_sync.jpg' | relative_url }}" alt="4. Développeurs et équipes de documentation technique → Git intégré + GitHub / GitLab" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- Pour éviter tout conflit cloud et gérer branches et historique de révisions avec rigueur, versionnez directement votre dossier d'espace de travail avec Git.
- Consultez le [Guide du contrôle de source Git intégré]({{ '/fr/git/index.html' | relative_url }}).

</div>
</div>
</article>
</section>

<section class="ms-doc-section" markdown="1">
## 2. Trois conseils essentiels pour éviter les conflits entre plusieurs appareils

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/thumb_autosave_lock.jpg' | relative_url }}" alt="2. Trois conseils essentiels pour éviter les conflits entre plusieurs appareils" loading="lazy">
</figure>

<article class="ms-doc-article" markdown="1">
### 1. Dès qu'un point de notification orange apparaît, utilisez `Recharger` (`⇧⌘R`)

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/thumb_autosave_lock.jpg' | relative_url }}" alt="1. Dès qu'un point de notification orange apparaît, utilisez Recharger (⇧⌘R)" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- Après avoir annoté un document sur iPad et enregistré, de retour sur votre Mac un point orange s'allume automatiquement sur le bouton **`Recharger`** en haut de la fenêtre.
- Avant de reprendre la saisie, appuyez sur `⇧⌘R` pour charger la dernière version du `.md` et de son fichier `.mkink` sans créer de conflit.

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### 2. Conservez toujours des chemins relatifs (`./img/`) pour les images

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/thumb_rich_copy_paste.jpg' | relative_url }}" alt="2. Conservez toujours des chemins relatifs (./img/) pour les images" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- Lorsque vous collez une image, MarkSketch l'enregistre dans le sous-dossier `./img/` situé à côté du document avec un chemin relatif.
- Comme aucun chemin absolu (`/Users/nom/...`) n'est écrit dans le Markdown, vos images s'affichent sans lien cassé aussi bien sur Mac que sur iPad, Windows et Android.

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### 3. Gardez chaque document et son fichier `.mkink` dans le même dossier

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/man_mkink_sidecar.jpg' | relative_url }}" alt="3. Gardez chaque document et son fichier .mkink dans le même dossier" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- `cours.md` et `cours.mkink` forment une paire stockée dans le même dossier.
- Si vous renommez ou déplacez un fichier depuis l'explorateur interne de MarkSketch, le fichier `.mkink` suit automatiquement : effectuez donc vos réorganisations de préférence dans MarkSketch.

</div>
</div>

<div class="ms-doc-article-wide" markdown="1">

[← Précédent : 2.2 Multi-onglets · Récents · Ouverture rapide]({{ '/fr/start/workspace/02-multitab-quickopen.html' | relative_url }}) | [Accueil du manuel]({{ '/fr/start/index.html' | relative_url }}) | [Suivant : 2.4 Balayage mobile & Déplacement de fichiers →]({{ '/fr/start/workspace/04-mobile-swipe-move.html' | relative_url }})

</div>
</article>
</section>
