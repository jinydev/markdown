---
layout: docs
title: "2.2 Multi-onglets · Historique récent · Ouverture rapide (⌘P)"
section: "Espaces de travail & Fichiers"
version: MarkSketch v1.1.1
---

# 2.2 Multi-onglets · Historique récent · Ouverture rapide (`⌘P`)

Même lorsque vous travaillez sur 5 ou 10 documents en parallèle, vous n'avez plus besoin de fouiller l'arborescence des dossiers. Maîtriser la barre d'onglets, la réorganisation par glisser-déposer, l'historique des fichiers récents et l'ouverture rapide floue (Fuzzy) transforme radicalement votre vitesse de navigation.

---

{% include manual_figure.html lang="fr" key="quick_open" %}

<section class="ms-doc-section" markdown="1">
## 1. Barre d'onglets multi-documents (`⌘T` · `+` · Glisser-déposer · `⌘/Ctrl+←/→`)

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/man_tab_reorder.jpg' | relative_url }}" alt="Réorganisez les onglets par glisser-déposer, cliquez sur + à droite pour créer un brouillon même en lecture seule et naviguez via ⌘/Ctrl+←/→ ou glissement à deux doigts." loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

Réorganisez les onglets par glisser-déposer, cliquez sur + à droite pour créer un brouillon même en lecture seule et naviguez via ⌘/Ctrl+←/→ ou glissement à deux doigts.

</div>

<article class="ms-doc-article" markdown="1">
### Consulter et rédiger plusieurs documents en parallèle

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/strength_01_local_tabs.jpg' | relative_url }}" alt="Chaque onglet conserve indépendamment son historique Annuler, son défilement, son curseur et sa couche .mkink." loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

Chaque onglet conserve indépendamment son historique Annuler, son défilement, son curseur et sa couche .mkink.

- Gardez un document de référence dans l'onglet de gauche et votre support de cours ou spécification technique dans l'onglet de droite, puis basculez instantanément au clic ou au clavier.
- **État indépendant par onglet** : chaque onglet mémorise séparément sa **pile Annuler (Undo), sa position de défilement, la position du curseur et l'état de sa couche d'annotation (`.mkink`)**. Lorsque vous revenez sur un onglet, vous retrouvez exactement votre ligne de travail.

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### Bouton `+` pour créer un onglet même en lecture seule & barre d'onglets permanente (`v1.0.4`)

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/thumb_tab_plus_unlock.jpg' | relative_url }}" alt="Même en lecture seule, un clic sur + ouvre immédiatement un nouvel onglet déverrouillé prêt à écrire." loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

Même en lecture seule, un clic sur + ouvre immédiatement un nouvel onglet déverrouillé prêt à écrire.

- **Nouveau document immédiat depuis le mode lecture seule** : même si le document actif est verrouillé en lecture seule, cliquez (ou touchez) le bouton **`+`** à droite de la barre d'onglets pour ouvrir aussitôt **un nouvel onglet vierge déjà déverrouillé** avec le curseur prêt à écrire.
- **Barre d'onglets toujours visible sur iPhone et iPad** : même avec un seul document ouvert ou un écran vide, le bouton `+` reste visible afin de démarrer une nouvelle note sans ouvrir la barre latérale.
- **Protection des brouillons non enregistrés** : ouvrir un nouvel onglet préserve intactes les modifications non sauvegardées de vos onglets existants, et fermer un onglet modifié (`⌘W` / `Ctrl+W`) affiche une invite de confirmation.

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### Réorganisation des onglets par glisser-déposer & menu contextuel (`v1.0.4`)

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/thumb_tab_context_menu.jpg' | relative_url }}" alt="Glissez-déposez les onglets ou faites un clic droit pour déplacer ou fermer les autres onglets." loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

Glissez-déposez les onglets ou faites un clic droit pour déplacer ou fermer les autres onglets.

- **iPad · iPhone** : effectuez un **appui long sur un onglet puis faites-le glisser vers la gauche ou la droite** pour réorganiser la barre en temps réel.
- **Windows (WinUI 3)** : **glissez-déposez les onglets à la souris** à l'emplacement souhaité (y compris à la toute fin) ou faites un **clic droit** pour accéder à **Déplacer vers la gauche · Déplacer vers la droite · Fermer les autres onglets**. Le défilement horizontal suit automatiquement l'onglet actif lorsque de nombreux documents sont ouverts.
- **Android** : réorganisez les onglets par appui long et glisser-déposer ou via le menu d'onglet.

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### Ouvrir, fermer et changer d'onglet au clavier (`v1.0.4`)

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/thumb_tab_shortcuts.jpg' | relative_url }}" alt="Créez, fermez et passez d'un onglet à l'autre instantanément sans quitter le clavier." loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

Créez, fermez et passez d'un onglet à l'autre instantanément sans quitter le clavier.

- **Nouvel onglet vierge** : bouton **`+`** · `⌘T` (macOS · clavier iPad) · `Ctrl+T` (Windows)
- **Fermer l'onglet actif** : `⌘W` (macOS · iPad) / `Ctrl+W` (Windows)
- **Onglet précédent / suivant** : **`⌘ + ← / →`** sur macOS et clavier iPad, **`Ctrl + ← / →`** sur Windows, clavier Android et DeX
- **Synchronisation explorateur** : cliquer sur un `.md` déjà ouvert bascule sur son onglet au lieu de le dupliquer.

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### Balayage tactile à deux doigts sur mobile (`v1.0.4`)

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/thumb_two_finger_swipe.jpg' | relative_url }}" alt="Sur iPhone, iPad et Android, balayez horizontalement à deux doigts pour naviguer entre vos onglets ouverts." loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

Sur iPhone, iPad et Android, balayez horizontalement à deux doigts pour naviguer entre vos onglets ouverts.

- **Sens intuitif** : balayez à deux doigts **vers la gauche → onglet suivant**, **vers la droite → onglet précédent**.
- **Aucun conflit tactile** : pris en charge en modes Aperçu et Code sans gêner le pincement-zoom, le défilement vertical ni le défilement des marges.

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### Défilement du document au clavier matériel (`v1.0.4`)

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/thumb_kbd_scroll.jpg' | relative_url }}" alt="Faites défiler les longs documents au clavier en lecture seule, en annotation et même pendant l'édition." loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

Faites défiler les longs documents au clavier en lecture seule, en annotation et même pendant l'édition.

- **Lecture seule et annotation** : utilisez `↑`/`↓`/`←`/`→`, `PageUp`/`PageDown`, `Home`/`End`, `Espace`/`Shift+Espace` en modes Aperçu et Code *(le `Espace + glisser` d'annotation macOS est conservé)*.
- **Pendant l'édition (Aperçu · Code · Scindé)** : appuyez sur **`Ctrl + ↑ / ↓`** (Windows · Android) ou **`⌘ + ↑ / ↓`** · **`⌥⌘ + ↑ / ↓`** (macOS · clavier iPad) pour défiler sans perdre le curseur.

</div>
</div>
</article>

</section>

<section class="ms-doc-section" markdown="1">
## 2. Historique des fichiers récents (`⌃⌘4`) & épinglage en haut

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/man_recent_pin.jpg' | relative_url }}" alt="Basculez entre vue chronologique et par dossier dans Récents (⌃⌘4) et épinglez vos documents essentiels en haut de liste." loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

Basculez entre vue chronologique et par dossier dans Récents (⌃⌘4) et épinglez vos documents essentiels en haut de liste.

Lorsque vous gérez plusieurs espaces de travail, ne perdez plus de temps à chercher dans quel dossier se trouvait le document modifié la veille.

</div>

<article class="ms-doc-article" markdown="1">
### Vue chronologique vs groupement par dossier

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/thumb_recent_view_toggle.jpg' | relative_url }}" alt="Basculez d'un clic entre la liste chronologique et le regroupement par dossier d'espace." loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

Basculez d'un clic entre la liste chronologique et le regroupement par dossier d'espace.

- Cliquez sur l'icône **Horloge (`⌃⌘4`)** dans le rail latéral gauche pour afficher les documents ouverts récemment du plus récent au plus ancien.
- Utilisez le sélecteur en haut du panneau pour alterner entre la **liste chronologique** et le **regroupement par dossier d'espace de travail**.

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### Épingler les documents clés en tête de liste

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/man_recent_pin.jpg' | relative_url }}" alt="Cliquez sur l'épingle à côté de vos documents clés pour les fixer en haut de Récents." loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

Cliquez sur l'épingle à côté de vos documents clés pour les fixer en haut de Récents.

- Cliquez sur l'icône **Épingle** à côté de votre fichier `TODO.md`, de votre cours principal ou de votre index de projet pour le maintenir en permanence en haut de la liste.
- Si un fichier est renommé ou déplacé dans MarkSketch, l'historique met automatiquement à jour son chemin.

</div>
</div>
</article>

</section>

<section class="ms-doc-section" markdown="1">
## 3. Ouverture rapide floue (`⌘P`)

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/man_quickopen_modes.jpg' | relative_url }}" alt="Une seule barre ⌘P réunit 3 modes instantanés : recherche floue de fichiers, saut vers un titre avec # et palette de commandes avec >." loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

Une seule barre ⌘P réunit 3 modes instantanés : recherche floue de fichiers, saut vers un titre avec # et palette de commandes avec >.

Inspirée de VS Code et des IDE professionnels, l'ouverture rapide vous permet d'ouvrir n'importe quel document de tous vos espaces de travail en 0,1 seconde sans quitter le clavier.

</div>

<article class="ms-doc-article" markdown="1">
### Recherche floue (Fuzzy) par fragments de nom

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/man_quickopen_modes.jpg' | relative_url }}" alt="Appuyez sur ⌘P et saisissez quelques lettres éparses pour trouver tout fichier instantanément." loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

Appuyez sur ⌘P et saisissez quelques lettres éparses pour trouver tout fichier instantanément.

- Appuyez sur `⌘P` et saisissez seulement quelques fragments du nom de fichier. Par exemple, tapez `slides mp4` ou `04 mp4` pour faire remonter immédiatement `04-slides-mp4.md` en première position.
- Sélectionnez le résultat avec `↑` / `↓` et validez avec `Entrée` pour l'ouvrir dans un onglet.

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### Saut de titre `#` et exécution de commandes `>` depuis la même barre

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/manual_shortcuts_hero.jpg' | relative_url }}" alt="Tapez # dans ⌘P pour sauter à un titre H1–H6 ou > pour basculer vers la Palette de Commandes." loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

Tapez # dans ⌘P pour sauter à un titre H1–H6 ou > pour basculer vers la Palette de Commandes.

Ajoutez un seul préfixe au début du champ `⌘P` pour changer instantanément de mode :
- **Préfixe `#` (saut vers un titre du document actif)** : tapez `#` suivi d'un mot-clé pour défiler directement vers la section `H1–H6` correspondante dans un long document.
- **Préfixe `>` (Palette de commandes)** : tapez `>` pour basculer dans la **Palette de commandes (`⇧⌘K`)** et lancer n'importe quelle action (changement de thème, présentation 16:9, insertion Mermaid, export, etc.).

> **Bonne habitude** : avant de parcourir l'arborescence de dossiers, essayez d'appuyer sur **`⌘P`**. Après quelques jours, votre rythme de navigation double littéralement.

</div>
</div>
</article>

</section>

---

[← Précédent : 2.1 Espaces de travail & Explorateur]({{ '/fr/start/workspace/01-workspace-explorer.html' | relative_url }}) | [Accueil du manuel]({{ '/fr/start/index.html' | relative_url }}) | [Suivant : 2.3 Stratégies de synchronisation cloud →]({{ '/fr/start/workspace/03-cloud-sync.html' | relative_url }})
